import test from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import worker from "../src/index.js";

const BOT_TOKEN = "123456:STUDIO_TEST_TOKEN";
function memoryKv() {
  const store = new Map();
  return {
    store,
    async get(key) { const item=store.get(key); return item?item.value:null; },
    async put(key,value,options={}) { store.set(key,{value:String(value),options}); },
    async delete(key) { store.delete(key); },
    async list({prefix="",limit=1000,cursor}={}) {
      const keys=[...store.keys()].filter(k=>k.startsWith(prefix)).sort();
      const start=cursor?Number(cursor):0,complete=start+limit>=keys.length;
      return {keys:keys.slice(start,start+limit).map(name=>({name})),list_complete:complete,cursor:complete?undefined:String(start+limit)};
    }
  };
}
function signedInitData(userId) {
  const params=new URLSearchParams({auth_date:String(Math.floor(Date.now()/1000)),user:JSON.stringify({id:userId,first_name:"Studio"})});
  const check=[...params.entries()].sort(([a],[b])=>a.localeCompare(b)).map(([k,v])=>k+"="+v).join("\n");
  const secret=createHmac("sha256","WebAppData").update(BOT_TOKEN).digest();
  params.set("hash",createHmac("sha256",secret).update(check).digest("hex"));
  return params.toString();
}
function publicRequest(path,options={}) {
  return new Request("https://studio.test"+path,options);
}
function adminRequest(body,userId=100) {
  return new Request("https://studio.test/api/dashboard",{method:"POST",headers:{"content-type":"application/json","X-Telegram-Init-Data":signedInitData(userId)},body:JSON.stringify(body)});
}
function envWithKv() { return {RADAR_KV:memoryKv(),BOT_TOKEN,ADMIN_CHAT_ID:"100"}; }

test("public Studio pages, service routes and SEO endpoints respond",async()=>{
  const env=envWithKv();
  const home=await worker.fetch(publicRequest("/"),env,{waitUntil(){}});
  assert.equal(home.status,200);
  assert.match(await home.text(),/RADAR STUDIO/);
  const service=await worker.fetch(publicRequest("/services/telegram-bots"),env,{waitUntil(){}});
  assert.equal(service.status,200);
  assert.match(await service.text(),/Telegram-боты/);
  const blog=await worker.fetch(publicRequest("/blog"),env,{waitUntil(){}});
  assert.equal(blog.status,200);
  assert.match(await blog.text(),/Блог о сайтах/);
  const robots=await worker.fetch(publicRequest("/robots.txt"),env,{waitUntil(){}});
  assert.match(await robots.text(),/Sitemap:/);
  const sitemap=await worker.fetch(publicRequest("/sitemap.xml"),env,{waitUntil(){}});
  assert.match(await sitemap.text(),/sitemaps.org/);
});

test("public lead form stores inquiry and rate-limits repeated submissions",async()=>{
  const env=envWithKv();
  const request=()=>publicRequest("/api/public-lead",{method:"POST",headers:{"content-type":"application/json","CF-Connecting-IP":"198.51.100.10"},body:JSON.stringify({name:"Иван",contact:"@ivan",message:"Нужен Telegram-бот для приёма заказов"})});
  const first=await worker.fetch(request(),env,{waitUntil(){}});
  assert.equal(first.status,200);
  assert.equal((await first.json()).ok,true);
  const stored=JSON.parse(await env.RADAR_KV.get("studio:inquiries"));
  assert.equal(stored.length,1);
  assert.equal(stored[0].status,"new");
  const crmLeads=JSON.parse(await env.RADAR_KV.get("leads:100"));
  assert.equal(crmLeads.length,1);
  assert.equal(crmLeads[0].need,"Нужен Telegram-бот для приёма заказов");
  const status=await worker.fetch(adminRequest({action:"studio_inquiry_status",id:stored[0].id,status:"in_progress"}),env,{waitUntil(){}});
  assert.equal(status.status,200);
  const updatedCrm=JSON.parse(await env.RADAR_KV.get("leads:100"));
  assert.equal(updatedCrm[0].status,"prepared");
  const second=await worker.fetch(request(),env,{waitUntil(){}});
  assert.equal(second.status,429);
});

test("weekly content autopilot requires at least three topics and stores an opt-in config",async()=>{
  const env=envWithKv();
  const invalid=await worker.fetch(adminRequest({action:"studio_automation_save",enabled:true,topics:["Одна тема"]}),env,{waitUntil(){}});
  assert.equal(invalid.status,400);
  const saved=await worker.fetch(adminRequest({action:"studio_automation_save",enabled:true,topics:["Как выбрать Telegram-бота","Когда бизнесу нужен сайт","Как автоматизировать заявки"]}),env,{waitUntil(){}});
  assert.equal(saved.status,200);
  const config=JSON.parse(await env.RADAR_KV.get("studio:automation"));
  assert.equal(config.enabled,true);
  assert.equal(config.topics.length,3);
  assert.equal(config.frequency,"weekly");
});

test("Studio articles require Telegram admin authorization and become public when published",async()=>{
  const env=envWithKv();
  const article={action:"studio_article_save",title:"Как принимать заявки через Telegram",description:"Практическое руководство по связке сайта и Telegram для малого бизнеса.",content:"Подробный материал. ".repeat(20),status:"published"};
  const denied=await worker.fetch(adminRequest(article,200),env,{waitUntil(){}});
  assert.equal(denied.status,403);
  const saved=await worker.fetch(adminRequest(article),env,{waitUntil(){}});
  assert.equal(saved.status,200);
  const result=await saved.json();
  assert.equal(result.ok,true);
  const publicPage=await worker.fetch(publicRequest("/blog/"+result.article.slug),env,{waitUntil(){}});
  assert.equal(publicPage.status,200);
  assert.match(await publicPage.text(),/Как принимать заявки через Telegram/);
  const backup=await worker.fetch(adminRequest({action:"backup_export"}),env,{waitUntil(){}});
  const backupBody=await backup.json();
  assert.ok(backupBody.backup.entries.some(x=>x.key==="studio:articles"));
});
