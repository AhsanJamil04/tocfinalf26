{
const TOPICS=[['reg','Regular languages & automata'],['pump','Pumping lemmas'],['cfl','CFGs, CNF & PDAs'],['parse','Parsing: FIRST/FOLLOW & LL(1)'],
['clos','Closure properties'],['tm','Turing machines & variants'],['dec','Decidability, RE & reductions'],['count','Countability & diagonalization'],
['cx','Complexity: P, NP, NP-complete'],['math','Sets, relations & induction'],['logic','Logical theories']];
const TN=Object.fromEntries(TOPICS);
const WEIGHT={reg:6,pump:3,cfl:5,parse:4,clos:3,tm:4,dec:6,count:2,cx:5,math:2,logic:2};
const EXAM_ORDER=['F26 course notes','F25 Practice','F22 Final','F22 Midterm','F19 Final','F18 Final','F18 Midterm','F17 Final','F16 Final','F15 Final','F13 Final','F12 Final','Concept questions'];
const app=document.getElementById('app');
const BY=Object.fromEntries(BANK.map(q=>[q.id,q]));
const KEY='cis3150.v1';
let S={stats:{},mocks:{},g2:{},opt:{deep:false,shuffle:false,theme:'',zoom:1}};
try{const j=JSON.parse(localStorage.getItem(KEY)||'null');if(j)S={...S,...j,opt:{...S.opt,...(j.opt||{})}}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const st=id=>S.stats[id]||{n:0,r:0,s:0,w:0};
const mastered=id=>st(id).s>=2;
const pool=()=>BANK.filter(q=>S.opt.deep||!q.deep);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function record(id,ok){const x={...st(id)};x.n++;if(ok){x.r++;x.s++}else{x.s=0;x.w++}x.last=ok;S.stats[id]=x;save()}
function rng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function shuffle(a,r=Math.random){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const pct=(a,b)=>b?Math.round(100*a/b):0;
function header(){const p=pool();const m=p.filter(q=>mastered(q.id)).length;
  document.getElementById('mPct').textContent=pct(m,p.length)+'%';
  document.getElementById('mCnt').textContent=m+' of '+p.length+' questions';}

/* ---------- display ---------- */
function applyDisplay(){const r=document.documentElement;S.opt.theme?r.setAttribute('data-theme',S.opt.theme):r.removeAttribute('data-theme');
  document.querySelector('main').style.zoom=S.opt.zoom;document.getElementById('thm').textContent='Theme: '+({'':'Auto',light:'Light',dark:'Dark'}[S.opt.theme]);}
document.getElementById('thm').onclick=()=>{S.opt.theme={'':'light',light:'dark',dark:''}[S.opt.theme];save();applyDisplay()};
document.getElementById('zm0').onclick=()=>{S.opt.zoom=Math.max(.85,+(S.opt.zoom-.1).toFixed(2));save();applyDisplay()};
document.getElementById('zm1').onclick=()=>{S.opt.zoom=Math.min(1.5,+(S.opt.zoom+.1).toFixed(2));save();applyDisplay()};

/* ---------- order of options (keep TRUE/FALSE and none/all-of-the-above in place) ---------- */
function optOrder(q){const idx=q.o.map((_,i)=>i);
  if(!S.opt.shuffle||q.o.length<3)return idx;
  const fixed=i=>/^\((none|all)|^none of the above/i.test(q.o[i].x.trim());
  const mov=shuffle(idx.filter(i=>!fixed(i)));return [...mov,...idx.filter(fixed)];}

/* ---------- session ---------- */
let SES=null,TICK=null;
function start(mode,ids,title,opts={}){
  clearInterval(TICK);
  SES={mode,title,ids:[...ids],i:0,ans:{},flag:{},ord:{},done:{},mastery:mode==='master',mockKey:opts.mockKey,examDay:opts.examDay,
    secs:opts.secs||0,t0:Date.now(),goal:ids.length};
  for(const id of SES.ids)SES.ord[id]=optOrder(BY[id]);
  if(!SES.ids.length){alert0('Nothing to practise here: every question is already mastered. Reset progress below if you want to go again.');return}
  if(mode==='exam'&&SES.secs){TICK=setInterval(()=>{const left=SES.secs-Math.floor((Date.now()-SES.t0)/1000);
    const el=document.getElementById('timer');if(el)el.textContent=clock(left);if(left<=0){clearInterval(TICK);finish()}},1000)}
  renderQ();window.scrollTo(0,0);
}
const clock=s=>{s=Math.max(0,s);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
function alert0(msg){const d=document.createElement('div');d.className='card';d.innerHTML='<p>'+esc(msg)+'</p>';app.prepend(d);setTimeout(()=>d.remove(),5000)}

function optHTML(q,id,reveal,chosen){
  return SES.ord[id].map((oi,pos)=>{const o=q.o[oi];let c='';
    if(reveal){if(oi===q.ans)c='ok';else if(oi===chosen)c='bad'}else if(oi===chosen)c='sel';
    const why=reveal?`<div class="why">${oi===q.ans?'✓ ':(oi===chosen?'✗ ':'')}${o.w||(oi===q.ans?'This is the correct answer.':'Not correct. Compare it with the correct option above or below.')}</div>`:'';
    return `<button class="opt ${c}" data-o="${oi}" ${reveal?'disabled':''} aria-label="Option ${'ABCDEFGH'[pos]}"><span class="bub">${'ABCDEFGH'[pos]}</span><span class="ot">${o.x}</span>${why}</button>`}).join('');
}
function renderQ(){
  const id=SES.ids[SES.i],q=BY[id],exam=SES.mode==='exam';
  const chosen=SES.ans[id],reveal=!exam&&chosen!==undefined;
  const total=SES.mastery?SES.goal:SES.ids.length;
  const doneN=SES.mastery?Object.keys(SES.done).length:SES.i+(reveal?1:0);
  const ok=chosen===q.ans;
  app.innerHTML=`<section class="card">
  <div class="top"><span><b style="color:var(--ink)">${esc(SES.title)}</b> · ${SES.mastery?`mastered ${doneN} / ${total} (answer each right twice in a row)`:`question ${SES.i+1} of ${total}`}</span>
  <span>${exam&&SES.secs?'⏱ <span class="timer" id="timer">'+clock(SES.secs-Math.floor((Date.now()-SES.t0)/1000))+'</span> · ':''}<button class="btn ghost sm" id="quit">Quit</button></span></div>
  <div class="prog"><i style="width:${pct(doneN,total)}%"></i></div>
  <div class="tags"><span class="tag">${esc(TN[q.t])}</span><span class="tag">${esc(q.src)}</span>${q.deep?'<span class="tag">NP proof detail</span>':''}${S.stats[id]?`<span class="tag">you: ${st(id).r}/${st(id).n}</span>`:''}</div>
  <p class="stem">${q.q}</p>
  <div class="opts" id="opts">${optHTML(q,id,reveal,chosen)}</div>
  ${reveal?`<p class="verdict ${ok?'ok':'bad'}">${ok?'Correct.':'Not quite. The correct answer is '+'ABCDEFGH'[SES.ord[id].indexOf(q.ans)]+'.'}</p>${q.note?`<div class="note"><b>Takeaway:</b> ${q.note}</div>`:''}${tipHTML(q)}`:''}
  <div class="nav">
    <span class="row">${SES.mastery?'':`<button class="btn ghost" id="prev" ${SES.i?'':'disabled'}>← Back</button>`}${exam?`<button class="btn ghost" id="flag">${SES.flag[id]?'Unflag':'Flag for review'}</button>`:''}</span>
    <span class="row">${exam?`<button class="btn ghost" id="sub">Submit exam</button>`:''}<button class="btn" id="next" ${!exam&&!reveal?'disabled':''}>${SES.i===SES.ids.length-1&&!SES.mastery?(exam?'Review & submit':'Finish'):'Next →'}</button></span>
  </div>
  ${exam?`<div class="grid">${SES.ids.map((x,k)=>`<button data-j="${k}" class="${SES.ans[x]!==undefined?'a':''} ${SES.flag[x]?'f':''} ${k===SES.i?'c':''}">${k+1}</button>`).join('')}</div><p class="dim">Keys: A–H or 1–8 to answer, ← → to move. Flagged questions have a yellow underline.</p>`:'<p class="dim">Keys: A–H or 1–8 to answer, Enter for next.</p>'}
  </section>`;
  app.querySelectorAll('.opt').forEach(b=>b.onclick=()=>choose(+b.dataset.o));
  app.querySelectorAll('.grid button').forEach(b=>b.onclick=()=>{SES.i=+b.dataset.j;renderQ()});
  const on=(i,f)=>{const e=document.getElementById(i);if(e)e.onclick=f};
  on('quit',()=>{if(exam&&!confirmBox())return;clearInterval(TICK);SES=null;home()});
  on('prev',()=>{SES.i--;renderQ()});on('next',next);on('sub',finish);
  on('flag',()=>{SES.flag[id]=!SES.flag[id];renderQ()});
}
function confirmBox(){return Object.keys(SES.ans).length===0||window.__q===1||(window.__q=1,alert0('Press Quit or Home again to leave. Your answers in this exam will be discarded.'),false)}
/* ---------- floating dock: Home + back to top ---------- */
const dock=document.getElementById('dock'),dTop=document.getElementById('dTop'),dHome=document.getElementById('dHome');
function setDock(){dHome.hidden=!!document.getElementById('tCheat');dTop.hidden=scrollY<400;dock.hidden=dHome.hidden&&dTop.hidden}
new MutationObserver(setDock).observe(document.getElementById('app'),{childList:true});addEventListener('scroll',setDock,{passive:true});
dTop.onclick=()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
dHome.onclick=()=>{const q=document.getElementById('quit');if(SES&&q){q.click();if(SES){window.scrollTo(0,0);return}}else{clearInterval(TICK);SES=null;home()}window.scrollTo(0,0)};
function choose(oi){const id=SES.ids[SES.i],q=BY[id];
  if(SES.mode==='exam'){SES.ans[id]=oi;renderQ();return}
  if(SES.ans[id]!==undefined)return;
  SES.ans[id]=oi;record(id,oi===q.ans);
  if(SES.mastery&&mastered(id))SES.done[id]=1;
  renderQ();}
function next(){const id=SES.ids[SES.i];
  if(SES.mode==='exam'){if(SES.i<SES.ids.length-1){SES.i++;renderQ()}else finish();return}
  if(SES.mastery){
    if(!mastered(id)){const pos=Math.min(SES.ids.length,SES.i+4);SES.ids.splice(pos,0,id);}
    delete SES.ans[id];SES.i++;
    if(SES.i>=SES.ids.length){return masteryDone()}
    SES.ord[SES.ids[SES.i]]=optOrder(BY[SES.ids[SES.i]]);delete SES.ans[SES.ids[SES.i]];renderQ();window.scrollTo(0,0);return}
  if(SES.i<SES.ids.length-1){SES.i++;renderQ();window.scrollTo(0,0)}else results();
}
function masteryDone(){app.innerHTML=`<section class="card"><h2>${esc(SES.title)}: mastered</h2><p>You answered every question in this set correctly twice in a row. Nice work.</p><button class="btn" id="h">Back to home</button></section>`;
  document.getElementById('h').onclick=home;}
function finish(){clearInterval(TICK);
  if(SES.mode==='exam'){for(const id of SES.ids){const a=SES.ans[id];record(id,a===BY[id].ans)}}
  results();}
function results(){
  const ids=SES.ids,n=ids.length,right=ids.filter(id=>SES.ans[id]===BY[id].ans).length,sc=pct(right,n);
  if(SES.mockKey){const b=S.mocks[SES.mockKey];if(b===undefined||sc>b){S.mocks[SES.mockKey]=sc;save()}}
  const byT={};for(const id of ids){const t=BY[id].t;byT[t]=byT[t]||[0,0];byT[t][1]++;if(SES.ans[id]===BY[id].ans)byT[t][0]++}
  const mins=Math.round((Date.now()-SES.t0)/60000);
  const wrong=ids.filter(id=>SES.ans[id]!==BY[id].ans);
  const grade=x=>x>=80?'A':x>=70?'B':x>=60?'C':x>=50?'D':'F';
  const weak=Object.entries(byT).map(([t,[a,b]])=>[t,pct(a,b),b]).sort((x,y)=>x[1]-y[1]);
  const study=weak.filter(([,v])=>v<75).slice(0,4);
  app.innerHTML=`<section class="card"><p class="dim">${esc(SES.title)} · ${mins} min</p><p class="big">${sc}%${SES.examDay?` <span style="font-size:.5em">predicted ${grade(sc)}</span>`:''}</p><p>${right} of ${n} correct.</p>
  ${study.length?`<div class="note study"><b>Spend your next study hour on:</b><ol>${study.map(([t,v])=>`<li>${esc(TN[t])}: ${v}% <button class="btn sm" data-ms="${t}">Master it</button></li>`).join('')}</ol></div>`:'<div class="note">Every topic was at 75% or better. Keep going with mock exams.</div>'}
  <h2 style="margin-top:18px">By topic</h2>
  <table><thead><tr><th>Topic</th><th class="num">Score</th>${SES.examDay?'<th class="num">Grade</th>':''}<th class="hideS" style="width:36%"></th></tr></thead><tbody>${Object.entries(byT).map(([t,[a,b]])=>`<tr><td>${esc(TN[t])}</td><td class="num">${a}/${b}</td>${SES.examDay?`<td class="num">${grade(pct(a,b))}</td>`:''}<td class="hideS"><div class="bar"><i style="width:${pct(a,b)}%"></i></div></td></tr>`).join('')}</tbody></table>
  <div class="row" style="margin-top:14px">${wrong.length?`<button class="btn" id="redo">Practise the ${wrong.length} I missed</button>`:''}<button class="btn ghost" id="h">Home</button></div></section>
  <section class="card"><h2>Review every question</h2><div id="rev"></div></section>`;
  const rev=document.getElementById('rev');
  rev.innerHTML=ids.map((id,k)=>{const q=BY[id],a=SES.ans[id],ok=a===q.ans;
    return `<details class="bq" ${ok?'':'open'}><summary><b style="color:var(--${ok?'ok':'bad'})">${ok?'✓':'✗'} ${k+1}.</b> ${q.q}</summary>
    <div class="opts" style="margin-top:10px">${optHTML(q,id,true,a)}</div>${q.note?`<div class="note"><b>Takeaway:</b> ${q.note}</div>`:''}${tipHTML(q)}</details>`}).join('');
  document.getElementById('h').onclick=()=>{SES=null;home()};
  app.querySelectorAll('[data-ms]').forEach(b=>b.onclick=()=>start('master',shuffle(inTopics([b.dataset.ms]).filter(q=>!mastered(q.id))).map(q=>q.id),'Master: '+TN[b.dataset.ms]));
  const r=document.getElementById('redo');if(r)r.onclick=()=>start('practice',wrong,'Missed from '+SES.title);
  window.scrollTo(0,0);
}

/* ---------- builders ---------- */
const inTopics=ts=>pool().filter(q=>ts.includes(q.t));
function mock(k,n=40){const r=rng(9973*k+17),p=pool(),pick=[],f=n/42;
  for(const [t] of TOPICS){const qs=shuffle(p.filter(q=>q.t===t),r);pick.push(...qs.slice(0,Math.ceil(WEIGHT[t]*f)))}
  return shuffle(pick,r).slice(0,n).map(q=>q.id);}
const weakIds=()=>pool().filter(q=>st(q.id).w>0).sort((a,b)=>{const A=st(a.id),B=st(b.id);return (B.w*2-B.r)-(A.w*2-A.r)||B.w/B.n-A.w/A.n}).slice(0,20).map(q=>q.id);

/* ---------- cheat sheet / worked examples / sync ---------- */
function back(){return `<button class="btn ghost sm" id="back">← Home</button>`}
function bindBack(){document.getElementById('back').onclick=home;window.scrollTo(0,0)}
function cheat(){app.innerHTML=`<section class="card cheat"><div class="row" style="justify-content:space-between"><h2 style="margin:0">Cheat sheet</h2>${back()}</div>
  <p class="dim">Everything the bank tests, on one page. Skim it the night before.</p>${CHEAT}</section>`;bindBack()}
function worked(i){const W=WORKED[i];let k=0;
  const draw=()=>{const done=W.steps.slice(0,k);
    app.innerHTML=`<section class="card"><div class="row" style="justify-content:space-between"><h2 style="margin:0">${esc(W.title)}</h2>${back()}</div>
    <p class="dim">Worked example ${i+1} of ${WORKED.length} · step ${Math.min(k+1,W.steps.length)} of ${W.steps.length}</p>
    <div class="setup">${W.setup}</div>
    ${done.map(([q,o,a,w],j)=>`<div class="step"><p class="stem">${j+1}. ${fmt(q)}</p><div class="opts"><div class="opt ok"><span class="bub">✓</span><span class="ot">${fmt(o[a])}</span>${w?`<div class="why">${fmt(w)}</div>`:''}</div></div></div>`).join('')}
    ${k<W.steps.length?(()=>{const [q,o,a]=W.steps[k];return `<div class="step"><p class="stem">${k+1}. ${fmt(q)}</p><div class="opts" id="wo">${o.map((x,j)=>`<button class="opt" data-j="${j}"><span class="bub">${'ABCD'[j]}</span><span class="ot">${fmt(x)}</span></button>`).join('')}</div><p class="verdict bad hide" id="wv"></p></div>`})()
      :`<p class="verdict ok">Done. You built the whole thing.</p><div class="row">${i+1<WORKED.length?`<button class="btn" id="nx">Next example →</button>`:''}<button class="btn ghost" id="again">Restart</button></div>`}
    </section>`;
    document.getElementById('back').onclick=home;
    app.querySelectorAll('#wo .opt').forEach(b=>b.onclick=()=>{const j=+b.dataset.j,[, ,a,w]=W.steps[k];
      if(j===a){k++;draw();const st=app.querySelectorAll('.step');st[st.length-1].scrollIntoView({block:'center'})}
      else{b.classList.add('bad');b.disabled=true;const v=document.getElementById('wv');v.classList.remove('hide');v.textContent='Not that one. Try again.'}});
    const nx=document.getElementById('nx');if(nx)nx.onclick=()=>worked(i+1);
    const ag=document.getElementById('again');if(ag)ag.onclick=()=>worked(i);};
  draw();window.scrollTo(0,0)}
function workedList(){app.innerHTML=`<section class="card"><div class="row" style="justify-content:space-between"><h2 style="margin:0">Worked examples</h2>${back()}</div>
  <p class="dim">Build the tables from Dr. Obimbo's labs one cell at a time. Each step must be right before the next one opens.</p>
  <div class="tools">${WORKED.map((w,i)=>`<button class="mode" data-w="${i}"><b>${esc(w.title)}</b><span>${w.steps.length} steps</span></button>`).join('')}</div></section>`;
  bindBack();app.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>worked(+b.dataset.w))}
function sync(){const code=btoa(unescape(encodeURIComponent(JSON.stringify({v:1,stats:S.stats,mocks:S.mocks}))));
  app.innerHTML=`<section class="card"><div class="row" style="justify-content:space-between"><h2 style="margin:0">Move progress between devices</h2>${back()}</div>
  <p><b>1. On this device:</b> copy your progress code.</p><textarea id="out" readonly>${code}</textarea>
  <div class="row" style="margin:8px 0 20px"><button class="btn" id="cp">Copy code</button><span class="dim" id="cpm"></span></div>
  <p><b>2. On the other device:</b> paste the code here and import. Progress is merged: for each question, the record with more attempts wins.</p>
  <textarea id="in" placeholder="Paste a progress code"></textarea>
  <div class="row" style="margin-top:8px"><button class="btn" id="imp">Import and merge</button><span class="dim" id="impm"></span></div></section>`;
  bindBack();
  document.getElementById('cp').onclick=async()=>{const m=document.getElementById('cpm');try{await navigator.clipboard.writeText(code);m.textContent='Copied.'}catch(e){const t=document.getElementById('out');t.select();m.textContent='Selected: press Copy on your keyboard.'}};
  document.getElementById('imp').onclick=()=>{const m=document.getElementById('impm');
    try{const d=JSON.parse(decodeURIComponent(escape(atob(document.getElementById('in').value.trim()))));let c=0;
      for(const [id,x] of Object.entries(d.stats||{})){if(!S.stats[id]||x.n>S.stats[id].n){S.stats[id]=x;c++}}
      for(const [k,v] of Object.entries(d.mocks||{}))S.mocks[k]=Math.max(v,S.mocks[k]??-1);
      save();header();m.textContent='Imported. '+c+' question records updated.'}catch(e){m.textContent='That code could not be read. Copy the whole code and try again.'}};
}

/* ---------- cheat sheet 2.0: per-topic page with examples and a mini quiz ---------- */
const G2REF={math:[['cs-sets']],reg:[['cs-lang'],['cs-mach'],['cs-reg']],pump:[['cs-pump']],
  cfl:[['cs-cfg',0,'Fixing a grammar'],['cs-cfg','Grammars worth'],['cs-mach']],parse:[['cs-cfg','Fixing a grammar','Grammars worth']],
  clos:[['cs-clos'],['cs-hier',0,'Variants of the Turing']],tm:[['cs-mach'],['cs-hier','Variants of the Turing'],['cs-tm']],
  dec:[['cs-dec',0,'Countable or not'],['cs-tm','Encoding a TM']],count:[['cs-dec','Countable or not'],['cs-tm','Encoding a TM']],cx:[['cs-np']],logic:[['cs-logic']]};
let CSDOM=null;
function csPart(id,from,to){CSDOM=CSDOM||Object.assign(document.createElement('div'),{innerHTML:CHEAT});
  const sec=CSDOM.querySelector('#'+id);if(!sec)return '';const kids=[...sec.children].slice(1);
  const at=c=>kids.findIndex(k=>k.matches('p.cap')&&k.textContent.startsWith(c));
  const a=from?at(from):0,b=to?at(to):kids.length;
  return `<h4 class="g2h">${sec.querySelector('h3').innerHTML}${from||to?' <span class="dim">(part)</span>':''}</h4>`+kids.slice(a<0?0:a,b<0?kids.length:b).map(k=>k.outerHTML).join('').replace(/ id="cst(\d+)"/g,' id="g2c$1"').replace(/aria-labelledby="cst(\d+)"/g,'aria-labelledby="g2c$1"')}
const g2ref=t=>(G2REF[t]||[]).map(([id,f,to])=>csPart(id,f,to)).join('');
const g2s=t=>S.g2[t]||(S.g2[t]={});
function g2(){SES=null;const tot=GUIDE.reduce((a,g)=>a+g.mins,0),nx=GUIDE.findIndex(g=>!g2s(g.t).done);
  app.innerHTML=`<section class="card cheat"><div class="row" style="justify-content:space-between"><h2 style="margin:0">Cheat sheet 2.0</h2>${back()}</div>
  <p>A 9-hour plan. Work through the topics in order: each page has the must-knows, worked example questions to try on paper, and a 6-question mini quiz from past exams. Finish with a full exam-day run.</p>
  <div class="row" style="margin:8px 0 4px"><button class="btn" id="g2go">${nx<0?'All topics done. Start exam-day mode':nx?'Continue: '+esc(TN[GUIDE[nx].t]):'Start with '+esc(TN[GUIDE[0].t])} →</button></div>
  ${csPart('cs-map')}<p class="cap" id="g2cap">Your plan (${Math.round(tot/60)} hours of topics + 2-hour exam)</p>
  <div class="tw" role="region" tabindex="0" aria-labelledby="g2cap"><table class="cs g2t"><caption class="sr">Study plan</caption><thead><tr><th scope="col">#</th><th scope="col">Topic</th><th scope="col">Time</th><th scope="col">Quiz best</th><th scope="col">Done</th></tr></thead><tbody>
  ${GUIDE.map((g,i)=>{const s=g2s(g.t);return `<tr><td>${i+1}</td><th scope="row"><button class="lnk" data-g="${i}">${esc(TN[g.t])}</button></th><td>${g.mins} min</td><td>${s.best===undefined?'<span class="dim">—</span>':s.best+'/6'}</td><td>${s.done?'<span aria-hidden="true">✓</span><span class="sr">done</span>':'<span class="sr">not yet</span>'}</td></tr>`}).join('')}
  <tr><td>${GUIDE.length+1}</td><th scope="row"><button class="lnk" id="g2day">Exam-day mode</button></th><td>120 min</td><td colspan="2" class="dim">60 questions, graded per topic</td></tr>
  </tbody></table></div>
  <div class="row" style="margin-top:12px;justify-content:flex-end"><button class="btn ghost sm" id="g2reset">Clear done marks</button></div></section>`;
  bindBack();
  const day=()=>start('exam',mock(Date.now()%100000+500,60),'Exam day',{secs:7200,examDay:true});
  document.getElementById('g2go').onclick=()=>nx<0?day():g2t(nx);document.getElementById('g2day').onclick=day;
  app.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>g2t(+b.dataset.g));
  document.getElementById('g2reset').onclick=()=>{for(const k in S.g2)delete S.g2[k].done;save();g2()};}
function g2pick(t){const p=pool().filter(q=>q.t===t),grp=q=>{const x=st(q.id);return !x.n?1:x.last===false?0:mastered(q.id)?3:2};
  return [0,1,2,3].flatMap(k=>shuffle(p.filter(q=>grp(q)===k))).slice(0,6).map(q=>q.id)}
function g2t(i){SES=null;const g=GUIDE[i],t=g.t,ids=g2pick(t),ans={};
  app.innerHTML=`<section class="card cheat g2"><div class="row" style="justify-content:space-between"><span class="dim">Topic ${i+1} of ${GUIDE.length} · about ${g.mins} min</span><span class="row"><button class="btn ghost sm" id="g2plan">← Plan</button>${back()}</span></div>
  <h2 style="margin:10px 0 4px">${esc(TN[t])}</h2><p class="dim" style="margin-top:0">${g.why}</p>
  <nav class="toc" aria-label="On this page"><a href="#g2k">1. Must know</a> · <a href="#g2r">2. Full reference</a> · <a href="#g2e">3. Example questions</a> · <a href="#g2q">4. Mini quiz</a></nav>
  <h3 id="g2k">1. Must know</h3>${g.know}
  <h3 id="g2r">2. Full reference</h3><p class="dim">Everything from cheat sheet 1.0 for this topic, so you never have to leave this page.</p>${g2ref(t)}
  <h3 id="g2e">3. Example questions</h3><p class="dim">Try each one on paper first, then open the solution.</p>
  ${g.ex.map((e,j)=>`<details class="ex"><summary><b>Example ${j+1}.</b> ${e.q}</summary><div class="sol">${e.a}</div></details>`).join('')}
  <h3 id="g2q">4. Mini quiz</h3><p class="dim">6 past-exam questions, ones you missed or haven't seen first. Answers count toward your mastery.</p>
  <div id="g2quiz">${ids.map((id,k)=>{const q=BY[id];return `<div class="step" data-k="${k}"><div class="tags"><span class="tag">${esc(q.src)}</span></div><p class="stem">${k+1}. ${q.q}</p><div class="opts">${optOrder(q).map((oi,pos)=>`<button class="opt" data-q="${k}" data-o="${oi}" aria-label="Option ${'ABCDEFGH'[pos]}"><span class="bub">${'ABCDEFGH'[pos]}</span><span class="ot">${q.o[oi].x}</span></button>`).join('')}</div><div class="fb"></div></div>`}).join('')||'<p class="dim">No questions for this topic.</p>'}</div>
  <p class="verdict" id="g2score" aria-live="polite"></p>
  <div class="nav"><span class="row">${i?`<button class="btn ghost" id="g2prev">← ${esc(TN[GUIDE[i-1].t])}</button>`:''}<button class="btn ghost" id="g2new">New quiz</button></span>
  <button class="btn" id="g2done">${g2s(t).done?'Done ✓ · next':'Mark done · next'} →</button></div></section>`;
  bindBack();const $=x=>document.getElementById(x);
  $('g2plan').onclick=g2;$('g2new').onclick=()=>{g2t(i);$('g2q').scrollIntoView()};
  if($('g2prev'))$('g2prev').onclick=()=>g2t(i-1);
  $('g2done').onclick=()=>{g2s(t).done=1;save();i+1<GUIDE.length?g2t(i+1):g2()};
  app.querySelectorAll('.toc a').forEach(a=>a.onclick=e=>{e.preventDefault();$(a.getAttribute('href').slice(1)).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})});
  app.querySelectorAll('#g2quiz .opt').forEach(b=>b.onclick=()=>{const k=+b.dataset.q,oi=+b.dataset.o,id=ids[k],q=BY[id];if(ans[k]!==undefined)return;
    ans[k]=oi;const ok=oi===q.ans;record(id,ok);header();
    const box=app.querySelector(`.step[data-k="${k}"]`);
    box.querySelectorAll('.opt').forEach(x=>{const o=+x.dataset.o;x.disabled=true;
      if(o===q.ans||o===oi){x.classList.add(o===q.ans?'ok':'bad');x.insertAdjacentHTML('beforeend',`<div class="why">${o===q.ans?'✓ ':'✗ '}${q.o[o].w||(o===q.ans?'This is the correct answer.':'')}</div>`)}});
    box.querySelector('.fb').innerHTML=`<p class="verdict ${ok?'ok':'bad'}">${ok?'Correct.':'Not quite.'}</p>${q.note?`<div class="note"><b>Takeaway:</b> ${q.note}</div>`:''}${tipHTML(q)}`;
    const n=Object.keys(ans).length,r=Object.entries(ans).filter(([k,o])=>o===BY[ids[k]].ans).length,sc=$('g2score');
    if(n<ids.length){sc.className='verdict';sc.textContent=`${n} of ${ids.length} answered · ${r} correct`}
    else{const s=g2s(t);if(s.best===undefined||r>s.best)s.best=r;save();
      sc.className='verdict '+(r>=5?'ok':'bad');sc.textContent=`Score: ${r} / ${ids.length}. `+(r>=5?'Solid. Mark it done and move on.':r>=3?'Close. Reread the must-knows and the takeaways above, then try a new quiz.':'Go back over the must-knows and examples, then take a new quiz.')}});
}

/* ---------- home ---------- */
let SEL=new Set(TOPICS.map(t=>t[0])),COUNT=20;
function home(){header();window.__q=0;
  const p=pool();
  const missed=p.filter(q=>st(q.id).n&&!st(q.id).last).map(q=>q.id);
  const exams=EXAM_ORDER.map(e=>[e,p.filter(q=>q.exams.includes(e))]).filter(([,qs])=>qs.length);
  const weak=weakIds();
  app.innerHTML=`
  <section class="card">
    <h2>Study tools</h2>
    <div class="tools">
      <button class="mode hl" id="tG2"><b>Cheat sheet 2.0</b><span>9-hour plan: must-knows, worked examples and a mini quiz for each topic.</span></button>
      <a class="mode" href="revision.html"><b>30-minute revision</b><span>Last-look sheet: 8 timed blocks, Ch 1 to NP, with a timer.</span></a>
      <button class="mode" id="tDay"><b>Exam-day mode</b><span>60 questions, 2 hours, no feedback until the end, then a predicted grade per topic.</span></button>
      <button class="mode" id="tWeak" ${weak.length?'':'disabled'}><b>Weak-spot drill</b><span>${weak.length?`Your ${weak.length} most-missed questions, worst first.`:'Unlocks once you have missed something.'}</span></button>
      <button class="mode" id="tCheat"><b>Cheat sheet</b><span>Every definition from the Review slides, plus closures, counts and parsing rules.</span></button>
      <button class="mode" id="tWork"><b>Worked examples</b><span>Subset construction, minimization, FIRST/FOLLOW, parse trace.</span></button>
      <button class="mode" id="tSync"><b>Sync progress</b><span>Copy a code to move progress to your iPad or Mac.</span></button>
    </div>
  </section>
  <section class="card">
    <h2>Start practising</h2>
    <div class="modes">
      <button class="mode" id="mPractice"><b>Practice</b><span>Instant feedback and why each option is right or wrong.</span></button>
      <button class="mode" id="mExam"><b>Timed exam</b><span>Answer everything, then see your score and explanations.</span></button>
      <button class="mode" id="mMaster"><b>Master selected topics</b><span>Repeats each question until you get it right twice in a row.</span></button>
      <button class="mode" id="mMissed" ${missed.length?'':'disabled'}><b>Review mistakes</b><span>${missed.length} question${missed.length===1?'':'s'} you last got wrong.</span></button>
    </div>
    <p class="dim" style="margin:16px 0 8px">Topics</p>
    <div class="row" id="chips">${TOPICS.map(([k,n])=>`<button class="chip" data-t="${k}" aria-pressed="${SEL.has(k)}">${esc(n)} <span class="dim">${p.filter(q=>q.t===k).length}</span></button>`).join('')}</div>
    <div class="row" style="margin-top:12px;justify-content:space-between">
      <span class="row"><span class="dim">Questions</span>${[10,20,40,0].map(c=>`<button class="chip" data-c="${c}" aria-pressed="${COUNT===c}">${c||'All'}</button>`).join('')}</span>
      <span class="row"><button class="chip" id="all">Select all</button><button class="chip" id="none">Clear</button></span>
    </div>
    <div class="row" style="margin-top:8px">
      <label class="tg"><input type="checkbox" id="deep" ${S.opt.deep?'checked':''}> Include NP proof-construction details (not needed for F26: definitions and general steps only)</label>
      <label class="tg"><input type="checkbox" id="shuf" ${S.opt.shuffle?'checked':''}> Shuffle answer order</label>
    </div>
  </section>

  <section class="card"><h2>Practice exams</h2>
    <p class="dim" style="margin-top:-6px">40 questions drawn across every topic in roughly the weighting of a final, 60 minutes. Each numbered exam is fixed, so you can retake it and beat your best.</p>
    <div class="mocks">${Array.from({length:12},(_,i)=>i+1).map(k=>{const b=S.mocks['m'+k];return `<button class="mock" data-m="${k}"><b>Exam ${k}</b><small>${b===undefined?'not taken':'best '+b+'%'}</small></button>`}).join('')}
    <button class="mock" id="mRand"><b>New random</b><small>fresh mix</small></button></div>
  </section>

  <section class="card"><h2>Topic mastery</h2>
    <table><thead><tr><th>Topic</th><th class="num">Mastered</th><th class="hideS" style="width:24%"></th><th></th></tr></thead><tbody>
    ${TOPICS.map(([k,n])=>{const qs=p.filter(q=>q.t===k),m=qs.filter(q=>mastered(q.id)).length;
      return `<tr><td>${esc(n)}</td><td class="num">${m}/${qs.length}</td><td class="hideS"><div class="bar"><i style="width:${pct(m,qs.length)}%"></i></div></td>
      <td class="acts"><button class="btn ghost sm" data-pt="${k}">Practice</button> <button class="btn sm" data-mt="${k}">Master</button></td></tr>`}).join('')}
    </tbody></table></section>

  <section class="card"><h2>Exam mastery</h2>
    <p class="dim" style="margin-top:-6px">Every past question, converted to multiple choice. 'Take' runs it as a timed exam; 'Master' drills it until you know every question.</p>
    <table><thead><tr><th>Source</th><th class="num">Mastered</th><th class="hideS" style="width:24%"></th><th></th></tr></thead><tbody>
    ${exams.map(([e,qs],i)=>{const m=qs.filter(q=>mastered(q.id)).length;
      return `<tr><td>${esc(e)} <span class="dim">· ${qs.length}</span></td><td class="num">${m}/${qs.length}</td><td class="hideS"><div class="bar"><i style="width:${pct(m,qs.length)}%"></i></div></td>
      <td class="acts"><button class="btn ghost sm" data-te="${i}">Take</button> <button class="btn sm" data-me="${i}">Master</button></td></tr>`}).join('')}
    </tbody></table></section>

  <section class="card"><h2>Browse the bank</h2>
    <input type="search" id="q" placeholder="Search questions, e.g. pumping, CNF, FOLLOW, vertex cover…">
    <div id="list" style="margin-top:10px"></div>
    <div class="row" style="margin-top:16px;justify-content:space-between"><span class="dim">${BANK.length} questions in total · progress is saved in this browser (use Sync progress to move it)</span><button class="btn ghost sm" id="reset">Reset progress</button></div>
  </section>`;

  const pickN=a=>COUNT?a.slice(0,COUNT):a;
  const sel=()=>inTopics([...SEL]);
  const $=i=>document.getElementById(i);
  $('tDay').onclick=()=>start('exam',mock(Date.now()%100000+500,60),'Exam day',{secs:7200,examDay:true});
  $('tWeak').onclick=()=>start('practice',weak,'Weak-spot drill');
  $('tCheat').onclick=cheat;$('tG2').onclick=g2;$('tWork').onclick=workedList;$('tSync').onclick=sync;
  $('mPractice').onclick=()=>start('practice',pickN(shuffle(sel())).map(q=>q.id),'Practice');
  $('mExam').onclick=()=>{const ids=pickN(shuffle(sel())).map(q=>q.id);start('exam',ids,'Timed exam',{secs:ids.length*90})};
  $('mMaster').onclick=()=>start('master',shuffle(sel().filter(q=>!mastered(q.id))).map(q=>q.id),'Mastery drill');
  $('mMissed').onclick=()=>start('practice',shuffle(missed),'Review mistakes');
  app.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{const t=b.dataset.t;SEL.has(t)?SEL.delete(t):SEL.add(t);b.setAttribute('aria-pressed',SEL.has(t))});
  app.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{COUNT=+b.dataset.c;app.querySelectorAll('[data-c]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
  $('all').onclick=()=>{SEL=new Set(TOPICS.map(t=>t[0]));home()};$('none').onclick=()=>{SEL=new Set();home()};
  $('deep').onchange=e=>{S.opt.deep=e.target.checked;save();home()};
  $('shuf').onchange=e=>{S.opt.shuffle=e.target.checked;save()};
  app.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const k=+b.dataset.m;start('exam',mock(k),'Practice exam '+k,{secs:3600,mockKey:'m'+k})});
  $('mRand').onclick=()=>start('exam',mock(Date.now()%100000+100),'Random practice exam',{secs:3600});
  app.querySelectorAll('[data-pt]').forEach(b=>b.onclick=()=>start('practice',shuffle(inTopics([b.dataset.pt])).map(q=>q.id),TN[b.dataset.pt]));
  app.querySelectorAll('[data-mt]').forEach(b=>b.onclick=()=>start('master',shuffle(inTopics([b.dataset.mt]).filter(q=>!mastered(q.id))).map(q=>q.id),'Master: '+TN[b.dataset.mt]));
  app.querySelectorAll('[data-te]').forEach(b=>b.onclick=()=>{const [e,qs]=exams[+b.dataset.te];start('exam',qs.map(q=>q.id),e,{secs:qs.length*90})});
  app.querySelectorAll('[data-me]').forEach(b=>b.onclick=()=>{const [e,qs]=exams[+b.dataset.me];start('master',qs.filter(q=>!mastered(q.id)).map(q=>q.id),'Master: '+e)});
  let armed=false;$('reset').onclick=e=>{if(!armed){armed=true;e.target.textContent='Click again to erase all progress';return}S.stats={};S.mocks={};save();home()};
  const list=$('list');
  const draw=()=>{const s=$('q').value.trim().toLowerCase();
    const tmp=document.createElement('div');
    const hits=BANK.filter(q=>{if(!s)return false;tmp.innerHTML=q.q+' '+q.src+' '+q.o.map(o=>o.x+' '+o.w).join(' ');return tmp.textContent.toLowerCase().includes(s)}).slice(0,40);
    list.innerHTML=s?(hits.length?hits.map(q=>`<details class="bq"><summary>${q.q} <span class="dim">· ${esc(q.src)}</span></summary><div class="opts" style="margin-top:10px">${q.o.map((o,i)=>`<div class="opt ${i===q.ans?'ok':''}"><span class="bub">${'ABCDEFGH'[i]}</span><span class="ot">${o.x}</span><div class="why">${o.w||(i===q.ans?'Correct answer.':'')}</div></div>`).join('')}</div>${q.note?`<div class="note"><b>Takeaway:</b> ${q.note}</div>`:''}${tipHTML(q)}</details>`).join(''):'<p class="dim">No matches.</p>'):'<p class="dim">Type to search all questions and answers.</p>'};
  $('q').oninput=draw;draw();
}

document.addEventListener('keydown',e=>{if(!SES||e.target.tagName==='INPUT'||e.metaKey||e.ctrlKey)return;
  const k=e.key.toLowerCase(),id=SES.ids[SES.i];let pos='abcdefgh'.indexOf(k);if(pos<0&&/^[1-8]$/.test(k))pos=+k-1;
  if(pos>=0&&pos<SES.ord[id].length){choose(SES.ord[id][pos]);return}
  if(k==='enter'||k==='arrowright'){const n=document.getElementById('next');if(n&&!n.disabled){e.preventDefault();n.click()}}
  if(k==='arrowleft'){const p=document.getElementById('prev');if(p&&!p.disabled)p.click()}});
applyDisplay();home();
}
