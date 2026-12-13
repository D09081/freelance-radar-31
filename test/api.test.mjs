import test from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import worker from "../src/index.js";

// End-to-end check of the real Worker handler with an in-memory KV and a correctly signed Telegram initData.
const BOT_TOKEN = "123456:TEST_TOKEN";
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
      const complete = start + limit >= all.length;
      return { keys: all.slice(start, start + limit).map(name => ({ name, metadata: store.get(name).metadata })), list_complete: complete, cursor: complete ? undefined : String(start + limit) };
    }
  };
}
function initDataFor(userId) {
  const params = new URLSearchParams({ auth_date: String(Math.floor(Date.now() / 1000)), user: JSON.stringify({ id: userId, first_name: "Тест" }) });
  const check = [...params.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => k + "=" + v).join("\n");
  const secret = createHmac("sha256", "WebAppData").update(BOT_TOKEN).digest();
  params.set("hash", createHmac("sha256", secret).update(check).digest("hex"));
  return params.toString();
}
const call = (env, userId, body) => worker.fetch(new Request("https://worker.test/api/dashboard", {
  method: body ? "POST" : "GET",
  headers: { "content-type": "application/json", "X-Telegram-Init-Data": initDataFor(userId) },
  body: body ? JSON.stringify(body) : undefined
}), env, { waitUntil() {} }).then(async r => ({ status: r.status, body: await r.json() }));

async function seededEnv() {
  const kv = memoryKv();
  const env = { RADAR_KV: kv, BOT_TOKEN };
  const put = (k, v) => kv.put(k, typeof v === "string" ? v : JSON.stringify(v));
  await put("contactbook:100:p", { id: "p", name: "Иван Петров", phone: "+7 999 111-22-33", createdAt: 1, updatedAt: 1 });
  await put("contactbook:100:s", { id: "s", name: "Иван П.", contact: "8 (999) 111-22-33", email: "ivan@x.ru", createdAt: 2, updatedAt: 2 });
  await put("contactbook:100:z", { id: "z", name: "Мария", contact: "@maria_dev", createdAt: 3, updatedAt: 3 });
  await put("order:o1", { id: "o1", title: "Сайт для кофейни", description: "Нужен сайт", source: "test", createdAt: Date.now() });
  await put("order:o2", { id: "o2", title: "Telegram-бот", description: "Нужен бот", source: "test", createdAt: Date.now() });
  await put("client:100:o1", { name: "Иван", contactBookId: "s" });
  await put("client:100:o2", { name: "Мария", contact: "@Maria_Dev" });
  await put("status:100:o1", "agreed");
  await put("leads:100", [{ id: "l1", name: "Кофейня", contact: "ivan@x.ru", status: "new" }]);
  return { env, kv };
}

test("GET exposes the unified model, duplicate report and merge log", async () => {
  const { env } = await seededEnv();
  const r = await call(env, 100);
  assert.equal(r.status, 200);
  assert.equal(r.body.duplicates.strong.length, 1);
  assert.deepEqual(r.body.duplicates.strong[0].members.map(m => m.id).sort(), ["p", "s"]);
  const byId = Object.fromEntries(r.body.salesClients.map(s => [s.id, s]));
  assert.deepEqual(byId["contact:s"].orders, ["o1"]);
  assert.deepEqual(byId["contact:s"].leads, ["l1"]);
  assert.deepEqual(byId["contact:z"].orders, ["o2"]);          // @Maria_Dev matches @maria_dev case-insensitively
  assert.deepEqual(r.body.mergeLog, []);
});

test("preview -> apply -> GET -> rollback through the API", async () => {
  const { env, kv } = await seededEnv();
  const preview = await call(env, 100, { action: "client_merge_preview", primaryId: "p", mergeIds: ["s"] });
  assert.equal(preview.status, 200);
  assert.deepEqual(preview.body.relink, [{ orderId: "o1", fromCardId: "s" }]);

  const bad = await call(env, 100, { action: "client_merge_apply", primaryId: "p", mergeIds: ["s"], previewToken: preview.body.previewToken });
  assert.equal(bad.status, 400);                                // no confirm flag

  const applied = await call(env, 100, { action: "client_merge_apply", primaryId: "p", mergeIds: ["s"], previewToken: preview.body.previewToken, confirm: true });
  assert.equal(applied.status, 200);

  const after = await call(env, 100);
  assert.deepEqual(after.body.clients.map(c => c.id).sort(), ["p", "z"], "archived card is hidden");
  assert.equal(after.body.mergedClientCount, 1);
  assert.equal(after.body.duplicates.strong.length, 0);
  assert.equal(after.body.mergeLog.length, 1);
  const merged = after.body.salesClients.find(s => s.id === "contact:p");
  assert.deepEqual(merged.orders, ["o1"]);
  assert.deepEqual(merged.leads, ["l1"], "the lead still finds the card through the preserved e-mail");
  assert.ok(await kv.get("contactbook:100:s"), "archived record is not deleted");

  const edit = await call(env, 100, { action: "client_update", clientId: "s", name: "x" });
  assert.equal(edit.status, 409);
  const del = await call(env, 100, { action: "client_delete", clientId: "s" });
  assert.equal(del.status, 409);

  const backup = await call(env, 100, { action: "backup_export" });
  assert.ok(backup.body.backup.entries.some(e => e.key.startsWith("mergelog:100:")), "merge log is part of the backup");

  const undo = await call(env, 100, { action: "client_merge_rollback", opId: applied.body.opId });
  assert.equal(undo.status, 200);
  const restored = await call(env, 100);
  assert.deepEqual(restored.body.clients.map(c => c.id).sort(), ["p", "s", "z"]);
  assert.equal(restored.body.duplicates.strong.length, 1);
  assert.equal(JSON.parse(await kv.get("client:100:o1")).contactBookId, "s");
});

test("another Telegram user cannot touch these cards, and unsigned requests are rejected", async () => {
  const { env } = await seededEnv();
  const other = await call(env, 200, { action: "client_merge_preview", primaryId: "p", mergeIds: ["s"] });
  assert.equal(other.status, 404);
  const anonymous = await worker.fetch(new Request("https://worker.test/api/dashboard", { method: "POST", body: JSON.stringify({ action: "client_merge_log" }) }), env, { waitUntil() {} });
  assert.equal(anonymous.status, 401);
});

test("client_link refuses to attach a deal to an archived card", async () => {
  const { env } = await seededEnv();
  const preview = await call(env, 100, { action: "client_merge_preview", primaryId: "p", mergeIds: ["s"] });
  await call(env, 100, { action: "client_merge_apply", primaryId: "p", mergeIds: ["s"], previewToken: preview.body.previewToken, confirm: true });
  const link = await call(env, 100, { action: "client_link", orderId: "o2", clientId: "s", linked: true });
  assert.equal(link.status, 409);
});
