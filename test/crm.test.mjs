import test from "node:test";
import assert from "node:assert/strict";
import {
  contactKeysFromText, clientKeys, buildSalesModel, findDuplicates, planMerge,
  previewMerge, applyMerge, rollbackMerge, listMergeLog
} from "../src/crm.js";

// Minimal in-memory stand-in for a Workers KV namespace (get / put / delete / list with metadata and cursor).
function memoryKv() {
  const store = new Map();
  return {
    store,
    async get(key) { return store.has(key) ? store.get(key).value : null; },
    async put(key, value, options = {}) { store.set(key, { value: String(value), metadata: options.metadata }); },
    async delete(key) { store.delete(key); },
    async list({ prefix = "", limit = 1000, cursor } = {}) {
      const all = [...store.keys()].filter(k => k.startsWith(prefix)).sort();
      const start = cursor ? Number(cursor) : 0;
      const slice = all.slice(start, start + limit);
      const complete = start + limit >= all.length;
      return { keys: slice.map(name => ({ name, metadata: store.get(name).metadata })), list_complete: complete, cursor: complete ? undefined : String(start + limit) };
    }
  };
}
const CHAT = "100";
const card = (id, fields = {}) => ({ id, name: "", contact: "", phone: "", email: "", company: "", notes: "", createdAt: 1000, updatedAt: 1000, ...fields });
async function seed(kv, cards, profiles = {}) {
  for (const c of cards) await kv.put("contactbook:" + CHAT + ":" + c.id, JSON.stringify(c));
  for (const [orderId, profile] of Object.entries(profiles)) await kv.put("client:" + CHAT + ":" + orderId, JSON.stringify(profile));
}
const readCard = async (kv, id) => JSON.parse(await kv.get("contactbook:" + CHAT + ":" + id));
const snapshotOf = kv => JSON.stringify([...kv.store.entries()].filter(([k]) => !k.startsWith("mergelog:")).sort());

test("contact keys: email, telegram, phone formats are normalised", () => {
  assert.deepEqual(contactKeysFromText("Иван, ivan@Mail.RU").sort(), ["email:ivan@mail.ru"]);
  assert.ok(contactKeysFromText("@Ivan_Petrov").includes("telegram:ivan_petrov"));
  assert.ok(contactKeysFromText("https://t.me/Ivan_Petrov").includes("telegram:ivan_petrov"));
  const a = contactKeysFromText("+7 (999) 123-45-67"), b = contactKeysFromText("8 999 123 45 67"), c = contactKeysFromText("9991234567");
  assert.deepEqual(a, ["phone:9991234567"]);
  assert.deepEqual(b, a);
  assert.deepEqual(c, a);
});

test("contact keys: names, INN-like numbers, invite links and e-mail local parts are not identifiers", () => {
  assert.deepEqual(contactKeysFromText("Иван Петров"), []);
  assert.deepEqual(contactKeysFromText("ИНН 3123456789"), []);
  assert.deepEqual(contactKeysFromText("https://t.me/joinchat"), []);
  assert.deepEqual(contactKeysFromText("ivan@mail.ru"), ["email:ivan@mail.ru"]); // no telegram:mail from the address
});

