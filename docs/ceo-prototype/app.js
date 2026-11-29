/* BusiVerse — кликабельные макеты разделов. Каркас, навигация, общие компоненты. */
const S = {};            // реестр экранов: id -> {title, sub, mod, nav, role, render, ai, full}
const ORDER = [];        // порядок для списка экранов
function screen(id, def){ S[id] = def; ORDER.push(id); }

/* ---------- мелкие компоненты ---------- */
const I = (n, c='') => `<i data-lucide="${n}" class="${c}"></i>`;
const VT = {fact:['Факт','fc','check'], est:['Оценка','est','sparkles'], calc:['Расчёт','calc','calculator'], fc:['Прогноз','','trending-up']};
const vt = t => `<span class="vt ${VT[t][1]}">${I(VT[t][2])}${VT[t][0]}</span>`;
const src = t => `<span class="src">${I('database')}Источник: ${t}</span>`;
const badge = (t, c='') => `<span class="badge ${c}">${t}</span>`;
const btn = (t, c='', ic='') => `<button class="btn ${c}">${ic?I(ic):''}${t}</button>`;
const prog = (p, c='') => `<div class="prog ${c}"><i style="width:${p}%"></i></div>`;
const chk = on => `<span class="chk ${on?'on':''}">${on?I('check'):''}</span>`;
const tog = on => `<span class="toggle ${on?'on':''}"></span>`;
const modTag = m => m ? `<div class="mod-tag">Модуль ТЗ <b>${m}</b></div>` : '';
function kpi(l, v, d='', dc='', t=''){ return `<div class="kpi"><div class="l">${l}${t?' '+vt(t):''}</div><div class="v">${v}</div>${d?`<div class="d ${dc}">${d}</div>`:''}</div>`; }
function card(title, body, more='', cls=''){ return `<div class="card ${cls}">${title?`<h3>${title}${more?`<span class="more">${more} ${I('chevron-right')}</span>`:''}</h3>`:''}${body}</div>`; }
function lock(inner, title, text, cta){
  return `<div class="lockable"><div class="blur">${inner}</div><div class="lock"><div class="ico-box">${I('lock')}</div><b>${title}</b><p>${text}</p>${btn(cta,'pri sm','unlock')}</div></div>`;
}
function li(icon, t, s, right='', box=''){ return `<div class="list-item">${icon?`<div class="ico-box ${box}">${I(icon)}</div>`:''}<div style="flex:1;min-width:0"><div class="t">${t}</div>${s?`<div class="s">${s}</div>`:''}</div>${right}</div>`; }
function table(head, rows){ return `<table class="tbl"><thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`; }
function ph(title, sub, actions=''){ return `<div class="ph"><div>${modTag(cur.mod)}<h1>${title}</h1>${sub?`<p>${sub}</p>`:''}</div>${actions?`<div class="actions">${actions}</div>`:''}</div>`; }
function field(l, v, ph=false){ return `<div class="field"><label>${l}</label><div class="inp">${ph?`<span class="ph-t">${v}</span>`:v}</div></div>`; }

