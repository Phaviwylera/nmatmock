/* Quantitative Skills: seeded generators. Every wrong option carries the specific mistake that produces it. */
(function(){
const {Q,add,u}=NM;const {gcd,lcm,fact,C,f2,fr,sup}=u;
const S='QS';
const NAMES=['Aarav','Diya','Kabir','Meera','Rohan','Sana','Vikram','Isha','Arjun','Nisha','Kunal','Priya','Farhan','Tara','Dev','Anika','Rahul','Zoya'];
const W=(v,why,tag)=>({v,why,tag});
const pc=v=>v===0?'No change':v>0?`${f2(v)}% increase`:`${f2(-v)}% decrease`;
const pl=v=>v===0?'No profit, no loss':v>0?`${f2(v)}% profit`:`${f2(-v)}% loss`;
const near=(g,v,s)=>NM.near(g,v,s);
const pn=v=>v<0?`(${v})`:v;

/* ---------- Easy (d1) ---------- */
add(S,'pct_succ',1,'Percentages',g=>{
  const a=5*g.int(1,12),b=5*g.int(1,10),up=g.f()<.5,item=g.pick(['price of a phone','population of a town','monthly salary of an employee','fare of a train ticket']);
  const f1=up?(100+a):(100-a),f2_=up?(100-b):(100+b),v=f1*f2_/100-100;
  const s1=up?`increased by ${a}%`:`decreased by ${a}%`,s2=up?`decreased by ${b}%`:`increased by ${b}%`;
  const naive=up?a-b:b-a;
  return Q(g,{d:1,topic:'Percentages',stem:`The ${item} is first ${s1} and then ${s2}. What is the net percentage change?`,ans:pc(f2(v)),
    dis:[W(pc(naive),`Adding and subtracting the two percentages ignores that the second change acts on the new value, not the original.`,'concept'),
      W(pc(f2(-v)),`Right size, wrong direction: the sign of the net change was flipped.`,'calc'),
      W(pc(f2(naive+(naive-v)) ),`The cross term a×b/100 was added instead of subtracted.`,'concept'),
      W(`${f2(f1*f2_/100)}% of the original`,`This is the final value as a percentage of the original, not the change asked for.`,'misread')],
    steps:[`Multiplying factors: ${f1/100} × ${f2_/100} = ${f2(f1*f2_/10000)}.`,`Net change = ${f2(f1*f2_/10000)} − 1 = ${f2(v/100)}, i.e. ${pc(f2(v))}.`]});
});

add(S,'pct_ab',1,'Percentages',g=>{
  const pairs=[[20,30],[25,40],[40,10],[50,30],[60,45],[75,15],[80,60],[30,45],[45,60],[15,60],[35,70],[70,35],[90,30],[12,30],[64,48],[24,18]];
  const [a,b]=g.pick(pairs),x=f2(100*b/a);const X=g.pick(['P','M','A']),Y=g.pick(['Q','N','B']);
  return Q(g,{d:1,topic:'Percentages',stem:`If ${a}% of ${X} is equal to ${b}% of ${Y}, then ${X} is what percentage of ${Y}?`,ans:`${x}%`,
    dis:[W(`${f2(100*a/b)}%`,`Inverted ratio: this is ${Y} as a percentage of ${X}.`,'concept'),
      W(`${f2(Math.abs(x-100))}%`,`This is how much ${X} ${x>100?'exceeds':'falls short of'} ${Y} in percent, not ${X} as a percentage of ${Y}.`,'misread'),
      W(`${f2(b/a*10)}%`,`Dropped a factor of 10 when converting the ratio to a percentage.`,'calc'),
      W(`${f2(100*b/a+10)}%`,`Arithmetic slip in the final division.`,'calc')],
    steps:[`${a}/100 × ${X} = ${b}/100 × ${Y} ⇒ ${X}/${Y} = ${b}/${a}.`,`As a percentage: ${b}/${a} × 100 = ${x}%.`]});
});

add(S,'avg_remove',1,'Averages',g=>{
  let n,A,B,x;do{n=g.int(6,15);A=g.int(18,70);B=A+g.pick([-5,-4,-3,-2,2,3,4,5]);x=n*A-(n-1)*B}while(x<=0||x===A);
  const what=g.pick(['numbers','students’ marks','players’ ages']);
  return Q(g,{d:1,topic:'Averages',stem:`The average of ${n} ${what} is ${A}. When one of them is removed, the average of the remaining ${n-1} becomes ${B}. What was the value removed?`,ans:x,
    dis:[W(f2(n*(A-B)),`Multiplied the change in average by ${n}; the removed value is not just the shift in total.`,'concept'),
      W(f2((n-1)*A-(n-1)*B+A),`Used ${n-1} for the original total as well.`,'calc'),
      W(f2(n*A-n*B),`Used ${n} values for the new total, but only ${n-1} remain.`,'calc'),
      ...near(g,x,g.pick([2,3,4]))],
    steps:[`Original total = ${n} × ${A} = ${n*A}.`,`New total = ${n-1} × ${B} = ${(n-1)*B}.`,`Removed value = ${n*A} − ${(n-1)*B} = ${x}.`]});
});

add(S,'lcm_rem',1,'Number system',g=>{
  let t,l,r;do{t=g.take([4,5,6,8,9,10,12,14,15,16,18,20,21,24],3);l=t.reduce(lcm);r=g.int(1,Math.min(...t)-1)}while(l>2000);
  const four=g.f()<.4;let x=l+r,stem=`What is the least number which, when divided by ${t.join(', ')}, leaves a remainder of ${r} in each case?`,steps=[`LCM(${t.join(', ')}) = ${l}.`,`Least such number = LCM + remainder = ${l} + ${r} = ${x}.`];
  if(four){const k=Math.ceil((1000-r)/l);x=k*l+r;stem=`What is the smallest four-digit number which, when divided by ${t.join(', ')}, leaves a remainder of ${r} in each case?`;steps=[`LCM(${t.join(', ')}) = ${l}.`,`Numbers that work are ${l}k + ${r}. The smallest four-digit one: k = ${k} gives ${x}.`]}
  return Q(g,{d:1,topic:'Number system',stem,ans:x,
    dis:[W(x-r,`Forgot to add the remainder ${r}.`,'partial'),W(x+l,`A valid number, but not the least one.`,'misread'),W(x-l>0?x-l:x+2*l,four?'This value does not have four digits or does not fit.':'Fits the pattern but is not the least.','misread'),W(t[0]*t[1]*t[2]+r,`Used the product of the divisors instead of their LCM.`,'concept'),W(x-2*r,'Subtracted the remainder instead of adding it.','concept')],
    steps});
});

add(S,'train_opp',1,'Speed and distance',g=>{
  let s1,s2,v,t,Lt;do{s1=9*g.int(4,12);s2=9*g.int(4,10);v=(s1+s2)*5/18;t=g.int(6,18);Lt=v*t}while(!Number.isInteger(v)||Lt%10);
  const L1=10*Math.round(Lt*g.int(35,65)/1000),L2=Lt-L1;
  return Q(g,{d:1,topic:'Speed and distance',stem:`Two trains of lengths ${L1} m and ${L2} m run on parallel tracks in opposite directions at ${s1} km/h and ${s2} km/h. In how many seconds will they completely cross each other?`,ans:`${t} s`,
    dis:[W(`${f2(Lt/((Math.abs(s1-s2)||1)*5/18))} s`,`Used the difference of speeds, which is for trains moving in the same direction.`,'concept'),
      W(`${f2(L1/v)} s`,`Used only one train’s length; both lengths must be covered.`,'partial'),
      W(`${f2(Lt/(s1+s2))} s`,`Forgot to convert km/h to m/s (× 5/18).`,'calc'),
      W(`${t+2} s`,`Arithmetic slip in the final division.`,'calc')],
    steps:[`Relative speed (opposite directions) = ${s1} + ${s2} = ${s1+s2} km/h = ${s1+s2} × 5/18 = ${v} m/s.`,`Distance to cover = ${L1} + ${L2} = ${Lt} m.`,`Time = ${Lt} ÷ ${v} = ${t} s.`]});
});

add(S,'dice',1,'Probability',g=>{
  const k=g.int(3,11),dd=g.int(1,4);
  const EV=[[`the sum is ${k}`,(a,b)=>a+b===k],[`the sum is at least ${Math.max(k,7)}`,(a,b)=>a+b>=Math.max(k,7)],['the product is even',(a,b)=>a*b%2===0],['the product is a multiple of 3',(a,b)=>a*b%3===0],[`the two numbers differ by ${dd}`,(a,b)=>Math.abs(a-b)===dd],['the sum is a prime number',(a,b)=>[2,3,5,7,11].includes(a+b)],['the sum is a perfect square',(a,b)=>[4,9].includes(a+b)],['both numbers are the same',(a,b)=>a===b],[`the larger number is ${Math.min(k,6)}`,(a,b)=>Math.max(a,b)===Math.min(k,6)]];
  const [txt,f]=g.pick(EV);let c=0,un=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){if(f(a,b)){c++;if(a<=b)un++}}
  const x=fr(c,36);
  return Q(g,{d:1,topic:'Probability',stem:`Two fair dice are thrown together. What is the probability that ${txt}?`,ans:x,
    dis:[W(fr(un,21),'Counted unordered pairs (3,4 and 4,3 as one) out of 21; only the 36 ordered outcomes are equally likely.','concept'),W(fr(36-c,36),'That is the probability of the opposite event.','misread'),W(fr(c+1,36),'Miscounted the favourable outcomes by one.','calc'),W(fr(Math.max(c-2,1),36),'Missed some favourable outcomes; list both orders of each pair.','partial'),W(fr(c,30),'Excluded doubles from the total; all 36 outcomes count.','concept')],
    steps:[`Total equally likely outcomes = 6 × 6 = 36 (ordered pairs).`,`Outcomes where ${txt}: ${c}.`,`Probability = ${c}/36 = ${x}.`]});
});

add(S,'rhombus',1,'Geometry',g=>{
  const T=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[12,16,20],[20,21,29],[9,40,41],[12,35,37],[15,20,25]];
  const [a,b,c]=g.pick(T),p=2*a,q=2*b,kind=g.pick(['side','area','perimeter']);
  if(kind==='area'){const ar=p*q/2;return Q(g,{d:1,topic:'Geometry',stem:`The diagonals of a rhombus are ${p} cm and ${q} cm. What is its area?`,ans:`${ar} sq cm`,dis:[W(`${p*q} sq cm`,'Forgot the ½ in area = ½ × d₁ × d₂.','partial'),W(`${c*c} sq cm`,'Squared the side, as if the rhombus were a square.','concept'),W(`${ar/2} sq cm`,'Halved twice.','calc'),W(`${4*c} sq cm`,'That is the perimeter, not the area.','misread')],steps:[`Area of a rhombus = ½ × d₁ × d₂ = ½ × ${p} × ${q} = ${ar} sq cm.`]})}
  if(kind==='perimeter')return Q(g,{d:1,topic:'Geometry',stem:`The diagonals of a rhombus are ${p} cm and ${q} cm. What is its perimeter?`,ans:`${4*c} cm`,dis:[W(`${2*(p+q)} cm`,'Added the diagonals as if they were sides.','concept'),W(`${c} cm`,'That is one side, not the perimeter.','partial'),W(`${4*(a+b)} cm`,'Added the half-diagonals instead of using Pythagoras.','concept'),W(`${4*c+4} cm`,'Arithmetic slip.','calc')],steps:[`Diagonals bisect each other at right angles, giving half-diagonals ${a} and ${b}.`,`Side = √(${a}² + ${b}²) = ${c} cm.`,`Perimeter = 4 × ${c} = ${4*c} cm.`]});
  return Q(g,{d:1,topic:'Geometry',stem:`The diagonals of a rhombus are ${p} cm and ${q} cm. What is the length of each side?`,ans:`${c} cm`,dis:[W(`${f2(Math.hypot(p,q))} cm`,'Used the full diagonals in Pythagoras; the sides meet the half-diagonals.','concept'),W(`${a+b} cm`,'Added the half-diagonals instead of using Pythagoras.','concept'),W(`${4*c} cm`,'That is the perimeter.','misread'),W(`${c+1} cm`,'Arithmetic slip.','calc')],steps:[`The diagonals bisect each other at right angles: half-diagonals are ${a} and ${b}.`,`Side = √(${a}² + ${b}²) = √${a*a+b*b} = ${c} cm.`]});
});

