/* App: home, setup, adaptive test engine, report and progress. */
{
const $=id=>document.getElementById(id);
const SEC=NM.SECTIONS,KEYS=['LS','LR','QS'],L='ABCDE';
const TARGET={LS:28*60/36,LR:40*60/36,QS:52*60/36};
const DLBL=['','Easy','Medium','Hard','Very hard'];
const ADVICE={concept:'Revise the formula or rule behind these topics and redo two similar questions without a timer.',calc:'Write each step on paper and check the last line before choosing; slips cost easy marks.',misread:'Underline what the question actually asks (which person, which year, % of what) before solving.',partial:'Before choosing, ask "is this the final quantity asked?": you often stop one step early.',trap:'Distrust options that look right at a glance (look-alike words, biggest absolute number); confirm with the rule.',scope:'In RC and CR, reject options with extreme words (always, never, all) or claims the text never makes.',logic:'Draw the arrangement or Venn diagram before reading options; test each option against every clue.',grammar:'Make a list of the rules you missed (agreement, conditionals, prepositions) and drill 10 sentences each.',vocab:'Keep a word log with meanings and look-alike traps; revise it daily.'};
const store={k:'nmatmock.v1',get(){try{return JSON.parse(localStorage.getItem(this.k))||{attempts:[]}}catch(e){return{attempts:[]}}},set(v){try{localStorage.setItem(this.k,JSON.stringify(v))}catch(e){}},
  live(){try{return JSON.parse(localStorage.getItem(this.k+'.live'))}catch(e){return null}},saveLive(v){try{v?localStorage.setItem(this.k+'.live',JSON.stringify(v)):localStorage.removeItem(this.k+'.live')}catch(e){}}};
const pools={};const pool=(m,s)=>pools[m+s]||(pools[m+s]=NM.pool(m,s));
const views=['v-home','v-setup','v-test','v-break','v-report','v-hist','v-gen'];
const show=id=>{views.forEach(v=>$(v).hidden=v!==id);document.querySelector('.top').hidden=id==='v-test';window.scrollTo(0,0)};
const sig=x=>1/(1+Math.exp(-x));
const scaled=th=>Math.max(12,Math.min(120,Math.round(66+th*24)));
const fmt=s=>{s=Math.max(0,Math.round(s));return`${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`};
const dateStr=t=>{const d=new Date(t);return d.toLocaleDateString(undefined,{day:'numeric',month:'short'})+' '+d.toLocaleTimeString(undefined,{hour:'2-digit',minute:'2-digit'})};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- Home ---------- */
function attemptTotal(a){return a.secs.reduce((s,x)=>s+scaled(x.th),0)}
function renderHome(){
  const st=store.get(),full=st.attempts.filter(a=>a.mode==='full');
  const best={};st.attempts.forEach(a=>{const t=a.mode==='full'?attemptTotal(a):null;const b=best[a.mock]||(best[a.mock]={n:0,top:null,last:null});b.n++;b.last=a;if(t!=null&&(b.top==null||t>b.top))b.top=t});
  const done=Object.keys(best).length,topAll=full.length?Math.max(...full.map(attemptTotal)):null;
  let acc=null;{let r=0,n=0;st.attempts.forEach(a=>a.secs.forEach(s=>s.log.forEach(l=>{n++;if(pool(a.mock,s.key)[l[0]].ans===l[1])r++})));if(n)acc=Math.round(r/n*100)}
  $('heroStats').innerHTML=`<div class="stat3"><div><b>${done}/15</b><span>mocks attempted</span></div><div><b>${topAll??'—'}</b><span>best full score</span></div><div><b>${acc==null?'—':acc+'%'}</b><span>overall accuracy</span></div></div><div class="spark" id="spark"></div><p class="fine" style="margin:6px 0 0">${full.length?'Full-mock scores in order taken.':'Your score trend appears here after your first full mock.'}</p>`;
  drawSpark($('spark'),full.map(attemptTotal));
  const live=store.live();
  $('resume').innerHTML=live?`<div class="banner"><span><b>Mock ${live.mock} in progress</b> — ${SEC[live.secs[live.si].key].name}, question ${live.secs[live.si].log.length+1}. The section timer kept running.</span><span class="row" style="margin:0"><button class="btn ghost sm" id="rsDrop">Discard</button><button class="btn sm" id="rsGo">Resume</button></span></div>`:'';
  if(live){$('rsGo').onclick=()=>{T=live;T.secs.forEach(s=>s.used=new Set(s.used));resumeSection()};$('rsDrop').onclick=()=>{store.saveLive(null);renderHome()}}
  $('mockGrid').innerHTML=Array.from({length:15},(_,i)=>{const m=i+1,b=best[m];
    return`<div class="tile ${b?'done':''}"><div class="n">Mock ${String(m).padStart(2,'0')}</div><div class="s">${b?`${b.n} attempt${b.n>1?'s':''}${b.top!=null?` · best ${b.top}/360`:''}<br>Last: ${dateStr(b.last.id)}`:'Not attempted yet'}</div><div class="b"><button class="btn sm" data-start="${m}">${b?'Retake':'Start'}</button>${b?`<button class="btn ghost sm" data-rep="${b.last.id}">Last report</button>`:''}</div></div>`}).join('');
  show('v-home');
}
function drawSpark(el,vals){
  const draw=()=>{const W=el.clientWidth,H=el.clientHeight;if(!W)return;const pad=28;
    if(vals.length<1){el.innerHTML=`<svg viewBox="0 0 ${W} ${H}"><line x1="${pad}" x2="${W-6}" y1="${H-pad}" y2="${H-pad}" stroke="var(--line)"/><text x="${pad}" y="${H/2}" fill="var(--mut)" font-size="13">No full mocks yet</text></svg>`;return}
    const lo=36,hi=360,x=i=>pad+(vals.length===1?(W-pad-10)/2:i*(W-pad-10)/(vals.length-1)),y=v=>H-pad-(v-lo)/(hi-lo)*(H-pad-10);
    const ticks=[100,200,300].map(t=>`<line x1="${pad}" x2="${W-4}" y1="${y(t)}" y2="${y(t)}" stroke="var(--line)"/><text x="0" y="${y(t)+4}" font-size="11" fill="var(--mut)">${t}</text>`).join('');
    el.innerHTML=`<svg viewBox="0 0 ${W} ${H}">${ticks}<polyline fill="none" stroke="var(--pri)" stroke-width="2.5" points="${vals.map((v,i)=>`${x(i)},${y(v)}`).join(' ')}"/>${vals.map((v,i)=>`<circle cx="${x(i)}" cy="${y(v)}" r="4" fill="var(--pri)"/>`).join('')}<text x="${x(vals.length-1)}" y="${y(vals[vals.length-1])-9}" text-anchor="${vals.length>1?'end':'middle'}" font-size="12" font-weight="600" fill="var(--ink)">${vals[vals.length-1]}</text></svg>`};
  draw();const ro=new ResizeObserver(draw);ro.observe(el);
}

/* ---------- Setup ---------- */
const ORDERS=[['LS','LR','QS'],['LS','QS','LR'],['LR','LS','QS'],['LR','QS','LS'],['QS','LS','LR'],['QS','LR','LS']];
let setupMock=1;
function renderSetup(m){
  setupMock=m;$('setTitle').textContent=`Mock ${String(m).padStart(2,'0')}`;
  $('modeChoice').innerHTML=`<label><input type="radio" name="mode" value="full" checked> Full mock: 108 questions, 120 minutes</label>${KEYS.map(k=>`<label><input type="radio" name="mode" value="${k}"> ${SEC[k].name} only: 36 questions, ${SEC[k].mins} minutes</label>`).join('')}`;
  $('orderChoice').innerHTML=ORDERS.map((o,i)=>`<label><input type="radio" name="ord" value="${i}" ${i===0?'checked':''}> ${o.map(k=>SEC[k].name.split(' ')[0]).join(' → ')}</label>`).join('');
  const sync=()=>{const full=document.querySelector('[name=mode]:checked').value==='full';$('orderChoice').closest('.card').querySelectorAll('[name=ord]').forEach(r=>r.disabled=!full)};
  document.querySelectorAll('[name=mode]').forEach(r=>r.onchange=sync);sync();show('v-setup');
}

/* ---------- Test engine ---------- */
let T=null,tick=null,cur=null,sel=-1,qStart=0;
function startTest(){
  const mode=document.querySelector('[name=mode]:checked').value,order=mode==='full'?ORDERS[+document.querySelector('[name=ord]:checked').value]:[mode];
  T={mock:setupMock,mode,order,tough:document.querySelector('[name=lvl]:checked').value==='tough',confirm:$('confirmOn').checked,si:0,id:Date.now(),
     secs:order.map(key=>({key,th:-0.05,used:new Set(),topics:{},log:[],pass:null,passN:0,end:0,blank:0}))};
  show('v-gen');setTimeout(()=>{order.forEach(k=>pool(T.mock,k));beginSection()},30);
}
function beginSection(){const s=T.secs[T.si];s.end=Date.now()+SEC[s.key].mins*60000;resumeSection()}
function resumeSection(){
  show('v-gen');setTimeout(()=>{const s=T.secs[T.si];if(!s.end)s.end=Date.now()+SEC[s.key].mins*60000;pool(T.mock,s.key);
    $('xTitle').textContent=`NMAT Practice · Mock ${String(T.mock).padStart(2,'0')}`;
    $('xSec').textContent=`${SEC[s.key].name}${T.order.length>1?` · Section ${T.si+1} of ${T.order.length}`:''}`;
    $('xPace').textContent=`Pace check: 18 answered with ${fmt(SEC[s.key].mins*30)} left`;
    nextQ();show('v-test');clearInterval(tick);tick=setInterval(clock,250);clock()},30);
}
function clock(){const s=T.secs[T.si],left=(s.end-Date.now())/1000;$('xClock').textContent=fmt(left);$('xClock').classList.toggle('low',left<300);if(left<=0)endSection()}
function choose(s){
  const P=pool(T.mock,s.key);const free=P.filter(q=>!s.used.has(q.slot));
  if(s.pass&&s.passN<4){const same=free.filter(q=>q.passTitle===s.pass);if(same.length&&36-s.log.length>0)return same[0]}
  const base=s.th<-1?1:s.th<0?2:s.th<1?3:4,tgt=Math.min(4,base+(T.tough?1:0));
  let best=1e9,c=[];for(const q of free){const tp=q.passTitle?'RC':q.topic;let v=Math.abs(q.d-tgt)*10+(s.topics[tp]||0)*(tp==='RC'?6:2.2)+Math.random()*1.5;if(q.passTitle&&36-s.log.length<4)v+=40;if(v<best){best=v;c=[q]}}
  return c[0];
}
function nextQ(){
  const s=T.secs[T.si];if(s.log.length>=SEC[s.key].n)return endSection();
  cur=choose(s);sel=-1;qStart=Date.now();
  if(cur.passTitle){if(s.pass!==cur.passTitle){s.pass=cur.passTitle;s.passN=0;s.topics.RC=(s.topics.RC||0)+1}s.passN++}else{s.pass=null;s.topics[cur.topic]=(s.topics[cur.topic]||0)+1}
  const n=s.log.length+1;$('xNum').textContent=`Question ${n} of ${SEC[s.key].n}`;$('xProg').style.width=`${(n-1)/SEC[s.key].n*100}%`;
  $('xPass').hidden=!cur.pass;$('xPass').innerHTML=cur.pass?`<h4>${esc(cur.passTitle)}</h4>${cur.pass}`:'';$('xBody').classList.toggle('split',!!cur.pass);
  $('xStem').innerHTML=cur.stem;
  $('xOpts').innerHTML=cur.opts.map((o,i)=>`<button class="opt" role="radio" aria-checked="false" data-i="${i}"><span class="r"></span><span><b>${L[i]}.</b> ${o}</span></button>`).join('');
  $('xNext').disabled=true;window.scrollTo(0,0);
}
function pick(i){sel=i;for(const b of $('xOpts').children)b.setAttribute('aria-checked',String(+b.dataset.i===i));$('xNext').disabled=false}
function askNext(){if(sel<0)return;if(T.confirm){$('mcP').textContent=`You chose ${L[sel]}. Once confirmed you cannot return to this question.`;$('mConfirm').hidden=false;$('mcYes').focus()}else commit()}
function commit(){
  $('mConfirm').hidden=true;if(!cur||sel<0)return;const s=T.secs[T.si];const ok=sel===cur.ans?1:0,b=cur.d-2.5,p=sig(s.th-b),k=Math.max(.32,1.05-s.log.length*.022);
  s.th+=k*(ok-p);s.used.add(cur.slot);s.log.push([cur.slot,sel,Math.round((Date.now()-qStart)/100)/10]);saveLive();nextQ();
}
function saveLive(){if(!T)return;store.saveLive({...T,secs:T.secs.map(s=>({...s,used:[...s.used]}))})}
function endSection(){
  clearInterval(tick);$('mEnd').hidden=true;$('mConfirm').hidden=true;const s=T.secs[T.si];if(s.done)return;s.done=true;
  s.blank=SEC[s.key].n-s.log.length;s.th-=.07*s.blank;cur=null;
  if(T.si<T.order.length-1){T.si++;saveLive();const nx=T.secs[T.si];$('bT').textContent=`${SEC[s.key].name} complete`;$('bP').textContent=`Next: ${SEC[nx.key].name} — ${SEC[nx.key].n} questions in ${SEC[nx.key].mins} minutes. The timer starts when you press the button.`;show('v-break')}
  else finish();
}
function finish(){
  const a={id:T.id,mock:T.mock,mode:T.mode,tough:T.tough,order:T.order,secs:T.secs.map(s=>({key:s.key,th:+s.th.toFixed(3),blank:s.blank,log:s.log}))};
  const st=store.get();st.attempts.push(a);store.set(st);store.saveLive(null);T=null;renderReport(a);
}

/* ---------- Report ---------- */
function analyse(a){
  const rows=[];a.secs.forEach(s=>{const P=pool(a.mock,s.key);s.log.forEach(([slot,pk,t],i)=>{const q=P[slot];rows.push({sec:s.key,i,q,pk,t,ok:pk===q.ans})})});return rows;
}
let repFilter='wrong',repAttempt=null;
function renderReport(a){
  repAttempt=a;const rows=analyse(a);const full=a.mode==='full';const tot=a.secs.reduce((s,x)=>s+scaled(x.th),0);
  const secStats=a.secs.map(s=>{const r=rows.filter(x=>x.sec===s.key),right=r.filter(x=>x.ok).length,avg=r.length?r.reduce((p,x)=>p+x.t,0)/r.length:0;return{key:s.key,sc:scaled(s.th),right,wrong:r.length-right,blank:s.blank,acc:r.length?Math.round(right/r.length*100):0,avg}});
  const topics={};rows.forEach(r=>{const k=r.sec+'|'+r.q.topic;const t=topics[k]||(topics[k]={sec:r.sec,topic:r.q.topic,n:0,ok:0,time:0});t.n++;t.ok+=r.ok;t.time+=r.t});
  const tlist=Object.values(topics).sort((x,y)=>x.ok/x.n-y.ok/y.n||y.n-x.n);
  const tags={};rows.filter(r=>!r.ok).forEach(r=>{const tg=r.q.tag[r.pk]||'concept';tags[tg]=(tags[tg]||0)+1});const tagList=Object.entries(tags).sort((x,y)=>y[1]-x[1]);const tagMax=tagList.length?tagList[0][1]:1;
  const byD=[1,2,3,4].map(d=>{const r=rows.filter(x=>x.q.d===d);return{d,n:r.length,ok:r.filter(x=>x.ok).length}});
  const slow=rows.filter(r=>r.t>TARGET[r.sec]*1.8),rushed=rows.filter(r=>!r.ok&&r.t<TARGET[r.sec]*.35);
  const weak=tlist.filter(t=>t.n-t.ok>=1).slice(0,3);
  const plan=[];
  weak.forEach(t=>plan.push(`<b>${esc(t.topic)}</b> (${SEC[t.sec].name}): ${t.ok}/${t.n} right. ${t.ok/t.n<.5?'Rebuild the basics, then do a timed set of 10.':'Close to solid; one focused set of 10 should fix it.'}`));
  if(tagList[0])plan.push(`Most wrong answers came from <b>${NM.TAGS[tagList[0][0]].toLowerCase()}</b>. ${ADVICE[tagList[0][0]]}`);
  const blanks=secStats.reduce((p,s)=>p+s.blank,0);if(blanks)plan.push(`You left <b>${blanks}</b> question${blanks>1?'s':''} unanswered. With no negative marking, mark a guess for every remaining question in the last minute of each section.`);
  if(slow.length>=4)plan.push(`<b>${slow.length}</b> questions took more than 1.8× the target time. Use a 2-strike rule: if no approach appears in 30 seconds, eliminate and move on.`);
  if(rushed.length>=4)plan.push(`<b>${rushed.length}</b> wrong answers came in under a third of the target time: slow down on the first 10 questions of each section, where accuracy matters most.`);
  const early=rows.filter(r=>r.i<10),earlyAcc=early.length?Math.round(early.filter(r=>r.ok).length/early.length*100):0;
  plan.push(`Accuracy on the first 10 questions of each section: <b>${earlyAcc}%</b>. ${earlyAcc<60?'This pulls the adaptive test down to easier, lower-value questions; slow down early.':'Good: a strong start lets the test climb to higher-value questions.'}`);

  $('report').innerHTML=`
  <div class="row" style="justify-content:space-between;margin-top:0"><button class="btn ghost sm" id="rpHome">‹ All mocks</button><button class="btn sm" id="rpRetake">Retake Mock ${a.mock}</button></div>
  <div class="card rhead"><div><p class="fine" style="margin:0">Mock ${String(a.mock).padStart(2,'0')} · ${full?'Full mock':SEC[a.mode].name+' only'}${a.tough?' · Tough':''} · ${dateStr(a.id)}</p><div class="big">${full?tot:secStats[0].sc}</div><p class="fine">Estimated scaled score (${full?'36–360':'12–120'}). ${full?(tot>=230?'Strong range: competitive for top NMAT colleges.':tot>=200?'Decent range: mid-tier calls are realistic; push accuracy for more.':'Below typical cutoffs: accuracy early in each section is the lever.'):''} Scores are estimates; GMAC’s scoring model is not public.</p></div>
   <div class="bars">${secStats.map(s=>`<div class="bar"><div class="t"><span>${SEC[s.key].name}</span><b>${s.sc} / 120</b></div><div class="k"><i style="width:${(s.sc-12)/108*100}%"></i></div></div>`).join('')}</div></div>
  <div class="card"><h3>Section summary</h3><div class="scroll"><table class="t"><thead><tr><th>Section</th><th>Right</th><th>Wrong</th><th>Blank</th><th>Accuracy</th><th>Avg time</th><th>Target</th></tr></thead><tbody>${secStats.map(s=>`<tr><td>${SEC[s.key].name}</td><td>${s.right}</td><td>${s.wrong}</td><td>${s.blank}</td><td>${s.acc}%</td><td>${Math.round(s.avg)} s</td><td>${Math.round(TARGET[s.key])} s</td></tr>`).join('')}</tbody></table></div></div>
  <div class="card"><h3>Your action plan</h3><ul class="plan">${plan.map(p=>`<li>${p}</li>`).join('')}</ul></div>
  <div class="card"><h3>Where you went wrong: topics</h3><p class="fine">Sorted weakest first.</p><div class="scroll"><table class="t"><thead><tr><th>Topic</th><th>Section</th><th>Right / seen</th><th>Accuracy</th><th>Avg time</th></tr></thead><tbody>${tlist.map(t=>`<tr><td>${esc(t.topic)}</td><td>${SEC[t.sec].name.split(' ')[0]}</td><td>${t.ok} / ${t.n}</td><td style="color:${t.ok/t.n<.5?'var(--bad)':t.ok/t.n<.75?'var(--warn)':'var(--ok)'}">${Math.round(t.ok/t.n*100)}%</td><td>${Math.round(t.time/t.n)} s</td></tr>`).join('')}</tbody></table></div></div>
  <div class="card"><h3>Why you chose the wrong answers</h3><p class="fine">Each wrong option is written around a specific mistake. Here is what your wrong picks reveal.</p>${tagList.length?tagList.map(([k,v])=>`<div class="tagrow"><span>${NM.TAGS[k]}</span><div class="k"><i style="width:${v/tagMax*100}%"></i></div><b>${v}</b></div>`).join('')+`<p class="fine" style="margin-top:10px">${esc(ADVICE[tagList[0][0]])}</p>`:'<p>No wrong answers. Excellent.</p>'}</div>
  <div class="card"><h3>Difficulty reached</h3><p class="fine">The test serves harder questions as you answer correctly. More hard questions seen means a higher score ceiling.</p><div class="kpi">${byD.map(b=>`<div><span class="fine">${DLBL[b.d]}</span><b>${b.ok}/${b.n}</b><span class="fine">${b.n?Math.round(b.ok/b.n*100)+'% right':'not reached'}</span></div>`).join('')}</div></div>
  <div class="card"><h3>Question-by-question review</h3><div class="filters" id="rpF">${[['wrong','Wrong'],['all','All'],['right','Right'],['slow','Slow']].map(([k,l])=>`<button data-f="${k}" aria-pressed="${repFilter===k}">${l}</button>`).join('')}</div><div id="rpList"></div>${secStats.some(s=>s.blank)?`<p class="fine">${secStats.filter(s=>s.blank).map(s=>`${SEC[s.key].name}: ${s.blank} unanswered when time ran out.`).join(' ')}</p>`:''}</div>`;
  $('rpHome').onclick=renderHome;$('rpRetake').onclick=()=>renderSetup(a.mock);
  $('rpF').onclick=e=>{const b=e.target.closest('[data-f]');if(!b)return;repFilter=b.dataset.f;[...$('rpF').children].forEach(x=>x.setAttribute('aria-pressed',String(x===b)));renderList(rows)};
  renderList(rows);show('v-report');
}
function renderList(rows){
  const f=repFilter;const list=rows.filter(r=>f==='all'||(f==='wrong'&&!r.ok)||(f==='right'&&r.ok)||(f==='slow'&&r.t>TARGET[r.sec]*1.8));
  $('rpList').innerHTML=list.length?list.map(r=>{const q=r.q;
    return`<article class="qcard ${r.ok?'r':'w'}"><div class="qmeta"><b>${SEC[r.sec].name.split(' ')[0]} Q${r.i+1}</b><span>${esc(q.topic)}</span><span class="pill">${DLBL[q.d]}</span><span>${r.t} s (target ${Math.round(TARGET[r.sec])} s)</span><span style="color:${r.ok?'var(--ok)':'var(--bad)'};font-weight:600">${r.ok?'Correct':'Wrong'}</span></div>
    ${q.pass?`<details><summary>Passage: ${esc(q.passTitle)}</summary><div class="xpass" style="max-height:none;margin-top:8px">${q.pass}</div></details>`:''}
    <div class="xstem">${q.stem}</div>
    <ul class="ol">${q.opts.map((o,i)=>`<li class="${i===q.ans?'c':i===r.pk?'p':''}"><b>${L[i]}.</b> ${o}${i===q.ans?' <b>✓ correct</b>':''}${i===r.pk&&!r.ok?' <b>✗ your answer</b>':''}${(i===r.pk&&!r.ok)?`<span class="why"><b>Why it tempts and why it’s wrong:</b> ${q.why[i]} <span class="pill">${NM.TAGS[q.tag[i]]||''}</span></span>`:i===q.ans?`<span class="why">${q.why[i]}</span>`:''}</li>`).join('')}</ul>
    <div class="sol"><b>Solution</b><ol>${q.steps.map(s=>`<li>${s}</li>`).join('')}</ol></div>
    <details><summary>Why every other option is wrong</summary><ul class="ol">${q.opts.map((o,i)=>i===q.ans?'':`<li><b>${L[i]}.</b> ${o}<span class="why">${q.why[i]}</span></li>`).join('')}</ul></details></article>`}).join(''):'<p class="fine">Nothing in this filter.</p>';
}

/* ---------- Progress ---------- */
function renderHist(){
  const st=store.get();const at=st.attempts.slice().sort((x,y)=>y.id-x.id);
  const full=st.attempts.filter(a=>a.mode==='full');
  $('hist').innerHTML=`<h1>My progress</h1><div class="card"><h3>Full-mock scores</h3><div class="spark" id="hSpark" style="height:220px"></div>${full.length>=2?`<p class="fine">Section trend (first → latest): ${KEYS.map(k=>{const v=full.map(a=>{const s=a.secs.find(x=>x.key===k);return s?scaled(s.th):null}).filter(x=>x!=null);return`${SEC[k].name.split(' ')[0]} ${v[0]} → ${v[v.length-1]}`}).join(' · ')}</p>`:''}</div>
  <div class="card"><h3>All attempts</h3>${at.length?`<div class="scroll"><table class="t"><thead><tr><th>Mock</th><th>Type</th><th>Date</th><th>LS</th><th>LR</th><th>QS</th><th>Total</th><th></th></tr></thead><tbody>${at.map(a=>{const sc=k=>{const s=a.secs.find(x=>x.key===k);return s?scaled(s.th):'—'};return`<tr><td>Mock ${a.mock}</td><td>${a.mode==='full'?'Full':SEC[a.mode].name.split(' ')[0]}${a.tough?' · Tough':''}</td><td>${dateStr(a.id)}</td><td>${sc('LS')}</td><td>${sc('LR')}</td><td>${sc('QS')}</td><td><b>${a.mode==='full'?attemptTotal(a):'—'}</b></td><td><button class="btn ghost sm" data-rep="${a.id}">Report</button></td></tr>`}).join('')}</tbody></table></div>`:'<p class="fine">No attempts yet.</p>'}</div>
  ${at.length?`<div class="row"><button class="btn ghost sm" id="hClear">Clear all history</button></div><div id="hClearC" hidden class="banner" style="margin-top:10px"><span>Delete every saved attempt on this device? This cannot be undone.</span><span class="row" style="margin:0"><button class="btn ghost sm" id="hNo">Cancel</button><button class="btn danger sm" id="hYes">Delete</button></span></div>`:''}`;
  drawSpark($('hSpark'),full.map(attemptTotal));
  if($('hClear')){$('hClear').onclick=()=>$('hClearC').hidden=false;$('hNo').onclick=()=>$('hClearC').hidden=true;$('hYes').onclick=()=>{store.set({attempts:[]});renderHist()}}
  show('v-hist');
}

/* ---------- Events ---------- */
document.addEventListener('click',e=>{
  const s=e.target.closest('[data-start]');if(s){renderSetup(+s.dataset.start);return}
  const r=e.target.closest('[data-rep]');if(r){const a=store.get().attempts.find(x=>x.id===+r.dataset.rep);if(a){repFilter='wrong';show('v-gen');setTimeout(()=>renderReport(a),30)}}
});
$('goHome').onclick=()=>{if(!$('v-test').hidden)return;renderHome()};$('goHist').onclick=renderHist;
$('setBack').onclick=renderHome;$('setGo').onclick=startTest;
$('xOpts').onclick=e=>{const b=e.target.closest('.opt');if(b)pick(+b.dataset.i)};
$('xNext').onclick=askNext;$('mcYes').onclick=commit;$('mcNo').onclick=()=>$('mConfirm').hidden=true;
$('xEnd').onclick=()=>{const s=T.secs[T.si];$('meP').textContent=`${SEC[s.key].n-s.log.length} question(s) will be left unanswered and score nothing. You cannot return to this section.`;$('mEnd').hidden=false};
$('meNo').onclick=()=>$('mEnd').hidden=true;$('meYes').onclick=endSection;$('bGo').onclick=beginSection;
document.addEventListener('keydown',e=>{if($('v-test').hidden||!cur)return;if(!$('mConfirm').hidden){if(e.key==='Enter'){commit();e.preventDefault()}if(e.key==='Escape')$('mConfirm').hidden=true;return}
  const k=e.key.toUpperCase();const i='12345'.includes(k)&&k.length===1?+k-1:L.indexOf(k);if(k.length===1&&i>=0&&i<5){pick(i);e.preventDefault()}else if(e.key==='Enter'&&sel>=0){askNext();e.preventDefault()}});
renderHome();
}
