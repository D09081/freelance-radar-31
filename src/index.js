import { DASHBOARD_HTML } from "./dashboard.js";
import { handlePublicRequest } from "./studio.js";
import { buildSalesModel, findDuplicates, previewMerge, applyMerge, rollbackMerge, listMergeLog } from "./crm.js";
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

const REJECT_TITLE_PATTERNS = [
  /\bваканси[яи]\b/i, /\bрезюме\b/i, /\bищу работу\b/i,
  /\bработа в офисе\b/i, /\bполная занятость\b/i, /\bчастичная занятость\b/i,
  /\bстажировк[аи]\b/i, /\bобучени[ея]\b/i, /\bкурс[аы]?\b/i,
  /\bвакансия для\b/i, /\bзарплата\b/i, /\bоклад\b/i
];
const REQUEST_PATTERNS = [
  /нужен|нужна|нужно|требуется|ищу исполнителя|ищем исполнителя|закажу|заказать|сделать|создать|создание|разработать|разработка|доработать|доработка|написать|подключить|настроить|ищу специалиста|есть задача|есть проект|техническое задание|сайт под ключ|бот под ключ/i
];

// Reject freelancer self-promotion: the radar is for buyers looking for a contractor.
const SELF_PROMOTION_PATTERNS = [
  /предлагаю\s+(?:свои\s+)?услуг/i,
  /оказываю\s+услуг/i,
  /ищу\s+(?:новых\s+)?(?:клиентов|заказчиков|заказы|проекты)/i,
  /ищу\s+заказ\b/i,
  /готов(?:а|ы)?\s+взять\s+(?:заказ|проект)/i,
  /возьму\s+(?:заказ|проект)/i,
  /есть\s+свободн(?:ое|ые)\s+врем/i,
  /открыт(?:а|ы)?\s+к\s+заказ/i,
  /набираю\s+клиент/i,
  /мои\s+услуг/i,
  /портфолио\s+работ/i
];

const CATEGORY_LABELS = {
  sites: "🌐 САЙТЫ",
  bots: "🤖 БОТЫ",
  auto: "⚙️ АВТОМАТИЗАЦИЯ",
  other: "💼 ДРУГОЕ"
};

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/app" && request.method === "GET") return new Response(DASHBOARD_HTML,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"no-store","content-security-policy":"default-src 'self' https://telegram.org; script-src 'self' 'unsafe-inline' https://telegram.org; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'"}});
    if (url.pathname === "/api/dashboard" && (request.method === "GET" || request.method === "POST")) {
      try { return await handleDashboardApi(request,env); }
      catch (error) {
        console.error("dashboard_api_failed", error?.stack || error?.message || error);
        return json({ok:false,error:"Сервер не смог собрать данные кабинета.",code:"DASHBOARD_LOAD_FAILED",detail:String(error?.message||"Unknown server error").slice(0,220)},503);
      }
    }
    if (url.pathname === "/" || url.pathname.startsWith("/services/") || url.pathname === "/blog" || url.pathname.startsWith("/blog/") || url.pathname === "/robots.txt" || url.pathname === "/sitemap.xml" || url.pathname === "/api/public-lead") {
      const publicResponse = await handlePublicRequest(request, env);
      if (publicResponse) return publicResponse;
    }
    if (url.pathname === "/health") {
      if (url.searchParams.get("deep") === "1") {
        const started=Date.now(),checks={binding:!!env.RADAR_KV,bot:!!env.BOT_TOKEN};
        if(env.RADAR_KV){
          try {
            await env.RADAR_KV.get("sources:config");
            checks.kvRead="ok";
          } catch(error) {
            checks.kvRead="failed";
            checks.kvReadError=String(error?.message||error).slice(0,180);
          }
          try {
            const page=await env.RADAR_KV.list({prefix:"order:",limit:1});
            checks.kvList="ok";
            checks.orderKeysSample=page.keys.length;
          } catch(error) {
            checks.kvList="failed";
            checks.kvListError=String(error?.message||error).slice(0,180);
          }
        }
        checks.elapsedMs=Date.now()-started;
        return json({ok:checks.binding&&checks.kvRead==="ok"&&checks.kvList==="ok",checks});
      }
      return json({ok:true,kv:!!env.RADAR_KV,bot:!!env.BOT_TOKEN});
    }
    if (url.pathname === "/webhook" && request.method === "POST") {
      const update = await request.json().catch(() => null);
      if (update) ctx.waitUntil(handleUpdate(update, env));
      return json({ok:true});
    }
    if (url.pathname === "/setup" && request.method === "GET") {
      if (!env.BOT_TOKEN) return json({ok:false,error:"BOT_TOKEN secret is missing"},500);
      const hook = `${url.origin}/webhook`;
      const webhook = await tg(env, "setWebhook", {url:hook});
      const menu = await tg(env, "setChatMenuButton", {menu_button:{type:"web_app",text:"Открыть кабинет",web_app:{url:`${url.origin}/app`}}});
      return json({ok:!!webhook?.ok&&!!menu?.ok,webhook,menu,dashboard:`${url.origin}/app`});
    }
    return json({ok:false,error:"Not found"},404);
  },
  async scheduled(event, env, ctx) {
    ctx.waitUntil(runScheduledTasks(env,event));
  }
};


const CRM_STAGES = ["new","sent","replied","discussion","agreed","in_progress","completed","paid","closed"];
const CRM_LABELS = {new:"Новый",sent:"Отклик отправлен",replied:"Ответили",discussion:"Обсуждение",agreed:"Договорились",in_progress:"В работе",completed:"Выполнено",paid:"Оплачено",closed:"Сделка не состоялась"};
const CATEGORY_NAMES = {sites:"Сайты",bots:"Боты",auto:"Автоматизация",other:"Другое"};
async function hmacSha256(keyBytes,message){
  const key=await crypto.subtle.importKey("raw",keyBytes,{name:"HMAC",hash:"SHA-256"},false,["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC",key,new TextEncoder().encode(message)));
}
function hexBytes(bytes){return [...bytes].map(x=>x.toString(16).padStart(2,"0")).join("");}
function safeEqual(a,b){if(typeof a!=="string"||typeof b!=="string"||a.length!==b.length)return false;let diff=0;for(let i=0;i<a.length;i++)diff|=a.charCodeAt(i)^b.charCodeAt(i);return diff===0;}
async function verifyTelegramInitData(initData,botToken){
  if(!initData||!botToken)return null;
  const params=new URLSearchParams(initData),hashValue=params.get("hash");
  if(!hashValue)return null;
  const authDate=Number(params.get("auth_date")||0),now=Math.floor(Date.now()/1000);
  if(!Number.isFinite(authDate)||authDate>now+60||now-authDate>86400)return null;
  params.delete("hash");
  const checkString=[...params.entries()].sort(([a],[b])=>a.localeCompare(b)).map(([k,v])=>k+"="+v).join("\n");
  const secret=await hmacSha256(new TextEncoder().encode("WebAppData"),botToken);
  const calculated=hexBytes(await hmacSha256(secret,checkString));
  if(!safeEqual(calculated,hashValue))return null;
  try{return JSON.parse(params.get("user")||"null");}catch{return null;}
}