test("buildSalesModel: explicit link, unique contact match, ambiguity and name-only non-match", () => {
  const clients = [
    card("c1", { name: "Иван Петров", phone: "+7 999 123-45-67" }),
    card("c2", { name: "Иван Петров", email: "ivan@example.com" }),          // same name, no shared contact
    card("c3", { name: "Ольга", contact: "@olga_dev" }),
    card("c4", { name: "Ольга (дубль)", contact: "@olga_dev" })
  ];
  const orders = [
    { id: "o1", title: "Сайт", contactBookId: "c2", clientContact: "" },       // explicit
    { id: "o2", title: "Бот", clientContact: "8 (999) 123-45-67" },            // unique by phone -> c1
    { id: "o3", title: "CRM", clientContact: "@olga_dev" },                    // ambiguous: c3 and c4
    { id: "o4", title: "Лендинг", clientName: "Иван Петров", clientContact: "" } // name only -> must NOT attach
  ];
  const leads = [{ id: "l1", name: "Иван Петров", contact: "" }, { id: "l2", name: "Студия", contact: "ivan@example.com" }];
  const { salesClients, ambiguous } = buildSalesModel({ clients, orders, leads });
  const byId = Object.fromEntries(salesClients.map(s => [s.id, s]));

  assert.deepEqual(byId["contact:c2"].orders, ["o1"]);
  assert.equal(byId["contact:c2"].links.find(l => l.id === "o1").via, "explicit");
  assert.deepEqual(byId["contact:c1"].orders, ["o2"]);
  assert.equal(byId["contact:c1"].links.find(l => l.id === "o2").via, "contact");
  assert.deepEqual(byId["contact:c2"].leads, ["l2"]);                          // lead matched by e-mail only
  assert.ok(byId["order:o4"], "name-only order stays a separate record");
  assert.ok(byId["lead:l1"], "name-only lead stays a separate record");
  assert.equal(ambiguous.length, 1);
  assert.deepEqual(ambiguous[0].candidates.sort(), ["contact:c3", "contact:c4"]);
  assert.ok(byId["contact:c3"].matchWarnings.length && byId["contact:c4"].matchWarnings.length);
  assert.ok(byId["order:o3"].ambiguous, "ambiguous order is not silently attached");
});

test("buildSalesModel: archived cards are hidden and explicit links follow mergedInto", () => {
  const clients = [card("p", { name: "Основная", phone: "+79990000001" }), card("s", { name: "Старая", mergedInto: "p" })];
  const { salesClients } = buildSalesModel({ clients, orders: [{ id: "o1", contactBookId: "s", title: "x" }], leads: [] });
  assert.equal(salesClients.filter(s => s.sources.includes("contactbook")).length, 1);
  assert.deepEqual(salesClients.find(s => s.id === "contact:p").orders, ["o1"]);
});

test("findDuplicates: shared identifiers are strong, same name alone is only weak", () => {
  const clients = [
    card("a", { name: "Иван Петров", phone: "+7 999 111-22-33" }),
    card("b", { name: "И. Петров", contact: "8 (999) 111-22-33" }),
    card("c", { name: "Мария Сидорова", email: "m@x.ru" }),
    card("d", { name: "Мария Сидорова", email: "other@x.ru" }),
    card("e", { name: "Пётр", contact: "@petr_dev" })
  ];
  const report = findDuplicates(clients, [{ id: "o", contactBookId: "b" }]);
  assert.equal(report.strong.length, 1);
  assert.deepEqual(report.strong[0].members.map(m => m.id).sort(), ["a", "b"]);
  assert.equal(report.strong[0].suggestedPrimaryId, "b");                      // b has a linked order
  assert.equal(report.strong[0].nameMismatch, true);
  assert.equal(report.weak.length, 1);
  assert.deepEqual(report.weak[0].members.map(m => m.id).sort(), ["c", "d"]);
  assert.deepEqual(report.weak[0].sharedKeys, []);
});

test("planMerge keeps every contact value: primary wins, empties are filled, differences are preserved", () => {
  const primary = card("p", { name: "Иван", phone: "+7 999 111-22-33", notes: "основной" });
  const other = card("s", { name: "Иван П.", phone: "+7 912 000-00-00", email: "i@x.ru", contact: "@ivan_p", company: "Студия", notes: "заметка" });
  const plan = planMerge(primary, [other], { now: 5000 });
  assert.equal(plan.merged.name, "Иван");
  assert.equal(plan.merged.phone, "+7 999 111-22-33");
  assert.equal(plan.merged.email, "i@x.ru");
  assert.equal(plan.merged.contact, "@ivan_p");
  assert.equal(plan.merged.company, "Студия");
  assert.ok(plan.merged.extraContacts.some(x => x.value === "+7 912 000-00-00"));
  assert.ok(plan.merged.notes.includes("основной") && plan.merged.notes.includes("заметка") && plan.merged.notes.includes("Иван П."));
  assert.deepEqual(plan.merged.mergedFrom, ["s"]);
  for (const key of clientKeys(other)) assert.ok(clientKeys(plan.merged).includes(key), "key lost: " + key);
});