add(S,'si_rate',1,'Interest',g=>{
  const P=500*g.int(2,40),r=g.int(3,16),t=g.int(2,8),A=P+P*r*t/100;if(!Number.isInteger(A))return NM.makers[S].find(m=>m.id==='si_rate').make(new NM.G(P+r+t+1));
  return Q(g,{d:1,topic:'Interest',stem:`A sum of Rs ${P} amounts to Rs ${A} in ${t} years at simple interest. What is the annual rate of interest?`,ans:`${r}%`,
    dis:[W(`${f2((A-P)/P*100)}%`,`That is the total interest over ${t} years as a % of the principal; divide by ${t}.`,'partial'),W(`${f2((A-P)*100/(A*t))}%`,'Used the amount instead of the principal in the formula.','concept'),W(`${r+1}%`,'Arithmetic slip.','calc'),W(`${f2((Math.pow(A/P,1/t)-1)*100)}%`,'Applied compound interest; the question says simple interest.','concept')],
    steps:[`Interest = ${A} − ${P} = ${A-P}.`,`Rate = Interest × 100 ÷ (P × T) = ${A-P} × 100 ÷ (${P} × ${t}) = ${r}%.`]});
});

add(S,'ratio_add',2,'Ratio and proportion',g=>{
  let a,b,k,x,c,d;do{a=g.int(2,9);b=g.int(a+1,13);if(gcd(a,b)>1)continue;k=g.int(3,12);x=g.int(3,15);const gg=gcd(a*k+x,b*k+x);c=(a*k+x)/gg;d=(b*k+x)/gg}while(!c||c===a||(a*k+x)%1);
  const ask=g.pick(['smaller','larger']),ans=ask==='smaller'?a*k:b*k;
  return Q(g,{d:2,topic:'Ratio and proportion',stem:`Two numbers are in the ratio ${a} : ${b}. If ${x} is added to each, the ratio becomes ${c} : ${d}. What is the ${ask} number?`,ans,
    dis:[W(ans+x,`That is the ${ask} number after adding ${x}.`,'misread'),W(ask==='smaller'?b*k:a*k,`That is the ${ask==='smaller'?'larger':'smaller'} number.`,'misread'),W(k,`Stopped at the multiplier k = ${k}; multiply by ${ask==='smaller'?a:b}.`,'partial'),...near(g,ans,a)],
    steps:[`Let the numbers be ${a}k and ${b}k.`,`(${a}k + ${x}) / (${b}k + ${x}) = ${c}/${d} ⇒ ${d}(${a}k + ${x}) = ${c}(${b}k + ${x}).`,`${d*a}k + ${d*x} = ${c*b}k + ${c*x} ⇒ k = ${k}.`,`${ask[0].toUpperCase()+ask.slice(1)} number = ${ask==='smaller'?a:b} × ${k} = ${ans}.`]});
});

add(S,'unit_digit',1,'Number system',g=>{
  let a;do{a=g.int(12,99)}while([0,1,5,6].includes(a%10));const n=g.int(41,399),ld=a%10;const cyc=[];let v=ld;do{cyc.push(v);v=v*ld%10}while(v!==ld&&cyc.length<5);
  const L=cyc.length,idx=(n-1)%L,ans=cyc[idx];const wrong=cyc[(n%L)]!==ans?cyc[n%L]:(ans+2)%10;
  const others=[0,1,2,3,4,5,6,7,8,9].filter(z=>z!==ans&&z!==wrong);
  return Q(g,{d:1,topic:'Number system',stem:`What is the unit digit of ${a}${sup(n)}?`,ans,
    dis:[W(wrong,`Used n mod ${L} = ${n%L} as the position directly${n%L===0?' (a remainder of 0 means the last term of the cycle, not the first)':', one place off in the cycle'}.`,'concept'),...g.take(others,3).map(z=>W(z,`Does not appear at that position in the cycle ${cyc.join(', ')}.`,'calc'))],
    steps:[`Only the unit digit ${ld} matters. Its powers end in: ${cyc.join(', ')} (cycle of ${L}).`,`${n} ÷ ${L} leaves remainder ${n%L}${n%L===0?`, which means the last term of the cycle`:''}.`,`Unit digit = ${ans}.`]});
});

/* ---------- Medium (d2) ---------- */
add(S,'profit_mark',2,'Profit and loss',g=>{
  const m=5*g.int(2,16),d=5*g.int(1,8),v=(100+m)*(100-d)/100-100,cp=100*g.int(2,40);
  return Q(g,{d:2,topic:'Profit and loss',stem:`A shopkeeper marks an article costing Rs ${cp} at ${m}% above cost and then allows a discount of ${d}% on the marked price. What is the profit or loss percentage?`,ans:pl(f2(v)),
    dis:[W(pl(m-d),'Subtracted the discount from the markup directly; the discount applies to the marked price.','concept'),W(pl(f2(-v)),'Right size, wrong direction.','calc'),W(pl(f2(v*100/(100+m))),'Calculated profit on the marked price instead of on cost.','concept'),W(pl(m),'Ignored the discount.','partial')],
    steps:[`Marked price = ${cp} × ${(100+m)/100} = ${f2(cp*(100+m)/100)}.`,`Selling price = ${f2(cp*(100+m)/100)} × ${(100-d)/100} = ${f2(cp*(100+m)*(100-d)/10000)}.`,`Change on cost = ${f2(cp*(100+m)*(100-d)/10000-cp)} ⇒ ${pl(f2(v))}.`]});
});

add(S,'ci_si',2,'Interest',g=>{
  const P=1000*g.int(2,50),r=g.pick([4,5,6,8,10,12,15,20]),x=f2(P*r*r/1e4);
  return Q(g,{d:2,topic:'Interest',stem:`What is the difference between the compound interest (compounded annually) and the simple interest on Rs ${P} at ${r}% per annum for 2 years?`,ans:`Rs ${x}`,
    dis:[W(`Rs ${f2(P*r/100)}`,'That is one year’s simple interest, not the difference.','misread'),W(`Rs ${f2(2*x)}`,'Doubled the second-year difference.','calc'),W(`Rs ${f2(P*(r/100)**2*(3+r/100))}`,'Used the 3-year difference formula.','concept'),W(`Rs ${f2(x/2)}`,'Halved the result.','calc')],
    steps:[`For 2 years, CI − SI = P × (r/100)².`,`= ${P} × (${r}/100)² = ${P} × ${f2((r/100)**2)} = Rs ${x}.`,`Reason: the only extra in CI is interest earned in year 2 on year 1’s interest.`]});
});

add(S,'alleg',2,'Mixtures',g=>{
  let a,b,c;do{a=g.int(2,9)*5;b=a+5*g.int(3,10);c=a+5*g.int(1,(b-a)/5-1)}while(c>=b);
  const p=b-c,q=c-a,gg=gcd(p,q),x=`${p/gg} : ${q/gg}`;const goods=g.pick([['rice costing Rs','per kg'],['tea costing Rs','per kg'],['oil costing Rs','per litre']]);
  return Q(g,{d:2,topic:'Mixtures',stem:`In what ratio must ${goods[0]} ${a} ${goods[1]} be mixed with ${goods[0].split(' ')[0]} costing Rs ${b} ${goods[1]} so that the mixture costs Rs ${c} ${goods[1]}?`,ans:x,
    dis:[W(`${q/gg} : ${p/gg}`,'Alligation differences placed against the wrong ingredient (ratio inverted).','concept'),W(`${(b-a)/5} : ${q/5}`,'Used the total spread instead of the distance from the mean.','concept'),W('1 : 1','Assumed equal quantities.','concept'),W(`${p/gg+1} : ${q/gg}`,'Arithmetic slip.','calc')],
    steps:[`Alligation: cheaper : dearer = (dearer − mean) : (mean − cheaper).`,`= (${b} − ${c}) : (${c} − ${a}) = ${p} : ${q} = ${x}.`]});
});

add(S,'train_same',2,'Speed and distance',g=>{
  let s1,s2,v,t,Lt;do{s1=9*g.int(6,14);s2=9*g.int(3,s1/9-2);v=(s1-s2)*5/18;t=g.int(10,45);Lt=v*t}while(!Number.isInteger(v)||Lt%10||Lt<200);
  const L1=10*Math.round(Lt*g.int(35,65)/1000),L2=Lt-L1;
  return Q(g,{d:2,topic:'Speed and distance',stem:`A ${L1} m long train running at ${s1} km/h overtakes a ${L2} m long train running at ${s2} km/h in the same direction. How long does it take to pass the slower train completely?`,ans:`${t} s`,
    dis:[W(`${f2(Lt/((s1+s2)*5/18))} s`,'Used the sum of speeds, which applies to opposite directions.','concept'),W(`${f2(L1/v)} s`,'Covered only one train’s length.','partial'),W(`${f2(Lt/(s1-s2))} s`,'Forgot the km/h → m/s conversion.','calc'),W(`${t+3} s`,'Arithmetic slip.','calc')],
    steps:[`Relative speed (same direction) = ${s1} − ${s2} = ${s1-s2} km/h = ${v} m/s.`,`Distance = ${L1} + ${L2} = ${Lt} m.`,`Time = ${Lt} ÷ ${v} = ${t} s.`]});
});

const WORDS=['DANGER','MOTHER','PLANET','GARDEN','FRIEND','MASTER','CAPTION','FORMULA','EDUCATION','SHOULDER','PROVIDE','JUPITER','COUNTRY','MANGOES','DIAMOND','NUMBERS','PRODUCT','CLIMATE','STORAGE','BLANKET','COMPUTER','TRIANGLE','FASHION','HOSPITAL','PAINTER','MOBILE','DOCTRINE','NOTARIES','BOUNDARY'];
const vowelsOf=w=>[...w].filter(c=>'AEIOU'.includes(c)).length;
add(S,'perm_vowels',2,'Permutations and combinations',g=>{
  const w=g.pick(WORDS.filter(x=>new Set(x).size===x.length)),v=vowelsOf(w),c=w.length-v,x=fact(c+1)*fact(v);
  return Q(g,{d:2,topic:'Permutations and combinations',stem:`In how many ways can the letters of the word <b>${w}</b> be arranged so that all the vowels always come together?`,ans:x,
    dis:[W(fact(w.length),'Ignored the condition; this counts all arrangements.','partial'),W(fact(c+1),`Forgot that the ${v} vowels can be arranged among themselves (×${v}!).`,'partial'),W(fact(c)*fact(v),'Forgot that the vowel block itself is one extra unit to arrange.','concept'),W(fact(w.length)-x,'That counts arrangements where the vowels are NOT all together.','misread')],
    steps:[`${w} has ${w.length} distinct letters: ${v} vowels and ${c} consonants.`,`Treat the vowels as one block: ${c} + 1 = ${c+1} units ⇒ ${c+1}! = ${fact(c+1)} arrangements.`,`Vowels inside the block: ${v}! = ${fact(v)}.`,`Total = ${fact(c+1)} × ${fact(v)} = ${x}.`]});
});

add(S,'comm',2,'Permutations and combinations',g=>{
  const M=g.int(4,8),Wm=g.int(3,6),k=g.int(3,5);const x=C(M+Wm,k)-C(M,k);
  return Q(g,{d:2,topic:'Permutations and combinations',stem:`A committee of ${k} is to be chosen from ${M} men and ${Wm} women. In how many ways can this be done if the committee must include at least one woman?`,ans:x,
    dis:[W(C(M+Wm,k),'Ignored the condition; this counts all committees.','partial'),W(Wm*C(M+Wm-1,k-1),'Chose "one woman" first and then anyone; that counts many committees more than once.','concept'),W(C(Wm,k),'Counted only all-woman committees.','misread'),W(C(M,k),'That is the number of all-man committees, which must be subtracted.','partial')],
    steps:[`All committees: C(${M+Wm}, ${k}) = ${C(M+Wm,k)}.`,`Committees with no woman: C(${M}, ${k}) = ${C(M,k)}.`,`At least one woman = ${C(M+Wm,k)} − ${C(M,k)} = ${x}.`]});
});