async function auditPublicWebsite(rawUrl){
  let current;try{current=new URL(String(rawUrl||""));}catch{return {ok:false,error:"Некорректный адрес сайта."};}
  const blockedHost=h=>!h||h.length>253||!h.includes(".")||h==="localhost"||h.endsWith(".local")||h.endsWith(".internal")||/^\d{1,3}(\.\d{1,3}){3}$/.test(h)||h.includes(":")||!/^[a-z0-9.-]+$/i.test(h);
  const isPublicIp=value=>{const p=String(value||"").split(".").map(Number);if(p.length!==4||p.some(n=>!Number.isInteger(n)||n<0||n>255))return false;return !(p[0]===10||p[0]===127||p[0]===0||p[0]===169&&p[1]===254||p[0]===172&&p[1]>=16&&p[1]<=31||p[0]===192&&p[1]===168||p[0]>=224);};
  const isPublicV6=value=>{const v=String(value||"").toLowerCase();return /^[23][0-9a-f:]*$/.test(v)&&!v.startsWith("::ffff:");};
  const safeHost=async u=>{
    if(!["http:","https:"].includes(u.protocol)||u.username||u.password||blockedHost(u.hostname)||![80,443].includes(Number(u.port||(u.protocol==="https:"?443:80))))return false;
    try{const response=await fetch("https://cloudflare-dns.com/dns-query?name="+encodeURIComponent(u.hostname)+"&type=A",{headers:{accept:"application/dns-json"},signal:AbortSignal.timeout(4500)});const dns=await response.json();const ips=(dns.Answer||[]).filter(x=>x.type===1).map(x=>x.data);const v6r=await fetch("https://cloudflare-dns.com/dns-query?name="+encodeURIComponent(u.hostname)+"&type=AAAA",{headers:{accept:"application/dns-json"},signal:AbortSignal.timeout(3500)});const v6=await v6r.json();const v6ips=(v6.Answer||[]).filter(x=>x.type===28).map(x=>x.data);return dns.Status===0&&ips.length>0&&ips.every(isPublicIp)&&v6ips.every(isPublicV6);}catch{return false;}
  };
  let response=null,started=Date.now();
  for(let hop=0;hop<4;hop++){
    if(!await safeHost(current))return {ok:false,error:"Адрес отклонён: домен не прошёл проверку публичного DNS/IP."};
    try{response=await fetch(current.toString(),{method:"GET",redirect:"manual",headers:{"user-agent":"FreelanceRadar31-SiteCheck/1.0","accept":"text/html,application/xhtml+xml"},signal:AbortSignal.timeout(7000)});}catch{return {ok:false,error:"Сайт не ответил или соединение было прервано."};}
    if(response.status>=300&&response.status<400){const location=response.headers.get("location");if(!location)return {ok:false,error:"Сайт перенаправляет без адреса назначения."};if(hop===3)return {ok:false,error:"Слишком много перенаправлений."};try{current=new URL(location,current);}catch{return {ok:false,error:"Некорректное перенаправление."};}continue;}
    break;
  }
  if(!response)return {ok:false,error:"Не удалось проверить сайт."};
  const contentType=response.headers.get("content-type")||"";
  if(!/text\/html|application\/xhtml\+xml/i.test(contentType))return {ok:true,url:current.toString(),status:response.status,https:current.protocol==="https:",responseMs:Date.now()-started,checks:[{key:"status",label:"HTTP-ответ",ok:response.ok,detail:"Код "+response.status},{key:"https",label:"HTTPS",ok:current.protocol==="https:",detail:current.protocol==="https:"?"Защищённое соединение":"Сайт использует HTTP"}],note:"Сервер не вернул HTML-страницу; проверка содержимого пропущена."};
  const html=(await response.text()).slice(0,600000);
  const title=(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)||[])[1]?.replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim().slice(0,180)||"";
  const description=(html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)/i)||html.match(/<meta[^>]+content=["']([^"']*)["'][^>]+name=["']description["']/i)||[])[1]||"";
  const viewport=/<meta[^>]+name=["']viewport["']/i.test(html),hasContact=/контакт|контакты|contact|mailto:|tel:/i.test(html);
  const checks=[
    {key:"status",label:"HTTP-ответ",ok:response.ok,detail:"Код "+response.status},
    {key:"https",label:"HTTPS",ok:current.protocol==="https:",detail:current.protocol==="https:"?"Защищённое соединение":"Сайт использует HTTP"},
    {key:"title",label:"Заголовок страницы",ok:!!title,detail:title||"Тег title не найден"},
    {key:"description",label:"Meta description",ok:!!description,detail:description?"Описание найдено":"Meta description не найден"},
    {key:"viewport",label:"Мобильный viewport",ok:viewport,detail:viewport?"Мета-тег viewport найден":"Мета-тег viewport не обнаружен"},
    {key:"contact",label:"Контактные признаки",ok:hasContact,detail:hasContact?"В HTML найдены контактные слова или ссылки":"Явные контактные признаки не найдены"}
  ];
  const techStack=[];
  const addTech=(name,detail)=>techStack.push({name,detail});
  if(/wp-content|wp-includes|wordpress/i.test(html))addTech("WordPress","Обнаружены характерные пути или маркеры WordPress");
  if(/cdn\.tildacdn\.com|tildacdn|tilda/i.test(html))addTech("Tilda","Обнаружены ресурсы Tilda");
  if(/bitrix|\bBX\./i.test(html))addTech("1C-Битрикс","Обнаружены характерные маркеры Bitrix");
  if(/webflow\.com|w-nav|w-ix/i.test(html))addTech("Webflow","Обнаружены ресурсы или классы Webflow");
  if(/__next|_next\/static|next\/dist/i.test(html))addTech("Next.js","Обнаружены характерные ресурсы Next.js");
  if(/__nuxt|_nuxt\//i.test(html))addTech("Nuxt","Обнаружены характерные ресурсы Nuxt");
  if(/cdn\.shopify\.com|shopify/i.test(html))addTech("Shopify","Обнаружены ресурсы Shopify");
  if(/jquery(?:\.min)?\.js|jquery\.com/i.test(html))addTech("jQuery","Обнаружена библиотека jQuery");
  if(/react(?:\.production)?\.min\.js|react-dom/i.test(html))addTech("React","Обнаружены маркеры React");
  if(/googletagmanager\.com|google-analytics\.com|gtag\(/i.test(html))addTech("Google Analytics / Tag Manager","Обнаружены скрипты аналитики Google");
  if(/yandex\.ru\/metrika|mc\.yandex\.ru/i.test(html))addTech("Яндекс Метрика","Обнаружен счётчик Яндекс Метрики");
  const opportunities=[];
  if(!viewport)opportunities.push({key:"mobile",title:"Проверить мобильную адаптацию",service:"Адаптация сайта под смартфоны",reason:"В HTML не найден meta viewport"});
  if(!description)opportunities.push({key:"seo",title:"Добавить meta description",service:"Базовая SEO-настройка",reason:"Не найдено meta description"});
  if(!title)opportunities.push({key:"title",title:"Настроить заголовок страницы",service:"SEO и структура страниц",reason:"Не найден тег title"});
  if(!hasContact)opportunities.push({key:"contact",title:"Улучшить доступность контактов",service:"Формы заявок и контакты",reason:"Не обнаружены явные контактные признаки"});
  if(current.protocol!=="https:")opportunities.push({key:"https",title:"Проверить подключение HTTPS",service:"Настройка HTTPS",reason:"Сайт использует HTTP"});
  return {ok:true,url:current.toString(),status:response.status,https:current.protocol==="https:",responseMs:Date.now()-started,title,description:description.slice(0,300),checks,techStack,opportunities,checkedAt:Date.now(),note:"Технологии определяются по публичным HTML-маркерам и могут быть неполными. Проверка поверхностная и не является полноценным SEO-, security- или UX-аудитом."};
}

async function handleDashboardApi(request,env){
  const initData=request.headers.get("X-Telegram-Init-Data")||"";
  const user=await verifyTelegramInitData(initData,env.BOT_TOKEN);
  if(!user?.id)return json({ok:false,error:"Telegram authorization failed. Close and reopen the Mini App from the bot menu."},401);
  if(env.ADMIN_CHAT_ID&&String(user.id)!==String(env.ADMIN_CHAT_ID))return json({ok:false,error:"Нет доступа к панели."},403);
  const chatId=String(user.id);
  if(request.method==="POST"){
    const body=await request.json().catch(()=>null);
    if(!body||typeof body!=="object")return json({ok:false,error:"Некорректные данные."},400);
    const action=String(body.action||"");
    if(action==="market_assets_save"){
      if(!Array.isArray(body.assets)||body.assets.length>300)return json({ok:false,error:"Можно хранить не более 300 активов."},400);
      const types=["site","bot","saas","app","code","domain","other"],statuses=["watch","review","planned","owned","improving","listed","sold","rejected"],seen=new Set(),assets=[];
      const cleanUrl=value=>{let v=String(value||"").trim().slice(0,1000);if(!v)return "";try{const u=new URL(v);return ["http:","https:"].includes(u.protocol)?u.toString():"";}catch{return "";}};
      for(const item of body.assets){if(!item||typeof item!=="object")continue;const id=String(item.id||crypto.randomUUID()).slice(0,64),title=String(item.title||"").trim().slice(0,160);if(!title||seen.has(id))continue;seen.add(id);
        const amount=value=>{const n=Number(value);return Number.isFinite(n)?Math.max(0,Math.min(1000000000,n)):0;};
        assets.push({id,title,type:types.includes(item.type)?item.type:"other",status:statuses.includes(item.status)?item.status:"watch",sourceUrl:cleanUrl(item.sourceUrl),price:amount(item.price),upgradeCost:amount(item.upgradeCost),salePrice:amount(item.salePrice),monthlyNet:amount(item.monthlyNet),description:String(item.description||"").trim().slice(0,1800),notes:String(item.notes||"").trim().slice(0,3000),source:String(item.source||"Добавлено вручную").slice(0,120),createdAt:Number(item.createdAt)||Date.now(),updatedAt:Date.now()});
      }
      await env.RADAR_KV.put("marketassets:"+chatId,JSON.stringify(assets));return json({ok:true,assets});
    }
    if(action==="product_ideas_save"){
      if(!Array.isArray(body.products)||body.products.length>100)return json({ok:false,error:"Можно сохранить не более 100 продуктовых идей."},400);
      const statuses=["idea","planned","building","launched","paused","closed"],seen=new Set(),products=[];
      for(const item of body.products){
        if(!item||typeof item!=="object")continue;
        const id=String(item.id||crypto.randomUUID()).slice(0,64),title=String(item.title||"").trim().slice(0,140);
        if(!title||seen.has(id))continue;seen.add(id);
        products.push({id,title,problem:String(item.problem||"").trim().slice(0,1200),audience:String(item.audience||"").trim().slice(0,500),solution:String(item.solution||"").trim().slice(0,1200),features:Array.isArray(item.features)?item.features.slice(0,20).map(x=>String(x).slice(0,160)):[],category:["sites","bots","auto","other"].includes(item.category)?item.category:"other",demandCount:Math.max(0,Math.min(5000,Number(item.demandCount)||0)),budgetSamples:Array.isArray(item.budgetSamples)?item.budgetSamples.slice(0,30).map(x=>Math.max(0,Math.min(100000000,Number(x)||0))):[],status:statuses.includes(item.status)?item.status:"idea",monetization:String(item.monetization||"").slice(0,500),notes:String(item.notes||"").slice(0,2000),createdAt:Number(item.createdAt)||Date.now(),updatedAt:Date.now()});
      }
      await env.RADAR_KV.put("productideas:"+chatId,JSON.stringify(products));
      return json({ok:true,products});
    }
    if(action==="website_audit"){
      const leadId=String(body.leadId||"").slice(0,64),raw=await env.RADAR_KV.get("leads:"+chatId);let leads=[];try{leads=raw?JSON.parse(raw):[];}catch{}
      const lead=Array.isArray(leads)?leads.find(x=>x.id===leadId):null;if(!lead)return json({ok:false,error:"Клиент не найден."},404);
      if(!lead.website)return json({ok:false,error:"Сначала добавь сайт в карточку клиента."},400);
      const audit=await auditPublicWebsite(lead.website);if(!audit.ok)return json({ok:false,error:audit.error},400);
      lead.audit=audit;lead.updatedAt=Date.now();await env.RADAR_KV.put("leads:"+chatId,JSON.stringify(leads));
      return json({ok:true,audit,lead});
    }
    if(action==="leads_save"){
      if(!Array.isArray(body.leads)||body.leads.length>300)return json({ok:false,error:"Можно хранить не более 300 потенциальных клиентов."},400);
      const statuses=["new","audited","prepared","contacted","replied","interested","client","rejected"],categories=["sites","bots","auto","other"],seen=new Set(),leads=[];
      for(const item of body.leads){if(!item||typeof item!=="object")continue;const id=String(item.id||crypto.randomUUID()).slice(0,64),name=String(item.name||"").trim().slice(0,140);if(!name||seen.has(id))continue;
        const cleanUrl=value=>{let v=String(value||"").trim().slice(0,500);if(!v)return "";try{const u=new URL(v);return ["http:","https:"].includes(u.protocol)?v:"";}catch{return "";}};
        seen.add(id);leads.push({id,name,company:String(item.company||"").trim().slice(0,140),category:categories.includes(item.category)?item.category:"other",city:String(item.city||"").trim().slice(0,100),website:cleanUrl(item.website),contact:String(item.contact||"").trim().slice(0,200),sourceUrl:cleanUrl(item.sourceUrl),need:String(item.need||"").trim().slice(0,1000),notes:String(item.notes||"").trim().slice(0,3000),status:statuses.includes(item.status)?item.status:"new",audit:item.audit&&typeof item.audit==="object"?item.audit:null,draftPitch:String(item.draftPitch||"").slice(0,5000),automation:item.automation&&typeof item.automation==="object"?{lastAttempt:Number(item.automation.lastAttempt)||0,lastSuccess:Number(item.automation.lastSuccess)||0,lastError:String(item.automation.lastError||"").slice(0,180)}:{},history:Array.isArray(item.history)?item.history.slice(-100).map(e=>({id:String(e.id||crypto.randomUUID()).slice(0,64),type:String(e.type||"note").slice(0,30),text:String(e.text||"").slice(0,500),at:Number(e.at)||Date.now()})):[],createdAt:Number(item.createdAt)||Date.now(),updatedAt:Date.now()});
      }
      await env.RADAR_KV.put("leads:"+chatId,JSON.stringify(leads));return json({ok:true,leads});
    }
    if(action==="pitch_templates_save"){
      if(!Array.isArray(body.templates)||body.templates.length>50)return json({ok:false,error:"Можно сохранить не более 50 шаблонов."},400);
      const templates=[],seen=new Set();
      for(const item of body.templates){
        if(!item||typeof item!=="object")continue;
        const id=String(item.id||crypto.randomUUID()).slice(0,64);
        const title=String(item.title||"").trim().slice(0,80);
        const category=["sites","bots","auto","other","all"].includes(item.category)?item.category:"all";
        const content=String(item.content||"").trim().slice(0,5000);
        if(!title||!content||seen.has(id))continue;
        seen.add(id);templates.push({id,title,category,content,updatedAt:Date.now()});
      }
      await env.RADAR_KV.put("pitchtemplates:"+chatId,JSON.stringify(templates));
      return json({ok:true,templates});
    }
    if(action==="studio_generate_draft"){
      if(!env.GEMINI_API_KEY)return json({ok:false,error:"Не подключён Gemini API. Добавь GEMINI_API_KEY в Cloudflare Worker Secrets."},503);
      const topic=String(body.topic||"").trim().slice(0,240);
      if(topic.length<8)return json({ok:false,error:"Напиши тему статьи — хотя бы несколько слов."},400);
      const date=moscowDateParts().date.replace(/-/g,"");
      const usageKey="studio:ai:usage:"+chatId+":"+date;
      const used=Number(await env.RADAR_KV.get(usageKey)||0);
      if(used>=3)return json({ok:false,error:"Лимит генерации на сегодня — 3 черновика. Попробуй завтра."},429);
      const model=String(env.GEMINI_MODEL||"gemini-3.8-flash").trim().replace(/[^a-zA-Z0-9._-]/g,"").slice(0,80);
      const prompt="Ты редактор небольшой независимой веб-студии Radar Studio. Пиши на русском языке, полезно и конкретно. Наша реальная специализация: Telegram-боты, сайты и лендинги, Telegram Mini Apps, интеграции API и автоматизация бизнес-процессов. Тема статьи: "+topic+". Создай самостоятельную практическую SEO-статью для владельца малого бизнеса. Не выдумывай клиентские кейсы, отзывы, цифры, статистику, цены, гарантии, сроки или факты о нашей компании. Не заявляй, что мы делали проекты, которых нет. Не обещай позиции в поиске или рост продаж. Объясняй пошагово, приводи нейтральные примеры и чек-листы. В конце добавь ненавязчивый призыв обсудить похожую задачу с Radar Studio. Верни только JSON с полями title (до 100 символов), description (120–220 символов), content (полный текст 5000–9000 символов, обычный текст с абзацами и маркированными пунктами через дефис).";
      let response;
      try{
        response=await fetch("https://generativelanguage.googleapis.com/v1beta/models/"+model+":generateContent",{method:"POST",headers:{"content-type":"application/json","x-goog-api-key":env.GEMINI_API_KEY},body:JSON.stringify({contents:[{role:"user",parts:[{text:prompt}]}],generationConfig:{responseMimeType:"application/json",maxOutputTokens:5000}}),signal:AbortSignal.timeout(45000)});
      }catch(error){return json({ok:false,error:"Gemini не ответил: "+String(error?.message||"ошибка соединения").slice(0,140)},502);}
      const result=await response.json().catch(()=>null);
      if(!response.ok)return json({ok:false,error:"Gemini API вернул HTTP "+response.status+". Проверь ключ, модель и квоту.",detail:String(result?.error?.message||"").slice(0,180)},502);
      const rawText=result?.candidates?.[0]?.content?.parts?.map(p=>p.text||"").join("")||"";
      let draft;try{draft=JSON.parse(rawText);}catch{return json({ok:false,error:"Модель вернула некорректный формат. Попробуй ещё раз."},502);}
      const title=String(draft.title||"").trim().slice(0,180),description=String(draft.description||"").trim().slice(0,320),content=String(draft.content||"").trim().slice(0,18000);
      if(title.length<8||description.length<20||content.length<1200)return json({ok:false,error:"Черновик получился слишком коротким. Попробуй уточнить тему."},502);
      let articles=[];try{articles=JSON.parse(await env.RADAR_KV.get("studio:articles")||"[]");if(!Array.isArray(articles))articles=[];}catch{}
      const base=title.toLowerCase().replace(/ё/g,"е").replace(/[^a-zа-я0-9]+/gi,"-").replace(/^-|-$/g,"").slice(0,80)||"material";
      const slug=base+"-"+Date.now().toString(36);
      const article={id:crypto.randomUUID(),title,slug,description,content,status:"draft",publishAt:0,publishedAt:0,createdAt:Date.now(),updatedAt:Date.now(),generatedBy:model,topic};
      articles.unshift(article);await env.RADAR_KV.put("studio:articles",JSON.stringify(articles.slice(0,200)));await env.RADAR_KV.put(usageKey,String(used+1),{expirationTtl:172800});
      return json({ok:true,article,articles,remaining:2-used});
    }
    if(action==="studio_automation_save"){
      const topics=Array.isArray(body.topics)?body.topics.slice(0,40).map(x=>String(x||"").trim().slice(0,180)).filter(x=>x.length>=8):[];
      if(body.enabled&&topics.length<3)return json({ok:false,error:"Для автопилота добавь хотя бы 3 темы."},400);
      const current={enabled:!!body.enabled,topics,frequency:"weekly",updatedAt:Date.now()};
      let previous={};try{previous=JSON.parse(await env.RADAR_KV.get("studio:automation")||"{}");}catch{}
      const config={...current,lastWeek:previous.lastWeek||"",nextIndex:Number(previous.nextIndex)||0};
      await env.RADAR_KV.put("studio:automation",JSON.stringify(config));
      return json({ok:true,automation:config});
    }
    if(action==="studio_article_save"){
      const id=String(body.id||crypto.randomUUID()).slice(0,64);
      const title=String(body.title||"").trim().slice(0,180);
      const description=String(body.description||"").trim().slice(0,320);
      const content=String(body.content||"").trim().slice(0,18000);
      const status=["draft","scheduled","published"].includes(body.status)?body.status:"draft";
      const publishAt=Number(body.publishAt)||0;
      if(title.length<8||description.length<20||content.length<120)return json({ok:false,error:"Добавь заголовок, описание и полноценный текст материала."},400);
      if(status==="scheduled"&&(!publishAt||publishAt<Date.now()-60000))return json({ok:false,error:"Для отложенной публикации выбери время в будущем."},400);
      let articles=[];try{articles=JSON.parse(await env.RADAR_KV.get("studio:articles")||"[]");if(!Array.isArray(articles))articles=[];}catch{}
      const slug=String(body.slug||title.toLowerCase().replace(/ё/g,"е").replace(/[^a-zа-я0-9]+/gi,"-").replace(/^-|-$/g,"")).slice(0,90);
      if(!slug)return json({ok:false,error:"Не удалось создать адрес материала."},400);
      const previous=articles.find(x=>x.id===id);
      const article={id,title,slug,description,content,status,publishAt:status==="scheduled"?publishAt:0,publishedAt:status==="published"?(previous?.publishedAt||Date.now()):0,updatedAt:Date.now(),createdAt:previous?.createdAt||Date.now()};
      if(articles.some(x=>x.slug===slug&&x.id!==id))return json({ok:false,error:"Такой адрес статьи уже занят."},409);
      articles=articles.filter(x=>x.id!==id);articles.unshift(article);
      await env.RADAR_KV.put("studio:articles",JSON.stringify(articles.slice(0,200)));
      let promoted=false;
      if(article.status==="published"&&!article.promotedAt){
        promoted=await promoteStudioArticle(env,article);
        if(promoted){article.promotedAt=Date.now();articles[0]=article;await env.RADAR_KV.put("studio:articles",JSON.stringify(articles.slice(0,200)));}
      }
      return json({ok:true,article,articles:articles.slice(0,200),promoted});
    }
    if(action==="studio_article_delete"){
      const id=String(body.id||"").slice(0,64);let articles=[];try{articles=JSON.parse(await env.RADAR_KV.get("studio:articles")||"[]");}catch{}
      if(!Array.isArray(articles))articles=[];
      articles=articles.filter(x=>x.id!==id);await env.RADAR_KV.put("studio:articles",JSON.stringify(articles));
      return json({ok:true,articles});
    }
    if(action==="studio_inquiry_status"){
      const id=String(body.id||"").slice(0,64),status=["new","in_progress","done","spam"].includes(body.status)?body.status:"new";
      let inquiries=[];try{inquiries=JSON.parse(await env.RADAR_KV.get("studio:inquiries")||"[]");}catch{}
      if(!Array.isArray(inquiries))inquiries=[];
      const item=inquiries.find(x=>x.id===id);if(!item)return json({ok:false,error:"Заявка не найдена."},404);
      item.status=status;item.updatedAt=Date.now();await env.RADAR_KV.put("studio:inquiries",JSON.stringify(inquiries));
      let crmLeads=[];try{crmLeads=JSON.parse(await env.RADAR_KV.get("leads:"+chatId)||"[]");}catch{}
      if(Array.isArray(crmLeads)){const crmLead=crmLeads.find(x=>x.id===id);if(crmLead){crmLead.status=({new:"new",in_progress:"prepared",done:"contacted",spam:"rejected"})[status];crmLead.updatedAt=Date.now();await env.RADAR_KV.put("leads:"+chatId,JSON.stringify(crmLeads));}}
      return json({ok:true,inquiries});
    }
    if(action==="backup_export"){
      const prefixes=["order:","status:"+chatId+":","client:"+chatId+":","contactbook:"+chatId+":","note:"+chatId+":","reminder:"+chatId+":","favorite:"+chatId+":","sources:config","settings:alert_threshold","settings:radar_min_budget","settings:radar_notify_enabled","settings:radar_categories","settings:radar_excluded","pitchtemplates:"+chatId,"leads:"+chatId,"productideas:"+chatId,"marketassets:"+chatId,"studio:articles","studio:inquiries","studio:automation","mergelog:"+chatId+":"];
      const keys=new Map();
      for(const prefix of prefixes){
        let cursor;
        do{
          const page=await env.RADAR_KV.list({prefix,limit:1000,...(cursor?{cursor}:{})});
          for(const item of page.keys)keys.set(item.name,true);
          cursor=page.list_complete?null:page.cursor;
        }while(cursor);
      }
      const entries=[];
      for(const key of keys.keys()){
        const value=await env.RADAR_KV.get(key);
        if(value!==null)entries.push({key,value});
      }
      return json({ok:true,backup:{format:"freelance-radar-31",version:1,createdAt:Date.now(),owner:chatId,entries}});
    }
    if(action==="backup_restore"){
      const backup=body.backup;
      if(!backup||backup.format!=="freelance-radar-31"||backup.version!==1||String(backup.owner)!==chatId||!Array.isArray(backup.entries)||backup.entries.length>5000)return json({ok:false,error:"Файл резервной копии не подходит этому аккаунту или повреждён."},400);
      const allowed=key=>key.startsWith("order:")||["status:","client:","contactbook:","note:","reminder:","favorite:","mergelog:"].some(prefix=>key.startsWith(prefix+chatId+":"))||key==="sources:config"||key==="pitchtemplates:"+chatId||key==="leads:"+chatId||key==="productideas:"+chatId||key==="marketassets:"+chatId||key==="studio:articles"||key==="studio:inquiries"||key==="studio:automation"||["settings:alert_threshold","settings:radar_min_budget","settings:radar_notify_enabled","settings:radar_categories","settings:radar_excluded"].includes(key);
      const seen=new Set(),entries=[];
      for(const item of backup.entries){
        if(!item||typeof item.key!=="string"||typeof item.value!=="string"||!allowed(item.key)||seen.has(item.key)||item.value.length>200000)return json({ok:false,error:"В резервной копии обнаружены некорректные данные."},400);
        seen.add(item.key);entries.push(item);
      }
      for(let i=0;i<entries.length;i+=20)await Promise.all(entries.slice(i,i+20).map(item=>env.RADAR_KV.put(item.key,item.value)));
      return json({ok:true,restored:entries.length,mode:"merge"});
    }
    if(action==="client_merge_preview"||action==="client_merge_apply"||action==="client_merge_rollback"||action==="client_merge_log"){
      // Manual duplicate merge. Nothing is deleted: merged cards are archived and snapshotted so the operation can be rolled back.
      try{
        let result;
        if(action==="client_merge_preview")result=await previewMerge(env.RADAR_KV,chatId,{primaryId:body.primaryId,mergeIds:body.mergeIds});
        else if(action==="client_merge_apply")result=await applyMerge(env.RADAR_KV,chatId,{primaryId:body.primaryId,mergeIds:body.mergeIds,previewToken:body.previewToken,confirm:body.confirm,override:body.override===true});
        else if(action==="client_merge_rollback")result=await rollbackMerge(env.RADAR_KV,chatId,{opId:body.opId,force:body.force===true});
        else result={ok:true,mergeLog:await listMergeLog(env.RADAR_KV,chatId)};
        const {status,...payload}=result;
        return json(payload,result.ok?200:(status||400));
      }catch(e){return json({ok:false,error:"Не удалось выполнить операцию: "+String(e?.message||e).slice(0,160)},500);}
    }
    const id=String(body.orderId||"").slice(0,160);
    const order=id?await getOrder(env,id):null;
    const validOrder=!!order;
    const profileKey=id?"client:"+chatId+":"+id:"";
    let profile={};
    if(validOrder){try{profile=JSON.parse(await env.RADAR_KV.get(profileKey)||"{}");}catch{}}

    if(action==="client_create"||action==="client_update"||action==="client_delete"){
      const clientId=String(body.clientId||"").trim().slice(0,80),key=clientId?"contactbook:"+chatId+":"+clientId:"";
      if(action!=="client_create"&&!clientId)return json({ok:false,error:"Не указан ID клиента."},400);
      let client={};
      if(action!=="client_create"){const raw=await env.RADAR_KV.get(key);if(!raw)return json({ok:false,error:"Клиент не найден."},404);try{client=JSON.parse(raw)||{};}catch{return json({ok:false,error:"Карточка клиента повреждена."},500);}if(client.mergedInto)return json({ok:false,error:"Эта карточка объединена с другой. Измени основную карточку или откати объединение в журнале."},409);}
      if(action==="client_delete"){await env.RADAR_KV.delete(key);return json({ok:true,deleted:true});}
      const name=String(body.name||"").trim().slice(0,120),contact=String(body.contact||"").trim().slice(0,160);
      if(!name)return json({ok:false,error:"Укажи имя или название клиента."},400);
      Object.assign(client,{name,contact,phone:String(body.phone||"").trim().slice(0,60),email:String(body.email||"").trim().slice(0,160),company:String(body.company||"").trim().slice(0,120),notes:String(body.notes||"").trim().slice(0,2000),updatedAt:Date.now()});
      if(action==="client_create"){client.id=crypto.randomUUID();client.createdAt=Date.now();}
      await env.RADAR_KV.put(action==="client_create"?"contactbook:"+chatId+":"+client.id:key,JSON.stringify(client),{expirationTtl:60*60*24*365*5});
      return json({ok:true,client});
    }
    if(action==="client_link"){
      if(!validOrder)return json({ok:false,error:"Заказ не найден."},404);
      const clientId=String(body.clientId||"").trim().slice(0,80),linked=body.linked!==false;
      if(!clientId)return json({ok:false,error:"Не указан клиент."},400);
      const key="contactbook:"+chatId+":"+clientId,raw=await env.RADAR_KV.get(key);
      if(!raw)return json({ok:false,error:"Карточка клиента не найдена."},404);
      let contactClient={};try{contactClient=JSON.parse(raw)||{};}catch{return json({ok:false,error:"Карточка клиента повреждена."},500);}
      if(linked&&contactClient.mergedInto)return json({ok:false,error:"Эта карточка объединена с другой. Привяжи сделку к основной карточке."},409);
      if(linked){
        const existing=String(profile.contactBookId||"");
        if(existing&&existing!==clientId)return json({ok:false,error:"Эта сделка уже привязана к другой карточке клиента. Сначала отвяжи её."},409);
        profile.contactBookId=clientId;
        if(!String(profile.name||"").trim())profile.name=String(contactClient.name||"").slice(0,300);
        if(!String(profile.contact||"").trim())profile.contact=String(contactClient.contact||contactClient.phone||contactClient.email||"").slice(0,300);
      }else if(String(profile.contactBookId||"")===clientId){delete profile.contactBookId;}
      await env.RADAR_KV.put(profileKey,JSON.stringify(profile),{expirationTtl:60*60*24*180});
      return json({ok:true,linked:!!(profile.contactBookId===clientId),profile});
    }
    if(["status","profile","finance","payment_add","payment_edit","payment_delete","note","note_delete","history_add","history_edit","history_delete","favorite","reminder","reminder_delete"].includes(action)&&!validOrder)return json({ok:false,error:"Заказ не найден."},404);
    if(action==="status"){
      const status=String(body.status||"");
      if(!CRM_STAGES.includes(status))return json({ok:false,error:"Неизвестный этап сделки."},400);
      await env.RADAR_KV.put("status:"+chatId+":"+id,status,{expirationTtl:60*60*24*180});
      return json({ok:true,status,statusLabel:CRM_LABELS[status]});
    }
    if(action==="profile"){
      for(const field of ["name","contact","budget","deadline"])profile[field]=String(body[field]||"").trim().slice(0,300);
      await env.RADAR_KV.put(profileKey,JSON.stringify(profile),{expirationTtl:60*60*24*180});
      return json({ok:true,profile});
    }
    if(action==="payment_add"){
      const amount=Number(body.amount),note=String(body.note||"Оплата по сделке").trim().slice(0,300),date=Number(body.date)||Date.now();
      if(!Number.isFinite(amount)||amount<=0||amount>1000000000||!Number.isFinite(date)||date>Date.now()+86400000)return json({ok:false,error:"Укажи корректную сумму и дату платежа."},400);
      profile.finance=profile.finance&&typeof profile.finance==="object"?profile.finance:{amount:0,received:0,expenses:0};
      profile.finance.payments=Array.isArray(profile.finance.payments)?profile.finance.payments:[];
      const payment={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),amount,note,date};
      profile.finance.payments.push(payment);profile.finance.received=Number(profile.finance.received||0)+amount;profile.finance.updatedAt=Date.now();
      await env.RADAR_KV.put(profileKey,JSON.stringify(profile),{expirationTtl:60*60*24*180});
      return json({ok:true,payment,finance:profile.finance});
    }
    if(action==="payment_edit"||action==="payment_delete"){
      profile.finance=profile.finance&&typeof profile.finance==="object"?profile.finance:{amount:0,received:0,expenses:0};profile.finance.payments=Array.isArray(profile.finance.payments)?profile.finance.payments:[];
      const payment=profile.finance.payments.find(x=>x.id===String(body.paymentId||""));if(!payment)return json({ok:false,error:"Платёж не найден."},404);
      if(action==="payment_delete"){profile.finance.payments=profile.finance.payments.filter(x=>x.id!==payment.id);profile.finance.received=Math.max(0,Number(profile.finance.received||0)-Number(payment.amount||0));}
      else{const amount=Number(body.amount),date=Number(body.date),note=String(body.note||"").trim().slice(0,300);if(!Number.isFinite(amount)||amount<=0||amount>1000000000||!Number.isFinite(date)||date>Date.now()+86400000||date<0)return json({ok:false,error:"Проверь сумму и дату платежа."},400);profile.finance.received=Math.max(0,Number(profile.finance.received||0)-Number(payment.amount||0)+amount);payment.amount=amount;payment.date=date;payment.note=note||"Оплата по сделке";payment.editedAt=Date.now();}
      profile.finance.updatedAt=Date.now();await env.RADAR_KV.put(profileKey,JSON.stringify(profile),{expirationTtl:60*60*24*180});return json({ok:true,finance:profile.finance});
    }
    if(action==="finance"){
      const amount=Number(body.amount),received=Number(body.received),expenses=Number(body.expenses);
      if([amount,received,expenses].some(x=>!Number.isFinite(x)||x<0||x>1000000000))return json({ok:false,error:"Проверь суммы: нужны неотрицательные числа."},400);
      profile.finance={...profile.finance,amount,received,expenses,updatedAt:Date.now(),payments:Array.isArray(profile.finance?.payments)?profile.finance.payments:[]};
      await env.RADAR_KV.put(profileKey,JSON.stringify(profile),{expirationTtl:60*60*24*180});
      return json({ok:true,finance:profile.finance,balance:Math.max(0,amount-received),profit:received-expenses,expectedProfit:amount-expenses});
    }
    if(action==="note"){
      const note=String(body.note||"").trim().slice(0,2000);
      if(!note)return json({ok:false,error:"Заметка не может быть пустой."},400);
      await env.RADAR_KV.put("note:"+chatId+":"+id,note,{expirationTtl:60*60*24*180});
      return json({ok:true,note});
    }
    if(action==="history_add"){
      const value=String(body.text||"").trim().slice(0,1000);
      if(!value)return json({ok:false,error:"Запись не может быть пустой."},400);
      profile.history=Array.isArray(profile.history)?profile.history:[];
      profile.history.push({id:Date.now().toString(36),at:Date.now(),text:value});
      profile.history=profile.history.slice(-30);
      await env.RADAR_KV.put(profileKey,JSON.stringify(profile),{expirationTtl:60*60*24*180});
      return json({ok:true,history:profile.history});
    }
    if(action==="history_edit"||action==="history_delete"){
      profile.history=Array.isArray(profile.history)?profile.history:[];
      const event=profile.history.find(x=>x.id===String(body.eventId||""));
      if(!event)return json({ok:false,error:"Запись истории не найдена."},404);
      if(action==="history_delete")profile.history=profile.history.filter(x=>x.id!==event.id);
      else{
        const value=String(body.text||"").trim().slice(0,1000);
        if(!value)return json({ok:false,error:"Текст записи не может быть пустым."},400);
        event.text=value;event.editedAt=Date.now();
      }
      await env.RADAR_KV.put(profileKey,JSON.stringify(profile),{expirationTtl:60*60*24*180});
      return json({ok:true,history:profile.history});
    }
    if(action==="note_delete"){
      await env.RADAR_KV.delete("note:"+chatId+":"+id);
      return json({ok:true});
    }
    if(action==="reminder_delete"){
      await env.RADAR_KV.delete("reminder:"+chatId+":"+id);
      return json({ok:true});
    }
    if(action==="favorite"){
      const key="favorite:"+chatId+":"+id;
      if(body.enabled)await env.RADAR_KV.put(key,"1",{expirationTtl:60*60*24*90});
      else await env.RADAR_KV.delete(key);
      return json({ok:true,enabled:!!body.enabled});
    }
    if(action==="reminder"){
      const dueAt=Number(body.dueAt),note=String(body.note||"Связаться с клиентом").trim().slice(0,300);
      if(!Number.isFinite(dueAt)||dueAt<Date.now()-60000||dueAt>Date.now()+366*86400000)return json({ok:false,error:"Укажи корректную дату напоминания в пределах года."},400);
      await env.RADAR_KV.put("reminder:"+chatId+":"+id,JSON.stringify({chatId,orderId:id,dueAt,note}),{expirationTtl:60*60*24*366});
      return json({ok:true,dueAt,note});
    }
    if(action==="radar_settings"){
      const threshold=Number(body.threshold),minBudget=Number(body.minBudget);
      if(!Number.isInteger(threshold)||threshold<50||threshold>95)return json({ok:false,error:"Порог должен быть от 50 до 95."},400);
      if(!Number.isFinite(minBudget)||minBudget<0||minBudget>100000000)return json({ok:false,error:"Минимальный бюджет должен быть от 0 до 100 000 000 ₽."},400);
      const categories=Array.isArray(body.categories)?[...new Set(body.categories.filter(x=>["sites","bots","auto"].includes(x)))]:["sites","bots","auto"];
      const excludedKeywords=String(body.excludedKeywords||"").split(/[\n,;]+/).map(x=>x.trim()).filter(Boolean).slice(0,30).map(x=>x.slice(0,40)).join("\n");
      await Promise.all([env.RADAR_KV.put("settings:alert_threshold",String(threshold)),env.RADAR_KV.put("settings:radar_min_budget",String(Math.round(minBudget))),env.RADAR_KV.put("settings:radar_notify_enabled",body.notifyEnabled===false?"0":"1"),env.RADAR_KV.put("settings:radar_categories",JSON.stringify(categories)),env.RADAR_KV.put("settings:radar_excluded",excludedKeywords)]);
      return json({ok:true,settings:{threshold,minBudget:Math.round(minBudget),notifyEnabled:body.notifyEnabled!==false,categories,excludedKeywords}});
    }
    if(action==="threshold"){
      const value=Number(body.value);
      if(!Number.isInteger(value)||value<50||value>95)return json({ok:false,error:"Порог должен быть от 50 до 95."},400);
      await env.RADAR_KV.put("settings:alert_threshold",String(value));
      return json({ok:true,value});
    }
    if(["source_add","source_edit","source_toggle","source_pause","source_resume","source_delete","source_clear_custom"].includes(action)){
      const cfg=await getSources(env);
      if(action==="source_clear_custom"){cfg.rss=[];cfg.channels=[];cfg.paused=[];}
      else if(action==="source_edit"){
        if(body.type!=="channel")return json({ok:false,error:"Редактирование доступно для Telegram-каналов."},400);
        const oldValue=String(body.oldValue||"").trim().replace(/^@/,"");
        const entry=String(body.value||"").trim().replace(/^@/,"");
        if(!/^[a-zA-Z0-9_]{5,32}$/.test(entry))return json({ok:false,error:"Некорректный username Telegram-канала."},400);
        const index=cfg.channels.indexOf(oldValue);
        if(index<0)return json({ok:false,error:"Канал не найден."},404);
        if(cfg.channels.includes(entry)&&entry!==oldValue)return json({ok:false,error:"Такой канал уже добавлен."},409);
        const wasPaused=(cfg.paused||[]).includes("channel:"+oldValue);
        cfg.channels[index]=entry;
        cfg.paused=(cfg.paused||[]).filter(x=>x!=="channel:"+oldValue);
        if(wasPaused)cfg.paused.push("channel:"+entry);
      }else if(action==="source_add"){
        const type=body.type==="rss"?"rss":"channel",value=String(body.value||"").trim();
        if(type==="rss"&&!isHttpUrl(value))return json({ok:false,error:"Нужна корректная ссылка http(s)."},400);
        const entry=type==="channel"?value.replace(/^@/,""):value;
        if(type==="channel"&&!/^[a-zA-Z0-9_]{5,32}$/.test(entry))return json({ok:false,error:"Некорректный username канала."},400);
        const list=type==="rss"?cfg.rss:cfg.channels;
        if(!list.includes(entry))list.push(entry);
      }else{
        const type=body.type==="rss"?"rss":"channel",value=String(body.value||"").trim();
        const entry=type==="channel"?value.replace(/^@/,""):value;
        const list=type==="rss"?cfg.rss:cfg.channels;
        if(!list.includes(entry))return json({ok:false,error:"Источник не найден или уже удалён."},404);
        const key=type+":"+entry;
        cfg.paused=Array.isArray(cfg.paused)?cfg.paused:[];
        if(action==="source_delete"){
          if(type==="rss")cfg.rss=cfg.rss.filter(x=>x!==entry);else cfg.channels=cfg.channels.filter(x=>x!==entry);
          cfg.paused=cfg.paused.filter(x=>x!==key);
        }else if(action==="source_pause"){if(!cfg.paused.includes(key))cfg.paused.push(key);
        }else if(action==="source_resume"){cfg.paused=cfg.paused.filter(x=>x!==key);
        }else{cfg.paused=cfg.paused.includes(key)?cfg.paused.filter(x=>x!==key):[...cfg.paused,key];}
      }
      await putSources(env,cfg);
      return json({ok:true,sources:cfg});
    }
    return json({ok:false,error:"Неизвестное действие."},400);
  }
  if(request.method!=="GET")return json({ok:false,error:"Method not allowed"},405);
  // Keep each dashboard request safely below Cloudflare KV's 1,000-operation invocation ceiling.
  // The full order history remains in KV; this response intentionally loads only the newest 100 cards.
  const clientKeys=await env.RADAR_KV.list({prefix:"contactbook:"+chatId+":",limit:100});
  const clientReads=await Promise.all(clientKeys.keys.map(async item=>{try{const client=JSON.parse(await env.RADAR_KV.get(item.name)||"null");return client&&client.id?client:null;}catch{return null;}}));
  const clients=clientReads.filter(Boolean);
  clients.sort((a,b)=>(Number(b.updatedAt)||Number(b.createdAt)||0)-(Number(a.updatedAt)||Number(a.createdAt)||0));
  const listed=await env.RADAR_KV.list({prefix:KEY_PREFIX,limit:100});
  const orders=[];
  const stages=Object.fromEntries(CRM_STAGES.map(x=>[x,0]));
  let crmCount=0,received=0,expenses=0,dealAmount=0,balance=0,expectedProfit=0;
  const monthlyMap=new Map();const monthKey=ts=>moscowDateParts(Number(ts)||Date.now()).date.slice(0,7);const ensureMonth=k=>{if(!monthlyMap.has(k))monthlyMap.set(k,{month:k,received:0,expenses:0,payments:0});return monthlyMap.get(k);};
  // Read order records in bounded concurrent batches; serial KV reads made the first dashboard load stall on larger histories.
  const readOrder=async item=>{
    const raw=await env.RADAR_KV.get(item.name);
    if(!raw)return null;
    let order;try{order=JSON.parse(raw);}catch{return null;}
    const [status,profileRaw,favoriteRaw,note,reminderRaw]=await Promise.all([
      env.RADAR_KV.get("status:"+chatId+":"+order.id),
      env.RADAR_KV.get("client:"+chatId+":"+order.id),
      env.RADAR_KV.get("favorite:"+chatId+":"+order.id),
      env.RADAR_KV.get("note:"+chatId+":"+order.id),
      env.RADAR_KV.get("reminder:"+chatId+":"+order.id)
    ]);
    let profile={};try{profile=profileRaw?JSON.parse(profileRaw):{};}catch{}
    const finance=profile.finance&&typeof profile.finance==="object"?profile.finance:{};
    let reminder=null;try{reminder=reminderRaw?JSON.parse(reminderRaw):null;}catch{}
    const category=classify(order.title||"",order.description||"");
    const row={
      id:String(order.id||""),title:String(order.title||"Заказ без названия").slice(0,220),
      description:strip(order.description||"").slice(0,1800),url:isHttpUrl(order.url)?order.url:"",
      source:String(order.source||"Не указан").slice(0,100),createdAt:Number(order.createdAt||0),
      contactHandle:String(order.contactHandle||"").slice(0,32),contactUrl:isHttpUrl(order.contactUrl)?order.contactUrl:"",
      score:scoreOrder(order),fit:fitOrder(order),category,categoryLabel:CATEGORY_NAMES[category]||"Другое",
      status:status||"",statusLabel:CRM_LABELS[status]||"",favorite:!!favoriteRaw,
      clientName:String(profile.name||""),clientContact:String(profile.contact||""),contactBookId:String(profile.contactBookId||""),
      clientBudget:String(profile.budget||""),deadline:String(profile.deadline||""),
      history:Array.isArray(profile.history)?profile.history.slice(-12):[],note:String(note||""),
      dealAmount:Number(finance.amount||0),received:Number(finance.received||0),expenses:Number(finance.expenses||0),payments:Array.isArray(finance.payments)?finance.payments:[],
      balance:Math.max(0,Number(finance.amount||0)-Number(finance.received||0)),
      profit:Number(finance.received||0)-Number(finance.expenses||0),reminder
    };
    return {row,status,finance};
  };
  const orderRows=[];
  for(let i=0;i<listed.keys.length;i+=50){
    const batch=listed.keys.slice(i,i+50);
    const rows=await Promise.all(batch.map(readOrder));
    for(const result of rows){
      if(!result)continue;
      const {row,status,finance}=result;
      orders.push(row);
      if(status&&Object.prototype.hasOwnProperty.call(stages,status)){stages[status]++;crmCount++;}
      received+=Number(finance.received||0);expenses+=Number(finance.expenses||0);dealAmount+=Number(finance.amount||0);
      balance+=Math.max(0,Number(finance.amount||0)-Number(finance.received||0));
      expectedProfit+=Number(finance.amount||0)-Number(finance.expenses||0);
      for(const payment of (Array.isArray(finance.payments)?finance.payments:[])){const m=ensureMonth(monthKey(payment.date));m.received+=Number(payment.amount||0);m.payments++;}
      if(Number(finance.expenses||0))ensureMonth(monthKey(finance.updatedAt)).expenses+=Number(finance.expenses||0);
    }
  }
  orders.sort((a,b)=>b.createdAt-a.createdAt);
  const totalStat=Number(await env.RADAR_KV.get("stats:total")||0);
  const reminderKeys=await env.RADAR_KV.list({prefix:"reminder:"+chatId+":",limit:1000});
  const favorites=await env.RADAR_KV.list({prefix:"favorite:"+chatId+":",limit:1000});
  const sources=await getSources(env);
  const threshold=await getAlertThreshold(env);
  const sourceQualityKeys=await env.RADAR_KV.list({prefix:"stats:source_quality:",limit:50});
  const sourceQuality=[];
  for(const item of sourceQualityKeys.keys){let data={};try{data=JSON.parse(await env.RADAR_KV.get(item.name)||"{}");}catch{}const count=Number(data.count||0);sourceQuality.push({name:(()=>{const raw=item.name.slice("stats:source_quality:".length);try{return decodeURIComponent(raw)}catch{return raw}})(),count,promising:Number(data.promising||0),average:count?Math.round(Number(data.scoreTotal||0)/count):0,rate:count?Math.round(Number(data.promising||0)/count*100):0});}
  sourceQuality.sort((a,b)=>b.rate-a.rate||b.count-a.count);
  const dailyPrefix="stats:daily:"+moscowDateParts().date+":";
  const dailyOrders=Number(await env.RADAR_KV.get(dailyPrefix+"total")||0);
  let pitchTemplates=[];try{const rawTemplates=await env.RADAR_KV.get("pitchtemplates:"+chatId);pitchTemplates=rawTemplates?JSON.parse(rawTemplates):[];if(!Array.isArray(pitchTemplates))pitchTemplates=[];}catch{pitchTemplates=[];}
  let leads=[];try{const rawLeads=await env.RADAR_KV.get("leads:"+chatId);leads=rawLeads?JSON.parse(rawLeads):[];if(!Array.isArray(leads))leads=[];}catch{leads=[];}
  let products=[];try{const rawProducts=await env.RADAR_KV.get("productideas:"+chatId);products=rawProducts?JSON.parse(rawProducts):[];if(!Array.isArray(products))products=[];}catch{products=[];}
  let marketAssets=[];try{const rawAssets=await env.RADAR_KV.get("marketassets:"+chatId);marketAssets=rawAssets?JSON.parse(rawAssets):[];if(!Array.isArray(marketAssets))marketAssets=[];}catch{marketAssets=[];}
  // Unified sales read model (src/crm.js): legacy records stay untouched in KV; merged cards are archived and hidden here.
  // CRM enrichment is optional: never let a malformed legacy contact break the whole dashboard.
  let salesClients=[],ambiguousLinks=[],duplicates={strong:[],weak:[],totals:{clients:0,strongGroups:0,weakGroups:0,ambiguousLinks:0}};
  const activeClients=clients.filter(c=>c&&typeof c==="object"&&!c.mergedInto);
  try{
    const salesModel=buildSalesModel({clients:activeClients,orders,leads});
    salesClients=Array.isArray(salesModel?.salesClients)?salesModel.salesClients:[];
    ambiguousLinks=Array.isArray(salesModel?.ambiguous)?salesModel.ambiguous:[];
  }catch(error){console.error("dashboard_crm_model_failed",error?.stack||error?.message||error);}
  try{
    duplicates=findDuplicates(activeClients,orders);
    if(!duplicates||typeof duplicates!=="object")throw new Error("Invalid duplicate model");
    duplicates.totals={clients:activeClients.length,strongGroups:Array.isArray(duplicates.strong)?duplicates.strong.length:0,weakGroups:Array.isArray(duplicates.weak)?duplicates.weak.length:0,...(duplicates.totals||{}),ambiguousLinks:ambiguousLinks.length};
  }catch(error){
    console.error("dashboard_duplicate_scan_failed",error?.stack||error?.message||error);
    duplicates={strong:[],weak:[],totals:{clients:activeClients.length,strongGroups:0,weakGroups:0,ambiguousLinks:ambiguousLinks.length}};
  }
  let mergeLog=[];try{mergeLog=await listMergeLog(env.RADAR_KV,chatId);}catch(error){console.error("dashboard_merge_log_failed",error?.message||error);}
  const statusSources=[...sources.channels.map(value=>({type:"channel",value})),...sources.rss.map(value=>({type:"rss",value})),{type:"api",value:"openradar"}].slice(0,20);
  const sourceStatuses=await Promise.all(statusSources.map(async source=>{let health=null;try{health=await sourceHealth(env,source.type,source.value);}catch(error){health={ok:false,error:String(error?.message||error).slice(0,120)};}return {key:source.type+":"+source.value,type:source.type,value:source.value,health};}));
  let studioArticles=[],studioInquiries=[],studioAutomation={enabled:false,frequency:"weekly",topics:["Когда малому бизнесу нужен Telegram-бот, а когда достаточно чата","Как принимать заявки с сайта в Telegram автоматически","Сайт-визитка или лендинг: что выбрать локальному бизнесу","Как организовать онлайн-запись через Telegram","Какие процессы малого бизнеса стоит автоматизировать в первую очередь","Что такое Telegram Mini App и для чего он нужен","Как собрать каталог товаров внутри Telegram","Как связать форму сайта с таблицей и уведомлениями","Как подготовить структуру сайта услуг","Как снизить потери заявок при ручной обработке"]};
  try{const raw=await env.RADAR_KV.get("studio:articles");studioArticles=raw?JSON.parse(raw):[];if(!Array.isArray(studioArticles))studioArticles=[];}catch{}
  try{const raw=await env.RADAR_KV.get("studio:inquiries");studioInquiries=raw?JSON.parse(raw):[];if(!Array.isArray(studioInquiries))studioInquiries=[];}catch{}
  try{const raw=await env.RADAR_KV.get("studio:automation");if(raw)studioAutomation={...studioAutomation,...JSON.parse(raw)};}catch{}
  return json({ok:true,partial:listed.keys.length>=100,loadedOrderCount:orders.length,clients:activeClients,mergedClientCount:clients.length-activeClients.length,user:{id:chatId,firstName:String(user.first_name||"")},summary:{
    totalOrders:totalStat||listed.keys.length,crmCount,received,expenses,dealAmount,balance,expectedProfit,profit:received-expenses,
    reminders:reminderKeys.keys.length,favorites:favorites.keys.length,dailyOrders
  },stages,orders:orders.slice(0,500),salesClients,duplicates,ambiguousLinks,mergeLog,pitchTemplates,leads,products,marketAssets,studioArticles,studioInquiries,studioAutomation,studioAiReady:!!env.GEMINI_API_KEY,monthlyFinance:[...monthlyMap.values()].sort((a,b)=>a.month.localeCompare(b.month)).slice(-12),sources,sourceQuality,sourceStatuses,settings:await getRadarSettings(env),generatedAt:Date.now()});
}

function moscowDateParts(timestamp=Date.now()){
  const parts=new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Moscow",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date(timestamp));
  const values=Object.fromEntries(parts.map(x=>[x.type,x.value]));
  return {date:values.year+"-"+values.month+"-"+values.day,hour:Number(values.hour),minute:Number(values.minute)};
}
async function getOrder(env,id){
  const raw=await env.RADAR_KV.get(KEY_PREFIX+id);
  if(!raw)return null;
  try{return JSON.parse(raw);}catch{return null;}
}
function parseReminderInput(value){
  const match=String(value||"").trim().match(/^(\d{2})\.(\d{2})\.(\d{4})\s+(\d{2}):(\d{2})(?:\s*\|\s*(.*))?$/);
  if(!match)return null;
  const day=Number(match[1]),month=Number(match[2]),year=Number(match[3]),hour=Number(match[4]),minute=Number(match[5]);
  if(month<1||month>12||day<1||day>31||hour>23||minute>59)return null;
  const dueAt=Date.parse(year+"-"+String(month).padStart(2,"0")+"-"+String(day).padStart(2,"0")+"T"+String(hour).padStart(2,"0")+":"+String(minute).padStart(2,"0")+":00+03:00");
  const date=new Date(dueAt);
  const moscowDate=new Date(dueAt+3*60*60*1000);
  if(moscowDate.getUTCFullYear()!==year||moscowDate.getUTCMonth()!==month-1||moscowDate.getUTCDate()!==day)return null;
  return {dueAt,note:String(match[6]||"Связаться по заявке").trim().slice(0,300)||"Связаться по заявке"};
}
async function checkReminders(env,now=Date.now()){
  const listed=await env.RADAR_KV.list({prefix:"reminder:",limit:1000});
  for(const item of listed.keys){
    const raw=await env.RADAR_KV.get(item.name);
    if(!raw)continue;
    let reminder;try{reminder=JSON.parse(raw);}catch{await env.RADAR_KV.delete(item.name);continue;}
    if(Number(reminder.dueAt)>now)continue;
    const order=await getOrder(env,reminder.orderId);
    const title=order?String(order.title||"Заявка без названия"):"Заявка из Freelance Radar 31";
    const url=order&&isHttpUrl(order.url)?"\n"+order.url:"";
    const result=await tg(env,"sendMessage",{chat_id:reminder.chatId,text:"⏰ НАПОМИНАНИЕ О КЛИЕНТЕ\n\n📌 "+title+"\n📝 "+reminder.note+url,disable_web_page_preview:true,reply_markup:mainKeyboard()});
    if(result?.ok)await env.RADAR_KV.delete(item.name);
  }
}
async function runStudioContentAutopilot(env,event){
  if(!env.RADAR_KV||!env.GEMINI_API_KEY||!env.ADMIN_CHAT_ID)return;
  let config={};try{config=JSON.parse(await env.RADAR_KV.get("studio:automation")||"{}");}catch{return;}
  if(!config.enabled||!Array.isArray(config.topics)||config.topics.length<3)return;
  const now=Number(event?.scheduledTime)||Date.now();
  const parts=new Intl.DateTimeFormat("en-US",{timeZone:"Europe/Moscow",weekday:"short",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date(now));
  const values=Object.fromEntries(parts.map(x=>[x.type,x.value]));
  if(values.weekday!=="Mon"||Number(values.hour)!==10)return;
  const weekKey=values.year+"-"+values.month+"-"+values.day;
  if(config.lastWeek===weekKey)return;
  const owner=String(env.ADMIN_CHAT_ID),usageKey="studio:ai:usage:"+owner+":"+weekKey.replace(/-/g,"");
  const used=Number(await env.RADAR_KV.get(usageKey)||0);if(used>=3)return;
  const topics=config.topics,idx=Math.max(0,Number(config.nextIndex)||0)%topics.length,topic=String(topics[idx]||"").slice(0,180);
  const model=String(env.GEMINI_MODEL||"gemini-3.8-flash").trim().replace(/[^a-zA-Z0-9._-]/g,"").slice(0,80);
  const prompt="Ты редактор небольшой независимой веб-студии Radar Studio. Пиши на русском языке, полезно и конкретно. Реальные направления: Telegram-боты, сайты и лендинги, Telegram Mini Apps, интеграции API и автоматизация бизнес-процессов. Тема: "+topic+". Создай самостоятельную практическую SEO-статью для владельца малого бизнеса. Не выдумывай клиентские кейсы, отзывы, цифры, статистику, цены, гарантии, сроки или факты о компании. Не обещай позиции в поиске или рост продаж. Объясняй пошагово, приводи нейтральные примеры и чек-листы. В конце добавь ненавязчивый призыв обсудить задачу с Radar Studio. Верни только JSON с полями title (до 100 символов), description (120–220 символов), content (полный текст 5000–9000 символов, обычный текст с абзацами и маркированными пунктами через дефис).";
  try{
    const response=await fetch("https://generativelanguage.googleapis.com/v1beta/models/"+model+":generateContent",{method:"POST",headers:{"content-type":"application/json","x-goog-api-key":env.GEMINI_API_KEY},body:JSON.stringify({contents:[{role:"user",parts:[{text:prompt}]}],generationConfig:{responseMimeType:"application/json",maxOutputTokens:5000}}),signal:AbortSignal.timeout(45000)});
    if(!response.ok){console.error("studio_autopilot_gemini_http",response.status);return;}
    const result=await response.json(),raw=result?.candidates?.[0]?.content?.parts?.map(p=>p.text||"").join("")||"";
    let draft;try{draft=JSON.parse(raw);}catch{console.error("studio_autopilot_invalid_json");return;}
    const title=String(draft.title||"").trim().slice(0,180),description=String(draft.description||"").trim().slice(0,320),content=String(draft.content||"").trim().slice(0,18000);
    if(title.length<8||description.length<20||content.length<1200)return;
    let articles=[];try{articles=JSON.parse(await env.RADAR_KV.get("studio:articles")||"[]");}catch{}
    if(!Array.isArray(articles))articles=[];
    const base=title.toLowerCase().replace(/ё/g,"е").replace(/[^a-zа-я0-9]+/gi,"-").replace(/^-|-$/g,"").slice(0,80)||"material";
    const article={id:crypto.randomUUID(),title,slug:base+"-"+Date.now().toString(36),description,content,status:"draft",publishAt:0,publishedAt:0,createdAt:Date.now(),updatedAt:Date.now(),generatedBy:model,topic};
    articles.unshift(article);await env.RADAR_KV.put("studio:articles",JSON.stringify(articles.slice(0,200)));
    config.lastWeek=weekKey;config.nextIndex=(idx+1)%topics.length;config.lastGeneratedAt=Date.now();
    await env.RADAR_KV.put("studio:automation",JSON.stringify(config));await env.RADAR_KV.put(usageKey,String(used+1),{expirationTtl:172800});
    if(env.BOT_TOKEN)await tg(env,"sendMessage",{chat_id:owner,text:"✦ RADAR STUDIO · НОВЫЙ AI-ЧЕРНОВИК\n\n"+title+"\n\nТема: "+topic+"\n\nМатериал сохранён в разделе Radar Studio. Проверь факты и отредактируй перед публикацией.",reply_markup:mainKeyboard()});
  }catch(error){console.error("studio_autopilot_failed",error?.message||error);}
}
async function promoteStudioArticle(env,article){
  if(!env.BOT_TOKEN||!env.STUDIO_CHANNEL_ID||!article?.slug)return false;
  const safe=value=>String(value||"").replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
  const origin=String(env.STUDIO_PUBLIC_URL||"https://freelance-radar-31.taxiradar31.workers.dev").replace(/\/$/,"");
  const message="✦ <b>"+safe(article.title)+"</b>\n\n"+safe(article.description||"Новый практический материал Radar Studio.")+"\n\n<a href=\""+origin+"/blog/"+encodeURIComponent(article.slug)+"\">Читать статью</a>";
  try{
    const response=await fetch("https://api.telegram.org/bot"+env.BOT_TOKEN+"/sendMessage",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({chat_id:env.STUDIO_CHANNEL_ID,text:message,parse_mode:"HTML",disable_web_page_preview:false}),signal:AbortSignal.timeout(10000)});
    const result=await response.json();return !!result?.ok;
  }catch{return false;}
}
async function publishStudioArticles(env){
  if(!env.RADAR_KV)return;
  let articles=[];try{articles=JSON.parse(await env.RADAR_KV.get("studio:articles")||"[]");}catch{return;}
  if(!Array.isArray(articles)||!articles.length)return;
  const now=Date.now();let changed=false;
  for(const article of articles){
    if(article&&article.status==="scheduled"&&Number(article.publishAt)>0&&Number(article.publishAt)<=now){
      article.status="published";article.publishedAt=now;article.updatedAt=now;
      if(!article.promotedAt){const promoted=await promoteStudioArticle(env,article);if(promoted)article.promotedAt=now;}
      changed=true;
    }
  }
  if(changed)await env.RADAR_KV.put("studio:articles",JSON.stringify(articles));
}
async function runScheduledTasks(env,event){
  await runStudioContentAutopilot(env,event);
  await publishStudioArticles(env);
  await scanOpenRadar(env);
  await scanFeeds(env);
  await runLeadAutomation(env);
  await checkReminders(env,event?.scheduledTime||Date.now());
  const local=moscowDateParts(event?.scheduledTime||Date.now());
  if(local.hour===20&&local.minute<15)await sendDailyReport(env,local.date,true);
}

function buildLeadDraft(lead,audit){
  const company=String(lead.company||lead.name||"ваша компания").trim().slice(0,120);
  const need=String(lead.need||"").trim().slice(0,240);
  const opportunities=Array.isArray(audit?.opportunities)?audit.opportunities.slice(0,2).map(x=>typeof x==="string"?x:String([x.service,x.reason||x.title||x.label].filter(Boolean).join(": "))).filter(Boolean):[];
  const observations=opportunities.length?opportunities.join("; "):"есть несколько моментов на сайте, которые стоит проверить с точки зрения удобства клиентов";
  const service=lead.category==="bots"?"Telegram-бота":lead.category==="auto"?"автоматизации процессов":"сайта";
  return "Здравствуйте! Посмотрел(а) сайт компании «"+company+"» и заметил(а): "+observations+".\n\nМогу помочь с улучшением "+service+" и предложить конкретные варианты без лишней переделки. "+(need?"Также учёл(а) вашу задачу: "+need+". ":"")+"Если актуально, могу коротко описать, что именно стоит улучшить и сколько это может занять.";
}

async function runLeadAutomation(env){
  if(!env.RADAR_KV||!env.ADMIN_CHAT_ID||!env.BOT_TOKEN)return;
  const chatId=String(env.ADMIN_CHAT_ID),key="leads:"+chatId;
  let leads=[];try{leads=JSON.parse(await env.RADAR_KV.get(key)||"[]");}catch{return;}
  if(!Array.isArray(leads)||!leads.length)return;
  let changed=false,processed=0;const notices=[];
  for(const lead of leads){
    if(processed>=2)break;
    if(!lead||!lead.website||lead.audit||["rejected","client"].includes(lead.status))continue;
    const lastAttempt=Number(lead.automation?.lastAttempt||0);
    if(Date.now()-lastAttempt<24*60*60*1000)continue;
    processed++;lead.automation={...(lead.automation||{}),lastAttempt:Date.now()};
    const audit=await auditPublicWebsite(lead.website);
    if(!audit.ok){lead.automation.lastError=String(audit.error||"Аудит не выполнен").slice(0,180);changed=true;continue;}
    lead.audit=audit;
    lead.draftPitch=buildLeadDraft(lead,audit);
    lead.status=lead.status==="new"?"audited":lead.status;
    lead.automation={...lead.automation,lastSuccess:Date.now(),lastError:""};
    lead.history=Array.isArray(lead.history)?lead.history:[];
    lead.history.push({id:crypto.randomUUID(),type:"automation",text:"Автоматически проверен сайт; подготовлен черновик персонального обращения.",at:Date.now()});
    lead.updatedAt=Date.now();changed=true;
    notices.push("• "+String(lead.company||lead.name).slice(0,90)+" — сайт проверен, черновик готов.");
  }
  if(changed)await env.RADAR_KV.put(key,JSON.stringify(leads));
  if(notices.length)await tg(env,"sendMessage",{chat_id:chatId,text:"🤖 АВТОПИЛОТ FREELANCE RADAR\n\n"+notices.join("\n")+"\n\nОткрой Mini App, чтобы проверить результат и при необходимости отправить сообщение.",reply_markup:mainKeyboard()});
}
async function sendDailyReport(env,date=null,once=false,chatId=null){
  const reportDate=date||moscowDateParts().date;
  const key="stats:daily:"+reportDate+":";
  const total=Number(await env.RADAR_KV.get(key+"total")||0);
  const high=Number(await env.RADAR_KV.get(key+"high")||0);
  const promising=Number(await env.RADAR_KV.get(key+"promising")||0);
  const favorites=Number(await env.RADAR_KV.get(key+"favorites")||0);
  const crm=await Promise.all(["new","sent","replied","discussion","agreed","in_progress","completed","paid","closed"].map(async status=>[status,Number(await env.RADAR_KV.get(key+"status:"+status)||0)]));
  const categories=await Promise.all(["sites","bots","auto","other"].map(async name=>[name,Number(await env.RADAR_KV.get(key+"category:"+name)||0)]));
  const listed=await env.RADAR_KV.list({prefix:key+"source:",limit:100});
  const sources=[];
  for(const item of listed.keys){
    const count=Number(await env.RADAR_KV.get(item.name)||0);
    if(count) sources.push({name:decodeURIComponent(item.name.slice((key+"source:").length)),count});
  }
  sources.sort((a,b)=>b.count-a.count);
  const lines=["📅 ЕЖЕДНЕВНЫЙ ОТЧЁТ · "+reportDate,"","📥 Новых заказов: "+total,"🔥 Высокий приоритет (75+): "+high,"⭐ Перспективных (65+): "+promising,"⭐ Добавлено в избранное: "+favorites,"","📂 ПО КАТЕГОРИЯМ"];
  const labels={sites:"🌐 Сайты",bots:"🤖 Боты",auto:"⚙️ Автоматизация",other:"💼 Другое"};
  for(const [name,count] of categories)lines.push(labels[name]+": "+count);
  lines.push("","📌 CRM ЗА ДЕНЬ");
  const crmLabels={new:"🆕 Новый",sent:"📨 Отклик отправлен",replied:"💬 Ответили",discussion:"🤝 Обсуждение",agreed:"✅ Договорились",in_progress:"🔨 В работе",completed:"📦 Выполнено",paid:"💰 Оплачено",closed:"❌ Сделка не состоялась"};
  for(const [status,count] of crm)lines.push(crmLabels[status]+": "+count);
  lines.push("","🌍 ИСТОЧНИКИ ЗА ДЕНЬ");
  if(sources.length)for(const item of sources.slice(0,8))lines.push("• "+item.name+": "+item.count);
  else lines.push("Новых заявок от источников пока нет.");
  if(!total)lines.push("","Сегодня новых подходящих заявок не поступало.");
  const target=chatId||env.ADMIN_CHAT_ID;
  if(!target||!env.BOT_TOKEN)return false;
  const sentKey="daily:report_sent:"+reportDate;
  if(once&&await env.RADAR_KV.get(sentKey))return false;
  const result=await tg(env,"sendMessage",{chat_id:target,text:lines.join("\n"),reply_markup:mainKeyboard()});
  if(!result?.ok)return false;
  if(once)await env.RADAR_KV.put(sentKey,"1",{expirationTtl:60*60*24*10});
  return true;
}

async function handleUpdate(update, env) {
  if (update.callback_query) {
    const callback = update.callback_query;
    const chatId = String(callback.message?.chat?.id || "");
    const [kind, valueRaw, pageRaw] = String(callback.data || "").split("|");
    if (kind === "page" && chatId) {
      const category = valueRaw === "all" ? null : valueRaw;
      const page = Math.max(1, Number.parseInt(pageRaw || "1", 10) || 1);
      await tg(env, "answerCallbackQuery", {callback_query_id:callback.id});
      await sendFeed(env, chatId, category, page, callback.message.message_id);
    } else if (kind === "sources" && chatId) {
      await tg(env,"answerCallbackQuery",{callback_query_id:callback.id});
      await sendSources(env,chatId);
    } else if (kind === "source_pack" && chatId) {
      if(env.ADMIN_CHAT_ID&&chatId!==String(env.ADMIN_CHAT_ID)){await tg(env,"answerCallbackQuery",{callback_query_id:callback.id,text:"Только для администратора."});return;}
      const cfg=await getSources(env);
      const recommended=["digitaltender","FreelanceBay","job_for_bots"];
      const added=recommended.filter(name=>!cfg.channels.includes(name));
      cfg.channels=[...cfg.channels,...added];
      await putSources(env,cfg);
      await tg(env,"answerCallbackQuery",{callback_query_id:callback.id,text:added.length?"Добавлено каналов: "+added.length:"Подборка уже подключена."});
      await sendSources(env,chatId,callback.message.message_id);
    } else if (kind === "source_add" && chatId) {
      if (env.ADMIN_CHAT_ID && chatId !== String(env.ADMIN_CHAT_ID)) { await tg(env,"answerCallbackQuery",{callback_query_id:callback.id,text:"Только для администратора."}); return; }
      await env.RADAR_KV.put("pending-source:"+chatId,valueRaw);
      await tg(env,"answerCallbackQuery",{callback_query_id:callback.id});
      await tg(env,"sendMessage",{chat_id:chatId,text:valueRaw==="channel" ? "Отправь username публичного Telegram-канала, например @my_channel." : "Отправь полный RSS URL, начинающийся с https://"});
    } else if (kind === "source_toggle" && chatId) {
      if(env.ADMIN_CHAT_ID&&chatId!==String(env.ADMIN_CHAT_ID)){await tg(env,"answerCallbackQuery",{callback_query_id:callback.id,text:"Только для администратора."});return;}
      const [type,indexRaw]=valueRaw.split(":");
      const cfg=await getSources(env),index=Number.parseInt(indexRaw,10);
      const list=type==="rss"?cfg.rss:type==="channel"?cfg.channels:null;
      if(!list||!Number.isInteger(index)||!list[index]){await tg(env,"answerCallbackQuery",{callback_query_id:callback.id,text:"Источник не найден."});return;}
      const id=type+":"+list[index],paused=cfg.paused.includes(id);
      cfg.paused=paused?cfg.paused.filter(x=>x!==id):[...cfg.paused,id];
      await putSources(env,cfg);
      await tg(env,"answerCallbackQuery",{callback_query_id:callback.id,text:paused?"Источник включён.":"Источник приостановлен."});
      await sendSources(env,chatId,callback.message.message_id);
    } else if (kind === "source_del" && chatId) {
      if (env.ADMIN_CHAT_ID && chatId !== String(env.ADMIN_CHAT_ID)) { await tg(env,"answerCallbackQuery",{callback_query_id:callback.id,text:"Только для администратора."}); return; }
      const [type,indexRaw] = valueRaw.split(":");
      const cfg=await getSources(env), list=type==="rss"?cfg.rss:cfg.channels, index=Number.parseInt(indexRaw,10);
      if(Number.isInteger(index)&&list[index]!==undefined){const removed=list.splice(index,1)[0];await putSources(env,cfg);await tg(env,"answerCallbackQuery",{callback_query_id:callback.id,text:"Источник удалён: "+removed});await sendSources(env,chatId,callback.message.message_id);}
      else await tg(env,"answerCallbackQuery",{callback_query_id:callback.id,text:"Источник уже удалён."});
    } else if (kind === "remind" && chatId) {
      const order=await findOrderByPrefix(env,valueRaw);
      if(!order){await tg(env,"answerCallbackQuery",{callback_query_id:callback.id,text:"Заказ уже недоступен."});return;}
      await env.RADAR_KV.put("pending-reminder:"+chatId,order.id,{expirationTtl:600});
      await tg(env,"answerCallbackQuery",{callback_query_id:callback.id,text:"Жду дату и время."});
      await tg(env,"sendMessage",{chat_id:chatId,text:"⏰ Когда напомнить? Отправь дату и время по Москве в формате ДД.ММ.ГГГГ ЧЧ:ММ | причина\nНапример: 15.12.2026 14:30 | Уточнить бюджет и сроки\nМожно /cancel для отмены."});
    } else if (kind === "remind_del" && chatId) {
      const order=await findOrderByPrefix(env,valueRaw);
      if(!order){await tg(env,"answerCallbackQuery",{callback_query_id:callback.id,text:"Заказ уже недоступен."});return;}
      await env.RADAR_KV.delete("reminder:"+chatId+":"+order.id);
      await tg(env,"answerCallbackQuery",{callback_query_id:callback.id,text:"Напоминание удалено."});
      await sendPipeline(env,chatId);
    } else if (kind === "client" && chatId) {
      const order=await findOrderByPrefix(env,valueRaw);
      if(!order){await tg(env,"answerCallbackQuery",{callback_query_id:callback.id,text:"Заявка уже недоступна."});return;}
      await tg(env,"answerCallbackQuery",{callback_query_id:callback.id});
      await sendClientCard(env,chatId,order,callback.message.message_id);
    } else if (kind === "client_edit" && chatId) {
      const order=await findOrderByPrefix(env,pageRaw||"");
      const fields=["name","contact","budget","deadline"];
      if(!order||!fields.includes(valueRaw)){await tg(env,"answerCallbackQuery",{callback_query_id:callback.id,text:"Не удалось открыть поле."});return;}
      await env.RADAR_KV.put("pending-client:"+chatId,JSON.stringify({orderId:order.id,action:"field",field:valueRaw}),{expirationTtl:600});
      const prompts={name:"Как зовут клиента или какой у него ник? Отправь новое значение.",contact:"Отправь контакт клиента: Telegram, телефон или email.",budget:"Отправь согласованный бюджет, например 15000 ₽ или «не согласован».",deadline:"Отправь срок или дедлайн, например «до 20 декабря» или «не согласован»."};
      await tg(env,"answerCallbackQuery",{callback_query_id:callback.id,text:"Жду новое значение."});
      await tg(env,"sendMessage",{chat_id:chatId,text:"✏️ "+prompts[valueRaw]+"\n/cancel — отмена."});
    } else if (kind === "client_add_event" && chatId) {
      const order=await findOrderByPrefix(env,valueRaw);
      if(!order){await tg(env,"answerCallbackQuery",{callback_query_id:callback.id,text:"Заявка уже недоступна."});return;}
      await env.RADAR_KV.put("pending-client:"+chatId,JSON.stringify({orderId:order.id,action:"history_add"}),{expirationTtl:600});
      await tg(env,"answerCallbackQuery",{callback_query_id:callback.id,text:"Жду запись."});
      await tg(env,"sendMessage",{chat_id:chatId,text:"📝 Напиши, что произошло: например «Отправил предложение, ждём ответ» или «Обсудили бюджет 15 000 ₽». Запись добавится в историю с текущей датой.\n/cancel — отмена."});
    } else if (kind === "client_event_edit" && chatId) {
      const order=await findOrderByPrefix(env,pageRaw||"");
      if(!order){await tg(env,"answerCallbackQuery",{callback_query_id:callback.id,text:"Заявка уже недоступна."});return;}
      await env.RADAR_KV.put("pending-client:"+chatId,JSON.stringify({orderId:order.id,action:"history_edit",eventId:valueRaw}),{expirationTtl:600});
      await tg(env,"answerCallbackQuery",{callback_query_id:callback.id,text:"Жду исправленную запись."});
      await tg(env,"sendMessage",{chat_id:chatId,text:"✏️ Отправь исправленный текст записи в истории.\n/cancel — отмена."});
    } else if (kind === "client_event_del" && chatId) {
      const order=await findOrderByPrefix(env,pageRaw||"");
      if(!order){await tg(env,"answerCallbackQuery",{callback_query_id:callback.id,text:"Заявка уже недоступна."});return;}
      const key="client:"+chatId+":"+order.id;
      let profile={};try{profile=JSON.parse(await env.RADAR_KV.get(key)||"{}");}catch{}
      profile.history=Array.isArray(profile.history)?profile.history.filter(event=>event.id!==valueRaw):[];
      await env.RADAR_KV.put(key,JSON.stringify(profile),{expirationTtl:60*60*24*180});
      await tg(env,"answerCallbackQuery",{callback_query_id:callback.id,text:"Запись удалена."});
      await sendClientCard(env,chatId,order);
    } else if (kind === "note" && chatId) {
      const order=await findOrderByPrefix(env,valueRaw);
      if(!order){await tg(env,"answerCallbackQuery",{callback_query_id:callback.id,text:"Заказ уже недоступен."});return;}
      await env.RADAR_KV.put("pending-note:"+chatId,order.id,{expirationTtl:600});
      await tg(env,"answerCallbackQuery",{callback_query_id:callback.id,text:"Жду заметку."});
      await tg(env,"sendMessage",{chat_id:chatId,text:"📝 Отправь заметку к заявке одним сообщением. Например: «Клиенту ответил, бюджет 15 000 ₽, ждём ТЗ». Можно отправить /cancel для отмены."});
    } else if (kind === "note_del" && chatId) {
      const order=await findOrderByPrefix(env,valueRaw);
      if(!order){await tg(env,"answerCallbackQuery",{callback_query_id:callback.id,text:"Заказ уже недоступен."});return;}
      await env.RADAR_KV.delete("note:"+chatId+":"+order.id);
      await tg(env,"answerCallbackQuery",{callback_query_id:callback.id,text:"Заметка удалена."});
      await sendPipeline(env,chatId);
    } else if (kind === "st" && chatId) {
      const order=await findOrderByPrefix(env,pageRaw||"");
      const allowed=["new","sent","replied","discussion","agreed","in_progress","completed","paid","closed"];
      if(!order) await tg(env,"answerCallbackQuery",{callback_query_id:callback.id,text:"Заказ уже недоступен."});
      else if(valueRaw==="remove"){
        await env.RADAR_KV.delete("status:"+chatId+":"+order.id);
        await tg(env,"answerCallbackQuery",{callback_query_id:callback.id,text:"Убрано из «Мои заявки»."});
        await sendPipeline(env,chatId);
      } else if(!allowed.includes(valueRaw)) await tg(env,"answerCallbackQuery",{callback_query_id:callback.id,text:"Неизвестный статус."});
      else {
        const labels={new:"Новый",sent:"Отклик отправлен",replied:"Ответили",discussion:"Обсуждение",agreed:"Договорились",in_progress:"В работе",completed:"Выполнено",paid:"Оплачено",closed:"Сделка не состоялась"};
        const statusKey="status:"+chatId+":"+order.id;
        const previousStatus=await env.RADAR_KV.get(statusKey);
        await env.RADAR_KV.put(statusKey,valueRaw,{expirationTtl:60*60*24*180});
        if(previousStatus!==valueRaw&&["sent","replied","discussion","closed"].includes(valueRaw)){
          await incrementStat(env,"daily:"+moscowDateParts().date+":status:"+valueRaw);
        }
        await tg(env,"answerCallbackQuery",{callback_query_id:callback.id,text:"Статус изменён: "+labels[valueRaw]});
        if(callback.message?.chat?.id) await sendPipeline(env,chatId);
      }
    } else if (kind === "pitch" && chatId) {
      const order = await findOrderByPrefix(env, valueRaw);
      if (!order) {
        await tg(env, "answerCallbackQuery", {callback_query_id:callback.id,text:"Заказ уже недоступен."});
      } else {
        await tg(env, "answerCallbackQuery", {callback_query_id:callback.id,text:"Готовлю отклик..."});
        await tg(env, "sendMessage", {
          chat_id:chatId,
          text:"✍️ <b>ГОТОВЫЙ ОТКЛИК</b>\n\n"+generatePitch(order),
          parse_mode:"HTML",
          disable_web_page_preview:true
        });
      }
    } else if ((kind === "fav" || kind === "unfav") && chatId) {
      const order = await findOrderByPrefix(env, valueRaw);
      if (!order) await tg(env, "answerCallbackQuery", {callback_query_id:callback.id,text:"Заказ уже недоступен."});
      else {
        const key = "favorite:"+chatId+":"+order.id;
        if (kind === "fav") {
          const alreadySaved=!!(await env.RADAR_KV.get(key));
          await env.RADAR_KV.put(key,"1",{expirationTtl:60*60*24*90});
          if(!alreadySaved)await incrementStat(env,"daily:"+moscowDateParts().date+":favorites");
          await tg(env, "answerCallbackQuery", {callback_query_id:callback.id,text:"⭐ Сохранено в избранное"});
        } else {
          await env.RADAR_KV.delete(key);
          await tg(env, "answerCallbackQuery", {callback_query_id:callback.id,text:"Убрано из избранного"});
          await sendFavorites(env, chatId, 1, callback.message.message_id);
        }
      }
    } else if (kind === "favpage" && chatId) {
      const page = Math.max(1, Number.parseInt(valueRaw || "1", 10) || 1);
      await tg(env, "answerCallbackQuery", {callback_query_id:callback.id});
      await sendFavorites(env, chatId, page, callback.message.message_id);
    } else if (kind === "top" && chatId) {
      const page = Math.max(1, Number.parseInt(valueRaw || "1", 10) || 1);
      await tg(env, "answerCallbackQuery", {callback_query_id:callback.id});
      await sendTopOrders(env, chatId, page, callback.message.message_id);
    } else if (kind === "threshold" && chatId) {
      if (env.ADMIN_CHAT_ID && chatId !== String(env.ADMIN_CHAT_ID)) { await tg(env,"answerCallbackQuery",{callback_query_id:callback.id,text:"Только для администратора."}); return; }
      const next = Math.max(50,Math.min(95,Number.parseInt(valueRaw,10)||75));
      await env.RADAR_KV.put("settings:alert_threshold",String(next));
      await tg(env,"answerCallbackQuery",{callback_query_id:callback.id,text:"Порог уведомлений: "+next});
      await sendSettings(env,chatId,callback.message.message_id);
    } else if (kind === "settings" && chatId) {
      await tg(env,"answerCallbackQuery",{callback_query_id:callback.id});
      await sendSettings(env,chatId,callback.message.message_id);
    }
    return;
  }
  const msg = update.message;
  if (!msg?.chat?.id || !msg.text) return;
  const chatId = String(msg.chat.id);
  const text = msg.text.trim();
  const isAdmin = !env.ADMIN_CHAT_ID || chatId === String(env.ADMIN_CHAT_ID);
  const [commandRaw, ...args] = text.split(" ").filter(Boolean);
  const pendingSource=await env.RADAR_KV.get("pending-source:"+chatId);
  if(pendingSource&&isAdmin&&!text.startsWith("/")){
    await env.RADAR_KV.delete("pending-source:"+chatId);
    const cfg=await getSources(env);
    if(pendingSource==="channel"){
      const username=text.replace(/^@/,"").trim();
      if(!/^[a-zA-Z0-9_]{5,32}$/.test(username)){await tg(env,"sendMessage",{chat_id:chatId,text:"Некорректный username канала."});return;}
      if(!cfg.channels.includes(username))cfg.channels.push(username);
      await putSources(env,cfg);await tg(env,"sendMessage",{chat_id:chatId,text:"✅ Канал добавлен: @"+username});
    }else if(pendingSource==="rss"){
      if(!isHttpUrl(text)){await tg(env,"sendMessage",{chat_id:chatId,text:"Нужна полная RSS-ссылка http:// или https://"});return;}
      if(!cfg.rss.includes(text))cfg.rss.push(text);
      await putSources(env,cfg);await tg(env,"sendMessage",{chat_id:chatId,text:"✅ RSS-источник добавлен."});
    }
    await sendSources(env,chatId);return;
  }
  const pendingClientRaw=await env.RADAR_KV.get("pending-client:"+chatId);
  if(pendingClientRaw){
    if(text==="/cancel"){await env.RADAR_KV.delete("pending-client:"+chatId);await tg(env,"sendMessage",{chat_id:chatId,text:"Изменение отменено."});return;}
    let pending;try{pending=JSON.parse(pendingClientRaw);}catch{pending=null;}
    if(!pending){await env.RADAR_KV.delete("pending-client:"+chatId);await tg(env,"sendMessage",{chat_id:chatId,text:"Не удалось определить действие. Попробуй ещё раз."});return;}
    const order=await getOrder(env,pending.orderId);
    if(!order){await env.RADAR_KV.delete("pending-client:"+chatId);await tg(env,"sendMessage",{chat_id:chatId,text:"Заявка уже недоступна."});return;}
    const key="client:"+chatId+":"+pending.orderId;
    let profile={};try{profile=JSON.parse(await env.RADAR_KV.get(key)||"{}");}catch{}
    if(pending.action==="field"){
      const value=text.slice(0,250).trim();
      if(!value){await tg(env,"sendMessage",{chat_id:chatId,text:"Пустое значение не сохранено. Отправь текст или /cancel."});return;}
      profile[pending.field]=value;
    }else if(pending.action==="history_add"||pending.action==="history_edit"){
      const value=text.slice(0,1000).trim();
      if(!value){await tg(env,"sendMessage",{chat_id:chatId,text:"Пустую запись сохранить нельзя. Отправь текст или /cancel."});return;}
      profile.history=Array.isArray(profile.history)?profile.history:[];
      if(pending.action==="history_add"){
        profile.history.push({id:Date.now().toString(36),at:Date.now(),text:value});
        profile.history=profile.history.slice(-30);
      }else{
        const event=profile.history.find(item=>item.id===pending.eventId);
        if(!event){await env.RADAR_KV.delete("pending-client:"+chatId);await tg(env,"sendMessage",{chat_id:chatId,text:"Запись уже удалена."});return;}
        event.text=value;event.editedAt=Date.now();
      }
    }
    await env.RADAR_KV.put(key,JSON.stringify(profile),{expirationTtl:60*60*24*180});
    await env.RADAR_KV.delete("pending-client:"+chatId);
    await tg(env,"sendMessage",{chat_id:chatId,text:"✅ Карточка клиента обновлена."});
    await sendClientCard(env,chatId,order);return;
  }
  const pendingNote=await env.RADAR_KV.get("pending-note:"+chatId);
  if(pendingNote){
    await env.RADAR_KV.delete("pending-note:"+chatId);
    if(text==="/cancel"){await tg(env,"sendMessage",{chat_id:chatId,text:"Добавление заметки отменено."});return;}
    const note=text.slice(0,1500).trim();
    if(!note){await tg(env,"sendMessage",{chat_id:chatId,text:"Пустую заметку сохранить нельзя."});return;}
    await env.RADAR_KV.put("note:"+chatId+":"+pendingNote,note,{expirationTtl:60*60*24*180});
    await tg(env,"sendMessage",{chat_id:chatId,text:"✅ Заметка сохранена."});
    await sendPipeline(env,chatId);return;
  }
  const pendingReminder=await env.RADAR_KV.get("pending-reminder:"+chatId);
  if(pendingReminder){
    if(text==="/cancel"){
      await env.RADAR_KV.delete("pending-reminder:"+chatId);
      await tg(env,"sendMessage",{chat_id:chatId,text:"Создание напоминания отменено."});return;
    }
    const parsed=parseReminderInput(text);
    if(!parsed){await tg(env,"sendMessage",{chat_id:chatId,text:"Не удалось разобрать дату. Используй формат ДД.ММ.ГГГГ ЧЧ:ММ | причина. Например: 15.12.2026 14:30 | Написать клиенту. Можешь попробовать ещё раз или отправить /cancel."});return;}
    if(parsed.dueAt<=Date.now()||parsed.dueAt>Date.now()+365*24*60*60*1000){await tg(env,"sendMessage",{chat_id:chatId,text:"Укажи будущую дату — не позднее чем через год. Можешь попробовать ещё раз или отправить /cancel."});return;}
    const order=await getOrder(env,pendingReminder);
    if(!order){await env.RADAR_KV.delete("pending-reminder:"+chatId);await tg(env,"sendMessage",{chat_id:chatId,text:"Заявка уже недоступна, напоминание не создано."});return;}
    await env.RADAR_KV.put("reminder:"+chatId+":"+pendingReminder,JSON.stringify({chatId,orderId:pendingReminder,dueAt:parsed.dueAt,note:parsed.note}),{expirationTtl:60*60*24*366});
    await env.RADAR_KV.delete("pending-reminder:"+chatId);
    await tg(env,"sendMessage",{chat_id:chatId,text:"✅ Напоминание установлено на "+new Date(parsed.dueAt).toLocaleString("ru-RU",{timeZone:"Europe/Moscow"})+" (МСК)."});
    await sendPipeline(env,chatId);return;
  }
  const buttonCommands = {"🌐 Сайты":"/sites","🤖 Боты":"/bots","⚙️ Автоматизация":"/auto","📋 Все заказы":"/feed","⭐ Избранное":"/favorites","🔥 Топ-заказы":"/top","🧩 Источники":"/sources","📊 Статистика":"/stats","⚙️ Настройки":"/settings","📌 Мои заявки":"/pipeline","◎ Компании":"/companies","↘ Заказы":"/feed","▦ CRM и сделки":"/pipeline","📊 Сводка":"/stats","🚀 Открыть Freelance Radar":"/app","❓ Помощь":"/help"};
  const command = buttonCommands[text] || (commandRaw || "").split("@")[0].toLowerCase();

  if (command === "/start") {
    await tg(env,"sendMessage",{chat_id:chatId,text:
      "Привет! Я Freelance Radar 31 — помощник по поиску клиентов и ведению сделок.\n\nОсновной путь: найди компанию или заказ → проверь потребность → сохрани в CRM → подготовь персональное предложение → веди контакт до оплаты.\n\n🚀 Кабинет — полноценная работа в Mini App\n/companies — разведка бизнеса\n/feed — свежие проекты\n/pipeline — CRM и сделки\n/favorites — отобранные возможности\n/help — краткая справка" +
      (isAdmin ? "\n\nДоступ администратора активен." : "\n\nРежим просмотра."),reply_markup:mainKeyboard()});
    return;
  }
  if (command === "/app" || command === "/companies") {
    await tg(env,"sendMessage",{chat_id:chatId,text:"Открой Freelance Radar и продолжи основной сценарий: поиск компании → аудит → персональное предложение → CRM и сделка.",reply_markup:{inline_keyboard:[[{text:"🚀 Открыть Mini App",web_app:{url:"https://freelance-radar-31.taxiradar31.workers.dev/app"}}]]}});
    return;
  }
  if (command === "/sources" && isAdmin) { await sendSources(env,chatId); return; }
  if (command === "/stats" && isAdmin) { await sendStats(env,chatId); return; }
  if ((command === "/daily" || command === "/report") && isAdmin) { await sendDailyReport(env,null,false,chatId); return; }
  if (command === "/settings" && isAdmin) { await sendSettings(env,chatId); return; }
  if (command === "/favorites" || command === "/fav") { await sendFavorites(env, chatId, 1); return; }
  if (command === "/pipeline") { await sendPipeline(env,chatId); return; }
  if (command === "/top") { await sendTopOrders(env, chatId, 1); return; }

  if (command === "/help") {
    await tg(env,"sendMessage",{chat_id:chatId,text:
      "КАК РАБОТАТЬ С RADAR\n\n🚀 Кабинет — поиск компаний, аудит сайтов, CRM и подготовка предложения.\n/companies — открыть раздел разведки компаний\n/feed [страница] — входящие проекты\n/sites /bots /auto — фильтр по услуге\n/pipeline — клиенты и этапы сделки\n/favorites — сохранённые лиды\n/top — самые перспективные проекты\n/stats — сводка (администратор)\n/settings — управление источниками (администратор)\n/add Название | URL | описание — добавить заказ (администратор)\n/daily — ежедневный отчёт (администратор)\n\nНе трать время на массовые одинаковые отклики: выбирай конкретную задачу и персонализируй предложение.",reply_markup:mainKeyboard()});
    return;
  }

  const feedCommands = {"/feed":null,"/sites":"sites","/bots":"bots","/auto":"auto"};
  if (Object.prototype.hasOwnProperty.call(feedCommands,command)) {
    const category = feedCommands[command];
    const page = Math.max(1,Math.min(100,Number.parseInt(args[0] || "1",10) || 1));
    await sendFeed(env, chatId, category, page);
    return;
  }

  if (command === "/add" && isAdmin) {
    const raw = text.slice(commandRaw.length).trim();
    const parts = raw.split("|").map(x=>x.trim());
    if (parts.length < 2 || !isHttpUrl(parts[1])) {
      await tg(env,"sendMessage",{chat_id:chatId,text:"Формат: /add Название заказа | https://ссылка | описание"});
      return;
    }
    const order = {id:crypto.randomUUID(),title:parts[0],url:parts[1],description:parts[2]||"",source:"Добавлено вручную",category:classify(parts[0],parts[2]||""),createdAt:Date.now()};
    await saveOrder(env,order);
    await tg(env,"sendMessage",{chat_id:chatId,text:"✅ Заказ добавлен в ленту. ID: "+order.id.slice(0,12)});
    return;
  }
}
async function sendFeed(env, chatId, category, page, editMessageId = null) {
  const all = (await getRecent(env,100)).filter(o=>!category || classify(o.title,o.description)===category);
  const pageSize = 4;
  const pages = Math.max(1,Math.ceil(all.length/pageSize));
  const safePage = Math.min(page,pages);
  const orders = all.slice((safePage-1)*pageSize,safePage*pageSize);
  const title = category ? CATEGORY_LABELS[category] : "📥 ВСЕ ЗАКАЗЫ";
  const pageKeyboard = [];
  if (pages > 1) {
    const row = [];
    if (safePage > 1) row.push({text:"⬅️ Назад",callback_data:"page|"+(category||"all")+"|"+(safePage-1)});
    row.push({text:safePage+" / "+pages,callback_data:"page|"+(category||"all")+"|"+safePage});
    if (safePage < pages) row.push({text:"Вперёд ➡️",callback_data:"page|"+(category||"all")+"|"+(safePage+1)});
    pageKeyboard.push(row);
  }
  const header = title+"\nНайдено: "+all.length+" · Страница "+safePage+" из "+pages;
  const payload={chat_id:chatId,text:header,disable_web_page_preview:true,reply_markup:pageKeyboard.length?{inline_keyboard:pageKeyboard}:mainKeyboard()};
  let headerId=editMessageId;
  if(editMessageId){
    payload.message_id=editMessageId;await tg(env,"editMessageText",payload);
    const old=await env.RADAR_KV.get("feedcards:"+chatId+":"+editMessageId);
    if(old)for(const mid of JSON.parse(old))await tg(env,"deleteMessage",{chat_id:chatId,message_id:mid});
  }else{const sent=await tg(env,"sendMessage",payload);headerId=sent.result?.message_id;}
  const ids=[];
  if(orders.length){
    for(let i=0;i<orders.length;i++){
      const sent=await tg(env,"sendMessage",{chat_id:chatId,text:formatOrder(orders[i],(safePage-1)*pageSize+i+1),parse_mode:"HTML",disable_web_page_preview:true,reply_markup:{inline_keyboard:[[{text:"⭐ В избранное",callback_data:"fav|"+String(orders[i].id).slice(0,56)},{text:"✍️ Подготовить отклик",callback_data:"pitch|"+String(orders[i].id).slice(0,56)}],[{text:"📨 Отправил",callback_data:"st|sent|"+String(orders[i].id).slice(0,36)},{text:"💬 Ответили",callback_data:"st|replied|"+String(orders[i].id).slice(0,36)},{text:"🤝 Обсуждение",callback_data:"st|discussion|"+String(orders[i].id).slice(0,36)}]]}});
      if(sent.result?.message_id)ids.push(sent.result.message_id);
    }
  }else{const sent=await tg(env,"sendMessage",{chat_id:chatId,text:"Пока нет подходящих заказов. Проверка источников выполняется каждые 15 минут."});if(sent.result?.message_id)ids.push(sent.result.message_id);}
  if(headerId)await env.RADAR_KV.put("feedcards:"+chatId+":"+headerId,JSON.stringify(ids),{expirationTtl:86400});
}
async function findOrderByPrefix(env, prefix) {
  if (!prefix) return null;
  const listed = await env.RADAR_KV.list({prefix:KEY_PREFIX,limit:100});
  const match = listed.keys.find(key=>key.name.slice(KEY_PREFIX.length).startsWith(prefix));
  if (!match) return null;
  const raw = await env.RADAR_KV.get(match.name);
  return raw ? JSON.parse(raw) : null;
}

async function sendTopOrders(env, chatId, page, editMessageId = null) {
  const all = (await getRecent(env,100)).map(order=>({...order,score:scoreOrder(order)}))
    .filter(order=>order.score>=45).sort((a,b)=>b.score-a.score || b.createdAt-a.createdAt);
  const pageSize=4;
  const pages=Math.max(1,Math.ceil(all.length/pageSize));
  const safePage=Math.min(page,pages);
  const orders=all.slice((safePage-1)*pageSize,safePage*pageSize);
  const pageKeyboard=[];
  if(pages>1){
    const row=[];
    if(safePage>1)row.push({text:"⬅️ Назад",callback_data:"top|"+(safePage-1)});
    row.push({text:safePage+" / "+pages,callback_data:"top|"+safePage});
    if(safePage<pages)row.push({text:"Вперёд ➡️",callback_data:"top|"+(safePage+1)});
    pageKeyboard.push(row);
  }
  const header="🔥 ТОП-ЗАКАЗЫ\nОтобрано: "+all.length+" · Страница "+safePage+" из "+pages+"\nСортировка по перспективности · оценка алгоритма, не гарантия заказа.";
  const payload={chat_id:chatId,text:header,disable_web_page_preview:true};
  let headerId=editMessageId;
  if(editMessageId){
    payload.message_id=editMessageId;
    payload.reply_markup=pageKeyboard.length?{inline_keyboard:pageKeyboard}:{inline_keyboard:[]};
    await tg(env,"editMessageText",payload);
    const oldCards=await env.RADAR_KV.get("topcards:"+chatId+":"+editMessageId);
    if(oldCards)for(const mid of JSON.parse(oldCards))await tg(env,"deleteMessage",{chat_id:chatId,message_id:mid});
  }else{
    if(pageKeyboard.length)payload.reply_markup={inline_keyboard:pageKeyboard};
    const sent=await tg(env,"sendMessage",payload);
    headerId=sent.result?.message_id;
  }
  const ids=[];
  if(orders.length){
    for(let i=0;i<orders.length;i++){
      const order=orders[i];
      const sent=await tg(env,"sendMessage",{
        chat_id:chatId,
        text:formatTopOrder(order,(safePage-1)*pageSize+i+1),
        parse_mode:"HTML",
        disable_web_page_preview:true,
        reply_markup:{inline_keyboard:[[
          {text:"⭐ В избранное",callback_data:"fav|"+String(order.id).slice(0,56)},
          {text:"✍️ Подготовить отклик",callback_data:"pitch|"+String(order.id).slice(0,56)}
        ],[{text:"📨 Отправил",callback_data:"st|sent|"+String(order.id).slice(0,36)},{text:"💬 Ответили",callback_data:"st|replied|"+String(order.id).slice(0,36)},{text:"🤝 Обсуждение",callback_data:"st|discussion|"+String(order.id).slice(0,36)}]]}
      });
      if(sent.result?.message_id)ids.push(sent.result.message_id);
    }
  }else{
    const sent=await tg(env,"sendMessage",{chat_id:chatId,text:"Пока нет заявок с оценкой от 45 баллов. Новые проекты проверяются каждые 15 минут."});
    if(sent.result?.message_id)ids.push(sent.result.message_id);
  }
  if(headerId)await env.RADAR_KV.put("topcards:"+chatId+":"+headerId,JSON.stringify(ids),{expirationTtl:86400});
}

function formatTopOrder(order,n) {
  const category=classify(order.title,order.description);
  const score=order.score??scoreOrder(order);
  const title=escapeHtml(strip(order.title||"Заказ без названия").slice(0,220));
  const description=strip(order.description||"Описание не предоставлено.").slice(0,1200);
  const source=escapeHtml(order.source||"Не указан");
  const id=escapeHtml(order.id||"нет");
  const date=order.createdAt?new Date(order.createdAt).toLocaleString("ru-RU",{timeZone:"Europe/Moscow"}):"не указана";
  const link=isHttpUrl(order.url)?'<a href="'+escapeHtml(order.url)+'">Открыть заказ ↗</a>':"Ссылка не указана";
  const reasons=getScoreReasons(order);
  const reasonText=reasons.map(reason=>"• "+escapeHtml(reason)).join("\n");
  const more=description.length>=1200?"…":"";
  return "🔥 <b>ТОП · "+score+"/100</b>\n"+
    "<b>"+(n?n+". ":"")+(CATEGORY_LABELS[category]||CATEGORY_LABELS.other)+"</b>\n\n"+
    "📌 <b>"+title+"</b>\n\n"+
    "📝 <b>Описание</b>\n"+escapeHtml(description)+more+"\n\n"+
    "💡 <b>Почему в топе</b>\n"+reasonText+"\n\n"+
    "🌍 <b>Источник:</b> "+source+"\n"+
    "🆔 <b>ID:</b> <code>"+id+"</code>\n"+
    "🕒 <b>Добавлен:</b> "+escapeHtml(date)+"\n\n"+
    "🔗 "+link;
}

function getScoreReasons(order={}) {
  const text=(strip(order.title||"")+" "+strip(order.description||"")).toLowerCase();
  const reasons=[];
  const budget=extractBudget(text);
  if(classify(order.title,order.description)!=="other")reasons.push("Задача подходит под ваши услуги");
  if(/нужен|нужна|нужно|требуется|ищу исполнителя|ищем исполнителя|закажу|заказать|сделать|создать|разработать|доработать|написать|подключить|настроить|есть задача|есть проект|техническое задание/i.test(text))reasons.push("Заказчик прямо ищет исполнителя");
  if(budget.hasAmount)reasons.push("Указан бюджет: примерно "+Math.round(budget.amount).toLocaleString("ru-RU")+" ₽");
  else if(/бюджет|оплата|стоимость|оплачу|оплатим|вознаграждение|₽|руб\.?|рублей|\$|€/i.test(text))reasons.push("Упоминается оплата или бюджет");
  if(/срок|дедлайн|до\s+\d+\s*(дн|дней|недел|месяц)|к\s+\d{1,2}[./-]\d{1,2}/i.test(text))reasons.push("Обозначены сроки выполнения");
  const detailTerms=["личный кабинет","админ-панель","интеграция","дизайн","адаптив","база данных","api","crm","telegram","телеграм","wordpress","tilda","функционал","уведомления","авторизация","каталог","корзина","парсинг"];
  if(detailTerms.filter(term=>text.includes(term)).length>=2)reasons.push("Есть конкретные требования и функции");
  if(strip(order.description||"").split(/\s+/).filter(Boolean).length>=30)reasons.push("Подробно описана задача");
  if(/бесплатно|за отзыв|без оплаты|тестовое задание|без бюджета|нет бюджета|за процент|бартер/i.test(text))reasons.push("⚠️ Есть риск неоплачиваемой работы");
  if(!reasons.length)reasons.push("Есть совпадение по тематике проекта");
  return reasons.slice(0,5);
}

async function sendClientCard(env,chatId,order,editMessageId=null){
  const key="client:"+chatId+":"+order.id;
  let profile={};try{profile=JSON.parse(await env.RADAR_KV.get(key)||"{}");}catch{}
  const fields=[["name","Имя / ник"],["contact","Контакт"],["budget","Бюджет"],["deadline","Сроки"]];
  const lines=["👤 <b>КАРТОЧКА КЛИЕНТА</b>","", "📌 <b>"+escapeHtml(String(order.title||"Заявка").slice(0,180))+"</b>"];
  for(const [field,label] of fields)lines.push(label+": "+(profile[field]?escapeHtml(profile[field]):"<i>не заполнено</i>"));
  lines.push("","🗂 <b>ИСТОРИЯ ОБЩЕНИЯ</b>");
  const history=Array.isArray(profile.history)?profile.history:[];
  if(history.length){
    for(const event of history.slice(-10).reverse()){
      const date=event.at?new Date(event.at).toLocaleString("ru-RU",{timeZone:"Europe/Moscow"}):"дата не указана";
      lines.push("• <b>"+escapeHtml(date)+"</b>\n"+escapeHtml(event.text||""));
    }
  }else lines.push("<i>Пока записей нет.</i>");
  const shortId=String(order.id).slice(0,36);
  const keyboard=[
    [{text:"✏️ Имя / ник",callback_data:"client_edit|name|"+shortId},{text:"📞 Контакт",callback_data:"client_edit|contact|"+shortId}],
    [{text:"💰 Бюджет",callback_data:"client_edit|budget|"+shortId},{text:"📅 Сроки",callback_data:"client_edit|deadline|"+shortId}],
    [{text:"➕ Записать событие",callback_data:"client_add_event|"+shortId}]
  ];
  for(const event of history.slice(-10).reverse()){
    keyboard.push([{text:"✏️ Изменить запись · "+String(event.text||"").slice(0,18),callback_data:"client_event_edit|"+event.id+"|"+shortId},{text:"🗑 Удалить",callback_data:"client_event_del|"+event.id+"|"+shortId}]);
  }
  const payload={chat_id:chatId,text:lines.join("\n"),parse_mode:"HTML",disable_web_page_preview:true,reply_markup:{inline_keyboard:keyboard}};
  if(editMessageId){payload.message_id=editMessageId;const result=await tg(env,"editMessageText",payload);if(!result?.ok){delete payload.message_id;await tg(env,"sendMessage",payload);}}
  else await tg(env,"sendMessage",payload);
}
async function sendPipeline(env,chatId) {
  const orders=await getRecent(env,100);
  const labels={new:"🆕 Новый",sent:"📨 Отклик отправлен",replied:"💬 Ответили",discussion:"🤝 Обсуждение",agreed:"✅ Договорились",in_progress:"🔨 В работе",completed:"📦 Выполнено",paid:"💰 Оплачено",closed:"❌ Сделка не состоялась"};
  const statuses=["new","sent","replied","discussion","agreed","in_progress","completed","paid","closed"];
  const groups=Object.fromEntries(statuses.map(status=>[status,[]]));
  for(const order of orders){
    const status=await env.RADAR_KV.get("status:"+chatId+":"+order.id);
    if(status&&groups[status])groups[status].push(order);
  }
  const total=Object.values(groups).reduce((sum,list)=>sum+list.length,0);
  const summary=["📌 <b>МОИ ЗАЯВКИ</b>","Воронка клиентов по этапам:","","🆕 Новые: <b>"+groups.new.length+"</b>","📨 Отклик отправлен: <b>"+groups.sent.length+"</b>","💬 Ответили: <b>"+groups.replied.length+"</b>","🤝 Обсуждение: <b>"+groups.discussion.length+"</b>","✅ Договорились: <b>"+groups.agreed.length+"</b>","🔨 В работе: <b>"+groups.in_progress.length+"</b>","📦 Выполнено: <b>"+groups.completed.length+"</b>","💰 Оплачено: <b>"+groups.paid.length+"</b>","❌ Сделка не состоялась: <b>"+groups.closed.length+"</b>","","📊 Всего в CRM: <b>"+total+"</b>"];
  if(!total)summary.push("","Пока список пуст. Открой «Топ-заказы» или «Все заказы» и назначь заявке статус.");
  await tg(env,"sendMessage",{chat_id:chatId,text:summary.join("\n"),parse_mode:"HTML",reply_markup:mainKeyboard()});
  for(const status of statuses){
    for(const order of groups[status]){
      const title=escapeHtml(String(order.title||"Заказ без названия").slice(0,180));
      const description=escapeHtml(strip(order.description||"Описание не указано.").slice(0,650));
      const source=escapeHtml(order.source||"Источник не указан");
      const date=order.createdAt?new Date(order.createdAt).toLocaleString("ru-RU",{timeZone:"Europe/Moscow"}):"не указана";
      const link=isHttpUrl(order.url)?'<a href="'+escapeHtml(order.url)+'">Открыть исходную заявку ↗</a>':"Ссылка не указана";
      const clientRaw=await env.RADAR_KV.get("client:"+chatId+":"+order.id);
      let client={};try{client=clientRaw?JSON.parse(clientRaw):{};}catch{}
      const note=await env.RADAR_KV.get("note:"+chatId+":"+order.id);
      const reminderRaw=await env.RADAR_KV.get("reminder:"+chatId+":"+order.id);
      let reminder=null;try{reminder=reminderRaw?JSON.parse(reminderRaw):null;}catch{}
      const shortId=String(order.id).slice(0,36);
      const statusRows=[
        ["new","🆕 Новый"],["sent","📨 Откликнулся"],["replied","💬 Ответили"],
        ["discussion","🤝 Обсуждение"],["agreed","✅ Договорились"],
        ["in_progress","🔨 В работе"],["completed","📦 Выполнено"],
        ["paid","💰 Оплачено"],["closed","❌ Не состоялась"]
      ];
      const buttons=[];
      for(let i=0;i<statusRows.length;i+=3){
        buttons.push(statusRows.slice(i,i+3).map(([key,label])=>({text:(key===status?"✓ ":"")+label,callback_data:"st|"+key+"|"+shortId})));
      }
      buttons.push([{text:note?"✏️ Изменить заметку":"📝 Добавить заметку",callback_data:"note|"+shortId},...(note?[{text:"🗑 Удалить заметку",callback_data:"note_del|"+shortId}]:[])]);
      buttons.push([{text:reminder?"⏰ Изменить напоминание":"⏰ Напомнить",callback_data:"remind|"+shortId},...(reminder?[{text:"🗑 Удалить напоминание",callback_data:"remind_del|"+shortId}]:[])]);
      buttons.push([{text:"👤 Карточка клиента"+(client.name?" · "+String(client.name).slice(0,18):""),callback_data:"client|"+shortId}]);
      buttons.push([{text:"🗑 Убрать из моих заявок",callback_data:"st|remove|"+shortId}]);
      await tg(env,"sendMessage",{chat_id:chatId,parse_mode:"HTML",disable_web_page_preview:true,
        text:labels[status]+"\n\n📌 <b>"+title+"</b>\n\n📝 <b>Описание:</b>\n"+description+(note?"\n\n🗒 <b>Моя заметка:</b>\n"+escapeHtml(note):"")+(reminder?"\n\n⏰ <b>Напоминание:</b> "+escapeHtml(new Date(reminder.dueAt).toLocaleString("ru-RU",{timeZone:"Europe/Moscow"}))+" МСК · "+escapeHtml(reminder.note):"")+"\n\n🌍 <b>Источник:</b> "+source+"\n🕒 <b>Добавлен:</b> "+escapeHtml(date)+"\n🆔 <b>ID:</b> <code>"+escapeHtml(String(order.id).slice(0,12))+"</code>\n\n🔗 "+link,
        reply_markup:{inline_keyboard:buttons}});
    }
  }
}
async function sendFavorites(env, chatId, page, editMessageId = null) {
  const prefix = "favorite:"+chatId+":";
  const listed = await env.RADAR_KV.list({prefix,limit:100});
  const orders = [];
  for (const key of listed.keys) {
    const id = key.name.slice(prefix.length);
    const raw = await env.RADAR_KV.get(KEY_PREFIX+id);
    if (raw) orders.push(JSON.parse(raw));
  }
  orders.sort((a,b)=>b.createdAt-a.createdAt);
  const pageSize = 4;
  const pages = Math.max(1,Math.ceil(orders.length/pageSize));
  const safePage = Math.min(page,pages);
  const current = orders.slice((safePage-1)*pageSize,safePage*pageSize);
  const keyboard = current.map(order=>[{text:"🗑 Убрать · "+String(order.title||"Заказ").slice(0,24),callback_data:"unfav|"+String(order.id).slice(0,56)}]);
  if (pages > 1) {
    const row = [];
    if (safePage > 1) row.push({text:"⬅️ Назад",callback_data:"favpage|"+(safePage-1)});
    row.push({text:safePage+" / "+pages,callback_data:"favpage|"+safePage});
    if (safePage < pages) row.push({text:"Вперёд ➡️",callback_data:"favpage|"+(safePage+1)});
    keyboard.push(row);
  }
  const header = "⭐ ИЗБРАННОЕ\nСохранено: "+orders.length+" · Страница "+safePage+" из "+pages;
  const body = current.length ? current.map((order,i)=>formatOrder(order,(safePage-1)*pageSize+i+1)).join("\n\n━━━━━━━━━━━━━━\n\n") : "Пока ничего не сохранено. Нажми «⭐ В избранное» под интересным заказом.";
  const payload = {chat_id:chatId,text:header+"\n\n"+body,parse_mode:"HTML",disable_web_page_preview:true,reply_markup:keyboard.length?{inline_keyboard:keyboard}:mainKeyboard()};
  if (editMessageId) { payload.message_id=editMessageId; await tg(env,"editMessageText",payload); }
  else await tg(env,"sendMessage",payload);
}

// Web Signal Hunter: only user-approved public RSS feeds are scanned.
// Legacy Telegram/marketplace feeds are archived, not silently re-enabled.
async function getSources(env){
  const raw=await env.RADAR_KV.get("sources:config");
  if(raw){
    try{
      const cfg=JSON.parse(raw);
      const normalized={rss:Array.isArray(cfg.rss)?cfg.rss:[],channels:Array.isArray(cfg.channels)?cfg.channels:[],paused:Array.isArray(cfg.paused)?cfg.paused:[]};
      if(await env.RADAR_KV.get("sources:seed:manager-v6")!=="1"){
        await env.RADAR_KV.put("sources:config:archive:manager-v6",JSON.stringify(normalized));
        const clean={rss:[],channels:[],paused:[]};
        await putSources(env,clean);
        await env.RADAR_KV.put("sources:seed:manager-v6","1");
        return clean;
      }
      if(await env.RADAR_KV.get("sources:seed:telegram-visible-v7")!=="1"){
        let archived={};try{archived=JSON.parse(await env.RADAR_KV.get("sources:config:archive:manager-v6")||"{}");}catch{}
        const oldChannels=Array.isArray(archived.channels)?archived.channels.filter(x=>/^[a-zA-Z0-9_]{5,32}$/.test(String(x))):[];
        if(!normalized.channels.length&&oldChannels.length){
          normalized.channels=[...new Set(oldChannels)];
          normalized.paused=[...new Set([...(normalized.paused||[]),...normalized.channels.map(x=>"channel:"+x)])];
          await putSources(env,normalized);
        }
        await env.RADAR_KV.put("sources:seed:telegram-visible-v7","1");
      }
      // v8: remove legacy custom Telegram/RSS sources from the live configuration.
      // Keep a snapshot for recovery; the built-in OpenRadar source remains untouched.
      if(await env.RADAR_KV.get("sources:seed:clean-v8")!=="1"){
        await env.RADAR_KV.put("sources:config:archive:clean-v8",JSON.stringify(normalized));
        const clean={rss:[],channels:[],paused:[]};
        await putSources(env,clean);
        await env.RADAR_KV.put("sources:seed:clean-v8","1");
        return clean;
      }
      return normalized;
    }catch{}
  }
  const cfg={rss:[],channels:[],paused:[]};
  await putSources(env,cfg);
  await env.RADAR_KV.put("sources:seed:web-hunter-v4","1");
  return cfg;
}
async function putSources(env,cfg){await env.RADAR_KV.put("sources:config",JSON.stringify({rss:cfg.rss||[],channels:cfg.channels||[],paused:cfg.paused||[]}));}
async function sourceHealth(env,kind,value){
  const raw=await env.RADAR_KV.get("health:"+kind+":"+encodeURIComponent(value));
  if(!raw)return null;
  try{return JSON.parse(raw);}catch{return null;}
}
async function sourceHealthMark(env,kind,value,displayName,ok,detail=""){
  const key="health:"+kind+":"+encodeURIComponent(value);
  const previous=await sourceHealth(env,kind,value)||{failures:0,status:"unknown"};
  const now=Date.now();
  const next=ok
    ? {failures:0,status:"up",lastChecked:now,lastSuccess:now,lastError:""}
    : {failures:Number(previous.failures||0)+1,status:Number(previous.failures||0)+1>=3?"down":"warning",lastChecked:now,lastSuccess:previous.lastSuccess||0,lastError:String(detail||"Ошибка источника").slice(0,180)};
  await env.RADAR_KV.put(key,JSON.stringify(next),{expirationTtl:60*60*24*45});
  if(!env.ADMIN_CHAT_ID||!env.BOT_TOKEN)return;
  if(!ok&&next.status==="down"&&previous.status!=="down"){
    await tg(env,"sendMessage",{chat_id:env.ADMIN_CHAT_ID,text:"🔴 ИСТОЧНИК НЕ ОТВЕЧАЕТ\n\n"+displayName+"\nОшибок подряд: "+next.failures+"\nПоследняя ошибка: "+next.lastError+"\n\nПроверка продолжится автоматически."});
  }else if(ok&&previous.status==="down"){
    await tg(env,"sendMessage",{chat_id:env.ADMIN_CHAT_ID,text:"🟢 ИСТОЧНИК ВОССТАНОВИЛСЯ\n\n"+displayName+"\nИсточник снова отвечает. Сканирование продолжено."});
  }
}
function sourceHealthLabel(health){
  if(!health)return "❔ не проверялся";
  if(health.status==="down")return "🔴 не отвечает";
  if(health.status==="warning")return "⚠️ сбои "+Number(health.failures||0)+"/3";
  return "🟢 работает";
}
async function sendSources(env,chatId,editMessageId=null){
  const cfg=await getSources(env),health=await sourceHealth(env,"api","openradar");
  const lines=["🛰️ АВТОПОИСК FREELANCE RADAR","","🌐 Основной источник: OpenRadar","Статус: "+sourceHealthLabel(health),"Проверка автоматически запускается каждые 15 минут.","","Важно: бесплатный гостевой доступ может показывать публикации с задержкой до 12 часов и без контактов.","","📡 Дополнительные RSS-ленты:"],keyboard=[];
  if(cfg.rss.length){
    for(let i=0;i<cfg.rss.length;i++){
      const url=cfg.rss[i],paused=cfg.paused.includes("rss:"+url),feedHealth=await sourceHealth(env,"rss",url);
      lines.push((i+1)+". "+(paused?"⏸ ":"")+url+"\n   "+(paused?"На паузе · ":"")+sourceHealthLabel(feedHealth));
      keyboard.push([{text:(paused?"▶️ Включить RSS №":"⏸ Пауза RSS №")+(i+1),callback_data:"source_toggle|rss:"+i},{text:"🗑 Удалить",callback_data:"source_del|rss:"+i}]);
    }
  }else lines.push("Нет дополнительных лент. Основной поиск уже подключён.");
  keyboard.push([{text:"➕ Добавить RSS-ленту",callback_data:"source_add|rss"}]);
  const payload={chat_id:chatId,text:lines.join("\n"),disable_web_page_preview:true,reply_markup:{inline_keyboard:keyboard}};
  if(editMessageId){payload.message_id=editMessageId;await tg(env,"editMessageText",payload);}else await tg(env,"sendMessage",payload);
}
function rssSourceName(feedUrl){
  try{const url=new URL(feedUrl);return (url.hostname+url.pathname+url.search).slice(0,160);}
  catch{return String(feedUrl).slice(0,160);}
}
async function maybePauseSource(env,kind,value,displayName){
  const cfg=await getSources(env);
  const sourceId=kind+":"+value;
  if(cfg.paused.includes(sourceId))return false;
  const raw=await env.RADAR_KV.get("stats:source_quality:"+encodeURIComponent(displayName));
  if(!raw)return false;
  let data;try{data=JSON.parse(raw);}catch{return false;}
  const count=Number(data.count||0),promising=Number(data.promising||0);
  if(count<15||promising/count>=0.15)return false;
  cfg.paused.push(sourceId);
  await putSources(env,cfg);
  if(env.ADMIN_CHAT_ID&&env.BOT_TOKEN){
    await tg(env,"sendMessage",{chat_id:env.ADMIN_CHAT_ID,text:"⏸ Источник автоматически приостановлен из-за низкого качества.\n\n"+displayName+"\nЗаказов: "+count+"\nПерспективных: "+promising+" ("+Math.round(promising/count*100)+"%)\n\nМожно включить обратно в меню «🧩 Источники»."});
  }
  return true;
}
async function scanOpenRadar(env){
  if(!env.RADAR_KV)return;
  const endpoint="https://openradar.fun/api/leads?type=gig&it=1&language=ru&limit=100&sort=new";
  try{
    const response=await fetch(endpoint,{headers:{"accept":"application/json","user-agent":"FreelanceRadar31/2.0"},signal:AbortSignal.timeout(12000)});
    if(!response.ok){await sourceHealthMark(env,"api","openradar","OpenRadar · бесплатная база заказов",false,"HTTP "+response.status);return;}
    const payload=await response.json();
    const leads=Array.isArray(payload)?payload:(payload.leads||payload.items||payload.results||payload.data?.leads||payload.data||[]);
    if(!Array.isArray(leads))throw new Error("Неизвестный формат ответа API");
    await sourceHealthMark(env,"api","openradar","OpenRadar · бесплатная база заказов",true);
    for(const lead of leads.slice(0,100)){
      if(!lead||lead.type&&lead.type!=="gig")continue;
      const title=strip(lead.title||"").slice(0,220),description=strip(lead.text||lead.description||"").slice(0,1800),url=String(lead.canonicalUrl||lead.url||"");
      if(!title||!isRelevantOrder(title,description,url)||isLowQualityOrder(title,description))continue;
      const id=await hash("openradar:"+String(lead.id||url));
      if(await isDuplicateOrder(env,title,description,id))continue;
      const sourcePlatform=String(lead.sourceRef?.platform||lead.sourceRef?.channel||"OpenRadar");
      const order={id,title,url,description,source:"OpenRadar · "+sourcePlatform,category:classify(title,description),createdAt:Date.now(),publishedAt:lead.publishedAt||lead.createdAt||"",externalScore:Number(lead.score)||0,budget:Number(lead.budget)||0,currency:String(lead.currency||""),city:String(lead.city||""),author:String(lead.author||""),skills:Array.isArray(lead.skills)?lead.skills.slice(0,12):[],sourceAttribution:"OpenRadar (CC BY 4.0)",sourceDelayNote:"Гостевая лента может иметь задержку до 12 часов; контакты гостевого доступа скрыты."};
      await saveOrder(env,order);await markOrderSeen(env,title,description,id);await recordOrderStats(env,order);
      const score=scoreOrder(order),settings=await getRadarSettings(env);
      if(env.ADMIN_CHAT_ID&&env.BOT_TOKEN&&settings.notifyEnabled&&radarOrderAllowed(settings,order)&&score>=settings.threshold){
        await tg(env,"sendMessage",{chat_id:env.ADMIN_CHAT_ID,text:"🔥 НОВЫЙ ЗАКАЗ ИЗ OPENRADAR\nОценка Freelance Radar: "+score+"/100\nОценка источника: "+(order.externalScore||"нет")+"/100\n\n"+formatOrder(order),parse_mode:"HTML",disable_web_page_preview:true,reply_markup:{inline_keyboard:[[{text:"⭐ В избранное",callback_data:"fav|"+String(order.id).slice(0,56)},{text:"✍️ Подготовить отклик",callback_data:"pitch|"+String(order.id).slice(0,56)}]]}});
      }
    }
  }catch(error){await sourceHealthMark(env,"api","openradar","OpenRadar · бесплатная база заказов",false,String(error));console.log("OpenRadar scan error",String(error));}
}
async function scanFeeds(env){
  if (!env.RADAR_KV) return;
  const sources=await getSources(env);
  const feeds=sources.rss.filter(url=>!sources.paused.includes("rss:"+url));
  for (const feedUrl of feeds) {
    try {
      const response = await fetch(feedUrl,{headers:{"user-agent":"FreelanceRadar31/1.0"},signal:AbortSignal.timeout(12000)});
      if (!response.ok) { await sourceHealthMark(env,"rss",feedUrl,rssSourceName(feedUrl),false,"HTTP "+response.status); continue; }
      await sourceHealthMark(env,"rss",feedUrl,rssSourceName(feedUrl),true);
      const xml = await response.text();
      const items = parseRss(xml).slice(0,MAX_FEED_ITEMS);
      for (const item of items) {
        const description = strip(item.description).slice(0,500);
        if (!isRelevantOrder(item.title, description, item.link)) continue;
        if (isLowQualityOrder(item.title,description)) { await incrementStat(env,"rejected"); continue; }
        const id = await hash(item.link || item.title);
        if (await isDuplicateOrder(env,item.title,description,id)) continue;
        const order = {id,title:item.title,url:item.link,description,source:rssSourceName(feedUrl),category:classify(item.title,description),createdAt:Date.now()};
        await saveOrder(env,order);
        await markOrderSeen(env,item.title,description,id);
        await recordOrderStats(env,order);
        const score = scoreOrder(order);
        await maybePauseSource(env,"rss",feedUrl,rssSourceName(feedUrl));
        // Notify only about genuinely promising leads; lower-scored orders stay in the feed.
        const radarSettings=await getRadarSettings(env);
        const budget=extractBudget(item.title+" "+description);
        const budgetAllowed=radarSettings.minBudget<=0||(budget.hasAmount&&budget.amount>=radarSettings.minBudget);
        if (env.ADMIN_CHAT_ID && env.BOT_TOKEN && radarSettings.notifyEnabled && radarOrderAllowed(radarSettings,order) && score >= radarSettings.threshold && budgetAllowed) {
          const alertText = "🔥 <b>НОВЫЙ ПЕРСПЕКТИВНЫЙ ЗАКАЗ</b>\n"+
            "Оценка: <b>"+score+"/100</b>\n"+
            "Бот отобрал заявку как приоритетную.\n\n"+
            formatOrder(order);
          await tg(env,"sendMessage",{
            chat_id:env.ADMIN_CHAT_ID,
            text:alertText,
            parse_mode:"HTML",
            disable_web_page_preview:true,
            reply_markup:{inline_keyboard:[[{text:"⭐ В избранное",callback_data:"fav|"+String(order.id).slice(0,56)},{text:"✍️ Подготовить отклик",callback_data:"pitch|"+String(order.id).slice(0,56)}],[{text:"📨 Отправил",callback_data:"st|sent|"+String(order.id).slice(0,36)},{text:"💬 Ответили",callback_data:"st|replied|"+String(order.id).slice(0,36)},{text:"🤝 Обсуждение",callback_data:"st|discussion|"+String(order.id).slice(0,36)}]]}
          });
        }
      }
    } catch (e) {
      await sourceHealthMark(env,"rss",feedUrl,rssSourceName(feedUrl),false,String(e));
      console.log("Feed error",feedUrl,String(e));
    }
  }

  // Public Telegram channel previews; configure usernames in TELEGRAM_CHANNELS.
  const channels=sources.channels.filter(username=>!sources.paused.includes("channel:"+username));
  for (const username of channels) {
    try {
      const response = await fetch("https://t.me/s/"+encodeURIComponent(username), {
        headers: {"user-agent":"Mozilla/5.0 (compatible; FreelanceRadar31/1.0)"},
        signal: AbortSignal.timeout(12000)
      });
      if (!response.ok) { await sourceHealthMark(env,"channel",username,"Telegram @"+username,false,"HTTP "+response.status); continue; }
      await sourceHealthMark(env,"channel",username,"Telegram @"+username,true);
      const html = await response.text();
      const posts = parseTelegramChannel(html,username).slice(0,MAX_FEED_ITEMS);
      for (const item of posts) {
        const description = strip(item.description).slice(0,500);
        if (!isRelevantOrder(item.title,description,item.link)) continue;
        if (isLowQualityOrder(item.title,description)) { await incrementStat(env,"rejected"); continue; }
        const id = await hash(item.link || item.title);
        if (await isDuplicateOrder(env,item.title,description,id)) continue;
        const order = {
          id,title:item.title,url:item.link,description,
          source:"Telegram @"+username,
          contactHandle:item.contactHandle||"",contactUrl:item.contactUrl||"",
          category:classify(item.title,description),createdAt:Date.now()
        };
        await saveOrder(env,order);
        await markOrderSeen(env,item.title,description,id);
        await recordOrderStats(env,order);
        const score=scoreOrder(order);
        await maybePauseSource(env,"channel",username,"Telegram @"+username);
        const radarSettings=await getRadarSettings(env);
        if (env.ADMIN_CHAT_ID && env.BOT_TOKEN && radarSettings.notifyEnabled && radarOrderAllowed(radarSettings,order) && score>=radarSettings.threshold) {
          const alertText="🔥 <b>НОВЫЙ ПЕРСПЕКТИВНЫЙ ЗАКАЗ</b>\n"+
            "Источник: <b>Telegram @"+escapeHtml(username)+"</b>\n"+
            "Оценка: <b>"+score+"/100</b>\n\n"+formatOrder(order);
          await tg(env,"sendMessage",{
            chat_id:env.ADMIN_CHAT_ID,text:alertText,parse_mode:"HTML",
            disable_web_page_preview:true,
            reply_markup:{inline_keyboard:[[{text:"⭐ В избранное",callback_data:"fav|"+String(order.id).slice(0,56)},{text:"✍️ Подготовить отклик",callback_data:"pitch|"+String(order.id).slice(0,56)}],[{text:"📨 Отправил",callback_data:"st|sent|"+String(order.id).slice(0,36)},{text:"💬 Ответили",callback_data:"st|replied|"+String(order.id).slice(0,36)},{text:"🤝 Обсуждение",callback_data:"st|discussion|"+String(order.id).slice(0,36)}]]}
          });
        }
      }
    } catch(e) {
      await sourceHealthMark(env,"channel",username,"Telegram @"+username,false,String(e));
      console.log("Telegram channel error",username,String(e));
    }
  }
}

function parseTelegramChannel(html,username) {
  const blocks=html.match(/<div class="tgme_widget_message_wrap[\s\S]*?(?=<div class="tgme_widget_message_wrap|$)/gi)||[];
  const result=[];
  for(const block of blocks) {
    const post=(block.match(/data-post=["']([^"']+)["']/i)||[])[1];
    const bodyStart=block.indexOf('<div class="tgme_widget_message_text');
    const bodyTagEnd=bodyStart>=0?block.indexOf(">",bodyStart):-1;
    const bodyEnd=bodyTagEnd>=0?block.indexOf("</div>",bodyTagEnd):-1;
    const body=bodyEnd>=0?block.slice(bodyTagEnd+1,bodyEnd):"";
    if(!post||!body) continue;
    const message=strip(body).replace(/\s+/g," ").trim();
    if(!message) continue;
    const handles=[...message.matchAll(/(?:^|[^A-Za-z0-9_])@([A-Za-z0-9_]{5,32})\b/g)].map(x=>x[1]);
    const linked=[...body.matchAll(/href=["']https?:\/\/t\.me\/([A-Za-z0-9_]{5,32})(?:[/?#][^"']*)?["']/gi)].map(x=>x[1]);
    const excluded=new Set([String(username||"").toLowerCase(),"s","share","joinchat","addstickers","proxy"]);
    const hasContactContext=/(пишите|писать|для связи|контакт|связаться|откликнуться|отклик|telegram|телеграм|в лс|личн(?:ые|ых) сообщени)/i.test(message);
    const contactHandle=hasContactContext?([...handles,...linked].find(x=>!excluded.has(String(x).toLowerCase()))||""):"";
    const title=(message.split(/(?<=[.!?])\s+|\n/)[0]||message).slice(0,160);
    result.push({title,description:message,link:"https://t.me/"+post,contactHandle,contactUrl:contactHandle?"https://t.me/"+contactHandle:""});
  }
  return result;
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

function normalizeFingerprint(value="") {
  return strip(value).toLowerCase()
    .replace(/https?:\/\/\S+/g," ")
    .replace(/[^a-zа-яё0-9]+/gi," ")
    .replace(/\s+/g," ")
    .trim()
    .slice(0,180);
}

async function orderFingerprint(title,description) {
  const cleanTitle=normalizeFingerprint(title);
  const cleanDescription=normalizeFingerprint(description).slice(0,100);
  return hash(cleanTitle+"|"+cleanDescription);
}

async function isDuplicateOrder(env,title,description,linkId) {
  if(await env.RADAR_KV.get("seen:"+linkId))return true;
  const fingerprint=await orderFingerprint(title,description);
  return !!(await env.RADAR_KV.get("seen:fingerprint:"+fingerprint));
}

async function markOrderSeen(env,title,description,linkId) {
  const ttl=60*60*24*60;
  const fingerprint=await orderFingerprint(title,description);
  await Promise.all([
    env.RADAR_KV.put("seen:"+linkId,"1",{expirationTtl:ttl}),
    env.RADAR_KV.put("seen:fingerprint:"+fingerprint,"1",{expirationTtl:ttl})
  ]);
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
function isRelevantOrder(title="", description="", link="") {
  const cleanTitle = strip(title);
  const cleanDescription = strip(description);
  const combined = (cleanTitle+" "+cleanDescription).toLowerCase();
  if (!cleanTitle || !isHttpUrl(link)) return false;
  if (REJECT_TITLE_PATTERNS.some(pattern=>pattern.test(cleanTitle))) return false;
  if (SELF_PROMOTION_PATTERNS.some(pattern=>pattern.test(combined))) return false;
  const categoryScores = {sites:0,bots:0,auto:0};
  for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    for (const keyword of keywords) {
      if (cleanTitle.toLowerCase().includes(keyword)) categoryScores[category] += keyword.length > 8 ? 3 : 2;
      if (cleanDescription.toLowerCase().includes(keyword)) categoryScores[category] += keyword.length > 8 ? 1 : 0.5;
    }
  }
  const bestScore = Math.max(...Object.values(categoryScores));
  const hasRequestIntent = REQUEST_PATTERNS.some(pattern=>pattern.test(combined));
  return bestScore >= 2 && (hasRequestIntent || bestScore >= 4);
}

function scoreOrder(order={}) {
  const title=strip(order.title||"").toLowerCase();
  const description=strip(order.description||"").toLowerCase();
  const text=title+" "+description;
  let score=15;
  const category=classify(title,description);
  if(category!=="other")score+=15;

  const directIntent=/(ищу исполнителя|ищем исполнителя|ищу разработчика|ищем разработчика|нужен подрядчик|ищем подрядчика|закажу|заказать разработку|нужен сайт|нужен бот|требуется разработать|есть задача|есть проект|техническое задание)/i.test(text);
  const genericIntent=/(нужен|нужна|нужно|требуется|сделать|создать|разработать|доработать|написать|подключить|настроить|ищу специалиста)/i.test(text);
  if(directIntent)score+=28;
  else if(genericIntent)score+=12;

  const budget=extractBudget(text);
  if(budget.hasAmount)score+=budget.amount>=10000?20:budget.amount>=3000?14:8;
  else if(/бюджет|оплата|стоимость|оплачу|оплатим|платно|вознаграждение|₽|руб\.?|рублей|\$|€/i.test(text))score+=7;

  if(/срок|дедлайн|до\s+\d+\s*(дн|дней|недел|месяц)|к\s+\d{1,2}[./-]\d{1,2}|в течение\s+\d+/i.test(text))score+=8;
  const words=description.split(/\s+/).filter(Boolean).length;
  if(words>=60)score+=14;
  else if(words>=30)score+=10;
  else if(words>=15)score+=5;
  else if(words<5)score-=8;

  const detailTerms=["личный кабинет","админ-панель","оплата","интеграция","дизайн","адаптив","база данных","api","crm","telegram","телеграм","wordpress","tilda","техническое задание","функционал","личный кабинет","уведомления","авторизация","каталог","корзина","парсинг","таблица"];
  const detailCount=detailTerms.filter(term=>text.includes(term)).length;
  score+=Math.min(14,detailCount*2);

  if(/срочно|сегодня|как можно быстрее/i.test(text))score+=2;
  if(/готов(а|ы)?\s+оплатить|оплата\s+по\s+факту|предоплата|аванс/i.test(text))score+=4;
  if(/бесплатно|за отзыв|без оплаты|тестовое задание|без бюджета|нет бюджета/i.test(text))score-=35;
  if(/за процент|процент от продаж|доля в проекте|бартер|в обмен на|партнерство без оплаты/i.test(text))score-=22;
  if(/обучение|курс|вакансия|резюме|зарплата|стажировка|ищу работу|ищу заказчика|ищу клиентов|предлагаю услуги/i.test(text))score-=45;
  if(/компания|интернет-магазин|салон|клиника|ресторан|производство|магазин/i.test(text))score+=4;
  if(/внесите предоплату|оплатите доступ|гарантированный заработок|пассивный доход без вложений|переведите деньги для начала/i.test(text))score-=40;
  return Math.max(0,Math.min(100,Math.round(score)));
}


function fitOrder(order={}) {
  const title=strip(order.title||"").toLowerCase();
  const description=strip(order.description||"").toLowerCase();
  const text=title+" "+description;
  const category=classify(title,description);
  const terms={
    sites:["лендинг","сайт под ключ","сайт-визитка","интернет-магазин","wordpress","tilda","webflow","адаптив","дизайн сайта","корпоративный сайт","доработка сайта","верстка"],
    bots:["telegram бот","телеграм бот","чат-бот","чат бот","бот для бизнеса","telegram mini app","мини-приложение","уведомления","интеграция telegram","telegram web app","бот под ключ"],
    auto:["автоматизация","интеграция api","webhook","парсер","парсинг","google sheets","crm","автоматизация excel","скрипт","обмен данными","автоматический сбор","интеграция"]
  };
  if(category==="other")return {score:0,label:"Нет точного совпадения",reasons:[]};
  const found=terms[category].filter(term=>text.includes(term));
  const titleHits=terms[category].filter(term=>title.includes(term));
  let score=48+Math.min(28,found.length*8)+Math.min(16,titleHits.length*8);
  if(/нужен|нужна|нужно|требуется|ищу исполнителя|заказать|создать|разработать|сделать|доработать|подключить|настроить/i.test(text))score+=8;
  if(/бесплатно|за отзыв|без оплаты|без бюджета|бартер/i.test(text))score-=25;
  score=Math.max(0,Math.min(100,score));
  const label=score>=85?"Идеально подходит":score>=70?"Хорошее совпадение":score>=55?"Возможно подходит":"Слабое совпадение";
  return {score,label,reasons:found.slice(0,4)};
}

function extractBudget(text="") {
  const normalized=String(text).toLowerCase().replace(/\u00a0/g," ");
  const patterns=[
    /(?:бюджет|оплата|стоимость|цена|гонорар|заплачу|оплачу|до|от)\s*[:=]?\s*(\d[\d\s]*(?:[.,]\d+)?)\s*(тыс\.?|тысяч[аи]?|к\b)?\s*(?:₽|руб\.?|рублей|р\.)?/i,
    /(\d[\d\s]*(?:[.,]\d+)?)\s*(тыс\.?|тысяч[аи]?|к\b)\s*(?:₽|руб\.?|рублей|р\.)?/i,
    /(\d[\d\s]*(?:[.,]\d+)?)\s*(?:₽|руб\.?|рублей|р\.)/i
  ];
  for(const pattern of patterns){
    const match=normalized.match(pattern);
    if(!match)continue;
    let amount=Number(String(match[1]).replace(/\s/g,"").replace(",","."));
    if(!Number.isFinite(amount))continue;
    if(match[2])amount*=1000;
    return {hasAmount:true,amount};
  }
  return {hasAmount:false,amount:0};
}

function classify(title="",description="") {
  const titleText = strip(title).toLowerCase();
  const descriptionText = strip(description).toLowerCase();
  const scores = {sites:0,bots:0,auto:0};
  for (const category of Object.keys(CATEGORY_KEYWORDS)) {
    for (const keyword of CATEGORY_KEYWORDS[category]) {
      if (titleText.includes(keyword)) scores[category] += keyword.length>8 ? 4 : 2;
      if (descriptionText.includes(keyword)) scores[category] += keyword.length>8 ? 1.5 : 1;
    }
  }
  const ranked = Object.entries(scores).sort((a,b)=>b[1]-a[1]);
  return ranked[0][1] > 0 ? ranked[0][0] : "other";
}
function isHttpUrl(value) {
  try { const url = new URL(value); return url.protocol === "http:" || url.protocol === "https:"; } catch { return false; }
}
function escapeHtml(value="") {
  return String(value).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
}
function formatOrder(o,n) {
  const category = classify(o.title,o.description);
  const safeTitle = escapeHtml(o.title || "Заказ без названия");
  const safeDescription = escapeHtml(o.description || "Описание не предоставлено.");
  const safeSource = escapeHtml(o.source || "Не указан");
  const safeId = escapeHtml(o.id || "нет");
  const link = isHttpUrl(o.url) ? '<a href="'+escapeHtml(o.url)+'">Открыть заказ ↗</a>' : "Ссылка не указана";
  const date = o.createdAt ? new Date(o.createdAt).toLocaleString("ru-RU",{timeZone:"Europe/Moscow"}) : "не указана";
  const score = scoreOrder(o);
  const rating = score >= 75 ? "🔥 <b>Высокий приоритет · "+score+"/100</b>\n" : score >= 55 ? "⭐ <b>Перспективный · "+score+"/100</b>\n" : "";
  return rating+"<b>"+(n ? n+". " : "")+(CATEGORY_LABELS[category]||CATEGORY_LABELS.other)+"</b>\n\n"+
    "📌 <b>"+safeTitle+"</b>\n\n"+
    "📝 <b>Описание</b>\n"+safeDescription+"\n\n"+
    "🌍 <b>Источник:</b> "+safeSource+"\n"+
    "🆔 <b>ID:</b> <code>"+safeId+"</code>\n"+
    "🕒 <b>Добавлен:</b> "+escapeHtml(date)+"\n\n"+
    "🔗 "+link;
}

function generatePitch(order={}) {
  const title=strip(order.title||"ваш проект").replace(/\s+/g," ").slice(0,180);
  const description=strip(order.description||"")
    .replace(/https?:\/\/\S+/gi," ")
    .replace(/<[^>]*>/g," ")
    .replace(/\s+/g," ").trim();
  const category=classify(title,description);
  const safeTitle=escapeHtml(title);
  let service="реализацией решения под вашу задачу";
  let focus="сначала разобраться в текущем процессе и определить самый простой надёжный вариант реализации";
  if(category==="sites"){
    service="созданием или доработкой сайта";
    focus="уточнить структуру страниц, нужные функции и требования к мобильной версии";
  } else if(category==="bots"){
    service="разработкой Telegram-бота";
    focus="уточнить сценарии пользователей, команды и кнопки, а также какие действия бот должен выполнять автоматически";
  } else if(category==="auto"){
    service="автоматизацией процесса и интеграцией нужных сервисов";
    focus="понять, откуда поступают данные, куда их нужно передавать и какие действия автоматизировать";
  }
  const sentences=description.split(/(?<=[.!?])\s+/)
    .map(x=>x.trim())
    .filter(x=>x.length>24&&!/^(ищу|требуется|нужен исполнитель|бюджет|сроки)\b/i.test(x));
  const detail=sentences.slice(0,2).join(" ").slice(0,260);
  const detailLine=detail
    ? "\n\nИз вашего описания отметил: «"+escapeHtml(detail)+"»."
    : "";
  return "Здравствуйте!\n\nЗаинтересовал проект «"+safeTitle+"». Готов обсудить "+service+"."+detailLine+
    "\n\nЧтобы предложить подходящее решение, предлагаю уточнить несколько моментов: "+focus+
    ". После этого смогу оценить объём работ и назвать реалистичные сроки и стоимость.\n\nЕсли удобно, напишите — обсудим детали.";
}

function mainKeyboard() {
  return {keyboard:[
    [{text:"🚀 Открыть Freelance Radar",web_app:{url:"https://freelance-radar-31.taxiradar31.workers.dev/app"}}],
    [{text:"◎ Компании"},{text:"↘ Заказы"}],
    [{text:"▦ CRM и сделки"},{text:"⭐ Избранное"}],
    [{text:"📊 Сводка"},{text:"⚙️ Настройки"}],
    [{text:"❓ Помощь"}]
  ],resize_keyboard:true,is_persistent:true};
}

async function incrementStat(env,key,amount=1){const storageKey="stats:"+key;const current=Number(await env.RADAR_KV.get(storageKey)||0);await env.RADAR_KV.put(storageKey,String(current+amount));}
async function recordOrderStats(env,order){
  const score=scoreOrder(order);
  const source=String(order.source||"unknown").slice(0,160);
  const sourceKey="stats:source_quality:"+encodeURIComponent(source);
  const current=JSON.parse(await env.RADAR_KV.get(sourceKey)||'{"count":0,"promising":0,"scoreTotal":0}');
  current.count=(current.count||0)+1;
  current.scoreTotal=(current.scoreTotal||0)+score;
  if(score>=65)current.promising=(current.promising||0)+1;
  const category=classify(order.title,order.description);
  const dailyKey="daily:"+moscowDateParts(order.createdAt||Date.now()).date+":";
  await Promise.all([
    incrementStat(env,"total"),
    incrementStat(env,"source:"+encodeURIComponent(source)),
    incrementStat(env,"category:"+category),
    incrementStat(env,score>=75?"quality:high":score>=55?"quality:medium":"quality:low"),
    incrementStat(env,dailyKey+"total"),
    incrementStat(env,dailyKey+"source:"+encodeURIComponent(source)),
    incrementStat(env,dailyKey+"category:"+category),
    score>=75?incrementStat(env,dailyKey+"high"):Promise.resolve(),
    score>=65?incrementStat(env,dailyKey+"promising"):Promise.resolve()
  ]);
  await env.RADAR_KV.put(sourceKey,JSON.stringify(current));
}
async function getRadarSettings(env){const [thresholdRaw,minBudgetRaw,enabledRaw,categoriesRaw,excludedRaw]=await Promise.all([env.RADAR_KV.get("settings:alert_threshold"),env.RADAR_KV.get("settings:radar_min_budget"),env.RADAR_KV.get("settings:radar_notify_enabled"),env.RADAR_KV.get("settings:radar_categories"),env.RADAR_KV.get("settings:radar_excluded")]);const threshold=Number(thresholdRaw),minBudget=Number(minBudgetRaw);let categories=["sites","bots","auto"];try{const parsed=JSON.parse(categoriesRaw||"null");if(Array.isArray(parsed))categories=parsed.filter(x=>["sites","bots","auto"].includes(x));}catch{}return {threshold:Number.isInteger(threshold)&&threshold>=50&&threshold<=95?threshold:75,minBudget:Number.isFinite(minBudget)&&minBudget>=0?Math.min(100000000,minBudget):0,notifyEnabled:enabledRaw!=="0",categories,excludedKeywords:String(excludedRaw||"").slice(0,1000)};}
function radarOrderAllowed(settings,order={}){const category=classify(order.title||"",order.description||"");if(!settings.categories.includes(category))return false;const text=(strip(order.title||"")+" "+strip(order.description||"")).toLowerCase();const excluded=String(settings.excludedKeywords||"").split(/[\n,;]+/).map(x=>x.trim().toLowerCase()).filter(Boolean);return !excluded.some(term=>text.includes(term));}
async function getAlertThreshold(env){return (await getRadarSettings(env)).threshold;}
function isLowQualityOrder(title="",description=""){const text=(strip(title)+" "+strip(description)).toLowerCase();return SELF_PROMOTION_PATTERNS.some(pattern=>pattern.test(text))||/(бесплатно|без оплаты|за отзыв|тестовое задание|оплата после регистрации|внесите предоплату|оплатите доступ|гарантированный заработок|пассивный доход без вложений|пирамида|казино|ставки|крипто.?сигнал)/i.test(text);}
async function sendStats(env,chatId){
  const total=Number(await env.RADAR_KV.get("stats:total")||0);
  const rejected=Number(await env.RADAR_KV.get("stats:rejected")||0);
  const [sites,bots,auto,high,medium,low]=await Promise.all(
    ["sites","bots","auto","quality:high","quality:medium","quality:low"]
      .map(k=>env.RADAR_KV.get("stats:"+k))
  );
  const listed=await env.RADAR_KV.list({prefix:"stats:source_quality:",limit:100});
  const sources=[];
  for(const item of listed.keys){
    const raw=await env.RADAR_KV.get(item.name);
    if(!raw)continue;
    try{
      const data=JSON.parse(raw);
      const name=decodeURIComponent(item.name.slice("stats:source_quality:".length));
      const count=Number(data.count||0);
      sources.push({
        name,count,
        promising:Number(data.promising||0),
        average:count?Math.round(Number(data.scoreTotal||0)/count):0,
        rate:count?Math.round(Number(data.promising||0)/count*100):0
      });
    }catch{}
  }
  sources.sort((a,b)=>b.rate-a.rate||b.average-a.average||b.count-a.count);
  const lines=[
    "📊 СТАТИСТИКА РАДАРА","",
    "📥 Всего добавлено: "+total,
    "🔥 Высокий приоритет (75+): "+Number(high||0),
    "⭐ Перспективные (55–74): "+Number(medium||0),
    "▫️ Остальные (0–54): "+Number(low||0),
    "🌐 Сайты: "+Number(sites||0),
    "🤖 Боты: "+Number(bots||0),
    "⚙️ Автоматизация: "+Number(auto||0),
    "🚫 Отфильтровано сомнительных/бесплатных: "+rejected,
    "","🏆 КАЧЕСТВО ИСТОЧНИКОВ"
  ];
  if(sources.length){
    for(const x of sources.slice(0,10)){
      lines.push(
        "• "+x.name+
        "\n  Заказов: "+x.count+
        " · перспективных: "+x.promising+" ("+x.rate+"%)"+
        " · средний балл: "+x.average+"/100"
      );
    }
    const best=sources.find(x=>x.count>=3);
    if(best)lines.push("","🥇 Лучший источник по доле перспективных заявок: "+best.name+" ("+best.rate+"%).");
  }else{
    lines.push("Пока нет накопленной статистики качества. Она начнёт собираться с новых заказов после обновления.");
  }
  await tg(env,"sendMessage",{chat_id:chatId,text:lines.join("\n"),reply_markup:mainKeyboard()});
}
async function sendSettings(env,chatId,editMessageId=null){const threshold=await getAlertThreshold(env);const keyboard=[[50,60,65,70,75],[80,85,90,95]].map(row=>row.map(n=>({text:(n===threshold?"✅ ":"")+n,callback_data:"threshold|"+n})));const payload={chat_id:chatId,text:"⚙️ НАСТРОЙКИ\n\nПорог уведомлений: "+threshold+"/100\n\nБот присылает отдельное уведомление только о заказах с оценкой не ниже выбранного значения. Менее перспективные заказы остаются в ленте.\n\nСомнительные и явно бесплатные задания отсекаются.",reply_markup:{inline_keyboard:keyboard}};if(editMessageId){payload.message_id=editMessageId;await tg(env,"editMessageText",payload);}else await tg(env,"sendMessage",payload);}

async function tg(env,method,payload) {
  if(!env.BOT_TOKEN) return {ok:false,description:"BOT_TOKEN is missing"};
  const r=await fetch("https://api.telegram.org/bot"+env.BOT_TOKEN+"/"+method,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(payload)});
  return await r.json();
}
function json(data,status=200) {
  return new Response(JSON.stringify(data),{status,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store, no-cache, must-revalidate, max-age=0","pragma":"no-cache","expires":"0","cdn-cache-control":"no-store","cloudflare-cdn-cache-control":"no-store"}});
}
