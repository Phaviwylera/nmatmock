/* Core helpers shared by every question generator.
   Every question is built from a seeded RNG, so Mock N is always the same paper. */
(function(){
const NM = window.NM = window.NM || {};

NM.MOCKS = 15;
NM.SECTIONS = {
  LS: {name: 'Language Skills', mins: 28, n: 36},
  QS: {name: 'Quantitative Skills', mins: 52, n: 36},
  LR: {name: 'Logical Reasoning', mins: 40, n: 36}
};
NM.TAGS = {
  concept: 'Wrong concept or formula',
  calc: 'Calculation slip',
  misread: 'Answered a different question',
  partial: 'Stopped one step short',
  trap: 'Fell for a look-alike',
  scope: 'Out of scope or too extreme',
  logic: 'Faulty logical step',
  grammar: 'Grammar rule missed',
  vocab: 'Word meaning unknown'
};

function mulberry(seed){let a=seed>>>0;return function(){a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
class G{
  constructor(seed){this.r=mulberry(seed)}
  f(){return this.r()}
  int(a,b){return a+Math.floor(this.r()*(b-a+1))}
  pick(a){return a[Math.floor(this.r()*a.length)]}
  shuf(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(this.r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
  take(a,k){return this.shuf(a).slice(0,k)}
  sign(){return this.r()<.5?-1:1}
}
NM.G = G;

const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const lcm=(a,b)=>a/gcd(a,b)*b;
const fact=n=>n<2?1:n*fact(n-1);
const C=(n,k)=>k<0||k>n?0:Math.round(fact(n)/(fact(k)*fact(n-k)));
const P=(n,k)=>k<0||k>n?0:Math.round(fact(n)/fact(n-k));
const f2=x=>{if(Number.isInteger(x))return x;const v=+x.toFixed(2);return Math.abs(v-Math.round(v))<1e-9?Math.round(v):v};
const fr=(n,d)=>{if(d<0){n=-n;d=-d}const g=gcd(n,d)||1;return d/g===1?`${n/g}`:`${n/g}/${d/g}`};
const sup=n=>`<sup>${n}</sup>`;
NM.u = {gcd,lcm,fact,C,P,f2,fr,sup};

/* Build a question.
   o.ans: correct value; o.dis: [{v, why, tag}] wrong options, each with the reason someone picks it.
   o.steps: array of solution steps (HTML). o.fixed keeps option order. */
NM.Q = function(g,o){
  const ansS=String(o.ans);
  const seen=new Set([ansS]);const opts=[{t:ansS,why:o.right||'This is the correct answer.',tag:null,ok:true}];
  const ansNum=parseFloat(ansS.replace(/^Rs /,''));
  for(const d of o.dis){const s=String(d.v);if(seen.has(s)||s==='NaN'||s==='undefined'||s.includes('Infinity'))continue;
    const n=parseFloat(s.replace(/^Rs /,''));if(ansNum>0&&!isNaN(n)&&n<=0&&!/^[+−-]/.test(s))continue;seen.add(s);opts.push({t:s,why:d.why,tag:d.tag||'concept'});if(opts.length===5)break}
  const FILL=[['None of these','The worked answer is among the options, so "None of these" cannot be right.','misread'],['Cannot be determined','The data given is enough to find a single value, as the steps show.','partial']];
  if(opts.length<5&&!isNaN(ansNum)&&/^-?[\d.]+$/.test(ansS)){for(const k of [1,-1,2,-2,3,5,-3]){if(opts.length>=4)break;const t=String(f2(ansNum+k));if(!seen.has(t)&&(ansNum+k>0||ansNum<=0)){seen.add(t);opts.push({t,why:'Off by a small arithmetic slip; recheck the last step.',tag:'calc'})}}}
  for(const [t,w,tg] of FILL){if(opts.length===5)break;if(!seen.has(t)){seen.add(t);opts.push({t,why:w,tag:tg})}}
  const order=o.fixed?opts:g.shuf(opts);
  return {d:o.d,topic:o.topic,stem:o.stem,pass:o.pass||'',passTitle:o.passTitle||'',opts:order.map(x=>x.t),ans:order.findIndex(x=>x.ok),why:order.map(x=>x.why),tag:order.map(x=>x.tag),steps:o.steps,key:o.key||o.stem};
};

/* Numbers near a value for padding distractors when a template has fewer than four reasoned traps. */
NM.near=function(g,v,step,why){const out=[];for(const k of g.shuf([-3,-2,-1,1,2,3,4])){const x=f2(v+k*step);if(x>0||v<=0)out.push({v:x,why:why||'Close to the answer but off by a slip in the arithmetic; recheck each step.',tag:'calc'})}return out};

/* Registry of question makers per section. Each maker: {id, d, topic, make(g, ctx)}. */
NM.makers={LS:[],QS:[],LR:[]};
NM.add=function(sec,id,d,topic,make){NM.makers[sec].push({id,d,topic,make})};
/* Banks of fixed items, partitioned across mocks: bank item i belongs to mock (i % 15) + 1. */
NM.banks={LS:[],QS:[],LR:[]};
NM.bank=function(sec,type,d,topic,items,build){items.forEach((it,i)=>NM.banks[sec].push({type,d:typeof d==='function'?d(it,i):d,topic,it,i,build}))};

/* Generated questions: build all 15 mocks in order and re-seed any question whose wording
   already appeared in an earlier mock, so no two mocks share a question. */
const seqCache={};
NM.allSeq=function(sec){
  if(seqCache[sec])return seqCache[sec];
  const seen=new Set();const res=NM.makers[sec].map(()=>[]);
  NM.makers[sec].forEach((m,j)=>{
    for(let mock=1;mock<=NM.MOCKS;mock++){
      let q,tries=0;
      do{const g=new G(mock*7919+j*104729+sec.charCodeAt(0)*31+sec.charCodeAt(1)*7+tries*15485863);q=m.make(g,{mock});tries++}while(seen.has(q.key)&&tries<80);
      seen.add(q.key);q.d=q.d||m.d;q.topic=q.topic||m.topic;q.src=m.id;res[j].push(q);
    }
  });
  return seqCache[sec]=res;
};
/* Build the full question pool for one mock and section. */
NM.pool=function(mock,sec){
  const out=[];
  const all=NM.allSeq(sec);all.forEach(seq=>out.push(Object.assign({},seq[mock-1])));
  const seenType={};
  NM.banks[sec].forEach(b=>{
    const idx=seenType[b.type]=(seenType[b.type]===undefined?0:seenType[b.type]+1);
    if(idx%NM.MOCKS!==mock-1)return;
    const g=new G(mock*3571+idx*613+b.type.length*97);
    const q=b.build(g,b.it,b);q.d=q.d||b.d;q.topic=q.topic||b.topic;q.src=b.type+':'+idx;out.push(q);
  });
  out.forEach((q,i)=>q.slot=i);
  return out;
};
})();
