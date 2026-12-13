// Unified CRM layer for Freelance Radar 31.
//
// What lives here:
//   * contact keys (email / telegram / phone) used to match records - never the name alone;
//   * the read-only "sales clients" model that joins contactbook, order profiles and leads;
//   * duplicate detection among contactbook cards;
//   * a manual, previewable merge with a full snapshot and rollback.
//
// Safety rules (see Master Prompt, sections 3 and 17):
//   * legacy KV records are never deleted - a merged card is archived (mergedInto) and snapshotted;
//   * the name is never an identifier; name-only matches are reported as "weak" and need a manual override;
//   * every merge needs a fresh preview token, so nothing is merged from stale data;
//   * every merge can be rolled back from its snapshot (mergelog:<chat>:<opId>).

export const MERGE_LIMIT = 5;
const CONTACT_TTL = 60 * 60 * 24 * 365 * 5;   // same TTL as the existing contactbook writes
const PROFILE_TTL = 60 * 60 * 24 * 180;       // same TTL as the existing order profile writes
const MERGELOG_TTL = 60 * 60 * 24 * 366;
const EXTRA_LIMIT = 20;
const NOTES_LIMIT = 2000;
const SCALAR_FIELDS = ["name", "contact", "phone", "email", "company"];
const ID_RE = /^[A-Za-z0-9_-]{1,80}$/;
const TG_RESERVED = new Set(["joinchat", "addstickers", "share", "proxy", "socks", "c", "s", "iv"]);

const clean = v => String(v ?? "").trim();
const norm = v => clean(v).toLowerCase().replace(/\s+/g, " ");
const fail = (status, code, error, extra = {}) => ({ ok: false, status, code, error, ...extra });

// ---------------------------------------------------------------- contact keys

// Returns every stable identifier found in a free-text contact field.
// Order of strength is irrelevant here: any shared key is a candidate link, never a proof of identity.
export function contactKeysFromText(value) {
  const text = clean(value);
  if (!text) return [];
  const keys = new Set();

  for (const m of text.matchAll(/[a-z0-9._%+-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}/gi)) {
    keys.add("email:" + m[0].toLowerCase());
  }

  const withoutEmails = text.replace(/[a-z0-9._%+-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}/gi, " ");
  for (const m of withoutEmails.matchAll(/(?:^|[^a-z0-9_@.\/])@([a-z][a-z0-9_]{3,31})(?![a-z0-9_])/gi)) {
    keys.add("telegram:" + m[1].toLowerCase());
  }
  for (const m of withoutEmails.matchAll(/(?:https?:\/\/)?(?:t\.me|telegram\.me)\/([a-z][a-z0-9_]{3,31})(?![a-z0-9_])/gi)) {
    const handle = m[1].toLowerCase();
    if (!TG_RESERVED.has(handle)) keys.add("telegram:" + handle);
  }

  // Phones: formatted runs of digits. A bare 10-digit number is accepted only if it is a mobile (9xx...),
  // so that things like a 10-digit INN are not mistaken for a phone.
  for (const m of withoutEmails.matchAll(/\+?\d[\d\s().-]{8,}\d/g)) {
    const raw = m[0];
    const digits = raw.replace(/\D/g, "");
    const formatted = /[\s().-]/.test(raw);
    if (digits.length === 11 && (digits[0] === "7" || digits[0] === "8")) keys.add("phone:" + digits.slice(1));
    else if (digits.length === 10 && (digits[0] === "9" || (formatted && "348".includes(digits[0])))) keys.add("phone:" + digits);
    else if (raw.startsWith("+") && digits.length >= 11 && digits.length <= 15) keys.add("phone:+" + digits);
  }
  return [...keys];
}

// Every key of a contactbook card: contact / phone / email plus preserved alternatives from earlier merges.
export function clientKeys(client = {}) {
  const keys = new Set();
  const fields = [client.contact, client.phone, client.email];
  for (const extra of Array.isArray(client.extraContacts) ? client.extraContacts : []) fields.push(extra?.value);
  for (const field of fields) for (const key of contactKeysFromText(field)) keys.add(key);
  return [...keys];
}