add(S,'circle_sq',2,'Mensuration',g=>{
  const s=7*g.int(1,12),inner=g.f()<.5;
  if(inner){const x=3*s*s/14;return Q(g,{d:2,topic:'Mensuration',stem:`A circle is inscribed in a square of side ${s} cm. What is the area of the region inside the square but outside the circle? (π = 22/7)`,ans:`${f2(x)} sq cm`,dis:[W(`${f2(s*s-22/7*s*s)} sq cm`.replace('-',''),'Used the side as the radius; the radius is half the side.','concept'),W(`${f2(22/7*s*s/4)} sq cm`,'That is the circle’s area, not the leftover region.','misread'),W(`${f2(s*s)} sq cm`,'That is the whole square.','partial'),W(`${f2(x*2)} sq cm`,'Arithmetic slip (doubled).','calc')],steps:[`Radius = ${s}/2 = ${f2(s/2)} cm.`,`Square area = ${s*s}; circle area = (22/7) × ${f2(s/2)}² = ${f2(22/7*s*s/4)}.`,`Region = ${s*s} − ${f2(22/7*s*s/4)} = ${f2(x)} sq cm.`]})}
  const r=s,sq=2*r*r,ci=22/7*r*r,x=ci-sq;
  return Q(g,{d:2,topic:'Mensuration',stem:`A square is inscribed in a circle of radius ${r} cm. What is the area of the region inside the circle but outside the square? (π = 22/7)`,ans:`${f2(x)} sq cm`,dis:[W(`${f2(ci-r*r)} sq cm`,'Took the square’s side equal to the radius; its diagonal equals the diameter.','concept'),W(`${f2(ci-4*r*r)} sq cm`.replace('-',''),'Took the square’s side equal to the diameter.','concept'),W(`${f2(ci)} sq cm`,'That is the circle’s full area.','partial'),W(`${f2(sq)} sq cm`,'That is the square’s area.','misread')],steps:[`The square’s diagonal = diameter = ${2*r} cm, so its area = d²/2 = ${2*r}²/2 = ${sq}.`,`Circle area = (22/7) × ${r}² = ${f2(ci)}.`,`Region = ${f2(ci)} − ${sq} = ${f2(x)} sq cm.`]});
});

add(S,'quad_sq',2,'Algebra',g=>{
  let p,q;do{p=g.int(1,12);q=g.int(1,12)}while(p===q);const Sm=p+q,Pr=p*q,x=p*p+q*q;
  return Q(g,{d:2,topic:'Algebra',stem:`If α and β are the roots of x² − ${Sm}x + ${Pr} = 0, what is the value of α² + β²?`,ans:x,
    dis:[W(Sm*Sm,'Took (α + β)² as α² + β², forgetting to subtract 2αβ.','partial'),W(Sm*Sm+2*Pr,'Added 2αβ instead of subtracting it.','concept'),W(Sm*Sm-Pr,'Subtracted αβ once instead of 2αβ.','concept'),W(x+2,'Arithmetic slip.','calc')],
    steps:[`α + β = ${Sm} and αβ = ${Pr}.`,`α² + β² = (α + β)² − 2αβ = ${Sm*Sm} − ${2*Pr} = ${x}.`]});
});

add(S,'ages',2,'Ages',g=>{
  let A,B,n,r1,r2;do{A=g.int(8,48);B=g.int(8,48);n=g.int(3,14);const g1=gcd(A,B),g2=gcd(A+n,B+n);r1=[A/g1,B/g1];r2=[(A+n)/g2,(B+n)/g2]}while(A===B||gcd(A,B)<2||r1.join()===r2.join());
  const [p,q]=g.take(NAMES,2);
  return Q(g,{d:2,topic:'Ages',stem:`The present ages of ${p} and ${q} are in the ratio ${r1[0]} : ${r1[1]}. After ${n} years, the ratio will be ${r2[0]} : ${r2[1]}. What is ${p}’s present age?`,ans:`${A} years`,
    dis:[W(`${A+n} years`,`That is ${p}’s age after ${n} years.`,'misread'),W(`${B} years`,`That is ${q}’s age.`,'misread'),W(`${A/gcd(A,B)} years`,'Stopped at the ratio term; multiply by k.','partial'),W(`${A+2} years`,'Arithmetic slip in solving for k.','calc')],
    steps:[`Let the ages be ${r1[0]}k and ${r1[1]}k.`,`(${r1[0]}k + ${n}) / (${r1[1]}k + ${n}) = ${r2[0]}/${r2[1]}.`,`Cross-multiplying: ${r2[1]*r1[0]}k + ${r2[1]*n} = ${r2[0]*r1[1]}k + ${r2[0]*n} ⇒ k = ${A/r1[0]}.`,`${p} = ${r1[0]} × ${A/r1[0]} = ${A} years.`]});
});

add(S,'partner',2,'Partnership',g=>{
  const [p,q]=g.take(NAMES,2),a=g.int(2,12)*5000,b=g.int(2,12)*5000,m1=12,m2=g.int(3,10);const wa=a*m1,wb=b*m2,gg=gcd(wa,wb),ra=wa/gg,rb=wb/gg;const tot=(ra+rb)*g.int(2,9)*100,sb=tot*rb/(ra+rb);
  return Q(g,{d:2,topic:'Partnership',stem:`${p} starts a business with Rs ${a}. After ${12-m2} months, ${q} joins with Rs ${b}. At the end of the year the profit is Rs ${tot}. What is ${q}’s share?`,ans:`Rs ${sb}`,
    dis:[W(`Rs ${f2(tot*b/(a+b))}`,'Split profit by capital only, ignoring how long each invested.','concept'),W(`Rs ${tot-sb}`,`That is ${p}’s share.`,'misread'),W(`Rs ${f2(tot*b*(12-m2)/(a*12+b*(12-m2)))}`,`Used the months before ${q} joined instead of the months invested.`,'concept'),W(`Rs ${f2(tot/2)}`,'Split equally.','concept')],
    steps:[`Profit is shared in the ratio of capital × time.`,`${p}: ${a} × 12 = ${wa}; ${q}: ${b} × ${m2} = ${wb}. Ratio ${ra} : ${rb}.`,`${q}’s share = ${tot} × ${rb}/${ra+rb} = Rs ${sb}.`]});
});

add(S,'avg_speed',2,'Speed and distance',g=>{
  const P=[[30,60],[40,60],[20,30],[36,45],[42,56],[45,90],[60,90],[12,24],[15,10],[28,21],[56,72],[48,80],[35,84],[24,72],[30,70],[66,99]];
  const [a,b]=g.pick(P),x=2*a*b/(a+b),who=g.pick(NAMES),d=g.int(2,9)*a*b/gcd(a,b);
  return Q(g,{d:2,topic:'Speed and distance',stem:`${who} drives from town X to town Y, ${d} km apart, at ${a} km/h and returns along the same route at ${b} km/h. What is the average speed for the whole journey?`,ans:`${f2(x)} km/h`,
    dis:[W(`${f2((a+b)/2)} km/h`,'Took the simple average of the speeds; equal distances need the harmonic mean, because more time is spent at the lower speed.','concept'),W(`${f2(a*b/(a+b))} km/h`,'Missed the factor 2 in 2ab/(a + b).','partial'),W(`${f2(Math.sqrt(a*b))} km/h`,'Used the geometric mean.','concept'),W(`${f2(x)+2} km/h`,'Arithmetic slip.','calc')],
    steps:[`Time = ${d}/${a} + ${d}/${b} = ${f2(d/a)} + ${f2(d/b)} = ${f2(d/a+d/b)} h.`,`Average speed = total distance ÷ total time = ${2*d} ÷ ${f2(d/a+d/b)} = ${f2(x)} km/h.`,`Shortcut for equal distances: 2ab/(a + b).`]});
});

add(S,'coord_area',2,'Coordinate geometry',g=>{
  let pts,A2;do{pts=[0,1,2].map(()=>[g.int(-6,9),g.int(-6,9)]);A2=Math.abs(pts[0][0]*(pts[1][1]-pts[2][1])+pts[1][0]*(pts[2][1]-pts[0][1])+pts[2][0]*(pts[0][1]-pts[1][1]))}while(A2<6);
  const x=A2/2,s=pts.map(p=>`(${p[0]}, ${p[1]})`);
  return Q(g,{d:2,topic:'Coordinate geometry',stem:`What is the area of the triangle with vertices ${s.join(', ')}?`,ans:`${f2(x)} sq units`,
    dis:[W(`${A2} sq units`,'Forgot to halve the determinant (area = ½|…|).','partial'),W(`${f2(x/2)} sq units`,'Halved twice.','calc'),W(`${f2(x+3)} sq units`,'Sign slip in one of the cross terms.','calc'),W(`${f2(Math.abs(A2-8)/2||x+1)} sq units`,'Arithmetic slip.','calc')],
    steps:[`Area = ½ |x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|.`,`= ½ |${pn(pts[0][0])}(${pn(pts[1][1])} − ${pn(pts[2][1])}) + ${pn(pts[1][0])}(${pn(pts[2][1])} − ${pn(pts[0][1])}) + ${pn(pts[2][0])}(${pn(pts[0][1])} − ${pn(pts[1][1])})| = ½ × ${A2} = ${f2(x)}.`]});
});

add(S,'cylinder',2,'Mensuration',g=>{
  const r=7*g.int(1,5),h=g.int(3,20),ask=g.pick(['volume','curved surface area','total surface area']);
  const V=22/7*r*r*h,CS=2*22/7*r*h,TS=2*22/7*r*(r+h);const val={volume:V,'curved surface area':CS,'total surface area':TS}[ask];const unit=ask==='volume'?'cu cm':'sq cm';
  const dis=ask==='volume'?[W(`${f2(22/7*(2*r)**2*h)} ${unit}`,'Used the diameter as the radius.','concept'),W(`${f2(CS)} ${unit}`,'That is the curved surface area.','misread'),W(`${f2(V/3)} ${unit}`,'Used the cone formula (⅓πr²h).','concept'),W(`${f2(22/7*r*h)} ${unit}`,'Used r instead of r².','calc')]
    :ask==='curved surface area'?[W(`${f2(TS)} ${unit}`,'Added the two circular ends; curved surface excludes them.','misread'),W(`${f2(22/7*r*h)} ${unit}`,'Missed the factor 2 in 2πrh.','partial'),W(`${f2(2*22/7*(2*r)*h)} ${unit}`,'Used the diameter as the radius.','concept'),W(`${f2(V)} ${unit}`,'That is the volume.','misread')]
    :[W(`${f2(CS)} ${unit}`,'Left out the two circular ends.','partial'),W(`${f2(CS+22/7*r*r)} ${unit}`,'Added only one circular end (that is an open cylinder).','partial'),W(`${f2(2*22/7*r*(r+2*h))} ${unit}`,'Algebra slip in 2πr(r + h).','calc'),W(`${f2(V)} ${unit}`,'That is the volume.','misread')];
  return Q(g,{d:2,topic:'Mensuration',stem:`A closed cylinder has radius ${r} cm and height ${h} cm. What is its ${ask}? (π = 22/7)`,ans:`${f2(val)} ${unit}`,dis,
    steps:[ask==='volume'?`Volume = πr²h = (22/7) × ${r}² × ${h} = ${f2(V)} cu cm.`:ask==='curved surface area'?`Curved surface area = 2πrh = 2 × (22/7) × ${r} × ${h} = ${f2(CS)} sq cm.`:`Total surface area = 2πr(r + h) = 2 × (22/7) × ${r} × ${r+h} = ${f2(TS)} sq cm.`]});
});

add(S,'work_eff',2,'Time and work',g=>{
  const k=g.int(2,4),t=k*g.int(2,8),A=t*(k+1)/k,B=t*(k+1);const [p,q]=g.take(NAMES,2);const ask=g.pick(['A','B']);const x=ask==='A'?A:B;
  return Q(g,{d:2,topic:'Time and work',stem:`${p} is ${k} times as efficient as ${q}. Working together they finish a job in ${t} days. How many days would ${ask==='A'?p:q} alone take?`,ans:`${f2(x)} days`,
    dis:[W(`${f2(ask==='A'?B:A)} days`,`That is ${ask==='A'?q:p}’s time.`,'misread'),W(`${f2(ask==='A'?t*k:t/k)} days`,'Scaled the combined time by the efficiency ratio instead of splitting the work.','concept'),W(`${f2(ask==='A'?t*k/(k-1||1):t*k)} days`,'Used k parts in total instead of k + 1.','calc'),W(`${f2(x+t/k)} days`,'Arithmetic slip.','calc')],
    steps:[`Let ${q} do 1 unit/day; ${p} does ${k}. Together: ${k+1} units/day.`,`Total work = ${k+1} × ${t} = ${(k+1)*t} units.`,`${ask==='A'?p:q} alone: ${(k+1)*t} ÷ ${ask==='A'?k:1} = ${f2(x)} days.`]});
});

add(S,'disc_eq',2,'Profit and loss',g=>{
  const a=5*g.int(1,6),b=5*g.int(1,6),c=5*g.int(1,4),x=100-(100-a)*(100-b)*(100-c)/1e4;
  return Q(g,{d:2,topic:'Profit and loss',stem:`Successive discounts of ${a}%, ${b}% and ${c}% are equivalent to a single discount of:`,ans:`${f2(x)}%`,
    dis:[W(`${a+b+c}%`,'Added the discounts; each one applies to an already-reduced price.','concept'),W(`${f2(100-(100-a)*(100-b)/100)}%`,'Combined only the first two discounts.','partial'),W(`${f2(100-x)}%`,'That is the price paid as a % of the original, not the discount.','misread'),W(`${f2(x+1.5)}%`,'Arithmetic slip.','calc')],
    steps:[`Price paid = ${(100-a)/100} × ${(100-b)/100} × ${(100-c)/100} = ${f2((100-a)*(100-b)*(100-c)/1e6)} of the original.`,`Single discount = 1 − ${f2((100-a)*(100-b)*(100-c)/1e6)} = ${f2(x)}%.`]});
});