test("merge: preview -> apply -> rollback restores every record byte for byte", async () => {
  const kv = memoryKv();
  await seed(kv, [
    card("p", { name: "Иван", phone: "+7 999 111-22-33", notes: "n1", updatedAt: 2000 }),
    card("s", { name: "Иван П.", contact: "8 999 111 22 33", email: "i@x.ru", notes: "n2" })
  ], {
    o1: { name: "Клиент", contactBookId: "s", finance: { amount: 10, received: 5, expenses: 1, payments: [] } },
    o2: { name: "Другой", contactBookId: "p" },
    o3: { name: "Без привязки" }
  });
  const before = snapshotOf(kv);

  const preview = await previewMerge(kv, CHAT, { primaryId: "p", mergeIds: ["s"] });
  assert.equal(preview.ok, true);
  assert.equal(preview.needsOverride, false);
  assert.deepEqual(preview.relink, [{ orderId: "o1", fromCardId: "s" }]);
  assert.equal(snapshotOf(kv), before, "preview must not write anything");

  const applied = await applyMerge(kv, CHAT, { primaryId: "p", mergeIds: ["s"], previewToken: preview.previewToken, confirm: true });
  assert.equal(applied.ok, true);
  assert.equal(applied.relinked, 1);
  const archived = await readCard(kv, "s");
  assert.equal(archived.mergedInto, "p");
  assert.equal(archived.name, "Иван П.", "archived card keeps its data");
  assert.equal(JSON.parse(await kv.get("client:" + CHAT + ":o1")).contactBookId, "p");
  assert.equal(JSON.parse(await kv.get("client:" + CHAT + ":o1")).finance.received, 5, "profile data untouched");
  assert.equal((await readCard(kv, "p")).email, "i@x.ru");

  const log = await listMergeLog(kv, CHAT);
  assert.equal(log.length, 1);
  assert.equal(log[0].status, "applied");

  const undo = await rollbackMerge(kv, CHAT, { opId: applied.opId });
  assert.equal(undo.ok, true);
  assert.equal(undo.restoredLinks, 1);
  assert.equal(snapshotOf(kv), before, "everything except the log is restored exactly");
  assert.equal((await listMergeLog(kv, CHAT))[0].status, "rolled_back");
  assert.equal((await rollbackMerge(kv, CHAT, { opId: applied.opId })).code, "already_rolled_back");
});

test("merge: stale preview, missing confirmation and disconnected cards are refused", async () => {
  const kv = memoryKv();
  await seed(kv, [card("p", { name: "А", phone: "+79990000001" }), card("s", { name: "А", phone: "+79990000001" }), card("x", { name: "А", phone: "+79995550000" })]);
  const preview = await previewMerge(kv, CHAT, { primaryId: "p", mergeIds: ["s"] });

  assert.equal((await applyMerge(kv, CHAT, { primaryId: "p", mergeIds: ["s"], previewToken: preview.previewToken })).code, "not_confirmed");

  await kv.put("contactbook:" + CHAT + ":s", JSON.stringify(card("s", { name: "А", phone: "+79990000001", notes: "изменено" })));
  assert.equal((await applyMerge(kv, CHAT, { primaryId: "p", mergeIds: ["s"], previewToken: preview.previewToken, confirm: true })).code, "stale");

  const loose = await previewMerge(kv, CHAT, { primaryId: "p", mergeIds: ["x"] });
  assert.equal(loose.needsOverride, true);
  const refused = await applyMerge(kv, CHAT, { primaryId: "p", mergeIds: ["x"], previewToken: loose.previewToken, confirm: true });
  assert.equal(refused.code, "needs_override");
  const forced = await applyMerge(kv, CHAT, { primaryId: "p", mergeIds: ["x"], previewToken: loose.previewToken, confirm: true, override: true });
  assert.equal(forced.ok, true);
});

