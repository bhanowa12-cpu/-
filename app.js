{
const ST={name:"Ханова Бахар",group:"БЭР2402",disc:"Frontend-разработка",ini:"ХБ"};
const CREDIT=`Сайт-курс выполнила студентка группы ${ST.group} ${ST.name} в рамках дисциплины «${ST.disc}». Содержание составлено по плану лекций дисциплины. МТУСИ, 2026.`;
const ICONS={
m1:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
m2:'<path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.5-.8 1.5-1.6 0-1.3-1-1.4-1-2.6 0-.9.7-1.6 1.6-1.6H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/>',
m3:'<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16"/>',
m4:'<path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2M9 15l-3-3c1-4 5-9 13-9 0 8-5 12-9 13z"/><circle cx="14.5" cy="9.5" r="1.5"/>',
play:'<path d="M7 5l12 7-12 7z"/>',
all:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
mkt:'<path d="M3 10v4l11 5V5z"/><path d="M14 8a4 4 0 0 1 0 8M6 15l1.5 5h3L9 16"/>',
web:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M10 13l-2 2 2 2M14 13l2 2-2 2"/>',
svc:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><circle cx="17.5" cy="17.5" r="3.5"/>',
data:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
sec:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
notes:'<path d="M6 3h9l4 4v14H6z"/><path d="M9 11h7M9 15h7M9 7h4"/>',
slides:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4M8 20h8"/>',
scheme:'<circle cx="5" cy="12" r="2.5"/><circle cx="12" cy="12" r="2.5"/><circle cx="19" cy="12" r="2.5"/><path d="M7.5 12h2M14.5 12h2"/>',
video:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9v6l5-3z"/>',
tasks:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 12l3 3 5-6"/>',
quiz:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5v.7M12 17v.01"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
back:'<path d="M15 18l-6-6 6-6"/>',next:'<path d="M9 18l6-6-6-6"/>',
book:'<path d="M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2z"/><path d="M22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z"/>',
link:'<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
full:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'};
const I=k=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICONS[k]}</svg>`;
const CATS=[["all","Все лекции"],["m1","UX и аналитика"],["m2","UI-дизайн"],["m3","Frontend"],["m4","Запуск"]];
const MODS={m1:"Модуль 1. Аналитика и UX-проектирование в рекламе",m2:"Модуль 2. UI-дизайн и визуальная концепция",m3:"Модуль 3. Основы Frontend-разработки для дизайнеров",m4:"Модуль 4. No-Code, оптимизация и запуск"};
const CN=Object.fromEntries(CATS);
const TABS=[["notes","Конспект","Полная теория по разделам: определения, таблицы, пошаговые инструкции, примеры и код."],["slides","Презентация","Слайды по каждой теме: листаются стрелками и открываются во весь экран."],["scheme","Схема","Анимированная схема процесса: путь запроса, заявки, платежа или воронка."],["video","Видеоурок","Короткий анимированный разбор темы по сценам, с паузой и перемоткой."],["tasks","Практика","Задания преподавателя с чек-листом и ссылками на материалы."],["quiz","Тест","Самопроверка в конце темы, результат сохраняется в прогрессе."]];
const FC=["pink","peach","lav","mint","sky","sun"];

const app=document.getElementById("app"),side=document.getElementById("side");
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
const plural=(n,a,b,c)=>{const m=n%10,h=n%100;return n+" "+(m===1&&h!==11?a:m>=2&&m<=4&&(h<10||h>=20)?b:c)};
let P={done:{},quiz:{},tasks:{}};
try{const s=JSON.parse(localStorage.getItem("fe-course")||"null");if(s)P={done:s.done||{},quiz:s.quiz||{},tasks:s.tasks||{}}}catch(e){}
const save=()=>{try{localStorage.setItem("fe-course",JSON.stringify(P))}catch(e){}};
let cur=null,tab="notes",si=0,vi=0,playing=false,qa={},cat="all",codes=[],demos=[];

const sentences=p=>p.split(/(?<=[.!?])\s+/).filter(Boolean);
const firstP=s=>(s.b.find(b=>b[0]==="p")||["p",""])[1];
const secText=s=>s.b.map(b=>b[0]==="tbl"?b[1].join(" ")+" "+b[2].flat().join(" "):Array.isArray(b[1])?b[1].join(" "):b[1]).join(" ")+" "+s.h;
const mins=t=>Math.max(5,Math.round(t.s.map(secText).join(" ").split(/\s+/).length/120));
const bulletsOf=s=>{const l=s.b.find(b=>b[0]==="li"||b[0]==="ol");if(l)return l[1].slice(0,l[0]==="ol"?7:6);const t=s.b.find(b=>b[0]==="tbl");if(t)return t[2].slice(0,6).map(r=>r[0]+" — "+r[1]);return sentences(firstP(s)).slice(0,3)};
const slidesOf=t=>[{k:"title"},...t.s.map(x=>{const l=x.b.find(b=>b[0]==="li"||b[0]==="ol");return{k:"sec",h:x.h,b:bulletsOf(x),o:!!l&&l[0]==="ol"}}),{k:"terms"},{k:"end"}];
const scenesOf=t=>[{k:"Лекция "+t.n,h:t.title,x:t.lead},...t.s.map(x=>({k:x.k,h:x.h,x:sentences(firstP(x))[0]||""})),{k:"Тест",h:"Проверь себя",x:"Ответь на вопросы во вкладке «Тест» — после этого лекция засчитается как изученная."}];
const nTasks=T.reduce((a,t)=>a+t.tasks.length,0);
const tp=t=>({done:!!P.done[t.id],quiz:P.quiz[t.id]!=null?P.quiz[t.id]/t.q.length:0,tasks:t.tasks.filter((_,i)=>P.tasks[t.id+"-"+i]).length/t.tasks.length});
const score=t=>{const p=tp(t);return(p.done?.3:0)+p.quiz*.35+p.tasks*.35};
const coursePct=()=>Math.round(T.reduce((a,t)=>a+score(t),0)/T.length*100);
const nextTopic=()=>T.find(t=>!P.done[t.id])||T[0];
const termSplit=x=>{const[a,...r]=x.split(" — ");return r.length?`<b>${esc(a)}</b> — ${esc(r.join(" — "))}`:esc(a)};

/* ---------- side panel ---------- */
function renderSide(){
  if(!cur){
    const pct=coursePct(),nx=nextTopic();
    const msg=pct===0?"Начните с лекции 1":pct<30?"Хорошее начало":pct<70?"Отличный темп":pct<100?"Почти готово":"Курс пройден";
    const rest=T.filter(t=>!P.done[t.id]).slice(0,2);
    side.style.removeProperty("--tc");
    side.innerHTML=`<div class="prof"><div class="ava"><span>${ST.ini}</span></div><b>${ST.name}</b><small>${ST.group} · ${ST.disc}</small></div>
    <div class="srow">${I("book")}<span><b>4</b> модуля · <b>${T.length}</b> лекций · <b>${nTasks}</b> заданий</span></div>
    <div class="scard" id="prog"><h4><span>Прогресс курса</span></h4><div class="pct"><b>${pct}%</b><span class="tag">${msg}</span></div>
      <div class="chart">${T.map(t=>{const p=tp(t);return `<a class="bc${t===nx&&pct<100?" cur":""}" href="#${t.id}" title="Лекция ${t.n}. ${esc(t.title)}"><div class="bar"><i style="height:${p.done?30:0}%;background:var(--peach)"></i><i style="height:${p.quiz*35}%;background:var(--mint)"></i><i style="height:${p.tasks*35}%;background:var(--lav)"></i></div><span>${t.n}</span></a>`}).join("")}</div>
      <div class="lg"><span><i style="background:var(--peach)"></i>Изучено</span><span><i style="background:var(--mint)"></i>Тест</span><span><i style="background:var(--lav)"></i>Практика</span></div></div>
    ${rest.length?`<h5>Продолжить</h5>${rest.map(t=>`<a class="mini" href="#${t.id}" style="--tc:var(--${t.color})"><div class="row"><span class="icw">${I(t.cat)}</span><span>${CN[t.cat]}</span><span class="pill">Лекция ${t.n}</span></div><h6>${esc(t.title)}</h6></a>`).join("")}`:""}
    <p class="credit">${esc(CREDIT)}</p>`;
  }else{
    const p=tp(cur),dn=cur.tasks.filter((_,i)=>P.tasks[cur.id+"-"+i]).length;
    side.style.setProperty("--tc",`var(--${cur.color})`);
    side.innerHTML=`<div class="scard"><h4><span>Содержание лекции</span><span>${cur.s.length}</span></h4><div class="toc">${cur.s.map((x,i)=>`<button data-s="${i}">${esc(x.h)}</button>`).join("")}</div></div>
    <div class="scard"><h4><span>Прогресс лекции</span></h4>
      <div class="prow"><span>Практика</span><b>${dn} из ${cur.tasks.length}</b></div><div class="meter"><b style="width:${dn/cur.tasks.length*100}%"></b></div>
      <div class="prow"><span>Тест</span><b>${P.quiz[cur.id]!=null?P.quiz[cur.id]+" из "+cur.q.length:"не пройден"}</b></div><div class="meter"><b style="width:${p.quiz*100}%"></b></div>
      <button class="btn w${P.done[cur.id]?" soft":""}" id="mark">${P.done[cur.id]?"Лекция изучена ✓":"Отметить как изученную"}</button></div>
    <div class="scard"><h4><span>Ключевые термины</span></h4><dl class="terms">${cur.terms.map(([a,b])=>`<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join("")}</dl></div>
    <p class="credit">${esc(CREDIT)}</p>`;
    side.querySelectorAll("[data-s]").forEach(b=>b.addEventListener("click",()=>goSec(+b.dataset.s)));
    document.getElementById("mark").addEventListener("click",()=>{P.done[cur.id]=!P.done[cur.id];save();renderSide();refreshJump()});
  }
}
function goSec(i){if(tab!=="notes"){tab="notes";renderPane()}const el=document.getElementById("s"+i);if(el)el.scrollIntoView({behavior:RM?"auto":"smooth"})}

/* ---------- home ---------- */
function cardHTML(t){return `<a class="tcard" href="#${t.id}" style="--tc:var(--${t.color})"><div class="row"><span class="icw">${I(t.cat)}</span><span>${CN[t.cat]}</span><span class="pill">Лекция ${t.n}</span></div><h3>${esc(t.title)}</h3><div class="meta"><span>${plural(t.s.length,"раздел","раздела","разделов")} · ${mins(t)} мин</span>${P.done[t.id]?"<b>Изучено</b>":""}</div></a>`}
function renderHome(){
  const nx=nextTopic();
  app.innerHTML=`<p class="kick">Учебный проект · ${ST.disc} · МТУСИ</p>
  <h1 class="big">Веб-дизайн и Frontend-разработка в рекламе</h1>
  <p class="lead">Курс из 4 модулей и 16 лекций: от UX-исследований и прототипов до UI-дизайна, вёрстки на HTML, CSS и JavaScript, No-Code платформ и запуска сайта. В каждой лекции — полный конспект с живыми примерами, презентация, анимированная схема, видеоурок, практика и тест.</p>
  <div style="display:flex;flex-wrap:wrap;gap:10px;margin:-6px 0 26px"><a class="btn" href="#${nx.id}">${Object.values(P.done).some(Boolean)?"Продолжить: лекция "+nx.n:"Начать с лекции 1"} ${I("next")}</a></div>
  <div class="chips" role="tablist" aria-label="Модули">${CATS.map(([k,l])=>`<button class="chip" role="tab" data-cat="${k}" aria-selected="${k===cat}"><span class="ic">${I(k)}</span>${l}</button>`).join("")}</div>
  <p class="lbl" id="catLbl"></p>
  <div class="grid" id="cards"></div>
  <p class="lbl">Как устроена каждая лекция</p>
  <div class="fmts">${TABS.map(([k,l,d],i)=>`<div class="fmt" style="--tc:var(--${FC[i]})"><span class="icw">${I(k)}</span><h3>${l}</h3><p>${d}</p></div>`).join("")}</div>
  <p class="lbl">Программа курса</p>
  <div class="prog">${Object.entries(MODS).map(([k,m])=>{const L=T.filter(t=>t.cat===k);return `<section class="mod"><div class="mh"><span class="icw">${I(k)}</span><b>${esc(m)}</b><span class="tag">${plural(L.length,"лекция","лекции","лекций")}</span></div><ol>${L.map(t=>`<li><a href="#${t.id}"><span>${t.n}</span>${esc(t.title)}${P.done[t.id]?" ✓":""}</a></li>`).join("")}</ol></section>`}).join("")}</div>`;
  const fill=()=>{const L=T.filter(t=>cat==="all"||t.cat===cat);document.getElementById("cards").innerHTML=L.map(cardHTML).join("");document.getElementById("catLbl").textContent=cat==="all"?"Все лекции курса":MODS[cat];app.querySelectorAll(".chip").forEach(c=>c.setAttribute("aria-selected",c.dataset.cat===cat))};
  app.querySelectorAll(".chip").forEach(c=>c.addEventListener("click",()=>{cat=c.dataset.cat;fill()}));
  fill();
}

/* ---------- topic ---------- */
function renderTopic(){
  const i=T.indexOf(cur),prev=T[i-1],next=T[i+1];
  app.innerHTML=`<div style="--tc:var(--${cur.color})">
  <div class="topbar"><a class="pillbtn" href="#">${I("back")}Все лекции</a><nav class="jump" aria-label="Лекции курса">${T.map(t=>`<a href="#${t.id}" class="${t===cur?"cur":""}${P.done[t.id]?" dn":""}" title="${esc(t.title)}">${t.n}</a>`).join("")}</nav></div>
  <section class="hcard"><div class="row"><span class="icw">${I(cur.cat)}</span><span>${esc(MODS[cur.cat])}</span><span class="pill">Лекция ${cur.n} из ${T.length}</span></div>
    <h1>${esc(cur.title)}</h1><p>${esc(cur.lead)}</p>
    <div class="mp"><span>${I("notes")}${plural(cur.s.length,"раздел","раздела","разделов")}</span><span>${I("clock")}≈ ${mins(cur)} мин чтения</span><span>${I("slides")}${plural(slidesOf(cur).length,"слайд","слайда","слайдов")}</span><span>${I("quiz")}${plural(cur.q.length,"вопрос","вопроса","вопросов")} в тесте</span></div></section>
  <div class="chips tabs" role="tablist" aria-label="Форматы">${TABS.map(([k,l])=>`<button class="chip" role="tab" data-tab="${k}" aria-selected="${k===tab}"><span class="ic">${I(k)}</span>${l}</button>`).join("")}</div>
  <section class="pane" id="pane"></section>
  <nav class="pager">${prev?`<a href="#${prev.id}"><small>← Предыдущая лекция</small><b>${esc(prev.title)}</b></a>`:""}${next?`<a class="nx" href="#${next.id}"><small>Следующая лекция →</small><b>${esc(next.title)}</b></a>`:`<a class="nx" href="#"><small>Курс пройден →</small><b>На главную</b></a>`}</nav></div>`;
  app.querySelectorAll("[data-tab]").forEach(b=>b.addEventListener("click",()=>{tab=b.dataset.tab;renderPane()}));
  renderPane();
}
function refreshJump(){document.querySelectorAll(".jump a").forEach(a=>a.classList.toggle("dn",!!P.done[a.getAttribute("href").slice(1)]))}
function renderPane(){
  const p=document.getElementById("pane");ro.disconnect();playing=false;
  app.querySelectorAll("[data-tab]").forEach(b=>b.setAttribute("aria-selected",b.dataset.tab===tab));
  ({notes:paneNotes,slides:paneSlides,scheme:paneScheme,video:paneVideo,tasks:paneTasks,quiz:paneQuiz})[tab](p);
}

/* notes */
function blockHTML(b){
  switch(b[0]){
    case "p":return `<p>${esc(b[1])}</p>`;
    case "li":return `<ul class="li">${b[1].map(x=>`<li>${termSplit(x)}</li>`).join("")}</ul>`;
    case "ol":return `<ol class="ol">${b[1].map(x=>`<li>${termSplit(x)}</li>`).join("")}</ol>`;
    case "tbl":return `<div class="tw"><table class="tbl${b[1].length>2?" stack":""}"><thead><tr>${b[1].map(h=>`<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${b[2].map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    case "code":codes.push(b[1]);return `<pre><code>${esc(b[1])}</code></pre><button class="copy" data-c="${codes.length-1}">Копировать код</button>`;
    case "ex":return `<div class="ex"><b>Пример</b><p>${esc(b[1])}</p></div>`;
    case "tip":return `<div class="tip"><b>Важно</b><p>${esc(b[1])}</p></div>`;
    case "demo":demos.push(b[1]);return `<div class="demo"><b>${I("play")}Живой пример</b><div class="dh" data-d="${demos.length-1}"></div></div>`;
  }return "";
}
function paneNotes(p){
  codes=[];demos=[];
  p.innerHTML=`<div class="ntoc">${cur.s.map((x,i)=>`<button data-s="${i}">${esc(x.h)}</button>`).join("")}</div>
  <article class="notes">${cur.s.map((x,i)=>`<section class="sec" id="s${i}"><small>Раздел ${i+1} из ${cur.s.length}</small><h2>${esc(x.h)}</h2>${x.b.map(blockHTML).join("")}</section>`).join("")}</article>`;
  p.querySelectorAll(".dh").forEach(h=>{try{h.attachShadow({mode:"open"}).innerHTML=demos[h.dataset.d]}catch(e){h.innerHTML=demos[h.dataset.d]}});
  p.querySelectorAll(".ntoc [data-s]").forEach(b=>b.addEventListener("click",()=>goSec(+b.dataset.s)));
  p.querySelectorAll("[data-c]").forEach(b=>b.addEventListener("click",()=>{try{navigator.clipboard.writeText(codes[b.dataset.c]).then(()=>{b.textContent="Скопировано"},()=>{b.textContent="Не удалось скопировать"})}catch(e){b.textContent="Не удалось скопировать"}}));
}

/* slides */
function slideHTML(s,i,N){
  const ft=`<div class="ft"><span>Frontend-разработка · ${ST.name}</span><span>${i+1} / ${N}</span></div>`;
  if(s.k==="title")return `<div class="sl ttl"><span class="icw">${I(cur.cat)}</span><span class="k">Лекция ${cur.n} · ${CN[cur.cat]}</span><h3>${esc(cur.title)}</h3><p>${esc(cur.lead)}</p>${ft}</div>`;
  if(s.k==="terms")return `<div class="sl"><h3>Ключевые термины</h3><dl class="sdl">${cur.terms.slice(0,8).map(([a,b])=>`<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl>${ft}</div>`;
  if(s.k==="end")return `<div class="sl"><h3>Проверь себя</h3><ol>${cur.q.map(q=>`<li>${esc(q[0])}</li>`).join("")}</ol>${ft}</div>`;
  if(s.o)return `<div class="sl"><h3>${esc(s.h)}</h3><ol>${s.b.map(b=>`<li>${termSplit(b)}</li>`).join("")}</ol>${ft}</div>`;
  return `<div class="sl"><h3>${esc(s.h)}</h3><ul class="${s.b.length>4?"two":""}">${s.b.map(b=>{const[a,...r]=b.split(" — ");return `<li>${r.length?`<b>${esc(a)}</b> <span>— ${esc(r.join(" — "))}</span>`:esc(a)}</li>`}).join("")}</ul>${ft}</div>`;
}
function paneSlides(p){
  const S=slidesOf(cur);si=Math.min(si,S.length-1);
  p.innerHTML=`<div class="ph"><h2>Презентация</h2><p>${plural(S.length,"слайд","слайда","слайдов")}. Листайте кнопками, щелчком по слайду или стрелками ← → на клавиатуре; полноэкранный режим подходит для проектора.</p></div>
  <div class="deck" id="deck" tabindex="0" aria-roledescription="слайды"></div>
  <div class="ctl"><button class="cb" id="sp" aria-label="Предыдущий слайд">${I("back")}</button><button class="cb" id="sn" aria-label="Следующий слайд">${I("next")}</button><span class="ctr" id="sc"></span><div class="dots" id="dots">${S.map((_,i)=>`<button data-i="${i}" aria-label="Слайд ${i+1}"></button>`).join("")}</div><button class="btn" id="fs">${I("full")}Во весь экран</button></div>`;
  document.getElementById("sp").addEventListener("click",()=>goSlide(si-1));
  document.getElementById("sn").addEventListener("click",()=>goSlide(si+1));
  p.querySelectorAll("#dots button").forEach(b=>b.addEventListener("click",()=>goSlide(+b.dataset.i)));
  document.getElementById("fs").addEventListener("click",()=>{const d=document.getElementById("deck");try{const r=d.requestFullscreen&&d.requestFullscreen();if(r&&r.catch)r.catch(()=>{})}catch(e){}});
  document.getElementById("deck").addEventListener("click",e=>{const r=e.currentTarget.getBoundingClientRect();goSlide(si+(e.clientX-r.left>r.width/3?1:-1))});
  drawSlide();
}
function goSlide(i){const N=slidesOf(cur).length;si=Math.max(0,Math.min(N-1,i));drawSlide()}
function drawSlide(){
  const S=slidesOf(cur),d=document.getElementById("deck");if(!d)return;
  d.innerHTML=slideHTML(S[si],si,S.length);
  document.getElementById("sc").textContent=`${si+1} из ${S.length}`;
  document.querySelectorAll("#dots button").forEach((b,i)=>b.setAttribute("aria-current",i===si));
}

/* scheme */
function wrapLbl(l){if(l.length<=11||!l.includes(" "))return[l];let best=-1;for(let i=0;i<l.length;i++)if(l[i]===" "&&(best<0||Math.abs(i-l.length/2)<Math.abs(best-l.length/2)))best=i;return[l.slice(0,best),l.slice(best+1)]}
function drawFlow(){
  const s=document.querySelector("#flow svg");if(!s||!cur)return;
  const W=s.clientWidth,H=s.clientHeight;if(!W||!H)return;
  const st=cur.dia.steps,n=st.length,hz=W>=640;
  const pts=st.map((_,i)=>hz?[64+i*(W-128)/(n-1),Math.round(H*.4)]:[48,44+i*(H-88)/(n-1)]);
  const d="M"+pts.map(p=>p[0].toFixed(1)+" "+p[1].toFixed(1)).join(" L");
  let h=`<path class="rt" d="${d}"/>`;
  st.forEach((x,i)=>{const[cx,cy]=pts[i];h+=`<circle class="nd" cx="${cx}" cy="${cy}" r="24"/><text class="num" x="${cx}" y="${cy}">${i+1}</text>`;
    if(hz)wrapLbl(x[0]).forEach((l,j)=>{h+=`<text class="lb" x="${cx}" y="${cy+50+j*18}">${esc(l)}</text>`});
    else h+=`<text class="lb lv" x="${cx+40}" y="${cy}">${esc(x[0])}</text>`});
  if(!RM)h+=`<circle class="tok" r="8"><animateMotion dur="${n*1.3}s" repeatCount="indefinite" path="${d}"/></circle>`;
  s.innerHTML=h;
}
const ro=new ResizeObserver(()=>drawFlow());
function paneScheme(p){
  const d=cur.dia;
  if(d.type==="flow"){
    p.innerHTML=`<div class="ph"><h2>${esc(d.title)}</h2><p>Анимированная схема: точка показывает, как движется запрос, заявка или платёж от этапа к этапу.</p></div>
    <div class="fig flow" id="flow"><svg role="img" aria-label="${esc(d.title)}"></svg></div>
    <ol class="ol steps">${d.steps.map(s=>`<li><b>${esc(s[0])}</b> — ${esc(s[1])}</li>`).join("")}</ol>`;
    ro.observe(document.querySelector("#flow svg"));drawFlow();
  }else{
    p.innerHTML=`<div class="ph"><h2>${esc(d.title)}</h2><p>Анимированная воронка: как поток людей сужается от этапа к этапу.</p></div>
    <div class="fun">${d.steps.map(s=>`<div class="frow"><div class="fl"><b>${esc(s[0])}</b><span>${esc(s[1])}</span></div><div class="ftr"><i data-w="${s[2]}"></i></div><div class="fv">${s[2]}%</div></div>`).join("")}</div>
    <p class="fnote">${esc(d.note)}</p><button class="btn soft" id="replay">Повторить анимацию</button>`;
    const run=()=>{const bars=p.querySelectorAll(".ftr i");bars.forEach(b=>{b.style.transition="none";b.style.width="0"});void p.offsetWidth;bars.forEach(b=>{b.style.transition="";b.style.width=b.dataset.w+"%"})};
    requestAnimationFrame(run);document.getElementById("replay").addEventListener("click",run);
  }
}

/* video */
const PLAY='<svg viewBox="0 0 24 24"><path d="M6 4l14 8-14 8z"/></svg>';
function paneVideo(p){
  const S=scenesOf(cur);vi=0;
  p.innerHTML=`<div class="ph"><h2>Видеоурок</h2><p>Анимированный разбор темы: ${plural(S.length,"сцена","сцены","сцен")}, около ${Math.ceil(S.length*7/60)} мин. Пауза — пробелом или кнопкой, сцены можно переключать.</p></div>
  <div class="vid paused" id="vid"></div>
  <div class="ctl"><button class="btn" id="vplay">Смотреть</button><button class="cb" id="vprev" aria-label="Предыдущая сцена">${I("back")}</button><button class="cb" id="vnext" aria-label="Следующая сцена">${I("next")}</button><span class="ctr" id="vc"></span></div>
  <ol class="chap">${S.map((s,i)=>`<li><button data-v="${i}"><span>${i+1}</span>${esc(s.h)}</button></li>`).join("")}</ol>
`;
  document.getElementById("vplay").addEventListener("click",()=>setPlay(!playing));
  document.getElementById("vprev").addEventListener("click",()=>goScene(vi-1));
  document.getElementById("vnext").addEventListener("click",()=>goScene(vi+1));
  p.querySelectorAll("[data-v]").forEach(b=>b.addEventListener("click",()=>{goScene(+b.dataset.v);setPlay(true)}));
  drawVid();
}
function goScene(i){const N=scenesOf(cur).length;vi=Math.max(0,Math.min(N-1,i));drawVid()}
function setPlay(on){playing=on;const v=document.getElementById("vid");if(!v)return;v.classList.toggle("paused",!on);document.getElementById("vplay").textContent=on?"Пауза":"Смотреть"}
function drawVid(){
  const v=document.getElementById("vid");if(!v)return;
  const S=scenesOf(cur),s=S[vi];
  v.innerHTML=`<div class="segs">${S.map((_,i)=>`<div class="seg ${i<vi?"dn":i===vi?"cur":""}"><b></b></div>`).join("")}</div><div class="vk" aria-hidden="true">${esc(s.k)}</div><div class="vt"><small>Сцена ${vi+1} из ${S.length}</small><h3>${esc(s.h)}</h3><p>${esc(s.x)}</p></div><div class="vbar"></div><button class="vbig" aria-label="Смотреть">${PLAY}</button>`;
  v.querySelector(".vbig").addEventListener("click",()=>setPlay(true));
  v.querySelector(".seg.cur b").addEventListener("animationend",()=>{if(vi<S.length-1){vi++;drawVid()}else{vi=0;drawVid();setPlay(false)}});
  setPlay(playing);
  document.getElementById("vc").textContent=`Сцена ${vi+1} из ${S.length}`;
  document.querySelectorAll(".chap button").forEach((b,i)=>b.setAttribute("aria-current",i===vi));
}

/* tasks */
function paneTasks(p){
  const L=cur.tasks,n=L.filter((_,i)=>P.tasks[cur.id+"-"+i]).length;
  p.innerHTML=`<div class="ph"><h2>Практика</h2><p>Выполнено ${n} из ${L.length}. Отмечайте задания по мере выполнения — прогресс сохраняется в этом браузере.</p></div>
  <ul class="tasks">${L.map((t,i)=>{const k=cur.id+"-"+i,on=!!P.tasks[k];return `<li class="${on?"on":""}"><button class="chk" data-k="${k}" aria-pressed="${on}" aria-label="Отметить: ${esc(t.h)}"><svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg></button><div><h3>${esc(t.h)}</h3><p>${esc(t.d)}</p>${t.a?`<p class="lnk">${t.a.map(([l,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(l)} ↗</a>`).join("")}</p>`:""}</div></li>`}).join("")}</ul>`;
  p.querySelectorAll(".chk").forEach(b=>b.addEventListener("click",()=>{P.tasks[b.dataset.k]=!P.tasks[b.dataset.k];save();paneTasks(p);renderSide()}));
}

/* quiz */
function paneQuiz(p){
  const Q=cur.q,ans=Object.keys(qa).length,sc=Q.filter((q,i)=>qa[i]===q[2]).length;
  p.innerHTML=`<div class="ph"><h2>Тест по теме</h2><p>${plural(Q.length,"вопрос","вопроса","вопросов")}. Ответ сразу подсвечивается; после последнего вопроса лекция засчитается как изученная.</p></div>
  ${Q.map((q,i)=>`<div class="q"><h3>${i+1}. ${esc(q[0])}</h3><div class="opts">${q[1].map((o,j)=>{let c="";if(qa[i]!=null){if(j===q[2])c="ok";else if(j===qa[i])c="no"}return `<button class="${c}" data-q="${i}" data-o="${j}" ${qa[i]!=null?"disabled":""}>${esc(o)}</button>`}).join("")}</div></div>`).join("")}
  ${ans===Q.length?`<div class="res"><div><b>${sc} из ${Q.length}</b><div>${sc===Q.length?"Отлично, лекция освоена.":"Перечитайте конспект и попробуйте ещё раз."}</div></div><button class="btn" id="again">Пройти заново</button></div>`:""}`;
  p.querySelectorAll(".opts button").forEach(b=>b.addEventListener("click",()=>{
    qa[b.dataset.q]=+b.dataset.o;
    if(Object.keys(qa).length===Q.length){P.quiz[cur.id]=Q.filter((q,i)=>qa[i]===q[2]).length;P.done[cur.id]=true;save();refreshJump();renderSide()}
    paneQuiz(p)}));
  const a=document.getElementById("again");if(a)a.addEventListener("click",()=>{qa={};paneQuiz(p);p.scrollIntoView({behavior:RM?"auto":"smooth"})});
}

/* ---------- routing ---------- */
document.addEventListener("keydown",e=>{
  if(!cur||/INPUT|TEXTAREA/.test(e.target.tagName))return;
  if(tab==="slides"){if(e.key==="ArrowRight"){goSlide(si+1);e.preventDefault()}else if(e.key==="ArrowLeft"){goSlide(si-1);e.preventDefault()}}
  else if(tab==="video"&&e.key===" "&&e.target.tagName!=="BUTTON"){setPlay(!playing);e.preventDefault()}
});
document.getElementById("navProg").addEventListener("click",e=>{e.preventDefault();if(cur){location.hash=""}setTimeout(()=>{const g=document.getElementById("prog");if(g)g.scrollIntoView({behavior:RM?"auto":"smooth",block:"center"})},50)});
function route(){
  const h=decodeURIComponent(location.hash.slice(1));
  const t=T.find(x=>x.id===h);
  ro.disconnect();playing=false;
  if(t){if(t!==cur){tab="notes";si=0;vi=0;qa={}}cur=t;renderTopic()}else{cur=null;renderHome()}
  renderSide();
  document.getElementById("navHome").classList.toggle("on",!cur);
  const nt=document.getElementById("navTopic");nt.classList.toggle("on",!!cur);nt.setAttribute("href","#"+(cur||nextTopic()).id);
  window.scrollTo(0,0);
}
window.addEventListener("hashchange",route);
route();
}