// ---------------------------------------------------------------- unified read model

// Builds the read-only sales view. Nothing is written; legacy records stay as they are.
export function buildSalesModel({ clients = [], orders = [], leads = [] } = {}) {
  const byId = new Map(clients.filter(c => c && c.id).map(c => [String(c.id), c]));
  const resolve = id => {
    let cur = byId.get(String(id)), hops = 0;
    while (cur && cur.mergedInto && hops++ < 5) cur = byId.get(String(cur.mergedInto));
    return cur && !cur.mergedInto ? cur : null;
  };

  const sales = [], index = new Map(), byContactId = new Map(), ambiguous = [];
  const register = (entry, indexed = true) => {
    sales.push(entry);
    if (!indexed) return;
    for (const key of entry.keys) {
      if (!index.has(key)) index.set(key, new Set());
      index.get(key).add(entry);
    }
  };
  const candidates = keys => {
    const found = new Set();
    for (const key of keys) for (const entry of index.get(key) || []) found.add(entry);
    return [...found];
  };
  const attach = (entry, kind, id, via, key = "") => {
    (kind === "order" ? entry.orders : entry.leads).push(id);
    entry.links.push({ kind, id, via, key });
    const source = kind === "order" ? "orders" : "leads";
    if (!entry.sources.includes(source)) entry.sources.push(source);
  };
  const blank = (id, fields, keys, ambiguousEntry = false) => ({
    id, contactId: null, name: "", company: "", contact: "", phone: "", email: "", notes: "",
    sources: [], orders: [], leads: [], links: [], keys, matchWarnings: [], ambiguous: ambiguousEntry, ...fields
  });

  for (const c of clients) {
    if (!c || !c.id || c.mergedInto) continue;
    const entry = blank("contact:" + c.id, {
      contactId: String(c.id), name: String(c.name || ""), company: String(c.company || ""),
      contact: String(c.contact || ""), phone: String(c.phone || ""), email: String(c.email || ""),
      notes: String(c.notes || ""), sources: ["contactbook"]
    }, clientKeys(c));
    byContactId.set(String(c.id), entry);
    register(entry);
  }

  const place = (kind, record, text, makeEntry) => {
    const keys = contactKeysFromText(text);
    const found = candidates(keys);
    if (found.length === 1) {
      attach(found[0], kind, record.id, "contact", keys.find(k => found[0].keys.includes(k)) || "");
      return;
    }
    if (found.length > 1) {
      ambiguous.push({ kind, id: record.id, label: record.label, candidates: found.map(e => e.id) });
      for (const e of found) e.matchWarnings.push("Есть неоднозначное совпадение контакта");
    }
    // Ambiguous records stay on their own and are not indexed, so they cannot create more false matches.
    const entry = makeEntry(keys, found.length > 1);
    register(entry, found.length === 0);
    attach(entry, kind, record.id, "self");
  };

  for (const order of orders) {
    if (order.contactBookId) {
      const card = resolve(order.contactBookId);
      const target = card ? byContactId.get(String(card.id)) : null;
      if (target) { attach(target, "order", order.id, "explicit"); continue; }
    }
    place("order", { id: order.id, label: order.title || "" }, order.clientContact, (keys, amb) =>
      blank("order:" + order.id, {
        name: order.clientName || order.clientContact || "Клиент по сделке", contact: order.clientContact || "", sources: []
      }, keys, amb));
  }
  for (const lead of leads) {
    place("lead", { id: lead.id, label: lead.name || "" }, lead.contact, (keys, amb) =>
      blank("lead:" + lead.id, {
        name: lead.name || "Потенциальный клиент", company: lead.company || "", contact: lead.contact || "",
        notes: lead.notes || "", sources: []
      }, keys, amb));
  }

  sales.sort((a, b) => (b.orders.length + b.leads.length) - (a.orders.length + a.leads.length));
  return { salesClients: sales, ambiguous };
}

// ---------------------------------------------------------------- duplicates