add(S,'ap_two',2,'Progressions',g=>{
  const k=g.int(3,14),r=g.f()<.5?0:g.int(1,k-1);let first=10;while(first%k!==r)first++;let last=99;while(last%k!==r)last--;const n=(last-first)/k+1,s=n*(first+last)/2;
  return Q(g,{d:2,topic:'Progressions',stem:r?`What is the sum of all two-digit numbers that leave a remainder of ${r} when divided by ${k}?`:`What is the sum of all two-digit numbers that are divisible by ${k}?`,ans:s,
    dis:[W((n-1)*(first+last)/2,'Counted one term too few: n = (last − first)/d + 1.','calc'),W((n+1)*(first+last)/2,'Counted one term too many.','calc'),W(n*(first-k+last-k)/2,`Shifted every term down by ${k}: started below the two-digit range.`,'misread'),W(s+k,'Arithmetic slip.','calc')],
    steps:[`First = ${first}, last = ${last}, common difference ${k}.`,`n = (${last} − ${first})/${k} + 1 = ${n}.`,`Sum = n(first + last)/2 = ${n} × ${first+last}/2 = ${s}.`]});
});

/* ---------- Hard (d3) ---------- */
add(S,'work_pairs',3,'Time and work',g=>{
  const L=[6,8,10,12,15,20,24,30,40,60,36,45,18];let a,b,c,t;do{a=g.pick(L);b=g.pick(L);c=g.pick(L);t=[a*b/(a+b),b*c/(b+c),c*a/(c+a)]}while(!t.every(Number.isInteger)||a===b&&b===c);
  const who=g.int(0,2),x=[a,b,c][who],nm='ABC'[who];const all=f2(1/(1/a+1/b+1/c));
  return Q(g,{d:3,topic:'Time and work',stem:`A and B together can finish a job in ${t[0]} days, B and C in ${t[1]} days, and C and A in ${t[2]} days. How many days will ${nm} alone take?`,ans:`${x} days`,
    dis:[W(`${all} days`,'That is the time for all three together.','partial'),W(`${f2(2*all)} days`,'Did not halve the summed pair-rates (each person is counted twice).','concept'),...[a,b,c].filter((v,i)=>i!==who&&v!==x).map(v=>W(`${v} days`,'That is another worker’s time.','misread')),...near(g,x,2).map(o=>({...o,v:`${o.v} days`}))],
    steps:[`Sum of pair rates: 1/${t[0]} + 1/${t[1]} + 1/${t[2]} = 2(A + B + C).`,`A + B + C = 1/${all} per day.`,`${nm} = (A + B + C) − (other pair) = 1/${x} ⇒ ${x} days.`]});
});

add(S,'rem_cyc',3,'Number system',g=>{
  const m=g.pick([7,9,11,13,17]);let b;do{b=g.int(2,12)}while(gcd(b,m)!==1||b%m===1);const n=g.int(40,400);let L=0,v=1;do{v=v*b%m;L++}while(v!==1);let c=1;for(let i=0;i<n%L;i++)c=c*b%m;
  let wrong=1;for(let i=0;i<(n%L||L)+1;i++)wrong=wrong*b%m;if(wrong===c)wrong=(c+1)%m;
  const ot=g.take([...Array(m).keys()].filter(z=>z!==c&&z!==wrong),3);
  return Q(g,{d:3,topic:'Number system',stem:`What is the remainder when ${b}${sup(n)} is divided by ${m}?`,ans:c,
    dis:[W(wrong,'One step off in the cycle (used the wrong power after reducing the exponent).','calc'),...ot.map(z=>W(z,`Not the remainder: powers of ${b} mod ${m} repeat every ${L}, and ${n} ≡ ${n%L} (mod ${L}).`,'concept'))],
    steps:[`Find when ${b}^k ≡ 1 (mod ${m}): k = ${L}.`,`${n} = ${L} × ${Math.floor(n/L)} + ${n%L}.`,`${b}${sup(n)} ≡ ${b}${sup(n%L)} ≡ ${c} (mod ${m}).`]});
});

add(S,'perm_apart',3,'Permutations and combinations',g=>{
  const w=g.pick(WORDS.filter(x=>new Set(x).size===x.length&&vowelsOf(x)>=2)),v=vowelsOf(w),c=w.length-v;const tog=fact(c+1)*fact(v),gaps=C(c+1,v)*fact(v)*fact(c);const ask=g.pick(['not all','no two']);
  const x=ask==='not all'?fact(w.length)-tog:gaps;
  return Q(g,{d:3,topic:'Permutations and combinations',stem:ask==='not all'?`In how many arrangements of the letters of <b>${w}</b> are the vowels NOT all together?`:`In how many arrangements of the letters of <b>${w}</b> are no two vowels next to each other?`,ans:x,
    dis:[W(tog,'That counts arrangements where all vowels ARE together.','misread'),W(ask==='not all'?gaps:fact(w.length)-tog,ask==='not all'?'That counts arrangements with no two vowels adjacent, a stricter condition than "not all together".':'That counts "not all together", which still allows two vowels side by side.','misread'),W(fact(w.length),'Ignored the condition.','partial'),W(ask==='not all'?fact(w.length)-fact(c+1):C(c+1,v)*fact(c),ask==='not all'?'Forgot the vowels’ internal arrangements in the "together" case.':'Forgot to arrange the vowels in the chosen gaps.','partial')],
    steps:ask==='not all'?[`Total arrangements = ${w.length}! = ${fact(w.length)}.`,`Vowels together = (${c}+1)! × ${v}! = ${tog}.`,`Not all together = ${fact(w.length)} − ${tog} = ${x}.`]:[`Arrange the ${c} consonants: ${c}! = ${fact(c)}.`,`They create ${c+1} gaps; choose ${v} for the vowels and arrange them: C(${c+1},${v}) × ${v}! = ${C(c+1,v)*fact(v)}.`,`Total = ${fact(c)} × ${C(c+1,v)*fact(v)} = ${x}.`]});
});

add(S,'bag_same',3,'Probability',g=>{
  const r=g.int(3,8),b=g.int(3,8),gr=g.int(0,4),tot=r+b+gr;const f=C(r,2)+C(b,2)+C(gr,2),t=C(tot,2),x=fr(f,t);const cols=gr?`${r} red, ${b} blue and ${gr} green`:`${r} red and ${b} blue`;
  return Q(g,{d:3,topic:'Probability',stem:`A bag contains ${cols} balls. Two balls are drawn at random without replacement. What is the probability that both are of the same colour?`,ans:x,
    dis:[W(fr(r*r+b*b+gr*gr,tot*tot),'Treated the draws as with replacement.','concept'),W(fr(t-f,t),'That is the probability of different colours.','misread'),W(fr(C(r,2),t),'Counted only the red pairs.','partial'),W(fr(f+1,t),'Miscounted the favourable pairs.','calc')],
    steps:[`Total ways = C(${tot}, 2) = ${t}.`,`Same colour = ${[r,b,gr].filter(z=>z>1).map(z=>`C(${z},2)`).join(' + ')} = ${f}.`,`Probability = ${f}/${t} = ${x}.`]});
});

add(S,'altitude',3,'Geometry',g=>{
  const T=[[6,8,10],[9,12,15],[12,16,20],[8,15,17],[5,12,13],[7,24,25],[20,21,29],[15,20,25],[10,24,26],[12,35,37],[16,30,34],[18,24,30]];const [a,b,c]=g.pick(T),x=f2(a*b/c);
  const ask=g.pick(['altitude','segments']);
  if(ask==='segments'){const s=f2(a*a/c);return Q(g,{d:3,topic:'Geometry',stem:`In a right triangle with legs ${a} cm and ${b} cm, the altitude from the right angle divides the hypotenuse into two parts. What is the length of the part adjacent to the ${a} cm leg?`,ans:`${s} cm`,dis:[W(`${f2(b*b/c)} cm`,'That is the part next to the other leg.','misread'),W(`${f2(c/2)} cm`,'Assumed the altitude bisects the hypotenuse (true only for isosceles right triangles).','concept'),W(`${x} cm`,'That is the altitude itself.','misread'),W(`${f2(s+1)} cm`,'Arithmetic slip.','calc')],steps:[`Hypotenuse = √(${a}² + ${b}²) = ${c}.`,`Each leg² = adjacent segment × hypotenuse ⇒ segment = ${a}²/${c} = ${s} cm.`]})}
  return Q(g,{d:3,topic:'Geometry',stem:`A right triangle has legs of ${a} cm and ${b} cm. What is the length of the altitude drawn to the hypotenuse?`,ans:`${x} cm`,
    dis:[W(`${a*b/2} cm`,'That is the area, not the altitude.','misread'),W(`${f2(c/2)} cm`,'That is the median to the hypotenuse, not the altitude.','concept'),W(`${f2(a*b/(a+b))} cm`,'Divided by the sum of the legs instead of the hypotenuse.','concept'),W(`${f2(x+1)} cm`,'Arithmetic slip.','calc')],
    steps:[`Hypotenuse = √(${a}² + ${b}²) = ${c} cm.`,`Area two ways: ½ × ${a} × ${b} = ½ × ${c} × h.`,`h = ${a*b}/${c} = ${x} cm.`]});
});

add(S,'recip_roots',3,'Algebra',g=>{
  let p,q;do{p=g.int(2,11);q=g.int(2,11)}while(p===q);const Sm=p+q,Pr=p*q,ask=g.pick(['recip','diff']);
  if(ask==='diff'){const x=Math.abs(p-q);return Q(g,{d:3,topic:'Algebra',stem:`If α and β are the roots of x² − ${Sm}x + ${Pr} = 0, what is |α − β|?`,ans:x,dis:[W(Sm*Sm-4*Pr,'Stopped at (α − β)²; take the square root.','partial'),W(f2(Math.sqrt(Sm*Sm+4*Pr)),'Used + 4αβ instead of − 4αβ.','concept'),W(f2(Math.sqrt(Math.abs(Sm*Sm-2*Pr))),'Used 2αβ instead of 4αβ.','concept'),W(x+1,'Arithmetic slip.','calc')],steps:[`(α − β)² = (α + β)² − 4αβ = ${Sm*Sm} − ${4*Pr} = ${(p-q)**2}.`,`|α − β| = √${(p-q)**2} = ${x}.`]})}
  const x=fr(Sm,Pr);
  return Q(g,{d:3,topic:'Algebra',stem:`If α and β are the roots of x² − ${Sm}x + ${Pr} = 0, what is 1/α + 1/β?`,ans:x,dis:[W(fr(Pr,Sm),'Inverted: (α + β)/αβ, not αβ/(α + β).','concept'),W(fr(1,Sm),'Took 1/α + 1/β as 1/(α + β).','concept'),W(fr(Sm*Sm-2*Pr,Pr*Pr),'That is 1/α² + 1/β².','misread'),W(fr(Sm+1,Pr),'Arithmetic slip.','calc')],
    steps:[`1/α + 1/β = (α + β)/(αβ).`,`= ${Sm}/${Pr} = ${x}.`]});
});

add(S,'ci_rate',3,'Interest',g=>{
  let P,r;do{r=g.pick([5,10,20,25,50]);P=g.pick([400,800,1000,1600,2000,2500,3200,4000,6400,8000,10000,16000])}while(P*(100+r)**2%1e4||P*(100+r)**3%1e6);
  const A1=P*(100+r)**2/1e4,A2=P*(100+r)**3/1e6;
  return Q(g,{d:3,topic:'Interest',stem:`A sum of money grows to Rs ${A1} in 2 years and to Rs ${A2} in 3 years at compound interest (annually). What is the rate of interest per annum?`,ans:`${r}%`,
    dis:[W(`${f2((A2-A1)/A1*50)}%`,'Halved the rate, as if the gap covered two years.','concept'),W(`${f2((A2-A1)*100/P)}%`,'Divided by the original principal; year 3’s interest is earned on the year-2 amount.','concept'),W(`${r+5}%`,'Arithmetic slip.','calc'),W(`${f2((A2/A1)*100)}%`,'That is the growth factor as a %, not the rate.','partial')],
    steps:[`Year 3’s interest = ${A2} − ${A1} = ${A2-A1}, earned on Rs ${A1}.`,`Rate = ${A2-A1}/${A1} × 100 = ${r}%.`]});
});

