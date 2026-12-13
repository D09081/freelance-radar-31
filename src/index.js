const KEY_PREFIX = "order:";
const MAX_FEED_ITEMS = 50;
const KEYWORDS = [
  "создание сайта","создание сайтов","разработка сайта","разработка сайтов","сайт под ключ",
  "лендинг","landing page","landing","сайт-визитка","сайт визитка","корпоративный сайт",
  "интернет-магазин","интернет магазин","веб-сайт","веб сайт","доработка сайта","переделать сайт",
  "wordpress","tilda","битрикс","webflow",
  "telegram бот","телеграм бот","telegram-бот","телеграм-бот","чат-бот","чат бот",
  "бот для бизнеса","разработка бота","создать бота","бот в telegram","бот в телеграм",
  "автоматизация","автоматизировать","интеграция api","интеграция с api","api интеграция",
  "веб-разработка","веб разработка","программирование","разработчик","нужен программист",
  "парсер","парсинг","скрипт","написать скрипт","разработка crm","интеграция crm",
  "настроить api","подключить api","webhook","google sheets","автоматизация excel",
  "сделать сайт","нужен сайт","ищу разработчика","ищу программиста","нужен бот"
];

const CATEGORY_KEYWORDS = {
  sites: ["сайт","сайтов","лендинг","landing","wordpress","tilda","битрикс","webflow","интернет-магазин","интернет магазин","веб-сайт","веб сайт","сайт-визитка","сайт визитка","доработка сайта","переделать сайт"],
  bots: ["telegram бот","телеграм бот","telegram-бот","телеграм-бот","чат-бот","чат бот","бот для бизнеса","разработка бота","создать бота","бот в telegram","бот в телеграм"],
  auto: ["автоматизация","автоматизировать","интеграция api","интеграция с api","api интеграция","парсер","парсинг","скрипт","написать скрипт","разработка crm","интеграция crm","настроить api","подключить api","webhook","google sheets","автоматизация excel"]
};

const CATEGORY_LABELS = {
  sites: "🌐 САЙТЫ",
  bots: "🤖 БОТЫ",
  auto: "⚙️ АВТОМАТИЗАЦИЯ",
  other: "💼 ДРУГОЕ"
};

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/") return json({ok:true, app:"Freelance Radar 31", status:"running"});
    if (url.pathname === "/health") return json({ok:true, kv:!!env.RADAR_KV, bot:!!env.BOT_TOKEN});
    if (url.pathname === "/webhook" && request.method === "POST") {
      const update = await request.json().catch(() => null);
      if (update) ctx.waitUntil(handleUpdate(update, env));
      return json({ok:true});
    }
    if (url.pathname === "/setup" && request.method === "GET") {
      if (!env.BOT_TOKEN) return json({ok:false,error:"BOT_TOKEN secret is missing"},500);
      const hook = `${url.origin}/webhook`;
      const r = await tg(env, "setWebhook", {url:hook});
      return json(r);
    }
    return json({ok:false,error:"Not found"},404);
  },
  async scheduled(event, env, ctx) {
    ctx.waitUntil(scanFeeds(env));
  }
};

async function handleUpdate(update, env) {
  const msg = update.message;
  if (!msg?.chat?.id || !msg.text) return;
  const chatId = String(msg.chat.id);
  const text = msg.text.trim();
  const isAdmin = !env.ADMIN_CHAT_ID || chatId === String(env.ADMIN_CHAT_ID);

  if (text === "/start") {
    await tg(env,"sendMessage",{chat_id:chatId,text:
      "Привет! Я Freelance Radar 31.\n\nЯ собираю заявки на сайты, Telegram-ботов и автоматизацию.\n\nКоманды:\n/feed — последние найденные заказы\n/help — помощь\n\nТвой Telegram ID: " + chatId +
      (isAdmin ? "\n\nДоступ администратора активен." : "\n\nРежим просмотра.")});
    return;
  }
  if (text === "/help") {
    await tg(env,"sendMessage",{chat_id:chatId,text:"/feed — все заказы\n/sites — сайты\n/bots — Telegram-боты\n/auto — автоматизация и скрипты\n/add — добавить заказ вручную\n/start — перезапуск"});
    return;
  }
  const feedCommands = {"/feed":null,"/sites":"sites","/bots":"bots","/auto":"auto"};
  if (Object.prototype.hasOwnProperty.call(feedCommands,text)) {
    const category = feedCommands[text];
    const orders = (await getRecent(env,50)).filter(o=>!category || (o.category || classify(o.title+" "+o.description))===category).slice(0,10);
    if (!orders.length) {
      await tg(env,"sendMessage",{chat_id:chatId,text:"Пока нет заказов в этой категории. Новые заявки проверяются каждые 15 минут."});
      return;
    }
    await tg(env,"sendMessage",{chat_id:chatId,text:orders.map((o,i)=>formatOrder(o,i+1)).join("\n\n").slice(0,3900),disable_web_page_preview:true});
    return;
  }
  if (text.startsWith("/add ") && isAdmin) {
    const raw = text.slice(5).trim();
    const parts = raw.split("|").map(x=>x.trim());
    if (parts.length < 2) {
      await tg(env,"sendMessage",{chat_id:chatId,text:"Формат: /add Название заказа | https://ссылка | описание"});
      return;
    }
    const order = {id:crypto.randomUUID(),title:parts[0],url:parts[1],description:parts[2]||"",source:"Добавлено вручную",category:classify(parts[0]+" "+(parts[2]||"")),createdAt:Date.now()};
    await saveOrder(env,order);
    await tg(env,"sendMessage",{chat_id:chatId,text:"Заказ добавлен в ленту."});
    return;
  }
}