const nameTokens = v => norm(v).replace(/[^a-zа-яё0-9 ]+/gi, " ").split(" ").filter(Boolean);

// Groups contactbook cards that share at least one stable identifier ("strong"), and lists same-name cards
// without any shared identifier ("weak"). Weak groups are information only.
export function findDuplicates(clients = [], orders = []) {
  const active = clients.filter(c => c && c.id && !c.mergedInto);
  const ids = active.map(c => String(c.id));
  const parent = new Map(ids.map(id => [id, id]));
  const find = x => { while (parent.get(x) !== x) { parent.set(x, parent.get(parent.get(x))); x = parent.get(x); } return x; };
  const union = (a, b) => { const ra = find(a), rb = find(b); if (ra !== rb) parent.set(ra, rb); };

  const keysOf = new Map(), owners = new Map();
  for (const c of active) {
    const keys = clientKeys(c);
    keysOf.set(String(c.id), keys);
    for (const key of keys) {
      if (!owners.has(key)) owners.set(key, []);
      owners.get(key).push(String(c.id));
    }
  }
  for (const list of owners.values()) for (let i = 1; i < list.length; i++) union(list[0], list[i]);

  const orderCount = new Map();
  const known = new Set(ids);
  for (const o of orders) if (o.contactBookId && known.has(String(o.contactBookId))) orderCount.set(String(o.contactBookId), (orderCount.get(String(o.contactBookId)) || 0) + 1);

  const groups = new Map();
  for (const c of active) {
    const root = find(String(c.id));
    if (!groups.has(root)) groups.set(root, []);
    groups.get(root).push(c);
  }

  const summary = c => ({
    id: String(c.id), name: String(c.name || ""), company: String(c.company || ""), contact: String(c.contact || ""),
    phone: String(c.phone || ""), email: String(c.email || ""), updatedAt: Number(c.updatedAt || c.createdAt || 0),
    orderCount: orderCount.get(String(c.id)) || 0
  });
  const filled = c => SCALAR_FIELDS.filter(f => clean(c[f])).length + (clean(c.notes) ? 1 : 0);

  const strong = [];
  for (const members of groups.values()) {
    if (members.length < 2) continue;
    const memberIds = new Set(members.map(m => String(m.id)));
    const sharedKeys = [...owners.entries()].filter(([, list]) => list.length > 1 && list.every(id => memberIds.has(id))).map(([key]) => key);
    let transitive = false;
    for (let i = 0; i < members.length && !transitive; i++) {
      for (let j = i + 1; j < members.length; j++) {
        const a = new Set(keysOf.get(String(members[i].id)));
        if (!keysOf.get(String(members[j].id)).some(k => a.has(k))) { transitive = true; break; }
      }
    }
    const names = new Set(members.map(m => norm(m.name)).filter(Boolean));
    const suggested = [...members].sort((a, b) =>
      (orderCount.get(String(b.id)) || 0) - (orderCount.get(String(a.id)) || 0) ||
      filled(b) - filled(a) || Number(a.createdAt || 0) - Number(b.createdAt || 0))[0];
    strong.push({
      id: [...memberIds].sort().join(","), strength: "strong", reason: "Общие контакты", sharedKeys,
      nameMismatch: names.size > 1, transitive, suggestedPrimaryId: String(suggested.id),
      tooLarge: members.length > MERGE_LIMIT + 1, members: members.map(summary)
    });
  }
  strong.sort((a, b) => b.members.length - a.members.length);

  const byName = new Map();
  for (const c of active) {
    const tokens = nameTokens(c.name);
    if (tokens.length < 2) continue; // a single first name is far too common to be a signal
    const key = tokens.join(" ");
    if (!byName.has(key)) byName.set(key, []);
    byName.get(key).push(c);
  }
  const weak = [];
  for (const [key, members] of byName) {
    if (members.length < 2) continue;
    if (new Set(members.map(m => find(String(m.id)))).size < 2) continue; // already covered by a strong group
    weak.push({
      id: "name:" + key, strength: "weak", reason: "Одинаковое имя, но нет общих контактов",
      sharedKeys: [], nameMismatch: false, transitive: false, suggestedPrimaryId: String(members[0].id),
      tooLarge: members.length > MERGE_LIMIT + 1, members: members.map(summary)
    });
  }

  return { strong, weak, totals: { clients: active.length, strongGroups: strong.length, weakGroups: weak.length } };
}

