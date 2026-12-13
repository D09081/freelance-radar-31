export const DASHBOARD_HTML = String.raw`<!doctype html>
<html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#090d18"><title>Freelance Radar 31</title>
<script src="https://telegram.org/js/telegram-web-app.js"></script>
<style>
:root{color-scheme:dark;--bg:#090d18;--panel:#121a2a;--panel2:#182338;--line:#26344c;--muted:#91a0b8;--text:#f4f7ff;--accent:#8b7cff;--green:#42d6a0;--yellow:#ffc76b}
*{box-sizing:border-box}body{margin:0;background:radial-gradient(900px 500px at 90% -10%,#252052 0%,transparent 55%),var(--bg);color:var(--text);font:15px -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
.wrap{max-width:980px;margin:auto;padding:22px 16px 48px}.top{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:24px}.brand{display:flex;gap:11px;align-items:center}.logo{width:42px;height:42px;border-radius:14px;background:linear-gradient(135deg,#8274ff,#36c7bd);display:grid;place-items:center;font-size:21px;font-weight:900}.eyebrow{font-size:11px;letter-spacing:1.6px;color:#a6b0c7}.brand h1{font-size:17px;margin:3px 0 0}.pill{font-size:11px;padding:7px 10px;border:1px solid #315c50;border-radius:30px;color:var(--green);white-space:nowrap}
h2{font-size:23px;margin:0 0 5px}.sub{color:var(--muted);font-size:13px;margin:0 0 18px}.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:11px}.metric,.panel{background:linear-gradient(145deg,var(--panel),#101727);border:1px solid var(--line);border-radius:18px;padding:16px;box-shadow:0 12px 30px #0002}.metric .label{font-size:12px;color:var(--muted)}.metric .value{font-size:25px;font-weight:750;margin-top:8px;letter-spacing:-.7px}.metric .hint{font-size:11px;color:var(--muted);margin-top:5px}
.section{display:flex;justify-content:space-between;align-items:center;margin:26px 0 12px}.section h3{margin:0;font-size:16px}.section span{color:var(--muted);font-size:12px}
.nav{display:flex;gap:8px;overflow:auto;padding:3px 0 13px}.nav button,.filter{border:1px solid var(--line);background:var(--panel);color:var(--text);padding:10px 13px;border-radius:12px;font-size:12px;white-space:nowrap}.nav button.active{background:#302b60;border-color:#7167d9}
.list{display:grid;gap:10px}.order{background:var(--panel);border:1px solid var(--line);border-radius:16px;padding:14px}.orderhead{display:flex;justify-content:space-between;gap:10px}.order h4{font-size:14px;margin:0 0 9px;line-height:1.4}.score{font-size:11px;color:var(--green);white-space:nowrap}.desc{font-size:12px;color:#aeb9cc;line-height:1.5;margin:0 0 11px}.meta{display:flex;flex-wrap:wrap;gap:7px;color:var(--muted);font-size:11px}.tag{background:var(--panel2);padding:5px 8px;border-radius:8px}.stage{color:#c8c0ff}.empty,.notice{padding:24px;text-align:center;color:var(--muted);border:1px dashed var(--line);border-radius:15px;font-size:13px}.error{color:#ff9c9c}.refresh{border:0;background:#6559d5;color:white;padding:10px 13px;border-radius:11px;font-weight:650}
@media(max-width:700px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}.metric{padding:14px}.metric .value{font-size:23px}.wrap{padding:18px 13px 36px}}
</style></head><body><main class="wrap">
<header class="top"><div class="brand"><div class="logo">R</div><div><div class="eyebrow">FREELANCE RADAR</div><h1>Рабочий кабинет · 31</h1></div></div><div class="pill" id="connection">ПОДКЛЮЧЕНИЕ</div></header>
<div><h2>Главная панель</h2><p class="sub" id="updated">Загружаем данные из твоего радара…</p></div>
<div class="grid">
<div class="metric"><div class="label">Всего заказов</div><div class="value" id="orders">—</div><div class="hint">В базе радара</div></div>
<div class="metric"><div class="label">В моей CRM</div><div class="value" id="crm">—</div><div class="hint">Заявки по этапам</div></div>
<div class="metric"><div class="label">Получено</div><div class="value" id="received">—</div><div class="hint">Зафиксированные оплаты</div></div>
<div class="metric"><div class="label">Прибыль</div><div class="value" id="profit">—</div><div class="hint">Получено минус расходы</div></div>
</div>
<div class="section"><h3>Рабочие разделы</h3><span>обзор</span></div>
<div class="nav"><button class="active" data-filter="all">📥 Все заказы</button><button data-filter="crm">📌 Моя CRM</button><button data-filter="sites">🌐 Сайты</button><button data-filter="bots">🤖 Боты</button><button data-filter="auto">⚙️ Автоматизация</button></div>
<div class="section"><h3 id="listTitle">Последние заказы</h3><span id="listCount"></span></div><div class="list" id="orderList"><div class="notice">Ожидаем авторизацию Telegram…</div></div>
<div class="section"><h3>Воронка CRM</h3><span>текущие этапы</span></div><div class="panel" id="pipeline"><div class="notice">Загрузка…</div></div>
</main>
<script>
let tg=null,dataset=null,filter="all";
const money=n=>new Intl.NumberFormat("ru-RU",{maximumFractionDigits:0}).format(Number(n||0))+" ₽";
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
async function waitForTelegram(){for(let i=0;i<40;i++){tg=window.Telegram?.WebApp||null;if(tg){try{tg.ready();tg.expand()}catch{}if(typeof tg.initData==="string"&&tg.initData.length)return tg;}await new Promise(resolve=>setTimeout(resolve,150));}return tg}
async function load(){await waitForTelegram();const initData=tg?.initData||"";if(!initData){document.getElementById("connection").textContent="НЕТ ДАННЫХ TELEGRAM";const sdk=!!window.Telegram?.WebApp;const platform=tg?.platform||"не определена";const user=!!tg?.initDataUnsafe?.user;document.getElementById("orderList").innerHTML='<div class="notice error">Telegram открыл страницу, но не передал данные авторизации.<br><br>SDK: '+(sdk?"загружен":"не загружен")+'<br>Платформа: '+esc(platform)+'<br>Профиль передан: '+(user?"да":"нет")+'<br><br>Закрой кабинет и открой его кнопкой «Открыть кабинет» в меню бота ещё раз.</div>';return}
try{const r=await fetch("/api/dashboard",{headers:{"X-Telegram-Init-Data":initData}});const data=await r.json();if(!r.ok)throw new Error(data.error||"Ошибка загрузки");dataset=data;render();document.getElementById("connection").textContent="● ПОДКЛЮЧЕНО";document.getElementById("connection").style.borderColor="#315c50";document.getElementById("updated").textContent="Обновлено: "+new Date().toLocaleString("ru-RU");}
catch(e){document.getElementById("connection").textContent="ОШИБКА";document.getElementById("orderList").innerHTML='<div class="notice error">'+esc(e.message)+'</div>'}}
function render(){const d=dataset;document.getElementById("orders").textContent=d.summary.totalOrders;document.getElementById("crm").textContent=d.summary.crmCount;document.getElementById("received").textContent=money(d.summary.received);document.getElementById("profit").textContent=money(d.summary.profit);
const stages=d.stages;const labels={new:"Новые",sent:"Отклик отправлен",replied:"Ответили",discussion:"Обсуждение",agreed:"Договорились",in_progress:"В работе",completed:"Выполнено",paid:"Оплачено",closed:"Не состоялась"};
document.getElementById("pipeline").innerHTML='<div class="grid">'+Object.entries(labels).map(([k,v])=>'<div><div class="label">'+v+'</div><div style="font-size:20px;font-weight:700;margin-top:5px">'+(stages[k]||0)+'</div></div>').join("")+'</div>';
renderOrders()}
function renderOrders(){let rows=dataset.orders;if(filter==="crm")rows=rows.filter(x=>x.status);else if(filter!=="all")rows=rows.filter(x=>x.category===filter);
document.getElementById("listTitle").textContent=filter==="crm"?"Мои заявки":filter==="all"?"Последние заказы":"Категория: "+filter;
document.getElementById("listCount").textContent=rows.length+" записей";
document.getElementById("orderList").innerHTML=rows.length?rows.map(o=>'<article class="order"><div class="orderhead"><h4>'+esc(o.title)+'</h4><div class="score">'+o.score+'/100</div></div><p class="desc">'+esc(o.description||"Описание не указано").slice(0,260)+'</p><div class="meta"><span class="tag">'+esc(o.categoryLabel)+'</span>'+(o.status?'<span class="tag stage">'+esc(o.statusLabel)+'</span>':'')+'<span class="tag">'+esc(o.source)+'</span></div>'+(o.url?'<p style="margin:12px 0 0"><a style="color:#aaa2ff;text-decoration:none;font-size:12px" href="'+esc(o.url)+'" target="_blank" rel="noopener">Открыть источник ↗</a></p>':'')+'</article>').join(""):'<div class="empty">В этом разделе пока нет заявок.</div>'}
document.querySelectorAll("[data-filter]").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll("[data-filter]").forEach(x=>x.classList.remove("active"));b.classList.add("active");filter=b.dataset.filter;if(dataset)renderOrders()}));
load();document.addEventListener("visibilitychange",()=>{if(!document.hidden)load()});
</script></body></html>`;
