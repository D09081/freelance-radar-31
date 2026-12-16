export const DASHBOARD_HTML = String.raw`<!doctype html>
<html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#090d18"><title>Freelance Radar 31 — CRM</title>
<script src="https://telegram.org/js/telegram-web-app.js"></script>
<style>:root{color-scheme:dark;--bg:#0b0d12;--surface:#11151d;--surface2:#171d27;--line:#28313e;--text:#edf1f7;--muted:#8793a4;--accent:#9b8cff;--accentSoft:rgba(155,140,255,.13);--green:#62d6a5;--red:#ed8994;--radius:18px}
*{box-sizing:border-box}html,body{margin:0;min-height:100%;width:100%;max-width:100%;overflow-x:hidden}body{background:radial-gradient(900px 500px at 85% -15%,rgba(113,96,185,.12),transparent 62%),var(--bg);color:var(--text);font:14px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}button,input,textarea,select{font:inherit}button{cursor:pointer}a{color:var(--accent)}
.app-shell{min-height:100vh;display:grid;grid-template-columns:232px minmax(0,1fr);max-width:1500px;margin:auto}.sidebar{position:sticky;top:0;height:100vh;padding:25px 16px 18px;border-right:1px solid rgba(255,255,255,.055);display:flex;flex-direction:column;background:rgba(12,15,21,.78);backdrop-filter:blur(18px);z-index:5}.brand{display:flex;align-items:center;gap:12px;padding:2px 8px 30px}.logo{width:42px;height:42px;border-radius:14px;background:linear-gradient(145deg,#b2a5ff,#7465d9);display:grid;place-items:center;color:#fff;font-size:21px;font-weight:850;box-shadow:0 8px 24px rgba(130,110,255,.2)}.eyebrow{font-size:9px;letter-spacing:1.6px;color:#8f9aab;font-weight:750}.brand h1{font-size:14px;margin:3px 0 0}.nav-label{padding:0 12px 9px;color:#657184;font-size:9px;letter-spacing:1.4px;font-weight:800}.nav{display:grid;gap:4px;overflow-y:auto;scrollbar-width:thin;padding-right:2px}.nav .nav-label{padding:13px 10px 4px}.nav .nav-label:first-child{padding-top:0}.nav button{display:flex;align-items:center;gap:12px;width:100%;border:1px solid transparent;background:transparent;color:#9aa5b5;padding:11px 12px;border-radius:12px;text-align:left;font-size:12px}.nav button .nav-ico{width:18px;text-align:center;font-size:15px;color:#8290a4}.nav button:hover{background:rgba(255,255,255,.035);color:var(--text)}.nav button.active{background:var(--accentSoft);border-color:rgba(155,140,255,.18);color:#e5e0ff}.nav button.active .nav-ico{color:var(--accent)}.sidebar-bottom{margin-top:auto;padding:14px 10px 0;border-top:1px solid rgba(255,255,255,.06);color:#687588;font-size:10px;line-height:1.7}.main{min-width:0;padding:27px clamp(16px,3vw,42px) 48px}.topbar{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:26px}.page-nav{display:flex;gap:7px;margin-bottom:12px}.workspace-tabs{display:flex;gap:7px;flex-wrap:wrap;margin:0 0 18px;padding:5px;border:1px solid rgba(255,255,255,.06);background:rgba(255,255,255,.018);border-radius:14px}.quick-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.quick-action{display:flex;flex-direction:column;align-items:flex-start;gap:6px;min-width:0;padding:15px;border:1px solid var(--line);border-radius:15px;background:linear-gradient(145deg,rgba(155,140,255,.075),var(--surface));color:var(--text);text-align:left}.quick-action>span{display:grid;place-items:center;width:29px;height:29px;border-radius:9px;background:var(--accentSoft);color:var(--accent);font-size:17px}.quick-action b{font-size:11px}.quick-action small{font-size:9px;color:var(--muted)}.quick-action:hover{border-color:rgba(155,140,255,.3);transform:translateY(-1px)}.home-hero{min-height:110px}.home-hero h3{font-size:21px;margin:6px 0}.home-content{margin-top:5px}.home-footnote{margin-top:15px}.workspace-tab{border:1px solid transparent;background:transparent;color:#8f9bad;padding:9px 13px;border-radius:10px;font-size:11px;font-weight:650}.workspace-tab:hover{background:rgba(255,255,255,.045);color:#e8eaf2}.workspace-tab.active{background:rgba(155,140,255,.14);border-color:rgba(155,140,255,.22);color:#d8d0ff}.back-btn{border-color:rgba(155,140,255,.25);background:rgba(155,140,255,.08);color:#c9c0ff}.home-btn{color:#8e9aab}.nav button[data-page="home"],.nav button[data-page="crm"],.nav button[data-page="orders"],.nav button[data-page="products"],.nav button[data-page="settings"]{font-weight:650}.nav button[onclick="toggleMore()"]{margin-top:8px;border-color:rgba(155,140,255,.18);background:rgba(155,140,255,.055)}.topbar-left{min-width:0}.topbar h2{font-size:25px;line-height:1.2;letter-spacing:-.7px;margin:0 0 6px;font-weight:720}.sub{color:var(--muted);font-size:11px;margin:0}.top-actions{display:flex;align-items:center;gap:10px}.connection{font-size:9px;letter-spacing:.5px;padding:7px 10px;border:1px solid rgba(98,214,165,.18);border-radius:30px;color:var(--green);background:rgba(98,214,165,.055);white-space:nowrap}.btn{border:1px solid var(--line);background:var(--surface2);color:var(--text);padding:9px 13px;border-radius:11px;font-size:11px;white-space:nowrap}.btn:hover{border-color:#485365;background:#202936}.btn.primary{background:var(--accent);border-color:var(--accent);color:#11101a;font-weight:750}.btn.good{background:rgba(98,214,165,.12);border-color:rgba(98,214,165,.22);color:var(--green)}.btn.danger{color:var(--red)}.btn.subtle{background:transparent}.welcome{display:flex;justify-content:space-between;align-items:center;gap:15px;padding:20px 22px;margin-bottom:16px;border:1px solid rgba(155,140,255,.16);border-radius:var(--radius);background:linear-gradient(110deg,rgba(155,140,255,.12),rgba(22,28,39,.88) 58%,rgba(98,214,165,.045))}.welcome h3{margin:0 0 4px;font-size:17px}.welcome p{margin:0;color:var(--muted);font-size:11px}.welcome-mark{font-size:25px;color:rgba(190,180,255,.65);padding:0 10px}.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:11px}.metric,.panel,.card{min-width:0;background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:16px;box-shadow:0 8px 26px rgba(0,0,0,.12)}.metric{position:relative;overflow:hidden}.metric:after{content:"";position:absolute;right:-20px;top:-30px;width:90px;height:90px;border-radius:50%;background:var(--accentSoft)}.metric .label{font-size:10px;color:var(--muted);position:relative;z-index:1}.metric .value{font-size:clamp(18px,2.1vw,25px);font-weight:760;letter-spacing:-.8px;margin-top:8px;position:relative;z-index:1;overflow-wrap:anywhere}.metric .hint{font-size:9px;color:#6f7b8d;margin-top:4px;position:relative;z-index:1}.section{display:flex;justify-content:space-between;align-items:center;gap:10px;margin:23px 0 11px}.section h3{font-size:13px;font-weight:700;margin:0}.muted{color:var(--muted)}.small{font-size:10px}.two{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(280px,.85fr);gap:12px}.panel h3{font-size:13px;margin:0 0 13px}.panel-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px}.panel-head h3{margin:0}.chart-svg{display:block;width:100%;height:auto;overflow:visible}.chart-legend{display:flex;gap:15px;flex-wrap:wrap;color:var(--muted);font-size:10px;margin-top:9px}.legend-dot{display:inline-block;width:7px;height:7px;border-radius:50%;margin-right:6px;background:var(--accent)}.bars{display:grid;gap:12px}.barrow{display:grid;grid-template-columns:minmax(85px,1fr) minmax(50px,2fr) 34px;gap:9px;align-items:center;font-size:10px}.bar{height:6px;background:#252d39;border-radius:20px;overflow:hidden}.bar i{display:block;height:100%;background:linear-gradient(90deg,var(--accent),#7fbaae);border-radius:20px}.list{display:grid;gap:8px}.order{background:var(--surface);border:1px solid var(--line);border-radius:15px;padding:13px;min-width:0}.orderhead{display:flex;justify-content:space-between;align-items:flex-start;gap:10px}.order h4{font-size:12px;line-height:1.45;margin:0 0 7px}.score{font-size:10px;color:var(--green);white-space:nowrap}.desc{font-size:11px;color:#a1adbd;line-height:1.55;margin:0 0 10px}.meta{display:flex;flex-wrap:wrap;gap:5px;color:var(--muted);font-size:9px}.tag{background:#1d2531;padding:4px 7px;border-radius:7px}.stage{color:#c6bbff}.actions{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}.actions button{font-size:10px;padding:7px 9px}.field{display:grid;gap:5px;margin:11px 0}.field label{font-size:10px;color:var(--muted)}input,textarea,select{width:100%;min-width:0;background:#0d121a;color:var(--text);border:1px solid var(--line);border-radius:10px;padding:10px 11px;outline:none;font-size:12px}input:focus,textarea:focus,select:focus{border-color:rgba(155,140,255,.65);box-shadow:0 0 0 3px rgba(155,140,255,.08)}textarea{min-height:76px;resize:vertical}.formgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.empty,.notice{padding:22px;text-align:center;color:var(--muted);border:1px dashed var(--line);border-radius:14px;font-size:11px}.error{color:var(--red)}.hidden{display:none!important}.split{display:flex;justify-content:space-between;align-items:center;gap:10px}.tableline{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid rgba(255,255,255,.06);font-size:11px}.tableline:last-child{border:0}.source{padding:11px 0;border-bottom:1px solid rgba(255,255,255,.06)}.source:last-child{border:0}.sourceurl{overflow-wrap:anywhere;font-size:10px;color:var(--muted);margin-top:4px}.statusdot{display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--green);margin-right:6px}.orderdetail{display:grid;grid-template-columns:1fr 1fr;gap:12px}.pipeline-summary{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px}.pipeline-tip{font-size:10px;color:var(--muted);margin:0 0 12px}.pipeline-head{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:4px 3px 10px;border-bottom:1px solid var(--line);margin-bottom:9px}.pipeline-head b{font-size:12px}.pipeline-count{background:var(--accentSoft);color:#d4ceff;border-radius:9px;padding:5px 8px;font-size:11px}.pipeline-cards{display:grid;gap:8px}.pipeline-card{background:#151c27;border:1px solid #2b3544;border-radius:12px;padding:10px;min-width:0}.pipeline-card b{font-size:11px;line-height:1.4;overflow-wrap:anywhere}.pipeline-card .desc{font-size:10px;margin:7px 0}.pipeline-meta{display:flex;gap:6px;flex-wrap:wrap;font-size:10px;color:#aab8cf}.pipeline-card .actions{margin-top:8px;display:grid;grid-template-columns:1fr 1fr}.pipeline-card .actions button:last-child{grid-column:1/-1}.pipeline-empty{font-size:10px;color:#71809a;text-align:center;padding:15px 3px}.priority-row{display:flex;gap:6px;flex-wrap:wrap;margin:7px 0}.priority{font-size:10px;font-weight:700;padding:5px 8px;border-radius:8px;border:1px solid transparent}.priority.hot,.priority.late{background:rgba(237,137,148,.12);color:#f2a0a9;border-color:rgba(237,137,148,.25)}.priority.medium,.priority.today{background:rgba(217,173,112,.12);color:#e6bf86;border-color:rgba(217,173,112,.24)}.priority.low,.priority.ok{background:rgba(98,214,165,.10);color:var(--green);border-color:rgba(98,214,165,.2)}.pipeline-card.overdue{border-color:#9b4255;box-shadow:inset 3px 0 #ed8994}.pipeline-card.due-today{border-color:#8a6537;box-shadow:inset 3px 0 #d9ad70}.pipeline-card.priority-hot{border-top:2px solid #ed8994}.pipeline-card.priority-medium{border-top:2px solid #d9ad70}.pipeline{display:grid;grid-template-columns:repeat(9,minmax(205px,1fr));gap:9px;overflow-x:auto;padding:2px 2px 12px;scrollbar-width:thin}.pipeline-col{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:10px;min-width:0}.pipeline-col h4{font-size:10px;margin:0 0 9px;color:#aeb8c6}.toast{position:fixed;bottom:22px;left:50%;transform:translateX(-50%);background:#252d3a;border:1px solid #465365;padding:10px 15px;border-radius:12px;z-index:20;box-shadow:0 10px 30px #0008;max-width:90%;font-size:11px}.footer{margin-top:30px;text-align:center;color:#596577;font-size:9px}.mobilebar{display:none}.settings-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.setting-row{display:flex;justify-content:space-between;align-items:center;gap:14px;padding:12px 0;border-bottom:1px solid rgba(255,255,255,.06)}.setting-row:last-child{border:0}.setting-title{font-size:11px;font-weight:650}.setting-help{font-size:9px;color:var(--muted);margin-top:3px;line-height:1.45}.switch{appearance:none;width:36px;height:21px;padding:2px;border-radius:20px;background:#303a49;border:0;cursor:pointer;flex:none}.switch:after{content:"";display:block;width:17px;height:17px;background:#aab4c2;border-radius:50%;transition:.2s}.switch:checked{background:var(--accent)}.switch:checked:after{transform:translateX(15px);background:#fff}.segmented{display:flex;gap:5px;flex-wrap:wrap}.segmented button{padding:7px 10px;border-radius:9px;border:1px solid var(--line);background:var(--surface2);color:var(--muted);font-size:10px}.segmented button.active{border-color:var(--accent);background:var(--accentSoft);color:#e4ddff}.color-dot{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:5px}
.mobilebar{grid-template-columns:repeat(5,minmax(0,1fr))}.more-backdrop{position:fixed;inset:0;background:rgba(0,0,0,.58);backdrop-filter:blur(4px);z-index:25}.more-sheet{position:fixed;left:0;right:0;bottom:0;z-index:26;padding:13px 16px calc(22px + env(safe-area-inset-bottom));background:#141a24;border:1px solid #303b4b;border-radius:22px 22px 0 0;box-shadow:0 -18px 55px #0009}.more-handle{width:38px;height:4px;border-radius:9px;background:#465365;margin:0 auto 15px}.more-title{font-size:14px;font-weight:750;margin:0 0 13px}.more-groups{display:grid;gap:15px;max-height:min(68vh,620px);overflow:auto;padding-bottom:8px}.more-group-title{font-size:10px;letter-spacing:1px;text-transform:uppercase;color:#8793a4;font-weight:800;margin:0 0 7px}.more-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.more-grid button{display:grid;grid-template-columns:35px minmax(0,1fr);grid-template-rows:auto auto;column-gap:9px;align-items:center;text-align:left;background:#1a2230;border:1px solid #2c3747;border-radius:13px;padding:12px;color:var(--text)}.more-grid button>span{grid-row:1/3;display:grid;place-items:center;width:34px;height:34px;border-radius:10px;background:var(--accentSoft);color:var(--accent);font-size:17px}.more-grid button b{font-size:11px}.more-grid button small{font-size:9px;color:var(--muted);margin-top:2px}.more-grid button:active{border-color:var(--accent)}@media(min-width:761px){.more-backdrop,.more-sheet{display:none!important}}@media(max-width:1050px){.app-shell{grid-template-columns:205px minmax(0,1fr)}.main{padding:22px 20px 42px}.grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:760px){.app-shell{display:block}.sidebar{display:none}.main{padding:18px 13px 100px}.topbar{margin-bottom:18px;align-items:flex-start}.topbar h2{font-size:22px}.page-nav{margin-bottom:9px}.page-nav .btn{font-size:10px;padding:7px 10px}.workspace-tabs{gap:5px;margin-bottom:13px}.workspace-tab{padding:8px 10px;font-size:10px}.quick-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.quick-action{padding:12px}.home-hero h3{font-size:17px}.home-content{grid-template-columns:1fr}.top-actions{gap:6px}.connection{font-size:8px;padding:6px 8px}.btn{padding:8px 10px}.welcome{padding:16px;margin-bottom:12px}.welcome h3{font-size:15px}.grid{gap:8px}.metric,.panel,.card{padding:13px;border-radius:15px}.metric .value{font-size:20px}.two,.orderdetail,.settings-grid{grid-template-columns:1fr}.section{margin:18px 0 9px}.mobilebar{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));position:fixed;bottom:0;left:0;right:0;padding:8px 7px calc(8px + env(safe-area-inset-bottom));background:rgba(13,17,24,.94);border-top:1px solid var(--line);backdrop-filter:blur(18px);z-index:15}.mobilebar button{display:grid;justify-items:center;gap:3px;border:0;background:transparent;color:#788597;font-size:9px;padding:5px 2px}.mobilebar button span{font-size:16px;line-height:1.2}.mobilebar button.active{color:var(--accent)}.pipeline-summary{grid-template-columns:repeat(2,minmax(0,1fr))}.pipeline{grid-template-columns:repeat(9,minmax(215px,1fr));margin-right:-13px;padding-right:13px}.footer{padding-bottom:8px}}
@media(max-width:380px){.main{padding-left:10px;padding-right:10px}.metric .value{font-size:18px}.topbar h2{font-size:20px}.top-actions .btn{font-size:9px;padding:7px 8px}.barrow{grid-template-columns:minmax(75px,1fr) minmax(45px,1.5fr) 28px;gap:6px}}
body.compact .metric,body.compact .panel,body.compact .card{padding:11px}body.hide-hints .setting-help{display:none}body.compact .section{margin:15px 0 8px}body.reduce-motion *,body.reduce-motion *:before,body.reduce-motion *:after{transition:none!important;animation:none!important}.deal-summary{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(190px,1fr);gap:14px;padding:18px;border:1px solid rgba(155,140,255,.2);border-radius:18px;background:linear-gradient(135deg,rgba(155,140,255,.09),rgba(17,21,29,.92));margin-bottom:12px}.deal-summary-main,.deal-summary-money{display:flex;flex-direction:column;gap:7px;min-width:0}.deal-summary-main>b{font-size:17px;overflow-wrap:anywhere}.deal-summary-money{padding-left:16px;border-left:1px solid var(--line)}.deal-summary-money>b{font-size:24px;color:var(--green)}.deal-tags{display:flex;flex-wrap:wrap;gap:6px}.deal-shortcuts{display:flex;gap:7px;flex-wrap:wrap;margin:0 0 15px}.deal-topbar h3{margin:4px 0}.deal-shortcuts .btn{font-size:11px}.deal-summary .tag{font-size:10px}@media(max-width:600px){.deal-summary{grid-template-columns:1fr;padding:14px;gap:12px}.deal-summary-money{padding:12px 0 0;border-left:0;border-top:1px solid var(--line)}.deal-summary-money>b{font-size:21px}.deal-summary-main>b{font-size:15px}.deal-shortcuts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}.deal-shortcuts .btn{padding:9px 5px;text-align:center}}.client-topbar h3{margin:4px 0}.client-hero{display:flex;align-items:center;gap:15px;padding:20px;border:1px solid rgba(155,140,255,.2);border-radius:19px;background:linear-gradient(130deg,rgba(155,140,255,.1),rgba(17,21,29,.92));margin-bottom:13px}.client-avatar{width:55px;height:55px;flex:0 0 55px;border-radius:17px;display:grid;place-items:center;background:var(--accentSoft);color:var(--accent);font-size:25px}.client-identity{min-width:0;flex:1}.client-identity h2{margin:0 0 4px;font-size:20px;overflow-wrap:anywhere}.client-identity p{margin:0 0 9px;color:var(--muted);overflow-wrap:anywhere}.client-hero-actions{display:flex;gap:7px;flex-wrap:wrap}.client-sections{display:grid;grid-template-columns:minmax(0,1.65fr) minmax(250px,1fr);gap:12px;margin-top:12px;align-items:start}.client-main,.client-side{display:grid;gap:12px;min-width:0}.client-project{margin-bottom:8px}.client-project:last-child{margin-bottom:0}.client-kpis{margin-bottom:12px}@media(max-width:700px){.client-hero{align-items:flex-start;flex-wrap:wrap;padding:15px;gap:11px}.client-avatar{width:43px;height:43px;flex-basis:43px;border-radius:13px;font-size:20px}.client-identity h2{font-size:17px}.client-hero-actions{width:100%}.client-hero-actions .btn{flex:1}.client-sections{grid-template-columns:1fr}.client-kpis{grid-template-columns:repeat(2,minmax(0,1fr))}}.radar-order{padding:16px;border:1px solid var(--line);border-radius:16px;background:linear-gradient(145deg,rgba(255,255,255,.025),rgba(255,255,255,.008));transition:border-color .18s,transform .18s}.radar-order:hover{border-color:rgba(155,140,255,.32);transform:translateY(-1px)}.radar-order.radar-overdue{border-color:rgba(255,110,110,.38)}.radar-order-top{display:flex;justify-content:space-between;align-items:flex-start;gap:12px}.radar-order-title{min-width:0}.radar-order-title h4{margin:0 0 5px;font-size:14px;line-height:1.35;overflow-wrap:anywhere}.radar-order-sub{font-size:10px;color:var(--muted)}.radar-order-score,.pipeline-score{flex:0 0 auto;min-width:42px;height:42px;border-radius:13px;display:flex;align-items:center;justify-content:center;background:var(--accentSoft);color:var(--accent);font-weight:800}.radar-order-score span{font-size:9px;opacity:.7}.radar-order-tags{display:flex;gap:6px;flex-wrap:wrap;margin:12px 0 8px}.radar-order-desc{margin:8px 0;line-height:1.5}.radar-order-context{display:flex;gap:12px;flex-wrap:wrap;padding:9px 0;border-top:1px solid var(--line);font-size:11px;color:var(--muted)}.radar-order-footer{display:flex;justify-content:space-between;align-items:flex-end;gap:12px;margin-top:8px}.radar-order-footer>.muted{max-width:48%;line-height:1.45}.radar-order-footer .actions{margin:0;justify-content:flex-end}@media(max-width:600px){.radar-order{padding:13px}.radar-order-footer{display:block}.radar-order-footer>.muted{display:block;max-width:none;margin-bottom:9px}.radar-order-footer .actions{display:grid;grid-template-columns:1fr 1.4fr}.radar-order-footer .btn{padding:9px 7px;font-size:10px}}.app-shell{max-width:1600px;grid-template-columns:248px minmax(0,1fr);background:radial-gradient(ellipse at 70% -15%,rgba(112,96,235,.16),transparent 42%),transparent}.sidebar{padding:27px 17px 20px;background:linear-gradient(180deg,rgba(16,21,32,.96),rgba(10,14,22,.96));border-right:1px solid rgba(148,163,184,.12)}.logo{border-radius:13px;background:linear-gradient(145deg,#8b7cff,#5d50cb);box-shadow:0 10px 32px rgba(111,93,245,.3)}.brand{padding-bottom:26px}.nav{gap:5px}.nav-label{font-size:9px;letter-spacing:1.55px;color:#75839a;padding-top:16px}.nav button{min-height:43px;padding:10px 12px;border-radius:12px;font-size:12px;transition:background .18s,border-color .18s,color .18s}.nav button.active{background:linear-gradient(100deg,rgba(132,115,255,.19),rgba(132,115,255,.07));border-color:rgba(151,137,255,.28);box-shadow:inset 3px 0 #9587ff;color:#f0edff}.main{padding:30px clamp(18px,3.2vw,48px) 55px}.topbar{align-items:flex-start;margin-bottom:25px}.topbar h2{font-size:clamp(24px,2.4vw,31px);letter-spacing:-1px;margin-top:3px}.page-nav{align-items:center;margin-bottom:13px}.back-btn{display:inline-flex;align-items:center;gap:7px;border-color:rgba(151,137,255,.3);background:rgba(132,115,255,.12);color:#ddd7ff;font-weight:700}.back-btn:hover{background:rgba(132,115,255,.2);border-color:#9c90ff}.home-btn{border-color:rgba(148,163,184,.13);background:rgba(255,255,255,.025)}.metric,.panel,.card{border-color:rgba(148,163,184,.13);background:linear-gradient(145deg,rgba(23,30,43,.98),rgba(15,20,30,.98));box-shadow:0 12px 32px rgba(0,0,0,.16)}.metric{border-radius:17px}.panel,.card{border-radius:18px}.order{border-color:rgba(148,163,184,.15);background:rgba(19,25,36,.88)}.workspace-tabs{background:rgba(18,24,36,.78);border-color:rgba(148,163,184,.13);padding:5px;border-radius:13px}.workspace-tab{padding:9px 14px;border-radius:10px}.workspace-tab.active{background:rgba(132,115,255,.18);border-color:rgba(151,137,255,.3);color:#e8e3ff}.btn{min-height:36px;border-radius:10px}.btn.primary{background:linear-gradient(135deg,#a79aff,#8172ed);border-color:#9485ff;color:#0d1020;box-shadow:0 5px 16px rgba(129,114,237,.18)}input,textarea,select{background:#0b111c;border-color:rgba(148,163,184,.18);border-radius:11px}.more-sheet{background:linear-gradient(180deg,#1a2231,#101722);border-color:rgba(148,163,184,.2)}.mobilebar{background:rgba(10,15,24,.94);border-top-color:rgba(148,163,184,.18);padding-top:9px}.mobilebar button{font-weight:650;min-height:43px}.mobilebar button.active{color:#b6adff}@media(max-width:760px){.main{padding-top:14px}.topbar{gap:8px}.topbar h2{font-size:23px}.page-nav{gap:6px}.page-nav .btn{min-height:34px}.mobilebar{grid-template-columns:repeat(5,minmax(0,1fr));gap:2px}.mobilebar button{font-size:9px}.mobilebar button span{font-size:17px}}
/* RADAR UI 3.0 — redesigned visual system */
:root{--bg:#080c14;--surface:#101827;--surface2:#162235;--line:rgba(154,174,205,.14);--text:#f2f5fb;--muted:#91a0b7;--accent:#a99aff;--accentSoft:rgba(169,154,255,.14);--green:#65dfb0;--red:#ff879b;--radius:20px}
body{background:radial-gradient(850px 520px at 85% -12%,rgba(107,83,227,.22),transparent 60%),radial-gradient(650px 450px at -20% 65%,rgba(31,113,139,.10),transparent 65%),#080c14;color:var(--text)}
.app-shell{max-width:1680px;grid-template-columns:258px minmax(0,1fr)}
.sidebar{padding:27px 17px 20px;background:linear-gradient(180deg,rgba(13,20,33,.98),rgba(8,13,22,.98));border-right:1px solid rgba(164,179,211,.13);box-shadow:14px 0 50px rgba(0,0,0,.12)}
.brand{padding:4px 8px 31px}.logo{width:45px;height:45px;border-radius:15px;background:linear-gradient(145deg,#c1b6ff,#7865e8 70%,#5746bd);box-shadow:0 10px 28px rgba(119,96,238,.32)}
.brand h1{font-size:14px}.eyebrow{color:#a49acb}
.nav{gap:6px}.nav .nav-label{padding:17px 11px 6px;color:#71809a;letter-spacing:1.6px}
.nav button{min-height:45px;padding:11px 13px;border:1px solid transparent;border-radius:13px;color:#aab7ca;font-size:12px;transition:all .18s ease}
.nav button:hover{background:rgba(255,255,255,.055);border-color:rgba(169,154,255,.13);color:#fff;transform:translateX(2px)}
.nav button.active{background:linear-gradient(100deg,rgba(169,154,255,.22),rgba(111,95,201,.09));border-color:rgba(169,154,255,.28);box-shadow:inset 3px 0 #ad9fff,0 6px 20px rgba(0,0,0,.12);color:#f2efff}
.nav button.active .nav-ico{color:#b7aaff}.sidebar-bottom{border-color:rgba(164,179,211,.12);color:#74839a}
.main{padding:30px clamp(18px,3.2vw,52px) 60px}.topbar{align-items:flex-start;gap:20px;margin-bottom:27px}
.topbar-left{display:flex;flex-direction:column;align-items:flex-start}
.page-nav{display:flex;align-items:center;gap:9px;margin:0 0 17px;padding:5px;border:1px solid rgba(169,154,255,.16);background:rgba(17,25,40,.72);border-radius:15px;box-shadow:0 8px 28px rgba(0,0,0,.13)}
.page-nav .btn{min-height:40px;padding:9px 16px;border-radius:11px;font-size:12px;font-weight:750}
.page-nav .back-btn{display:inline-flex;align-items:center;gap:9px;background:linear-gradient(135deg,#a99aff,#8371e9);border:1px solid #b5a9ff;color:#100d20;box-shadow:0 5px 18px rgba(132,111,235,.24)}
.page-nav .home-btn{background:rgba(255,255,255,.045);border:1px solid rgba(164,179,211,.13);color:#d8e0ef}
.topbar h2{font-size:clamp(25px,2.4vw,34px);letter-spacing:-1.1px;font-weight:780;margin:0 0 7px}.sub{font-size:12px;color:#91a0b7}
.top-actions{padding-top:6px}.connection{padding:8px 12px;font-size:9px}
.btn{border-color:rgba(154,174,205,.16);background:linear-gradient(145deg,#19263a,#131e30);border-radius:12px;padding:10px 14px;transition:all .16s}
.btn:hover{border-color:rgba(169,154,255,.38);background:#202d43;transform:translateY(-1px)}
.btn.primary{background:linear-gradient(135deg,#b8adff,#8978f0);border-color:#b6aaff;color:#100e20;box-shadow:0 7px 20px rgba(137,120,240,.2)}
.welcome{padding:25px 27px;border:1px solid rgba(169,154,255,.22);border-radius:22px;background:radial-gradient(400px 180px at 85% 50%,rgba(109,91,209,.17),transparent 70%),linear-gradient(115deg,rgba(31,39,62,.98),rgba(17,26,42,.95));box-shadow:0 18px 45px rgba(0,0,0,.18)}
.welcome h3{font-size:20px;letter-spacing:-.4px}.welcome p{font-size:12px}
.metric,.panel,.card{background:linear-gradient(145deg,rgba(20,31,49,.98),rgba(13,22,36,.98));border:1px solid rgba(154,174,205,.15);border-radius:19px;box-shadow:0 14px 38px rgba(0,0,0,.17)}
.metric{padding:18px}.metric .label{font-size:11px;color:#9eacc1}.metric .value{font-size:clamp(21px,2.2vw,29px);letter-spacing:-1px}
.panel{padding:19px}.panel h3,.section h3{font-size:14px;letter-spacing:-.15px}
.order{background:linear-gradient(145deg,#172338,#111c2d);border:1px solid rgba(154,174,205,.15);border-radius:16px;padding:15px;transition:border-color .16s,transform .16s}
.order:hover{border-color:rgba(169,154,255,.32);transform:translateY(-1px)}
.pipeline-col{background:rgba(17,27,43,.86);border:1px solid rgba(154,174,205,.13);border-radius:16px;padding:12px}
.pipeline-card{background:linear-gradient(145deg,#1b2a41,#142033);border:1px solid rgba(154,174,205,.16);border-radius:13px;padding:12px}
.tag{background:rgba(150,169,200,.12);border:1px solid rgba(150,169,200,.08);color:#b8c5d8}
.workspace-tabs{padding:6px;gap:6px;background:rgba(14,22,36,.82);border:1px solid rgba(154,174,205,.14);border-radius:16px}
.workspace-tab{padding:10px 15px;border-radius:11px;font-size:11px}
.workspace-tab.active{background:linear-gradient(135deg,rgba(169,154,255,.22),rgba(120,103,214,.12));border-color:rgba(169,154,255,.27);color:#e9e4ff}
.quick-action{padding:16px;border-radius:17px;background:linear-gradient(145deg,rgba(34,43,69,.9),rgba(15,24,39,.98));border-color:rgba(154,174,205,.16)}
.quick-action>span{width:34px;height:34px;border-radius:11px}
input,textarea,select{background:#0b1422;border-color:rgba(154,174,205,.19);border-radius:12px;padding:11px 12px}
input:focus,textarea:focus,select:focus{border-color:rgba(169,154,255,.72);box-shadow:0 0 0 3px rgba(169,154,255,.12)}
.more-sheet{background:linear-gradient(160deg,#17243a,#0c1422);border:1px solid rgba(169,154,255,.2);box-shadow:0 -20px 70px rgba(0,0,0,.48)}
.more-grid button{background:rgba(255,255,255,.035);border:1px solid rgba(154,174,205,.13);border-radius:14px;padding:13px}
.more-grid button:hover{background:rgba(169,154,255,.1);border-color:rgba(169,154,255,.28)}
.mobilebar{display:none}
@media(max-width:760px){
 .app-shell{display:block}.main{padding:13px 13px calc(112px + env(safe-area-inset-bottom))}
 .topbar{display:block;margin-bottom:16px}.topbar-left{width:100%}.topbar h2{font-size:24px;margin-bottom:5px}
 .page-nav{display:flex!important;position:sticky;top:calc(env(safe-area-inset-top) + 4px);z-index:12;width:max-content;max-width:100%;margin:0 0 13px;padding:4px;background:rgba(13,21,35,.96);border:1px solid rgba(169,154,255,.24);box-shadow:0 8px 25px rgba(0,0,0,.32);backdrop-filter:blur(16px)}
 .page-nav .btn{min-height:39px;padding:8px 14px;font-size:12px}
 .top-actions{display:flex;justify-content:space-between;padding:0 1px 12px}
 .welcome{padding:18px;border-radius:18px}.welcome h3{font-size:17px}
 .grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
 .metric,.panel,.card{padding:14px;border-radius:16px}
 .topbar{position:sticky;top:0;z-index:18;padding:8px 0 10px;background:linear-gradient(180deg,rgba(9,14,23,.98) 78%,rgba(9,14,23,.88));backdrop-filter:blur(18px)}
 .page-nav{position:sticky;top:calc(env(safe-area-inset-top) + 2px);z-index:20;width:max-content;max-width:100%;margin:0 0 12px;padding:4px;background:rgba(18,27,43,.98);border:1px solid rgba(169,154,255,.3);border-radius:13px;box-shadow:0 8px 25px rgba(0,0,0,.32)}
 .page-nav .btn{min-height:40px;padding:8px 15px;font-size:12px}
 .mobilebar{display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px;position:fixed;left:9px;right:9px;bottom:calc(7px + env(safe-area-inset-bottom));width:auto;padding:7px;background:rgba(12,19,31,.99);border:1px solid rgba(169,154,255,.32);border-radius:19px;box-shadow:0 10px 36px rgba(0,0,0,.58),inset 0 1px rgba(255,255,255,.07);backdrop-filter:blur(24px);z-index:50}
 .mobilebar button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-width:0;min-height:54px;padding:5px 1px;border:1px solid transparent;border-radius:13px;background:transparent;color:#aab6ca;font-size:10px;font-weight:750;line-height:1.1}
 .mobilebar button span{display:block;font-size:21px;line-height:1}.mobilebar button b{font-size:10px;white-space:nowrap;font-weight:750}
 .mobilebar button.active{background:linear-gradient(145deg,rgba(169,154,255,.24),rgba(112,97,210,.13));border-color:rgba(169,154,255,.35);color:#f0edff;box-shadow:inset 0 1px rgba(255,255,255,.07)}
 .mobilebar button[data-more]{background:rgba(255,255,255,.045);border-color:rgba(164,179,211,.13);color:#e0e7f2}
 .more-sheet{bottom:calc(79px + env(safe-area-inset-bottom));max-height:76vh;z-index:60}.more-backdrop{z-index:55}
}
@media(min-width:761px){.mobilebar{display:none!important}}

/* RADAR UI 4.0 — consistent layout, accessible controls and lightweight mobile rendering */
:root{color-scheme:dark;--bg:#090e18;--surface:#121c2c;--surface2:#19263a;--line:rgba(164,181,211,.15);--text:#f2f5fc;--muted:#91a0b7;--accent:#a99aff;--accentSoft:rgba(169,154,255,.14);--green:#65dfb0;--red:#ff879b;--radius:18px}
html{scroll-behavior:smooth;scroll-padding-top:18px}
body{min-height:100vh;min-height:100dvh;background:radial-gradient(900px 540px at 85% -15%,rgba(112,91,224,.17),transparent 62%),#090e18;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
button,a,input,select,textarea{-webkit-tap-highlight-color:transparent}
button:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.app-shell{width:100%;max-width:1680px;min-height:100vh;min-height:100dvh;grid-template-columns:252px minmax(0,1fr)}
.sidebar{height:100vh;height:100dvh;position:sticky;top:0;padding:24px 15px 16px;backdrop-filter:blur(12px)}
.brand{padding:3px 8px 25px}
.nav{gap:5px;overscroll-behavior:contain}
.nav button{min-height:44px;font-size:12px}
.main{min-width:0;padding:28px clamp(18px,3vw,46px) 52px}
.topbar{gap:18px;margin-bottom:23px}
.topbar h2{font-size:clamp(24px,2.2vw,32px);letter-spacing:-.8px}
.view{min-width:0}
.section{scroll-margin-top:16px}
.metric,.panel,.card,.order,.pipeline-col,.pipeline-card,.quick-action{box-shadow:0 8px 24px rgba(0,0,0,.13)}
.metric,.panel,.card{border-color:var(--line)}
.btn{min-height:40px;display:inline-flex;align-items:center;justify-content:center;gap:7px}
.btn:active,.quick-action:active,.more-grid button:active{transform:scale(.985)}
input,select,textarea{min-height:42px}
textarea{min-height:92px}
.list{min-width:0}
.order,.pipeline-card,.card{overflow-wrap:anywhere}
.pipeline{overscroll-behavior-x:contain;scroll-snap-type:x proximity}
.pipeline-col{scroll-snap-align:start}
.mobilebar{display:none}
@media(min-width:761px){
 .sidebar{width:252px}
 .main{max-width:1420px}
 .more-backdrop,.more-sheet{display:none!important}
}
@media(max-width:1050px) and (min-width:761px){
 .app-shell{grid-template-columns:218px minmax(0,1fr)}
 .main{padding:22px 20px 42px}
 .sidebar{padding-left:12px;padding-right:12px}
 .grid{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media(max-width:760px){
 html,body{overscroll-behavior-x:none}
 .app-shell{display:block;min-height:100dvh}
 .sidebar{display:none}
 .main{padding:12px 13px calc(105px + env(safe-area-inset-bottom));}
 .topbar{position:relative;display:flex;flex-direction:column;align-items:stretch;gap:10px;margin:0 0 15px;padding:0;background:none;backdrop-filter:none}
 .topbar-left{width:100%;display:flex;flex-direction:column;align-items:flex-start}
 .page-nav{position:static!important;display:flex!important;flex-wrap:wrap;width:max-content;max-width:100%;gap:6px;margin:0 0 12px;padding:4px;border-radius:13px;background:rgba(19,28,44,.94);border:1px solid rgba(169,154,255,.22);box-shadow:none}
 .page-nav .btn{min-height:40px;padding:8px 13px;font-size:12px}
 .topbar h2{font-size:24px;line-height:1.2;margin:0 0 4px}
 .sub{font-size:11px}
 .top-actions{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:0 0 2px}
 .top-actions .btn{min-height:40px}
 .connection{font-size:9px}
 .welcome{padding:16px;margin-bottom:12px;border-radius:17px}
 .welcome h3{font-size:17px}
 .grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
 .metric,.panel,.card{padding:13px;border-radius:15px}
 .metric .value{font-size:clamp(18px,5vw,22px)}
 .two,.orderdetail,.settings-grid,.client-sections{grid-template-columns:minmax(0,1fr)}
 .quick-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
 .quick-action{min-height:104px;padding:12px}
 .workspace-tabs{overflow-x:auto;flex-wrap:nowrap;scrollbar-width:none;overscroll-behavior-x:contain}
 .workspace-tabs::-webkit-scrollbar{display:none}
 .workspace-tab{flex:0 0 auto;min-height:40px}
 .section{margin:18px 0 9px}
 .split{align-items:stretch}
 .split>input{flex:1}
 .pipeline{grid-template-columns:repeat(9,minmax(245px,82vw));margin-right:-13px;padding:2px 13px 14px 0;scroll-padding-left:0}
 .pipeline-col{scroll-snap-align:start}
 .pipeline-summary{grid-template-columns:repeat(2,minmax(0,1fr))}
 .deal-summary{grid-template-columns:minmax(0,1fr);padding:14px;gap:12px}
 .deal-summary-money{padding:12px 0 0;border-left:0;border-top:1px solid var(--line)}
 .client-hero{align-items:flex-start;flex-wrap:wrap;padding:14px}
 .client-hero-actions{width:100%}
 .client-hero-actions .btn{flex:1}
 .formgrid{grid-template-columns:minmax(0,1fr)}
 .actions{gap:7px}
 .actions .btn{min-height:42px}
 .mobilebar{display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;position:fixed;left:9px;right:9px;bottom:calc(7px + env(safe-area-inset-bottom));z-index:50;width:auto;padding:6px;background:rgba(12,19,31,.97);border:1px solid rgba(169,154,255,.28);border-radius:18px;box-shadow:0 8px 28px rgba(0,0,0,.42),inset 0 1px rgba(255,255,255,.06);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
 .mobilebar button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-width:0;min-height:52px;padding:5px 1px;border:1px solid transparent;border-radius:12px;background:transparent;color:#aab6ca;font-size:10px;font-weight:700;line-height:1.1}
 .mobilebar button span{font-size:20px;line-height:1}
 .mobilebar button b{font-size:9px;white-space:nowrap;font-weight:750}
 .mobilebar button.active{background:linear-gradient(145deg,rgba(169,154,255,.22),rgba(112,97,210,.12));border-color:rgba(169,154,255,.3);color:#f2efff}
 .mobilebar button[data-more]{background:rgba(255,255,255,.045);border-color:rgba(164,181,211,.13)}
 .more-backdrop{z-index:55}
 .more-sheet{bottom:calc(75px + env(safe-area-inset-bottom));max-height:min(76dvh,680px);overflow:auto;z-index:60;padding-bottom:calc(16px + env(safe-area-inset-bottom));overscroll-behavior:contain}
 .more-groups{max-height:none}
 .more-grid button{min-height:66px}
 .footer{padding-bottom:8px}
}
@media(max-width:390px){
 .main{padding-left:10px;padding-right:10px}
 .mobilebar{left:6px;right:6px;gap:2px;padding:5px}
 .mobilebar button{min-height:50px}
 .mobilebar button b{font-size:8px}
 .topbar h2{font-size:22px}
 .top-actions .btn{padding:8px 9px;font-size:10px}
 .grid{gap:7px}
 .metric,.panel,.card{padding:11px}
 .pipeline{grid-template-columns:repeat(9,minmax(235px,84vw))}
}
@media(prefers-reduced-motion:reduce){
 html{scroll-behavior:auto}
 *,*:before,*:after{scroll-behavior:auto!important;animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}
}

 .source-recommend-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.source-recommend{padding:14px}.source-recommend h3{margin:12px 0 4px;font-size:15px}.source-recommend p{margin:8px 0}.source-recommend .btn{margin-top:8px}.source-paused,.source-add{margin-top:12px}.source-paused summary,.source-add summary{cursor:pointer;font-weight:750;color:var(--text);padding:3px}.source-paused[open],.source-add[open]{padding:14px}.source-paused .source,.source-add .field{margin-top:12px}@media(max-width:760px){.source-recommend-grid{grid-template-columns:1fr}}/* Personal workspace refresh */
:root{--bg:#090d15;--surface:#101722;--surface2:#172131;--line:rgba(151,168,195,.13);--accent:#a99aff;--accentSoft:rgba(169,154,255,.13);--radius:19px}
body{background:radial-gradient(850px 460px at 82% -8%,rgba(130,105,255,.17),transparent 65%),radial-gradient(650px 380px at 0% 40%,rgba(62,126,150,.07),transparent 68%),#090d15}
.app-shell{grid-template-columns:250px minmax(0,1fr);max-width:1600px}
.sidebar{padding:27px 15px 20px;background:rgba(10,15,24,.92);border-right:1px solid rgba(169,154,255,.12)}
.brand{padding:2px 9px 28px}.logo{width:44px;height:44px;border-radius:15px;box-shadow:0 10px 30px rgba(130,110,255,.3)}
.brand h1{font-size:15px;letter-spacing:-.25px}.nav{gap:5px}.nav .nav-label{padding:17px 11px 6px;font-size:9px;letter-spacing:1.55px}
.nav button{min-height:43px;padding:10px 12px;border-radius:13px;font-size:12px;transition:background .16s,border-color .16s,color .16s}
.nav button .nav-ico{width:21px;font-size:16px}.nav button.active{background:linear-gradient(100deg,rgba(169,154,255,.2),rgba(169,154,255,.075));border-color:rgba(169,154,255,.24);box-shadow:inset 3px 0 #a99aff}
.nav button[data-page="sources"] .nav-ico{color:#74d7bd}
.sidebar-bottom{border-color:rgba(169,154,255,.12);font-size:10px}
.main{padding:29px clamp(17px,3.2vw,48px) 55px}
.topbar{padding:0 0 17px;border-bottom:1px solid rgba(151,168,195,.1);margin-bottom:22px}
.topbar h2{font-size:27px;letter-spacing:-.9px}.sub{font-size:11px}
.page-nav{margin-bottom:10px}.page-nav .btn{border-radius:10px}
.connection{border-color:rgba(98,214,165,.23);background:rgba(98,214,165,.07)}
.welcome{border-color:rgba(169,154,255,.2);background:linear-gradient(115deg,rgba(127,108,222,.19),rgba(18,25,38,.96) 58%,rgba(68,159,141,.08));box-shadow:0 16px 38px rgba(0,0,0,.14)}
.welcome h3{font-size:19px;letter-spacing:-.45px}.welcome p{font-size:11px;max-width:650px;line-height:1.65}
.metric,.panel,.card{background:linear-gradient(155deg,rgba(19,28,42,.98),rgba(14,20,30,.98));border-color:rgba(151,168,195,.14);box-shadow:0 12px 30px rgba(0,0,0,.13)}
.metric{padding:17px}.metric .value{font-size:clamp(20px,2.2vw,27px)}
.section{margin:25px 0 12px}.section h3{font-size:14px;letter-spacing:-.15px}
.btn{border-radius:11px;transition:transform .15s,border-color .15s,background .15s}.btn:active,.quick-action:active{transform:scale(.985)}
.btn.primary{background:linear-gradient(135deg,#b4a8ff,#8e7bf0);border-color:#a99aff;box-shadow:0 7px 20px rgba(138,119,235,.19)}
.order,.radar-order,.pipeline-col{background:linear-gradient(150deg,#141d2a,#101722);border-color:rgba(151,168,195,.15)}
.source-recommend-grid{grid-template-columns:repeat(3,minmax(0,1fr))}
.source-recommend{background:linear-gradient(150deg,#182235,#111823)}
.more-sheet{border:1px solid rgba(169,154,255,.2);background:rgba(13,19,29,.98);backdrop-filter:blur(22px)}
.more-title{font-size:16px;letter-spacing:-.3px}
.mobilebar button{border-radius:12px;min-height:48px}.mobilebar button.active{background:rgba(169,154,255,.13);color:#c8beff}
.mobilebar button[data-page="sources"] span{color:#74d7bd}
@media(max-width:1000px){.app-shell{grid-template-columns:218px minmax(0,1fr)}.sidebar{padding-left:12px;padding-right:12px}.main{padding-left:22px;padding-right:22px}.source-recommend-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:760px){.app-shell{display:block}.main{padding:15px 13px calc(105px + env(safe-area-inset-bottom))}.topbar{align-items:flex-start;padding-bottom:13px;margin-bottom:16px}.topbar h2{font-size:23px}.top-actions{flex-wrap:wrap;justify-content:flex-end}.connection{font-size:8px}.welcome{padding:16px;margin-bottom:12px}.welcome h3{font-size:17px}.grid{grid-template-columns:repeat(2,minmax(0,1fr))}.metric,.panel,.card{padding:13px}.source-recommend-grid{grid-template-columns:1fr}.mobilebar{grid-template-columns:repeat(5,minmax(0,1fr));padding:7px 6px calc(7px + env(safe-area-inset-bottom));background:rgba(9,14,23,.96);border-top:1px solid rgba(169,154,255,.16);box-shadow:0 -10px 30px rgba(0,0,0,.2)}.mobilebar button{font-size:9px;padding:5px 1px}.mobilebar button span{font-size:17px}.more-sheet{max-height:76vh;overflow:auto}}
@media(max-width:380px){.main{padding-left:10px;padding-right:10px}.topbar h2{font-size:21px}.mobilebar button{font-size:8px}}
/* AUTOPILOT REDESIGN */
:root{--radius:20px;--text:#f4f6fc;--muted:#a8b4c7;--surface:#121c2c;--surface2:#1a2940;--accent:#a99aff;--line:rgba(171,190,220,.17)}
body{font-size:14px;line-height:1.55;background:radial-gradient(900px 500px at 85% -10%,rgba(119,99,235,.2),transparent 65%),#080d17}
button,.btn,a.btn{min-height:42px;font-size:12px;font-weight:650}.nav button{min-height:48px;font-size:13px;border-radius:13px}.nav button .nav-ico{font-size:19px;width:24px}.topbar h2{font-size:clamp(25px,3vw,34px);font-weight:800}.muted{color:var(--muted)}
.metric,.panel,.card{border-radius:20px;border-color:var(--line);box-shadow:0 12px 34px rgba(0,0,0,.2)}.metric{padding:18px}.metric .label{font-size:12px}.metric .value{font-size:clamp(23px,2.4vw,31px)}.metric .hint{font-size:11px}
.autopilot-hero{padding:clamp(18px,3vw,30px);border:1px solid rgba(169,154,255,.25);border-radius:24px;background:radial-gradient(circle at 90% 15%,rgba(169,154,255,.2),transparent 34%),linear-gradient(125deg,#1b2540,#111a2a 62%,#122b2a);margin-bottom:16px;box-shadow:0 20px 55px rgba(0,0,0,.22)}
.autopilot-kicker{font-size:10px;font-weight:850;letter-spacing:1.7px;color:#c4baff}.autopilot-head{display:flex;align-items:center;justify-content:space-between;gap:15px;margin:12px 0}.autopilot-head h3{font-size:clamp(22px,3vw,32px);line-height:1.15;margin:0 0 8px;letter-spacing:-.7px}.autopilot-head p{max-width:720px;color:#c1cada;font-size:13px;line-height:1.65;margin:0}.autopilot-orbit{width:76px;height:76px;flex:0 0 76px;display:grid;place-items:center;border-radius:24px;background:rgba(169,154,255,.15);border:1px solid rgba(191,180,255,.23);font-size:37px}.autopilot-status{display:flex;gap:10px;justify-content:space-between;flex-wrap:wrap;padding-top:13px;border-top:1px solid rgba(255,255,255,.1);font-size:11px;color:#c6d0df}
.autopilot-metrics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:0 0 16px}.autopilot-source{display:grid;grid-template-columns:58px minmax(0,1fr);gap:14px;padding:20px;margin-bottom:16px}.autopilot-source-icon{width:54px;height:54px;border-radius:17px;background:rgba(101,214,181,.13);display:grid;place-items:center;font-size:27px}.autopilot-source-body{min-width:0}.autopilot-source-body h3{font-size:16px;margin:0}.autopilot-source-body p{font-size:12px;color:#b5c1d3;line-height:1.65;margin:9px 0}.autopilot-facts{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0}.autopilot-facts span{background:rgba(255,255,255,.045);border:1px solid var(--line);padding:7px 10px;border-radius:10px;font-size:10px;color:#d2dbea}.autopilot-warning{padding:11px 13px;border-radius:12px;background:rgba(217,173,112,.09);border:1px solid rgba(217,173,112,.2);color:#e8c99a;font-size:11px;line-height:1.55;margin:12px 0}.source{padding:15px 0}.sourceurl{font-size:11px;line-height:1.55}.actions{gap:8px}.actions .btn{min-height:40px}.mobilebar{padding:9px 8px calc(9px + env(safe-area-inset-bottom));background:rgba(8,13,23,.96);border-top:1px solid rgba(171,190,220,.2)}.mobilebar button{font-size:10px;min-height:49px;gap:4px}.mobilebar button span{font-size:20px}input,textarea,select{font-size:14px;min-height:44px}:focus-visible{outline:2px solid #b6aaff;outline-offset:3px}
@media(max-width:760px){.main{padding:14px 12px calc(105px + env(safe-area-inset-bottom))}.topbar{margin-bottom:16px}.page-nav .btn{min-height:38px}.autopilot-head{align-items:flex-start}.autopilot-orbit{width:55px;height:55px;flex-basis:55px;font-size:27px;border-radius:17px}.autopilot-head p{font-size:12px}.autopilot-metrics{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.autopilot-metrics .metric:last-child{grid-column:1/-1}.autopilot-source{grid-template-columns:1fr;padding:15px}.autopilot-source-icon{width:45px;height:45px;font-size:23px}.autopilot-source-body h3{font-size:14px}.autopilot-source-body .split{align-items:flex-start;flex-wrap:wrap}.autopilot-status{font-size:10px}.mobilebar button b{font-size:9px}}
@media(max-width:380px){.autopilot-hero{padding:15px}.autopilot-orbit{display:none}.autopilot-metrics .metric{padding:12px}.mobilebar button span{font-size:18px}.mobilebar button b{font-size:8px}}/* SOURCE MANAGER + PETROL GLASS VISUAL SYSTEM */
:root{--bg:#081319;--surface:#10212a;--surface2:#17313a;--line:rgba(143,205,202,.16);--text:#effaf8;--muted:#9bb8b6;--accent:#65d6c3;--accentSoft:rgba(101,214,195,.14);--green:#70e0b5;--red:#ff9292}
body{background:radial-gradient(850px 520px at 88% -12%,rgba(45,180,167,.18),transparent 62%),radial-gradient(650px 440px at -15% 28%,rgba(56,112,150,.13),transparent 65%),linear-gradient(145deg,#071218,#0b1920 55%,#0a171d);color:var(--text)}
.sidebar{background:rgba(7,19,24,.86);border-right-color:rgba(117,205,192,.13)}
.nav button.active{background:linear-gradient(105deg,rgba(101,214,195,.18),rgba(101,214,195,.055));border-color:rgba(101,214,195,.22);box-shadow:inset 3px 0 #65d6c3}
.logo{background:linear-gradient(145deg,#8ce8d6,#2a8e8d);box-shadow:0 10px 28px rgba(48,180,160,.23)}
.metric,.panel,.card{background:linear-gradient(150deg,rgba(19,43,51,.96),rgba(12,29,36,.98));border-color:rgba(143,205,202,.14);box-shadow:0 14px 36px rgba(0,0,0,.2),inset 0 1px rgba(255,255,255,.025)}
.btn.primary{background:linear-gradient(135deg,#83e7d4,#36b6a8);border-color:#72d9c8;color:#052b2b;box-shadow:0 8px 22px rgba(49,184,165,.2)}
.btn{transition:transform .18s ease,box-shadow .18s ease,border-color .18s ease,background .18s ease}.btn:hover,.quick-action:hover{transform:translateY(-2px);box-shadow:0 10px 24px rgba(0,0,0,.18)}
.order,.radar-order,.pipeline-col{background:linear-gradient(145deg,#142c35,#0d2028);border-color:rgba(143,205,202,.15)}
.mobilebar{background:rgba(6,17,22,.96);border-top-color:rgba(101,214,195,.2)}.mobilebar button.active{background:rgba(101,214,195,.13);color:#a7f1e4}
.sources-hero{position:relative;overflow:hidden;padding:clamp(20px,3vw,30px);border:1px solid rgba(112,222,205,.22);border-radius:24px;background:radial-gradient(circle at 88% 18%,rgba(93,220,196,.2),transparent 30%),linear-gradient(130deg,#173b42 0%,#102b35 52%,#10232e 100%);box-shadow:0 22px 55px rgba(0,0,0,.23),inset 0 1px rgba(255,255,255,.08);margin-bottom:15px}
.sources-eyebrow{font-size:10px;font-weight:850;letter-spacing:1.6px;color:#8ce8d6}.sources-hero-row{display:flex;align-items:center;justify-content:space-between;gap:16px;margin:12px 0 16px}.sources-hero h3{font-size:clamp(23px,3vw,31px);letter-spacing:-.8px;line-height:1.14;margin:0 0 8px}.sources-hero p{max-width:680px;color:#c2d9d7;font-size:12px;line-height:1.65;margin:0}.sources-orb{width:72px;height:72px;flex:0 0 72px;border-radius:23px;display:grid;place-items:center;font-size:34px;background:linear-gradient(145deg,rgba(125,238,218,.24),rgba(32,111,113,.16));border:1px solid rgba(161,247,230,.25);box-shadow:inset 0 1px rgba(255,255,255,.18),0 12px 28px rgba(0,0,0,.16)}
.sources-main-status{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;border-top:1px solid rgba(220,255,250,.12);padding-top:13px;font-size:10px;color:#b8d2cf}
.source-status-pill{display:inline-flex;align-items:center;border-radius:999px;padding:6px 10px;font-size:10px;font-weight:750;border:1px solid rgba(255,255,255,.12);white-space:nowrap}.source-status-pill.good{background:rgba(91,220,165,.1);color:#8ce8bb}.source-status-pill.bad{background:rgba(255,120,120,.1);color:#ffaaaa}.source-status-pill.warn{background:rgba(235,185,103,.1);color:#f1ce91}.source-status-pill.neutral{background:rgba(180,200,205,.08);color:#c0d0d0}
.sources-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-bottom:16px}
.source-primary-card,.source-add-card,.source-quality-card{border:1px solid rgba(143,205,202,.15);border-radius:19px;background:linear-gradient(150deg,rgba(19,43,51,.97),rgba(11,28,35,.98));box-shadow:0 12px 30px rgba(0,0,0,.17),inset 0 1px rgba(255,255,255,.025);padding:18px;margin-bottom:14px}
.source-primary-top{display:flex;gap:13px;align-items:flex-start}.source-primary-icon,.source-add-icon{width:47px;height:47px;flex:0 0 47px;display:grid;place-items:center;border-radius:15px;background:linear-gradient(145deg,rgba(101,214,195,.2),rgba(50,127,137,.12));border:1px solid rgba(122,224,210,.17);font-size:23px}.source-primary-copy{min-width:0;flex:1}.source-primary-copy h3{font-size:15px;margin:2px 0}.source-primary-copy p,.source-add-head p{font-size:11px;line-height:1.6;color:#aec9c6;margin:7px 0}
.source-primary-meta{display:flex;flex-wrap:wrap;gap:7px;margin:14px 0}.source-primary-meta span{padding:7px 9px;border-radius:10px;background:rgba(255,255,255,.035);border:1px solid rgba(143,205,202,.12);font-size:10px;color:#c5dedb}.source-primary-foot{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;font-size:10px;color:#9ebbb8}.source-primary-foot a{color:#8ce8d6;text-decoration:none}.source-disclaimer{font-size:10px;color:#a6bfbc;line-height:1.55;margin:13px 0 0;padding-top:11px;border-top:1px solid rgba(143,205,202,.1)}
.sources-section-head{display:flex;justify-content:space-between;align-items:flex-end;gap:10px;margin:25px 0 11px}.sources-section-head h3{margin:0;font-size:15px}.sources-section-head p{margin:4px 0 0;color:#9dbab7;font-size:10px}.source-count{font-size:10px;color:#8ce8d6;white-space:nowrap}
.source-add-head{display:flex;gap:12px;align-items:center;margin-bottom:13px}.source-add-head b{font-size:13px}.source-add-head p{margin:3px 0 0}.source-add-form{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:9px}.source-add-form input{width:100%;min-width:0;border:1px solid rgba(143,205,202,.2);background:rgba(3,14,19,.45);border-radius:12px;padding:0 13px;color:#effaf8;min-height:44px}.source-add-card>small{display:block;color:#89a9a6;font-size:9px;margin-top:9px}
.source-manager-list{display:grid;gap:9px}.source-manager-card{display:flex;align-items:center;gap:12px;padding:14px;border:1px solid rgba(143,205,202,.13);border-radius:16px;background:linear-gradient(135deg,rgba(21,46,54,.9),rgba(12,29,36,.95));box-shadow:0 9px 22px rgba(0,0,0,.12)}.source-manager-icon{width:40px;height:40px;flex:0 0 40px;border-radius:13px;display:grid;place-items:center;background:rgba(101,214,195,.11);font-size:19px}.source-manager-info{min-width:0;flex:1;display:grid;gap:3px}.source-manager-info b{font-size:11px}.source-manager-info span{font-size:10px;color:#b3cfcb;overflow-wrap:anywhere}.source-manager-info small{font-size:9px;color:#82a29e}.source-manager-actions{display:flex;gap:6px;flex-wrap:wrap}.source-manager-actions .btn{min-height:34px;padding:7px 9px;font-size:10px}
.source-empty{padding:24px 14px;text-align:center;border:1px dashed rgba(143,205,202,.2);border-radius:16px;background:rgba(255,255,255,.015)}.source-empty>span{font-size:25px}.source-empty b{display:block;font-size:12px;margin:7px}.source-empty p{max-width:460px;margin:0 auto;color:#9dbab7;font-size:10px;line-height:1.6}.source-empty.compact{padding:10px}
.source-paused-list{border:1px solid rgba(143,205,202,.13);border-radius:15px;padding:13px;background:rgba(255,255,255,.02)}.source-paused-list summary{cursor:pointer;color:#c1d9d5;font-size:11px;font-weight:700;margin-bottom:10px}.source-paused-list .source-manager-card{margin-top:8px}
.source-manager-bottom{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;padding:13px 2px;color:#9dbab7;font-size:10px}.source-quality-card h3{font-size:13px;margin:0 0 14px}
@media(max-width:760px){.sources-stats{grid-template-columns:repeat(2,minmax(0,1fr))}.sources-stats .metric:last-child{grid-column:1/-1}.sources-hero-row{align-items:flex-start}.sources-orb{width:54px;height:54px;flex-basis:54px;border-radius:17px;font-size:25px}.source-add-form{grid-template-columns:1fr}.source-add-form .btn{width:100%}.source-primary-top{gap:10px}.source-primary-card,.source-add-card,.source-quality-card{padding:14px}.source-manager-card{align-items:flex-start;flex-wrap:wrap}.source-manager-info{width:calc(100% - 55px);flex:auto}.source-manager-actions{width:100%;padding-left:52px}.source-manager-actions .btn{flex:1}.sources-main-status{font-size:9px}}
@media(max-width:380px){.sources-hero{padding:16px}.sources-orb{display:none}.sources-stats .metric{padding:11px}.source-manager-actions{padding-left:0}}
@media(prefers-reduced-motion:no-preference){.sources-hero,.source-primary-card,.source-add-card,.source-manager-card{animation:sourceFloatIn .45s ease both}.source-manager-card:hover,.source-primary-card:hover,.source-add-card:hover{transform:translateY(-2px);transition:transform .2s ease,box-shadow .2s ease;box-shadow:0 17px 35px rgba(0,0,0,.22)}}
@keyframes sourceFloatIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}

/* Unified navigation and source manager */
.page-nav{gap:8px}.page-nav .btn{min-height:38px;padding:8px 13px;border-radius:13px;background:rgba(255,255,255,.035);border:1px solid var(--line);color:var(--muted)}
.page-nav .btn:hover{background:var(--accentSoft);border-color:rgba(169,154,255,.3);color:var(--text)}
.mobilebar button{border:1px solid transparent;min-height:48px;border-radius:12px}
.mobilebar button.active{border-color:rgba(169,154,255,.18);background:var(--accentSoft);color:#d8d0ff}
.more-grid button{min-height:62px;border-radius:13px}
.source-manager-section{margin:18px 0}.source-manager-section .sources-section-head{margin-bottom:10px}.source-manager-section .source-manager-list{display:grid;gap:8px}
.source-manager-card{display:flex;align-items:center;gap:12px;padding:13px;border:1px solid var(--line);border-radius:15px;background:linear-gradient(145deg,rgba(20,30,45,.96),rgba(14,21,32,.96))}
.source-manager-info{display:grid;gap:3px;min-width:0;flex:1}.source-manager-info b{font-size:12px}.source-manager-info span{font-size:10px;color:var(--muted);overflow-wrap:anywhere}.source-manager-info small{font-size:9px;color:var(--muted)}
.source-manager-actions{display:flex;gap:6px;flex-wrap:wrap}.source-manager-actions .btn{min-height:34px;padding:6px 9px;font-size:10px}
.source-manager-icon{width:36px;height:36px;flex:0 0 36px;display:grid;place-items:center;border-radius:11px;background:var(--accentSoft);color:var(--accent);font-size:16px}
.source-add-form{display:grid;grid-template-columns:170px minmax(0,1fr) auto;gap:8px;align-items:center}.source-add-form input,.source-add-form select{min-height:42px}
.source-add-card>small{display:block;color:var(--muted);font-size:10px;margin-top:9px}.source-paused-list{margin-top:10px;padding:11px 13px;border:1px solid var(--line);border-radius:13px;color:var(--muted);font-size:11px}.source-paused-list summary{cursor:pointer}
.source-empty{padding:18px;border:1px dashed var(--line);border-radius:14px;color:var(--muted);font-size:11px}.source-empty.compact{padding:10px 13px}.source-empty p{margin:0}
@media(max-width:600px){.source-manager-card{align-items:flex-start;flex-wrap:wrap}.source-manager-info{width:calc(100% - 50px)}.source-manager-actions{width:100%;padding-left:48px}.source-add-form{grid-template-columns:1fr}.page-nav .btn{min-height:36px}.source-manager-actions .btn{flex:1}}

/* Unified premium visual system */
:root{--bg:#080d16;--surface:#101a28;--surface2:#142235;--line:rgba(160,184,211,.13);--text:#edf5ff;--muted:#91a2b8;--accent:#70dfd0;--accentSoft:rgba(112,223,208,.11);--green:#73ddb0;--red:#f18b9a;--radius:18px}
body{background:radial-gradient(1000px 600px at 8% -18%,rgba(54,130,148,.18),transparent 58%),radial-gradient(900px 540px at 100% 0%,rgba(88,94,164,.13),transparent 60%),#080d16}
.sidebar{background:rgba(9,16,26,.88);border-right-color:rgba(157,188,216,.1);box-shadow:12px 0 42px rgba(0,0,0,.12)}
.logo{background:linear-gradient(145deg,#8af0dc,#438fa6);box-shadow:0 9px 28px rgba(68,190,174,.22);color:#08202a}
.nav button{border-radius:13px;padding:11px 13px}.nav button.active{background:linear-gradient(100deg,rgba(112,223,208,.15),rgba(112,223,208,.045));border-color:rgba(112,223,208,.2);color:#e8fffb}
.nav button.active .nav-ico{color:var(--accent)}
.topbar{padding:0 0 17px;border-bottom:1px solid var(--line)}
.topbar h2{letter-spacing:-.035em;font-weight:760}
.panel,.metric,.section,.source-primary-card,.source-add-card,.source-quality-card,.sources-hero,.source-manager-card,.deal-summary,.order,.client-card,.task-card,.settings-card{border:1px solid var(--line);border-radius:18px;background:linear-gradient(145deg,rgba(20,34,51,.94),rgba(13,23,36,.97));box-shadow:0 12px 32px rgba(0,0,0,.16),inset 0 1px 0 rgba(255,255,255,.025)}
.metric{padding:17px 18px}.metric .value{letter-spacing:-.04em}
.btn{border:1px solid var(--line);border-radius:12px;background:rgba(255,255,255,.035);color:var(--text);transition:transform .16s ease,border-color .16s ease,background .16s ease,box-shadow .16s ease}
.btn:hover{transform:translateY(-1px);border-color:rgba(112,223,208,.35);background:rgba(112,223,208,.08);box-shadow:0 7px 18px rgba(0,0,0,.14)}
.btn.primary{background:linear-gradient(135deg,#83ead8,#4aaea9);border-color:transparent;color:#06252b;font-weight:800}
.btn.danger{color:#f3a0aa}
input,textarea,select{border:1px solid var(--line)!important;border-radius:12px!important;background:rgba(4,11,20,.55)!important;color:var(--text)!important}
input:focus,textarea:focus,select:focus{outline:none;border-color:rgba(112,223,208,.55)!important;box-shadow:0 0 0 3px rgba(112,223,208,.09)}
.tag,.pill,.badge{border-radius:999px}
.quick-action{background:linear-gradient(145deg,rgba(112,223,208,.09),rgba(15,26,40,.96));border-color:var(--line);border-radius:17px}
.quick-action>span{background:rgba(112,223,208,.13);color:var(--accent)}
.workspace-tabs{background:rgba(13,23,36,.72);border-color:var(--line);border-radius:15px}
.workspace-tab{border-radius:11px}.workspace-tab.active{background:var(--accentSoft);color:var(--accent)}
.mobilebar{background:rgba(8,15,25,.94);border-top:1px solid var(--line);backdrop-filter:blur(20px)}
.mobilebar button{color:var(--muted);border-radius:13px}.mobilebar button.active{background:var(--accentSoft);color:var(--accent);border-color:rgba(112,223,208,.2)}
.more-sheet{background:rgba(12,22,35,.98);border:1px solid var(--line);box-shadow:0 -18px 60px rgba(0,0,0,.38)}
.sources-hero{background:radial-gradient(500px 220px at 90% 0%,rgba(112,223,208,.14),transparent 70%),linear-gradient(135deg,#13283a,#101a2a);padding:24px}
.sources-hero h3{font-size:clamp(20px,3vw,27px);letter-spacing:-.04em}
.source-primary-card,.source-add-card,.source-quality-card{padding:18px}
.source-manager-card{background:linear-gradient(145deg,rgba(22,39,57,.95),rgba(13,23,36,.98));transition:border-color .18s,transform .18s}
.source-manager-card:hover{border-color:rgba(112,223,208,.27);transform:translateY(-1px)}
.source-manager-icon{background:rgba(112,223,208,.12);color:var(--accent)}
.source-count,.source-status-pill{border-radius:999px}
.source-add-head{display:flex;align-items:center;gap:12px;margin-bottom:14px}
.source-add-icon{width:38px;height:38px;display:grid;place-items:center;border-radius:12px;background:var(--accentSoft);color:var(--accent);font-size:20px}
.section h3,.source-quality-card h3,.source-manager-section h3{letter-spacing:-.025em}
@media(prefers-reduced-motion:no-preference){.panel,.metric,.quick-action,.source-manager-card{animation:fr31-rise .32s ease both}@keyframes fr31-rise{from{opacity:.82;transform:translateY(5px)}to{opacity:1;transform:translateY(0)}}}
@media(max-width:600px){.main{padding-top:18px}.sources-hero{padding:18px}.source-primary-card,.source-add-card,.source-quality-card{padding:14px}.source-manager-actions .btn{min-width:0}}

/* FREELANCE RADAR — SIGNATURE UI REFRESH */
:root{
 --bg:#070b12;--surface:#0e1724;--surface2:#142235;--line:rgba(160,184,211,.14);
 --text:#f2f7fc;--muted:#91a2b8;--accent:#65e0ca;--accentSoft:rgba(101,224,202,.12);
 --green:#77e2b4;--red:#ff8f9c;--radius:20px;
 --shadow:0 18px 48px rgba(0,0,0,.24);
}
html{scroll-behavior:smooth}
body{
 background:
  radial-gradient(900px 560px at 12% -15%,rgba(55,150,155,.18),transparent 64%),
  radial-gradient(760px 520px at 100% 12%,rgba(91,104,181,.14),transparent 62%),
  linear-gradient(145deg,#070b12 0%,#0a111c 48%,#080e17 100%);
 color:var(--text);letter-spacing:.005em;
}
.app-shell{max-width:1680px;grid-template-columns:252px minmax(0,1fr)}
.sidebar{
 padding:27px 17px 19px;background:rgba(8,14,23,.82);
 border-right:1px solid rgba(164,195,220,.1);
 box-shadow:18px 0 55px rgba(0,0,0,.13);backdrop-filter:blur(24px);
}
.brand{padding:3px 9px 34px;gap:13px}
.logo{
 width:45px;height:45px;border-radius:15px;
 background:linear-gradient(145deg,#a4f5e4 0%,#55cbbd 48%,#377f9b 100%);
 color:#06212a;font-size:23px;font-weight:900;
 box-shadow:0 10px 30px rgba(77,211,190,.25),inset 0 1px rgba(255,255,255,.55);
}
.brand .eyebrow{font-size:9px;letter-spacing:1.75px;color:#8da9b7}
.brand h1{font-size:14px;letter-spacing:-.25px;color:#f1f8fb}
.nav{gap:5px}
.nav .nav-label{padding:17px 12px 7px;color:#63788d;font-size:9px;letter-spacing:1.65px}
.nav button{
 min-height:44px;padding:10px 13px;border-radius:13px;color:#9eafc2;
 font-size:12px;font-weight:570;transition:background .18s,border-color .18s,color .18s,transform .18s;
}
.nav button .nav-ico{width:20px;font-size:15px;filter:saturate(.72)}
.nav button:hover{background:rgba(255,255,255,.045);color:#eff9fc;transform:translateX(2px)}
.nav button.active{
 color:#eafffb;background:linear-gradient(105deg,rgba(101,224,202,.17),rgba(101,224,202,.045));
 border-color:rgba(101,224,202,.2);box-shadow:inset 3px 0 #65e0ca,0 6px 18px rgba(0,0,0,.1);
}
.nav button.active .nav-ico{color:var(--accent)}
.nav button[onclick="toggleMore()"]{margin-top:5px;border-color:rgba(160,184,211,.1);background:rgba(255,255,255,.025)}
.sidebar-bottom{border-top-color:rgba(160,184,211,.1);color:#6e8297;padding:15px 10px 0;font-size:10px}
.main{padding:29px clamp(18px,3.2vw,52px) 52px;min-width:0}
.topbar{
 position:relative;align-items:flex-end;margin-bottom:25px;padding:0 0 20px;
 border-bottom:1px solid rgba(160,184,211,.12);
}
.topbar:after{content:"";position:absolute;bottom:-1px;left:0;width:74px;height:1px;background:linear-gradient(90deg,var(--accent),transparent)}
.page-nav{gap:7px;margin-bottom:13px}
.page-nav .btn{min-height:32px;padding:6px 10px;border-radius:9px;font-size:10px}
.topbar h2{font-size:clamp(25px,2.4vw,32px);font-weight:780;letter-spacing:-1.15px;margin:0 0 7px}
.sub{font-size:11px;color:#8da1b7}
.top-actions{gap:9px}
.connection{padding:7px 11px;border-color:rgba(119,226,180,.2);background:rgba(119,226,180,.07);font-size:9px;letter-spacing:.7px}
.btn{
 min-height:37px;padding:9px 13px;border-radius:11px;border-color:rgba(160,184,211,.16);
 background:rgba(255,255,255,.035);color:#dce8f4;font-size:11px;font-weight:620;
 transition:transform .17s,border-color .17s,background .17s,box-shadow .17s;
}
.btn:hover{transform:translateY(-1px);border-color:rgba(101,224,202,.42);background:rgba(101,224,202,.075);box-shadow:0 8px 20px rgba(0,0,0,.16)}
.btn.primary{background:linear-gradient(135deg,#9af0dc,#56cbbd 65%,#43a9b0);border:0;color:#06252b;font-weight:850;box-shadow:0 8px 24px rgba(64,194,176,.2),inset 0 1px rgba(255,255,255,.5)}
.btn.primary:hover{box-shadow:0 11px 28px rgba(64,194,176,.28);filter:brightness(1.04)}
.btn.good{background:rgba(119,226,180,.1);border-color:rgba(119,226,180,.24);color:#91edc2}
.btn.danger{color:#ff9eaa}
.welcome,.sources-hero,.deal-summary,.client-hero,.autopilot-hero{
 border:1px solid rgba(117,222,206,.18);border-radius:23px;
 background:
  radial-gradient(450px 190px at 92% 5%,rgba(101,224,202,.15),transparent 70%),
  linear-gradient(120deg,rgba(20,54,64,.92),rgba(15,31,46,.97) 60%,rgba(17,26,43,.98));
 box-shadow:0 20px 55px rgba(0,0,0,.2),inset 0 1px rgba(255,255,255,.06);
}
.welcome{padding:23px 25px;margin-bottom:17px}
.welcome h3{font-size:19px;letter-spacing:-.5px}
.welcome p{font-size:11px;line-height:1.65;color:#b5cbcF}
.welcome-mark{color:rgba(137,239,220,.8);font-size:31px}
.grid{gap:12px}
.metric,.panel,.card,.order,.pipeline-col,.source-primary-card,.source-add-card,.source-quality-card,.source-manager-card{
 border:1px solid rgba(160,184,211,.13);border-radius:18px;
 background:linear-gradient(145deg,rgba(19,33,50,.96),rgba(12,22,35,.98));
 box-shadow:0 13px 35px rgba(0,0,0,.17),inset 0 1px rgba(255,255,255,.025);
}
.metric{padding:18px 19px;overflow:hidden}
.metric:after{width:105px;height:105px;right:-30px;top:-40px;background:radial-gradient(circle,rgba(101,224,202,.13),transparent 70%)}
.metric .label{font-size:10px;letter-spacing:.035em;color:#9aadc1}
.metric .value{font-size:clamp(21px,2.3vw,28px);font-weight:790;letter-spacing:-1px;margin-top:9px}
.metric .hint{font-size:9px;color:#71869b}
.section{margin:25px 0 12px}
.section h3,.panel h3{font-size:13px;font-weight:750;letter-spacing:-.25px}
.panel{padding:18px}
.panel h3{margin-bottom:14px}
.two{gap:14px}
.quick-grid{gap:11px}
.quick-action{
 min-height:112px;padding:16px;border:1px solid rgba(160,184,211,.14);border-radius:17px;
 background:linear-gradient(145deg,rgba(23,43,61,.96),rgba(12,24,38,.98));
 box-shadow:0 10px 26px rgba(0,0,0,.13);transition:transform .18s,border-color .18s,box-shadow .18s;
}
.quick-action>span{width:33px;height:33px;border-radius:11px;background:rgba(101,224,202,.12);color:#80ead7;font-size:18px}
.quick-action b{font-size:12px;letter-spacing:-.15px}
.quick-action small{font-size:10px;color:#8fa4b8}
.quick-action:hover{border-color:rgba(101,224,202,.3);box-shadow:0 14px 30px rgba(0,0,0,.2)}
.order,.radar-order{padding:16px;border-radius:17px}
.order h4,.radar-order-title h4{font-size:13px;letter-spacing:-.2px}
.desc{color:#a7b9ca;font-size:11px;line-height:1.65}
.meta{gap:6px}
.tag{padding:5px 8px;background:rgba(255,255,255,.045);border:1px solid rgba(160,184,211,.1);color:#b6c8d8;font-size:9px}
.field{gap:7px;margin:12px 0}
.field label{font-size:10px;color:#9aadc1;font-weight:650}
input,textarea,select{
 min-height:43px;padding:11px 12px;border:1px solid rgba(160,184,211,.16)!important;
 border-radius:11px!important;background:rgba(5,12,21,.58)!important;color:#eff8ff!important;font-size:12px;
}
textarea{min-height:88px}
input::placeholder,textarea::placeholder{color:#62788e}
input:focus,textarea:focus,select:focus{border-color:rgba(101,224,202,.55)!important;box-shadow:0 0 0 3px rgba(101,224,202,.09)!important}
.tableline{border-bottom-color:rgba(160,184,211,.1);padding:12px 0}
.pipeline-col{padding:12px}
.pipeline-card{background:rgba(255,255,255,.025);border-color:rgba(160,184,211,.12);border-radius:13px}
.pipeline-head{border-bottom-color:rgba(160,184,211,.12)}
.pipeline-count{background:rgba(101,224,202,.12);color:#8cebd9}
.workspace-tabs{border-color:rgba(160,184,211,.12);background:rgba(11,21,34,.78);border-radius:15px;padding:5px}
.workspace-tab{padding:9px 13px;border-radius:10px;color:#91a5b9}
.workspace-tab.active{background:rgba(101,224,202,.13);border-color:rgba(101,224,202,.2);color:#8cebd9}
.source-manager-card{padding:14px;border-radius:15px}
.source-manager-card:hover{border-color:rgba(101,224,202,.3);transform:translateY(-1px)}
.source-manager-icon{background:rgba(101,224,202,.12);color:var(--accent)}
.source-manager-info b{font-size:12px}
.source-manager-actions .btn{min-height:35px}
.empty,.notice,.source-empty{border-color:rgba(160,184,211,.18);background:rgba(255,255,255,.018);border-radius:15px;color:#91a5b9}
.footer{margin-top:35px;color:#60758a;letter-spacing:.04em}
.toast{border:1px solid rgba(101,224,202,.24);background:rgba(13,27,40,.97);color:#eafaf7;box-shadow:0 15px 42px rgba(0,0,0,.35);backdrop-filter:blur(18px)}
.more-backdrop{background:rgba(2,7,13,.7);backdrop-filter:blur(8px)}
.more-sheet{background:rgba(10,19,31,.98);border:1px solid rgba(160,184,211,.17);border-radius:24px 24px 0 0}
.more-grid button{background:linear-gradient(145deg,rgba(22,42,59,.95),rgba(13,25,39,.98));border-color:rgba(160,184,211,.13);border-radius:15px}
.more-grid button>span{background:rgba(101,224,202,.12);color:var(--accent)}
.mobilebar{
 background:rgba(7,13,22,.94);border-top:1px solid rgba(160,184,211,.15);
 box-shadow:0 -12px 35px rgba(0,0,0,.24);backdrop-filter:blur(24px);
 padding:8px 8px calc(8px + env(safe-area-inset-bottom));
}
.mobilebar button{min-height:49px;border:1px solid transparent;border-radius:13px;color:#7f93a8}
.mobilebar button span{font-size:19px}
.mobilebar button b{font-size:9px;font-weight:650}
.mobilebar button.active{background:rgba(101,224,202,.11);border-color:rgba(101,224,202,.2);color:#8cebd9}
:focus-visible{outline:2px solid #78e5d4;outline-offset:3px}
@media(prefers-reduced-motion:no-preference){
 .metric,.panel,.card,.quick-action,.source-manager-card{animation:fr31-enter .28s ease both}
 .btn,.quick-action,.source-manager-card{will-change:transform}
 @keyframes fr31-enter{from{opacity:.7;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}
}
@media(max-width:1050px){
 .app-shell{grid-template-columns:218px minmax(0,1fr)}
 .main{padding:24px 20px 45px}
}
@media(max-width:760px){
 .main{padding:17px 13px calc(108px + env(safe-area-inset-bottom))}
 .topbar{align-items:flex-start;padding-bottom:15px;margin-bottom:19px}
 .topbar h2{font-size:24px}
 .top-actions{flex-wrap:wrap;justify-content:flex-end}
 .connection{font-size:8px}
 .welcome{padding:17px;margin-bottom:13px;border-radius:18px}
 .welcome h3{font-size:16px}
 .grid{gap:9px}
 .metric{padding:14px}
 .metric .value{font-size:21px}
 .panel{padding:14px}
 .section{margin:20px 0 10px}
 .quick-grid{gap:8px}
 .quick-action{min-height:103px;padding:13px}
 .quick-action b{font-size:11px}
 .two,.orderdetail,.settings-grid{grid-template-columns:1fr}
 .pipeline{margin-right:-13px;padding-right:13px}
 .mobilebar{display:grid}
 .footer{padding-bottom:8px}
}
@media(max-width:390px){
 .main{padding-left:10px;padding-right:10px}
 .topbar h2{font-size:22px}
 .top-actions .btn{padding:7px 9px;font-size:10px}
 .connection{padding:6px 8px}
 .metric{padding:12px}
 .metric .value{font-size:19px}
 .mobilebar button b{font-size:8px}
}


/* Layout integrity pass: prevent text, controls and cards from escaping their bounds */
*,*::before,*::after{box-sizing:border-box}
html,body{max-width:100%;overflow-x:hidden}
.app-shell,.main,.view,.panel,.card,.metric,.order,.radar-order,.source-manager-section,
.source-manager-list,.source-manager-card,.source-manager-info,.source-manager-actions,
.pipeline-col,.pipeline-card,.quick-action,.welcome,.sources-hero,.source-primary-card,
.more-sheet,.more-grid,.two,.grid,.section{min-width:0;max-width:100%}
h1,h2,h3,h4,h5,p,small,b,strong,span,label,a,li,.desc,.sub,.hint,.muted,.sourceurl,
.source-manager-info,.source-manager-info span,.source-manager-info small{
 min-width:0;overflow-wrap:anywhere;word-break:normal;hyphens:auto;
}
h1,h2,h3,h4,h5,p{max-width:100%;line-height:1.35}
button,.btn,[role="button"]{
 max-width:100%;min-width:0;white-space:normal;overflow-wrap:anywhere;
 line-height:1.25;text-align:center;flex-shrink:1;
}
input,textarea,select{display:block;width:100%;max-width:100%;min-width:0}
img,svg,video,canvas{max-width:100%;height:auto}
.source-manager-card{
 display:grid;grid-template-columns:38px minmax(0,1fr);align-items:center;
 gap:11px;padding:14px;overflow:hidden;
}
.source-manager-info{overflow:hidden}
.source-manager-info b,.source-manager-info span,.source-manager-info small{
 display:block;max-width:100%;white-space:normal;overflow-wrap:anywhere;
}
.source-manager-actions{
 grid-column:1/-1;display:flex;flex-wrap:wrap;gap:7px;min-width:0;
}
.source-manager-actions .btn{flex:1 1 auto;min-width:82px}
.source-primary-top,.sources-hero-row,.sources-section-head,.split,.radar-order-top,
.radar-order-footer,.source-primary-foot,.topbar,.top-actions,.actions{
 min-width:0;flex-wrap:wrap;
}
.source-primary-copy,.radar-order-title,.radar-order-footer>span{min-width:0;flex:1 1 180px}
.tag,.source-status-pill,.source-count{max-width:100%;white-space:normal;overflow-wrap:anywhere}
.metric .value{overflow-wrap:anywhere;word-break:break-word;line-height:1.15}
.tableline>*{min-width:0;overflow-wrap:anywhere}
@media(max-width:760px){
 .source-manager-card{grid-template-columns:30px minmax(0,1fr);gap:9px;padding:12px}
 .source-manager-actions{grid-column:1/-1}
 .source-manager-actions .btn{flex:1 1 calc(33.333% - 7px);min-width:0;padding:8px 7px;font-size:10px}
 .sources-hero-row,.sources-section-head{align-items:flex-start}
 .source-primary-top,.source-primary-foot{align-items:flex-start;flex-wrap:wrap}
 .topbar{gap:12px}
 .top-actions{justify-content:flex-start}
 .radar-order-footer .actions{width:100%;display:flex;flex-wrap:wrap}
 .radar-order-footer .actions .btn{flex:1 1 130px}
}
@media(max-width:360px){
 .source-manager-actions .btn{flex-basis:100%}
 .main{padding-left:9px;padding-right:9px}
}

/* MOBILE DOCK 4.0 — compact floating navigation */
.first-load{min-height:44vh;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:10px;padding:28px 18px;color:var(--muted)}
.first-load-orb{width:58px;height:58px;display:grid;place-items:center;border-radius:20px;background:radial-gradient(circle at 35% 25%,#c2b7ff,#7867e8 70%);color:#fff;font-size:26px;box-shadow:0 12px 38px rgba(137,119,255,.3);animation:radarPulse 1.8s ease-in-out infinite}
.first-load b{font-size:14px;color:var(--text);margin-top:7px}.first-load span{font-size:11px}.first-load-track{width:min(220px,70%);height:4px;border-radius:9px;background:rgba(255,255,255,.08);overflow:hidden;margin-top:8px}.first-load-track i{display:block;width:40%;height:100%;border-radius:9px;background:linear-gradient(90deg,#8172ed,#b6adff);animation:radarLoad 1.3s ease-in-out infinite}
@keyframes radarPulse{50%{transform:translateY(-3px);box-shadow:0 16px 42px rgba(137,119,255,.42)}}@keyframes radarLoad{0%{transform:translateX(-110%)}100%{transform:translateX(360%)}}
@media(max-width:760px){
 .main{padding-bottom:calc(100px + env(safe-area-inset-bottom))}
 .mobilebar{left:12px;right:12px;bottom:calc(9px + env(safe-area-inset-bottom));width:auto;min-height:66px;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));align-items:center;gap:3px;padding:7px 8px;background:linear-gradient(180deg,rgba(27,35,51,.97),rgba(13,19,30,.97));border:1px solid rgba(173,164,255,.2);border-radius:22px;box-shadow:0 12px 38px rgba(0,0,0,.42),inset 0 1px rgba(255,255,255,.07);backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px)}
 .mobilebar button{position:relative;display:flex;min-width:0;min-height:51px;flex-direction:column;align-items:center;justify-content:center;gap:3px;padding:4px 1px;border:1px solid transparent;border-radius:15px;background:transparent;color:#8996aa;font-size:9px;font-weight:650;transition:background .2s,border-color .2s,color .2s,transform .2s}
 .mobilebar button span{width:29px;height:26px;display:grid;place-items:center;border-radius:9px;font-size:17px;line-height:1;transition:transform .2s,background .2s}
 .mobilebar button b{font-size:9px;line-height:1.1;white-space:nowrap;font-weight:650}
 .mobilebar button.active{color:#e9e5ff;background:linear-gradient(180deg,rgba(155,140,255,.18),rgba(155,140,255,.07));border-color:rgba(172,159,255,.18);box-shadow:inset 0 1px rgba(255,255,255,.05)}
 .mobilebar button.active span{background:linear-gradient(145deg,rgba(174,160,255,.25),rgba(119,103,230,.16));color:#c7beff;transform:translateY(-1px)}
 .mobilebar button:active{transform:scale(.94)}.mobilebar button[data-more].active{color:#c8bfff}
 .more-sheet{left:10px;right:10px;bottom:calc(84px + env(safe-area-inset-bottom));padding:14px 14px 16px;border:1px solid rgba(173,164,255,.22);border-radius:22px;background:linear-gradient(155deg,rgba(31,40,58,.99),rgba(13,19,30,.99));box-shadow:0 20px 60px rgba(0,0,0,.52),inset 0 1px rgba(255,255,255,.06);transform-origin:bottom center;animation:sheetIn .2s ease-out}
 .more-backdrop{background:rgba(3,6,12,.56);backdrop-filter:blur(3px)}.more-title{font-size:13px;letter-spacing:-.2px;margin:2px 0 12px}
 .more-grid button{min-height:62px;background:linear-gradient(145deg,rgba(38,49,69,.9),rgba(22,30,44,.95));border-color:rgba(160,174,199,.13);border-radius:15px}.more-grid button:active{transform:scale(.98);border-color:rgba(169,154,255,.5)}
}
@keyframes sheetIn{from{opacity:0;transform:translateY(12px) scale(.985)}to{opacity:1;transform:translateY(0) scale(1)}}
@media(max-width:380px){.mobilebar{left:8px;right:8px;min-height:63px;padding:6px}.mobilebar button{min-height:49px}.mobilebar button span{font-size:16px}.mobilebar button b{font-size:8px}.more-sheet{left:7px;right:7px}}
/* Small interaction polish */
.mobilebar button:focus-visible,.more-grid button:focus-visible{outline:2px solid rgba(174,160,255,.85);outline-offset:2px}
.mobilebar button.active:after{content:"";position:absolute;top:3px;left:50%;width:13px;height:2px;border-radius:4px;background:#b9adff;transform:translateX(-50%);box-shadow:0 0 10px rgba(185,173,255,.6)}
.more-handle{width:34px;height:4px;border-radius:8px;background:rgba(193,202,220,.28);margin:0 auto 13px}
.more-group-title{color:#8f9db3;font-size:10px;font-weight:750;letter-spacing:.09em;text-transform:uppercase;margin:12px 2px 8px}
@media(prefers-reduced-motion:reduce){.first-load-orb,.first-load-track i,.more-sheet{animation:none!important;transition:none!important}.mobilebar button{transition:none!important}}

/* Button layout hardening: prevent clipped labels on narrow Telegram WebView widths */
.btn,.actions button,.deal-shortcuts .btn,.workspace-tab,.segmented button{
  display:inline-flex;align-items:center;justify-content:center;gap:6px;
  min-width:0;max-width:100%;min-height:38px;line-height:1.25;
  white-space:normal;overflow-wrap:anywhere;word-break:normal;
  text-align:center;flex:0 1 auto;padding:9px 12px;
}
.actions{align-items:stretch}
.actions button{min-width:0;flex:1 1 118px;padding:9px 10px}
.pipeline-card .actions button{min-width:0;width:100%;flex:initial}
.deal-shortcuts{align-items:stretch}
.deal-shortcuts .btn{min-width:76px}
.top-actions{min-width:0;flex-wrap:wrap;justify-content:flex-end}
.top-actions .btn{min-width:0}
.quick-action{min-width:0;overflow:hidden}
.quick-action b,.quick-action small{max-width:100%;overflow-wrap:anywhere;line-height:1.35}
.mobilebar button{min-width:0;width:100%;max-width:100%;overflow:hidden;white-space:normal;overflow-wrap:anywhere;line-height:1.2;text-align:center}
.more-grid button{min-width:0;max-width:100%;overflow:hidden}
.more-grid button b,.more-grid button small{min-width:0;max-width:100%;overflow-wrap:anywhere;word-break:normal;line-height:1.3}
@media(max-width:760px){
  .btn,.actions button,.deal-shortcuts .btn,.workspace-tab,.segmented button{min-height:40px;padding:9px 10px;font-size:11px}
  .top-actions{width:100%;justify-content:flex-start}
  .actions button{flex:1 1 calc(50% - 6px)}
  .deal-shortcuts{display:flex;flex-wrap:wrap}
  .deal-shortcuts .btn{flex:1 1 calc(33.333% - 7px)}
  .mobilebar button{font-size:9px;padding:6px 1px}
}
@media(max-width:380px){
  .btn,.actions button,.deal-shortcuts .btn{font-size:10px;padding:8px 7px}
  .actions button{flex-basis:100%}
}


/* Layout safety + tasteful premium motion, preserving the original preferred theme */
*,*::before,*::after{box-sizing:border-box}
.panel,.card,.metric,.order,.pipeline-card,.pipeline-col,.welcome,.deal-summary,.client-hero,.more-grid button{min-width:0;max-width:100%}
h1,h2,h3,h4,p,b,strong,small,label,.desc,.sub,.muted,.setting-help,.sourceurl,.tag,.meta,.pipeline-meta,.client-hero,.deal-summary-main,.deal-summary-money{min-width:0;max-width:100%;overflow-wrap:anywhere;word-break:normal}
.orderhead,.panel-head,.section,.split,.tableline,.setting-row,.topbar,.welcome,.deal-summary,.client-hero{min-width:0}
.orderhead>* ,.panel-head>* ,.section>* ,.split>* ,.tableline>* ,.setting-row>* ,.topbar-left>*{min-width:0;max-width:100%}
.metric .value,.pipeline-card b,.pipeline-card .desc,.more-grid button b,.more-grid button small{overflow-wrap:anywhere;word-break:normal}
.btn,.actions button,.workspace-tab,.segmented button,.quick-action,.mobilebar button,.more-grid button{max-width:100%;min-width:0;white-space:normal;overflow-wrap:anywhere;word-break:normal;line-height:1.3}
.actions{min-width:0;align-items:stretch}
.actions button{flex:1 1 115px}
input,textarea,select{min-width:0;max-width:100%;overflow-wrap:anywhere}
.pipeline-card .actions button{flex:1 1 auto}
@media(max-width:760px){.main,.panel,.card,.metric,.order,.pipeline-card{min-width:0}.topbar{flex-wrap:wrap}.topbar-left{width:100%}.top-actions{width:100%;flex-wrap:wrap;justify-content:flex-start}.actions button{flex:1 1 calc(50% - 6px)}.pipeline-card .actions button{flex:1 1 auto}}
@media(max-width:380px){.actions button{flex-basis:100%}.deal-shortcuts .btn{flex:1 1 calc(50% - 6px)}}
@keyframes radarFadeUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
@keyframes radarGlow{0%,100%{box-shadow:0 0 0 rgba(155,140,255,0)}50%{box-shadow:0 0 18px rgba(155,140,255,.09)}}
.view{animation:radarFadeUp .24s ease-out both}
.metric,.panel,.card,.order,.pipeline-card,.quick-action,.btn,.workspace-tab,.more-grid button{transition:transform .18s ease,border-color .18s ease,background .18s ease,box-shadow .18s ease}
.quick-action:hover,.pipeline-card:hover{transform:translateY(-2px);border-color:rgba(155,140,255,.35)}
.btn:active,.workspace-tab:active,.mobilebar button:active,.more-grid button:active{transform:scale(.975)}
.connection{animation:radarGlow 3.8s ease-in-out infinite}
@media(prefers-reduced-motion:reduce){.view,.connection{animation:none!important}*,*::before,*::after{transition:none!important;scroll-behavior:auto!important}}

/* Premium polish + daily action queue */
.welcome{position:relative;overflow:hidden;box-shadow:0 12px 40px rgba(0,0,0,.18),inset 0 1px rgba(255,255,255,.025)}.welcome:after{content:"";position:absolute;inset:auto -12% -75% 35%;height:180%;background:radial-gradient(ellipse,rgba(155,140,255,.13),transparent 65%);pointer-events:none}.logo{position:relative;overflow:hidden}.logo:after{content:"";position:absolute;inset:-40%;background:linear-gradient(115deg,transparent 35%,rgba(255,255,255,.3),transparent 58%);transform:translateX(-70%);animation:logoShine 7s ease-in-out infinite}.metric,.panel,.card{box-shadow:0 10px 28px rgba(0,0,0,.13),inset 0 1px rgba(255,255,255,.018)}.metric:hover,.panel:hover{border-color:rgba(155,140,255,.16)}.section h3{letter-spacing:-.15px}.today-queue{display:grid;gap:8px}.today-item{display:flex;align-items:center;gap:12px;min-width:0;padding:12px 14px;border:1px solid #293342;border-radius:14px;background:linear-gradient(110deg,rgba(155,140,255,.045),rgba(17,21,29,.95));animation:radarFadeUp .32s ease both}.today-item.urgent{border-color:rgba(237,137,148,.25);background:linear-gradient(110deg,rgba(237,137,148,.07),rgba(17,21,29,.95))}.today-icon{display:grid;place-items:center;flex:0 0 34px;width:34px;height:34px;border-radius:11px;background:var(--accentSoft);color:var(--accent);font-size:17px}.urgent .today-icon{background:rgba(237,137,148,.12);color:var(--red)}.today-copy{display:grid;gap:3px;min-width:0;flex:1}.today-copy b{font-size:11px;overflow-wrap:anywhere}.today-copy small{font-size:10px;color:var(--muted);overflow-wrap:anywhere}.today-score{font-size:12px;font-weight:800;color:var(--green)}.today-empty{display:grid;justify-items:center;gap:8px;text-align:center;padding:24px 18px;border:1px dashed rgba(155,140,255,.25);border-radius:16px;background:rgba(155,140,255,.025)}.today-empty>span{font-size:25px;color:var(--accent)}.today-empty b{font-size:13px}.today-empty small{max-width:330px;color:var(--muted);font-size:10px}.today-empty .btn{margin-top:5px}@keyframes logoShine{0%,65%,100%{transform:translateX(-70%)}78%{transform:translateX(70%)}}@media(max-width:600px){.today-item{gap:8px;padding:10px}.today-icon{flex-basis:30px;width:30px;height:30px}.today-item .btn{font-size:9px;padding:7px}.today-copy small{font-size:9px}}

/* RADAR DELIGHT — richer motion, ambient lighting and micro-interactions */
:root{--radar-lilac:#b8aaff;--radar-cyan:#74e6d1;--radar-glow:rgba(155,140,255,.22)}
body{background:radial-gradient(750px 430px at 88% -12%,rgba(130,105,235,.17),transparent 65%),radial-gradient(500px 320px at -12% 65%,rgba(65,177,170,.055),transparent 70%),var(--bg)}
.app-shell{isolation:isolate}.main{animation:radarMainIn .42s cubic-bezier(.2,.7,.25,1) both}
.welcome{background:linear-gradient(112deg,rgba(155,140,255,.16),rgba(22,28,39,.91) 54%,rgba(98,214,165,.07));border-color:rgba(184,170,255,.24);box-shadow:0 18px 48px rgba(0,0,0,.2),inset 0 1px rgba(255,255,255,.06)}
.welcome-mark{display:grid;place-items:center;width:56px;height:56px;flex:0 0 56px;border-radius:19px;background:linear-gradient(145deg,rgba(184,170,255,.2),rgba(98,214,165,.08));border:1px solid rgba(184,170,255,.2);text-shadow:0 0 22px rgba(184,170,255,.6);animation:radarMarkFloat 4.5s ease-in-out infinite}
.logo{box-shadow:0 0 0 5px rgba(155,140,255,.055),0 12px 30px rgba(130,110,255,.28);animation:radarLogoPulse 5s ease-in-out infinite}
.metric,.panel,.card,.order,.pipeline-card,.quick-action,.source-manager-card,.today-item{position:relative;transition:transform .22s cubic-bezier(.2,.7,.25,1),border-color .22s,box-shadow .22s,background .22s}
.metric:hover,.panel:hover,.card:hover,.order:hover,.source-manager-card:hover{border-color:rgba(184,170,255,.26);box-shadow:0 15px 34px rgba(0,0,0,.2),0 0 24px rgba(155,140,255,.035)}
.quick-action{overflow:hidden}.quick-action:before,.today-item:before{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 25%,rgba(255,255,255,.045) 48%,transparent 68%);transform:translateX(-120%);transition:transform .7s ease;pointer-events:none}.quick-action:hover:before,.today-item:hover:before{transform:translateX(120%)}
.quick-action>span{box-shadow:inset 0 1px rgba(255,255,255,.06),0 5px 15px rgba(155,140,255,.06);transition:transform .2s,box-shadow .2s}.quick-action:hover>span{transform:rotate(-5deg) scale(1.06);box-shadow:0 0 18px rgba(155,140,255,.15)}
.btn{transition:transform .16s ease,filter .16s ease,box-shadow .16s ease,border-color .16s ease}.btn:hover{filter:brightness(1.08);box-shadow:0 5px 17px rgba(0,0,0,.12)}.btn.primary{box-shadow:0 5px 18px rgba(155,140,255,.13)}.btn.primary:hover{box-shadow:0 7px 23px rgba(155,140,255,.22)}
.connection{position:relative}.connection:before{content:"";display:inline-block;width:6px;height:6px;margin:0 6px 1px 0;border-radius:50%;background:var(--green);box-shadow:0 0 9px rgba(98,214,165,.7);animation:radarDot 2.2s ease-in-out infinite}
.section h3{display:flex;align-items:center;gap:7px}.section h3:before{content:"";width:3px;height:13px;border-radius:4px;background:linear-gradient(var(--accent),var(--green));box-shadow:0 0 10px rgba(155,140,255,.18)}
.metric:after{animation:radarMetricGlow 7s ease-in-out infinite alternate}.today-item{overflow:hidden}.today-item:hover{transform:translateY(-2px);border-color:rgba(184,170,255,.28);box-shadow:0 9px 24px rgba(0,0,0,.16)}.today-icon{box-shadow:inset 0 1px rgba(255,255,255,.06);transition:transform .2s}.today-item:hover .today-icon{transform:scale(1.06) rotate(-4deg)}
.mobilebar{transition:transform .25s ease,box-shadow .25s ease}.mobilebar button.active span{box-shadow:0 0 17px rgba(155,140,255,.12)}.more-sheet{box-shadow:0 22px 65px rgba(0,0,0,.56),0 0 35px rgba(155,140,255,.045),inset 0 1px rgba(255,255,255,.06)}
input,textarea,select{transition:border-color .2s,box-shadow .2s,background .2s}input:focus,textarea:focus,select:focus{background:rgba(15,20,30,.96)!important}
@keyframes radarMainIn{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:translateY(0)}}@keyframes radarMarkFloat{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-4px) rotate(2deg)}}@keyframes radarLogoPulse{0%,100%{box-shadow:0 0 0 5px rgba(155,140,255,.055),0 12px 30px rgba(130,110,255,.22)}50%{box-shadow:0 0 0 7px rgba(155,140,255,.075),0 12px 35px rgba(130,110,255,.32)}}@keyframes radarDot{0%,100%{opacity:1}50%{opacity:.45;box-shadow:0 0 3px rgba(98,214,165,.3)}}@keyframes radarMetricGlow{from{opacity:.7;transform:scale(.92)}to{opacity:1;transform:scale(1.08)}}
@media(prefers-reduced-motion:reduce){.main,.welcome-mark,.logo,.metric:after,.connection:before{animation:none!important}.quick-action:before,.today-item:before{display:none}.metric,.panel,.card,.order,.pipeline-card,.quick-action,.source-manager-card,.today-item,.btn{transition:none!important}}

/* RADAR UI 5.0 — stronger hierarchy, unmistakable violet identity, tactile controls */
:root{--accent:#a18fff;--accentSoft:rgba(161,143,255,.16);--line:#30374a;--radius:19px}
body{background:radial-gradient(720px 440px at 92% -8%,rgba(126,99,255,.19),transparent 64%),radial-gradient(520px 360px at -12% 35%,rgba(82,119,210,.075),transparent 68%),#090c13}
.app-shell{background:radial-gradient(ellipse at 68% 0%,rgba(122,98,255,.08),transparent 48%)}
.sidebar{background:linear-gradient(180deg,rgba(13,17,28,.98),rgba(8,12,19,.98));border-right:1px solid rgba(161,143,255,.13)}
.brand{position:relative}.brand:after{content:"";position:absolute;left:8px;right:8px;bottom:12px;height:1px;background:linear-gradient(90deg,rgba(161,143,255,.35),transparent)}
.logo{background:linear-gradient(145deg,#c0b3ff 0%,#8b75f5 45%,#5547bc 100%);box-shadow:0 0 0 5px rgba(161,143,255,.06),0 12px 30px rgba(112,86,255,.28);border:1px solid rgba(255,255,255,.2)}
.nav button{position:relative;min-height:45px;padding:11px 13px;border-radius:13px;transition:background .18s,border-color .18s,color .18s,transform .18s}
.nav button:hover{transform:translateX(2px);background:rgba(161,143,255,.08);border-color:rgba(161,143,255,.1)}
.nav button.active{background:linear-gradient(100deg,rgba(161,143,255,.19),rgba(161,143,255,.055));border-color:rgba(161,143,255,.24);box-shadow:inset 3px 0 #a18fff,0 5px 18px rgba(0,0,0,.12)}
.nav button.active .nav-ico{color:#c2b5ff}
.topbar{padding-bottom:17px;border-bottom:1px solid rgba(161,143,255,.1)}
.topbar h2{font-size:clamp(23px,2.4vw,30px);letter-spacing:-1px}
.sub{font-size:12px;color:#99a5ba}
.connection{box-shadow:inset 0 0 12px rgba(98,214,165,.035)}
.welcome,.home-hero,.deal-summary,.client-hero{position:relative;overflow:hidden;border-color:rgba(161,143,255,.23);background:linear-gradient(115deg,rgba(116,91,224,.18),rgba(19,24,36,.94) 56%,rgba(98,214,165,.045));box-shadow:0 12px 35px rgba(0,0,0,.16)}
.welcome:after,.deal-summary:after{content:"";position:absolute;right:-60px;top:-95px;width:210px;height:210px;border-radius:50%;border:1px solid rgba(161,143,255,.12);box-shadow:0 0 0 24px rgba(161,143,255,.025),0 0 0 48px rgba(161,143,255,.018);pointer-events:none}
.metric,.panel,.card,.order{background:linear-gradient(145deg,rgba(20,25,37,.98),rgba(13,17,25,.98));border-color:rgba(153,168,196,.14);box-shadow:0 10px 28px rgba(0,0,0,.2),inset 0 1px rgba(255,255,255,.018);transition:border-color .2s,box-shadow .2s,transform .2s}
.metric:hover,.panel:hover,.card:hover{border-color:rgba(161,143,255,.25);box-shadow:0 14px 34px rgba(0,0,0,.24),0 0 22px rgba(126,99,255,.045)}
.metric:after{background:radial-gradient(circle,rgba(161,143,255,.16),transparent 72%)}
.metric .value{color:#f3f0ff}
.section{display:flex;align-items:center;gap:12px}
.section h3{display:flex;align-items:center;gap:9px}
.section h3:before{content:"";width:3px;height:15px;border-radius:5px;background:linear-gradient(#b8aaff,#7564e6);box-shadow:0 0 12px rgba(161,143,255,.3)}
.btn{border-color:rgba(153,168,196,.19);background:linear-gradient(180deg,#1b2230,#151b26);min-height:36px;transition:transform .15s,border-color .15s,box-shadow .15s,background .15s}
.btn:hover{border-color:rgba(161,143,255,.48);background:#242b3c;box-shadow:0 5px 18px rgba(0,0,0,.2)}
.btn:active{transform:scale(.97)}
.btn.primary{background:linear-gradient(135deg,#b2a4ff,#8975f3);border-color:#a18fff;color:#11101b;box-shadow:0 6px 20px rgba(125,103,238,.18)}
.btn.primary:hover{box-shadow:0 8px 26px rgba(125,103,238,.32);filter:brightness(1.06)}
.quick-action{background:linear-gradient(145deg,rgba(33,28,55,.98),rgba(15,19,29,.98));border-color:rgba(161,143,255,.2);position:relative;overflow:hidden}
.quick-action>span{background:linear-gradient(145deg,rgba(161,143,255,.24),rgba(110,94,211,.13));color:#c5baff;box-shadow:inset 0 1px rgba(255,255,255,.08)}
.quick-action b{font-size:13px}
.quick-action:hover{transform:translateY(-3px);border-color:rgba(161,143,255,.42);box-shadow:0 12px 28px rgba(0,0,0,.22),0 0 20px rgba(126,99,255,.08)}
.radar-order{background:linear-gradient(145deg,rgba(22,27,41,.99),rgba(12,16,24,.99));border-color:rgba(153,168,196,.17);box-shadow:0 8px 24px rgba(0,0,0,.18)}
.radar-order:hover{transform:translateY(-2px);border-color:rgba(161,143,255,.42);box-shadow:0 14px 32px rgba(0,0,0,.25),0 0 22px rgba(126,99,255,.07)}
.radar-order-score{background:linear-gradient(145deg,rgba(161,143,255,.24),rgba(105,88,209,.12));border:1px solid rgba(161,143,255,.18);box-shadow:inset 0 1px rgba(255,255,255,.08)}
.pipeline-card{transition:transform .16s,border-color .16s,box-shadow .16s}
.pipeline-card:hover{transform:translateY(-2px);border-color:rgba(161,143,255,.32);box-shadow:0 10px 22px rgba(0,0,0,.18)}
.workspace-tab.active{background:linear-gradient(135deg,rgba(161,143,255,.22),rgba(115,99,222,.11));border-color:rgba(161,143,255,.3);color:#e0d9ff}
.tag{border:1px solid rgba(153,168,196,.1)}
.tag.good,.btn.good{background:rgba(98,214,165,.11);border-color:rgba(98,214,165,.22)}
input,textarea,select{background:linear-gradient(180deg,rgba(8,12,19,.9),rgba(13,17,26,.95))!important}
.mobilebar{background:rgba(9,13,21,.94);border-color:rgba(161,143,255,.2);box-shadow:0 -8px 28px rgba(0,0,0,.25)}
.mobilebar button{border-radius:11px;transition:color .16s,background .16s,transform .16s}
.mobilebar button.active{background:rgba(161,143,255,.12);color:#c2b5ff}
.mobilebar button:active{transform:scale(.94)}
.more-sheet{background:linear-gradient(180deg,#171b2a,#0d121c);border-color:rgba(161,143,255,.23)}
.more-grid button{background:linear-gradient(145deg,#202039,#141a27);border-color:rgba(161,143,255,.14)}
.more-grid button:hover{border-color:rgba(161,143,255,.38)}
@media(max-width:760px){.topbar{padding-bottom:13px}.welcome{padding:16px}.metric,.panel,.card{box-shadow:0 7px 22px rgba(0,0,0,.18)}.quick-action{min-height:104px}.mobilebar{min-height:68px}}
@media(prefers-reduced-motion:reduce){.nav button,.btn,.quick-action,.radar-order,.pipeline-card,.mobilebar button{transition:none!important}}
.radar-next-step{display:flex;align-items:center;gap:9px;flex-wrap:wrap;margin:10px 0;padding:9px 11px;border:1px solid rgba(161,143,255,.15);border-radius:11px;background:linear-gradient(90deg,rgba(161,143,255,.09),rgba(161,143,255,.025))}.radar-next-step span{font-size:8px;letter-spacing:1px;font-weight:800;color:#9e91e8}.radar-next-step b{font-size:11px;color:#e3ddff;overflow-wrap:anywhere}
/* ═══════════════════════════════════════════════════════════════
   FREELANCE RADAR — MOTION SYSTEM / complete visual skin v6
   ═══════════════════════════════════════════════════════════════ */
:root{--bg:#080a12;--surface:#101522;--surface2:#171e30;--line:rgba(162,157,255,.17);--text:#f2f1ff;--muted:#929bb6;--accent:#a99aff;--accentSoft:rgba(169,154,255,.16);--green:#69e0b3;--red:#ff829c;--radius:20px}
html{scroll-behavior:smooth}
body{min-height:100vh;background:#080a12;color:var(--text);isolation:isolate}
body:before{content:"";position:fixed;inset:-25%;z-index:-2;pointer-events:none;background:radial-gradient(ellipse at 18% 20%,rgba(105,83,225,.2),transparent 34%),radial-gradient(ellipse at 82% 18%,rgba(35,169,185,.12),transparent 32%),radial-gradient(ellipse at 55% 85%,rgba(129,75,211,.13),transparent 38%);filter:blur(35px);animation:radarAurora 22s ease-in-out infinite alternate}
body:after{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;opacity:.19;background-image:linear-gradient(rgba(180,180,255,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(180,180,255,.045) 1px,transparent 1px);background-size:46px 46px;mask-image:linear-gradient(to bottom,black,transparent 88%)}
@keyframes radarAurora{0%{transform:translate3d(-2%,0,0) rotate(-2deg) scale(1)}50%{transform:translate3d(2%,2%,0) rotate(2deg) scale(1.06)}100%{transform:translate3d(-1%,3%,0) rotate(-1deg) scale(1.02)}}
.app-shell{max-width:1640px;grid-template-columns:258px minmax(0,1fr);gap:0;background:transparent}
.sidebar{height:100dvh;padding:25px 17px 18px;background:linear-gradient(180deg,rgba(13,17,31,.91),rgba(8,11,20,.84));border-right:1px solid rgba(169,154,255,.16);backdrop-filter:blur(26px);box-shadow:14px 0 50px rgba(0,0,0,.18)}
.brand{gap:13px;padding:4px 8px 28px;position:relative}
.logo{width:46px;height:46px;border-radius:16px;background:linear-gradient(145deg,#d2c8ff 0%,#9c87ff 38%,#5142b9 100%);box-shadow:0 0 0 6px rgba(169,154,255,.07),0 10px 35px rgba(112,91,255,.42);animation:logoFloat 5s ease-in-out infinite;position:relative}
.logo:after{content:"";position:absolute;inset:-5px;border:1px solid rgba(190,178,255,.25);border-radius:19px;animation:logoOrbit 8s linear infinite}
@keyframes logoFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
@keyframes logoOrbit{to{transform:rotate(360deg)}}
.eyebrow{font-size:9px;letter-spacing:2px;color:#a89cff}
.brand h1{font-size:14px;letter-spacing:-.3px}
.nav{gap:6px}
.nav-label{padding:18px 12px 8px;color:#697493;font-size:9px;letter-spacing:1.8px}
.nav button{position:relative;display:flex;align-items:center;gap:12px;min-height:47px;padding:11px 13px;border:1px solid transparent;border-radius:14px;color:#aab1ca;font-size:12px;font-weight:620;overflow:hidden;transition:all .22s cubic-bezier(.2,.8,.2,1)}
.nav button:before{content:"";position:absolute;inset:0;background:linear-gradient(100deg,rgba(169,154,255,.16),transparent 70%);opacity:0;transition:opacity .2s}
.nav button:hover{color:#fff;transform:translateX(3px);border-color:rgba(169,154,255,.15)}
.nav button:hover:before{opacity:1}
.nav button.active{color:#f4f0ff;background:linear-gradient(105deg,rgba(132,111,255,.24),rgba(77,68,143,.09));border-color:rgba(169,154,255,.27);box-shadow:inset 3px 0 #b5a7ff,0 8px 24px rgba(0,0,0,.18)}
.nav button.active:after{content:"";position:absolute;right:12px;width:5px;height:5px;border-radius:50%;background:#b9aaff;box-shadow:0 0 12px #a99aff}
.nav-ico{width:25px;height:25px;display:grid;place-items:center;border-radius:9px;background:rgba(255,255,255,.045);font-size:14px;flex:none;transition:transform .2s,background .2s}
.nav button.active .nav-ico{background:rgba(169,154,255,.18);transform:scale(1.06)}
.sidebar-bottom{border-top:1px solid rgba(169,154,255,.13);padding:16px 9px 0;color:#6f7894;font-size:10px;line-height:1.7}
.main{min-width:0;padding:30px clamp(18px,3vw,46px) 90px}
.topbar{align-items:center;margin-bottom:25px;padding:4px 0 20px;border-bottom:1px solid rgba(169,154,255,.13);gap:18px}
.topbar h2{font-size:clamp(25px,3vw,35px);font-weight:780;letter-spacing:-1.3px;line-height:1.08;background:linear-gradient(100deg,#fff 15%,#c9c0ff 65%,#8fe7dd);-webkit-background-clip:text;background-clip:text;color:transparent}
.sub{margin-top:7px;color:#8993b1;font-size:11px}
.page-nav{display:flex;gap:7px;margin-bottom:12px}
.top-actions{gap:9px}
.connection{border:1px solid rgba(105,224,179,.2);background:rgba(105,224,179,.07);border-radius:99px;color:#8cebc9;letter-spacing:1px;font-size:9px;padding:8px 11px}
.view{min-width:0;animation:viewArrive .48s cubic-bezier(.18,.75,.25,1) both}
@keyframes viewArrive{from{opacity:0;transform:translateY(12px);filter:blur(3px)}to{opacity:1;transform:translateY(0);filter:blur(0)}}
.view>.section,.view>.grid,.view>.panel,.view>.card,.view>.welcome,.view>.home-hero,.view>.two,.view>.list,.view>.pipeline{animation:staggerIn .55s both}
.view>.section{animation-delay:.03s}.view>.grid{animation-delay:.07s}.view>.panel,.view>.card{animation-delay:.1s}
@keyframes staggerIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
.metric,.panel,.card,.order,.radar-order,.pipeline-col,.source-manager-card{position:relative;overflow:hidden;border:1px solid rgba(165,160,255,.15);border-radius:20px;background:linear-gradient(145deg,rgba(24,29,49,.92),rgba(13,17,29,.96));box-shadow:0 12px 34px rgba(0,0,0,.2),inset 0 1px rgba(255,255,255,.045);backdrop-filter:blur(14px);transition:transform .25s cubic-bezier(.2,.8,.2,1),border-color .25s,box-shadow .25s}
.metric:before,.panel:before,.card:before,.order:before,.radar-order:before{content:"";position:absolute;inset:0 0 auto;height:1px;background:linear-gradient(90deg,transparent,rgba(196,185,255,.35),transparent);opacity:.7;pointer-events:none}
.metric:hover,.panel:hover,.card:hover,.order:hover,.radar-order:hover,.source-manager-card:hover{transform:translateY(-3px);border-color:rgba(169,154,255,.38);box-shadow:0 18px 42px rgba(0,0,0,.29),0 0 26px rgba(118,98,255,.075),inset 0 1px rgba(255,255,255,.06)}
.metric{padding:19px;min-height:120px}
.metric:after{width:145px;height:145px;right:-54px;top:-62px;background:radial-gradient(circle,rgba(148,127,255,.2),transparent 70%)}
.metric .label{font-size:10px;color:#a4a9c5;letter-spacing:.08em;text-transform:uppercase}
.metric .value{font-size:clamp(24px,2.4vw,32px);font-weight:820;letter-spacing:-1.2px;margin-top:12px;color:#f5f2ff}
.metric .hint{font-size:10px;color:#7f89a7;margin-top:5px}
.section{margin:28px 0 13px;align-items:center}
.section h3,.panel h3{font-size:14px;font-weight:760;letter-spacing:-.3px}
.section h3{display:flex;align-items:center;gap:10px}
.section h3:before{content:"";width:4px;height:17px;border-radius:5px;background:linear-gradient(#c2b6ff,#7966ef);box-shadow:0 0 13px rgba(169,154,255,.45)}
.panel,.card{padding:19px}
.grid{gap:13px}
.two{gap:15px}
.quick-grid{gap:13px}
.quick-action{position:relative;isolation:isolate;overflow:hidden;min-height:125px;padding:18px;border:1px solid rgba(169,154,255,.2);border-radius:19px;background:linear-gradient(145deg,rgba(43,37,77,.76),rgba(16,21,36,.97) 68%);box-shadow:0 12px 28px rgba(0,0,0,.19);transition:transform .24s,border-color .24s,box-shadow .24s}
.quick-action:after{content:"";position:absolute;z-index:-1;top:-80%;left:-55%;width:35%;height:260%;transform:rotate(24deg);background:linear-gradient(90deg,transparent,rgba(255,255,255,.11),transparent);transition:left .7s}
.quick-action:hover{transform:translateY(-5px) scale(1.01);border-color:rgba(184,169,255,.48);box-shadow:0 18px 40px rgba(0,0,0,.28),0 0 28px rgba(132,108,255,.1)}
.quick-action:hover:after{left:130%}
.quick-action>span{width:38px;height:38px;border-radius:13px;display:grid;place-items:center;background:linear-gradient(145deg,rgba(169,154,255,.25),rgba(99,83,190,.12));color:#d1c7ff;font-size:19px;box-shadow:inset 0 1px rgba(255,255,255,.1)}
.quick-action b{font-size:13px;color:#f2efff}
.quick-action small{font-size:10px;color:#929bb8}
.welcome,.home-hero,.deal-summary,.client-hero{position:relative;overflow:hidden;border:1px solid rgba(169,154,255,.26);border-radius:23px;background:radial-gradient(ellipse at 92% 10%,rgba(120,98,255,.22),transparent 40%),linear-gradient(115deg,rgba(36,31,68,.95),rgba(15,21,35,.97) 66%,rgba(14,42,49,.55));box-shadow:0 18px 48px rgba(0,0,0,.24),inset 0 1px rgba(255,255,255,.07)}
.welcome:after,.home-hero:after{content:"";position:absolute;width:250px;height:250px;right:-100px;top:-130px;border-radius:50%;border:1px solid rgba(190,178,255,.2);box-shadow:0 0 0 22px rgba(169,154,255,.035),0 0 0 48px rgba(169,154,255,.025),0 0 0 78px rgba(169,154,255,.015);animation:heroOrbit 22s linear infinite;pointer-events:none}
@keyframes heroOrbit{to{transform:rotate(360deg)}}
.order,.radar-order{padding:18px;border-radius:19px;background:linear-gradient(145deg,rgba(23,28,47,.97),rgba(12,16,27,.98))}
.radar-order-score,.pipeline-score{min-width:48px;height:48px;border-radius:15px;background:linear-gradient(145deg,rgba(169,154,255,.27),rgba(100,82,198,.13));border:1px solid rgba(169,154,255,.24);color:#d2c8ff;box-shadow:inset 0 1px rgba(255,255,255,.1),0 5px 16px rgba(95,77,190,.12)}
.radar-order-title h4,.order h4{font-size:14px;letter-spacing:-.3px}
.radar-order-desc,.desc{color:#b0b6ce;line-height:1.65}
.radar-order-tags{gap:7px}
.tag{border:1px solid rgba(169,154,255,.13);background:rgba(169,154,255,.07);border-radius:8px;padding:5px 8px;color:#b9b6d2;font-size:9px}
.tag.good{background:rgba(105,224,179,.09);border-color:rgba(105,224,179,.2);color:#83e5bf}
.radar-next-step{border:1px solid rgba(169,154,255,.2);border-radius:12px;background:linear-gradient(90deg,rgba(126,103,238,.13),rgba(126,103,238,.035));padding:10px 12px}
.radar-next-step span{color:#b3a5ff;font-size:8px;letter-spacing:1.2px}
.radar-next-step b{color:#eee9ff;font-size:11px}
.pipeline{gap:12px}
.pipeline-col{padding:13px;background:rgba(14,19,32,.74)}
.pipeline-card{border:1px solid rgba(169,154,255,.13);border-radius:15px;background:linear-gradient(145deg,rgba(31,35,57,.8),rgba(15,19,31,.95));transition:transform .2s,border-color .2s}
.pipeline-card:hover{transform:translateY(-3px);border-color:rgba(169,154,255,.38)}
.pipeline-head{border-color:rgba(169,154,255,.16)}
.pipeline-count{background:rgba(169,154,255,.15);color:#c6bbff}
.workspace-tabs{border:1px solid rgba(169,154,255,.15);border-radius:15px;background:rgba(13,17,30,.78);backdrop-filter:blur(12px)}
.workspace-tab{border-radius:10px;color:#929bb8;transition:all .2s}
.workspace-tab.active{background:linear-gradient(135deg,rgba(169,154,255,.24),rgba(120,100,221,.1));border:1px solid rgba(169,154,255,.26);color:#e2dcff;box-shadow:0 5px 15px rgba(0,0,0,.13)}
.btn{position:relative;overflow:hidden;min-height:37px;border:1px solid rgba(169,154,255,.19);border-radius:11px;background:linear-gradient(180deg,rgba(35,40,61,.96),rgba(22,27,43,.98));color:#d9d8ed;font-size:11px;font-weight:650;transition:transform .16s,box-shadow .2s,border-color .2s,filter .2s}
.btn:after{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent,rgba(255,255,255,.09),transparent);transform:translateX(-130%);transition:transform .55s}
.btn:hover{border-color:rgba(188,174,255,.48);box-shadow:0 7px 20px rgba(0,0,0,.22);transform:translateY(-1px)}
.btn:hover:after{transform:translateX(130%)}
.btn:active{transform:scale(.97)}
.btn.primary{background:linear-gradient(125deg,#c1b5ff,#907cff 60%,#7964e7);border-color:rgba(218,210,255,.5);color:#151226;box-shadow:0 7px 22px rgba(122,99,235,.25);font-weight:800}
.btn.primary:hover{filter:brightness(1.08);box-shadow:0 10px 28px rgba(122,99,235,.38)}
input,textarea,select{min-height:44px;border:1px solid rgba(169,154,255,.17)!important;border-radius:12px!important;background:rgba(7,11,20,.78)!important;color:#f1efff!important;transition:border-color .2s,box-shadow .2s}
input:focus,textarea:focus,select:focus{border-color:rgba(169,154,255,.6)!important;box-shadow:0 0 0 4px rgba(145,121,255,.1),0 0 22px rgba(145,121,255,.07)!important}
input::placeholder,textarea::placeholder{color:#68728f}
.tableline{border-color:rgba(169,154,255,.12)}
.empty,.notice,.source-empty,.pipeline-empty{border:1px dashed rgba(169,154,255,.2);border-radius:16px;background:rgba(169,154,255,.035);color:#929bb8}
.toast{border:1px solid rgba(169,154,255,.25);border-radius:14px;background:rgba(17,21,36,.96);box-shadow:0 18px 45px rgba(0,0,0,.38);backdrop-filter:blur(18px)}
.more-backdrop{background:rgba(3,5,12,.72);backdrop-filter:blur(12px)}
.more-sheet{border:1px solid rgba(169,154,255,.22);border-radius:25px 25px 0 0;background:linear-gradient(160deg,rgba(27,29,51,.99),rgba(9,13,23,.99));box-shadow:0 -20px 70px rgba(0,0,0,.4)}
.more-grid button{border:1px solid rgba(169,154,255,.16);border-radius:15px;background:linear-gradient(145deg,rgba(39,36,68,.9),rgba(16,21,35,.96));transition:transform .2s,border-color .2s}
.more-grid button:hover{transform:translateY(-2px);border-color:rgba(169,154,255,.4)}
.footer{color:#66708e;letter-spacing:.08em;font-size:9px}
.mobilebar{background:rgba(10,13,24,.88);border:1px solid rgba(169,154,255,.2);border-bottom:0;border-radius:21px 21px 0 0;backdrop-filter:blur(24px) saturate(1.5);box-shadow:0 -10px 40px rgba(0,0,0,.35),0 0 30px rgba(116,94,226,.06)}
.mobilebar button{position:relative;min-width:0;border-radius:13px;color:#7f89a7;transition:color .2s,transform .2s,background .2s}
.mobilebar button span{font-size:18px;transition:transform .2s,filter .2s}
.mobilebar button b{font-size:9px;letter-spacing:.01em}
.mobilebar button.active{color:#d3caff;background:linear-gradient(180deg,rgba(169,154,255,.15),rgba(169,154,255,.045))}
.mobilebar button.active span{transform:translateY(-2px) scale(1.12);filter:drop-shadow(0 0 7px rgba(169,154,255,.6))}
.mobilebar button.active:before{content:"";position:absolute;top:0;width:18px;height:2px;border-radius:5px;background:#b8aaff;box-shadow:0 0 10px #9d8bff}
@media(max-width:760px){
 body:after{background-size:34px 34px;opacity:.12}
 .app-shell{display:block}
 .main{padding:20px 13px calc(110px + env(safe-area-inset-bottom))}
 .topbar{align-items:flex-start;margin-bottom:20px;padding-bottom:16px}
 .topbar h2{font-size:27px}
 .top-actions{gap:6px;flex-wrap:wrap}
 .connection{font-size:8px}
 .view{animation-duration:.36s}
 .metric,.panel,.card,.order,.radar-order{border-radius:17px}
 .metric{min-height:105px;padding:14px}
 .metric .value{font-size:23px}
 .panel,.card{padding:14px}
 .quick-grid{gap:9px}
 .quick-action{min-height:112px;padding:14px;border-radius:16px}
 .quick-action>span{width:34px;height:34px}
 .section{margin:22px 0 11px}
 .mobilebar{left:9px;right:9px;bottom:env(safe-area-inset-bottom);min-height:68px;padding:8px 7px calc(8px + env(safe-area-inset-bottom));display:grid;grid-template-columns:repeat(5,minmax(0,1fr))}
 .mobilebar button{padding:6px 1px}
 .radar-order{padding:14px}
 .radar-order-footer{display:block}
 .radar-order-footer>.muted{display:block;max-width:none;margin-bottom:10px}
 .radar-order-footer .actions{display:grid;grid-template-columns:1fr 1.4fr}
 .radar-order-footer .actions .btn{min-width:0}
 .more-sheet{padding-bottom:calc(18px + env(safe-area-inset-bottom))}
}
@media(max-width:380px){.main{padding-left:10px;padding-right:10px}.topbar h2{font-size:24px}.quick-action b{font-size:11px}.mobilebar button b{font-size:8px}}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:.01ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important;transition-duration:.01ms!important}}
</style></head><body><div class="app-shell"><aside class="sidebar"><div class="brand"><div class="logo">R</div><div><div class="eyebrow">FREELANCE RADAR · 31</div><h1>Личный кабинет</h1></div></div><nav class="nav" id="nav">
<div class="nav-label">РАБОЧИЙ ПРОЦЕСС</div>
<button class="active" data-page="home"><span class="nav-ico">🏠</span>Обзор</button>
<button data-page="orders"><span class="nav-ico">🎯</span>Поиск клиентов</button>
<button data-page="crm"><span class="nav-ico">🤝</span>Клиенты и сделки</button>
<button data-page="tasks"><span class="nav-ico">📅</span>Задачи</button>
<div class="nav-label">НАСТРОЙКИ</div>
<button type="button" onclick="toggleMore()"><span class="nav-ico">⚙</span>Управление и отчёты</button>
</nav><div class="sidebar-bottom">Личный рабочий контур<br>Freelance Radar 31 · v2</div></aside><main class="main"><header class="topbar"><div class="topbar-left"><div class="page-nav"><button class="btn back-btn" onclick="goBack()" title="Вернуться на предыдущую страницу">Назад</button><button class="btn subtle home-btn" onclick="goHome()" title="На главную">Главная</button></div><h2 id="pageTitle">Обзор</h2><p class="sub" id="updated">Загружаем данные…</p></div><div class="top-actions"><div class="connection" id="connection">ПОДКЛЮЧЕНИЕ</div><button class="btn" onclick="loadData()">Обновить</button></div></header><section id="view" class="view"></section><div class="footer">Freelance Radar 31 · приватный рабочий кабинет</div></main></div><nav class="mobilebar" id="mobilebar" aria-label="Основная навигация"><button type="button" data-page="home" aria-label="Обзор"><span>🏠</span><b>Обзор</b></button><button type="button" data-page="orders" aria-label="Поиск клиентов"><span>🎯</span><b>Поиск</b></button><button type="button" data-page="crm" aria-label="Клиенты"><span>🤝</span><b>Клиенты</b></button><button type="button" data-page="tasks" aria-label="Задачи"><span>◷</span><b>Задачи</b></button><button type="button" data-more="1" id="moreButton" aria-label="Дополнительные разделы"><span>☰</span><b>Ещё</b></button></nav><div class="more-backdrop hidden" id="moreBackdrop" onclick="closeMore()"></div><section class="more-sheet hidden" id="moreSheet" aria-label="Дополнительные инструменты"><div class="more-handle"></div><div class="more-title">Дополнительные инструменты</div>
<div class="more-groups">
<div class="more-group"><div class="more-group-title">Инструменты поиска</div><div class="more-grid">
<button data-page="sources"><span>📡</span><b>Источники</b><small>Подключённые каналы и качество</small></button>
<button data-page="opportunities"><span>✦</span><b>Анализ спроса</b><small>Какие услуги востребованы</small></button>
<button data-page="clientradar"><span>⌖</span><b>Аудит сайтов</b><small>Проверка компаний из CRM</small></button>
<button data-page="businesshunter"><span>◎</span><b>Поиск компаний</b><small>Прямые клиенты и контакты</small></button>
</div></div>
<div class="more-group"><div class="more-group-title">Рабочие инструменты</div><div class="more-grid">
<button data-page="studio"><span>✦</span><b>Radar Studio</b><small>Сайт, статьи и заявки</small></button>
<button data-page="tasks"><span>◷</span><b>Задачи</b><small>Следующие действия</small></button>
</div></div>
<div class="more-group"><div class="more-group-title">Управление</div><div class="more-grid">
<button data-page="finance"><span>₽</span><b>Финансы</b><small>Платежи и прибыль</small></button>
<button data-page="analytics"><span>⌁</span><b>Аналитика</b><small>Результаты источников и сделок</small></button>
<button data-page="settings"><span>⚙</span><b>Настройки</b><small>Фильтры и уведомления</small></button>
</div></div>
</div></section><div id="toast" class="toast hidden"></div>
<script>
let tg=null,data=null,page="home",filter="all",selected=null,search="",refreshTimer=null,orderSort="new";
let pageHistory=[];
let crmMode="pipeline",clientSearch="",mergeDraft=null;
let uiSettings={refresh:5,compact:false,motion:true,hints:true,accent:"violet"};
try{uiSettings={...uiSettings,...JSON.parse(localStorage.getItem("fr31-ui-settings")||"{}")}}catch{}
if(!uiSettings.refreshExplicit&&Number(uiSettings.refresh)===0)uiSettings.refresh=5;
const labels={new:"Новый",sent:"Отклик отправлен",replied:"Ответили",discussion:"Обсуждение",agreed:"Договорились",in_progress:"В работе",completed:"Выполнено",paid:"Оплачено",closed:"Не состоялась"};
const money=n=>new Intl.NumberFormat("ru-RU",{maximumFractionDigits:0}).format(Number(n||0))+" ₽";
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function toast(s){const el=document.getElementById("toast");el.textContent=s;el.classList.remove("hidden");setTimeout(()=>el.classList.add("hidden"),2600)}
async function waitTelegram(){for(let i=0;i<100;i++){tg=window.Telegram?.WebApp||null;if(tg){try{tg.ready();tg.expand()}catch{}if(tg.initData&&tg.initDataUnsafe?.user?.id)return tg}await new Promise(r=>setTimeout(r,150))}return tg}
async function api(action,payload={}){
 const url=action?"/api/dashboard":"/api/dashboard?fresh="+Date.now();
 let lastError;
 for(let attempt=0;attempt<(action==="studio_generate_draft"?1:2);attempt++){
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),action==="studio_generate_draft"?65000:15000);
  try{
   const response=await fetch(url,{
    method:action?"POST":"GET",
    headers:{"content-type":"application/json","X-Telegram-Init-Data":tg?.initData||"","Cache-Control":"no-cache","Pragma":"no-cache"},
    body:action?JSON.stringify({action,...payload}):undefined,
    cache:"no-store",credentials:"same-origin",signal:controller.signal
   });
   let result;
   try{result=await response.json()}
   catch{throw new Error("Сервер вернул некорректный ответ (HTTP "+response.status+").")}
   if(!response.ok||!result.ok){
    const diagnostic=[result.detail,result.code?"Код: "+result.code:""].filter(Boolean).join(" · ");
    const error=new Error([result.error||("Ошибка сервера HTTP "+response.status),diagnostic].filter(Boolean).join(" — "));
    error.status=response.status;error.code=result.code;error.canForce=!!result.canForce;
    if(response.status===400||response.status===401||response.status===403)throw error;
    lastError=error;
   }else return result;
  }catch(error){
   lastError=error;
   if(error.status===400||error.status===401||error.status===403)throw error;
  }finally{clearTimeout(timeout)}
  if(attempt===0)await new Promise(resolve=>setTimeout(resolve,900));
 }
 if(lastError?.name==="AbortError")throw new Error("Сервер не ответил за 15 секунд. Попробуй ещё раз.");
 throw lastError||new Error("Не удалось связаться с сервером.");
}
let loadPromise=null;
function dashboardCacheKey(){const id=String(tg?.initDataUnsafe?.user?.id||"");return id?"fr31-dashboard:v3:"+id:""}
function readDashboardCache(){
 try{
  const key=dashboardCacheKey(),raw=key?localStorage.getItem(key):null;
  if(!raw||raw.length>1500000)return null;
  const item=JSON.parse(raw),id=String(tg?.initDataUnsafe?.user?.id||""),age=Date.now()-Number(item?.savedAt||0),value=item?.data;
  if(item?.userId!==id||!Number.isFinite(age)||age<0||age>7*86400000||!value||value.ok!==true||!Array.isArray(value.orders)||!value.summary||!Number.isFinite(Number(value.generatedAt)))return null;
  return item;
 }catch{return null}
}
function writeDashboardCache(value){
 const key=dashboardCacheKey(),id=String(tg?.initDataUnsafe?.user?.id||"");
 if(!key||value?.ok!==true||!Array.isArray(value.orders))return;
 try{
  const raw=JSON.stringify({userId:id,savedAt:Date.now(),data:value});
  if(raw.length<=1500000)localStorage.setItem(key,raw);
  else localStorage.removeItem(key);
 }catch{try{localStorage.removeItem(key)}catch{}}
}
async function loadData(){
 if(loadPromise)return loadPromise;
 loadPromise=(async()=>{
  await waitTelegram();
  if(!tg?.initData||!tg?.initDataUnsafe?.user?.id){document.getElementById("connection").textContent="НЕТ АВТОРИЗАЦИИ";document.getElementById("updated").textContent="Ожидание данных Telegram завершено";document.getElementById("view").innerHTML='<div class="notice error"><b>Не удалось получить авторизацию Telegram.</b><p>Открой Mini App через кнопку «Открыть кабинет» в боте. Если ты уже так сделал, полностью закрой окно приложения и попробуй ещё раз.</p><button class="btn" onclick="loadData()">Повторить подключение</button></div>';return}
  const cached=readDashboardCache();
  if(cached?.data?.ok){data=cached.data;document.getElementById("connection").textContent="● КЭШ · ОБНОВЛЕНИЕ";const age=Math.max(0,Math.floor((Date.now()-Number(cached.savedAt||Date.now()))/60000));document.getElementById("updated").textContent="Сохранённые данные · "+(age<1?"только что":age+" мин. назад");render()}
  else if(data?.ok){document.getElementById("connection").textContent="● ОБНОВЛЕНИЕ";document.getElementById("updated").textContent="Запрашиваем свежие данные…"}
  else{document.getElementById("connection").textContent="● ПЕРВЫЙ ЗАПУСК";document.getElementById("updated").textContent="Загружаем кабинет с сервера…";document.getElementById("view").innerHTML='<div class="first-load"><div class="first-load-orb">✦</div><b>Подготавливаем рабочее пространство</b><span>Получаем ваши заказы, клиентов и настройки</span><div class="first-load-track"><i></i></div></div>'}
  try{const next=await api();if(!next.generatedAt||!Number.isFinite(Number(next.generatedAt)))throw new Error("Сервер вернул данные без времени обновления.");data=next;writeDashboardCache(next);document.getElementById("connection").textContent="● АКТУАЛЬНО";document.getElementById("updated").textContent="Обновлено с сервера · "+new Date(Number(data.generatedAt)).toLocaleString("ru-RU");render()}
  catch(e){const fallback=cached|| (data?.ok?{data,savedAt:Number(data.generatedAt)||Date.now()}:null);if(fallback){data=fallback.data;document.getElementById("connection").textContent="● КЭШ · ОФЛАЙН";const age=Math.max(0,Math.floor((Date.now()-Number(fallback.savedAt||Date.now()))/60000));document.getElementById("updated").textContent="Показаны сохранённые данные · "+(age<1?"меньше минуты":age+" мин.")+" · обновление не удалось";render()}else{document.getElementById("connection").textContent="ОШИБКА СЕРВЕРА";document.getElementById("updated").textContent="Не удалось получить данные";document.getElementById("view").innerHTML='<div class="notice error"><b>Не удалось загрузить кабинет.</b><p>'+esc(e.name==="AbortError"?"Сервер не ответил за 18 секунд. Проверь интернет и попробуй снова.":e.message)+'</p><button class="btn primary" onclick="loadData()">Повторить загрузку</button></div>'}}
 })();
 try{return await loadPromise}finally{loadPromise=null}
}
async function act(action,payload){try{await api(action,payload);toast("Сохранено");await loadData()}catch(e){toast(e.message)}}
function metric(title,value,hint){return '<div class="metric"><div class="label">'+title+'</div><div class="value">'+value+'</div><div class="hint">'+hint+'</div></div>'}
function scoreBand(n){return n>=80?{name:"Приоритетный",hint:"Сильное совпадение — стоит откликнуться быстро",cls:"good"}:n>=65?{name:"Перспективный",hint:"Хороший потенциал — проверь бюджет и условия",cls:"stage"}:n>=45?{name:"На проверку",hint:"Есть совпадения, но мало конкретики",cls:""}:{name:"Низкий приоритет",hint:"Слабое совпадение или недостаточно данных",cls:""}}
function orderCard(o){
 const band=scoreBand(Number(o.score)||0),fit=o.fit||{score:0,label:"Нет оценки совпадения",reasons:[]},status=labels[o.status]||o.status||"Новый",nextStep=({new:o.contactUrl?"Связаться напрямую":"Проверить контакт заказчика",saved:"Подготовить короткий отклик",replied:"Уточнить задачу и бюджет",discussion:"Согласовать объём и сроки",agreed:"Зафиксировать договорённости",in_progress:"Проверить статус выполнения",paid:"Запросить отзыв / повторный заказ",rejected:"Не тратить время — закрыть"})[o.status]||(Number(o.score)>=80?"Откликнуться сегодня":"Проверить детали перед откликом"),hasDeal=Number(o.dealAmount)>0,remaining=Math.max(0,Number(o.balance)||0),due=o.deadline?Date.parse(o.deadline):NaN,late=Number.isFinite(due)&&due<Date.now()&&!["paid","rejected"].includes(o.status);
 return '<article class="order radar-order '+(late?"radar-overdue":"")+'"><div class="radar-order-top"><div class="radar-order-title"><h4>'+esc(o.title)+'</h4><div class="radar-order-sub">'+esc(o.source||"Источник не указан")+' · '+esc(o.categoryLabel||"Без категории")+'</div></div><div class="radar-order-score"><b>'+Number(o.score||0)+'</b><span>/100</span></div></div><div class="radar-order-tags"><span class="tag '+band.cls+'">'+band.name+'</span><span class="tag">Совпадение '+Number(fit.score||0)+'%</span><span class="tag stage">'+esc(status)+'</span>'+(o.favorite?'<span class="tag">★ Избранное</span>':'')+(o.contactUrl?'<span class="tag good">Есть контакт</span>':'')+(late?'<span class="tag late">Просрочен срок</span>':o.deadline?'<span class="tag">Срок: '+esc(o.deadline)+'</span>':'')+'</div><div class="radar-next-step"><span>СЛЕДУЮЩИЙ ШАГ</span><b>'+esc(nextStep)+'</b></div><p class="desc radar-order-desc">'+esc(o.description||"Описание не указано").slice(0,260)+'</p>'+(o.clientName||hasDeal?'<div class="radar-order-context">'+(o.clientName?'<span>♙ '+esc(o.clientName)+(o.clientContact?' · '+esc(o.clientContact):'')+'</span>':'')+(hasDeal?'<span>₽ '+money(o.dealAmount)+(remaining?' · Остаток '+money(remaining):'')+'</span>':'')+'</div>':'')+'<div class="radar-order-footer"><span class="muted small">'+esc(fit.label)+(fit.reasons?.length?' · '+fit.reasons.slice(0,2).map(esc).join(" · "):'')+'</span><div class="actions"><button class="btn" onclick="toggleFavorite(\''+esc(o.id)+'\','+(!o.favorite)+')">'+(o.favorite?'★ Сохранено':'☆ В избранное')+'</button><button class="btn primary" onclick="openOrder(\''+esc(o.id)+'\')">Открыть карточку →</button></div></div></article>';
}
function chartSvg(rows){const vals=rows.map(x=>Number(x.received||0)),max=Math.max(1,...vals),w=620,h=190,p=22,step=vals.length>1?(w-p*2)/(vals.length-1):0,pts=vals.map((v,i)=>[p+i*step,h-p-(v/max)*(h-p*2)]),line=pts.map((v,i)=>(i?"L":"M")+v[0].toFixed(1)+" "+v[1].toFixed(1)).join(" "),area=line+" L "+(pts[pts.length-1]?.[0]||w-p)+" "+(h-p)+" L "+p+" "+(h-p)+" Z",months=rows.map(x=>String(x.month||"").slice(5));return '<svg class="chart-svg" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="Динамика поступлений">'+[0,1,2,3].map(i=>'<line x1="'+p+'" y1="'+(p+i*(h-p*2)/3)+'" x2="'+(w-p)+'" y2="'+(p+i*(h-p*2)/3)+'" stroke="#293341"/>').join("")+'<path d="'+area+'" fill="rgba(155,140,255,.10)"/><path d="'+line+'" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'+pts.map((v,i)=>'<circle cx="'+v[0]+'" cy="'+v[1]+'" r="4" fill="var(--accent)" stroke="#11151d" stroke-width="2"><title>'+months[i]+': '+money(vals[i])+'</title></circle>').join("")+months.map((v,i)=>'<text x="'+(pts[i]?.[0]||p)+'" y="'+(h-2)+'" fill="#778496" font-size="10" text-anchor="middle">'+esc(v)+'</text>').join("")+'</svg>'}
function home(){
 const s=data.summary||{},m=data.monthlyFinance||[],orders=Array.isArray(data.orders)?data.orders:[],leads=Array.isArray(data.leads)?data.leads:[],tasks=orders.filter(o=>o.reminder&&Number(o.reminder.dueAt)>0).sort((a,b)=>a.reminder.dueAt-b.reminder.dueAt),priority=orders.filter(o=>Number(o.score)>=65).sort((a,b)=>Number(b.score)-Number(a.score)).slice(0,4),active=orders.filter(o=>["replied","discussion","agreed","in_progress"].includes(o.status)),openLeads=leads.filter(x=>!["client","rejected"].includes(x.status)),now=Date.now(),due=tasks.filter(o=>o.reminder.dueAt<now);
 const quick=(label,target,ico)=>'<button class="quick-action" onclick="go(\''+target+'\')"><span>'+ico+'</span><b>'+label+'</b><small>Открыть пространство →</small></button>';
 const line=(title,sub,id,fn)=>'<div class="tableline"><span><b>'+esc(title)+'</b><br><span class="muted small">'+esc(sub)+'</span></span><button class="btn" onclick="'+fn+'">Открыть</button></div>';
 return '<div class="welcome home-hero"><div><div class="eyebrow">PERSONAL WORKSPACE · FREELANCE RADAR 31</div><h3>Твой рабочий центр'+(data.user?.firstName?', '+esc(data.user.firstName):'')+'</h3><p>Все важное на одном экране. Сначала возможности, затем действия и результат.</p></div><div class="welcome-mark">✦</div></div>'+
 '<div class="section"><h3>Быстрый доступ</h3><span class="muted small">Четыре основных действия</span></div><div class="quick-grid">'+quick("Найти заказы","orders","⌕")+quick("Найти компании","businesshunter","◎")+quick("Открыть CRM","crm","▦")+quick("Источники","sources","⌘")+'</div>'+'<div class="section"><h3>Текущая ситуация</h3><span class="muted small">На основе сохранённых данных</span></div><div class="grid">'+metric("Активные сделки",active.length,"В процессе работы")+metric("Потенциальные клиенты",openLeads.length,"Ещё не закрыты")+metric("Получено",money(s.received),"Фактические поступления")+metric("Ожидает оплаты",money(s.balance),"Баланс сделок")+'</div>'+
 '<div class="two home-content"><div><div class="section"><h3>🔥 Что стоит разобрать</h3><button class="btn subtle" onclick="go(\'orders\')">Все заказы →</button></div><div class="panel">'+(priority.length?priority.map(o=>line(o.title,(o.source||"Источник")+" · оценка "+(o.score||0)+"/100",o.id,"openOrder(\'"+esc(o.id)+"\')")).join(""):'<div class="empty">Перспективных заказов пока нет. Открой поиск, чтобы проверить новые возможности.</div>')+'</div><div class="section"><h3>Денежный поток</h3><button class="btn subtle" onclick="go(\'finance\')">Финансы →</button></div><div class="panel"><div class="panel-head"><div><div class="muted small">Всего получено</div><div style="font-size:22px;font-weight:750;margin-top:3px">'+money(s.received)+'</div></div><span class="tag">₽ RUB</span></div>'+(m.length?chartSvg(m):'<div class="empty">График появится после первых платежей.</div>')+'<div class="chart-legend"><span><i class="legend-dot"></i>Поступления</span><span class="muted">Учёт по месяцам</span></div></div></div>'+
 '<div><div class="section"><h3>◷ Ближайшие задачи</h3><button class="btn subtle" onclick="go(\'tasks\')">Все задачи →</button></div><div class="panel">'+(tasks.slice(0,4).length?tasks.slice(0,4).map(o=>line(o.title,(o.reminder.note||"Напоминание")+" · "+new Date(o.reminder.dueAt).toLocaleString("ru-RU"),o.id,"openOrder(\'"+esc(o.id)+"\')")).join(""):'<div class="empty">Нет активных напоминаний. Добавь следующее действие к сделке.</div>')+'</div><div class="section"><h3>⚠️ Внимание</h3></div><div class="panel">'+line("Просроченные напоминания",due.length?due.length+" требуют проверки":"Нет просроченных","tasks","go(\'tasks\')")+line("Высокий приоритет",orders.filter(o=>Number(o.score)>=80).length+" заказов с оценкой 80+","orders","go(\'orders\')")+line("Избранное",s.favorites||0+" сохранённых заказов","orders","go(\'orders\')")+'</div></div></div>'+
 '<div class="section"><h3>✦ Очередь действий на сегодня</h3><span class="muted small">Автоматически собрана из твоих сделок и лидов</span></div><div class="today-queue">'+(due.length?due.slice(0,3).map(o=>'<article class="today-item urgent"><span class="today-icon">◷</span><div class="today-copy"><b>'+esc(o.title)+'</b><small>Просрочено · '+esc(o.reminder.note||"Связаться с клиентом")+'</small></div><button class="btn" onclick="openOrder(\''+esc(o.id)+'\')">Разобрать →</button></article>').join(""):'')+(active.slice().sort((a,b)=>(Number(b.score)||0)-(Number(a.score)||0)).slice(0,2).map(o=>'<article class="today-item"><span class="today-icon">↗</span><div class="today-copy"><b>'+esc(o.title)+'</b><small>'+esc(labels[o.status]||"Активная сделка")+' · следующий шаг по клиенту</small></div><button class="btn" onclick="openOrder(\''+esc(o.id)+'\')">Продолжить →</button></article>').join(""))+(openLeads.slice().sort((a,b)=>leadScore(b).score-leadScore(a).score).slice(0,2).map(l=>'<article class="today-item lead-item"><span class="today-icon">◎</span><div class="today-copy"><b>'+esc(l.company||l.name)+'</b><small>'+esc(l.need||"Проверить потребность и подготовить предложение")+'</small></div><span class="today-score">'+leadScore(l).score+'</span><button class="btn" onclick="go(\'leads\')">CRM →</button></article>').join(""))+(!due.length&&!active.length&&!openLeads.length?'<div class="today-empty"><span>✦</span><b>Рабочий день начинается здесь</b><small>Добавь заказ или компанию — Radar соберёт следующие действия автоматически.</small><button class="btn primary" onclick="go(\'businesshunter\')">Найти клиента</button></div>':'')+'</div>'+
 '<p class="muted small home-footnote">Приоритет лидов рассчитывается по заполненности карточки, наличию сайта, контакта, описанной потребности и результатам аудита. Это ориентир, а не гарантия сделки.</p>';
}
function updateOrderSearch(value){search=value;const input=document.querySelector("#view input[placeholder=\"Поиск по заказам и источникам…\"]");const start=input?.selectionStart??String(value).length;const end=input?.selectionEnd??start;render();const next=document.querySelector("#view input[placeholder=\"Поиск по заказам и источникам…\"]");if(next){next.focus({preventScroll:true});try{next.setSelectionRange(start,end)}catch{}}}
function ordersView(){let rows=data.orders.filter(o=>filter==="all"||(filter==="favorites"?o.favorite:filter==="crm"?!!o.status:filter==="priority"?Number(o.score)>=80:filter==="promising"?Number(o.score)>=65:filter==="fit"?Number(o.fit?.score)>=70:o.category===filter));if(search)rows=rows.filter(o=>(o.title+" "+o.description+" "+o.source).toLowerCase().includes(search.toLowerCase()));rows.sort((a,b)=>orderSort==="score"?b.score-a.score:orderSort==="fit"?(Number(b.fit?.score)||0)-(Number(a.fit?.score)||0):orderSort==="old"?a.createdAt-b.createdAt:b.createdAt-a.createdAt);return '<div class="split"><input placeholder="Поиск по заказам и источникам…" value="'+esc(search)+'" oninput="updateOrderSearch(this.value)"><select style="max-width:155px" onchange="filter=this.value;render()"><option value="all">Все категории</option><option value="priority" '+(filter==="priority"?"selected":"")+'>🔥 Приоритет 80+</option><option value="promising" '+(filter==="promising"?"selected":"")+'>⭐ Перспективные 65+</option><option value="fit">🎯 Подходят мне 70%+</option><option value="sites" '+(filter==="sites"?"selected":"")+'>Сайты</option><option value="bots" '+(filter==="bots"?"selected":"")+'>Боты</option><option value="auto" '+(filter==="auto"?"selected":"")+'>Автоматизация</option><option value="crm" '+(filter==="crm"?"selected":"")+'>Моя CRM</option><option value="favorites" '+(filter==="favorites"?"selected":"")+'>Избранное</option></select></div><div class="field" style="margin-top:10px"><label>Сортировка заявок</label><select onchange="orderSort=this.value;render()"><option value="new" '+(orderSort==="new"?"selected":"")+'>Сначала новые</option><option value="score" '+(orderSort==="score"?"selected":"")+'>Сначала лучшие по оценке</option><option value="fit">Сначала подходящие мне</option><option value="old" '+(orderSort==="old"?"selected":"")+'>Сначала старые</option></select></div><div class="section"><h3>Найденные заявки</h3><span class="muted small">'+rows.length+' записей · оценка релевантности 0–100</span></div><div class="list">'+(rows.length?rows.map(orderCard).join(""):'<div class="empty">Ничего не найдено.</div>')+'</div>'}
function setCrmMode(v){if(crmMode!==v)saveNavigationSnapshot();crmMode=v;render()}
function crmView(){const salesTabs='<div class="actions" style="margin:0 0 14px"><button class="btn '+(crmMode==="pipeline"?"primary":"")+'" onclick="setCrmMode(\'pipeline\')">Сделки</button><button class="btn '+(crmMode==="clients"?"primary":"")+'" onclick="setCrmMode(\'clients\')">Клиенты</button><button class="btn '+(crmMode==="prospects"?"primary":"")+'" onclick="setCrmMode(\'prospects\')">Потенциальные клиенты</button></div>';if(crmMode==="clients")return salesTabs+clientsDirectoryView();if(crmMode==="prospects")return salesTabs+leadsView();const stages=Object.entries(labels);const current=data.orders.filter(o=>o.status);const counts=Object.fromEntries(stages.map(([k])=>[k,current.filter(o=>o.status===k).length]));const total=current.length;const urgency=o=>{const due=o.deadline?Date.parse(o.deadline):NaN;if(!Number.isFinite(due))return {text:"Без дедлайна",cls:"ok",overdue:false,today:false};const now=new Date(),d=new Date(due),today=d.getFullYear()===now.getFullYear()&&d.getMonth()===now.getMonth()&&d.getDate()===now.getDate();if(due<new Date(now.getFullYear(),now.getMonth(),now.getDate()).getTime())return {text:"Просрочено",cls:"late",overdue:true,today:false};if(today)return {text:"Дедлайн сегодня",cls:"today",overdue:false,today:true};return {text:"Срок: "+esc(o.deadline),cls:"ok",overdue:false,today:false}};const priority=o=>{const p=String(o.priority||"").toLowerCase();if(["high","urgent","высокий","срочно"].includes(p))return {text:"Высокий приоритет",cls:"hot"};if(["medium","средний"].includes(p))return {text:"Средний приоритет",cls:"medium"};if(["low","низкий"].includes(p))return {text:"Низкий приоритет",cls:"low"};if(o.score>=80)return {text:"Высокий приоритет",cls:"hot"};if(o.score>=60)return {text:"Средний приоритет",cls:"medium"};return {text:"Обычный приоритет",cls:"low"}};const moveButtons=(o,idx)=>{const prev=idx>0?stages[idx-1]:null,next=idx<stages.length-1?stages[idx+1]:null;return '<div class="actions"><button class="btn" onclick="toggleFavorite(\''+esc(o.id)+'\','+(!o.favorite)+')">'+(o.favorite?'★':'☆')+'</button>'+(prev?'<button class="btn" onclick="quickStage(\''+esc(o.id)+'\',\''+prev[0]+'\')">← '+prev[1]+'</button>':'')+(next?'<button class="btn primary" onclick="quickStage(\''+esc(o.id)+'\',\''+next[0]+'\')">'+next[1]+' →</button>':'')+'<button class="btn" onclick="openOrder(\''+esc(o.id)+'\')">Карточка</button></div>'};const columns=stages.map(([k,v],idx)=>{const rows=current.filter(o=>o.status===k);return '<section class="pipeline-col"><header class="pipeline-head"><div><b>'+v+'</b><div class="muted small">'+(idx+1)+' из 9 этапов</div></div><span class="pipeline-count">'+rows.length+'</span></header><div class="pipeline-cards">'+(rows.length?rows.map(o=>{const u=urgency(o),p=priority(o);return '<article class="pipeline-card '+(u.overdue?"overdue":u.today?"due-today":"")+' priority-'+p.cls+'"><div class="split"><b>'+esc(o.title)+'</b><span class="score">'+o.score+'</span></div><div class="priority-row"><span class="priority '+p.cls+'">'+p.text+'</span><span class="priority '+u.cls+'">'+u.text+'</span></div><p class="desc">'+esc((o.description||"Без описания").slice(0,125))+'</p><div class="pipeline-meta">'+(o.clientName?'<span>👤 '+esc(o.clientName)+'</span>':'')+(o.dealAmount?'<span>💰 '+money(o.dealAmount)+'</span>':'')+'</div>'+moveButtons(o,idx)+'</article>'}).join(""):'<div class="pipeline-empty">Нет сделок</div>')+'</div></section>'}).join("");return salesTabs+'<div class="pipeline-summary"><div><b>'+total+'</b><span>сделок в воронке</span></div><div><b>'+counts.agreed+'</b><span>договорились</span></div><div><b>'+counts.in_progress+'</b><span>в работе</span></div><div><b>'+counts.paid+'</b><span>оплачено</span></div></div><div class="pipeline-tip">Цветные метки показывают приоритет и сроки. Просроченные сделки выделены красным. Приоритет автоматически рассчитан по оценке заявки.</div><div class="pipeline">'+columns+'</div>'}
function clientsDirectoryView(){const byOrder=Object.fromEntries((data.orders||[]).map(o=>[o.id,o])),leadById=Object.fromEntries((data.leads||[]).map(l=>[l.id,l]));const all=(data.salesClients||[]).map(x=>{const orders=x.orders.map(id=>byOrder[id]).filter(Boolean).sort((a,b)=>(b.createdAt||0)-(a.createdAt||0));const leads=x.leads.map(id=>leadById[id]).filter(Boolean);return {...x,dealRows:orders,leadRows:leads,total:orders.reduce((n,o)=>n+Number(o.dealAmount||0),0),received:orders.reduce((n,o)=>n+Number(o.received||0),0)}});const q=clientSearch.trim().toLowerCase();const clients=q?all.filter(c=>[c.name,c.company,c.contact,c.phone,c.email,c.notes,...c.dealRows.map(o=>o.title),...c.leadRows.map(l=>l.name)].join(" ").toLowerCase().includes(q)):all;const total=all.reduce((n,c)=>n+c.total,0),received=all.reduce((n,c)=>n+c.received,0);return duplicatesPanel()+mergeLogPanel()+'<div class="panel" style="margin-bottom:14px"><div class="section"><h3>Новый клиент</h3><span class="muted small">Без привязки к заявке</span></div><div class="formgrid"><div class="field"><label>Имя / название *</label><input id="newClientName" placeholder="Например, Иван или ООО Ромашка"></div><div class="field"><label>Контакт</label><input id="newClientContact" placeholder="@telegram или другой контакт"></div><div class="field"><label>Телефон</label><input id="newClientPhone" placeholder="+7…"></div><div class="field"><label>Email</label><input id="newClientEmail" type="email" placeholder="mail@example.com"></div><div class="field"><label>Компания</label><input id="newClientCompany" placeholder="Название компании"></div></div><div class="field"><label>Заметки</label><textarea id="newClientNotes" placeholder="Откуда пришёл, что обсуждали, особенности…"></textarea></div><button class="btn primary" onclick="createManualClient()">＋ Добавить клиента</button></div><div class="actions" style="margin:0 0 14px"><button class="btn" onclick="crmMode=\'pipeline\';render()">Воронка сделок</button><button class="btn primary" onclick="crmMode=\'clients\';render()">Клиенты</button></div><div class="grid">'+metric("Клиентов",all.length,"Контакты, сделки и лиды в одной базе")+metric("Сделок",all.reduce((n,c)=>n+c.dealRows.length,0),"Связано с клиентами")+metric("Сумма сделок",money(total),"Договорённый бюджет")+metric("Получено",money(received),"Фактические поступления")+'</div><div class="section"><h3>База клиентов</h3><span class="muted small">'+clients.length+' найдено</span></div><div class="field"><input id="clientSearchInput" placeholder="Поиск по имени, контакту, проекту или лиду…" value="'+esc(clientSearch)+'" oninput="clientSearch=this.value;const p=this.selectionStart;render();const i=document.getElementById(\'clientSearchInput\');if(i){i.focus();i.setSelectionRange(p,p)}"></div><div class="list">'+(clients.length?clients.map(c=>{const srcName={contactbook:"Контакт",orders:"Сделки",leads:"Лиды"};return '<article class="card"><div class="split"><div><b>'+esc(c.name||"Без имени")+'</b><div class="muted small">'+esc([c.company,c.contact,c.phone,c.email].filter(Boolean).join(" · ")||"Контактные данные не указаны")+'</div></div><span class="tag">'+esc(c.sources.map(x=>srcName[x]||x).join(" · "))+'</span></div>'+(c.dealRows.length?'<div class="tableline"><span class="muted">Договорено / получено</span><b>'+money(c.total)+' / '+money(c.received)+'</b></div>':'')+'<div class="tableline"><span class="muted">Связано</span><b>'+c.dealRows.length+' сделок · '+c.leadRows.length+' лидов</b></div>'+(c.matchWarnings.length?'<div class="muted small">⚠ '+esc(c.matchWarnings.join(" · "))+'</div>':'')+(c.ambiguous?'<div class="muted small">⚠ Подходит нескольким карточкам — автоматически не привязано</div>':'')+'<div class="actions"><button class="btn primary" onclick="openSalesClient(\''+esc(c.id)+'\')">Профиль клиента</button><button class="btn" onclick="openSalesLinks(\''+esc(c.id)+'\')">Просмотр связей</button></div></article>'}).join(""):'<div class="empty">'+(all.length?"Ничего не найдено.":"Клиенты появятся здесь после добавления контакта, потенциального клиента или заполнения карточки сделки.")+'</div>')+'</div>'}
function openSalesClient(id){
 const x=(data.salesClients||[]).find(c=>c.id===id);if(!x){toast("Клиент не найден");return}
 saveNavigationSnapshot();
 const byOrder=Object.fromEntries((data.orders||[]).map(o=>[o.id,o])),leadById=Object.fromEntries((data.leads||[]).map(l=>[l.id,l]));
 const orders=x.orders.map(oid=>byOrder[oid]).filter(Boolean).sort((a,b)=>(b.createdAt||0)-(a.createdAt||0)),leads=x.leads.map(lid=>leadById[lid]).filter(Boolean);
 const name=x.name||"Клиент",contact=[x.contact,x.phone,x.email].filter(Boolean).join(" · "),total=orders.reduce((n,o)=>n+Number(o.dealAmount||0),0),received=orders.reduce((n,o)=>n+Number(o.received||0),0),expenses=orders.reduce((n,o)=>n+Number(o.expenses||0),0);
 const payments=orders.flatMap(o=>(o.payments||[]).map(p=>({...p,dealTitle:o.title,dealId:o.id}))).sort((a,b)=>(b.date||0)-(a.date||0)),history=orders.flatMap(o=>(o.history||[]).map(h=>({...h,dealTitle:o.title,dealId:o.id})) ).sort((a,b)=>(b.at||0)-(a.at||0));
 const projects=orders.map(o=>'<article class="order client-project"><div class="orderhead"><h4>'+esc(o.title)+'</h4><span class="tag">'+esc(labels[o.status]||"Без этапа")+'</span></div><div class="meta"><span class="tag">Сумма: '+money(o.dealAmount)+'</span><span class="tag">Получено: '+money(o.received)+'</span><span class="tag">Остаток: '+money(o.balance)+'</span></div><div class="actions"><button class="btn primary" onclick="openOrder(\''+esc(o.id)+'\')">Открыть сделку</button></div></article>').join("");
 const paymentRows=payments.map(p=>'<div class="tableline"><span><b>'+money(p.amount)+'</b><br><span class="muted small">'+new Date(p.date||Date.now()).toLocaleDateString("ru-RU")+' · '+esc(p.dealTitle)+' · '+esc(p.note||"Оплата")+'</span></span><button class="btn" onclick="openOrder(\''+esc(p.dealId)+'\')">Сделка</button></div>').join("");
 const historyRows=history.map(h=>'<div class="tableline"><span>'+esc(h.text)+'<br><span class="muted small">'+new Date(h.at||Date.now()).toLocaleString("ru-RU")+' · '+esc(h.dealTitle)+'</span></span><button class="btn" onclick="openOrder(\''+esc(h.dealId)+'\')">Контекст</button></div>').join("");
 const extras=orders.filter(o=>o.note||o.reminder).map(o=>'<div class="tableline"><span><b>'+esc(o.title)+'</b><br>'+(o.note?'<span class="muted small">Заметка: '+esc(o.note)+'</span><br>':'')+(o.reminder?'<span class="muted small">Напоминание: '+new Date(o.reminder.dueAt).toLocaleString("ru-RU")+' · '+esc(o.reminder.note||"")+'</span>':'')+'</span><button class="btn" onclick="openOrder(\''+esc(o.id)+'\')">Открыть</button></div>').join("");
 document.getElementById("view").innerHTML='<div class="section client-topbar"><div><div class="eyebrow">CLIENT RELATIONSHIP · '+esc(x.id)+'</div><h3>Профиль клиента</h3></div><button class="btn" onclick="crmMode=\'clients\';go(\'crm\')">← К базе</button></div><div class="client-hero"><div class="client-avatar">♙</div><div class="client-identity"><h2>'+esc(name)+'</h2><p>'+esc(contact||"Контакт не указан")+'</p><div class="meta"><span class="tag">'+orders.length+' сделок</span><span class="tag">'+leads.length+' лидов</span><span class="tag">'+esc(x.sources.map(s=>({contactbook:"Контакты",orders:"Сделки",leads:"Лиды"}[s]||s)).join(" · "))+'</span></div></div><div class="client-hero-actions">'+(x.contactId?'<button class="btn primary" onclick="openManualClient(\''+esc(x.contactId)+'\')">✎ Редактировать</button>':'')+'<button class="btn" onclick="openSalesLinks(\''+esc(x.id)+'\')">Связи</button></div></div><div class="grid client-kpis">'+metric("Сделок",orders.length,"Все проекты")+metric("Договорено",money(total),"Сумма проектов")+metric("Получено",money(received),"Фактические оплаты")+metric("Прибыль",money(received-expenses),"Поступления минус расходы")+'</div><div class="client-sections"><div class="client-main"><div class="panel"><div class="section"><h3>Проекты и сделки</h3><span class="muted small">'+orders.length+' записей</span></div><div class="list">'+(projects||'<div class="empty">Сделок пока нет. Создай или привяжи сделку к клиенту.</div>')+'</div></div><div class="panel"><div class="section"><h3>История общения</h3><span class="muted small">Записи из связанных сделок</span></div>'+(historyRows||'<div class="empty">История общения пока пуста.</div>')+'</div><div class="panel"><div class="section"><h3>История платежей</h3><span class="muted small">'+payments.length+' платежей</span></div>'+(paymentRows||'<div class="empty">Платежей пока нет.</div>')+'</div></div><div class="client-side"><div class="panel"><div class="section"><h3>Контакт и сводка</h3></div><div class="tableline"><span class="muted">Имя</span><b>'+esc(name)+'</b></div><div class="tableline"><span class="muted">Контакт</span><b>'+esc(contact||"—")+'</b></div><div class="tableline"><span class="muted">Компания</span><b>'+esc(x.company||"—")+'</b></div><div class="tableline"><span class="muted">Расходы</span><b>'+money(expenses)+'</b></div><div class="tableline"><span class="muted">Остаток по сделкам</span><b>'+money(orders.reduce((n,o)=>n+Number(o.balance||0),0))+'</b></div></div><div class="panel"><div class="section"><h3>Потенциальные заявки</h3><span class="muted small">'+leads.length+'</span></div>'+(leads.length?leads.map(l=>'<div class="tableline"><span><b>'+esc(l.name)+'</b><br><span class="muted small">'+esc(l.need||l.contact||"")+'</span></span><span class="tag">'+esc(l.status||"new")+'</span></div>').join(""):'<div class="empty">Связанных лидов нет.</div>')+'</div><div class="panel"><div class="section"><h3>Заметки и напоминания</h3></div>'+(extras||'<div class="empty">Заметок и напоминаний нет.</div>')+'</div><div class="panel"><div class="section"><h3>Управление профилем</h3></div><button class="btn" onclick="openSalesLinks(\''+esc(x.id)+'\')">Проверить связи и записи</button>'+(x.contactId?'<button class="btn primary" style="margin-top:8px" onclick="openManualClient(\''+esc(x.contactId)+'\')">Изменить контактные данные</button>':'<p class="muted small">Профиль собран из сделок и лидов. Отдельная карточка контакта пока не создана.</p>')+'</div></div></div>';
}
async function createManualClient(){const name=document.getElementById("newClientName")?.value.trim();if(!name){toast("Укажи имя клиента");return}try{await api("client_create",{name,contact:document.getElementById("newClientContact").value,phone:document.getElementById("newClientPhone").value,email:document.getElementById("newClientEmail").value,company:document.getElementById("newClientCompany").value,notes:document.getElementById("newClientNotes").value});toast("Клиент добавлен");await loadData()}catch(e){toast(e.message)}}
function clientLinkList(clientId,query=""){
const c=(data.clients||[]).find(x=>x.id===clientId);if(!c)return '<div class="empty">Карточка клиента не найдена.</div>';
const q=String(query||"").trim().toLowerCase().replace(/\s+/g," ");
const linked=data.orders.filter(o=>o.contactBookId===clientId);
const matches=data.orders.filter(o=>!o.contactBookId&&(!q||(o.title+" "+o.clientName+" "+o.clientContact).toLowerCase().includes(q))).slice(0,30);
return '<div class="panel" style="margin-top:12px"><div class="section"><h3>Связанные сделки</h3><span class="muted small">'+linked.length+' привязано</span></div>'+(linked.length?linked.map(o=>'<div class="tableline"><span><b>'+esc(o.title)+'</b><br><span class="muted small">'+esc(o.clientName||"Имя не заполнено")+' · '+esc(o.clientContact||"контакт не указан")+'</span></span><button class="btn danger" onclick="linkClientOrder(\''+esc(clientId)+'\',\''+esc(o.id)+'\',false)">Отвязать</button></div>').join(""):'<div class="empty">Пока нет привязанных сделок.</div>')+'<div class="section"><h3>Найти сделку для привязки</h3><span class="muted small">Выбирай вручную — автоматического объединения нет.</span></div><div class="field"><input id="clientOrderSearch" placeholder="Поиск по названию, имени или контакту…" value="'+esc(query)+'" oninput="document.getElementById(\'clientLinkResults\').innerHTML=clientLinkList(\''+esc(clientId)+'\',this.value)"></div><div id="clientLinkResults">'+(matches.length?matches.map(o=>'<div class="tableline"><span><b>'+esc(o.title)+'</b><br><span class="muted small">'+esc(o.clientName||"Клиент не указан")+' · '+esc(o.clientContact||"без контакта")+'</span></span><button class="btn primary" onclick="linkClientOrder(\''+esc(clientId)+'\',\''+esc(o.id)+'\',true)">Привязать</button></div>').join(""):'<div class="empty">Нет подходящих свободных сделок. Попробуй другой запрос.</div>')+'</div></div>';
}
function openManualClient(id){
const c=(data.clients||[]).find(x=>x.id===id);if(!c){toast("Клиент не найден");return}
document.getElementById("view").innerHTML='<div class="section"><h3>Карточка клиента</h3><button class="btn" onclick="crmMode=\'clients\';go(\'crm\')">← К базе клиентов</button></div><div class="panel"><div class="formgrid"><div class="field"><label>Имя / название *</label><input id="editClientName" value="'+esc(c.name)+'"></div><div class="field"><label>Контакт</label><input id="editClientContact" value="'+esc(c.contact)+'"></div><div class="field"><label>Телефон</label><input id="editClientPhone" value="'+esc(c.phone)+'"></div><div class="field"><label>Email</label><input id="editClientEmail" value="'+esc(c.email)+'"></div><div class="field"><label>Компания</label><input id="editClientCompany" value="'+esc(c.company)+'"></div></div><div class="field"><label>Заметки</label><textarea id="editClientNotes">'+esc(c.notes)+'</textarea></div><div class="actions"><button class="btn primary" onclick="updateManualClient(\''+esc(c.id)+'\')">Сохранить изменения</button><button class="btn danger" onclick="deleteManualClient(\''+esc(c.id)+'\')">Удалить клиента</button></div><p class="muted small">Создан: '+new Date(c.createdAt).toLocaleString("ru-RU")+'</p></div>'+clientLinkList(c.id);
}
async function linkClientOrder(clientId,orderId,linked){
if(linked&&!confirm("Привязать эту сделку к карточке клиента? Существующие имя, контакт, финансы и история сделки сохранятся."))return;
if(!linked&&!confirm("Отвязать сделку от карточки клиента? Данные сделки останутся без изменений."))return;
try{await api("client_link",{clientId,orderId,linked});toast(linked?"Сделка привязана":"Сделка отвязана");await loadData();openManualClient(clientId)}catch(e){toast(e.message)}
}
async function updateManualClient(id){const name=document.getElementById("editClientName").value.trim();if(!name){toast("Укажи имя клиента");return}try{await api("client_update",{clientId:id,name,contact:document.getElementById("editClientContact").value,phone:document.getElementById("editClientPhone").value,email:document.getElementById("editClientEmail").value,company:document.getElementById("editClientCompany").value,notes:document.getElementById("editClientNotes").value});toast("Изменения сохранены");await loadData();openManualClient(id)}catch(e){toast(e.message)}}
async function deleteManualClient(id){if(!confirm("Удалить карточку клиента? Связанные сделки не затронутся."))return;try{await api("client_delete",{clientId:id});toast("Клиент удалён");crmMode="clients";go("crm")}catch(e){toast(e.message)}}
function keyLabel(k){const i=k.indexOf(":"),t=k.slice(0,i),v=k.slice(i+1);if(t==="email")return v;if(t==="telegram")return "@"+v;if(t==="phone")return v[0]==="+"?v:"+7 "+v.slice(0,3)+" "+v.slice(3,6)+"-"+v.slice(6,8)+"-"+v.slice(8);return k}
function mergeMemberLine(m){return esc([m.company,m.contact,m.phone,m.email].filter(Boolean).join(" · ")||"Контакты не указаны")}
function duplicatesPanel(){
const d=data.duplicates||{strong:[],weak:[],totals:{}},t=d.totals||{};
const groupCard=(g,i,kind)=>'<article class="card"><div class="split"><b>'+(kind==="strong"?"Общие контакты":"Одинаковое имя")+' · '+g.members.length+' карточки</b><span class="tag">'+(kind==="strong"?"Можно проверить и объединить":"Только для проверки")+'</span></div>'
+(g.sharedKeys&&g.sharedKeys.length?'<div class="muted small">Совпадает: '+esc(g.sharedKeys.map(keyLabel).join(", "))+'</div>':'<div class="muted small">'+esc(g.reason)+'. Контакты не совпадают — возможно, это разные люди.</div>')
+(g.nameMismatch?'<div class="muted small">⚠ Имена различаются — убедись, что это один человек.</div>':'')
+(g.transitive?'<div class="muted small">⚠ Не у всех карточек есть общий контакт напрямую — сверь вручную.</div>':'')
+(g.tooLarge?'<div class="muted small">⚠ Карточек много: за один раз объединяется не больше 6 — остальные сними галочкой.</div>':'')
+g.members.map(m=>'<div class="tableline"><span><b>'+esc(m.name||"Без имени")+'</b><br><span class="muted small">'+mergeMemberLine(m)+'</span></span><span class="tag">'+m.orderCount+' сделок</span></div>').join("")
+'<div class="actions"><button class="btn primary" onclick="startMerge(\''+kind+'\','+i+')">Подготовить объединение</button></div></article>';
const amb=(data.ambiguousLinks||[]).slice(0,5).map(a=>'<div class="tableline"><span><b>'+esc(a.label||a.id)+'</b><br><span class="muted small">'+(a.kind==="order"?"Сделка":"Потенциальный клиент")+' подходит нескольким карточкам ('+a.candidates.length+') — автоматически не привязана</span></span></div>').join("");
return '<div class="panel" style="margin-bottom:14px"><div class="section"><h3>Проверка дублей</h3><span class="muted small">'+(t.clients||0)+' карточек · групп с общими контактами: '+d.strong.length+'</span></div><p class="muted small">Дубли ищутся только по email, Telegram и телефону — не по имени. Ничего не объединяется автоматически: сначала предпросмотр, потом твоё подтверждение. Объединение можно откатить.</p>'
+(d.strong.length?d.strong.slice(0,10).map((g,i)=>groupCard(g,i,"strong")).join(""):'<div class="empty">Дублей с общими контактами не найдено.</div>')
+(d.weak.length?'<div class="section"><h3>Похожие имена</h3><span class="muted small">'+d.weak.length+' · без общих контактов</span></div>'+d.weak.slice(0,5).map((g,i)=>groupCard(g,i,"weak")).join(""):"")
+(amb?'<div class="section"><h3>Неоднозначные совпадения</h3><span class="muted small">Привяжи вручную в карточке клиента</span></div>'+amb:"")
+'</div>'}
function mergeLogPanel(){
const log=data.mergeLog||[];if(!log.length)return "";
const st={applied:"Объединено",rolled_back:"Откачено",applying:"Не завершено",failed:"Ошибка"};
return '<div class="panel" style="margin-bottom:14px"><div class="section"><h3>Журнал объединений</h3><span class="muted small">'+log.length+' последних операций</span></div>'+log.map(x=>{const names=x.mergedNames||[];return '<div class="tableline"><span><b>'+esc(x.primaryName||"Без имени")+'</b> ← '+esc(names.join(", "))+(x.count>names.length?' и ещё '+(x.count-names.length):'')+'<br><span class="muted small">'+new Date(x.at).toLocaleString("ru-RU")+' · '+(st[x.status]||esc(x.status))+' · перепривязано сделок: '+Number(x.relinked||0)+'</span></span>'+(x.status==="rolled_back"?'':'<button class="btn danger" onclick="rollbackMergeOp(\''+esc(x.opId)+'\')">Откатить</button>')+'</div>'}).join("")+'</div>'}
async function startMerge(kind,i){const g=((data.duplicates||{})[kind]||[])[i];if(!g)return;mergeDraft={group:g,primaryId:g.suggestedPrimaryId,include:Object.fromEntries(g.members.map(m=>[m.id,true])),preview:null,mergeIds:[],error:""};await refreshMergePreview()}
async function refreshMergePreview(){const d=mergeDraft;if(!d)return;const ids=d.group.members.map(m=>m.id).filter(id=>id!==d.primaryId&&d.include[id]);d.mergeIds=ids;if(!ids.length){d.preview=null;d.error="Выбери хотя бы одну карточку для объединения.";renderMergePlan();return}try{d.preview=await api("client_merge_preview",{primaryId:d.primaryId,mergeIds:ids});d.error=""}catch(e){d.preview=null;d.error=e.message}renderMergePlan()}
function mergeSetPrimary(id){if(!mergeDraft)return;mergeDraft.primaryId=id;refreshMergePreview()}
function mergeSetInclude(id,on){if(!mergeDraft)return;mergeDraft.include[id]=!!on;refreshMergePreview()}
function mergeUpdateButton(){const d=mergeDraft,btn=document.getElementById("mergeApplyBtn");if(!d||!d.preview||!btn)return;const ok=!!document.getElementById("mergeConfirm")?.checked&&(!d.preview.needsOverride||!!document.getElementById("mergeOverride")?.checked);btn.disabled=!ok}
function closeMerge(){mergeDraft=null;crmMode="clients";go("crm")}
function renderMergePlan(){
const d=mergeDraft;if(!d)return;const p=d.preview;
const members=d.group.members.map(m=>'<div class="tableline"><span><label style="display:flex;gap:8px;align-items:flex-start;cursor:pointer"><input type="radio" name="mergePrimary" style="width:auto;margin-top:3px" '+(m.id===d.primaryId?"checked":"")+' onchange="mergeSetPrimary(\''+esc(m.id)+'\')"><span><b>'+esc(m.name||"Без имени")+'</b>'+(m.id===d.primaryId?' <span class="tag">основная</span>':'')+'<br><span class="muted small">'+mergeMemberLine(m)+' · сделок: '+m.orderCount+'</span></span></label></span>'+(m.id===d.primaryId?'':'<label class="muted small" style="display:flex;gap:6px;align-items:center;cursor:pointer"><input type="checkbox" style="width:auto" '+(d.include[m.id]?"checked":"")+' onchange="mergeSetInclude(\''+esc(m.id)+'\',this.checked)">объединить</label>')+'</div>').join("");
let body="";
if(d.error)body='<div class="notice error">'+esc(d.error)+'</div>';
else if(p){
const fields=[["name","Имя"],["company","Компания"],["contact","Контакт"],["phone","Телефон"],["email","Email"]];
const rows=fields.map(([k,label])=>{const before=String(p.primary[k]||""),after=String(p.merged[k]||"");return '<div class="tableline"><span class="muted">'+label+'</span><span style="text-align:right"><b>'+esc(after||"—")+'</b>'+(after!==before?' <span class="tag">добавлено из другой карточки</span>':'')+'</span></div>'}).join("");
const fieldName={name:"Имя",company:"Компания",contact:"Контакт",phone:"Телефон",email:"Email"};
const conflicts=(p.conflicts||[]).map(c=>'<div class="muted small" style="margin:4px 0">• '+fieldName[c.field]+' «'+esc(c.value)+'» из карточки «'+esc(c.fromName||"без имени")+'» сохранится '+(c.preservedAs==="extraContacts"?"как дополнительный контакт":"в заметках")+'; основное значение: «'+esc(c.kept)+'»</div>').join("");
const orderById=Object.fromEntries((data.orders||[]).map(o=>[o.id,o]));
const relink=(p.relink||[]).slice(0,8).map(r=>'<div class="muted small" style="margin:4px 0">• '+esc(orderById[r.orderId]?.title||"Сделка "+r.orderId)+'</div>').join("");
const warns=[];
if(p.needsOverride)warns.push("У части выбранных карточек нет общих контактов с остальными. Скорее всего, это разные клиенты.");
if(p.transitive)warns.push("Не у каждой пары карточек есть прямой общий контакт — сверь данные вручную.");
if(p.nameMismatch)warns.push("Имена в карточках различаются.");
if(p.notesTruncated)warns.push("Объединённые заметки длиннее 2000 символов и будут обрезаны. Полный текст останется в архивной карточке и в журнале.");
if(p.extraDropped)warns.push("Дополнительных контактов больше 20: часть не сохранится в основной карточке, но останется в архивной.");
body='<div class="panel" style="margin-top:12px"><div class="section"><h3>Результат объединения</h3><span class="muted small">основная карточка получит данные ниже</span></div>'+rows+(conflicts?'<div class="section"><h3>Различающиеся значения</h3></div>'+conflicts:'')+'<div class="section"><h3>Сделки</h3><span class="muted small">перепривяжется: '+(p.relink||[]).length+'</span></div>'+(relink||'<div class="muted small">Привязанных сделок нет.</div>')+(warns.length?'<div class="notice" style="margin-top:12px;text-align:left">'+warns.map(w=>'⚠ '+esc(w)).join("<br>")+'</div>':'')+'<p class="muted small" style="margin-top:12px">Остальные карточки не удаляются: они уходят в архив и скрываются из списков. Все исходные данные сохраняются в журнале, объединение можно откатить.</p>'+(p.needsOverride?'<label class="muted small" style="display:flex;gap:8px;align-items:flex-start;margin:8px 0;cursor:pointer"><input type="checkbox" id="mergeOverride" style="width:auto;margin-top:2px" onchange="mergeUpdateButton()">Общих контактов нет, но я проверил: это один и тот же клиент</label>':'')+'<label class="muted small" style="display:flex;gap:8px;align-items:flex-start;margin:8px 0;cursor:pointer"><input type="checkbox" id="mergeConfirm" style="width:auto;margin-top:2px" onchange="mergeUpdateButton()">Я проверил данные и подтверждаю объединение</label><div class="actions"><button class="btn primary" id="mergeApplyBtn" disabled onclick="applyMergeNow()">Объединить</button><button class="btn" onclick="closeMerge()">Отмена</button></div></div>'}
document.getElementById("view").innerHTML='<div class="section"><h3>Объединение дублей</h3><button class="btn" onclick="closeMerge()">← К клиентам</button></div><div class="panel"><div class="section"><h3>Карточки</h3><span class="muted small">выбери основную и те, что объединить</span></div>'+members+'</div>'+body}
async function applyMergeNow(){
const d=mergeDraft;if(!d||!d.preview)return;
if(!document.getElementById("mergeConfirm")?.checked){toast("Подтверди, что проверил данные");return}
const override=!!document.getElementById("mergeOverride")?.checked;
if(d.preview.needsOverride&&!override){toast("Подтверди объединение карточек без общих контактов");return}
const btn=document.getElementById("mergeApplyBtn");if(btn)btn.disabled=true;
try{await api("client_merge_apply",{primaryId:d.primaryId,mergeIds:d.mergeIds,previewToken:d.preview.previewToken,confirm:true,override});mergeDraft=null;toast("Карточки объединены. Откат доступен в журнале.");crmMode="clients";await loadData();go("crm")}
catch(e){toast(e.message);if(e.code==="stale")await refreshMergePreview();else if(btn)btn.disabled=false}}
async function rollbackMergeOp(opId,force){
if(!force&&!confirm("Откатить объединение? Карточки вернутся к состоянию до объединения, привязки сделок восстановятся."))return;
try{const r=await api("client_merge_rollback",{opId,force:!!force});toast("Объединение откачено"+(r.skippedLinks?" · привязок пропущено (менялись вручную): "+r.skippedLinks:""));crmMode="clients";await loadData();go("crm")}
catch(e){if(e.canForce&&confirm(e.message+"\n\nВсё равно откатить?"))return rollbackMergeOp(opId,true);toast(e.message)}}
function openSalesLinks(id){
const x=(data.salesClients||[]).find(s=>s.id===id);if(!x){toast("Запись не найдена");return}
const orderById=Object.fromEntries((data.orders||[]).map(o=>[o.id,o])),leadById=Object.fromEntries((data.leads||[]).map(l=>[l.id,l]));
const via={explicit:"привязано вручную",contact:"совпал контакт",self:"отдельная запись"};
const rows=x.links.map(l=>{const rec=l.kind==="order"?orderById[l.id]:leadById[l.id];const title=rec?(l.kind==="order"?rec.title:rec.name):l.id;return '<div class="tableline"><span><b>'+esc(title)+'</b><br><span class="muted small">'+(l.kind==="order"?"Сделка":"Потенциальный клиент")+' · '+(via[l.via]||esc(l.via))+(l.key?' · '+esc(keyLabel(l.key)):'')+'</span></span></div>'}).join("");
const amb=(data.ambiguousLinks||[]).filter(a=>a.candidates.includes(id)).map(a=>'<div class="muted small" style="margin:4px 0">⚠ '+(a.kind==="order"?"Сделка":"Лид")+' «'+esc(a.label||a.id)+'» подходит ещё нескольким карточкам и автоматически не привязана</div>').join("");
document.getElementById("view").innerHTML='<div class="section"><h3>Связи клиента</h3><button class="btn" onclick="crmMode=\'clients\';go(\'crm\')">← К клиентам</button></div><div class="panel"><div class="split"><b>'+esc(x.name||"Без имени")+'</b><span class="tag">'+esc(x.sources.join(" · "))+'</span></div><div class="muted small">'+esc([x.company,x.contact,x.phone,x.email].filter(Boolean).join(" · ")||"Контактные данные не указаны")+'</div>'+(x.keys.length?'<div class="meta" style="margin-top:8px">'+x.keys.map(k=>'<span class="tag">'+esc(keyLabel(k))+'</span>').join("")+'</div>':'<div class="muted small" style="margin-top:8px">Нет email, Telegram или телефона — автоматически связать нельзя.</div>')+'</div><div class="panel" style="margin-top:12px"><div class="section"><h3>Связанные записи</h3><span class="muted small">'+x.links.length+'</span></div>'+(rows||'<div class="empty">Связанных сделок и лидов нет.</div>')+amb+(x.contactId?'<div class="actions"><button class="btn primary" onclick="openManualClient(\''+esc(x.contactId)+'\')">Открыть карточку клиента</button></div>':'')+'</div>'}
function csvDownload(filename,rows){const csv='\uFEFF'+rows.map(row=>row.map(v=>'"'+String(v??'').replace(/"/g,'""')+'"').join(';')).join('\r\n');const blob=new Blob([csv],{type:'text/csv;charset=utf-8;'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url)}function exportDealsCSV(){const rows=[['Сделка','Клиент','Контакт','Этап','Сумма сделки, ₽','Получено, ₽','Расходы, ₽','Остаток, ₽','Прибыль, ₽']];data.orders.filter(o=>o.status||o.dealAmount||o.received||o.expenses).forEach(o=>rows.push([o.title,o.clientName,o.clientContact,labels[o.status]||o.status||'',o.dealAmount||0,o.received||0,o.expenses||0,o.balance||0,o.profit||0]));csvDownload('freelance-radar-deals.csv',rows)}function exportPaymentsCSV(){const rows=[['Сделка','Клиент','Сумма платежа, ₽','Дата','Комментарий']];data.orders.forEach(o=>(o.payments||[]).forEach(p=>rows.push([o.title,o.clientName,p.amount||0,p.date?new Date(p.date).toLocaleDateString('ru-RU'):'',p.note||''])));csvDownload('freelance-radar-payments.csv',rows)}function financeView(){const rows=data.orders.filter(o=>o.dealAmount||o.received||o.expenses),months=data.monthlyFinance||[];return '<div class="section"><h3>Экспорт данных</h3><div class="actions"><button class="btn primary" onclick="exportDealsCSV()">Скачать сделки CSV</button><button class="btn" onclick="exportPaymentsCSV()">Скачать платежи CSV</button></div><span class="muted small">Файлы откроются в Excel или Google Таблицах.</span></div><div class="grid">'+metric("Договорено",money(data.summary.dealAmount),"Сумма сделок")+metric("Получено",money(data.summary.received),"Фактические поступления")+metric("Расходы",money(data.summary.expenses),"Затраты по проектам")+metric("Прибыль",money(data.summary.profit),"Поступления минус затраты")+metric("Ожидаемая прибыль",money(data.summary.expectedProfit),"Если все сделки будут оплачены")+'</div><div class="section"><h3>Отчёт по месяцам</h3><span class="muted small">Поступления по дате платежа; расходы по дате последнего сохранения финансов сделки</span></div><div class="panel">'+(months.length?months.slice().reverse().map(m=>'<div class="tableline"><span><b>'+esc(m.month)+'</b><br><span class="muted small">'+m.payments+' платежей</span></span><span style="text-align:right"><b>+'+money(m.received)+'</b><br><span class="muted small">Расходы '+money(m.expenses)+' · прибыль '+money(m.received-m.expenses)+'</span></span></div>').join(""):'<div class="empty">Помесячная статистика появится после добавления платежей и расходов.</div>')+'</div><div class="section"><h3>Финансы по сделкам</h3><span class="muted small">'+rows.length+' с заполненными суммами</span></div><div class="panel">'+(rows.length?rows.map(o=>'<div class="tableline"><span><b>'+esc(o.title)+'</b><br><span class="muted small">Получено '+money(o.received)+' · расходы '+money(o.expenses)+'</span></span><span style="text-align:right"><b>'+money(o.dealAmount)+'</b><br><span class="muted small">Остаток '+money(o.balance)+'</span><br><button class="btn" onclick="openOrder(\''+esc(o.id)+'\')">Изменить</button></span></div>').join(""):'<div class="empty">Заполни финансовые данные в карточке сделки — здесь появится отчёт.</div>')+'</div>'}
function tasksView(){const rows=data.orders.filter(o=>o.reminder).sort((a,b)=>a.reminder.dueAt-b.reminder.dueAt);return '<div class="section"><h3>Напоминания по клиентам</h3><span class="muted small">'+rows.length+' активных</span></div><div class="list">'+(rows.length?rows.map(o=>'<div class="card"><div class="split"><b>'+esc(o.title)+'</b><span class="tag">'+new Date(o.reminder.dueAt).toLocaleString("ru-RU")+'</span></div><p class="desc">'+esc(o.reminder.note)+'</p><button class="btn primary" onclick="openOrder(\''+esc(o.id)+'\')">Открыть сделку</button></div>').join(""):'<div class="empty">Активных напоминаний нет. Добавь напоминание в карточке сделки.</div>')+'</div>'}
function sourcesView(){
 const cfg=data.sources||{},paused=cfg.paused||[],quality=data.sourceQuality||[];
 const rss=cfg.rss||[],channels=cfg.channels||[];
 const activeRss=rss.filter(x=>!paused.includes("rss:"+x)),stoppedRss=rss.filter(x=>paused.includes("rss:"+x));
 const activeTg=channels.filter(x=>!paused.includes("channel:"+x)),stoppedTg=channels.filter(x=>paused.includes("channel:"+x));
 const health=(data.sourceStatuses||[]).find(x=>x.key==="api:openradar")?.health;
 const status=health?.status==="up"?["Работает","good"]:health?.status==="down"?["Ошибка","bad"]:health?.status==="warning"?["Нестабильно","warn"]:["Ожидает проверки","neutral"];
 const checked=health?.lastChecked?"Проверено: "+new Date(health.lastChecked).toLocaleString("ru-RU"):"Проверка запустится по расписанию.";
 const card=(type,value,stopped)=>'<article class="source-manager-card"><div class="source-manager-icon">'+(type==="channel"?"✈":"◉")+'</div><div class="source-manager-info"><b>'+(type==="channel"?"Telegram · @"+esc(value):"RSS / Atom")+'</b><span>'+(type==="channel"?"Публичная лента Telegram":esc(value))+'</span><small>'+(stopped?"Приостановлен":"Включён в автоматический сбор")+'</small></div><div class="source-manager-actions">'+(type==="channel"?'<button class="btn" onclick="editTelegramChannel(\''+esc(value)+'\')">Изменить</button>':'')+(stopped?'<button class="btn" onclick="sourceAction(\'source_resume\',\''+type+'\',\''+esc(value)+'\')">Включить</button>':'<button class="btn" onclick="sourceAction(\'source_pause\',\''+type+'\',\''+esc(value)+'\')">Пауза</button>')+'<button class="btn danger" onclick="sourceAction(\'source_delete\',\''+type+'\',\''+esc(value)+'\')">Удалить</button></div></article>';
 const empty=label=>'<div class="source-empty compact"><p>'+label+'</p></div>';
 return '<section class="sources-hero"><div class="sources-eyebrow">ЦЕНТР ИСТОЧНИКОВ</div><div class="sources-hero-row"><div><h3>Все источники в одном месте</h3><p>Основной поиск, публичные Telegram-каналы и RSS-ленты управляются отдельно. Для каждого доступны пауза и удаление.</p></div><div class="sources-orb">◎</div></div><div class="sources-main-status"><span class="source-status-pill '+status[1]+'">'+status[0]+'</span><span>'+esc(checked)+'</span></div></section>'+
 '<div class="sources-stats">'+metric("Основной поиск","1","OpenRadar · встроен")+metric("Telegram",activeTg.length,"Активные каналы")+metric("RSS / Atom",activeRss.length,"Активные ленты")+'</div>'+
 '<section class="source-primary-card"><div class="source-primary-top"><div class="source-primary-icon">◎</div><div class="source-primary-copy"><div class="split"><h3>OpenRadar · основной поиск</h3><span class="source-status-pill '+status[1]+'">'+status[0]+'</span></div><p>Публичный каталог заказов. Автосбор каждые 15 минут; фильтры отсеивают вакансии, саморекламу и дубли.</p></div></div><div class="source-primary-meta"><span>Каждые 15 минут</span><span>Антидубли</span><span>Фильтр IT-задач</span></div><div class="source-primary-foot"><span>'+esc(checked)+'</span><a href="https://openradar.fun/catalog/zakazy-na-razrabotku" target="_blank" rel="noopener">Открыть каталог</a></div><p class="source-disclaimer">Гостевой доступ может показывать публикации с задержкой и скрывать контакты.</p></section>'+
 '<section class="source-manager-section"><div class="sources-section-head"><div><h3>Telegram-каналы</h3><p>Сканируются публичные каналы с открытой лентой. Закрытые чаты и Telegram-боты по одному username недоступны.</p></div><span class="source-count">'+activeTg.length+' активных</span></div><div class="source-manager-list">'+(activeTg.length?activeTg.map(x=>card("channel",x,false)).join(""):empty("Telegram-каналы ещё не добавлены. Добавь публичный канал по username, например @название."))+(stoppedTg.length?'<details class="source-paused-list"><summary>Приостановленные · '+stoppedTg.length+'</summary>'+stoppedTg.map(x=>card("channel",x,true)).join("")+'</details>':'')+'</div></section>'+
 '<section class="source-manager-section"><div class="sources-section-head"><div><h3>RSS / Atom</h3><p>Публичные ленты сайтов и сообществ.</p></div><span class="source-count">'+activeRss.length+' активных</span></div><div class="source-manager-list">'+(activeRss.length?activeRss.map(x=>card("rss",x,false)).join(""):empty("RSS/Atom-ленты ещё не добавлены."))+(stoppedRss.length?'<details class="source-paused-list"><summary>Приостановленные · '+stoppedRss.length+'</summary>'+stoppedRss.map(x=>card("rss",x,true)).join("")+'</details>':'')+'</div></section>'+
 '<section class="source-add-card"><div class="source-add-head"><div class="source-add-icon">＋</div><div><b>Добавить источник</b><p>Выбери тип и укажи публичный адрес или username.</p></div></div><div class="source-add-form"><select id="sourceType"><option value="channel">Telegram-канал</option><option value="rss">RSS / Atom</option></select><input id="sourceValue" type="text" placeholder="@username канала" autocomplete="off"><button class="btn primary" onclick="addSource()">Добавить</button></div><small>Telegram: username публичного канала. RSS: полный адрес ленты.</small></section>'+
 '<section class="source-quality-card"><div class="split"><h3>Качество источников</h3><span class="muted small">По поступившим заявкам</span></div>'+(quality.length?quality.slice(0,8).map(x=>'<div class="barrow"><span>'+esc(x.name)+'</span><div class="bar"><i style="width:'+Math.min(100,x.rate)+'%"></i></div><b>'+x.rate+'%</b></div>').join(""):empty("Статистика появится после поступления заявок."))+'</section>';
}
async function addRecommendedSource(value){try{const result=await api("source_add",{type:"channel",value});if(!result.sources)throw new Error("Сервер не вернул список источников");data.sources=result.sources;writeDashboardCache(data);render();toast("Источник подключён: @"+value)}catch(e){toast(e.message)}}
function analyticsView(){const q=data.sourceQuality||[],m=data.monthlyFinance||[],s=data.summary;return '<div class="grid">'+metric("Всего найдено",s.totalOrders,"Все заявки в базе")+metric("В CRM",s.crmCount,s.totalOrders?Math.round(s.crmCount/s.totalOrders*100)+"% от общего числа":"0%")+metric("Средний чек",s.crmCount?money(s.dealAmount/s.crmCount):"—","По сделкам в CRM")+metric("Ожидаемая прибыль",money(s.expectedProfit),"Если все сделки будут оплачены")+'</div><div class="two"><div><div class="section"><h3>Динамика поступлений</h3><span class="muted small">по месяцам</span></div><div class="panel">'+(m.length?chartSvg(m):'<div class="empty">Недостаточно данных для графика.</div>')+'</div></div><div><div class="section"><h3>Структура CRM</h3><span class="muted small">текущие этапы</span></div><div class="panel bars">'+Object.entries(labels).map(([k,v])=>'<div class="barrow"><span>'+v+'</span><div class="bar"><i style="width:'+((data.stages[k]||0)/Math.max(1,...Object.values(data.stages))*100)+'%"></i></div><b>'+(data.stages[k]||0)+'</b></div>').join("")+'</div></div></div><div class="section"><h3>Эффективность источников</h3><span class="muted small">доля перспективных заявок</span></div><div class="panel bars">'+(q.length?q.map(x=>'<div class="barrow" style="grid-template-columns:minmax(100px,1fr) minmax(80px,2fr) 38px"><span>'+esc(x.name)+'</span><div class="bar"><i style="width:'+Math.min(100,x.rate)+'%"></i></div><b>'+x.rate+'%</b></div>').join(""):'<div class="empty">Статистика накопится после новых заказов.</div>')+'</div><div class="section"><h3>Финансовая сводка</h3><span class="muted small">все сделки</span></div><div class="panel"><div class="tableline"><span class="muted">Получено</span><b>'+money(s.received)+'</b></div><div class="tableline"><span class="muted">Расходы</span><b>'+money(s.expenses)+'</b></div><div class="tableline"><span class="muted">Чистая прибыль</span><b>'+money(s.profit)+'</b></div><div class="tableline"><span class="muted">Остаток к оплате</span><b>'+money(s.balance)+'</b></div></div>'}
async function backupExport(){try{const result=await api("backup_export");const blob=new Blob([JSON.stringify(result.backup,null,2)],{type:"application/json;charset=utf-8"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="freelance-radar-backup-"+new Date().toISOString().slice(0,10)+".json";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);toast("Резервная копия скачана")}catch(e){toast(e.message)}}
async function backupImport(input){const file=input.files&&input.files[0];if(!file)return;if(file.size>8*1024*1024){toast("Файл больше 8 МБ");input.value="";return}try{const backup=JSON.parse(await file.text());if(!confirm("Восстановить данные из этой копии? Существующие записи с теми же ID будут обновлены. Остальные записи останутся."))return;const result=await api("backup_restore",{backup});toast("Восстановлено записей: "+result.restored);await loadData()}catch(e){toast(e.message||"Не удалось прочитать резервную копию")}finally{input.value=""}}
function saveUiSettings(){try{localStorage.setItem("fr31-ui-settings",JSON.stringify(uiSettings))}catch{}applyUiSettings();toast("Настройки интерфейса сохранены")}
function applyUiSettings(){document.body.classList.toggle("compact",!!uiSettings.compact);document.body.classList.toggle("reduce-motion",!uiSettings.motion);document.body.classList.toggle("hide-hints",!uiSettings.hints);const colors={violet:"#9b8cff",blue:"#78a9f5",mint:"#65cdb0",amber:"#d9ad70"},c=colors[uiSettings.accent]||colors.violet;document.documentElement.style.setProperty("--accent",c);document.documentElement.style.setProperty("--accentSoft",c+"22");if(refreshTimer)clearInterval(refreshTimer);refreshTimer=null;if(Number(uiSettings.refresh)>0)refreshTimer=setInterval(()=>{if(!document.hidden&&tg?.initData)loadData()},Number(uiSettings.refresh)*60000)}
function setUi(key,value){uiSettings[key]=value;if(key==="refresh")uiSettings.refreshExplicit=true;saveUiSettings();render()}
function resetUiSettings(){if(!confirm("Вернуть стандартные настройки интерфейса?"))return;uiSettings={refresh:5,refreshExplicit:false,compact:false,motion:true,hints:true,accent:"violet"};saveUiSettings();render()}
function settingsView(){const colors=[["violet","Фиолетовый","#9b8cff"],["blue","Синий","#78a9f5"],["mint","Мятный","#65cdb0"],["amber","Песочный","#d9ad70"]];return '<div class="welcome"><div><h3>Настрой рабочее пространство</h3><p>Внешний вид, обновление данных и безопасность кабинета.</p></div><div class="welcome-mark">⚙</div></div><div class="settings-grid"><div class="panel"><h3>Внешний вид</h3><div class="setting-row"><div><div class="setting-title">Компактный режим</div><div class="setting-help">Меньше отступы, больше информации на экране.</div></div><input class="switch" type="checkbox" '+(uiSettings.compact?'checked':'')+' onchange="setUi(&quot;compact&quot;,this.checked)"></div><div class="setting-row"><div><div class="setting-title">Плавные эффекты</div><div class="setting-help">Анимации переходов и интерактивных элементов.</div></div><input class="switch" type="checkbox" '+(uiSettings.motion?'checked':'')+' onchange="setUi(&quot;motion&quot;,this.checked)"></div><div class="setting-row"><div><div class="setting-title">Подсказки</div><div class="setting-help">Пояснения в пустых состояниях.</div></div><input class="switch" type="checkbox" '+(uiSettings.hints?'checked':'')+' onchange="setUi(&quot;hints&quot;,this.checked)"></div><div class="field"><label>Цвет акцента</label><div class="segmented">'+colors.map(c=>'<button class="'+(uiSettings.accent===c[0]?'active':'')+'" onclick="setUi(&quot;accent&quot;,&quot;'+c[0]+'&quot;)"><i class="color-dot" style="background:'+c[2]+'"></i>'+c[1]+'</button>').join("")+'</div></div></div><div class="panel"><h3>Обновление данных</h3><div class="setting-row"><div><div class="setting-title">Автообновление кабинета</div><div class="setting-help">Загружать новые заказы и изменения CRM.</div></div><select style="width:118px" onchange="setUi(&quot;refresh&quot;,Number(this.value))"><option value="0" '+(Number(uiSettings.refresh)===0?'selected':'')+'>Выкл.</option><option value="1" '+(Number(uiSettings.refresh)===1?'selected':'')+'>1 мин</option><option value="5" '+(Number(uiSettings.refresh)===5?'selected':'')+'>5 мин</option><option value="15" '+(Number(uiSettings.refresh)===15?'selected':'')+'>15 мин</option><option value="30" '+(Number(uiSettings.refresh)===30?'selected':'')+'>30 мин</option></select></div><div class="setting-row"><div><div class="setting-title">Ручное обновление</div><div class="setting-help">Загрузить свежие данные сейчас.</div></div><button class="btn" onclick="loadData()">Обновить</button></div><div class="setting-row"><div><div class="setting-title">Сбросить настройки интерфейса</div><div class="setting-help">Вернуть стандартный вид и отключить автообновление.</div></div><button class="btn" onclick="resetUiSettings()">Сбросить</button></div><p class="muted small">Параметры внешнего вида сохраняются в этом браузере на устройстве.</p></div><div class="panel"><h3>Уведомления радара</h3><p class="desc">Порог оценки заявки для отдельного уведомления в Telegram. Остальные подходящие заявки остаются в общей ленте.</p><div class="panel" style="margin:12px 0;padding:12px;background:var(--panel2)"><h4>Какие направления отслеживать</h4><p class="muted small">Отключённые направления не будут присылать отдельные уведомления. Заявки останутся в общей ленте.</p><div class="setting-row"><label><input type="checkbox" id="radarSites" '+((data.settings.categories||["sites","bots","auto"]).includes("sites")?'checked':'')+'> 🌐 Создание и доработка сайтов</label></div><div class="setting-row"><label><input type="checkbox" id="radarBots" '+((data.settings.categories||["sites","bots","auto"]).includes("bots")?'checked':'')+'> 🤖 Telegram-боты и Mini Apps</label></div><div class="setting-row"><label><input type="checkbox" id="radarAuto" '+((data.settings.categories||["sites","bots","auto"]).includes("auto")?'checked':'')+'> ⚙️ Автоматизация и интеграции</label></div></div><div class="field"><label>Исключающие слова</label><textarea id="radarExcluded" rows="3" placeholder="Например: бесплатно, за отзыв, криптовалюта">'+esc(data.settings.excludedKeywords||'')+'</textarea><p class="muted small">Если слово встречается в заголовке или описании, отдельное уведомление не придёт. Разделяй слова запятыми или с новой строки.</p></div><div class="field"><label>Порог уведомлений: <b id="thresholdValue">'+data.settings.threshold+'</b> / 100</label><input id="threshold" type="range" min="50" max="95" step="5" value="'+data.settings.threshold+'" oninput="document.getElementById(&quot;thresholdValue&quot;).textContent=this.value"></div><div class="field" style="margin-top:14px"><label>Минимальный бюджет заказа, ₽</label><input id="minBudget" type="number" min="0" max="100000000" step="1000" value="'+(data.settings.minBudget||0)+'" placeholder="0 — не учитывать бюджет"><p class="muted small">Если указать сумму, уведомления придут только по заказам, где бюджет явно найден в тексте и не ниже этого значения. 0 — фильтр выключен.</p></div><div class="setting-row"><div><div class="setting-title">Уведомления автопилота</div><div class="setting-help">Включить или временно остановить отдельные сообщения о подходящих заказах.</div></div><input id="notifyEnabled" class="switch" type="checkbox" '+(data.settings.notifyEnabled!==false?'checked':'')+'></div><div class="split"><span class="muted small">50 · больше заявок</span><span class="muted small">95 · только лучшие</span></div><button class="btn primary" style="margin-top:12px" onclick="saveThreshold()">Сохранить порог</button><div class="setting-row"><div><div class="setting-title">Ежедневный отчёт</div><div class="setting-help">Сводка по заказам и CRM приходит в Telegram в 20:00 по Москве.</div></div><span class="tag">20:00 МСК</span></div></div><div class="panel"><h3>✍️ Библиотека откликов</h3><p class="desc">Сохраняй удачные сообщения и применяй их к новым заявкам. Переменные: {{project}}, {{client}}, {{budget}}, {{category}}.</p><div class="field"><label>Название шаблона</label><input id="newPitchTemplateTitle" maxlength="80" placeholder="Например, Лендинг под ключ"></div><div class="field"><label>Направление</label><select id="newPitchTemplateCategory"><option value="all">Для всех заявок</option><option value="sites">Сайты</option><option value="bots">Telegram-боты</option><option value="auto">Автоматизация</option><option value="other">Другое</option></select></div><div class="field"><label>Текст шаблона</label><textarea id="newPitchTemplateContent" rows="6" maxlength="5000" placeholder="Здравствуйте! Посмотрел задачу {{project}}..."></textarea></div><button class="btn primary" onclick="savePitchTemplate()">＋ Сохранить шаблон</button><div class="section"><h3>Сохранённые шаблоны</h3><span class="muted small">'+(data.pitchTemplates||[]).length+'/50</span></div><div class="list">'+((data.pitchTemplates||[]).map(t=>'<article class="card"><div class="split"><b>'+esc(t.title)+'</b><span class="tag">'+esc(({all:"Все",sites:"Сайты",bots:"Боты",auto:"Автоматизация",other:"Другое"})[t.category]||"Все")+'</span></div><p class="desc">'+esc(t.content).slice(0,260)+'</p><div class="actions"><button class="btn" onclick="editPitchTemplate(\''+esc(t.id)+'\')">Изменить</button><button class="btn danger" onclick="deletePitchTemplate(\''+esc(t.id)+'\')">Удалить</button></div></article>').join("")||'<div class="empty">Пока нет шаблонов. Создай первый выше.</div>')+'</div></div><div class="panel"><h3>Данные и резервирование</h3><p class="desc">Полная копия заказов, клиентов, этапов, платежей, заметок, истории, напоминаний и настроек источников.</p><div class="actions"><button class="btn primary" onclick="backupExport()">Скачать резервную копию</button><label class="btn" style="display:inline-flex;align-items:center;gap:8px">Восстановить из файла<input type="file" accept=".json,application/json" style="display:none" onchange="backupImport(this)"></label></div><p class="muted small">Восстановление объединяет данные. Копия привязана к твоему Telegram ID.</p></div><div class="panel"><h3>Аккаунт и доступ</h3><div class="tableline"><span class="muted">Статус</span><b style="color:var(--green)">Администратор</b></div><div class="tableline"><span class="muted">Telegram ID</span><b>'+esc(data.user.id)+'</b></div><div class="tableline"><span class="muted">Имя профиля</span><b>'+esc(data.user.firstName||"—")+'</b></div><div class="tableline"><span class="muted">Хранилище</span><b>Cloudflare KV</b></div><div class="setting-row"><div><div class="setting-title">Управление источниками</div><div class="setting-help">Добавление, пауза и удаление каналов и RSS-лент.</div></div><button class="btn" onclick="go(&quot;sources&quot;)">Открыть</button></div></div></div>'}

function smartLeadScore(x){const checks=Array.isArray(x.audit?.checks)?x.audit.checks:[];let score=0;if(x.website)score+=15;if(x.contact)score+=20;if(x.sourceUrl)score+=10;if(String(x.need||'').trim().length>20)score+=20;if(x.city)score+=5;if(x.audit?.ok){score+=checks.filter(c=>!c.ok).length*7;score+=(x.audit.opportunities||[]).length*5;}if(['replied','interested'].includes(x.status))score+=10;if(['rejected','client'].includes(x.status))score-=20;return Math.max(0,Math.min(100,score));}
function leadScore(x){
 const audit=x.audit,checks=Array.isArray(audit?.checks)?audit.checks:[];
 let score=18;if(x.website)score+=12;if(x.contact)score+=14;if(x.need)score+=16;if(x.city)score+=5;if(x.sourceUrl)score+=5;
 if(audit?.ok){score+=10;score+=Math.round(checks.filter(c=>c.ok).length/Math.max(1,checks.length)*20);}
 return {score:Math.min(100,score)};
}
function leadToolsMarkup(x){
 const s=leadScore(x),audit=x.audit,checks=Array.isArray(audit?.checks)?audit.checks:[];
 return '<div class="meta"><span class="tag '+(s.score>=70?'good':s.score>=45?'stage':'')+'">Перспективность: '+s.score+'/100</span>'+(audit?.ok?'<span class="tag">Аудит: '+esc(String(audit.status))+'</span>':'')+'</div>'+
 (audit?.ok?'<div class="notice" style="margin-top:8px"><b>Проверка сайта</b><br>'+checks.map(c=>(c.ok?'✓ ':'! ')+esc(c.label)+': '+esc(c.detail)).join('<br>')+(audit.techStack?.length?'<br><b>Технологии:</b> '+audit.techStack.map(t=>esc(t.name)).join(', '):'<br><b>Технологии:</b> явные маркеры не найдены')+(audit.opportunities?.length?'<br><b>Возможности:</b> '+audit.opportunities.map(o=>esc(o.service)).join(', '):'<br><b>Возможности:</b> в базовых проверках замечаний нет')+'<br><span class="muted small">'+esc(audit.note||'')+'</span></div>':'')+
 '<div class="actions"><button class="btn" onclick="runLeadAudit(\''+esc(x.id)+'\')">Проверить сайт</button><button class="btn primary" onclick="makeLeadProposal(\''+esc(x.id)+'\')">Подготовить предложение</button></div>'+
 '<div id="leadProposal-'+esc(x.id)+'" class="field hidden"><label>Коммерческое предложение — черновик</label><textarea id="leadProposalText-'+esc(x.id)+'" rows="9"></textarea><div class="actions"><button class="btn" onclick="copyLeadProposal(\''+esc(x.id)+'\')">Копировать</button><button class="btn" onclick="document.getElementById(\'leadProposal-'+esc(x.id)+'\').classList.add(\'hidden\')">Свернуть</button></div><p class="muted small">Проверь факты, цену и сроки. Черновик не отправляется автоматически.</p></div>';
}
async function runLeadAudit(id){
 const lead=(data.leads||[]).find(x=>x.id===id);if(!lead?.website)return toast("Добавь сайт в карточку клиента");
 try{toast("Проверяю сайт…");const r=await api("website_audit",{leadId:id});data.leads=(data.leads||[]).map(x=>x.id===id?{...x,audit:r.audit,history:[...(x.history||[]),{id:crypto.randomUUID(),type:"audit",text:"Выполнена базовая проверка сайта",at:Date.now()}].slice(-100)}:x);await persistLeads(data.leads);toast("Проверка завершена");}catch(e){toast(e.message)}
}
function makeLeadProposal(id){
 const x=(data.leads||[]).find(v=>v.id===id);if(!x)return;
 const findings=(x.audit?.checks||[]).filter(c=>!c.ok).map(c=>c.label+": "+c.detail);
 const service={sites:"разработку или улучшение сайта",bots:"Telegram-бота для обработки обращений",auto:"автоматизацию рабочих процессов",other:"решение вашей технической задачи"}[x.category]||"решение вашей задачи";
 const lines=["Здравствуйте!","\\nПосмотрел информацию о "+(x.company||x.name)+". Предлагаю обсудить "+service+"."];
 if(x.need)lines.push("\\nВозможная задача: "+x.need);
 if(x.audit?.ok){lines.push("\\nПо результатам базовой проверки сайта:");if(findings.length)lines.push(...findings.map(v=>"— "+v));else lines.push("— в выполненных базовых проверках явных замечаний не обнаружено.");lines.push("Проверка поверхностная и не заменяет полноценный аудит.");}
 lines.push("\\nМогу сначала уточнить ваши задачи, затем предложить конкретный объём работ, сроки и стоимость.","\\nБудет удобно коротко обсудить?");
 const box=document.getElementById("leadProposal-"+id),field=document.getElementById("leadProposalText-"+id);if(!box||!field)return;field.value=x.draftPitch||lines.join("\\n");box.classList.remove("hidden");field.focus();
}
async function copyLeadProposal(id){
 const field=document.getElementById("leadProposalText-"+id);if(!field?.value.trim())return toast("Сначала сформируй предложение");
 try{await navigator.clipboard.writeText(field.value);toast("Предложение скопировано");}catch{field.focus();field.select();toast("Выделил текст — скопируй вручную");}
}

const leadStatusLabels={new:"Новый",audited:"Проверен",prepared:"Предложение готово",contacted:"Связались",replied:"Ответил",interested:"Заинтересован",client:"Клиент",rejected:"Не подходит"};
async function runBatchLeadAudit(limit=5){const targets=(data.leads||[]).filter(x=>x.website&&!x.audit?.ok).slice(0,limit);if(!targets.length)return toast('Нет не проверенных лидов с сайтами');let done=0,failed=0;toast('Пакетная проверка: '+targets.length+' сайтов');for(const lead of targets){try{const r=await api('website_audit',{leadId:lead.id});data.leads=(data.leads||[]).map(x=>x.id===lead.id?{...x,audit:r.audit,updatedAt:Date.now(),history:[...(x.history||[]),{id:crypto.randomUUID(),type:'audit',text:'Пакетная проверка сайта завершена',at:Date.now()}].slice(-100)}:x);done++;}catch(e){failed++;}}await persistLeads(data.leads||[]);toast('Аудит готов: '+done+' успешно'+(failed?', ошибок: '+failed:''));}
function clientRadarView(){
 const leads=Array.isArray(data.leads)?data.leads:[];
 const audited=leads.filter(x=>x.audit?.ok),techCount=audited.reduce((n,x)=>n+(x.audit.techStack||[]).length,0);
 const opportunities=audited.flatMap(x=>(x.audit.opportunities||[]).map(o=>({...o,lead:x}))).sort((a,b)=>leadScore(b.lead).score-leadScore(a.lead).score);
 const cities=Object.entries(leads.reduce((m,x)=>{const city=(x.city||"Город не указан").trim();m[city]=(m[city]||0)+1;return m;},{})).sort((a,b)=>b[1]-a[1]);
 const stack=audited.flatMap(x=>(x.audit.techStack||[]).map(t=>({name:t.name,lead:x.name,detail:t.detail})));
 return '<div class="welcome"><div><h3>CLIENT RADAR</h3><p>География клиентской базы, обнаруженные технологии и проверяемые точки роста сайтов.</p></div><div class="welcome-mark">⌖</div></div>'+
 '<div class="grid">'+metric("Компаний в базе",leads.length,"Добавлены вручную или из проверенных источников")+metric("Проверено сайтов",audited.length,"Есть результаты аудита")+metric("Технологий найдено",techCount,"Только HTML-маркеры")+metric("Возможностей",opportunities.length,"Замечания по проверенным сайтам")+'</div>'+
 '<div class="two"><div class="panel"><h3>География клиентов</h3>'+(cities.length?cities.map(([city,count])=>'<div class="tableline"><span>'+esc(city)+'</span><b>'+count+'</b></div>').join(""):'<div class="empty">Добавь город в карточку клиента — здесь появится распределение базы.</div>')+'<p class="muted small">Это географическая сводка по сохранённым лидам, не карта и не автоматический поиск компаний.</p></div>'+
 '<div class="panel"><h3>Обнаруженные технологии</h3>'+(stack.length?stack.map(t=>'<div class="tableline"><span><b>'+esc(t.name)+'</b><br><span class="muted small">'+esc(t.lead)+' · '+esc(t.detail)+'</span></span><span class="tag">Найдено</span></div>').join(""):'<div class="empty">Пока нет обнаруженных технологий. Открой «Поиск клиентов» и запусти проверку сайта.</div>')+'<p class="muted small">Определение по открытым HTML-маркерам. Технологии, скрытые за сервером или сборкой, могут не определиться.</p></div></div>'+
 '<div class="section"><h3>Автоматический разбор базы</h3><span class="muted small">Пакетный аудит сайтов из твоей CRM</span></div><div class="panel"><div class="grid">metric("Сайтов без аудита",leads.filter(x=>x.website&&!x.audit?.ok).length,"В очереди на проверку")+metric("Лидов с контактом",leads.filter(x=>x.contact).length,"Есть канал связи")+metric("Лидов с потребностью",leads.filter(x=>String(x.need||"").trim().length>20).length,"Описана проблема")</div><div class="actions"><button class="btn primary" onclick="runBatchLeadAudit(5)">Проверить 5 сайтов</button><button class="btn" onclick="runBatchLeadAudit(10)">Проверить до 10 сайтов</button></div><p class="muted small">Проверяет только сайты уже сохранённых компаний. Никакой автоматической рассылки.</p></div><div class="section"><h3>Возможности для предложения услуг</h3><span class="muted small">'+opportunities.length+' замечаний</span></div><div class="panel">'+(opportunities.length?opportunities.map(o=>'<article class="order"><div class="orderhead"><h4>'+esc(o.lead.name)+'</h4><span class="tag">Оценка '+leadScore(o.lead).score+'/100</span></div><p class="desc">'+esc(o.title)+' — '+esc(o.reason)+'</p><div class="meta"><span class="tag">'+esc(o.service)+'</span>'+(o.lead.city?'<span class="tag">'+esc(o.lead.city)+'</span>':'')+'</div>'+(o.lead.website?'<a class="small" style="color:#aaa2ff" href="'+esc(o.lead.website)+'" target="_blank" rel="noopener">Открыть сайт ↗</a>':'')+'</article>').join(""):'<div class="empty">Нет найденных замечаний. Добавь клиентов с сайтами и выполни проверку.</div>')+'</div>'+
 '<div class="notice">Client Radar анализирует только компании, уже сохранённые в твоей базе. Он не сканирует весь интернет и не выдаёт предположения за подтверждённые факты. Для полноценной карты и массового поиска потребуется отдельный источник геоданных и каталог компаний.</div>'+
 '<div class="actions"><button class="btn primary" onclick="go(\'leads\')">Открыть базу клиентов</button></div>';
}

function businessHunterView(){
 const city=esc(document.getElementById("hunterCity")?.value||"Белгород"),niche=esc(document.getElementById("hunterNiche")?.value||"салоны красоты"),service=document.getElementById("hunterService")?.value||"sites",problem=document.getElementById("hunterProblem")?.value||"no-site";
 const serviceLabel={sites:"Сайт / заявки",bots:"Telegram-бот / запись",auto:"Автоматизация"}[service]||"Сайт / заявки";
 const problemLabel={"no-site":"Нет сайта или только соцсети","weak-site":"Старый / неудобный сайт","booking":"Запись и заявки вручную","orders":"Заказы через сообщения"}[problem]||"Нет сайта";
 return '<div class="welcome"><div><h3>BUSINESS HUNTER · поиск реальных заказчиков</h3><p>Ищем работающие компании, а не объявления фрилансеров. Ты проверяешь бизнес, находишь конкретную проблему и сохраняешь контакт в CRM.</p></div><div class="welcome-mark">◎</div></div>'+
 '<div class="grid">'+metric("Цель","Бизнесы","Малые компании и владельцы")+metric("Предложение",serviceLabel,"Одна понятная услуга")+metric("Сигнал проблемы",problemLabel,"Ищи видимую причину обратиться")+metric("Авторассылка","Нет","Только персональные обращения")+'</div>'+
 '<div class="two"><div class="panel"><h3>Настроить поиск компаний</h3><div class="field"><label>Ниша / тип бизнеса</label><input id="hunterNiche" value="'+niche+'" placeholder="стоматологии, кафе, автосервисы"></div><div class="field"><label>Город или регион</label><input id="hunterCity" value="'+city+'" placeholder="Белгород или вся Россия"></div><div class="field"><label>Что предлагаешь</label><select id="hunterService"><option value="sites" '+(service==="sites"?"selected":"")+'>Сайт, лендинг, приём заявок</option><option value="bots" '+(service==="bots"?"selected":"")+'>Telegram-бот, запись, каталог</option><option value="auto" '+(service==="auto"?"selected":"")+'>Автоматизация и интеграции</option></select></div><div class="field"><label>Ищи компании с конкретной проблемой</label><select id="hunterProblem"><option value="no-site" '+(problem==="no-site"?"selected":"")+'>Нет сайта или только соцсети</option><option value="weak-site" '+(problem==="weak-site"?"selected":"")+'>Старый / неудобный сайт</option><option value="booking" '+(problem==="booking"?"selected":"")+'>Запись и заявки вручную</option><option value="orders" '+(problem==="orders"?"selected":"")+'>Заказы идут через сообщения</option></select></div><button class="btn primary" onclick="launchHunterSearch()">🔎 Сформировать поиски</button><p class="muted small">Кнопка откроет внешние публичные поиски. Мы не выдаём результаты поисковиков за собранную базу и не скрываем ограничения источников.</p></div>'+
 '<div class="panel"><h3>Куда искать</h3><div class="list"><article class="order"><b>Яндекс Карты</b><p class="desc">Список местных компаний, телефоны, сайт, отзывы и ссылка на карточку.</p><button class="btn" onclick="openHunterProvider(\'maps\')">Открыть поиск ↗</button></article><article class="order"><b>2ГИС</b><p class="desc">Дополнительный каталог компаний и публичных контактов.</p><button class="btn" onclick="openHunterProvider(\'2gis\')">Открыть поиск ↗</button></article><article class="order"><b>Яндекс · компании без сайта</b><p class="desc">Ищи карточки бизнеса, соцсети и упоминания, где нет полноценного сайта.</p><button class="btn" onclick="openHunterProvider(\'nosite\')">Открыть поиск ↗</button></article><article class="order"><b>ВКонтакте / соцсети</b><p class="desc">Публичные бизнес-группы и контакты владельцев.</p><button class="btn" onclick="openHunterProvider(\'social\')">Открыть поиск ↗</button></article></div></div></div>'+
 '<div class="section"><h3>Рабочий сценарий</h3><span class="muted small">Не просто список — квалифицированный лид</span></div><div class="grid">'+metric("1. Найти","20 компаний","Карты / каталоги")+metric("2. Проверить","5–10 сайтов","Мобильная версия, заявки, запись")+metric("3. Выбрать","3 проблемы","Факт, который можно показать")+metric("4. Написать","3 персонально","Без массового спама")+'</div>'+
 '<div class="section"><h3>Сохранить найденную компанию</h3><span class="muted small">Только проверенные данные</span></div><div class="panel"><div class="formgrid"><div class="field"><label>Название компании *</label><input id="hunterLeadName" placeholder="Название из карточки бизнеса"></div><div class="field"><label>Город</label><input id="hunterLeadCity" value="'+city+'" placeholder="Белгород"></div><div class="field"><label>Сайт</label><input id="hunterLeadWebsite" type="url" placeholder="https://..."></div><div class="field"><label>Публичный контакт</label><input id="hunterLeadContact" placeholder="Телефон, email или бизнес-аккаунт"></div><div class="field"><label>Ссылка на карточку / источник</label><input id="hunterLeadSource" type="url" placeholder="Ссылка на Яндекс Карты, 2ГИС или соцсеть"></div><div class="field"><label>Категория услуги</label><select id="hunterLeadCategory"><option value="sites">Сайты</option><option value="bots">Telegram-боты</option><option value="auto">Автоматизация</option></select></div></div><div class="field"><label>Обнаруженная проблема / конкретный повод написать *</label><textarea id="hunterLeadNeed" rows="3" placeholder="Например: сайт не адаптирован под телефон, нет онлайн-записи, заявки принимают только в личных сообщениях"></textarea></div><div class="field"><label>Наблюдения</label><textarea id="hunterLeadNotes" rows="2" placeholder="Что проверить, кому адресовать предложение, детали"></textarea></div><div class="actions"><button class="btn primary" onclick="saveHunterLead()">＋ Сохранить в CRM</button><button class="btn" onclick="go(\'leads\')">Открыть базу лидов</button></div><p class="muted small">После сохранения можно проверить сайт и подготовить персональное предложение из карточки лида. Контакт и проблема должны быть подтверждены тобой.</p></div>'+
 '<div class="notice" style="margin-top:12px">Это поиск через публичные каталоги и квалификация вручную, а не волшебный парсер всех компаний. Не собирай скрытые личные данные и не отправляй одинаковые сообщения массово.</div>';
}
function launchHunterSearch(){
 const niche=document.getElementById("hunterNiche")?.value.trim()||"бизнес",city=document.getElementById("hunterCity")?.value.trim()||"Белгород",service=document.getElementById("hunterService")?.value||"sites",problem=document.getElementById("hunterProblem")?.value||"no-site";
 const serviceTerms={sites:"сайт онлайн заявки",bots:"Telegram бот онлайн запись",auto:"автоматизация заявок"}[service];
 const problemTerms={"no-site":"без сайта контакты","weak-site":"старый сайт неудобно мобильный","booking":"запись вручную нет онлайн записи","orders":"заказы через сообщения нет формы"}[problem];
 const query=niche+" "+city+" "+serviceTerms+" "+problemTerms;
 openHunterProvider("nosite",query);
 toast("Открыл поисковую выдачу. Карты, 2ГИС и соцсети запускай отдельными кнопками — браузер не блокирует их как всплывающие окна.");
}
function openHunterProvider(provider,queryOverride){
 const niche=document.getElementById("hunterNiche")?.value.trim()||"бизнес",city=document.getElementById("hunterCity")?.value.trim()||"Белгород",service=document.getElementById("hunterService")?.value||"sites",problem=document.getElementById("hunterProblem")?.value||"no-site";
 const terms={sites:"сайт онлайн заявки",bots:"Telegram бот онлайн запись",auto:"автоматизация заявок"}[service];
 const problems={"no-site":"без сайта контакты","weak-site":"старый сайт неудобно мобильный","booking":"запись вручную нет онлайн записи","orders":"заказы через сообщения нет формы"}[problem];
 const q=queryOverride||niche+" "+city+" "+terms+" "+problems;
 const urls={maps:"https://yandex.ru/maps/?text="+encodeURIComponent(niche+" "+city),"2gis":"https://2gis.ru/search/"+encodeURIComponent(niche+" "+city),nosite:"https://yandex.ru/search/?text="+encodeURIComponent(q+" -конструктор -вакансии"),social:"https://yandex.ru/search/?text="+encodeURIComponent(q+" site:vk.com")};
 const url=urls[provider];if(!url)return;window.open(url,"_blank","noopener");
}
async function saveHunterLead(){
 const name=document.getElementById("hunterLeadName")?.value.trim(),need=document.getElementById("hunterLeadNeed")?.value.trim();
 if(!name)return toast("Впиши название компании из источника");
 if(!need)return toast("Укажи реальную найденную проблему — без неё лид не квалифицирован");
 const website=document.getElementById("hunterLeadWebsite")?.value.trim()||"",sourceUrl=document.getElementById("hunterLeadSource")?.value.trim()||"";
 const leads=Array.isArray(data.leads)?data.leads:[],normalized=website.replace(/\/$/,"").toLowerCase();
 if(normalized&&leads.some(x=>String(x.website||"").replace(/\/$/,"").toLowerCase()===normalized))return toast("Компания с этим сайтом уже есть в CRM");
 const now=Date.now(),item={id:crypto.randomUUID(),name,company:name,category:document.getElementById("hunterLeadCategory")?.value||"sites",city:document.getElementById("hunterLeadCity")?.value.trim()||"",website,contact:document.getElementById("hunterLeadContact")?.value.trim()||"",sourceUrl,need,notes:document.getElementById("hunterLeadNotes")?.value.trim()||"",status:"new",createdAt:now,updatedAt:now,history:[{id:crypto.randomUUID(),type:"created",text:"Добавлен из Business Hunter; потребность отмечена вручную",at:now}]};
 await persistLeads([...leads,item]);toast("Лид добавлен в CRM");
}

function leadsView(){
 const leads=Array.isArray(data.leads)?data.leads:[],q=(document.getElementById("leadSearch")?.value||"").trim().toLowerCase(),status=document.getElementById("leadStatusFilter")?.value||"all",category=document.getElementById("leadCategoryFilter")?.value||"all";
 const filtered=leads.filter(x=>(!q||[x.name,x.company,x.city,x.need,x.contact].join(" ").toLowerCase().includes(q))&&(status==="all"||x.status===status)&&(category==="all"||x.category===category)).sort((a,b)=>(b.updatedAt||0)-(a.updatedAt||0));
 const counts=Object.fromEntries(Object.keys(leadStatusLabels).map(k=>[k,leads.filter(x=>x.status===k).length]));
 const cats={sites:"Сайты",bots:"Боты",auto:"Автоматизация",other:"Другое"};
 return '<div class="welcome"><div><h3>Центр потенциальных клиентов</h3><p>База компаний, потребностей и контактов. Добавляй проверенные возможности и веди их до сделки.</p></div><div class="welcome-mark">◎</div></div>'+
 '<div class="grid">'+metric("Всего лидов",leads.length,"В личной базе")+metric("Новые",counts.new||0,"Ещё не обработаны")+metric("В диалоге",(counts.replied||0)+(counts.interested||0),"Ответили или заинтересованы")+metric("Клиенты",counts.client||0,"Переведены в работу")+'</div>'+
 '<div class="two"><div class="panel"><h3>Добавить клиента</h3><div class="field"><label>Название / контактное лицо *</label><input id="leadName" maxlength="140" placeholder="Например, Кофейня «Центр»"></div><div class="field"><label>Компания</label><input id="leadCompany" maxlength="140" placeholder="Название организации"></div><div class="formgrid"><div class="field"><label>Направление</label><select id="leadCategory"><option value="sites">Сайты</option><option value="bots">Telegram-боты</option><option value="auto">Автоматизация</option><option value="other">Другое</option></select></div><div class="field"><label>Город</label><input id="leadCity" maxlength="100" placeholder="Белгород"></div></div><div class="field"><label>Сайт</label><input id="leadWebsite" type="url" placeholder="https://example.ru"></div><div class="field"><label>Контакт</label><input id="leadContact" maxlength="200" placeholder="@username, телефон или email"></div><div class="field"><label>Источник / ссылка</label><input id="leadSource" type="url" placeholder="https://..."></div><div class="field"><label>Возможная потребность</label><textarea id="leadNeed" rows="2" maxlength="1000" placeholder="Какая услуга может быть полезна компании?"></textarea></div><div class="field"><label>Заметки</label><textarea id="leadNotes" rows="2" maxlength="3000" placeholder="Что выяснить, кому написать, детали…"></textarea></div><button class="btn primary" onclick="addLead()">＋ Сохранить клиента</button></div>'+
 '<div class="panel"><h3>Воронка потенциальных клиентов</h3>'+Object.entries(leadStatusLabels).map(([k,v])=>'<div class="tableline"><span>'+v+'</span><b>'+Number(counts[k]||0)+'</b></div>').join("")+'<div class="notice" style="margin-top:12px">Только реальные компании и проверяемые контакты. Автоматической рассылки нет.</div></div></div>'+
 '<div class="section"><h3>База клиентов</h3><span class="muted small">'+filtered.length+' из '+leads.length+'</span></div><div class="panel"><div class="formgrid"><div class="field"><label>Поиск</label><input id="leadSearch" value="'+esc(q)+'" oninput="refreshLeads()" placeholder="Компания, город, потребность…"></div><div class="field"><label>Статус</label><select id="leadStatusFilter" onchange="refreshLeads()"><option value="all">Все статусы</option>'+Object.entries(leadStatusLabels).map(([k,v])=>'<option value="'+k+'" '+(status===k?"selected":"")+'>'+v+'</option>').join("")+'</select></div><div class="field"><label>Направление</label><select id="leadCategoryFilter" onchange="refreshLeads()"><option value="all">Все направления</option>'+Object.entries(cats).map(([k,v])=>'<option value="'+k+'" '+(category===k?"selected":"")+'>'+v+'</option>').join("")+'</select></div></div>'+
 (filtered.length?filtered.map(x=>'<article class="order"><div class="orderhead"><h4>'+esc(x.name)+'</h4><span class="tag">'+esc(leadStatusLabels[x.status]||x.status)+'</span><span class="tag '+(smartLeadScore(x)>=65?"good":smartLeadScore(x)>=40?"stage":"")+'">Приоритет '+smartLeadScore(x)+'/100</span></div><div class="meta"><span class="tag">'+(cats[x.category]||"Другое")+'</span>'+(x.company?'<span class="tag">'+esc(x.company)+'</span>':'')+(x.city?'<span class="tag">'+esc(x.city)+'</span>':'')+'</div>'+(x.need?'<p class="desc">'+esc(x.need)+'</p>':'')+(x.contact?'<p class="muted small">Контакт: '+esc(x.contact)+'</p>':'')+(x.website?'<p class="small"><a style="color:#aaa2ff" href="'+esc(x.website)+'" target="_blank" rel="noopener">Сайт ↗</a></p>':'')+(x.sourceUrl?'<p class="small"><a style="color:#aaa2ff" href="'+esc(x.sourceUrl)+'" target="_blank" rel="noopener">Источник ↗</a></p>':'')+(x.notes?'<p class="muted small">'+esc(x.notes)+'</p>':'')+leadTimelineMarkup(x)+leadToolsMarkup(x)+'<div class="actions"><select aria-label="Статус клиента" onchange="changeLeadStatus(\''+esc(x.id)+'\',this.value)">'+Object.entries(leadStatusLabels).map(([k,v])=>'<option value="'+k+'" '+(x.status===k?"selected":"")+'>'+v+'</option>').join("")+'</select><button class="btn" onclick="editLead(\''+esc(x.id)+'\')">Изменить</button><button class="btn danger" onclick="deleteLead(\''+esc(x.id)+'\')">Удалить</button></div></article>').join(""):'<div class="empty">Пока нет подходящих записей. Добавь компанию или измени фильтры.</div>')+'</div>';
}
function refreshLeads(){const y=window.scrollY;document.getElementById("view").innerHTML=leadsView();window.scrollTo(0,y)}
async function persistLeads(leads){try{const r=await api("leads_save",{leads});data.leads=r.leads||[];render()}catch(e){toast(e.message)}}
function leadTimelineMarkup(x){const history=Array.isArray(x.history)?x.history.slice().sort((a,b)=>(b.at||0)-(a.at||0)):[];return '<div class="panel" style="margin-top:10px;padding:12px"><div class="orderhead"><b>История клиента</b><span class="tag">'+history.length+' событий</span></div>'+(history.length?history.slice(0,8).map(e=>'<div class="tableline"><span>'+esc(e.text||"Событие")+'<br><span class="muted small">'+new Date(e.at||Date.now()).toLocaleString("ru-RU")+'</span></span><span class="tag">'+esc(({created:"Создан",status:"Статус",edit:"Изменение",audit:"Аудит",proposal:"Предложение",note:"Заметка"})[e.type]||"Событие")+'</span></div>').join(""):'<p class="muted small">Пока нет записей. Изменения статуса и действия будут появляться здесь.</p>')+'</div>'}
async function addLead(){const name=document.getElementById("leadName")?.value.trim();if(!name)return toast("Укажи название компании или контактное лицо");const now=Date.now(),leads=[...(data.leads||[]),{id:crypto.randomUUID(),name,company:document.getElementById("leadCompany").value,category:document.getElementById("leadCategory").value,city:document.getElementById("leadCity").value,website:document.getElementById("leadWebsite").value,contact:document.getElementById("leadContact").value,sourceUrl:document.getElementById("leadSource").value,need:document.getElementById("leadNeed").value,notes:document.getElementById("leadNotes").value,status:"new",createdAt:now,history:[{id:crypto.randomUUID(),type:"created",text:"Клиент добавлен в базу",at:now}]}];await persistLeads(leads);toast("Потенциальный клиент сохранён")}
async function changeLeadStatus(id,status){const old=(data.leads||[]).find(x=>x.id===id);if(!old)return;const labels=leadStatusLabels;await persistLeads((data.leads||[]).map(x=>x.id===id?{...x,status,history:[...(x.history||[]),{id:crypto.randomUUID(),type:"status",text:"Статус изменён: "+(labels[old.status]||old.status)+" → "+(labels[status]||status),at:Date.now()}].slice(-100)}:x));toast("Статус обновлён")}
async function editLead(id){const x=(data.leads||[]).find(v=>v.id===id);if(!x)return;const name=prompt("Название / контактное лицо:",x.name);if(name===null)return;if(!name.trim())return toast("Название не может быть пустым");const contact=prompt("Контакт:",x.contact||"");if(contact===null)return;const notes=prompt("Заметки:",x.notes||"");if(notes===null)return;await persistLeads((data.leads||[]).map(v=>v.id===id?{...v,name:name.trim(),contact,notes,history:[...(v.history||[]),{id:crypto.randomUUID(),type:"edit",text:"Обновлены данные клиента и заметки",at:Date.now()}].slice(-100)}:v));toast("Карточка обновлена")}
async function deleteLead(id){if(!confirm("Удалить потенциального клиента?"))return;await persistLeads((data.leads||[]).filter(x=>x.id!==id));toast("Клиент удалён")}
function opportunitiesView(){
  const orders=Array.isArray(data.orders)?data.orders:[];
  const defs=[
    {key:"sites",name:"Сайты и лендинги",icon:"🌐",services:["Лендинги под ключ","Сайты для локального бизнеса","Интернет-магазины","Поддержка и доработка сайтов"]},
    {key:"bots",name:"Telegram-боты",icon:"🤖",services:["Боты для приёма заявок","Боты записи и бронирования","Боты уведомлений","Поддержка и развитие ботов"]},
    {key:"auto",name:"Автоматизация",icon:"⚙️",services:["Интеграции между сервисами","Автоматизация таблиц и отчётов","Парсеры и сбор данных","Внутренние CRM-инструменты"]},
    {key:"other",name:"Другие задачи",icon:"✦",services:["Технические доработки","Интеграции и API","Разовые скрипты","Технический аудит"]}
  ];
  const stats=defs.map(d=>{const list=orders.filter(o=>(o.category||"other")===d.key);const promising=list.filter(o=>Number(o.score||0)>=65);const average=list.length?Math.round(list.reduce((n,o)=>n+Number(o.score||0),0)/list.length):0;return {...d,count:list.length,promising:promising.length,average,top:list.slice().sort((a,b)=>Number(b.score||0)-Number(a.score||0)).slice(0,3)};}).sort((a,b)=>b.count-a.count);
  const total=orders.length,high=orders.filter(o=>Number(o.score||0)>=80).length;
  const crm=orders.filter(o=>["replied","discussion","agreed","in_progress","completed","paid"].includes(o.status)).length;
  const best=stats.filter(x=>x.count>0).slice(0,2);
  const opportunities=best.flatMap(x=>x.services.slice(0,2).map(service=>({service,category:x.name,count:x.count,icon:x.icon})));
  return '<div class="welcome"><div><h3>Новые направления роста</h3><p>Анализируем фактически собранные заявки и подсказываем, на каких услугах можно сфокусироваться.</p></div><div class="welcome-mark">✦</div></div>'+
  '<div class="grid">'+metric("Заявок в анализе",total,"Доступные радару заказы")+metric("Перспективных",orders.filter(o=>Number(o.score||0)>=65).length,"Оценка 65 баллов и выше")+metric("Высокий приоритет",high,"Оценка 80 баллов и выше")+metric("В диалоге и дальше",crm,"Сделки с ответом или прогрессом")+'</div>'+
  '<div class="section"><h3>Спрос по направлениям</h3><span class="muted small">По собранным заявкам</span></div><div class="settings-grid">'+stats.map(x=>'<div class="panel"><div class="panel-head"><h3>'+x.icon+' '+esc(x.name)+'</h3><span class="tag">'+x.count+' заявок</span></div><div class="grid" style="grid-template-columns:repeat(2,minmax(0,1fr));gap:8px"><div class="metric"><div class="label">Перспективные</div><div class="value">'+x.promising+'</div></div><div class="metric"><div class="label">Средний балл</div><div class="value">'+x.average+'/100</div></div></div><div class="muted small" style="margin-top:12px">Идеи услуг для этого направления</div><div class="chips" style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">'+x.services.map(v=>'<span class="tag">'+esc(v)+'</span>').join("")+'</div>'+(x.top.length?'<div class="section"><b class="small">Лучшие найденные заявки</b></div>'+x.top.map(o=>'<div class="tableline"><span><b>'+esc(o.title).slice(0,90)+'</b><br><span class="muted small">Оценка '+Number(o.score||0)+'/100</span></span><button class="btn" onclick="openOrder(\''+esc(o.id)+'\')">Открыть</button></div>').join(""):'<div class="empty">Пока нет заявок этого направления.</div>')+'</div>').join("")+'</div>'+
  '<div class="section"><h3>Идеи для расширения услуг</h3><span class="muted small">Связаны с направлениями, где уже есть спрос</span></div><div class="panel">'+(opportunities.length?opportunities.map(x=>'<div class="tableline"><span><b>'+x.icon+' '+esc(x.service)+'</b><br><span class="muted small">Направление: '+esc(x.category)+' · найдено заявок: '+x.count+'</span></span><span class="tag">Идея</span></div>').join(""):'<div class="empty">Сначала радару нужно собрать заявки. После этого появятся направления для расширения.</div>')+'</div>'+
  '<div class="notice" style="margin-top:14px">Важно: это аналитика по твоей ленте, а не оценка всего рынка. Средние цены, конкуренция и внешний спрос здесь пока не заявляются — для них потребуется отдельное подключение источников рыночных данных.</div>'+
  '<div class="actions" style="margin-top:14px"><button class="btn primary" onclick="go(\'orders\')">Перейти к заявкам</button><button class="btn" onclick="go(\'analytics\')">Открыть аналитику</button></div>';
}
function commandCenterView(){
 const orders=Array.isArray(data.orders)?data.orders:[],leads=Array.isArray(data.leads)?data.leads:[],sources=data.sources||{},paused=sources.paused||[],sourceList=[...(sources.channels||[]).map(x=>({type:"channel",value:x})),...(sources.rss||[]).map(x=>({type:"rss",value:x}))],summary=data.summary||{},now=Date.now(),reminders=orders.filter(o=>o.reminder&&Number(o.reminder.dueAt)>0).sort((a,b)=>a.reminder.dueAt-b.reminder.dueAt),overdue=reminders.filter(o=>o.reminder.dueAt<now),today=reminders.filter(o=>new Date(o.reminder.dueAt).toDateString()===new Date(now).toDateString()),promising=orders.filter(o=>Number(o.score)>=65),hot=orders.filter(o=>Number(o.score)>=80),activeDeals=orders.filter(o=>["replied","discussion","agreed","in_progress"].includes(o.status)),openLeads=leads.filter(x=>!["client","rejected"].includes(x.status)),leadInterested=leads.filter(x=>["interested","client"].includes(x.status));
 const widget=(id,title,body)=>'<section class="panel cc-widget" data-widget="'+id+'"><div class="panel-head"><h3>'+title+'</h3></div>'+body+'</section>';
 const action=(label,target,ico)=>'<button class="btn" onclick="go(\''+target+'\')">'+ico+' '+label+'</button>';
 const taskRows=reminders.slice(0,4).map(o=>'<div class="tableline"><span><b>'+esc(o.title).slice(0,72)+'</b><br><span class="muted small">'+esc(o.reminder.note||"Напоминание")+' · '+new Date(o.reminder.dueAt).toLocaleString("ru-RU")+'</span></span><button class="btn" onclick="openOrder(\''+esc(o.id)+'\')">Открыть</button></div>').join("");
 const leadRows=leads.slice().sort((a,b)=>(Number(b.updatedAt)||0)-(Number(a.updatedAt)||0)).slice(0,4).map(x=>'<div class="tableline"><span><b>'+esc(x.company||x.name||"Без названия")+'</b><br><span class="muted small">'+esc(x.city||"Город не указан")+' · '+esc(x.status||"new")+'</span></span><button class="btn" onclick="go(\'leads\')">Открыть</button></div>').join("");
 const topOrders=orders.filter(o=>Number(o.score)>=65).sort((a,b)=>Number(b.score)-Number(a.score)).slice(0,3).map(o=>'<div class="tableline"><span><b>'+esc(o.title).slice(0,78)+'</b><br><span class="muted small">'+esc(o.source||"Источник не указан")+' · '+Number(o.score||0)+'/100</span></span><button class="btn" onclick="openOrder(\''+esc(o.id)+'\')">Разобрать</button></div>').join("");
 const sourceHealth=sourceList.length?'<div class="tableline"><span class="muted">Всего подключено</span><b>'+sourceList.length+'</b></div><div class="tableline"><span class="muted">Активных</span><b>'+(sourceList.length-paused.length)+'</b></div><div class="tableline"><span class="muted">На паузе</span><b>'+paused.length+'</b></div><div class="tableline"><span class="muted">Источников с оценкой</span><b>'+(data.sourceQuality||[]).length+'</b></div>':'<div class="empty">Источники пока не добавлены.</div>';
 return '<div class="welcome"><div><h3>COMMAND CENTER</h3><p>Оперативная картина бизнеса: заказы, клиенты, деньги и следующие действия.</p></div><div class="welcome-mark">◈</div></div>'+
 '<div class="actions" style="margin:0 0 14px">'+action("Найти заказы","orders","↘")+action("Добавить клиента","leads","＋")+action("Открыть CRM","crm","▦")+action("Финансы","finance","₽")+action("Источники","sources","⌘")+'</div>'+
 '<div class="grid">'+metric("Все заказы",orders.length,"В доступной ленте")+metric("Перспективные",promising.length,"Оценка 65+")+metric("Высокий приоритет",hot.length,"Оценка 80+")+metric("Открытые лиды",openLeads.length,"Без статуса «клиент» и «отказ»")+metric("Активные сделки",activeDeals.length,"Ответили · обсуждение · в работе")+metric("Получено",money(summary.received),"Фактические поступления")+metric("Ожидает оплаты",money(summary.balance),"Остаток по сделкам")+metric("Чистая прибыль",money(summary.profit),"По учтённым поступлениям и расходам")+'</div>'+
 '<div class="section"><h3>Требует внимания</h3><span class="muted small">Сигналы из текущих данных</span></div><div class="grid">'+metric("Просроченные напоминания",overdue.length,overdue.length?"Нужно проверить":"Просроченных нет")+metric("Напоминания на сегодня",today.length,"По карточкам заказов")+metric("Лиды заинтересованы",leadInterested.length,"Интерес / уже клиент")+metric("Источники на паузе",paused.length,"Из "+sourceList.length+" подключённых")+'</div>'+
 '<div class="two" style="margin-top:13px">'+widget("priority","🔥 Приоритетные возможности",topOrders||'<div class="empty">Пока нет заказов с оценкой 65+.</div>')+widget("tasks","◷ Ближайшие напоминания",taskRows||'<div class="empty">Активных напоминаний нет.</div>')+'</div>'+
 '<div class="two" style="margin-top:12px">'+widget("leads","◎ Последние потенциальные клиенты",leadRows||'<div class="empty">Добавь первого потенциального клиента в разделе «Поиск клиентов».</div>')+widget("sources","⌘ Состояние источников",sourceHealth)+'</div>'+
 '<div class="section"><h3>Управление рабочим процессом</h3><span class="muted small">Переходы к ключевым инструментам</span></div><div class="panel"><div class="actions">'+action("Заказы и отклики","orders","↘")+action("Воронка сделок","crm","▦")+action("База клиентов","leads","◎")+action("Задачи","tasks","◷")+action("Аналитика","analytics","⌁")+action("Настройки радара","settings","⚙")+'</div><p class="muted small" style="margin:12px 0 0">Показатели рассчитываются по данным, уже загруженным в кабинет. Это не внешний мониторинг сайтов и не прогноз будущих продаж.</p></div>';
}

function growthLabView(){
 const orders=Array.isArray(data.orders)?data.orders:[],leads=Array.isArray(data.leads)?data.leads:[],summary=data.summary||{};
 const cats={sites:"Сайты",bots:"Telegram-боты",auto:"Автоматизация",other:"Другое"};
 const demand=Object.keys(cats).map(k=>{const list=orders.filter(o=>(o.category||"other")===k);const recent=list.filter(o=>Number(o.createdAt||0)>Date.now()-30*86400000).length;return {key:k,name:cats[k],count:list.length,recent,avg:list.length?Math.round(list.reduce((n,o)=>n+Number(o.score||0),0)/list.length):0,top:list.slice().sort((a,b)=>Number(b.score||0)-Number(a.score||0)).slice(0,3)};}).sort((a,b)=>b.recent-a.recent||b.count-a.count);
 const activeLeads=leads.filter(x=>!["client","rejected"].includes(x.status));
 const followups=activeLeads.map(x=>({...x,age:Math.floor((Date.now()-Number(x.updatedAt||x.createdAt||Date.now()))/86400000),score:Number(leadScore(x).score||0)})).sort((a,b)=>b.age-a.age||b.score-a.score).slice(0,6);
 const hotOrders=orders.filter(o=>Number(o.score)>=65&&!["closed","paid","completed"].includes(o.status)).sort((a,b)=>Number(b.score)-Number(a.score)).slice(0,5);
 const phraseStop=new Set(["нужен","нужна","нужно","ищу","сделать","создать","разработка","разработать","сайт","сайта","сайтов","бот","бота","telegram","телеграм","для","или","это","есть","надо","можно","чтобы","как","под","при","по","на","в","и","с","от","до","за","из","не","мы","вы","они","уже","свой","свою","ваш","ваша","проект","заказ","работа","работы","услуги","задача","задачи"]);
 const terms=new Map();for(const o of orders){const words=(String(o.title||"")+" "+String(o.description||"").slice(0,450)).toLowerCase().match(/[а-яёa-z0-9]{4,}/g)||[];const local=new Set(words.filter(w=>!phraseStop.has(w)));for(const w of local)terms.set(w,(terms.get(w)||0)+1);}
 const topTerms=[...terms.entries()].filter(x=>x[1]>=2).sort((a,b)=>b[1]-a[1]).slice(0,12);
 return '<div class="welcome"><div><h3>Growth Lab · центр роста</h3><p>Три инструмента: приоритеты по клиентам, анализ спроса в собранных заявках и помощник по данным кабинета.</p></div><div class="welcome-mark">⌁</div></div>'+
 '<div class="grid">'+metric("Заявки за 30 дней",orders.filter(o=>Number(o.createdAt||0)>Date.now()-30*86400000).length,"По доступной ленте")+metric("Активные лиды",activeLeads.length,"Без статуса «Клиент» и «Не подходит»")+metric("Перспективные заказы",hotOrders.length,"Оценка 65+ без закрытого статуса")+metric("Получено",money(summary.received||0),"Фактические поступления")+'</div>'+
 '<div class="section"><h3>01 · Demand Detector</h3><span class="muted small">Спрос по твоей ленте</span></div><div class="settings-grid">'+demand.map(x=>'<div class="panel"><div class="panel-head"><h3>'+esc(x.name)+'</h3><span class="tag">'+x.count+' всего</span></div><div class="grid" style="grid-template-columns:repeat(2,minmax(0,1fr));gap:7px"><div class="metric"><div class="label">За 30 дней</div><div class="value">'+x.recent+'</div></div><div class="metric"><div class="label">Средний балл</div><div class="value">'+x.avg+'/100</div></div></div>'+(x.top.length?x.top.map(o=>'<div class="tableline"><span class="small">'+esc(o.title).slice(0,75)+'</span><button class="btn" onclick="openOrder(\''+esc(o.id)+'\')">Открыть</button></div>').join(""):'<p class="muted small">Пока нет заявок этого направления.</p>')+'</div>').join("")+'</div>'+
 '<div class="panel" style="margin-top:12px"><div class="panel-head"><h3>Повторяющиеся темы в описаниях</h3><span class="tag">Частота упоминаний</span></div>'+(topTerms.length?'<div class="actions">'+topTerms.map(([w,n])=>'<span class="tag">'+esc(w)+' · '+n+'</span>').join("")+'</div>':'<div class="empty">Нужно больше собранных заявок, чтобы выявить повторяющиеся темы.</div>')+'<p class="muted small" style="margin:12px 0 0">Это частотный анализ только загруженных объявлений, а не всего рынка. Он не определяет цены, объём рынка или гарантированный спрос.</p></div>'+
 '<div class="section"><h3>02 · Client Discovery</h3><span class="muted small">Кого обработать следующим</span></div><div class="panel"><div class="panel-head"><h3>Очередь потенциальных клиентов</h3><button class="btn" onclick="go(\'leads\')">Открыть базу</button></div>'+(followups.length?followups.map(x=>'<div class="tableline"><span><b>'+esc(x.company||x.name)+'</b><br><span class="muted small">'+esc(x.city||"Город не указан")+' · '+esc(leadStatusLabels[x.status]||x.status)+' · без обновления '+x.age+' дн. · оценка '+x.score+'/100</span></span><button class="btn" onclick="go(\'leads\')">Карточка</button></div>').join(""):'<div class="empty">Добавь компании в разделе «Поиск клиентов», чтобы формировать очередь обработки.</div>')+'<p class="muted small" style="margin:10px 0 0">Система ранжирует только уже добавленные тобой компании. Автоматически найденные или непроверенные организации не подставляются.</p></div>'+
 '<div class="section"><h3>03 · Radar Copilot</h3><span class="muted small">Ответы по данным кабинета</span></div><div class="panel"><h3>Спроси своего помощника</h3><div class="field"><input id="copilotQuestion" placeholder="Например: кому написать сегодня?"></div><div class="actions"><button class="btn" onclick="askCopilot(\'Покажи лучшие заказы\')">Лучшие заказы</button><button class="btn" onclick="askCopilot(\'Кому написать?\')">Кому написать</button><button class="btn" onclick="askCopilot(\'Финансы за всё время\')">Мои финансы</button><button class="btn" onclick="askCopilot(\'Что со спросом?\')">Что востребовано</button></div><button class="btn primary" style="margin-top:10px" onclick="askCopilot()">Спросить</button><div id="copilotAnswer" class="notice" style="margin-top:12px;text-align:left">Помощник анализирует текущую базу заказов, лидов и финансов. Ответы строятся локально по правилам — внешний платный AI пока не подключён.</div></div>'+
 '<div class="notice" style="margin-top:14px">Важно: Client Discovery здесь формирует очередь по твоей базе, Demand Detector анализирует собранные объявления, а Copilot использует только доступные данные. Никаких автоматических сообщений клиентам.</div>';
}
function askCopilot(question){
 const q=String(question||document.getElementById("copilotQuestion")?.value||"").trim().toLowerCase(),orders=Array.isArray(data.orders)?data.orders:[],leads=Array.isArray(data.leads)?data.leads:[],summary=data.summary||{};
 const box=document.getElementById("copilotAnswer");if(!box)return;
 let heading="Краткая сводка",lines=[];
 const best=orders.filter(o=>Number(o.score)>=65&&!["closed","paid","completed"].includes(o.status)).sort((a,b)=>Number(b.score)-Number(a.score)).slice(0,5);
 const pending=leads.filter(x=>!["client","rejected"].includes(x.status)).map(x=>({...x,age:Math.floor((Date.now()-Number(x.updatedAt||x.createdAt||Date.now()))/86400000)})).sort((a,b)=>b.age-a.age).slice(0,6);
 if(/лучш|заказ|заявк|отклик/.test(q)){heading="Лучшие заказы для отклика";lines=best.map((o,i)=>(i+1)+". "+o.title+" — "+o.score+"/100 · "+(o.categoryLabel||"категория не указана"));if(!lines.length)lines=["Пока нет открытых заявок с оценкой 65+. Проверь ленту и источники."];}
 else if(/кому|напис|клиент|лид|контакт|ответ/.test(q)){heading="Кого обработать следующим";lines=pending.map((x,i)=>(i+1)+". "+(x.company||x.name)+" — "+(leadStatusLabels[x.status]||x.status)+", без обновления "+x.age+" дн.");if(!lines.length)lines=["Активных лидов нет. Добавь проверенные компании в базу клиентов."];}
 else if(/финанс|деньг|прибыл|выруч|оплат/.test(q)){heading="Финансовая сводка";lines=["Получено: "+money(summary.received||0),"Расходы: "+money(summary.expenses||0),"Фактическая прибыль: "+money(summary.profit||0),"Ожидаемый остаток к получению: "+money(summary.balance||0),"Ожидаемая прибыль по суммам сделок: "+money(summary.expectedProfit||0)];}
 else if(/спрос|ниш|востреб|направлен/.test(q)){heading="Спрос по собранным заказам";const names={sites:"Сайты",bots:"Telegram-боты",auto:"Автоматизация",other:"Другое"};lines=Object.keys(names).map(k=>{const n=orders.filter(o=>(o.category||"other")===k).length;return names[k]+": "+n+" заявок";}).sort((a,b)=>Number(b.match(/\d+/)?.[0]||0)-Number(a.match(/\d+/)?.[0]||0));}
 else{heading="Что сейчас важно";lines=["Перспективных открытых заказов: "+best.length,"Активных потенциальных клиентов: "+pending.length,"Фактически получено: "+money(summary.received||0),"Рекомендация: сначала обработай просроченные контакты, затем откликнись на лучшие заявки."];}
 box.innerHTML="<b>"+esc(heading)+"</b><br>"+lines.map(x=>esc(x)).join("<br>")+"<p class='muted small' style='margin:10px 0 0'>Расчёт по текущим данным кабинета. Это локальный помощник на правилах, не генеративная AI-модель.</p>";
}

function productIdeaByKey(key){
 const defs={
 booking:{title:"Система онлайн-записи",category:"bots",problem:"Бизнесу нужно принимать записи и управлять расписанием без ручной переписки.",audience:"Салоны, мастера, студии, сервисные компании",solution:"Готовый сервис записи с календарём, уведомлениями и панелью администратора.",features:["Календарь свободных слотов","Подтверждение и отмена записи","Напоминания","Админ-панель"],monetization:"Настройка + ежемесячная поддержка",terms:["запись","записаться","бронирование","бронь","расписание"]},
 leads:{title:"Приём и распределение заявок",category:"bots",problem:"Заявки теряются между мессенджерами и сотрудниками.",audience:"Малый бизнес и команды продаж",solution:"Единый inbox с маршрутизацией заявок, статусами и уведомлениями.",features:["Единый список обращений","Назначение ответственного","Статусы и история","Уведомления"],monetization:"Подписка или внедрение под ключ",terms:["заявк","лид","обращен","форма","принимать заказы"]},
 integration:{title:"Интеграционный мост сервисов",category:"auto",problem:"Данные приходится переносить между разными сервисами вручную.",audience:"Компании с несколькими онлайн-системами",solution:"Готовые интеграции с журналом событий и обработкой ошибок.",features:["Подключение API","Синхронизация данных","Повтор операций","Журнал событий"],monetization:"Оплата за подключение + обслуживание",terms:["интеграц","api","webhook","связать сервис","обмен данными"]},
 reports:{title:"Автоматические отчёты для бизнеса",category:"auto",problem:"Сотрудники тратят время на ручные таблицы и отчёты.",audience:"Предприниматели и менеджеры",solution:"Автоматический сбор показателей и отправка отчётов.",features:["Импорт данных","Шаблоны отчётов","Расписание","Контроль ошибок"],monetization:"Настройка + обслуживание",terms:["отчёт","отчет","таблиц","excel","google sheets","выгрузк"]},
 scraping:{title:"Мониторинг цен и объявлений",category:"auto",problem:"Нужно регулярно отслеживать изменения на сайтах и в объявлениях.",audience:"Магазины, агентства, аналитики",solution:"Сервис наблюдения за разрешёнными публичными страницами и изменениями.",features:["Список отслеживания","История изменений","Уведомления","Экспорт"],monetization:"Подписка по числу объектов",terms:["парсер","парсинг","мониторинг цен","сбор данных"]},
 website:{title:"Конструктор сайтов для одной ниши",category:"sites",problem:"Малым компаниям нужен быстрый сайт с понятной структурой и заявками.",audience:"Одна выбранная ниша локального бизнеса",solution:"Отраслевые шаблоны сайтов с формами, аналитикой и редактированием.",features:["Готовые шаблоны","Форма заявки","Мобильная версия","Редактирование"],monetization:"Плата за запуск + поддержка",terms:["лендинг","сайт","сайта","сайтов","интернет-магазин"]},
 crm:{title:"Мини-CRM для узкой ниши",category:"other",problem:"Универсальные CRM перегружены для простых процессов.",audience:"Микробизнес с повторяющимися продажами или обслуживанием",solution:"Узкая CRM с карточками, статусами, задачами и отчётами.",features:["Карточки клиентов","Воронка","Напоминания","Отчёт"],monetization:"Подписка за пользователя",terms:["crm","клиент","воронк","сделк"]},
 support:{title:"Сервис поддержки и заявок",category:"bots",problem:"Запросы на поддержку теряются в личных сообщениях.",audience:"Студии и сервисные компании",solution:"Лёгкая система обращений с приоритетами и историей решения.",features:["Создание обращения","Приоритеты","История","Оценка решения"],monetization:"Подписка + внедрение",terms:["поддержк","техподдерж","тикет","сопровожд"]}
 };
 return defs[key]||null;
}
function productLabSamples(key){
 const idea=productIdeaByKey(key);if(!idea)return {matches:[],budgets:[]};
 const matches=(data.orders||[]).filter(o=>{const t=(String(o.title||"")+" "+String(o.description||"")).toLowerCase();return idea.terms.some(x=>t.includes(x));});
 const budgets=matches.map(o=>{const t=String(o.title||"")+" "+String(o.description||"");const m=t.match(/(?:бюджет|до|от|цена|стоимость|₽|руб\\.?)[^0-9]{0,12}([0-9][0-9\\s]{2,})/i);return m?Number(m[1].replace(/\\s/g,"")):0;}).filter(x=>x>0&&x<100000000);
 return {matches,budgets};
}
function productLabView(){
 const orders=Array.isArray(data.orders)?data.orders:[],saved=Array.isArray(data.products)?data.products:[];
 const ideas=Object.keys({booking:1,leads:1,integration:1,reports:1,scraping:1,website:1,crm:1,support:1}).map(key=>{const def=productIdeaByKey(key),sample=productLabSamples(key);return {...def,key,matches:sample.matches,budgets:sample.budgets,count:sample.matches.length,average:sample.budgets.length?Math.round(sample.budgets.reduce((a,b)=>a+b,0)/sample.budgets.length):0};}).sort((a,b)=>b.count-a.count);
 const status={idea:"Идея",planned:"Запланирован",building:"В разработке",launched:"Запущен",paused:"На паузе",closed:"Закрыт"},cats={sites:"Сайты",bots:"Боты",auto:"Автоматизация",other:"Инструменты"};
 const savedHtml=saved.map(p=>'<article class="card"><div class="split"><div><span class="tag">'+esc(status[p.status]||"Идея")+'</span><h3 style="margin:8px 0">'+esc(p.title)+'</h3></div><span class="tag">'+esc(cats[p.category]||"Другое")+'</span></div><p class="desc">'+esc(p.problem||"Проблема не указана")+'</p><div class="tableline"><span class="muted">Сигналов спроса при сохранении</span><b>'+Number(p.demandCount||0)+'</b></div><p class="muted small">'+esc(p.solution||"")+'</p><div class="actions"><button class="btn" onclick="changeProductStatus(\''+esc(p.id)+'\')">Статус</button><button class="btn" onclick="editProductIdea(\''+esc(p.id)+'\')">Изменить</button><button class="btn danger" onclick="deleteProductIdea(\''+esc(p.id)+'\')">Удалить</button></div></article>').join("");
 const ideasHtml=ideas.map(x=>{const exists=saved.some(p=>p.title===x.title);return '<article class="card"><div class="split"><div><span class="tag">'+esc(cats[x.category])+'</span><h3 style="margin:8px 0">'+esc(x.title)+'</h3></div><span class="score">'+x.count+' совпадений</span></div><p class="desc">'+esc(x.problem)+'</p><div class="tableline"><span class="muted">Аудитория</span><b>'+esc(x.audience)+'</b></div><div class="tableline"><span class="muted">Средний бюджет в объявлениях</span><b>'+(x.average?money(x.average):"Недостаточно данных")+'</b></div><p class="muted small">'+esc(x.solution)+'</p><p class="muted small">Функции: '+x.features.map(esc).join(" · ")+'</p><p class="muted small">Монетизация: '+esc(x.monetization)+'</p><p class="muted small">Совпадения по ключевым словам — тематический сигнал, не число покупателей.</p><div class="actions"><button class="btn primary" '+(exists?"disabled":"")+' onclick="saveProductSuggestion(\''+x.key+'\')">'+(exists?"Уже сохранено":"＋ Сохранить идею")+'</button><button class="btn" onclick="showProductMatches(\''+x.key+'\')">Объявления ('+x.count+')</button></div></article>';}).join("");
 return '<div class="welcome"><div><h3>Из заказов — в собственные продукты</h3><p>Находим повторяющиеся задачи в твоей ленте и превращаем их в идеи решений.</p></div><div class="welcome-mark">✧</div></div><div class="grid">'+metric("Объявлений",orders.length,"Текущая доступная лента")+metric("Сохранённых идей",saved.length,"Твои продуктовые гипотезы")+metric("Тем анализа",ideas.length,"Тематические группы")+metric("Сигналы спроса",ideas.filter(x=>x.count>0).length,"Есть совпадения")+'</div><div class="section"><h3>Твои продукты</h3><span class="muted small">'+saved.length+' сохранено</span></div><div class="list">'+(savedHtml||'<div class="empty">Пока нет сохранённых идей. Добавь первую из предложений ниже.</div>')+'</div><div class="section"><h3>Обнаруженные продуктовые направления</h3><span class="muted small">По текущей ленте</span></div><div class="list">'+ideasHtml+'</div><div class="notice" style="margin-top:14px">Анализ не сканирует весь интернет и не измеряет объём рынка. Бюджеты извлекаются только из текста объявлений и могут быть неполными. Перед разработкой проверь спрос интервью или тестовым предложением.</div>';
}
async function persistProductIdeas(products){try{const r=await api("product_ideas_save",{products});data.products=r.products||products;render();toast("Сохранено");}catch(e){toast(e.message)}}
function saveProductSuggestion(key){const p=productIdeaByKey(key);if(!p)return;if((data.products||[]).some(x=>x.title===p.title))return toast("Идея уже сохранена");const sample=productLabSamples(key);persistProductIdeas([...(data.products||[]),{...p,id:crypto.randomUUID(),status:"idea",demandCount:sample.matches.length,budgetSamples:sample.budgets,createdAt:Date.now()}]);}
function showProductMatches(key){const s=productLabSamples(key),rows=s.matches.slice(0,25),html=rows.length?rows.map(o=>'<article class="order"><b>'+esc(o.title)+'</b><p class="desc">'+esc(o.description||"Описание отсутствует").slice(0,240)+'</p><div class="meta"><span class="tag">'+esc(o.source)+'</span><span class="tag">'+new Date(o.createdAt||Date.now()).toLocaleDateString("ru-RU")+'</span></div>'+(o.url?'<p><a href="'+esc(o.url)+'" target="_blank" rel="noopener">Открыть источник ↗</a></p>':'')+'</article>').join(""):'<div class="empty">Совпадений нет.</div>';document.getElementById("view").innerHTML='<div class="section"><h3>Объявления по теме</h3><button class="btn" onclick="go(\'products\')">← К лаборатории</button></div><div class="list">'+html+'</div>';}
async function changeProductStatus(id){const p=(data.products||[]).find(x=>x.id===id);if(!p)return;const keys=["idea","planned","building","launched","paused","closed"],names=["Идея","Запланирован","В разработке","Запущен","На паузе","Закрыт"];const n=Number(prompt("Статус:\\n"+keys.map((x,i)=>(i+1)+". "+names[i]).join("\\n")+"\\nВведи номер 1–6:",String(keys.indexOf(p.status)+1)));if(!Number.isInteger(n)||n<1||n>6)return;persistProductIdeas((data.products||[]).map(x=>x.id===id?{...x,status:keys[n-1]}:x));}
async function editProductIdea(id){const p=(data.products||[]).find(x=>x.id===id);if(!p)return;const title=prompt("Название продукта:",p.title);if(title===null)return;if(!title.trim())return toast("Нужно название");const solution=prompt("Описание решения:",p.solution||"");if(solution===null)return;const monetization=prompt("Монетизация:",p.monetization||"");if(monetization===null)return;persistProductIdeas((data.products||[]).map(x=>x.id===id?{...x,title:title.trim(),solution:solution.trim(),monetization:monetization.trim()}:x));}
async function deleteProductIdea(id){if(!confirm("Удалить идею продукта?"))return;persistProductIdeas((data.products||[]).filter(x=>x.id!==id));}

function marketHunterView(){
 const assets=Array.isArray(data.marketAssets)?data.marketAssets:[];
 const invested=assets.reduce((s,a)=>s+Number(a.price||0)+Number(a.upgradeCost||0),0);
 const realized=assets.filter(a=>a.status==="sold").reduce((s,a)=>s+Number(a.salePrice||0)-Number(a.price||0)-Number(a.upgradeCost||0),0);
 const types={site:"Сайт",bot:"Telegram-бот",saas:"SaaS",app:"Приложение",code:"Исходники",domain:"Домен",other:"Другое"};
 const status={watch:"Наблюдаю",review:"Проверяю",planned:"Планирую купить",owned:"Куплен",improving:"Улучшаю",listed:"Выставлен на продажу",sold:"Продан",rejected:"Не подходит"};
 const cards=assets.slice().sort((a,b)=>(b.updatedAt||b.createdAt)-(a.updatedAt||a.createdAt)).map(a=>{
  const cost=Number(a.price||0)+Number(a.upgradeCost||0),net=Number(a.salePrice||0)-cost;
  return '<article class="card"><div class="split"><div><span class="tag">'+esc(types[a.type]||"Актив")+'</span><h3 style="margin:8px 0">'+esc(a.title)+'</h3></div><span class="tag">'+esc(status[a.status]||"Наблюдаю")+'</span></div>'+
   '<p class="desc">'+esc(a.description||"Описание не добавлено")+'</p><div class="metrics">'+metric("Цена продавца",money(a.price),"Покупка") + metric("Улучшения",money(a.upgradeCost),"Планируемые расходы")+metric("Потенциал",money(net),net>=0?"До комиссии и налогов":"Пока убыток")+'</div>'+
   '<div class="meta">'+(a.sourceUrl?'<a href="'+esc(a.sourceUrl)+'" target="_blank" rel="noopener">Открыть объявление ↗</a>':'<span class="tag">Без ссылки</span>')+'<span class="tag">'+esc(a.source||"Ручное добавление")+'</span></div>'+
   '<div class="actions"><button class="btn" onclick="editMarketAsset(\''+esc(a.id)+'\')">Изменить</button><button class="btn" onclick="cycleMarketStatus(\''+esc(a.id)+'\')">Статус</button><button class="btn danger" onclick="deleteMarketAsset(\''+esc(a.id)+'\')">Удалить</button></div></article>';
 }).join("");
 return '<div class="section"><div class="split"><div><h3>MARKET HUNTER</h3><p class="muted">Каталог цифровых активов: сайты, боты, SaaS, приложения и исходный код.</p></div><button class="btn primary" onclick="addMarketAsset()">＋ Добавить актив</button></div></div>'+
 '<div class="metrics">'+metric("Активов",assets.length,"В личной базе")+metric("Вложено",money(invested),"Цена + улучшения")+metric("Результат продаж",money(realized),"По отмеченным продажам")+'</div>'+
 '<div class="panel" style="margin-top:14px"><div class="split"><div><h3>Калькулятор сделки</h3><p class="muted small">Расчёт сценария покупки и перепродажи. Не является оценкой рыночной стоимости.</p></div><span class="tag">Сценарий</span></div>'+
 '<div class="formgrid"><div class="field"><label>Покупка, ₽</label><input id="mhBuy" type="number" min="0" value="10000" oninput="updateMarketCalc()"></div><div class="field"><label>Улучшения, ₽</label><input id="mhImprove" type="number" min="0" value="3000" oninput="updateMarketCalc()"></div><div class="field"><label>План продажи, ₽</label><input id="mhSell" type="number" min="0" value="25000" oninput="updateMarketCalc()"></div><div class="field"><label>Чистый доход в месяц, ₽</label><input id="mhMonthly" type="number" min="0" value="3000" oninput="updateMarketCalc()"></div></div>'+
 '<div class="metrics" id="mhCalcResult">'+metric("Затраты",money(13000),"Покупка + улучшения")+metric("Разница",money(12000),"До комиссий и налогов")+metric("ROI","92%","От затрат")+'</div><p class="muted small" id="mhCalcHint">Срок окупаемости рассчитывается по введённому ежемесячному чистому доходу.</p></div>'+
 '<div class="section"><h3>Мои активы <span class="tag">'+assets.length+'</span></h3></div>'+(cards||'<div class="panel empty"><h3>Пока нет активов</h3><p class="muted">Добавь найденное объявление вручную. Market Hunter сохранит ссылку, цену, статус и расчёт сделки.</p><button class="btn primary" onclick="addMarketAsset()">Добавить первый актив</button></div>')+
 '<div class="panel" style="margin-top:14px"><h3>Источники для поиска</h3><p class="muted small">Открывай площадки, находи интересные предложения и сохраняй их ссылками. Автоматический сбор включается только при наличии разрешённого API, RSS или согласия площадки.</p><div class="actions"><a class="btn" href="https://www.telderi.ru/ru/search/all" target="_blank" rel="noopener">Telderi ↗</a><a class="btn" href="https://microns.io/" target="_blank" rel="noopener">Microns ↗</a><a class="btn" href="https://flippa.com/" target="_blank" rel="noopener">Flippa ↗</a></div></div>';
}
async function saveMarketAssets(assets){try{const r=await api("market_assets_save",{assets});data.marketAssets=r.assets;toast("Активы сохранены");render()}catch(e){toast(e.message)}}
async function addMarketAsset(){
 const title=prompt("Название цифрового актива:");if(title===null)return;if(!title.trim())return toast("Нужно название");
 const url=prompt("Ссылка на объявление (можно оставить пустой):","");if(url===null)return;
 const price=prompt("Цена продавца, ₽:","0");if(price===null)return;
 const description=prompt("Краткое описание / что продаётся:","");if(description===null)return;
 const typeRaw=prompt("Тип: site / bot / saas / app / code / domain / other","site");if(typeRaw===null)return;
 const types=["site","bot","saas","app","code","domain","other"],type=types.includes(typeRaw.trim().toLowerCase())?typeRaw.trim().toLowerCase():"other";
 const assets=[...(data.marketAssets||[]),{id:crypto.randomUUID(),title:title.trim(),sourceUrl:url.trim(),price:Number(price)||0,upgradeCost:0,salePrice:0,description:description.trim(),type,status:"watch",source:"Добавлено вручную",createdAt:Date.now()}];
 await saveMarketAssets(assets);
}
async function editMarketAsset(id){
 const a=(data.marketAssets||[]).find(x=>x.id===id);if(!a)return;
 const title=prompt("Название:",a.title);if(title===null)return;if(!title.trim())return;
 const price=prompt("Цена покупки / продавца, ₽:",String(a.price||0));if(price===null)return;
 const upgradeCost=prompt("Планируемые расходы на улучшение, ₽:",String(a.upgradeCost||0));if(upgradeCost===null)return;
 const salePrice=prompt("Целевая цена продажи, ₽:",String(a.salePrice||0));if(salePrice===null)return;
 const description=prompt("Описание:",a.description||"");if(description===null)return;
 const assets=data.marketAssets.map(x=>x.id===id?{...x,title:title.trim(),price:Number(price)||0,upgradeCost:Number(upgradeCost)||0,salePrice:Number(salePrice)||0,description:description.trim()}:x);
 await saveMarketAssets(assets);
}
async function cycleMarketStatus(id){
 const a=(data.marketAssets||[]).find(x=>x.id===id);if(!a)return;
 const keys=["watch","review","planned","owned","improving","listed","sold","rejected"],names=["Наблюдаю","Проверяю","Планирую купить","Куплен","Улучшаю","Выставлен на продажу","Продан","Не подходит"];
 const n=Number(prompt("Выбери статус:\n"+keys.map((x,i)=>(i+1)+". "+names[i]).join("\n")+"\nВведи номер:",String(Math.max(0,keys.indexOf(a.status))+1)));
 if(!Number.isInteger(n)||n<1||n>keys.length)return;
 await saveMarketAssets(data.marketAssets.map(x=>x.id===id?{...x,status:keys[n-1]}:x));
}
async function deleteMarketAsset(id){if(!confirm("Удалить актив из Market Hunter?"))return;await saveMarketAssets((data.marketAssets||[]).filter(x=>x.id!==id))}
function updateMarketCalc(){
 const buy=Number(document.getElementById("mhBuy")?.value)||0,improve=Number(document.getElementById("mhImprove")?.value)||0,sell=Number(document.getElementById("mhSell")?.value)||0,monthly=Number(document.getElementById("mhMonthly")?.value)||0;
 const cost=buy+improve,delta=sell-cost,roi=cost>0?Math.round(delta/cost*100):0,months=monthly>0?(cost/monthly):null;
 const node=document.getElementById("mhCalcResult");if(node)node.innerHTML=metric("Затраты",money(cost),"Покупка + улучшения")+metric("Разница",money(delta),delta>=0?"До комиссий и налогов":"Потенциальный убыток")+metric("ROI",roi+"%","От затрат");
 const hint=document.getElementById("mhCalcHint");if(hint)hint.textContent=months===null?"Укажи ежемесячный чистый доход, чтобы рассчитать срок окупаемости.":"Ориентировочная окупаемость: "+months.toFixed(1).replace(".",",")+" мес. Расчёт не учитывает комиссии, налоги и непредвиденные расходы.";
}

let searchMode="orders",assetMode="products",manageMode="settings";
function workspaceTabs(active,items,callback){return '<div class="workspace-tabs">'+items.map(([key,label])=>'<button class="workspace-tab '+(active===key?'active':'')+'" onclick="'+callback+'(\''+key+'\')">'+label+'</button>').join("")+'</div>'}
function setSearchMode(v){if(searchMode!==v)saveNavigationSnapshot();searchMode=v;render()}
function setAssetMode(v){if(assetMode!==v)saveNavigationSnapshot();assetMode=v;render()}
function setManageMode(v){if(manageMode!==v)saveNavigationSnapshot();manageMode=v;render()}
function searchWorkspaceView(){
 const views={orders:ordersView,companies:businessHunterView,demand:opportunitiesView,sources:sourcesView,clientradar:clientRadarView};
 const tabs=[["orders","Заказы"],["companies","Компании"],["demand","Спрос"],["sources","Источники"],["clientradar","Аудит"]];
 return workspaceTabs(searchMode,tabs,"setSearchMode")+views[searchMode]();
}
function productAndGrowthView(){return productLabView()+'<div class="section"><h3>Развитие и гипотезы</h3></div>'+growthLabView()}
function productWorkspaceView(){const views={products:productAndGrowthView,market:marketHunterView};return workspaceTabs(assetMode,[["products","Продукты и развитие"],["market","Активы"]],"setAssetMode")+views[assetMode]()}
function manageWorkspaceView(){const views={settings:settingsView,analytics:analyticsView};return workspaceTabs(manageMode,[["settings","Настройки"],["analytics","Аналитика"]],"setManageMode")+views[manageMode]()}
let studioEditingId="";
function studioView(){
 const articles=Array.isArray(data.studioArticles)?data.studioArticles:[];
 const inquiries=Array.isArray(data.studioInquiries)?data.studioInquiries:[];
 const automation=data.studioAutomation||{enabled:false,topics:[]};
 const statusLabel={draft:"Черновик",scheduled:"Запланирована",published:"Опубликована"};
 const articleRows=articles.length?articles.map(a=>'<div class="tableline" style="align-items:flex-start"><div style="min-width:0;flex:1"><b>'+esc(a.title)+'</b><div class="muted small">'+esc(statusLabel[a.status]||a.status)+' · /blog/'+esc(a.slug||"")+'</div><div class="muted small">'+esc(a.description||"")+'</div></div><div class="actions"><button class="btn" onclick="studioEditArticle(\''+esc(a.id)+'\')">Изменить</button><button class="btn danger" onclick="studioDeleteArticle(\''+esc(a.id)+'\')">Удалить</button></div></div>').join(""):'<div class="empty">Пока нет материалов. Создай первую статью ниже.</div>';
 const inquiryRows=inquiries.length?inquiries.slice(0,30).map(q=>'<div class="order"><div class="orderhead"><b>'+esc(q.name)+'</b><span class="tag">'+esc(({new:"Новая",in_progress:"В работе",done:"Завершена",spam:"Спам"})[q.status]||"Новая")+'</span></div><p class="desc">'+esc(q.message)+'</p><div class="meta"><span class="tag">'+esc(q.contact)+'</span><span class="tag">'+new Date(Number(q.createdAt)||Date.now()).toLocaleString("ru-RU")+'</span></div><div class="actions"><button class="btn" onclick="studioSetInquiryStatus(\''+esc(q.id)+'\',\'in_progress\')">В работу</button><button class="btn good" onclick="studioSetInquiryStatus(\''+esc(q.id)+'\',\'done\')">Готово</button><button class="btn danger" onclick="studioSetInquiryStatus(\''+esc(q.id)+'\',\'spam\')">Спам</button></div></div>').join(""):'<div class="empty">Заявок с сайта пока нет.</div>';
 return '<div class="welcome"><div><h3>Radar Studio</h3><p>Публичный сайт, контент и входящие обращения в одном месте.</p></div><div class="welcome-mark">✦</div></div>'+
 '<div class="grid">'+metric("Материалы",articles.length,"Все статьи и черновики")+metric("Опубликовано",articles.filter(a=>a.status==="published").length,"Видны в публичном блоге")+metric("Запланировано",articles.filter(a=>a.status==="scheduled").length,"Публикация по расписанию")+metric("Заявки",inquiries.filter(q=>q.status!=="spam").length,"Обращения с сайта")+'</div>'+
 '<div class="section"><h3>Публичный сайт</h3><a class="btn primary" href="/" target="_blank" rel="noopener">Открыть сайт ↗</a></div><div class="panel"><div class="split"><b>Radar Studio</b><span class="tag">Публичная витрина</span></div><p class="muted small">Главная, страницы услуг, демонстрационные решения, блог и форма заявки уже подключены к Worker.</p><div class="actions"><a class="btn" href="/services/websites" target="_blank" rel="noopener">Страница услуг</a><a class="btn" href="/blog" target="_blank" rel="noopener">Блог</a><a class="btn" href="/sitemap.xml" target="_blank" rel="noopener">Sitemap</a></div></div>'+
 '<div class="section"><h3>Редактор материалов</h3><span class="muted small">Создание и отложенная публикация</span></div><div class="panel"><input type="hidden" id="studioArticleId"><div class="field"><label>Тема для AI-черновика</label><input id="studioTopic" maxlength="240" placeholder="Например: Как автоматизировать запись клиентов через Telegram"></div><div class="actions"><button class="btn primary" onclick="studioGenerateDraft()">✦ Сгенерировать черновик Gemini</button><span class="muted small">AI-генерация доступна после настройки Gemini API Key</span></div><div class="field"><label>Заголовок</label><input id="studioTitle" maxlength="180" placeholder="Например: Как принимать заявки с сайта в Telegram"></div><div class="field"><label>Краткое описание для поисковой выдачи</label><textarea id="studioDescription" rows="2" maxlength="320" placeholder="О чём материал и какую задачу он помогает решить"></textarea></div><div class="field"><label>Текст статьи</label><textarea id="studioContent" rows="12" maxlength="18000" placeholder="Полезный материал: проблема, решение, примеры, практические шаги и вывод."></textarea></div><div class="formgrid"><div class="field"><label>Статус</label><select id="studioStatus"><option value="draft">Черновик</option><option value="scheduled">Запланировать</option><option value="published">Опубликовать сразу</option></select></div><div class="field"><label>Дата и время публикации</label><input id="studioPublishAt" type="datetime-local"></div></div><p class="muted small">Отложенные публикации проверяются планировщиком Worker каждые 15 минут. Публикация доступна только после сохранения статьи.</p><div class="actions"><button class="btn primary" onclick="studioSaveArticle()">Сохранить материал</button><button class="btn" onclick="studioResetEditor()">Новая статья</button></div></div>'+
 '<div class="section"><h3>Автопилот контента</h3><span class="muted small">Раз в неделю</span></div><div class="panel"><label style="display:flex;align-items:center;gap:10px;font-weight:700"><input id="studioAutoEnabled" type="checkbox" style="width:auto" '+(automation.enabled?'checked':'')+'> Генерировать новую статью автоматически</label><p class="muted small">По понедельникам в 10:00 по Москве Gemini создаёт один черновик по очередной теме. Он не публикуется без твоего подтверждения.</p><div class="field"><label>Очередь тем — по одной на строку (минимум 3)</label><textarea id="studioAutoTopics" rows="5" placeholder="Как выбрать Telegram-бота для малого бизнеса&#10;Когда бизнесу нужен сайт, а когда лендинг&#10;Как связать сайт с Telegram">'+esc((automation.topics||[]).join("\n"))+'</textarea></div><button class="btn primary" onclick="studioSaveAutomation()">Сохранить настройки автопилота</button><p class="muted small">'+(data.studioAiReady?'Gemini подключён.':'Для работы добавь GEMINI_API_KEY в Cloudflare Worker Secrets.')+(automation.lastGeneratedAt?' Последний черновик: '+new Date(automation.lastGeneratedAt).toLocaleString("ru-RU"):'')+'</p></div>'+
 '<div class="section"><h3>Материалы</h3><span class="muted small">'+articles.length+' шт.</span></div><div class="panel">'+articleRows+'</div>'+
 '<div class="section"><h3>Входящие заявки</h3><span class="muted small">'+inquiries.length+' всего</span></div><div class="list">'+inquiryRows+'</div>'+
 '<div class="panel" style="margin-top:14px"><b>Автоматизация контента</b><p class="muted small">Gemini создаёт черновики по кнопке и по недельному расписанию, если включить автопилот. Отложенные статьи публикуются планировщиком Worker. Для автоматической отправки публикаций в Telegram-канал задай STUDIO_CHANNEL_ID и STUDIO_PUBLIC_URL. AI-материалы остаются черновиками до твоего подтверждения.</p></div>';
}
async function studioSaveAutomation(){const enabled=!!document.getElementById("studioAutoEnabled")?.checked,topics=(document.getElementById("studioAutoTopics")?.value||"").split(/\r?\n/).map(x=>x.trim()).filter(Boolean);try{await api("studio_automation_save",{enabled,topics});toast("Автопилот сохранён");await loadData()}catch(e){toast(e.message)}}
async function studioGenerateDraft(){const topic=(document.getElementById("studioTopic")?.value||document.getElementById("studioTitle")?.value||"").trim();if(!topic){toast("Сначала укажи тему статьи");return}if(!data?.studioAiReady){toast("Добавь GEMINI_API_KEY в Cloudflare Worker Secrets");return}const button=document.querySelector('[onclick="studioGenerateDraft()"]');if(button){button.disabled=true;button.textContent="Gemini готовит статью…"}try{const result=await api("studio_generate_draft",{topic});toast("AI-черновик создан");await loadData();studioEditArticle(result.article.id)}catch(e){toast(e.message)}finally{if(button){button.disabled=false;button.textContent="✦ Сгенерировать черновик Gemini"}}}
function studioResetEditor(){studioEditingId="";["studioArticleId","studioTitle","studioDescription","studioContent","studioPublishAt"].forEach(id=>{const el=document.getElementById(id);if(el)el.value=""});const status=document.getElementById("studioStatus");if(status)status.value="draft"}
function studioEditArticle(id){const a=(data.studioArticles||[]).find(x=>x.id===id);if(!a)return;studioEditingId=a.id;document.getElementById("studioArticleId").value=a.id;document.getElementById("studioTitle").value=a.title||"";document.getElementById("studioTopic").value=a.topic||a.title||"";document.getElementById("studioDescription").value=a.description||"";document.getElementById("studioContent").value=a.content||"";document.getElementById("studioStatus").value=a.status||"draft";document.getElementById("studioPublishAt").value=a.publishAt?new Date(a.publishAt-Date.getTimezoneOffset()*60000).toISOString().slice(0,16):"";document.getElementById("studioTitle").scrollIntoView({behavior:"smooth",block:"center"});toast("Материал загружен в редактор")}
async function studioSaveArticle(){const title=document.getElementById("studioTitle").value,description=document.getElementById("studioDescription").value,content=document.getElementById("studioContent").value,status=document.getElementById("studioStatus").value,raw=document.getElementById("studioPublishAt").value,publishAt=raw?new Date(raw).getTime():0;try{const result=await api("studio_article_save",{id:studioEditingId,title,description,content,status,publishAt});studioEditingId=result.article.id;toast("Материал сохранён");await loadData()}catch(e){toast(e.message)}}
async function studioDeleteArticle(id){if(!confirm("Удалить материал?"))return;try{await api("studio_article_delete",{id});toast("Материал удалён");await loadData()}catch(e){toast(e.message)}}
async function studioSetInquiryStatus(id,status){try{await api("studio_inquiry_status",{id,status});toast("Статус заявки обновлён");await loadData()}catch(e){toast(e.message)}}

function render(){const titles={home:"Главная",command:"Рабочий центр",orders:"Заказы",businesshunter:"Разведка бизнеса",crm:"Продажи и CRM",finance:"Финансы",tasks:"Задачи",sources:"Источники и интеграции",analytics:"Управление",opportunities:"Поиск и возможности",leads:"Продажи и CRM",clientradar:"Поиск и возможности",growth:"Продукты и активы",products:"Продукты и активы",market:"Продукты и активы",settings:"Управление",studio:"Radar Studio"};document.getElementById("pageTitle").textContent=titles[page];document.getElementById("nav").querySelectorAll("button[data-page]").forEach(b=>b.classList.toggle("active",b.dataset.page===page||(["opportunities","clientradar","businesshunter","sources"].includes(page)&&b.dataset.page==="orders")||(["market","growth"].includes(page)&&b.dataset.page==="products")||(page==="analytics"&&b.dataset.page==="settings")));document.getElementById("mobilebar").querySelectorAll("button[data-page]").forEach(b=>b.classList.toggle("active",b.dataset.page===page||(["opportunities","clientradar","businesshunter","sources"].includes(page)&&b.dataset.page==="orders")||(["market","growth"].includes(page)&&b.dataset.page==="products")||(page==="leads"&&b.dataset.page==="crm")));const views={home,command:commandCenterView,orders:searchWorkspaceView,businesshunter:businessHunterView,crm:crmView,finance:financeView,tasks:tasksView,sources:sourcesView,analytics:analyticsView,opportunities:opportunitiesView,leads:leadsView,clientradar:clientRadarView,growth:growthLabView,products:productWorkspaceView,market:marketHunterView,settings:manageWorkspaceView,studio:studioView};document.getElementById("view").innerHTML=views[page]()}
function closeMore(){document.getElementById("moreSheet")?.classList.add("hidden");document.getElementById("moreBackdrop")?.classList.add("hidden")}
function toggleMore(){const sheet=document.getElementById("moreSheet"),back=document.getElementById("moreBackdrop");if(!sheet||!back)return;const opening=sheet.classList.contains("hidden");sheet.classList.toggle("hidden",!opening);back.classList.toggle("hidden",!opening)}
try{if(!history.state?.fr31)history.replaceState({fr31:true,root:true},"",location.hash||"#home")}catch{}
function saveNavigationSnapshot(){const node=document.getElementById("view");if(!node)return;pageHistory.push({page,html:node.innerHTML,selected,searchMode,assetMode,manageMode,crmMode});if(pageHistory.length>40)pageHistory.shift();try{history.pushState({fr31:true,depth:pageHistory.length},"","#"+page)}catch{}}
function restorePreviousNavigation(){const previous=pageHistory.pop();if(!previous){page="home";selected=null;render();return}page=previous.page;selected=previous.selected||null;searchMode=previous.searchMode||searchMode;assetMode=previous.assetMode||assetMode;manageMode=previous.manageMode||manageMode;crmMode=previous.crmMode||crmMode;render();const node=document.getElementById("view");if(node)node.innerHTML=previous.html}
function go(p){closeMore();if(page!==p){saveNavigationSnapshot();page=p;selected=null;render()}}
function goBack(){closeMore();if(!pageHistory.length){goHome();return}try{if(history.state?.fr31&&history.length>1){history.back();return}}catch{}restorePreviousNavigation()}
function goHome(){closeMore();pageHistory.length=0;page="home";selected=null;try{history.replaceState({fr31:true,root:true},"","#home")}catch{}render()}
window.addEventListener("popstate",()=>{if(pageHistory.length)restorePreviousNavigation();else if(page!=="home"){page="home";selected=null;render()}});
function openOrder(id){const target=(data.orders||[]).find(x=>x.id===id);if(!target)return;saveNavigationSnapshot();selected=target;const o=selected;const stageOptions=Object.entries(labels).map(([k,v])=>'<option value="'+k+'" '+(o.status===k?"selected":"")+'>'+v+'</option>').join("");document.getElementById("view").innerHTML='<div class="section deal-topbar"><div><div class="eyebrow">DEAL WORKSPACE · '+esc(o.id)+'</div><h3>Карточка сделки</h3></div><button class="btn" onclick="goBack()">← Назад к списку</button></div><div class="deal-summary"><div class="deal-summary-main"><span class="muted small">Проект</span><b>'+esc(o.title)+'</b><span class="deal-tags"><span class="tag">'+esc(labels[o.status]||"Новый")+'</span><span class="tag">Оценка '+Number(o.score||0)+'/100</span>'+(o.deadline?'<span class="tag">Срок: '+esc(o.deadline)+'</span>':'<span class="tag">Без дедлайна</span>')+'</span></div><div class="deal-summary-money"><span class="muted small">Сумма проекта</span><b>'+money(o.dealAmount)+'</b><span class="muted small">Получено '+money(o.received)+' · Остаток '+money(o.balance)+'</span></div></div><div class="deal-shortcuts"><button class="btn" onclick="document.getElementById(\'dealStatus\')?.scrollIntoView({behavior:\'smooth\',block:\'center\'})">Этап</button><button class="btn" onclick="document.getElementById(\'clientName\')?.scrollIntoView({behavior:\'smooth\',block:\'center\'})">Клиент</button><button class="btn" onclick="document.getElementById(\'dealAmount\')?.scrollIntoView({behavior:\'smooth\',block:\'center\'})">Финансы</button><button class="btn" onclick="document.getElementById(\'orderNote\')?.scrollIntoView({behavior:\'smooth\',block:\'center\'})">Заметки</button><button class="btn" onclick="document.getElementById(\'reminderDate\')?.scrollIntoView({behavior:\'smooth\',block:\'center\'})">Напоминание</button></div><div class="panel"><div class="orderhead"><h3>'+esc(o.title)+'</h3><b class="score">'+o.score+'/100</b></div><p class="desc">'+esc(o.description)+'</p><div class="meta"><span class="tag">'+esc(o.categoryLabel)+'</span><span class="tag">'+esc(o.source)+'</span><span class="tag">ID: '+esc(o.id)+'</span></div>'+(o.contactUrl?'<p><a class="btn primary" style="display:inline-flex;text-decoration:none" href="'+esc(o.contactUrl)+'" target="_blank" rel="noopener">✉️ Связаться с заказчиком '+(o.contactHandle?'(@'+esc(o.contactHandle)+')':'↗')+'</a></p>':'<p class="muted small">Прямой контакт в публикации не обнаружен — открой оригинал и проверь автора.</p>')+(o.url?'<p><a style="color:#aaa2ff" href="'+esc(o.url)+'" target="_blank" rel="noopener">Открыть оригинал ↗</a></p>':'')+'<div class="field"><label>Этап сделки</label><select id="dealStatus">'+stageOptions+'</select></div><button class="btn primary" onclick="saveStatus(\''+esc(o.id)+'\')">Сохранить этап</button><button class="btn" onclick="toggleFavorite(\''+esc(o.id)+'\','+(!o.favorite)+')">'+(o.favorite?"★ Убрать из избранного":"☆ В избранное")+'</button></div><div class="panel" style="margin-top:12px"><div class="row" style="justify-content:space-between;align-items:center;gap:10px"><h3>✍️ Персональный отклик</h3><span class="tag">Черновик</span></div><p class="muted small">Сформируй сообщение по описанию заказа, отредактируй его и скопируй. Отправка заказчику — только вручную.</p><div class="field"><label>Мой шаблон</label><select id="savedPitchTemplate"><option value="">Выбрать сохранённый шаблон…</option>'+(data.pitchTemplates||[]).filter(t=>t.category==="all"||t.category===o.category).map(t=>'<option value="'+esc(t.id)+'">'+esc(t.title)+'</option>').join("")+'</select><button class="btn" style="margin-top:8px" onclick="applyPitchTemplate()">Применить шаблон</button></div><div class="field"><label>Стиль сообщения</label><select id="pitchTone"><option value="business">Деловой и уверенный</option><option value="friendly">Дружелюбный</option><option value="short">Короткий</option></select></div><textarea id="pitchDraft" rows="9" placeholder="Нажми «Сформировать отклик» — здесь появится текст, который можно отредактировать."></textarea><div class="actions"><button class="btn primary" onclick="generatePitchDraft()">✍️ Сформировать отклик</button><button class="btn" onclick="copyPitchDraft()">Копировать текст</button></div><p class="muted small" id="pitchHint">Проверяй обещания, цену и сроки перед отправкой.</p></div><div class="orderdetail"><div class="panel"><h3>Клиент и договорённости</h3><div class="field"><label>Имя / ник клиента</label><input id="clientName" value="'+esc(o.clientName)+'" placeholder="Имя клиента"></div><div class="field"><label>Контакт (Telegram, телефон, email)</label><input id="clientContact" value="'+esc(o.clientContact)+'" placeholder="@username"></div><div class="field"><label>Бюджет клиента</label><input id="clientBudget" value="'+esc(o.clientBudget)+'" placeholder="Например, 20 000 ₽"></div><div class="field"><label>Срок / дедлайн</label><input id="clientDeadline" value="'+esc(o.deadline)+'" placeholder="До 25 декабря"></div><button class="btn primary" onclick="saveProfile(\''+esc(o.id)+'\')">Сохранить клиента</button></div><div class="panel"><h3>Финансы сделки</h3><div class="formgrid"><div class="field"><label>Сумма сделки, ₽</label><input id="dealAmount" type="number" min="0" value="'+o.dealAmount+'"></div><div class="field"><label>Получено, ₽</label><input id="dealReceived" type="number" min="0" value="'+o.received+'"></div><div class="field"><label>Расходы, ₽</label><input id="dealExpenses" type="number" min="0" value="'+o.expenses+'"></div></div><div class="tableline"><span class="muted">Остаток к оплате</span><b>'+money(o.balance)+'</b></div><div class="tableline"><span class="muted">Фактическая прибыль</span><b>'+money(o.profit)+'</b></div><button class="btn primary" onclick="saveFinance(\''+esc(o.id)+'\')">Сохранить финансы</button><h3 style="margin-top:20px">Журнал платежей</h3><div class="formgrid"><div class="field"><label>Сумма платежа, ₽</label><input id="paymentAmount" type="number" min="1" placeholder="Например, 5000"></div><div class="field"><label>Дата платежа</label><input id="paymentDate" type="date"></div></div><div class="field"><label>Комментарий</label><input id="paymentNote" placeholder="Аванс, доплата, финальный расчёт"></div><button class="btn good" onclick="addPayment(selected.id)">Добавить платёж</button><p class="muted small">Платежи фиксируются отдельно и учитываются в общей сумме «Получено». Записи можно удалить ниже после обновления карточки.</p><div class="tableline"><span>Записей платежей</span><b>'+((o.payments||[]).length)+'</b></div>'+(o.payments||[]).slice().sort((a,b)=>b.date-a.date).map(p=>'<div class="tableline"><span><b>'+money(p.amount)+'</b><br><span class="muted small">'+new Date(p.date).toLocaleDateString("ru-RU")+' · '+esc(p.note||"Оплата по сделке")+'</span></span><span><button class="btn" onclick="editPayment(\''+esc(o.id)+'\',\''+esc(p.id)+'\')">Изменить</button> <button class="btn danger" onclick="deletePayment(\''+esc(o.id)+'\',\''+esc(p.id)+'\')">Удалить</button></span></div>').join("")+'</div></div><div class="orderdetail" style="margin-top:12px"><div class="panel"><h3>Заметка по заявке</h3><textarea id="orderNote" placeholder="Важные детали, договорённости, что сделать дальше…">'+esc(o.note)+'</textarea><button class="btn primary" onclick="saveNote(\''+esc(o.id)+'\')">Сохранить заметку</button><button class="btn danger" onclick="deleteNote(\''+esc(o.id)+'\')">Удалить заметку</button><h3 style="margin-top:22px">История общения</h3>'+(o.history||[]).slice().reverse().map(e=>'<div class="tableline"><span>'+esc(e.text)+'<br><span class="muted small">'+new Date(e.at).toLocaleString("ru-RU")+'</span></span><span><button class="btn" onclick="editHistory(\''+esc(o.id)+'\',\''+esc(e.id)+'\')">Изменить</button> <button class="btn danger" onclick="removeHistory(\''+esc(o.id)+'\',\''+esc(e.id)+'\')">Удалить</button></span></div>').join("")+'<div class="field"><label>Новая запись в истории общения</label><textarea id="historyText" placeholder="Например: отправил предложение, ждём ответ…"></textarea></div><button class="btn primary" onclick="addHistory(\''+esc(o.id)+'\')">Добавить в историю</button></div><div class="panel"><h3>Напоминание</h3><div class="field"><label>Дата и время</label><input id="reminderDate" type="datetime-local"></div><div class="field"><label>Что напомнить</label><input id="reminderNote" value="'+esc(o.reminder?.note||"Связаться с клиентом")+'"></div>'+(o.reminder?'<p class="desc">Текущее: '+new Date(o.reminder.dueAt).toLocaleString("ru-RU")+'</p><button class="btn danger" onclick="deleteReminder(\''+esc(o.id)+'\')">Удалить напоминание</button>':'')+'<button class="btn primary" onclick="saveReminder(\''+esc(o.id)+'\')">Поставить напоминание</button><p class="muted small">Напоминание придёт в Telegram.</p></div></div>'}
function templateText(template,order){const values={project:order.title||"ваш проект",client:order.clientName||"",budget:order.clientBudget||"не указан",category:order.categoryLabel||"проект"};return String(template||"").replace(/\{\{(project|client|budget|category)\}\}/g,(m,k)=>String(values[k]||""));}
async function savePitchTemplate(){const title=document.getElementById("newPitchTemplateTitle")?.value.trim(),category=document.getElementById("newPitchTemplateCategory")?.value||"all",content=document.getElementById("newPitchTemplateContent")?.value.trim();if(!title||!content)return toast("Заполни название и текст шаблона");const templates=[...(data.pitchTemplates||[])];if(templates.length>=50)return toast("Достигнут лимит в 50 шаблонов");templates.push({id:crypto.randomUUID(),title,category,content});try{const r=await api("pitch_templates_save",{templates});data.pitchTemplates=r.templates;toast("Шаблон сохранён");render()}catch(e){toast(e.message)}}
async function editPitchTemplate(id){const t=(data.pitchTemplates||[]).find(x=>x.id===id);if(!t)return;const title=prompt("Название шаблона",t.title);if(title===null)return;const content=prompt("Текст шаблона",t.content);if(content===null)return;if(!title.trim()||!content.trim())return toast("Название и текст не должны быть пустыми");const templates=data.pitchTemplates.map(x=>x.id===id?{...x,title:title.trim(),content:content.trim()}:x);try{const r=await api("pitch_templates_save",{templates});data.pitchTemplates=r.templates;toast("Шаблон обновлён");render()}catch(e){toast(e.message)}}
async function deletePitchTemplate(id){if(!confirm("Удалить этот шаблон?"))return;const templates=(data.pitchTemplates||[]).filter(x=>x.id!==id);try{const r=await api("pitch_templates_save",{templates});data.pitchTemplates=r.templates;toast("Шаблон удалён");render()}catch(e){toast(e.message)}}
function applyPitchTemplate(){if(!selected)return;const id=document.getElementById("savedPitchTemplate")?.value,t=(data.pitchTemplates||[]).find(x=>x.id===id);if(!t)return toast("Сначала выбери шаблон");const field=document.getElementById("pitchDraft");if(field)field.value=templateText(t.content,selected);toast("Шаблон применён — проверь и отредактируй текст")}
function buildPitchDraft(order,tone="business"){
  const title=String(order.title||"ваш проект").replace(/\s+/g," ").trim().slice(0,160);
  const desc=String(order.description||"").replace(/https?:\/\/\S+/gi," ").replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim();
  const category=order.category||"other";
  const config={
    sites:{service:"созданием или доработкой сайта",steps:["разобрать структуру и задачи сайта","согласовать нужные разделы и функциональность","предусмотреть корректное отображение на телефонах"],questions:"Подскажите, пожалуйста, есть ли уже пример сайта или готовое техническое задание?"},
    bots:{service:"разработкой Telegram-бота",steps:["описать сценарии пользователя и логику кнопок","согласовать интеграции и необходимые уведомления","продумать администрирование и дальнейшую поддержку"],questions:"Подскажите, какие основные действия должен выполнять бот и нужны ли интеграции с другими сервисами?"},
    auto:{service:"автоматизацией процесса и интеграциями",steps:["определить источники и получателей данных","согласовать правила обработки и автоматические действия","предусмотреть проверку ошибок и удобное управление"],questions:"Подскажите, с какими сервисами нужно связать процесс и какие операции сейчас выполняются вручную?"},
    other:{service:"реализацией задачи",steps:["уточнить ожидаемый результат","разбить работу на понятные этапы","согласовать критерии готовности"],questions:"Можете немного подробнее описать желаемый результат и основные требования?"}
  }[category]||{service:"реализацией задачи",steps:["уточнить требования","согласовать этапы","определить критерии готовности"],questions:"Расскажите, пожалуйста, подробнее о задаче."};
  const greeting=tone==="friendly"?"Здравствуйте! Посмотрел вашу задачу — готов обсудить её и помочь с реализацией.":tone==="short"?"Здравствуйте! Готов обсудить ваш проект и предложить решение.":"Здравствуйте! Ознакомился с вашей заявкой и готов обсудить реализацию проекта.";
  const intro=tone==="short"?"Могу помочь с "+config.service+".":"По проекту «"+title+"» могу предложить "+config.service+".";
  const details=desc? " Учту требования из описания и сначала согласую с вами объём работ.":"";
  const steps=tone==="short"?"Предлагаю сначала уточнить детали, затем согласовать объём, сроки и стоимость.": "Предлагаю двигаться поэтапно:\n— "+config.steps.join("\n— ")+".";
  return greeting+"\n\n"+intro+details+"\n\n"+steps+"\n\n"+config.questions+"\n\nПосле уточнения деталей смогу назвать обоснованные сроки и стоимость. Если удобно, продолжим здесь.";
}
function generatePitchDraft(){
  if(!selected)return toast("Сначала открой карточку заказа");
  const field=document.getElementById("pitchDraft");
  if(!field)return;
  field.value=buildPitchDraft(selected,document.getElementById("pitchTone")?.value||"business");
  const hint=document.getElementById("pitchHint");if(hint)hint.textContent="Черновик сформирован. Отредактируй его под себя перед отправкой.";
}
async function copyPitchDraft(){
  const field=document.getElementById("pitchDraft");
  if(!field||!field.value.trim())return toast("Сначала сформируй отклик");
  try{if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(field.value);else{field.focus();field.select();if(!document.execCommand("copy"))throw new Error("copy failed");}toast("Отклик скопирован");}
  catch(e){field.focus();field.select();toast("Выделил текст — скопируй вручную");}
}

async function saveStatus(id){await act("status",{orderId:id,status:document.getElementById("dealStatus").value})}
async function quickStage(id,status){await act("status",{orderId:id,status})}
async function saveProfile(id){await act("profile",{orderId:id,name:document.getElementById("clientName").value,contact:document.getElementById("clientContact").value,budget:document.getElementById("clientBudget").value,deadline:document.getElementById("clientDeadline").value})}
async function saveFinance(id){await act("finance",{orderId:id,amount:document.getElementById("dealAmount").value,received:document.getElementById("dealReceived").value,expenses:document.getElementById("dealExpenses").value})}
async function addPayment(id){const amount=document.getElementById("paymentAmount").value,note=document.getElementById("paymentNote").value,date=document.getElementById("paymentDate").value;if(!amount||Number(amount)<=0)return toast("Укажи сумму платежа");await act("payment_add",{orderId:id,amount,note,date:date?new Date(date+"T12:00:00").getTime():Date.now()})}
async function editPayment(orderId,paymentId){const p=selected?.payments?.find(x=>x.id===paymentId);if(!p)return toast("Платёж не найден");const amount=prompt("Новая сумма платежа, ₽:",String(p.amount));if(amount===null)return;const dateValue=new Date(p.date).toISOString().slice(0,10);const date=prompt("Дата платежа (ГГГГ-ММ-ДД):",dateValue);if(date===null)return;if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||Number.isNaN(Date.parse(date)))return toast("Неверный формат даты");const note=prompt("Комментарий к платежу:",p.note||"Оплата по сделке");if(note===null)return;await act("payment_edit",{orderId,paymentId,amount,date:new Date(date+"T12:00:00").getTime(),note})}
async function deletePayment(orderId,paymentId){if(!confirm("Удалить этот платёж? Сумма «Получено» будет пересчитана."))return;await act("payment_delete",{orderId,paymentId})}
async function saveNote(id){await act("note",{orderId:id,note:document.getElementById("orderNote").value})}
async function addHistory(id){const text=document.getElementById("historyText").value.trim();if(!text)return toast("Напиши запись");await act("history_add",{orderId:id,text})}
async function editHistory(id,eventId){const item=selected?.history?.find(x=>x.id===eventId);const text=prompt("Исправить запись:",item?.text||"");if(text===null)return;if(!text.trim())return toast("Текст не может быть пустым");await act("history_edit",{orderId:id,eventId,text})}
async function removeHistory(id,eventId){if(!confirm("Удалить эту запись из истории?"))return;await act("history_delete",{orderId:id,eventId})}
async function deleteNote(id){if(!confirm("Удалить заметку?"))return;await act("note_delete",{orderId:id})}
async function deleteReminder(id){await act("reminder_delete",{orderId:id})}
async function saveReminder(id){const v=document.getElementById("reminderDate").value;if(!v)return toast("Укажи дату и время");await act("reminder",{orderId:id,dueAt:new Date(v).getTime(),note:document.getElementById("reminderNote").value})}
async function toggleFavorite(id,enabled){await act("favorite",{orderId:id,enabled})}
async function clearCustomSources(){if(!confirm("Удалить все дополнительные RSS-ленты? Основной OpenRadar останется активным."))return;try{const result=await api("source_clear_custom",{});data.sources=result.sources;writeDashboardCache(data);render();toast("Дополнительные источники очищены")}catch(e){toast(e.message)}}
async function addSource(){const type=document.getElementById("sourceType").value,value=document.getElementById("sourceValue").value.trim();if(!value)return toast("Укажи источник");await act("source_add",{type,value})}
async function editTelegramChannel(oldValue){
 const entered=prompt("Новый username публичного Telegram-канала:", "@"+oldValue);
 if(entered===null)return;
 const value=entered.trim().replace(/^@/,"");
 if(!value)return toast("Username не может быть пустым");
 if(value===oldValue)return;
 try{
  const result=await api("source_edit",{type:"channel",oldValue,value});
  if(!result.sources)throw new Error("Сервер не вернул обновлённый список источников");
  data.sources=result.sources;writeDashboardCache(data);render();
  toast("Канал обновлён: @"+value);
 }catch(e){toast(e.message)}
}
const sourceActionsPending=new Set();
async function sourceAction(action,type,value){
 const key=type+":"+value;
 if(sourceActionsPending.has(key))return;
 if(action==="source_delete"&&!confirm("Удалить источник "+(type==="channel"?"@":"")+value+"? Это действие нельзя отменить."))return;
 sourceActionsPending.add(key);
 try{
  const result=await api(action,{type,value});
  if(!result.sources)throw new Error("Сервер не вернул обновлённый список источников.");
  data.sources=result.sources;
  writeDashboardCache(data);
  render();
  toast(action==="source_delete"?"Источник удалён":result.sources.paused.includes(key)?"Источник приостановлен":"Источник включён");
 }catch(e){toast(e.message)}
 finally{sourceActionsPending.delete(key)}
}
async function saveThreshold(){await act("radar_settings",{threshold:Number(document.getElementById("threshold").value),minBudget:Number(document.getElementById("minBudget")?.value||0),notifyEnabled:!!document.getElementById("notifyEnabled")?.checked,categories:[...(document.getElementById("radarSites")?.checked?["sites"]:[]),...(document.getElementById("radarBots")?.checked?["bots"]:[]),...(document.getElementById("radarAuto")?.checked?["auto"]:[])],excludedKeywords:document.getElementById("radarExcluded")?.value||""})}
document.getElementById("nav").addEventListener("click",e=>{const b=e.target.closest("[data-page]");if(b)go(b.dataset.page)});document.getElementById("mobilebar").addEventListener("click",e=>{const more=e.target.closest("[data-more]");if(more){toggleMore();return}const b=e.target.closest("[data-page]");if(b)go(b.dataset.page)});document.getElementById("moreSheet").addEventListener("click",e=>{const b=e.target.closest("[data-page]");if(b)go(b.dataset.page)});document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMore()});
applyUiSettings();loadData();document.addEventListener("visibilitychange",()=>{if(!document.hidden)loadData()});
</script></body></html>`;