// ---------------------------------------------------------------- merge planning (pure)

const sameIdentity = (a, b) => {
  if (norm(a) === norm(b)) return true;
  const ka = contactKeysFromText(a);
  return ka.length > 0 && contactKeysFromText(b).some(k => ka.includes(k));
};
const ruDate = ts => new Date(Number(ts) || Date.now()).toLocaleDateString("ru-RU", { timeZone: "Europe/Moscow" });

// Decides what the merged card will contain. Primary values win; empty fields are filled from the others;
// any other differing contact value is kept in extraContacts, differing names go to the notes block.
export function planMerge(primary, secondaries, { now = Date.now() } = {}) {
  const merged = { ...primary };
  const extra = (Array.isArray(primary.extraContacts) ? primary.extraContacts : []).map(x => ({ ...x }));
  const fieldReport = [], conflicts = [], noteBlocks = [];
  let extraDropped = 0;

  for (const field of SCALAR_FIELDS) {
    let value = clean(primary[field]);
    const alternatives = [];
    for (const s of secondaries) {
      const other = clean(s[field]);
      if (!other) continue;
      if (!value) { value = other; fieldReport.push({ field, action: "filled", from: String(s.id), fromName: String(s.name || ""), value: other }); continue; }
      if (sameIdentity(value, other)) continue;
      alternatives.push({ from: String(s.id), fromName: String(s.name || ""), value: other });
    }
    merged[field] = value;
    for (const alt of alternatives) {
      const contactLike = field === "contact" || field === "phone" || field === "email";
      conflicts.push({ field, kept: value, ...alt, preservedAs: contactLike ? "extraContacts" : "notes" });
      if (contactLike && !extra.some(x => sameIdentity(x.value, alt.value))) {
        if (extra.length < EXTRA_LIMIT) extra.push({ type: field, value: alt.value, from: alt.from, fromName: alt.fromName });
        else extraDropped++;
      }
    }
  }

  for (const s of secondaries) {
    const lines = [];
    for (const field of ["name", "company"]) {
      const other = clean(s[field]);
      if (other && !sameIdentity(clean(merged[field]), other)) lines.push((field === "name" ? "Имя" : "Компания") + " в объединённой карточке: " + other);
    }
    if (clean(s.notes)) lines.push(clean(s.notes));
    if (lines.length) noteBlocks.push("— Из объединённой карточки «" + clean(s.name || "без имени") + "» (" + ruDate(now) + "):\n" + lines.join("\n"));
  }
  let notes = [clean(primary.notes), ...noteBlocks].filter(Boolean).join("\n\n");
  const notesTruncated = notes.length > NOTES_LIMIT;
  if (notesTruncated) notes = notes.slice(0, NOTES_LIMIT);
  merged.notes = notes;

  merged.extraContacts = extra;
  merged.mergedFrom = [...(Array.isArray(primary.mergedFrom) ? primary.mergedFrom : []), ...secondaries.map(s => String(s.id))].slice(-20);
  merged.createdAt = Math.min(...[primary, ...secondaries].map(c => Number(c.createdAt) || now));
  merged.updatedAt = now;
  return { merged, conflicts, fieldReport, notesTruncated, extraDropped };
}

// Checks that the selected cards are connected through shared identifiers.
export function mergeConnectivity(primary, secondaries) {
  const all = [primary, ...secondaries];
  const keys = all.map(c => new Set(clientKeys(c)));
  const seen = new Set([0]), queue = [0];
  while (queue.length) {
    const i = queue.shift();
    for (let j = 0; j < all.length; j++) {
      if (seen.has(j)) continue;
      if ([...keys[i]].some(k => keys[j].has(k))) { seen.add(j); queue.push(j); }
    }
  }
  const disconnected = all.filter((_, i) => !seen.has(i)).map(c => String(c.id));
  let transitive = false;
  for (let i = 0; i < all.length && !transitive; i++) for (let j = i + 1; j < all.length; j++) {
    if (![...keys[i]].some(k => keys[j].has(k))) { transitive = true; break; }
  }
  const names = new Set(all.map(c => norm(c.name)).filter(Boolean));
  return { disconnected, needsOverride: disconnected.length > 0, transitive: transitive && disconnected.length === 0, nameMismatch: names.size > 1 };
}