async function scanFeeds(env) {
  if (!env.RADAR_KV || !env.RSS_FEEDS) return;
  const feeds = env.RSS_FEEDS.split(/\s*,\s*/).filter(Boolean);
  for (const feedUrl of feeds) {
    try {
      const response = await fetch(feedUrl,{headers:{"user-agent":"FreelanceRadar31/1.0"}});
      if (!response.ok) continue;
      const xml = await response.text();
      const items = parseRss(xml).slice(0,MAX_FEED_ITEMS);
      for (const item of items) {
        const haystack = strip(item.title+" "+item.description).toLowerCase();
        if (!KEYWORDS.some(k=>haystack.includes(k))) continue;
        const id = await hash(item.link || item.title);
        if (await env.RADAR_KV.get("seen:"+id)) continue;
        const description = strip(item.description).slice(0,500);\n        const order = {id,title:item.title,url:item.link,description,source:new URL(feedUrl).hostname,category:classify(item.title+" "+description),createdAt:Date.now()};
        await saveOrder(env,order);
        await env.RADAR_KV.put("seen:"+id,"1",{expirationTtl:60*60*24*60});
        if (env.ADMIN_CHAT_ID && env.BOT_TOKEN) {
          await tg(env,"sendMessage",{chat_id:env.ADMIN_CHAT_ID,text:formatOrder(order),disable_web_page_preview:true});
        }
      }
    } catch (e) {
      console.log("Feed error",feedUrl,String(e));
    }
  }
}

function parseRss(xml) {
  const chunks = xml.match(/<(item|entry)\b[\s\S]*?<\/(item|entry)>/gi)||[];
  return chunks.map(chunk=>{
    const title = tag(chunk,"title") || "Заказ без названия";
    const link = tag(chunk,"link") || (chunk.match(/<link[^>]+href=["']([^"']+)/i)||[])[1] || "";
    const description = tag(chunk,"description") || tag(chunk,"summary") || tag(chunk,"content") || "";
    return {title:decode(title),link:decode(link),description:decode(description)};
  }).filter(x=>x.title && x.link);
}
function tag(s,name) {
  const m=s.match(new RegExp("<"+name+"\\b[^>]*>([\\s\\S]*?)<\/"+name+">","i"));
  return m?.[1] || "";
}
function decode(s) {
  return s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,"$1").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;/g,"'");
}
function strip(s) { return decode(s).replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim(); }
async function hash(s) {
  const bytes = new TextEncoder().encode(s);
  const digest = await crypto.subtle.digest("SHA-256",bytes);
  return [...new Uint8Array(digest)].map(b=>b.toString(16).padStart(2,"0")).join("");
}
async function saveOrder(env,order) {
  await env.RADAR_KV.put(KEY_PREFIX+order.id,JSON.stringify(order),{expirationTtl:60*60*24*30});
  await env.RADAR_KV.put("recent:"+order.id,String(order.createdAt),{expirationTtl:60*60*24*30});
}
async function getRecent(env,limit) {
  const listed = await env.RADAR_KV.list({prefix:KEY_PREFIX,limit:100});
  const orders=[];
  for (const key of listed.keys) {
    const raw=await env.RADAR_KV.get(key.name);
    if(raw) orders.push(JSON.parse(raw));
  }
  return orders.sort((a,b)=>b.createdAt-a.createdAt).slice(0,limit);
}
function classify(value) {
  const text = strip(value).toLowerCase();
  for (const category of ["sites","bots","auto"]) {
    if (CATEGORY_KEYWORDS[category].some(keyword=>text.includes(keyword))) return category;
  }
  return "other";
}
function formatOrder(o,n) {
  const category = o.category || classify(o.title+" "+o.description);
  return (n ? n+". " : "")+(CATEGORY_LABELS[category]||CATEGORY_LABELS.other)+"\\n💼 "+o.title+"\\n"+(o.description ? o.description+"\\n" : "")+"Источник: "+(o.source||"Не указан")+"\\n"+(o.url||"");
}
async function tg(env,method,payload) {
  if(!env.BOT_TOKEN) return {ok:false,description:"BOT_TOKEN is missing"};
  const r=await fetch("https://api.telegram.org/bot"+env.BOT_TOKEN+"/"+method,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(payload)});
  return await r.json();
}
function json(data,status=200) {
  return new Response(JSON.stringify(data),{status,headers:{"content-type":"application/json; charset=utf-8"}});
}