/* ---------- графики (SVG) ---------- */
function lineChart({series, labels, h=220, max, fill=true, y=true}){
  const W=640, H=h, pl=y?44:8, pr=10, pt=12, pb=26;
  const all = series.flatMap(s=>s.data); const mx = max || Math.ceil(Math.max(...all)*1.15/100)*100;
  const n = labels.length, x = i => pl + i*(W-pl-pr)/(n-1), yy = v => pt + (H-pt-pb)*(1-v/mx);
  let g=''; for(let k=0;k<=4;k++){ const v=mx*k/4; g+=`<line x1="${pl}" x2="${W-pr}" y1="${yy(v)}" y2="${yy(v)}" stroke="var(--border)" stroke-dasharray="3 4"/>`; if(y) g+=`<text x="${pl-8}" y="${yy(v)+4}" text-anchor="end" font-size="10" fill="var(--faint)">${v>=1000?(v/1000)+'k':v}</text>`; }
  labels.forEach((l,i)=>{ g+=`<text x="${x(i)}" y="${H-6}" text-anchor="middle" font-size="10" fill="var(--faint)">${l}</text>`; });
  let p=''; series.forEach((s,si)=>{
    const pts = s.data.map((v,i)=>`${x(i)},${yy(v)}`).join(' ');
    if(fill && si===0) p+=`<defs><linearGradient id="lg${si}${h}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${s.color}" stop-opacity=".28"/><stop offset="1" stop-color="${s.color}" stop-opacity="0"/></linearGradient></defs><polygon points="${x(0)},${yy(0)} ${pts} ${x(n-1)},${yy(0)}" fill="url(#lg${si}${h})"/>`;
    p+=`<polyline points="${pts}" fill="none" stroke="${s.color}" stroke-width="2.2" ${s.dash?'stroke-dasharray="5 5"':''} stroke-linejoin="round" stroke-linecap="round"/>`;
    const L=s.data.length-1; p+=`<circle cx="${x(L)}" cy="${yy(s.data[L])}" r="3.5" fill="${s.color}"/>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" preserveAspectRatio="none" style="height:${H}px;display:block">${g}${p}</svg>`;
}
function legend(items){ return `<div class="row wrap small muted" style="gap:14px">${items.map(([t,c,d])=>`<span class="row" style="gap:6px"><i style="width:14px;height:3px;border-radius:2px;background:${c};display:inline-block;${d?'opacity:.6':''}"></i>${t}</span>`).join('')}</div>`; }
function bars(data, {h=150, labels=[], color='var(--red)', hi=-1, fmt=null}={}){
  const mx = Math.max(...data)*1.1;
  return `<div style="display:flex;align-items:flex-end;gap:6px;height:${h}px">${data.map((v,i)=>`<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:5px;height:100%;justify-content:flex-end">${fmt?`<span class="xs muted">${fmt(v)}</span>`:''}<div style="width:100%;height:${v/mx*100}%;border-radius:6px 6px 3px 3px;background:${i===hi||hi===-2?color:color};opacity:${hi>=0&&i!==hi?.35:1}"></div>${labels[i]!==undefined?`<span class="xs faint">${labels[i]}</span>`:''}</div>`).join('')}</div>`;
}
function donut(segs, size=150, label='', sub=''){
  const r=56, c=2*Math.PI*r; let off=0; const tot=segs.reduce((a,s)=>a+s[1],0);
  const arcs = segs.map(([n,v,col])=>{ const l=v/tot*c; const a=`<circle r="${r}" cx="75" cy="75" fill="none" stroke="${col}" stroke-width="16" stroke-dasharray="${l-2} ${c-l+2}" stroke-dashoffset="${-off}" transform="rotate(-90 75 75)"/>`; off+=l; return a; }).join('');
  return `<svg viewBox="0 0 150 150" width="${size}" height="${size}"><circle r="${r}" cx="75" cy="75" fill="none" stroke="var(--panel-3)" stroke-width="16"/>${arcs}<text x="75" y="74" text-anchor="middle" font-size="19" font-weight="800" fill="var(--text)" font-family="Manrope">${label}</text><text x="75" y="92" text-anchor="middle" font-size="10" fill="var(--muted)">${sub}</text></svg>`;
}
function segList(segs, tot){ return segs.map(([n,v,c])=>`<div class="row small" style="padding:5px 0"><i style="width:9px;height:9px;border-radius:3px;background:${c};display:inline-block"></i><span class="muted">${n}</span><span class="sp"></span><b>${v.toLocaleString('ru-RU')} ₽</b>${tot?`<span class="faint xs" style="width:34px;text-align:right">${Math.round(v/tot*100)}%</span>`:''}</div>`).join(''); }
const rub = v => v.toLocaleString('ru-RU') + ' ₽';

/* ---------- навигация ---------- */
const NAV = {
  owner: [
    ['Рабочее пространство', [['home','Обзор','layout-dashboard'],['roadmap','Дорожная карта','map'],['tasks','Задачи','list-checks',12],['goals','Цели','target'],['calendar','Календарь','calendar-days'],['messages','Сообщения','message-square',3],['contacts','Контакты','book-user']]],
    ['Исследование', [['location','Рынок и локация','map-pin'],['demand','Спрос и конкуренты','bar-chart-3'],['idea','Проверка идеи','lightbulb'],['suppliers','Поставщики','truck']]],
    ['Запуск', [['strategy','Стратегия','compass'],['budget','Бюджет и окупаемость','wallet'],['finmodel','Финансовая модель','line-chart'],['docs','Документы и регистрация','file-text'],['taxes','Налоги','receipt'],['tech','Технологии','cpu']]],
    ['Продажи и маркетинг', [['marketing','Маркетинг','megaphone'],['ads','Реклама','badge-percent'],['sites','Сайты','globe'],['design','Дизайн','palette'],['crm','CRM','contact'],['card','Карточка и видимость','id-card']]],
    ['Деньги', [['funding','Финансирование','hand-coins'],['banks','Банки','landmark']]],
    ['Команда и ресурсы', [['aiteam','ИИ-сотрудники','bot'],['team','Команда','users'],['hiring','Найм','user-plus'],['experts','Эксперты','graduation-cap'],['market','Биржа','store']]],
    ['Рост', [['analytics','Аналитика','activity'],['monitoring','Мониторинг','radar'],['growth','Рост и франшиза','rocket'],['sale','Продажа бизнеса','tag']]],
    ['Ещё', [['learning','Обучение','book-open'],['security','Безопасность','shield-check'],['plans','Тарифы','gem'],['settings','Настройки','settings']]],
  ],
  investor: [['Кабинет инвестора', [['inv-home','Обзор','layout-dashboard'],['inv-search','Поиск проектов','search'],['inv-deals','Сделки','handshake',2],['inv-portfolio','Портфель','briefcase'],['messages','Сообщения','message-square',3]]],['Ещё',[['plans','Тарифы','gem'],['settings','Настройки','settings']]]],
  executor: [['Кабинет исполнителя', [['ex-home','Лента заказов','inbox'],['ex-deals','Мои сделки','handshake',1],['ex-profile','Профиль и отзывы','star'],['messages','Сообщения','message-square',1]]],['Ещё',[['settings','Настройки','settings']]]],
  franchisor: [['Кабинет франчайзера', [['fr-home','Мои франшизы','store'],['messages','Сообщения','message-square',4]]],['Ещё',[['plans','Тарифы','gem'],['settings','Настройки','settings']]]],
  expert: [['Кабинет эксперта', [['exp-home','Консультации','calendar-clock'],['messages','Сообщения','message-square']]],['Ещё',[['settings','Настройки','settings']]]],
  seeker: [['Кабинет соискателя', [['seek-home','Вакансии','briefcase'],['messages','Сообщения','message-square']]],['Ещё',[['settings','Настройки','settings']]]],
  advertiser: [['Кабинет рекламодателя', [['adv-home','Кампании','badge-percent'],['messages','Сообщения','message-square']]],['Ещё',[['settings','Настройки','settings']]]],
  partner: [['Кабинет партнёра', [['partner-home','Предложения и заявки','handshake'],['messages','Сообщения','message-square']]],['Ещё',[['settings','Настройки','settings']]]],
  admin: [['Админ-панель', [['adm-home','Обзор платформы','gauge'],['adm-verify','Модерация и проверка','shield-check',7],['adm-refs','Справочники и законы','book-marked'],['adm-sources','Источники данных','database']]]],
};
const ROLES = {
  owner:['Alex Petrov','Предприниматель','AP'], investor:['Alex Petrov','Инвестор','AP'], executor:['Студия «Пиксель»','Исполнитель','СП'],
  franchisor:['Coffee Like','Франчайзер','CL'], expert:['Ирина Волкова','Эксперт','ИВ'], seeker:['Мария Ким','Соискатель','МК'],
  advertiser:['Альфа-Банк','Рекламодатель','АБ'], partner:['Сбербанк','Партнёр','СБ'], admin:['Администратор','Команда BusiVerse','BV'],
};
const PROJECTS = { coffee:['BusiVerse Coffee','Кофейня · Москва','coffee'], startup:['Smart Menu','Стартап · SaaS','rocket'] };

let cur = null, curRole = 'owner', theme = 'dark';

function sidebar(){
  const nav = NAV[curRole] || NAV.owner;
  const p = PROJECTS[cur.project || 'coffee'];
  const r = ROLES[curRole];
  return `<aside class="side">
    <div class="logo"><div class="logo-mark">B</div><div><div class="logo-name">Busi<span>Verse</span></div><div class="logo-sub">Everything Your Business Needs</div></div></div>
    ${curRole==='owner'?`<button class="new-btn" data-go="create">${I('plus')}Создать новый проект</button>
    <div class="proj-switch" data-go="create"><span class="ic">${I(p[2])}</span><div style="flex:1">${p[0]}<small>${p[1]}</small></div>${I('chevrons-up-down')}</div>`:''}
    <nav class="nav">${nav.map(([g,items])=>`<div class="nav-group">${g}</div>${items.map(([id,t,ic,c])=>`<button class="nav-item ${(cur.nav||cur.id)===id?'active':''}" data-go="${id}">${I(ic)}<span>${t}</span>${c?`<span class="cnt">${c}</span>`:''}</button>`).join('')}`).join('')}</nav>
    <div class="user"><div class="avatar">${r[2]}</div><div style="flex:1"><b>${r[0]}</b><small>${r[1]}</small></div>${I('more-horizontal')}</div>
  </aside>`;
}
function topbar(){
  const r = ROLES[curRole];
  return `<header class="top">
    <div class="search">${I('search')}<span>Поиск по разделам, документам, задачам…</span><kbd>⌘K</kbd></div>
    <span class="top-sp"></span>
    <button class="screens-btn" data-open="screens">${I('layout-grid')}Все экраны</button>
    <button class="icon-btn" data-theme-toggle title="Тема">${I(theme==='dark'?'sun':'moon')}</button>
    <button class="icon-btn" data-go="messages" title="Сообщения">${I('message-square')}<span class="dot">3</span></button>
    <button class="icon-btn" title="Уведомления">${I('bell')}<span class="dot">5</span></button>
    <button class="prof-switch" data-open="roles"><span class="avatar sm red">${r[2]}</span><div style="text-align:left">${r[0]}<small>${r[1]}</small></div>${I('chevron-down')}</button>
  </header>`;
}
function aiPanel(){
  const a = cur.ai || {};
  const ctx = a.ctx || [['briefcase','Бизнес','BusiVerse Coffee'],['wallet','Бюджет','1 500 000 ₽'],['map-pin','Локация','Москва, Пресненский р-н'],['tag','Категория','Кофейня / Ритейл']];
  const msgs = a.msgs || [['ai','Я вижу ваш проект и текущий раздел. Спросите что угодно — отвечу с учётом цифр проекта.']];
  return `<aside class="ai">
    <div class="ai-h"><span class="live"></span><b>BusiVerse ИИ</b><small>Раздел: ${a.module || cur.title}</small></div>
    <div class="ai-ctx"><div class="lbl">Текущий контекст</div>${ctx.map(([ic,k,v])=>`<div class="r">${I(ic)}${k}: <b>${v}</b></div>`).join('')}</div>
    <div class="ai-feed">${msgs.map(([w,t,acts])=> w==='ai'
      ? `<div class="msg"><div class="avatar sm red">${I('sparkles')}</div><div class="body"><div class="who">BusiVerse ИИ<small>10:24</small></div><div class="bub">${t}</div>${acts?`<div class="acts">${acts.map(x=>btn(x,'sm out-red')).join('')}</div>`:''}</div></div>`
      : `<div class="msg me"><div class="body"><div class="who">Вы<small>10:23</small></div><div class="bub">${t}</div></div></div>`).join('')}</div>
    <div class="ai-sugg">${(a.sugg||['Что делать дальше?','Проверь мои цифры','Объясни простыми словами']).map(s=>`<span>${s}</span>`).join('')}</div>
    <div class="ai-limit">${I('message-circle')}Осталось 18 из 30 сообщений сегодня · <span class="red">Pro — без лимита</span></div>
    <div class="ai-in">${I('paperclip')}<span>Спросите что угодно…</span>${I('mic')}<span class="send">${I('arrow-up')}</span></div>
  </aside>`;
}
function screensModal(){
  const groups = {};
  ORDER.forEach(id=>{ const s=S[id]; (groups[s.group]=groups[s.group]||[]).push([id,s]); });
  return `<div class="overlay" id="ov-screens"><div class="modal">
    <div class="row"><div><h2>Все экраны прототипа</h2><p class="muted small">${ORDER.length} экранов. Номер модуля ведёт к разделу в «ТЗ Frontend» и «ТЗ Backend».</p></div><span class="sp"></span><button class="icon-btn" data-close>${I('x')}</button></div>
    <div class="scr-groups">${Object.entries(groups).map(([g,list])=>`<div class="scr-g"><h4>${g}</h4>${list.map(([id,s])=>`<button data-go="${id}"><i>${s.mod||''}</i>${s.title}</button>`).join('')}</div>`).join('')}</div>
  </div></div>
  <div class="overlay" id="ov-roles"><div class="modal" style="width:min(520px,100%)">
    <div class="row"><div><h2>Переключить профиль</h2><p class="muted small">Один вход — несколько ролей. Каждая роль открывает свой кабинет.</p></div><span class="sp"></span><button class="icon-btn" data-close>${I('x')}</button></div>
    <div class="mt">${Object.entries(ROLES).map(([k,[n,r,a]])=>`<button class="list-item" style="width:100%;text-align:left" data-role="${k}"><span class="avatar sm ${k===curRole?'red':''}">${a}</span><div style="flex:1"><div class="t">${r}</div><div class="s">${n}</div></div>${k===curRole?badge('Активен','red'):''}</button>`).join('')}
    <button class="btn mt" style="width:100%;justify-content:center">${I('plus')}Добавить ещё один аккаунт</button></div>
  </div></div>`;
}

function render(){
  const root = document.getElementById('root');
  if(cur.full){ root.innerHTML = cur.render() + screensModal(); }
  else root.innerHTML = `<div class="app">${sidebar()}<div class="right">${topbar()}<div class="work ${cur.noAi?'no-ai':''}"><main class="main" id="main">${cur.render()}</main>${cur.noAi?'':aiPanel()}</div></div></div>` + screensModal();
  if(window.lucide) lucide.createIcons();
  const m = document.getElementById('main'); if(m) m.scrollTop = 0;
}
function go(id){
  if(!S[id]) return;
  cur = Object.assign({id}, S[id]);
  if(cur.role) curRole = cur.role; else if(!['messages','plans','settings'].includes(id)) curRole = 'owner';
  render();
  try{ history.replaceState(null,'','#'+id); }catch(e){}
}
window.go = go;
document.addEventListener('click', e=>{
  const g = e.target.closest('[data-go]'); if(g){ go(g.dataset.go); return; }
  const o = e.target.closest('[data-open]'); if(o){ document.getElementById('ov-'+o.dataset.open).classList.add('show'); return; }
  if(e.target.closest('[data-close]') || e.target.classList.contains('overlay')){ document.querySelectorAll('.overlay').forEach(x=>x.classList.remove('show')); return; }
  const r = e.target.closest('[data-role]'); if(r){ const map={owner:'home',investor:'inv-home',executor:'ex-home',franchisor:'fr-home',expert:'exp-home',seeker:'seek-home',advertiser:'adv-home',partner:'partner-home',admin:'adm-home'}; go(map[r.dataset.role]); return; }
  if(e.target.closest('[data-theme-toggle]')){ theme = theme==='dark'?'light':'dark'; document.documentElement.dataset.theme = theme; render(); return; }
  const seg = e.target.closest('.seg span, .tabs span'); if(seg){ seg.parentNode.querySelectorAll('span').forEach(x=>x.classList.remove('on')); seg.classList.add('on'); }
});
document.addEventListener('keydown', e=>{ if((e.metaKey||e.ctrlKey) && e.key==='k'){ e.preventDefault(); document.getElementById('ov-screens').classList.add('show'); } if(e.key==='Escape') document.querySelectorAll('.overlay').forEach(x=>x.classList.remove('show')); });
window.addEventListener('DOMContentLoaded', ()=>{
  let start = 'home'; try{ const h = location.hash.slice(1); if(S[h]) start = h; }catch(e){}
  go(start);
});