async function sha256Hex(text) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, "0")).join("");
}

// ---------------------------------------------------------------- KV helpers

const cardKey = (chat, id) => "contactbook:" + chat + ":" + id;
const profileKey = (chat, orderId) => "client:" + chat + ":" + orderId;
const logKey = (chat, opId) => "mergelog:" + chat + ":" + opId;

async function listAll(kv, prefix) {
  const keys = [];
  let cursor;
  do {
    const page = await kv.list({ prefix, limit: 1000, ...(cursor ? { cursor } : {}) });
    keys.push(...page.keys);
    cursor = page.list_complete ? null : page.cursor;
  } while (cursor);
  return keys;
}

function validateIds(primaryId, mergeIds) {
  const primary = clean(primaryId);
  if (!ID_RE.test(primary)) return fail(400, "bad_input", "Не указана основная карточка.");
  if (!Array.isArray(mergeIds) || !mergeIds.length) return fail(400, "bad_input", "Выбери хотя бы одну карточку для объединения.");
  const ids = [...new Set(mergeIds.map(clean))];
  if (ids.length > MERGE_LIMIT) return fail(400, "too_many", "За один раз можно объединить не больше " + MERGE_LIMIT + " карточек с основной.");
  if (ids.some(id => !ID_RE.test(id))) return fail(400, "bad_input", "Некорректный ID карточки.");
  if (ids.includes(primary)) return fail(400, "bad_input", "Основная карточка не может быть в списке объединяемых.");
  return { ok: true, primaryId: primary, mergeIds: ids };
}

async function loadCards(kv, chat, ids) {
  const cards = [];
  for (const id of ids) {
    const raw = await kv.get(cardKey(chat, id));
    if (!raw) return fail(404, "not_found", "Карточка клиента не найдена: " + id);
    let card;
    try { card = JSON.parse(raw); } catch { return fail(500, "corrupt", "Карточка клиента повреждена: " + id); }
    if (!card || String(card.id) !== id) return fail(500, "corrupt", "Карточка клиента повреждена: " + id);
    if (card.mergedInto) return fail(409, "already_merged", "Карточка «" + (card.name || id) + "» уже объединена с другой. Обнови страницу.");
    cards.push(card);
  }
  return { ok: true, cards };
}

// Order profiles that explicitly point to one of the given contactbook cards.
async function findLinkedProfiles(kv, chat, cardIds) {
  const prefix = "client:" + chat + ":";
  const keys = await listAll(kv, prefix);
  const linked = [];
  for (let i = 0; i < keys.length; i += 20) {
    const batch = keys.slice(i, i + 20);
    const values = await Promise.all(batch.map(k => kv.get(k.name)));
    values.forEach((raw, n) => {
      if (!raw) return;
      try {
        const profile = JSON.parse(raw);
        const target = String(profile?.contactBookId || "");
        if (target && cardIds.has(target)) linked.push({ key: batch[n].name, orderId: batch[n].name.slice(prefix.length), contactBookId: target });
      } catch { /* a corrupt profile is left untouched */ }
    });
  }
  return linked.sort((a, b) => a.key.localeCompare(b.key));
}

async function buildMergeContext(kv, chat, primaryId, mergeIds) {
  const valid = validateIds(primaryId, mergeIds);
  if (!valid.ok) return valid;
  const loaded = await loadCards(kv, chat, [valid.primaryId, ...valid.mergeIds]);
  if (!loaded.ok) return loaded;
  const [primary, ...secondaries] = loaded.cards;
  const links = await findLinkedProfiles(kv, chat, new Set(valid.mergeIds));
  const token = await sha256Hex(JSON.stringify({
    p: primary, s: [...secondaries].sort((a, b) => String(a.id).localeCompare(String(b.id))), l: links.map(x => [x.key, x.contactBookId])
  }));
  return { ok: true, primary, secondaries, links, token, ids: valid };
}