add(S,'boat',3,'Speed and distance',g=>{
  let b,s;do{b=g.int(6,24);s=g.int(1,8)}while(b<=s+1);const D=lcm(b+s,b-s)*g.int(1,2),t1=D/(b+s),t2=D/(b-s);const ask=g.pick(['stream','boat']);const x=ask==='stream'?s:b;
  return Q(g,{d:3,topic:'Speed and distance',stem:`A boat covers ${D} km downstream in ${t1} hours and returns the same distance upstream in ${t2} hours. What is the speed of the ${ask==='stream'?'stream':'boat in still water'}?`,ans:`${x} km/h`,
    dis:[W(`${ask==='stream'?b:s} km/h`,`That is the speed of the ${ask==='stream'?'boat in still water':'stream'}.`,'misread'),W(`${b+s} km/h`,'That is the downstream speed.','partial'),W(`${ask==='stream'?2*s:b-s} km/h`,ask==='stream'?'Forgot to halve the difference of speeds.':'That is the upstream speed.','partial'),W(`${x+1} km/h`,'Arithmetic slip.','calc')],
    steps:[`Downstream speed = ${D}/${t1} = ${b+s} km/h; upstream = ${D}/${t2} = ${b-s} km/h.`,ask==='stream'?`Stream = (down − up)/2 = (${b+s} − ${b-s})/2 = ${s} km/h.`:`Boat = (down + up)/2 = (${b+s} + ${b-s})/2 = ${b} km/h.`]});
});

add(S,'prob_div',3,'Probability',g=>{
  const N=g.int(50,200),[p,q]=g.take([2,3,4,5,6,7,8,9],2),l=lcm(p,q),c=Math.floor(N/p)+Math.floor(N/q)-Math.floor(N/l),x=fr(c,N);
  return Q(g,{d:3,topic:'Probability',stem:`A number is picked at random from 1 to ${N}. What is the probability that it is divisible by ${p} or ${q}?`,ans:x,
    dis:[W(fr(Math.floor(N/p)+Math.floor(N/q),N),`Did not subtract the numbers divisible by both (multiples of ${l}); they were counted twice.`,'concept'),W(fr(c-Math.floor(N/l),N),`Subtracted the common multiples twice; that counts "exactly one".`,'misread'),W(fr(Math.floor(N/(p*q)),N),'Counted multiples of the product only.','concept'),W(fr(c+1,N),'Miscounted by one.','calc')],
    steps:[`Multiples of ${p}: ⌊${N}/${p}⌋ = ${Math.floor(N/p)}. Multiples of ${q}: ${Math.floor(N/q)}.`,`Both (multiples of LCM ${l}): ${Math.floor(N/l)}.`,`Either = ${Math.floor(N/p)} + ${Math.floor(N/q)} − ${Math.floor(N/l)} = ${c}; probability = ${x}.`]});
});

add(S,'heron',3,'Geometry',g=>{
  const T=[[13,14,15,84],[5,5,6,12],[10,13,13,60],[9,10,17,36],[7,15,20,42],[17,25,28,210],[5,5,8,12],[6,25,29,60],[11,13,20,66],[13,20,21,126]];const [a0,b0,c0,A0]=g.pick(T),k=g.int(1,3),[a,b,c]=[a0*k,b0*k,c0*k],A=A0*k*k,s=(a+b+c)/2;
  const ask=g.pick(['area','alt']);
  if(ask==='alt'){const h=f2(2*A/a);return Q(g,{d:3,topic:'Geometry',stem:`A triangle has sides ${a} cm, ${b} cm and ${c} cm. What is the length of the altitude drawn to the side of ${a} cm?`,ans:`${h} cm`,dis:[W(`${A} cm`,'That is the area.','misread'),W(`${f2(A/a)} cm`,'Forgot the factor 2 in h = 2 × area ÷ base.','partial'),W(`${f2(2*A/c)} cm`,`Used the ${c} cm side as the base.`,'misread'),W(`${f2(h+1)} cm`,'Arithmetic slip.','calc')],steps:[`s = (${a} + ${b} + ${c})/2 = ${s}.`,`Area = √(${s} × ${s-a} × ${s-b} × ${s-c}) = ${A}.`,`Altitude = 2 × ${A} ÷ ${a} = ${h} cm.`]})}
  return Q(g,{d:3,topic:'Geometry',stem:`What is the area of a triangle whose sides are ${a} cm, ${b} cm and ${c} cm?`,ans:`${A} sq cm`,dis:[W(`${a*b/2} sq cm`,'Used ½ × a × b, which needs a right angle between those sides.','concept'),W(`${2*A} sq cm`,'Took s as the full perimeter.','concept'),W(`${A/2} sq cm`,'Halved the result.','calc'),W(`${A+6*k} sq cm`,'Arithmetic slip under the square root.','calc')],
    steps:[`s = (${a} + ${b} + ${c})/2 = ${s}.`,`Area = √(s(s−a)(s−b)(s−c)) = √(${s} × ${s-a} × ${s-b} × ${s-c}) = ${A} sq cm.`]});
});

add(S,'trailing',3,'Number system',g=>{
  const N=g.int(120,999);let z=0,p=5;while(p<=N){z+=Math.floor(N/p);p*=5}
  return Q(g,{d:3,topic:'Number system',stem:`How many zeros are at the end of ${N}! ?`,ans:z,
    dis:[W(Math.floor(N/5),'Counted only multiples of 5; multiples of 25, 125 … contribute extra 5s.','partial'),W(Math.floor(N/10),'Counted multiples of 10; zeros come from pairs of 2 and 5.','concept'),W(z+Math.floor(N/25),'Double-counted the multiples of 25.','calc'),W(z-1,'Miscounted by one.','calc')],
    steps:[`Each trailing zero needs a factor 10 = 2 × 5; 5s are scarcer, so count them.`,`${[5,25,125,625].filter(v=>v<=N).map(v=>`⌊${N}/${v}⌋ = ${Math.floor(N/v)}`).join(', ')}.`,`Total = ${z}.`]});
});

add(S,'cube_id',3,'Algebra',g=>{
  const k=g.int(3,15),neg=g.f()<.4;const x=neg?k**3+3*k:k**3-3*k;
  return Q(g,{d:3,topic:'Algebra',stem:`If x ${neg?'−':'+'} 1/x = ${k}, what is the value of x³ ${neg?'−':'+'} 1/x³?`,ans:x,
    dis:[W(k**3,'Cubed the given value directly, missing the middle terms.','partial'),W(neg?k**3-3*k:k**3+3*k,`Used the wrong sign for 3(x ${neg?'−':'+'} 1/x).`,'concept'),W(k**3-k,'Used 1 instead of 3 as the coefficient.','concept'),W(x+k,'Arithmetic slip.','calc')],
    steps:[`(x ${neg?'−':'+'} 1/x)³ = x³ ${neg?'−':'+'} 1/x³ ${neg?'−':'+'} 3(x ${neg?'−':'+'} 1/x).`,`So x³ ${neg?'−':'+'} 1/x³ = ${k}³ ${neg?'+':'−'} 3 × ${k} = ${x}.`]});
});

add(S,'race',3,'Speed and distance',g=>{
  let L,x,y,z;do{L=g.pick([100,200,400,500,1000]);x=g.int(1,L/10);y=g.int(1,L/10);z=L-(L-x)*(L-y)/L}while(!Number.isInteger(z));
  return Q(g,{d:3,topic:'Speed and distance',stem:`In a ${L} m race, A beats B by ${x} m, and B beats C by ${y} m. By how many metres will A beat C in a ${L} m race?`,ans:`${z} m`,
    dis:[W(`${x+y} m`,'Added the margins; B’s margin over C is measured in B’s full race, not when A finishes.','concept'),W(`${f2(L-(L-x)*(L-y)/L+y)} m`,'Arithmetic slip.','calc'),W(`${Math.abs(x-y)} m`,'Subtracted the margins.','concept'),W(`${z-1} m`,'Rounding slip.','calc')],
    steps:[`When A runs ${L}, B runs ${L-x}. When B runs ${L}, C runs ${L-y}.`,`So when B runs ${L-x}, C runs ${L-x} × ${L-y}/${L} = ${f2((L-x)*(L-y)/L)}.`,`A beats C by ${L} − ${f2((L-x)*(L-y)/L)} = ${z} m.`]});
});

add(S,'tickets',3,'Linear equations',g=>{
  const a=10*g.int(8,30),c=10*g.int(3,a/10-2),A=g.int(20,180),K=g.int(20,180),T=A+K,Rv=A*a+K*c;const ask=g.pick(['adult','child']);
  return Q(g,{d:3,topic:'Linear equations',stem:`A cinema sold ${T} tickets for Rs ${Rv}. Adult tickets cost Rs ${a} and child tickets cost Rs ${c}. How many ${ask} tickets were sold?`,ans:ask==='adult'?A:K,
    dis:[W(ask==='adult'?K:A,`That is the number of ${ask==='adult'?'child':'adult'} tickets.`,'misread'),W(f2(Rv/(a+c)),'Divided revenue by the sum of prices, which assumes equal numbers.','concept'),W(Math.round(Rv/a),'Assumed all tickets were adult tickets.','concept'),...near(g,ask==='adult'?A:K,g.int(2,5))],
    steps:[`Let adults = x, children = ${T} − x.`,`${a}x + ${c}(${T} − x) = ${Rv} ⇒ ${a-c}x = ${Rv-c*T} ⇒ x = ${A}.`,`Adults = ${A}, children = ${K}.`]});
});

add(S,'cone_sphere',3,'Mensuration',g=>{
  let R,r,h,n;do{R=g.int(3,15);r=g.int(1,R);h=g.int(2,18);n=4*R**3/(r*r*h)}while(!Number.isInteger(n)||n<2||n>200);
  return Q(g,{d:3,topic:'Mensuration',stem:`A solid metal sphere of radius ${R} cm is melted and recast into solid cones of base radius ${r} cm and height ${h} cm. How many cones are made?`,ans:n,
    dis:[W(f2(n/3),'Forgot the ⅓ in the cone’s volume.','partial'),W(f2(3*R**2/(r*r*h)*4/3),'Used R² instead of R³ for the sphere.','concept'),W(f2(4*R**3/(3*r*r*h)),'Forgot that ⅓ in the cone and 4/3 in the sphere combine to a factor of 4.','calc'),W(n+2,'Arithmetic slip.','calc')],
    steps:[`Sphere volume = (4/3)π × ${R}³. Cone volume = (1/3)π × ${r}² × ${h}.`,`Number = (4 × ${R}³)/(${r}² × ${h}) = ${4*R**3}/${r*r*h} = ${n}.`]});
});

add(S,'abs_ineq',3,'Inequalities',g=>{
  const a=g.int(-15,25),b=g.int(5,31),strict=g.f()<.5;let cnt=0;for(let x=-200;x<=200;x++){const v=Math.abs(2*x-a);if(strict?v<b:v<=b)cnt++}
  return Q(g,{d:3,topic:'Inequalities',stem:`How many integers x satisfy |2x − ${a<0?`(${a})`:a}| ${strict?'<':'≤'} ${b}?`,ans:cnt,
    dis:[W(strict?cnt+1:cnt-1,strict?'Included an endpoint; "<" excludes it.':'Excluded an endpoint; "≤" includes it.','concept'),W(2*b+1,'Counted integers for |x − a| without dividing by 2.','concept'),W(b,'Took the range length as the count.','calc'),W(cnt+2,'Miscounted.','calc')],
    steps:[`${strict?'−'+b+' < 2x − '+a+' < '+b:'−'+b+' ≤ 2x − '+a+' ≤ '+b}.`,`⇒ ${f2((a-b)/2)} ${strict?'<':'≤'} x ${strict?'<':'≤'} ${f2((a+b)/2)}.`,`Integers in this range: ${cnt}.`]});
});

add(S,'ap_three',3,'Progressions',g=>{
  const k=g.int(6,23),r=g.f()<.5?0:g.int(1,k-1);let first=100;while(first%k!==r)first++;let last=999;while(last%k!==r)last--;const n=(last-first)/k+1,s=n*(first+last)/2;
  return Q(g,{d:3,topic:'Progressions',stem:r?`What is the sum of all three-digit numbers that leave a remainder of ${r} when divided by ${k}?`:`What is the sum of all three-digit numbers that are divisible by ${k}?`,ans:s,
    dis:[W((n-1)*(first+last)/2,'Counted one term too few.','calc'),W(n*(100+999)/2,`Used 100 and 999 as the first and last terms; they do not fit the condition.`,'concept'),W((n+1)*(first+last)/2,'Counted one term too many.','calc'),W(s-k,'Arithmetic slip.','calc')],
    steps:[`First multiple ≥ 100: ${first}. Last ≤ 999: ${last}.`,`n = (${last} − ${first})/${k} + 1 = ${n}.`,`Sum = ${n} × (${first} + ${last})/2 = ${s}.`]});
});