test("merge: input validation (self-merge, too many, bad ids, merged twice)", async () => {
  const kv = memoryKv();
  await seed(kv, ["p", "a", "b", "c", "d", "e", "f"].map(id => card(id, { name: id, phone: "+79990000001" })));
  assert.equal((await previewMerge(kv, CHAT, { primaryId: "p", mergeIds: ["p"] })).code, "bad_input");
  assert.equal((await previewMerge(kv, CHAT, { primaryId: "p", mergeIds: ["a", "b", "c", "d", "e", "f"] })).code, "too_many");
  assert.equal((await previewMerge(kv, CHAT, { primaryId: "p", mergeIds: ["../x"] })).code, "bad_input");
  assert.equal((await previewMerge(kv, CHAT, { primaryId: "p", mergeIds: ["missing"] })).code, "not_found");
  const preview = await previewMerge(kv, CHAT, { primaryId: "p", mergeIds: ["a"] });
  await applyMerge(kv, CHAT, { primaryId: "p", mergeIds: ["a"], previewToken: preview.previewToken, confirm: true });
  assert.equal((await previewMerge(kv, CHAT, { primaryId: "p", mergeIds: ["a"] })).code, "already_merged");
});

test("rollback refuses to overwrite later edits unless forced; skips links changed by hand", async () => {
  const kv = memoryKv();
  await seed(kv, [card("p", { name: "П", phone: "+79990000001" }), card("s", { name: "С", phone: "+79990000001" })], { o1: { contactBookId: "s" } });
  const preview = await previewMerge(kv, CHAT, { primaryId: "p", mergeIds: ["s"] });
  const applied = await applyMerge(kv, CHAT, { primaryId: "p", mergeIds: ["s"], previewToken: preview.previewToken, confirm: true });

  const edited = { ...(await readCard(kv, "p")), notes: "правка после объединения", updatedAt: Date.now() + 5 };
  await kv.put("contactbook:" + CHAT + ":p", JSON.stringify(edited));
  await kv.put("client:" + CHAT + ":o1", JSON.stringify({ contactBookId: "other" })); // user re-linked the deal manually

  const refused = await rollbackMerge(kv, CHAT, { opId: applied.opId });
  assert.equal(refused.code, "primary_modified");
  assert.equal((await readCard(kv, "s")).mergedInto, "p", "refused rollback writes nothing");

  const done = await rollbackMerge(kv, CHAT, { opId: applied.opId, force: true });
  assert.equal(done.ok, true);
  assert.equal(done.skippedLinks, 1);
  assert.equal(JSON.parse(await kv.get("client:" + CHAT + ":o1")).contactBookId, "other", "manual link is preserved");
  assert.equal((await readCard(kv, "s")).mergedInto, undefined);
});

test("a failure in the middle of a merge is rolled back automatically", async () => {
  const kv = memoryKv();
  await seed(kv, [card("p", { name: "П", phone: "+79990000001" }), card("s", { name: "С", phone: "+79990000001" })], { o1: { contactBookId: "s" } });
  const before = snapshotOf(kv);
  const preview = await previewMerge(kv, CHAT, { primaryId: "p", mergeIds: ["s"] });
  const realPut = kv.put.bind(kv);
  let failures = 1;
  kv.put = async (key, value, options) => {
    if (key === "client:" + CHAT + ":o1" && failures-- > 0) throw new Error("KV write failed");
    return realPut(key, value, options);
  };
  const result = await applyMerge(kv, CHAT, { primaryId: "p", mergeIds: ["s"], previewToken: preview.previewToken, confirm: true });
  assert.equal(result.ok, false);
  assert.equal(result.autoRollback, true);
  assert.equal(snapshotOf(kv), before);
});

test("merge data is isolated per chat", async () => {
  const kv = memoryKv();
  await seed(kv, [card("p", { name: "П", phone: "+79990000001" }), card("s", { name: "С", phone: "+79990000001" })]);
  assert.equal((await previewMerge(kv, "999", { primaryId: "p", mergeIds: ["s"] })).code, "not_found");
});