function logMeta(entry) {
  const cut = (v, n) => String(v || "").slice(0, n);
  return {
    opId: entry.opId, at: entry.at, status: entry.status, primaryId: entry.primaryId, primaryName: cut(entry.before?.primary?.name, 30),
    mergedNames: Object.values(entry.before?.secondaries || {}).slice(0, 3).map(c => cut(c.name, 30)), count: entry.mergeIds.length,
    relinked: (entry.relinked || []).length, rolledBackAt: entry.rolledBackAt || 0
  };
}
const saveLog = (kv, chat, entry) => kv.put(logKey(chat, entry.opId), JSON.stringify(entry), { expirationTtl: MERGELOG_TTL, metadata: logMeta(entry) });

// ---------------------------------------------------------------- merge: preview / apply / rollback

export async function previewMerge(kv, chat, { primaryId, mergeIds } = {}) {
  const ctx = await buildMergeContext(kv, chat, primaryId, mergeIds);
  if (!ctx.ok) return ctx;
  const plan = planMerge(ctx.primary, ctx.secondaries);
  const connectivity = mergeConnectivity(ctx.primary, ctx.secondaries);
  const primaryKeys = new Set(clientKeys(ctx.primary));
  return {
    ok: true, previewToken: ctx.token, mergeLimit: MERGE_LIMIT,
    primary: ctx.primary,
    secondaries: ctx.secondaries.map(s => ({ id: String(s.id), name: String(s.name || ""), company: String(s.company || ""), contact: String(s.contact || ""), phone: String(s.phone || ""), email: String(s.email || ""), sharedWithPrimary: clientKeys(s).filter(k => primaryKeys.has(k)) })),
    merged: plan.merged, conflicts: plan.conflicts, fieldReport: plan.fieldReport,
    notesTruncated: plan.notesTruncated, extraDropped: plan.extraDropped,
    relink: ctx.links.map(l => ({ orderId: l.orderId, fromCardId: l.contactBookId })),
    needsOverride: connectivity.needsOverride, disconnected: connectivity.disconnected,
    transitive: connectivity.transitive, nameMismatch: connectivity.nameMismatch
  };
}

export async function applyMerge(kv, chat, { primaryId, mergeIds, previewToken, confirm, override } = {}) {
  if (confirm !== true) return fail(400, "not_confirmed", "Объединение нужно подтвердить после просмотра.");
  const ctx = await buildMergeContext(kv, chat, primaryId, mergeIds);
  if (!ctx.ok) return ctx;
  if (!previewToken || previewToken !== ctx.token) return fail(409, "stale", "Данные изменились после предпросмотра. Открой предпросмотр заново.");
  const connectivity = mergeConnectivity(ctx.primary, ctx.secondaries);
  if (connectivity.needsOverride && override !== true) return fail(400, "needs_override", "У выбранных карточек нет общих контактов. Подтверди объединение вручную.");

  const now = Date.now(), opId = crypto.randomUUID();
  const plan = planMerge(ctx.primary, ctx.secondaries, { now });
  const entry = {
    opId, at: now, status: "applying", primaryId: ctx.ids.primaryId, mergeIds: ctx.ids.mergeIds, override: override === true,
    before: { primary: ctx.primary, secondaries: Object.fromEntries(ctx.secondaries.map(s => [String(s.id), s])) },
    relinked: ctx.links.map(l => ({ key: l.key, orderId: l.orderId, previous: l.contactBookId })),
    afterPrimaryUpdatedAt: plan.merged.updatedAt
  };
  await saveLog(kv, chat, entry); // snapshot first: whatever happens next can be undone

  try {
    for (const s of ctx.secondaries) {
      await kv.put(cardKey(chat, s.id), JSON.stringify({ ...s, mergedInto: ctx.ids.primaryId, mergedAt: now, mergeOpId: opId }), { expirationTtl: CONTACT_TTL });
    }
    let relinked = 0;
    for (const link of ctx.links) {
      const raw = await kv.get(link.key);
      if (!raw) continue;
      const profile = JSON.parse(raw);
      if (String(profile.contactBookId || "") !== link.contactBookId) continue; // changed meanwhile - leave it
      profile.contactBookId = ctx.ids.primaryId;
      await kv.put(link.key, JSON.stringify(profile), { expirationTtl: PROFILE_TTL });
      relinked++;
    }
    await kv.put(cardKey(chat, ctx.ids.primaryId), JSON.stringify(plan.merged), { expirationTtl: CONTACT_TTL });
    entry.status = "applied";
    await saveLog(kv, chat, entry);
    return { ok: true, opId, merged: plan.merged, relinked, archived: ctx.ids.mergeIds };
  } catch (error) {
    entry.status = "failed";
    entry.error = String(error?.message || error).slice(0, 300);
    try { await saveLog(kv, chat, entry); } catch { /* the snapshot written above still exists */ }
    const undo = await rollbackMerge(kv, chat, { opId, force: true }).catch(() => null);
    return fail(500, "merge_failed", "Объединение не завершилось" + (undo?.ok ? " и было автоматически отменено." : ". Открой журнал объединений и откати операцию."), { opId, autoRollback: !!undo?.ok });
  }
}