add(S,'wages',3,'Time and work',g=>{
  const a=g.int(6,30),b=g.int(6,30);if(a===b)return NM.makers[S].find(m=>m.id==='wages').make(new NM.G(a*97+b));const Wg=(a+b)*g.int(20,90),sa=Wg*b/(a+b);const [p,q]=g.take(NAMES,2);
  return Q(g,{d:3,topic:'Time and work',stem:`${p} can finish a job in ${a} days and ${q} in ${b} days. They work together and receive Rs ${Wg} in total. What is ${p}’s share if pay is split by work done?`,ans:`Rs ${f2(sa)}`,
    dis:[W(`Rs ${f2(Wg*a/(a+b))}`,'Split in the ratio of days taken; work done is inversely proportional to days.','concept'),W(`Rs ${f2(Wg/2)}`,'Split equally.','concept'),W(`Rs ${f2(Wg-sa)}`,`That is ${q}’s share.`,'misread'),W(`Rs ${f2(sa+50)}`,'Arithmetic slip.','calc')],
    steps:[`Daily work: ${p} = 1/${a}, ${q} = 1/${b}. Ratio = ${b} : ${a}.`,`${p}’s share = ${Wg} × ${b}/${a+b} = Rs ${f2(sa)}.`]});
});

/* ---------- Very hard (d4) ---------- */
add(S,'milk',4,'Mixtures',g=>{
  const V=g.pick([20,40,50,60,80,100,120,160,200]),fx=g.pick([[1,10],[1,5],[1,4],[1,8],[1,2]]),x=V*fx[0]/fx[1];if(!Number.isInteger(x))return NM.makers[S].find(m=>m.id==='milk').make(new NM.G(V*13+fx[1]));const n=g.pick([2,3,4]),q=1-fx[0]/fx[1],m=f2(V*q**n);
  const ask=g.pick(['milk','water']);const ans=ask==='milk'?m:f2(V-m);
  return Q(g,{d:4,topic:'Mixtures',stem:`A container holds ${V} litres of pure milk. ${x} litres are removed and replaced with water. This operation is performed ${n} times in all. How much ${ask} is in the container at the end?`,ans:`${ans} L`,
    dis:[W(`${ask==='milk'?V-n*x:n*x} L`,`Assumed ${x} L of pure milk leaves each time; later draws contain water too.`,'concept'),W(`${ask==='milk'?f2(V*q**(n-1)):f2(V-V*q**(n-1))} L`,'Applied the operation one time too few.','calc'),W(`${ask==='milk'?f2(V-m):m} L`,`That is the amount of ${ask==='milk'?'water':'milk'}.`,'misread'),W(`${ask==='milk'?f2(V*q**(n+1)):f2(V-V*q**(n+1))} L`,'Applied the operation one time too many.','calc')],
    steps:[`Each operation keeps (1 − ${x}/${V}) = ${f2(q)} of the milk.`,`Milk after ${n} operations = ${V} × ${f2(q)}${sup(n)} = ${m} L.`,ask==='water'?`Water = ${V} − ${m} = ${f2(V-m)} L.`:`Milk left = ${m} L.`]});
});

add(S,'pipes',4,'Time and work',g=>{
  let a,b,c,t;do{a=g.int(4,24);b=g.int(4,24);c=g.int(6,48);const den=b*c+a*c-a*b;t=den>0?a*b*c/den:0}while(!(t>0&&Number.isInteger(t)&&a!==b&&t!==a&&t!==b&&t<200));
  const half=g.f()<.4;const x=half?t/2:t;
  return Q(g,{d:4,topic:'Time and work',stem:`Pipes A and B can fill a tank in ${a} hours and ${b} hours respectively, and pipe C can empty the full tank in ${c} hours. If all three are opened together on an ${half?'half-full':'empty'} tank, how long will it take to fill the tank completely?`,ans:`${f2(x)} hours`,
    dis:[W(`${f2((half?.5:1)*a*b/(a+b))} hours`,'Ignored the outlet pipe C.','partial'),W(`${f2((half?.5:1)*a*b*c/(b*c+a*c+a*b))} hours`,'Treated C as a filling pipe (added its rate).','concept'),W(`${f2(half?t:t/2)} hours`,half?'Filled the whole tank; it starts half full.':'Filled only half the tank.','misread'),W(`${f2(x+2)} hours`,'Arithmetic slip.','calc')],
    steps:[`Net rate = 1/${a} + 1/${b} − 1/${c} = 1/${t} of the tank per hour.`,half?`Half the tank remains ⇒ ${t}/2 = ${f2(x)} hours.`:`Time = ${t} hours.`]});
});

add(S,'factors',4,'Number system',g=>{
  const a=g.int(1,6),b=g.int(1,4),c=g.int(1,3),N=2**a*3**b*5**c,tot=(a+1)*(b+1)*(c+1);const ask=g.pick(['even','odd','square']);
  const sq=(Math.floor(a/2)+1)*(Math.floor(b/2)+1)*(Math.floor(c/2)+1);const x=ask==='even'?a*(b+1)*(c+1):ask==='odd'?(b+1)*(c+1):sq;
  const lab={even:'even factors',odd:'odd factors',square:'factors that are perfect squares'}[ask];
  return Q(g,{d:4,topic:'Number system',stem:`How many ${lab} does ${N} have?`,ans:x,
    dis:[W(tot,'That is the total number of factors.','partial'),W(ask==='even'?(b+1)*(c+1):a*(b+1)*(c+1),ask==='even'?'That counts odd factors.':'That counts even factors.','misread'),W(f2(tot/2),'Assumed half the factors qualify.','concept'),W(ask==='square'?Math.ceil(a/2)*Math.ceil(b/2)*Math.ceil(c/2):x+1,ask==='square'?'Forgot that exponent 0 is also even, so each count needs +1.':'Miscounted by one.','calc')],
    steps:[`${N} = 2${sup(a)} × 3${sup(b)} × 5${sup(c)}.`,ask==='even'?`An even factor needs 2 to a power of 1–${a}: ${a} × ${b+1} × ${c+1} = ${x}.`:ask==='odd'?`An odd factor uses 2⁰ only: 1 × ${b+1} × ${c+1} = ${x}.`:`A square factor needs even exponents: ${Math.floor(a/2)+1} × ${Math.floor(b/2)+1} × ${Math.floor(c/2)+1} = ${x}.`]});
});

add(S,'quartic',4,'Algebra',g=>{
  const k=g.int(2,9),neg=g.f()<.5,s2=neg?k*k+2:k*k-2,x=s2*s2-2;if(!neg&&k<3)return NM.makers[S].find(m=>m.id==='quartic').make(new NM.G(k*31+7));
  return Q(g,{d:4,topic:'Algebra',stem:`If x ${neg?'−':'+'} 1/x = ${k}, what is the value of x⁴ + 1/x⁴?`,ans:x,
    dis:[W(k**4,'Raised the given value to the 4th power directly.','partial'),W(s2*s2,'Squared x² + 1/x² but forgot to subtract 2.','partial'),W(s2,'That is x² + 1/x².','misread'),W(neg?(k*k-2)**2-2:(k*k+2)**2-2,`Used the wrong sign: for x ${neg?'−':'+'} 1/x, x² + 1/x² = k² ${neg?'+':'−'} 2.`,'concept')],
    steps:[`x² + 1/x² = (x ${neg?'−':'+'} 1/x)² ${neg?'+':'−'} 2 = ${k*k} ${neg?'+':'−'} 2 = ${s2}.`,`x⁴ + 1/x⁴ = (x² + 1/x²)² − 2 = ${s2*s2} − 2 = ${x}.`]});
});

add(S,'track',4,'Speed and distance',g=>{
  let L,u,v,ta,tb;do{L=g.pick([300,360,400,450,480,500,600,720,800,900,1000,1200]);u=g.int(3,12);v=g.int(2,u-1);ta=L/u;tb=L/v}while(!Number.isInteger(L/(u-v))||!Number.isInteger(ta)||!Number.isInteger(tb));
  const same=g.f()<.6;const ask=g.pick(['first','start']);const meet=same?L/(u-v):L/(u+v),start=lcm(ta,tb);const x=ask==='first'?meet:start;
  return Q(g,{d:4,topic:'Speed and distance',stem:`Two runners start together from the same point on a circular track of ${L} m, running in ${same?'the same direction':'opposite directions'} at ${u} m/s and ${v} m/s. After how many seconds will they ${ask==='first'?'meet for the first time':'first meet again at the starting point'}?`,ans:`${f2(x)} s`,
    dis:[W(`${f2(same?L/(u+v):L/(u-v))} s`,same?'Used the sum of speeds, which applies to opposite directions.':'Used the difference of speeds, which applies to the same direction.','concept'),W(`${f2(ask==='first'?start:meet)} s`,ask==='first'?'That is when they meet at the start, not the first meeting anywhere.':'That is their first meeting anywhere on the track, not at the start.','misread'),W(`${f2(ta*tb)} s`,'Multiplied the lap times instead of taking their LCM.','concept'),W(`${f2(x+10)} s`,'Arithmetic slip.','calc')],
    steps:ask==='first'?[`Relative speed (${same?'same direction: difference':'opposite: sum'}) = ${same?u-v:u+v} m/s.`,`They meet when the gap closes one full lap: ${L} ÷ ${same?u-v:u+v} = ${f2(meet)} s.`]:[`Lap times: ${L}/${u} = ${ta} s and ${L}/${v} = ${tb} s.`,`Both at the start together after LCM(${ta}, ${tb}) = ${start} s.`]});
});

add(S,'atleast',4,'Probability',g=>{
  const kind=g.pick(['dice','dice','coins']);
  if(kind==='dice'){const ev=g.pick([['a six',1],['a number greater than 4',2],['a multiple of 3',2],['a 1 or a 2',2],['a prime number',3],['an odd number',3]]),n=g.int(2,4),f=ev[1],num=6**n-(6-f)**n,x=fr(num,6**n);
    return Q(g,{d:4,topic:'Probability',stem:`A fair die is thrown ${n} times. What is the probability of getting ${ev[0]} at least once?`,ans:x,dis:[W(fr(n*f,6),'Added the single-throw probabilities; that double-counts throws where it happens more than once.','concept'),W(fr((6-f)**n,6**n),'That is the probability of it never happening; subtract from 1.','partial'),W(fr(n*f*(6-f)**(n-1),6**n),'That is the probability of exactly once.','misread'),W(fr(f**n,6**n),'That is the probability of every throw.','misread')],
      steps:[`P(not on one throw) = ${6-f}/6.`,`P(never in ${n} throws) = (${6-f}/6)${sup(n)} = ${(6-f)**n}/${6**n}.`,`P(at least once) = 1 − ${(6-f)**n}/${6**n} = ${x}.`]})}
  const n=g.int(4,8),m=g.int(2,3);let fav=0;for(let k=m;k<=n;k++)fav+=C(n,k);const x=fr(fav,2**n);let under=0;for(let k=0;k<m;k++)under+=C(n,k);
  return Q(g,{d:4,topic:'Probability',stem:`${n} fair coins are tossed together. What is the probability of getting at least ${m} heads?`,ans:x,dis:[W(fr(2**n-1,2**n),'That is "at least one head".','misread'),W(fr(C(n,m),2**n),`That is "exactly ${m} heads".`,'misread'),W(fr(2**n-under+1,2**n),'Forgot to remove the zero-head case.','partial'),W(fr(fav+1,2**n),'Miscounted by one.','calc')],
    steps:[`Total outcomes = 2${sup(n)} = ${2**n}.`,`Fewer than ${m} heads: ${[...Array(m).keys()].map(k=>`C(${n},${k})`).join(' + ')} = ${under}.`,`At least ${m} = ${2**n} − ${under} = ${fav}; probability = ${x}.`]});
});