export async function rollbackMerge(kv, chat, { opId, force } = {}) {
  const id = clean(opId);
  if (!ID_RE.test(id)) return fail(400, "bad_input", "Не указана операция объединения.");
  const raw = await kv.get(logKey(chat, id));
  if (!raw) return fail(404, "not_found", "Операция объединения не найдена.");
  let entry;
  try { entry = JSON.parse(raw); } catch { return fail(500, "corrupt", "Журнал операции повреждён."); }
  if (entry.status === "rolled_back") return fail(409, "already_rolled_back", "Эта операция уже откачена.");

  const currentRaw = await kv.get(cardKey(chat, entry.primaryId));
  let current = null;
  try { current = currentRaw ? JSON.parse(currentRaw) : null; } catch { current = null; }
  const touched = entry.status === "applied" && current && Number(current.updatedAt) !== Number(entry.afterPrimaryUpdatedAt);
  if (touched && force !== true) {
    return fail(409, "primary_modified", "Основная карточка менялась после объединения. Откат вернёт её к состоянию до объединения и сотрёт эти правки.", { canForce: true });
  }

  let restoredLinks = 0, skippedLinks = 0;
  for (const s of Object.values(entry.before.secondaries)) {
    await kv.put(cardKey(chat, s.id), JSON.stringify(s), { expirationTtl: CONTACT_TTL });
  }
  for (const link of entry.relinked || []) {
    const rawProfile = await kv.get(link.key);
    if (!rawProfile) { skippedLinks++; continue; }
    const profile = JSON.parse(rawProfile);
    if (String(profile.contactBookId || "") !== entry.primaryId) { skippedLinks++; continue; } // re-linked by hand since
    profile.contactBookId = link.previous;
    await kv.put(link.key, JSON.stringify(profile), { expirationTtl: PROFILE_TTL });
    restoredLinks++;
  }
  await kv.put(cardKey(chat, entry.primaryId), JSON.stringify(entry.before.primary), { expirationTtl: CONTACT_TTL });

  entry.status = "rolled_back";
  entry.rolledBackAt = Date.now();
  await saveLog(kv, chat, entry);
  return { ok: true, opId: id, restoredCards: Object.keys(entry.before.secondaries).length + 1, restoredLinks, skippedLinks, primaryRecreated: !current };
}

// Newest first; uses KV list metadata so no per-record reads are needed.
export async function listMergeLog(kv, chat, limit = 20) {
  const keys = await listAll(kv, "mergelog:" + chat + ":");
  return keys.map(k => k.metadata).filter(Boolean).sort((a, b) => Number(b.at) - Number(a.at)).slice(0, limit);
}