add(S,'exactly_one',4,'Number system',g=>{
  const [p,q]=g.take([3,4,5,6,7,8,9,11,12],2),l=lcm(p,q);const cnt=k=>Math.floor(999/k)-Math.floor(99/k);const A=cnt(p),B=cnt(q),AB=cnt(l),x=A+B-2*AB;
  return Q(g,{d:4,topic:'Number system',stem:`How many three-digit numbers are divisible by exactly one of ${p} and ${q}?`,ans:x,
    dis:[W(A+B-AB,'That counts "divisible by at least one".','misread'),W(A+B,'Counted the common multiples twice and did not remove them.','concept'),W(AB,`That counts numbers divisible by both (multiples of ${l}).`,'misread'),W(x+1,'Miscounted one endpoint.','calc')],
    steps:[`Three-digit multiples of ${p}: ${A}; of ${q}: ${B}; of both (LCM ${l}): ${AB}.`,`Exactly one = ${A} + ${B} − 2 × ${AB} = ${x}.`]});
});

add(S,'vessels',4,'Mixtures',g=>{
  let a,b,c,d;do{a=g.int(1,7);b=g.int(1,7);c=g.int(1,7);d=g.int(1,7)}while(gcd(a,b)>1||gcd(c,d)>1||a*d===b*c);
  const m=a*(c+d)+c*(a+b),w=b*(c+d)+d*(a+b),gg=gcd(m,w),x=`${m/gg} : ${w/gg}`;const ad=(a+c)/gcd(a+c,b+d),bd=(b+d)/gcd(a+c,b+d);
  return Q(g,{d:4,topic:'Mixtures',stem:`Two vessels of equal volume hold milk and water in the ratios ${a} : ${b} and ${c} : ${d}. Their contents are poured into a third vessel. What is the ratio of milk to water in it?`,ans:x,
    dis:[W(`${ad} : ${bd}`,'Added the ratio terms directly; the parts are of different sizes.','concept'),W(`${w/gg} : ${m/gg}`,'Inverted (water : milk).','misread'),W(`${a*c} : ${b*d}`,'Multiplied the ratios.','concept'),W(`${m/gg+1} : ${w/gg}`,'Arithmetic slip.','calc')],
    steps:[`Milk fractions: ${a}/${a+b} and ${c}/${c+d}. Water: ${b}/${a+b} and ${d}/${c+d}.`,`Milk = ${a}/${a+b} + ${c}/${c+d} = ${fr(m,(a+b)*(c+d))}; water = ${fr(w,(a+b)*(c+d))}.`,`Ratio = ${m} : ${w} = ${x}.`]});
});

add(S,'bounce',4,'Progressions',g=>{
  const r=g.pick([[1,2],[2,3],[3,4],[3,5],[4,5],[1,3]]),h=r[1]**2*g.int(1,8)*(r[1]-r[0]);const q=r[0]/r[1],x=h*(1+q)/(1-q);
  return Q(g,{d:4,topic:'Progressions',stem:`A ball is dropped from a height of ${h} m. Each time it hits the ground, it rebounds to ${r[0]}/${r[1]} of the height it fell. What total distance does it travel before coming to rest?`,ans:`${f2(x)} m`,
    dis:[W(`${f2(h/(1-q))} m`,'Counted each bounce once; every rebound goes up and comes back down.','partial'),W(`${f2(2*h/(1-q))} m`,'Counted the first drop twice.','concept'),W(`${f2(h*q/(1-q))} m`,'Counted only the upward journeys.','partial'),W(`${f2(x+h/2)} m`,'Arithmetic slip.','calc')],
    steps:[`Distance = h + 2(hr + hr² + …) = h + 2hr/(1 − r).`,`= ${h} + 2 × ${h} × ${r[0]}/${r[1]} ÷ ${fr(r[1]-r[0],r[1])} = ${f2(x)} m.`,`Shortcut: h(1 + r)/(1 − r).`]});
});

/* ---------- Data interpretation: one table per mock shared by several questions ---------- */
function diTable(mock){const g=new NM.G(mock*1237+11);const years=[2020,2021,2022,2023,2024,2025];const prods=g.take(['Laptops','Phones','Tablets','Printers','Monitors','Routers','Cameras','Speakers'],3);
  const data=prods.map(()=>years.map(()=>10*g.int(18,95)));return{years,prods,data,html:`<table><tr><th>Units sold</th>${years.map(y=>`<th>${y}</th>`).join('')}</tr>${prods.map((p,i)=>`<tr><td>${p}</td>${data[i].map(v=>`<td>${v}</td>`).join('')}</tr>`).join('')}</table>`}}
add(S,'di_growth',2,'Data interpretation',(g,ctx)=>{
  const T=diTable(ctx.mock);let pi,i,j;do{pi=g.int(0,2);i=g.int(0,4);j=g.int(i+1,5)}while(T.data[pi][i]===T.data[pi][j]);const a=T.data[pi][i],b=T.data[pi][j],gr=(b-a)/a*100;
  return Q(g,{d:2,topic:'Data interpretation',stem:`Study the table:${T.html}By what percentage did sales of ${T.prods[pi]} change from ${T.years[i]} to ${T.years[j]}?`,ans:`${gr>=0?'+':''}${gr.toFixed(1)}%`,
    dis:[W(`${gr>=0?'+':''}${((b-a)/b*100).toFixed(1)}%`,`Divided by the ${T.years[j]} value; percentage change uses the starting year as base.`,'concept'),W(`${gr>=0?'−':'+'}${Math.abs(gr).toFixed(1)}%`,'Right size, wrong direction.','calc'),W(`${(b/a*100).toFixed(1)}%`,'That is the later value as a % of the earlier one.','misread'),W(`${gr>=0?'+':''}${(gr+3.5).toFixed(1)}%`,'Arithmetic slip.','calc')],
    steps:[`${T.prods[pi]}: ${T.years[i]} = ${a}, ${T.years[j]} = ${b}.`,`Change = (${b} − ${a}) / ${a} × 100 = ${gr.toFixed(1)}%.`]});
});
add(S,'di_share',3,'Data interpretation',(g,ctx)=>{
  const T=diTable(ctx.mock);const yi=g.int(0,5),pi=g.int(0,2),tot=T.data.reduce((s,r)=>s+r[yi],0),sh=T.data[pi][yi]/tot*100;
  return Q(g,{d:3,topic:'Data interpretation',stem:`Study the table:${T.html}In ${T.years[yi]}, what share of the total units sold of the three products came from ${T.prods[pi]}? (to one decimal place)`,ans:`${sh.toFixed(1)}%`,
    dis:[W(`${(T.data[pi][yi]/T.data[pi].reduce((a,b)=>a+b)*100).toFixed(1)}%`,`Divided by ${T.prods[pi]}’s six-year total instead of the ${T.years[yi]} total.`,'misread'),W(`${(100/3).toFixed(1)}%`,'Assumed equal shares.','concept'),W(`${(T.data[pi][yi]/(tot-T.data[pi][yi])*100).toFixed(1)}%`,'Divided by the other two products only.','concept'),W(`${(sh+2.4).toFixed(1)}%`,'Arithmetic slip.','calc')],
    steps:[`${T.years[yi]} total = ${T.data.map(r=>r[yi]).join(' + ')} = ${tot}.`,`Share = ${T.data[pi][yi]} / ${tot} × 100 = ${sh.toFixed(1)}%.`]});
});
add(S,'di_maxgrowth',3,'Data interpretation',(g,ctx)=>{
  const T=diTable(ctx.mock);const growth=p=>[1,2,3,4,5].map(i=>(T.data[p][i]-T.data[p][i-1])/T.data[p][i-1]);
  let pi=g.int(0,2);for(let k=0;k<3;k++){const gs=growth((pi+k)%3),m=Math.max(...gs);if(gs.filter(x=>Math.abs(x-m)<1e-9).length===1){pi=(pi+k)%3;break}}
  const gs=growth(pi),b=gs.indexOf(Math.max(...gs));const absG=[1,2,3,4,5].map(i=>T.data[pi][i]-T.data[pi][i-1]),ab=absG.indexOf(Math.max(...absG));
  return Q(g,{d:3,topic:'Data interpretation',stem:`Study the table:${T.html}For ${T.prods[pi]}, in which year was the percentage growth over the previous year the highest?`,ans:String(T.years[b+1]),
    dis:[1,2,3,4,5].filter(i=>i!==b+1).map(i=>W(String(T.years[i]),i===ab+1?`Largest absolute increase (${absG[i-1]} units), but the percentage depends on the base: ${(gs[i-1]*100).toFixed(1)}%.`:`Growth in ${T.years[i]} was ${(gs[i-1]*100).toFixed(1)}%, below ${(gs[b]*100).toFixed(1)}%.`,i===ab+1?'trap':'calc')),
    fixed:true,steps:[`Year-on-year growth for ${T.prods[pi]}: ${gs.map((x,i)=>`${T.years[i+1]}: ${(x*100).toFixed(1)}%`).join(', ')}.`,`Highest: ${T.years[b+1]}.`]});
});
function diFin(mock){const g=new NM.G(mock*4441+7);const y=[2021,2022,2023,2024,2025];let rv,cs,m,b;do{rv=y.map(()=>10*g.int(30,99));cs=rv.map(r=>r-10*g.int(2,Math.floor(r/22)));m=rv.map((r,i)=>(r-cs[i])/r);b=m.indexOf(Math.max(...m))}while(m.filter(z=>Math.abs(z-m[b])<1e-9).length>1);
  return{y,rv,cs,m,b,html:`<table><tr><th>Rs lakh</th>${y.map(x=>`<th>${x}</th>`).join('')}</tr><tr><td>Revenue</td>${rv.map(x=>`<td>${x}</td>`).join('')}</tr><tr><td>Cost</td>${cs.map(x=>`<td>${x}</td>`).join('')}</tr></table>`}}
add(S,'di_margin',4,'Data interpretation',(g,ctx)=>{
  const T=diFin(ctx.mock);const pr=T.rv.map((r,i)=>r-T.cs[i]),pb=pr.indexOf(Math.max(...pr));
  return Q(g,{d:4,topic:'Data interpretation',stem:`Study the table:${T.html}In which year was the profit margin (profit as a percentage of revenue) the highest?`,ans:String(T.y[T.b]),
    dis:T.y.filter((v,i)=>i!==T.b).map((v,i2)=>{const i=T.y.indexOf(v);return W(String(v),i===pb?`Highest absolute profit (${pr[i]}), but its margin is only ${(T.m[i]*100).toFixed(1)}%.`:`Margin ${(T.m[i]*100).toFixed(1)}% is below ${(T.m[T.b]*100).toFixed(1)}%.`,i===pb?'trap':'calc')}),fixed:true,
    steps:[`Margin = (Revenue − Cost)/Revenue.`,T.y.map((v,i)=>`${v}: ${pr[i]}/${T.rv[i]} = ${(T.m[i]*100).toFixed(1)}%`).join('; ')+'.',`Highest: ${T.y[T.b]}.`]});
});
add(S,'di_avg_cost',4,'Data interpretation',(g,ctx)=>{
  const T=diFin(ctx.mock);const i=g.int(0,3),j=g.int(i+1,4);const pr=T.rv.map((r,k)=>r-T.cs[k]);const s=pr.slice(i,j+1).reduce((a,b)=>a+b),n=j-i+1,x=s/n;
  return Q(g,{d:4,topic:'Data interpretation',stem:`Study the table:${T.html}What was the average annual profit from ${T.y[i]} to ${T.y[j]} (both years included)?`,ans:`Rs ${f2(x)} lakh`,
    dis:[W(`Rs ${f2(s/(n-1))} lakh`,'Divided by the number of gaps between years instead of the number of years.','calc'),W(`Rs ${f2((pr[i]+pr[j])/2)} lakh`,'Averaged only the first and last years.','partial'),W(`Rs ${f2(T.rv.slice(i,j+1).reduce((a,b)=>a+b)/n)} lakh`,'Averaged revenue, not profit.','misread'),W(`Rs ${f2(x+4)} lakh`,'Arithmetic slip.','calc')],
    steps:[`Profits: ${T.y.slice(i,j+1).map((v,k)=>`${v}: ${pr[i+k]}`).join(', ')}.`,`Sum = ${s} over ${n} years ⇒ average = ${f2(x)} lakh.`]});
});

/* ---------- Data sufficiency (hand-written; 3 per mock) ---------- */
const DSO=['Statement I alone is sufficient, but II alone is not','Statement II alone is sufficient, but I alone is not','Both together are sufficient, but neither alone is','Each statement alone is sufficient','Statements I and II together are not sufficient'];
const DS=[
 [3,'x is an integer. Is x even?','x² is even.','3x is even.',1,1,1,'x² even forces x even.','3x even forces x even (3 is odd).',''],
 [3,'What is the area of a rectangle?','Its perimeter is 28 cm.','Its diagonal is 10 cm.',0,0,1,'Many rectangles share perimeter 28.','Many rectangles share diagonal 10.','l + w = 14 and l² + w² = 100 ⇒ lw = (196 − 100)/2 = 48.'],
 [3,'What is Ravi’s age?','Ravi is 4 years older than Sita.','Sita’s age is half of Ravi’s.',0,0,1,'One equation, two unknowns.','A ratio alone gives no value.','R = S + 4 and S = R/2 ⇒ R = 8.'],
 [3,'Is the integer n divisible by 6?','n is divisible by 3.','n is divisible by 12.',0,1,1,'3 or 9 are divisible by 3; only one is divisible by 6.','Every multiple of 12 is a multiple of 6.',''],
 [3,'What is the value of x?','x² = 9.','x > 0.',0,0,1,'x could be 3 or −3.','Infinitely many positive values.','Together x = 3.'],
 [4,'Is x > y?','x² > y².','x + y > 0.',0,0,1,'x = −3, y = 1 gives x² > y² but x < y.','x + y > 0 says nothing about which is larger.','x² − y² = (x − y)(x + y) > 0 and x + y > 0 ⇒ x − y > 0.'],
 [4,'What is the remainder when the integer n is divided by 6?','n leaves remainder 2 when divided by 3.','n is even.',0,0,1,'n could be 2 or 5 (mod 6).','n could be 0, 2 or 4 (mod 6).','n ≡ 2 (mod 3) and even ⇒ n ≡ 2 (mod 6).'],
 [3,'Is triangle ABC right-angled?','Its sides are in the ratio 5 : 12 : 13.','Its area is 30 sq cm.',1,0,1,'5² + 12² = 13² ⇒ right-angled.','Area alone says nothing about angles.',''],
 [3,'What is the price of one pen?','3 pens and 2 pencils cost Rs 41.','2 pens and 3 pencils cost Rs 34.',0,0,1,'Two unknowns, one equation.','Two unknowns, one equation.','Solving: pen = Rs 11, pencil = Rs 4.'],
 [4,'How many students are in the class?','If students sit 3 to a bench, 2 benches are left empty.','If students sit 2 to a bench, 4 students have no seat.',0,0,1,'Number of benches unknown.','Number of benches unknown.','3(b − 2) = 2b + 4 ⇒ b = 10 benches, so 24 students.'],
 [3,'What is the value of a + b?','a² − b² = 24.','a − b = 4.',0,0,1,'One equation in two unknowns.','Only the difference is known.','(a + b)(a − b) = 24 ⇒ a + b = 6.'],
 [4,'Is |x − 3| < 2?','1 < x < 5.','x is a prime number less than 5.',1,1,1,'1 < x < 5 is exactly |x − 3| < 2.','x is 2 or 3, and both give |x − 3| < 2: a definite yes.',''],
 [3,'Did the company make a profit this year?','Revenue rose 20% over last year.','Costs rose 10% over last year.',0,0,0,'No profit figure for either year.','No profit figure for either year.','Without last year’s revenue and cost levels we cannot tell, even together.'],
 [4,'What is the unit digit of n?','n² ends in 6.','n is a multiple of 4.',0,0,0,'n² ends in 6 ⇒ n ends in 4 or 6.','Multiples of 4 end in many digits.','Both 4 and 16 are multiples of 4 whose squares end in 6: still 4 or 6.'],
 [3,'What is the average of five numbers?','Their sum is 85.','The largest is 25 and the smallest 9.',1,0,1,'Average = 85 / 5 = 17.','Extremes do not fix the average.',''],
 [3,'Is p a prime number?','p is odd.','p is between 90 and 96.',0,1,1,'Many odd numbers are not prime, and some are.','91 = 7×13, 92, 93 = 3×31, 94, 95 = 5×19: none is prime, so the answer is a definite No.',''],
 [4,'In a group of 50, how many like both tea and coffee?','30 like tea and 35 like coffee.','Everyone likes at least one of the two.',0,0,1,'Without the "neither" count the overlap is unknown.','No counts given.','Both = 30 + 35 − 50 = 15.'],
 [3,'What is the value of 2x + 3y?','4x + 6y = 30.','x = 3.',1,0,1,'2x + 3y = 30/2 = 15.','y unknown.',''],
 [4,'What is the 10th term of an arithmetic progression?','The 3rd term is 11.','The sum of the first 5 terms is 55.',0,0,0,'d unknown.','Sum fixes the 3rd term only (5 × a₃ = 55).','Both give a₃ = 11 — the same fact, so d is still unknown. Even together not sufficient.'],
 [3,'How old is the oldest of three siblings?','Their ages sum to 36.','Their ages are consecutive even numbers.',0,0,1,'Many combinations sum to 36.','No total given.','x + (x+2) + (x+4) = 36 ⇒ oldest = 14.'],
 [4,'Is xy > 0?','x/y > 0.','x + y > 0.',1,0,1,'x/y > 0 ⇔ same signs ⇔ xy > 0.','x = 5, y = −1 or x = 2, y = 3.',''],
 [3,'What is the speed of the train?','It crosses a 300 m platform in 30 s.','It crosses a pole in 15 s.',0,0,1,'Train length unknown.','Train length unknown.','L + 300 = 30v and L = 15v ⇒ v = 20 m/s.'],
 [4,'Is the integer k odd?','k² + k is even.','k² − 1 is divisible by 8.',0,1,1,'k² + k = k(k + 1) is always even.','k² − 1 divisible by 8 holds for every odd k and no even k.',''],
 [3,'What is the radius of the circle?','Its area is 154 sq cm.','Its circumference is 44 cm.',1,1,1,'πr² = 154 ⇒ r = 7.','2πr = 44 ⇒ r = 7.',''],
 [4,'What is the value of x?','x² − 5x + 6 = 0.','x² − 3x = 0.',0,0,1,'x = 2 or 3.','x = 0 or 3.','Common root: x = 3.'],
 [3,'How many boys are in the class of 40?','The ratio of girls to boys is 3 : 5.','There are 10 more boys than girls.',1,1,1,'Boys = 40 × 5/8 = 25.','g + b = 40 and b − g = 10 ⇒ b = 25.',''],
 [4,'Is a > b?','a/b > 1.','a − b > 0.',0,1,1,'a = −4, b = −2 gives a/b = 2 > 1 but a < b.','a − b > 0 ⇔ a > b.',''],
 [3,'What was the cost price of the article?','It was sold for Rs 1,200.','The profit was 20% of the cost price.',0,0,1,'Profit unknown.','No price given.','1.2 × CP = 1,200 ⇒ CP = Rs 1,000.'],
 [4,'What is the remainder when N is divided by 35?','N leaves remainder 3 when divided by 5.','N leaves remainder 4 when divided by 7.',0,0,1,'Many residues mod 35.','Many residues mod 35.','By CRT, N ≡ 18 (mod 35).'],
 [3,'Is quadrilateral ABCD a square?','All sides are equal.','The diagonals are equal.',0,0,1,'A rhombus also has equal sides.','A rectangle also has equal diagonals.','Equal sides + equal diagonals ⇒ square.'],
 [4,'What is the value of n?','n is a two-digit number whose digits sum to 9.','n is divisible by 4 and 9.',0,0,0,'18, 27, 36 … all qualify.','36 and 72 both work.','Both conditions: 36 and 72 (digit sum 9, divisible by 36). Still two values.'],
 [3,'Did Arjun score more than Isha?','Arjun scored 72%.','Isha scored 15 marks less than Arjun.',0,1,1,'Isha’s score unknown.','Isha scored less ⇒ Arjun scored more.',''],
 [4,'How many integers lie between m and n?','n − m = 8.','m and n are integers.',0,0,1,'If m, n are not integers the count varies.','Gap unknown.','Integers with difference 8 have 7 integers strictly between.'],
 [3,'What is the perimeter of an isosceles triangle?','Two of its sides are 5 cm and 11 cm.','Its base is 5 cm.',1,0,1,'Sides 5, 5, 11 fail the triangle inequality, so the sides are 11, 11, 5 ⇒ 27 cm.','Equal sides unknown.',''],
 [4,'Is x³ > x?','x > 1.','−1 < x < 0.',1,1,1,'x > 1 ⇒ x³ > x.','For −1 < x < 0, x³ > x (e.g. −0.5: −0.125 > −0.5).',''],
 [3,'What is the sum of the interior angles of the polygon?','Each exterior angle is 40°.','It has 9 diagonals.',1,1,1,'360/40 = 9 sides ⇒ 1260°.','n(n − 3)/2 = 9 ⇒ n = 6 ⇒ 720°.',''],
 [4,'Is m + n divisible by 3?','m leaves remainder 1 when divided by 3.','n leaves remainder 2 when divided by 6.',0,0,1,'n unknown.','m unknown.','n ≡ 2 (mod 3), so m + n ≡ 0 (mod 3).'],
 [3,'What is the value of y?','y = 3x + 2.','x = 2y − 9.',0,0,1,'x unknown.','x unknown.','y = 3(2y − 9) + 2 ⇒ y = 5.'],
 [4,'Is n divisible by 15?','n is divisible by 5.','n² is divisible by 9.',0,0,1,'n = 5 is not.','n = 3 is not.','n² divisible by 9 ⇒ 3 | n; with 5 | n ⇒ 15 | n.'],
 [3,'What is the population of town X now?','It grew 10% last year.','It was 50,000 a year ago.',0,0,1,'No base figure.','No growth rate.','50,000 × 1.1 = 55,000.'],
 [4,'What is the value of x + y + z?','x + 2y + 3z = 14.','3x + 2y + z = 10.',0,0,1,'One equation, three unknowns.','One equation, three unknowns.','Adding: 4(x + y + z) = 24 ⇒ 6.'],
 [3,'Is the number N a perfect square?','N has exactly 3 factors.','N is a two-digit number.',1,0,1,'Exactly 3 factors ⇒ N = p² (square).','Many two-digit numbers are not squares.',''],
 [4,'Which is greater, a or b?','a² = 4 and b² = 9.','a and b are both negative.',0,0,1,'a = ±2, b = ±3: either can be greater.','Signs alone don’t decide.','a = −2, b = −3 ⇒ a is greater.'],
 [3,'What is the simple interest earned?','The principal is Rs 8,000 and the time is 3 years.','The rate is 6% per annum.',0,0,1,'Rate unknown.','Principal and time unknown.','8,000 × 6 × 3/100 = Rs 1,440.'],
 [4,'What is the value of the two-digit number?','Its digits are reversed when 27 is added.','The sum of its digits is 7.',0,0,1,'Many: 14, 25, 36 …','Many: 16, 25, 34 …','10a + b + 27 = 10b + a ⇒ b − a = 3; a + b = 7 ⇒ 25.']
];
function dsBuild(g,it){
  const [d,q,s1,s2,i1,i2,b,r1,r2,rb]=it;const ans=i1&&i2?3:i1?0:i2?1:b?2:4;
  const why=[
    i1?(i2?`II alone is also sufficient (${r2}), so "each alone" is the answer.`:'correct'):`I alone is not sufficient: ${r1}`,
    i2?(i1?`I alone is also sufficient (${r1}), so "each alone" is the answer.`:'correct'):`II alone is not sufficient: ${r2}`,
    (i1||i2)?`One statement alone already answers it, so you don’t need both.`:b?'correct':`Even together they are not enough: ${rb||'the data leaves more than one possibility.'}`,
    i1&&i2?'correct':`Not both work alone: ${!i1?'I fails ('+r1+')':'II fails ('+r2+')'}.`,
    (i1||i2||b)?`The statements ${i1||i2?'do':'together do'} determine a unique answer.`:'correct'
  ];
  const tags=['logic','logic','partial','logic','partial'];
  return Q(g,{d,topic:'Data sufficiency',stem:`${q}<br><b>I.</b> ${s1}<br><b>II.</b> ${s2}`,ans:DSO[ans],dis:DSO.map((o,k)=>k===ans?null:W(o,why[k],tags[k])).filter(Boolean),fixed:true,
    steps:[`Statement I alone: ${i1?'sufficient':'not sufficient'}: ${r1}`,`Statement II alone: ${i2?'sufficient':'not sufficient'}: ${r2}`,...(!i1&&!i2?[`Together: ${b?'sufficient':'not sufficient'}: ${rb}`]:[])]});
}
DS.push([3,'What is the value of k?','k is a factor of 24.','k is a multiple of 8 greater than 8.',0,0,1,'k could be 1, 2, 3, 4, 6, 8, 12 or 24.','16, 24, 32 … all qualify.','Factors of 24 that are multiples of 8 above 8: only 24.'],[4,'Is the product abc negative?','ab > 0.','c < 0.',0,0,1,'c unknown.','a, b unknown.','ab > 0 and c < 0 ⇒ abc < 0.']);
NM.bank(S,'ds',it=>it[0],'Data sufficiency',DS,dsBuild);
})();
