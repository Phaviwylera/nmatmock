/* Logical Reasoning: generators backed by solvers (arrangements, syllogisms, inequalities) so every answer is provably unique. */
(function(){
const {Q,add,u}=NM;const {gcd,lcm,f2,fr}=u;
const S='LR';
const W=(v,why,tag)=>({v,why,tag});
const AL='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const shift=(w,f)=>[...w].map((c,i)=>AL[((c.charCodeAt(0)-65+f(i))%26+26)%26]).join('');
const WORDS=['PLANT','STONE','RIVER','CLOUD','BRICK','MANGO','TIGER','LEMON','CHAIR','FROST','GLOBE','HORSE','PIANO','QUEST','DRAFT','SHINE','TRAIL','BLADE','CRANE','FLAME','GRAPE','JOINT','KNIFE','MOUSE','NURSE','OCEAN','PRISM','ROBIN','SPICE','TOWER','UNCLE','VAULT','WHEAT','YACHT','ZEBRA','CABIN','DELTA','EAGLE','FIBER','GHOST'];
const DAYS=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const MON=['January','February','March','April','May','June','July','August','September','October','November','December'];
const PEOPLE=['Asha','Bilal','Chetan','Divya','Ehsan','Farah','Gopal','Hema','Irfan','Jaya','Karan','Lata','Manav','Neha','Om','Pooja'];
const ord=n=>n+(n%10===1&&n%100!==11?'st':n%10===2&&n%100!==12?'nd':n%10===3&&n%100!==13?'rd':'th');

/* ---------- Series ---------- */
add(S,'ser_arith',1,'Number series',g=>{
  const a=g.int(2,60),d=g.int(3,19)*g.pick([1,1,-1]),start=d<0?a+6*Math.abs(d):a,t=[0,1,2,3,4].map(i=>start+i*d),x=start+5*d;
  return Q(g,{d:1,topic:'Number series',stem:`Find the next term: ${t.join(', ')}, ?`,ans:x,dis:[W(x+d,'Skipped a term: that is two steps ahead.','calc'),W(x-d,'Repeated the last difference from the wrong term.','calc'),W(t[4]+2*d,'Doubled the common difference.','concept'),...NM.near(g,x,1)],
    steps:[`Differences are constant: ${d>0?'+':''}${d}.`,`Next = ${t[4]} ${d>0?'+':'−'} ${Math.abs(d)} = ${x}.`]});
});
add(S,'ser_diff',2,'Number series',g=>{
  const a=g.int(2,30),d1=g.int(1,9),dd=g.int(2,6),t=[a];for(let i=0;i<5;i++)t.push(t[i]+d1+i*dd);const x=t.pop();const diffs=t.slice(1).map((v,i)=>v-t[i]);
  return Q(g,{d:2,topic:'Number series',stem:`Find the next term: ${t.join(', ')}, ?`,ans:x,dis:[W(t[4]+diffs[3],'Repeated the last difference; the differences themselves grow.','partial'),W(x+dd,'Added one step too many to the difference.','calc'),W(t[4]+diffs[3]+2*dd,'Doubled the increase in difference.','calc'),...NM.near(g,x,dd)],
    steps:[`Differences: ${diffs.join(', ')}; they rise by ${dd} each time.`,`Next difference = ${diffs[3]+dd}; next term = ${t[4]} + ${diffs[3]+dd} = ${x}.`]});
});
add(S,'ser_pow',2,'Number series',g=>{
  const cube=g.f()<.4,n=g.int(2,cube?5:9),k=g.int(-4,6),t=[0,1,2,3,4].map(i=>(n+i)**(cube?3:2)+k),x=(n+5)**(cube?3:2)+k;
  return Q(g,{d:2,topic:'Number series',stem:`Find the next term: ${t.join(', ')}, ?`,ans:x,dis:[W(t[4]+(t[4]-t[3]),'Repeated the last difference instead of spotting the power pattern.','partial'),W((n+5)**(cube?3:2),`Forgot the constant ${k>=0?'+':'−'}${Math.abs(k)}.`,'partial'),W((n+6)**(cube?3:2)+k,'Jumped one term ahead.','calc'),...NM.near(g,x,2)],
    steps:[`Terms are ${cube?'cubes':'squares'} ${k?`${k>0?'plus':'minus'} ${Math.abs(k)}`:''}: ${n}${cube?'³':'²'}${k?(k>0?'+':'')+k:''}, ${n+1}${cube?'³':'²'}${k?(k>0?'+':'')+k:''}, …`,`Next = ${n+5}${cube?'³':'²'}${k?(k>0?' + ':' − ')+Math.abs(k):''} = ${x}.`]});
});
add(S,'ser_alt',3,'Number series',g=>{
  const a=g.int(3,25),s=g.int(2,9),b=g.int(2,7),m=g.pick([2,3]),t=[];for(let i=0;i<4;i++){t.push(a+i*s);t.push(b*m**i)}t.pop();const x=b*m**3;
  return Q(g,{d:3,topic:'Number series',stem:`Find the next term: ${t.join(', ')}, ?`,ans:x,dis:[W(a+4*s,'Continued the other (odd-position) series.','misread'),W(b*m**2*2,`Multiplied by 2 instead of ${m}.`,'calc'),W(t[6]+s,'Treated it as one series.','concept'),W(x+b,'Arithmetic slip.','calc')],
    steps:[`Two series alternate. Odd positions: ${a}, ${a+s}, ${a+2*s}, ${a+3*s} (+${s}).`,`Even positions: ${b}, ${b*m}, ${b*m*m} (×${m}).`,`The 8th term is an even position: ${b*m*m} × ${m} = ${x}.`]});
});
add(S,'ser_mult',4,'Number series',g=>{
  const v=g.pick(['xn+n','x2+k','xn-1']);let t,x,rule;
  if(v==='xn+n'){t=[g.int(1,5)];for(let i=1;i<6;i++)t.push(t[i-1]*i+i);rule='×1 + 1, ×2 + 2, ×3 + 3, …'}
  else if(v==='x2+k'){const k=g.int(1,7);t=[g.int(2,9)];for(let i=1;i<6;i++)t.push(t[i-1]*2+(i%2?k:-k));rule=`×2 + ${k}, ×2 − ${k}, alternately`}
  else{t=[g.int(2,6)];for(let i=1;i<6;i++)t.push(t[i-1]*(i+1)-i);rule='×2 − 1, ×3 − 2, ×4 − 3, …'}
  x=t.pop();
  return Q(g,{d:4,topic:'Number series',stem:`Find the next term: ${t.join(', ')}, ?`,ans:x,dis:[W(t[4]+(t[4]-t[3]),'Assumed constant difference.','concept'),W(t[4]*2,'Doubled the last term, ignoring the added/subtracted part.','partial'),W(x+(x%7)+3,'Applied the next step of the rule instead of this one.','calc'),...NM.near(g,x,3)],
    steps:[`Pattern: ${rule}.`,`Applying the next step to ${t[4]} gives ${x}.`]});
});
add(S,'ser_letter',2,'Letter series',g=>{
  let a,d0,dd,idx,nx;do{a=g.int(0,8);d0=g.int(1,3);dd=g.int(1,2);idx=[a];for(let i=0;i<4;i++)idx.push(idx[i]+d0+i*dd);nx=idx[4]+d0+4*dd}while(nx>25);const t=idx.map(i=>AL[i]),x=AL[nx];
  const pool=AL.split('').filter(c=>c!==x);
  return Q(g,{d:2,topic:'Letter series',stem:`Find the next letter: ${t.join(', ')}, ?`,ans:x,dis:[W(AL[idx[4]+d0+3*dd],'Repeated the last gap; the gaps grow.','partial'),W(AL[Math.min(25,nx+1)],'Counted one letter too far.','calc'),W(AL[Math.max(0,nx-1)],'Counted one letter short (count gaps, not letters).','calc'),W(g.pick(pool),'Does not follow the gap pattern.','calc')],
    steps:[`Positions: ${idx.map(i=>i+1).join(', ')}. Gaps: ${idx.slice(1).map((v,i)=>v-idx[i]).join(', ')} (rising by ${dd}).`,`Next gap ${d0+4*dd}: position ${nx+1} = ${x}.`]});
});
add(S,'num_analogy',1,'Analogy',g=>{
  const R=[['n²+1',n=>n*n+1],['n²−1',n=>n*n-1],['n³',n=>n**3],['n(n+1)',n=>n*(n+1)],['2n+3',n=>2*n+3],['n³+1',n=>n**3+1],['n²+n+1',n=>n*n+n+1]];const [nm,f]=g.pick(R);let a,b;do{a=g.int(2,9);b=g.int(2,12)}while(a===b);
  const x=f(b);const others=R.filter(r=>r[0]!==nm).map(r=>r[1](b));
  return Q(g,{d:1,topic:'Analogy',stem:`Find the missing number: ${a} : ${f(a)} :: ${b} : ?`,ans:x,dis:[...g.take(others,3).map(v=>W(v,'Fits a different rule that does not produce the first pair.','concept')),W(x+1,'Off by one.','calc')],
    steps:[`${a} → ${f(a)} follows ${nm}.`,`${b} → ${x}.`]});
});

/* ---------- Coding ---------- */
add(S,'code_shift',1,'Coding-decoding',g=>{
  const k=g.int(1,5)*g.pick([1,1,-1]),[w1,w2]=g.take(WORDS,2),x=shift(w2,()=>k);
  return Q(g,{d:1,topic:'Coding-decoding',stem:`In a certain code, ${w1} is written as ${shift(w1,()=>k)}. How is ${w2} written in that code?`,ans:x,dis:[W(shift(w2,()=>k+1),'Shifted one place too many.','calc'),W(shift(w2,()=>-k),'Shifted in the wrong direction.','concept'),W(shift(w2,i=>i===2?k+1:k),'Slip on the middle letter.','calc'),W(shift(w2,()=>k-1),'Shifted one place too few.','calc')],
    steps:[`Compare ${w1} → ${shift(w1,()=>k)}: each letter moves ${Math.abs(k)} place${Math.abs(k)>1?'s':''} ${k>0?'forward':'back'}.`,`Apply to ${w2}: ${x}.`]});
});
add(S,'code_pos',2,'Coding-decoding',g=>{
  const [w1,w2]=g.take(WORDS,2),neg=g.f()<.3,f=i=>neg?-(i+1):i+1,x=shift(w2,f);
  return Q(g,{d:2,topic:'Coding-decoding',stem:`In a certain code, ${w1} is written as ${shift(w1,f)}. How is ${w2} written in that code?`,ans:x,dis:[W(shift(w2,()=>neg?-1:1),'Used a constant shift; the shift grows with each position.','partial'),W(shift(w2,i=>neg?-i:i),'Started the shift at 0 instead of 1.','calc'),W(shift(w2,i=>neg?i+1:-(i+1)),'Shifted in the wrong direction.','concept'),W(shift(w2,i=>neg?-(5-i):5-i),'Applied the shifts in reverse order.','concept')],
    steps:[`${w1} → ${shift(w1,f)}: letter 1 moves ${neg?'−':'+'}1, letter 2 ${neg?'−':'+'}2, … letter 5 ${neg?'−':'+'}5.`,`${w2} → ${x}.`]});
});
add(S,'code_rev',3,'Coding-decoding',g=>{
  const [w1,w2]=g.take(WORDS,2),k=g.int(1,3),rv=w=>[...w].reverse().join(''),x=shift(rv(w2),()=>k);
  return Q(g,{d:3,topic:'Coding-decoding',stem:`In a certain code, ${w1} is written as ${shift(rv(w1),()=>k)}. How is ${w2} written in that code?`,ans:x,dis:[W(shift(w2,()=>k),'Shifted the letters but forgot to reverse the word.','partial'),W(rv(w2),'Reversed the word but forgot the shift.','partial'),W(shift(rv(w2),()=>-k),'Shifted in the wrong direction.','concept'),W(shift(rv(w2),()=>k+1),'Shifted one place too many.','calc')],
    steps:[`${w1} reversed is ${rv(w1)}; each letter then moves +${k}: ${shift(rv(w1),()=>k)}.`,`${w2} reversed is ${rv(w2)}; +${k}: ${x}.`]});
});
add(S,'code_value',3,'Coding-decoding',g=>{
  const [w1,w2]=g.take(WORDS,2),mode=g.pick(['sumx','sumplus','rev']);const sum=w=>[...w].reduce((s,c)=>s+c.charCodeAt(0)-64,0),rsum=w=>[...w].reduce((s,c)=>s+27-(c.charCodeAt(0)-64),0),k=g.int(2,9);
  const v=w=>mode==='sumx'?sum(w)*w.length:mode==='sumplus'?sum(w)+k:rsum(w);const rule={sumx:'(sum of letter positions) × (number of letters)',sumplus:`(sum of letter positions) + ${k}`,rev:'sum of reverse positions (A = 26, B = 25, …, Z = 1)'}[mode];
  const x=v(w2);
  return Q(g,{d:3,topic:'Coding-decoding',stem:`If ${w1} is coded as ${v(w1)}, what is the code for ${w2}?`,ans:x,dis:[W(sum(w2),'Stopped at the plain sum of positions.','partial'),W(mode==='rev'?sum(w2):rsum(w2),'Used the opposite alphabet order.','concept'),W(x+5,'Arithmetic slip adding positions.','calc'),W(x-k,'Arithmetic slip.','calc')],
    steps:[`Rule from ${w1}: ${rule} = ${v(w1)}.`,`${w2}: ${[...w2].map(c=>mode==='rev'?27-(c.charCodeAt(0)-64):c.charCodeAt(0)-64).join(' + ')} = ${mode==='rev'?rsum(w2):sum(w2)}${mode==='sumx'?` × 5 = ${x}`:mode==='sumplus'?` + ${k} = ${x}`:''}.`]});
});
add(S,'code_mirror',4,'Coding-decoding',g=>{
  const [w1,w2]=g.take(WORDS,2),mir=w=>[...w].map(c=>AL[25-(c.charCodeAt(0)-65)]).join(''),swap=w=>w.slice(3)+w.slice(2,3)+w.slice(0,2);const enc=w=>swap(mir(w)),x=enc(w2);
  return Q(g,{d:4,topic:'Coding-decoding',stem:`In a certain code, ${w1} is written as ${enc(w1)}. How is ${w2} written in that code?`,ans:x,dis:[W(mir(w2),'Replaced each letter by its opposite (A↔Z) but did not rearrange.','partial'),W(swap(w2),'Rearranged but did not replace the letters.','partial'),W([...mir(w2)].reverse().join(''),'Reversed the whole word; only the first two and last two letters swap places.','concept'),W(swap(shift(w2,()=>1)),'Used a +1 shift instead of opposite letters.','concept')],
    steps:[`Each letter is replaced by its opposite (A↔Z, B↔Y, …): ${w1} → ${mir(w1)}.`,`Then the last two letters move to the front and the first two to the back (middle stays): ${enc(w1)}.`,`${w2} → ${mir(w2)} → ${x}.`]});
});

/* ---------- Direction sense ---------- */
const TRI=[[3,4],[6,8],[5,12],[8,6],[12,5],[9,12],[8,15],[15,8],[12,16],[7,24],[20,15],[24,7]];
add(S,'dir_dist',1,'Direction sense',g=>{
  const [dx,dy]=g.pick(TRI),y2=g.int(2,9),y1=dy+y2,x1=g.int(1,dx-1),x2=dx-x1,D=Math.hypot(dx,dy),who=g.pick(PEOPLE);
  return Q(g,{d:1,topic:'Direction sense',stem:`${who} walks ${y1} km north, then ${x1} km east, then ${y2} km south, and finally ${x2} km east. How far is ${who} from the starting point?`,ans:`${D} km`,dis:[W(`${y1+x1+y2+x2} km`,'Added every leg; displacement uses net east and north.','concept'),W(`${dx+dy} km`,'Added net east and north; use Pythagoras.','concept'),W(`${D+1} km`,'Arithmetic slip.','calc'),W(`${dx} km`,'Counted only the east–west movement.','partial')],
    steps:[`Net east = ${x1} + ${x2} = ${dx} km; net north = ${y1} − ${y2} = ${dy} km.`,`Distance = √(${dx}² + ${dy}²) = ${D} km.`]});
});
add(S,'dir_full',2,'Direction sense',g=>{
  const [dx,ay]=g.pick(TRI),up=g.f()<.5,y2=up?g.int(2,9):ay+g.int(2,9),y1=up?ay+y2:y2-ay,x1=g.int(1,dx-1),x2=dx-x1,D=Math.hypot(dx,ay),dir=up?'North-East':'South-East',who=g.pick(PEOPLE);
  return Q(g,{d:2,topic:'Direction sense',stem:`${who} walks ${y1} km north, turns right and walks ${x1} km, turns right again and walks ${y2} km, then turns left and walks ${x2} km. How far, and in which direction, is ${who} from the start?`,ans:`${D} km ${dir}`,
    dis:[W(`${D} km ${up?'South-East':'North-East'}`,`Lost track of the net north–south movement: ${y1} north and ${y2} south leave ${ay} km ${up?'north':'south'}.`,'calc'),W(`${D} km North-West`,'Turned left where the route turned right.','concept'),W(`${dx+ay} km ${dir}`,'Added the net legs instead of using Pythagoras.','concept'),W(`${D} km ${up?'South-West':'North-West'}`,'Mixed up both axes.','concept')],
    steps:[`Facing north, a right turn faces east; another right faces south; a left from south faces east.`,`Net: ${dx} km east, ${ay} km ${up?'north':'south'}.`,`Distance √(${dx}² + ${ay}²) = ${D} km, direction ${dir}.`]});
});

/* ---------- Clocks and calendars ---------- */
add(S,'clock_angle',2,'Clocks',g=>{
  const h=g.int(1,11),m=2*g.int(1,29);let a=Math.abs(30*h-5.5*m);const raw=a;if(a>180)a=360-a;let w=Math.abs(30*h-6*m);if(w>180)w=360-w;
  return Q(g,{d:2,topic:'Clocks',stem:`What is the smaller angle between the hour hand and the minute hand of a clock at ${h}:${String(m).padStart(2,'0')}?`,ans:`${f2(a)}°`,dis:[W(`${f2(w)}°`,'Kept the hour hand fixed on the hour; it also moves 0.5° per minute.','concept'),W(`${f2(360-a)}°`,'That is the larger (reflex) angle.','misread'),W(`${f2(a+5)}°`,'Arithmetic slip.','calc'),W(`${f2(Math.abs(a-15))}°`,'Arithmetic slip.','calc')],
    steps:[`Angle = |30H − 5.5M| = |${30*h} − ${5.5*m}| = ${f2(raw)}°.`,raw>180?`That exceeds 180°, so the smaller angle is 360 − ${f2(raw)} = ${f2(a)}°.`:`This is already the smaller angle.`]});
});
add(S,'clock_meet',3,'Clocks',g=>{
  const kind=g.pick(['coincide','opposite']);let h;do{h=g.int(1,10)}while(kind==='opposite'&&h===6);
  const num=kind==='coincide'?60*h/11:(30*h+180)%360/5.5;const fmtM=v=>{const w=Math.floor(v+1e-9),r=Math.round((v-w)*11);return r?`${w} ${r}/11`:`${w}`};const whole=Math.floor(num+1e-9),rem=Math.round((num-whole)*11);const ans=`${fmtM(num)} minutes past ${h}`;
  return Q(g,{d:3,topic:'Clocks',stem:`At what time between ${h} and ${h+1} o’clock are the hands of a clock ${kind==='coincide'?'together (coincident)':'pointing in exactly opposite directions'}?`,ans,dis:[W(`${kind==='coincide'?5*h:(5*h+30)%60} minutes past ${h}`,'Ignored that the hour hand moves while the minute hand catches up.','concept'),W(`${fmtM(num+1)} minutes past ${h}`,'Arithmetic slip.','calc'),W(`${fmtM(num*121/144)} minutes past ${h}`,'Used 11/12 instead of 12/11 when converting.','concept'),W(`${fmtM(num+6/11)} minutes past ${h}`,'Fraction slip.','calc')],
    steps:[`The minute hand gains 5.5° per minute on the hour hand. At ${h}:00 the gap is ${30*h}°.`,kind==='coincide'?`Gap to close: ${30*h}° ⇒ ${30*h}/5.5 = 60 × ${h}/11 = ${fmtM(num)} minutes.`:`They are opposite when the minute hand is 180° ahead of or behind the hour hand: (${30*h} ${30*h>180?'−':'+'} 180)/5.5 = ${fmtM(num)} minutes.`]});
});
add(S,'cal_date',2,'Calendar',g=>{
  const leap=g.f()<.3,yr=leap?2024:2023,m1=g.int(0,6),d1=g.int(1,28),m2=g.int(m1+2,11),d2=g.int(1,28),w=g.int(0,6),diff=(Date.UTC(yr,m2,d2)-Date.UTC(yr,m1,d1))/864e5,x=DAYS[(w+diff)%7];
  return Q(g,{d:2,topic:'Calendar',stem:`In a ${leap?'leap':'non-leap'} year, ${d1} ${MON[m1]} falls on a ${DAYS[w]}. What day of the week is ${d2} ${MON[m2]} of the same year?`,ans:x,dis:[W(DAYS[(w+diff+(leap?-1:1)+7)%7],leap&&m1<=1&&m2>1?'Missed 29 February in a leap year.':'Counted one day too many or too few at the month boundaries.','calc'),W(DAYS[(w+diff%7+1)%7],'Counted the starting day itself.','concept'),W(DAYS[(w-diff%7+7)%7],'Counted backwards.','concept'),...DAYS.filter(z=>z!==x).map(z=>W(z,'Wrong number of odd days.','calc'))],
    steps:[`Days from ${d1} ${MON[m1]} to ${d2} ${MON[m2]}: ${diff}.`,`${diff} mod 7 = ${diff%7} odd days ⇒ ${DAYS[w]} + ${diff%7} = ${x}.`]});
});
add(S,'cal_year',3,'Calendar',g=>{
  const y1=g.int(2001,2030),y2=y1+g.int(2,9),dd=g.int(1,28),mm=g.int(0,11),w1=new Date(Date.UTC(y1,mm,dd)).getUTCDay(),x=DAYS[new Date(Date.UTC(y2,mm,dd)).getUTCDay()];
  let leaps=0;for(let y=y1;y<y2;y++){const yy=mm>1?y+1:y;if((yy%4===0&&yy%100)||yy%400===0)leaps++}const odd=(y2-y1)+leaps;
  return Q(g,{d:3,topic:'Calendar',stem:`${dd} ${MON[mm]} ${y1} was a ${DAYS[w1]}. What day of the week was ${dd} ${MON[mm]} ${y2}?`,ans:x,dis:[W(DAYS[(w1+(y2-y1))%7],'Added one day per year but forgot the extra day in leap years.','partial'),W(DAYS[(w1+odd+1)%7],mm>1?'Counted a leap day that falls before this date in the starting year.':'Counted one leap day too many.','calc'),W(DAYS[(w1+odd-1+7)%7],'Missed one leap day.','calc'),...DAYS.filter(z=>z!==x).map(z=>W(z,'Wrong count of odd days.','calc'))],
    steps:[`Each ordinary year adds 1 odd day; a leap year adds 2 if 29 February falls in the interval.`,`From ${y1} to ${y2}: ${y2-y1} years, ${leaps} of them carry a 29 February in between ⇒ ${odd} odd days.`,`${DAYS[w1]} + ${odd%7} = ${x}.`]});
});

/* ---------- Odd one out, ranking ---------- */
add(S,'odd_num',1,'Odd one out',g=>{
  const kind=g.pick(['sq','cube','tri']);let good,bad,why;
  if(kind==='sq'){good=g.take([16,25,36,49,64,81,100,121,144,169,196,225,256,289],4);bad=g.pick([48,63,80,99,120,90,140,168,195,224]);why='perfect squares'}
  else if(kind==='cube'){good=g.take([8,27,64,125,216,343,512,729,1000],4);bad=g.pick([36,100,144,196,256,400]);why='perfect cubes'}
  else{good=g.take([10,15,21,28,36,45,55,66,78,91],4);bad=g.pick([12,20,30,40,50,60,70]);why='triangular numbers (1, 3, 6, 10, 15, …)'}
  return Q(g,{d:1,topic:'Odd one out',stem:`Which number does not belong with the others? ${g.shuf([...good,bad]).join(', ')}`,ans:bad,dis:good.map(v=>W(v,`${v} is one of the ${why}; ${bad} is the one that isn’t.`,'concept')),
    steps:[`${good.join(', ')} are ${why}.`,`${bad} is not.`]});
});
add(S,'odd_prime',2,'Odd one out',g=>{
  const p=g.take([11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97],4),t=g.pick([51,57,87,91,119,133,143,161,169,187,203,209,221]);const f=[3,7,11,13].find(z=>t%z===0);
  return Q(g,{d:2,topic:'Odd one out',stem:`Which number does not belong with the others? ${g.shuf([...p,t]).join(', ')}`,ans:t,dis:p.map(v=>W(v,`${v} is prime; ${t} = ${f} × ${t/f} only looks prime.`,'trap')),steps:[`${p.join(', ')} are primes.`,`${t} = ${f} × ${t/f} is composite.`]});
});
add(S,'odd_letters',3,'Odd one out',g=>{
  const gap=g.int(2,4),groups=[];const used=new Set();while(groups.length<4){const s=g.int(0,25-2*gap);if(used.has(s))continue;used.add(s);groups.push(AL[s]+AL[s+gap]+AL[s+2*gap])}
  let s;do{s=g.int(0,25-2*gap-1)}while(used.has(s));const bad=AL[s]+AL[s+gap]+AL[s+2*gap+1];
  return Q(g,{d:3,topic:'Odd one out',stem:`Which letter group is the odd one out? ${g.shuf([...groups,bad]).join(', ')}`,ans:bad,dis:groups.map(v=>W(v,`${v} keeps a gap of ${gap} between letters, like the others.`,'concept')),steps:[`Each group should step forward by ${gap}: e.g. ${groups[0]}.`,`${bad}: the last step is ${gap+1}, not ${gap}.`]});
});
add(S,'rank_total',1,'Ranking',g=>{
  const p=g.int(7,30),q=g.int(7,30),n=p+q-1,who=g.pick(PEOPLE);
  return Q(g,{d:1,topic:'Ranking',stem:`In a row of students, ${who} is ${ord(p)} from the left end and ${ord(q)} from the right end. How many students are in the row?`,ans:n,dis:[W(p+q,`Counted ${who} twice.`,'concept'),W(p+q+1,'Added one instead of subtracting.','concept'),W(n-1,'Arithmetic slip.','calc'),W(Math.abs(p-q),'Subtracted the positions.','concept')],steps:[`Total = left position + right position − 1 = ${p} + ${q} − 1 = ${n}.`]});
});
add(S,'rank_swap',3,'Ranking',g=>{
  const [a,b]=g.take(PEOPLE,2),aL=g.int(5,20),bR=g.int(5,20),aNew=g.int(aL+3,aL+20),n=aNew+bR-1;
  return Q(g,{d:3,topic:'Ranking',stem:`In a row, ${a} is ${ord(aL)} from the left and ${b} is ${ord(bR)} from the right. When they swap places, ${a} becomes ${ord(aNew)} from the left. How many people are in the row?`,ans:n,dis:[W(aL+bR-1,`Used ${a}’s old position; after the swap ${a} stands where ${b} was.`,'misread'),W(aNew+bR,'Did not subtract 1 for the shared person.','concept'),W(n+aL,'Added the old position too.','concept'),W(n-1,'Arithmetic slip.','calc')],
    steps:[`After swapping, ${a} occupies ${b}’s old seat: ${ord(aNew)} from the left and ${ord(bR)} from the right.`,`Total = ${aNew} + ${bR} − 1 = ${n}.`]});
});

/* ---------- Blood relations (coded) ---------- */
const REL={parent:['father','mother'],sibling:['brother','sister'],spouse:['husband','wife']};
const SYM={father:'+',mother:'÷',brother:'×',sister:'−',husband:'@',wife:'#'};
const LEG='P + Q means P is the father of Q; P ÷ Q means P is the mother of Q; P × Q means P is the brother of Q; P − Q means P is the sister of Q; P @ Q means P is the husband of Q; P # Q means P is the wife of Q.';
const CHAINS=[[['parent','parent'],['grandfather','grandmother']],[['parent','sibling'],['father','mother']],[['sibling','parent'],['uncle','aunt']],[['spouse','parent'],['father','mother']],[['parent','spouse'],['father-in-law','mother-in-law']],[['sibling','spouse'],['brother-in-law','sister-in-law']],[['spouse','sibling'],['brother-in-law','sister-in-law']],
 [['parent','parent','sibling'],['grandfather','grandmother']],[['parent','sibling','parent'],['grandfather','grandmother']],[['spouse','parent','parent'],['grandfather','grandmother']],[['sibling','parent','sibling'],['uncle','aunt']],[['spouse','sibling','parent'],['uncle','aunt']],[['sibling','spouse','parent'],['uncle','aunt']],[['parent','spouse','parent'],['grandfather','grandmother']],[['parent','sibling','sibling'],['father','mother']]];
const ALLREL=['father','mother','grandfather','grandmother','uncle','aunt','brother','sister','father-in-law','mother-in-law','brother-in-law','sister-in-law','son','daughter','nephew','niece','grandson','granddaughter','son-in-law','cousin'];
function bloodMake(len,d){return g=>{
  const [types,words]=g.pick(CHAINS.filter(c=>c[0].length===len));const names=g.take(['P','Q','R','S','T','U','V','W'],len+1);
  const gen=[g.int(0,1)];for(let i=0;i<len;i++){if(i+1<len&&types[i]==='spouse'){gen.push(1-gen[i])}else gen.push(g.int(0,1))}
  for(let i=1;i<len;i++){if(types[i-1]==='spouse')gen[i]=1-gen[i-1]}
  const expr=names.map((n,i)=>i<len?n+' '+SYM[REL[types[i]][gen[i]]]+' ':n).join('');const ans=words[gen[0]],opp=words[1-gen[0]];
  const inv={father:'son',mother:'daughter',grandfather:'grandson',grandmother:'granddaughter',uncle:'nephew',aunt:'niece','father-in-law':'son-in-law','mother-in-law':'son-in-law','brother-in-law':'brother-in-law','sister-in-law':'brother-in-law'}[ans];
  const dis=[W(opp,`Wrong gender: ${names[0]}’s gender comes from the symbol right after ${names[0]} (${SYM[REL[types[0]][gen[0]]]} = ${REL[types[0]][gen[0]]}).`,'misread')];
  if(inv&&inv!==ans)dis.push(W(inv,`That is how ${names[len]} could be related to ${names[0]}; the question asks the reverse.`,'misread'));
  const gw={grandfather:'father',grandmother:'mother',father:'grandfather',mother:'grandmother',uncle:'father',aunt:'mother','father-in-law':'father','mother-in-law':'mother','brother-in-law':'brother','sister-in-law':'sister'}[ans];
  if(gw)dis.push(W(gw,'Wrong generation or missed the in-law link.','logic'));
  for(const r of g.shuf(ALLREL))if(r!==ans)dis.push(W(r,'Does not follow from the chain of relations.','logic'));
  const steps=types.map((t,i)=>`${names[i]} ${SYM[REL[t][gen[i]]]} ${names[i+1]}: ${names[i]} is the ${REL[t][gen[i]]} of ${names[i+1]}.`);steps.push(`Putting the links together, ${names[0]} is the ${ans} of ${names[len]}.`);
  return Q(g,{d,topic:'Blood relations',stem:`${LEG}<br>If <b>${expr}</b>, how is ${names[0]} related to ${names[len]}?`,ans,dis,steps});
}}
add(S,'blood2',2,'Blood relations',bloodMake(2,2));
add(S,'blood3',3,'Blood relations',bloodMake(3,3));
add(S,'blood3b',4,'Blood relations',bloodMake(3,4));

/* ---------- Syllogisms: decided by enumerating every Venn diagram ---------- */
const NOUNS=[['pens','books','tables','chairs'],['cars','buses','trains','planes'],['roses','lilies','tulips','daisies'],['doctors','teachers','singers','dancers'],['phones','laptops','tablets','watches'],['rivers','lakes','ponds','wells'],['coins','notes','cards','cheques'],['shirts','jackets','caps','scarves'],['apples','mangoes','grapes','melons']];
const ST={all:(x,y)=>`All ${x} are ${y}.`,some:(x,y)=>`Some ${x} are ${y}.`,no:(x,y)=>`No ${x} are ${y}.`,sn:(x,y)=>`Some ${x} are not ${y}.`};
function holds(model,t,[k,a,b]){const R=model;if(k==='all'){for(const r of R)if(r&(1<<a)&&!(r&(1<<b)))return false;return true}if(k==='some'){for(const r of R)if(r&(1<<a)&&r&(1<<b))return true;return false}if(k==='no'){for(const r of R)if(r&(1<<a)&&r&(1<<b))return false;return true}for(const r of R)if(r&(1<<a)&&!(r&(1<<b)))return true;return false}
function models(t,stmts){const regs=[];for(let r=1;r<(1<<t);r++)regs.push(r);const out=[];for(let m=1;m<(1<<regs.length);m++){const occ=regs.filter((r,i)=>m&(1<<i));let ok=true;for(let i=0;i<t;i++)if(!occ.some(r=>r&(1<<i))){ok=false;break}if(!ok)continue;if(stmts.every(s=>holds(occ,t,s)))out.push(occ)}return out}
const SYL=['Only conclusion I follows','Only conclusion II follows','Both I and II follow','Neither I nor II follows','Either I or II follows'];
const COMP=(a,b)=>a[1]===b[1]&&a[2]===b[2]&&((a[0]==='some'&&b[0]==='no')||(a[0]==='no'&&b[0]==='some')||(a[0]==='all'&&b[0]==='sn')||(a[0]==='sn'&&b[0]==='all'));
const why1=(c,nm,f)=>{const X=nm[c[1]],Y=nm[c[2]];if(f)return `It is true in every diagram the statements allow.`;return{all:`Only some of the ${X} are shown to be ${Y}; all of them need not be.`,some:`Nothing forces ${X} and ${Y} to overlap; they can be drawn apart.`,no:`${X} and ${Y} may still overlap; nothing rules it out.`,sn:`All ${X} could lie inside ${Y}; nothing prevents it.`}[c[0]]};
function sylMake(t,d){return g=>{
  const nm=g.pick(NOUNS).slice(0,t);const target=g.pick([0,1,2,3,4,0,3,4]);let best=null;
  for(let sset=0;sset<40;sset++){
    const stmts=[];for(let i=0;i<t-1;i++){const k=g.pick(['all','all','some','no','some']);stmts.push(g.f()<.5?[k,i,i+1]:[k,i+1,i])}
    if(t===4&&g.f()<.5)stmts.push([g.pick(['all','some','no']),g.int(0,1),3]);
    const M=models(t,stmts);if(!M.length)continue;
    const mkC=()=>{const a=g.int(0,t-1);let b;do{b=g.int(0,t-1)}while(b===a);return[g.pick(['all','some','no','sn']),a,b]};
    for(let tries=0;tries<25;tries++){
      let c1=mkC(),c2;if(target===4){const k={some:'no',no:'some',all:'sn',sn:'all'}[c1[0]];c2=[k,c1[1],c1[2]]}else c2=mkC();
      if(JSON.stringify(c1)===JSON.stringify(c2))continue;
      if(stmts.some(s=>s.join()===c1.join()||s.join()===c2.join()))continue;
      const f1=M.every(m=>holds(m,t,c1)),f2_=M.every(m=>holds(m,t,c2));const either=!f1&&!f2_&&COMP(c1,c2);
      const a=f1&&f2_?2:f1?0:f2_?1:either?4:3;
      best={stmts,c1,c2,f1,f2:f2_,either,a};if(a===target)break;
    }
    if(best&&best.a===target)break;
  }
  const {stmts,c1,c2,f1,f2:ff2,either,a}=best;const txt=c=>ST[c[0]](nm[c[1]],nm[c[2]]);
  const r1=why1(c1,nm,f1),r2=why1(c2,nm,ff2);
  const W5=[f1?(ff2?'II also follows, so the answer is "both".':'correct'):`I does not follow: ${r1}`,ff2?(f1?'I also follows, so the answer is "both".':'correct'):`II does not follow: ${r2}`,(f1&&ff2)?'correct':`${!f1?'I':'II'} does not follow: ${!f1?r1:r2}`,(f1||ff2)?`${f1?'I':'II'} does follow: it holds in every diagram the statements allow.`:either?'Each alone is uncertain, but they form a complementary pair, so one of them must be true.':'correct',either?'correct':(f1||ff2)?'"Either–or" applies only when neither follows on its own.':'The two conclusions are not a complementary pair (same terms, opposite claims), so "either–or" does not apply.'];
  return Q(g,{d,topic:'Syllogism',stem:`<b>Statements:</b><br>${stmts.map(s=>ST[s[0]](nm[s[1]],nm[s[2]])).join('<br>')}<br><b>Conclusions:</b><br>I. ${txt(c1)}<br>II. ${txt(c2)}`,ans:SYL[a],dis:SYL.map((o,k)=>k===a?null:W(o,W5[k],'logic')).filter(Boolean),fixed:true,
    steps:[`Treat every statement as true and draw all the Venn diagrams that fit.`,`Conclusion I (${txt(c1)}): ${f1?'follows':'does not follow'}. ${r1}`,`Conclusion II (${txt(c2)}): ${ff2?'follows':'does not follow'}. ${r2}`,...(either?['I and II are a complementary pair on the same terms, so exactly one is always true: "Either I or II".']:[])]});
}}
add(S,'syl_a',2,'Syllogism',sylMake(3,2));
add(S,'syl_b',2,'Syllogism',sylMake(3,2));
add(S,'syl_c',3,'Syllogism',sylMake(3,3));
add(S,'syl_d',3,'Syllogism',sylMake(4,3));
add(S,'syl_e',4,'Syllogism',sylMake(4,4));

/* ---------- Coded inequalities ---------- */
function ineqMake(d){return g=>{
  const n=d>=3?6:5,L=g.take('ABCDEFGHJKLMNPQRSTUVWXYZ'.split(''),n);const ops=[];for(let i=0;i<n-1;i++)ops.push(g.pick(d>=4?['>','≥','=','<','≤']:['>','≥','=','>','≥','<']));
  const rel=(i,j)=>{if(i>j){const r=rel(j,i);return r&&{'>':'<','<':'>','≥':'≤','≤':'≥','=':'='}[r]}let up=0,dn=0,strict=false,eq=true;for(let k=i;k<j;k++){const o=ops[k];if(o==='>'||o==='≥')up=1;if(o==='<'||o==='≤')dn=1;if(o==='>'||o==='<')strict=true;if(o!=='=')eq=false}if(up&&dn)return null;if(eq)return'=';if(up)return strict?'>':'≥';return strict?'<':'≤'};
  const target=g.pick([0,1,2,3,4]);let best=null;
  for(let t=0;t<200;t++){
    let i=g.int(0,n-1),j;do{j=g.int(0,n-1)}while(j===i||Math.abs(i-j)<2);const r=rel(i,j);let c1,c2;
    if(target===4&&r&&(r==='≥'||r==='≤')){const s=r==='≥'?'>':'<';c1=[i,s,j];c2=[i,'=',j]}else{c1=[i,g.pick(['>','<','=']),j];let k=g.int(0,n-1),m;do{m=g.int(0,n-1)}while(m===k||Math.abs(k-m)<2);c2=[k,g.pick(['>','<','=']),m]}
    const fol=c=>{const r=rel(c[0],c[2]);return r===c[1]};const f1=fol(c1),f2_=fol(c2);const either=!f1&&!f2_&&c1[0]===c2[0]&&c1[2]===c2[2]&&((rel(c1[0],c1[2])==='≥'&&[c1[1],c2[1]].sort().join()==='=,>')||(rel(c1[0],c1[2])==='≤'&&[c1[1],c2[1]].sort().join()==='<,='));
    const a=f1&&f2_?2:f1?0:f2_?1:either?4:3;best={c1,c2,f1,f2:f2_,either,a};if(a===target)break;
  }
  const {c1,c2,f1,f2:ff2,either,a}=best;const chain=L.map((x,i)=>i<n-1?`${x} ${ops[i]} `:x).join('');const ct=c=>`${L[c[0]]} ${c[1]} ${L[c[2]]}`;
  const ex=c=>{const r=rel(c[0],c[2]);return r?`The chain gives ${L[c[0]]} ${r} ${L[c[2]]}, so "${ct(c)}" ${r===c[1]?'is definitely true':'is not certain'}.`:`Between ${L[c[0]]} and ${L[c[2]]} the signs point both ways, so no relation is certain.`};
  const W5=[f1?'II also follows.':`I does not follow: ${ex(c1)}`,ff2?'I also follows.':`II does not follow: ${ex(c2)}`,`${!f1?'I':'II'} does not follow: ${ex(!f1?c1:c2)}`,either?'Each alone is uncertain, but together they cover every case (> or =), so one must be true.':`${f1?'I':'II'} does follow: ${ex(f1?c1:c2)}`,'"Either–or" needs two uncertain conclusions on the same pair that together cover every possibility (such as > and = when the chain gives ≥).'];
  return Q(g,{d,topic:'Inequalities',stem:`<b>Statement:</b> ${chain}<br><b>Conclusions:</b><br>I. ${ct(c1)}<br>II. ${ct(c2)}`,ans:SYL[a],dis:SYL.map((o,k)=>k===a?null:W(o,W5[k],'logic')).filter(Boolean),fixed:true,
    steps:[`Read the chain between the two letters of each conclusion. If the signs all point the same way, a relation follows (strict if any sign is strict).`,`I: ${ex(c1)}`,`II: ${ex(c2)}`,...(either?['Together I and II cover both cases of ≥ (or ≤), so "either I or II".']:[])]});
}}
add(S,'ineq_a',2,'Inequalities',ineqMake(2));
add(S,'ineq_b',3,'Inequalities',ineqMake(3));
add(S,'ineq_c',4,'Inequalities',ineqMake(4));

/* ---------- Seating and floor puzzles: brute-force solver guarantees a unique arrangement ---------- */
function perms(a){if(a.length<=1)return[a];const out=[];a.forEach((x,i)=>{for(const p of perms([...a.slice(0,i),...a.slice(i+1)]))out.push([x,...p])});return out}
function linearMake(n,d){return g=>{
  const P=g.take(PEOPLE,n);let best=null;
  for(let attempt=0;attempt<6&&!best;attempt++){
    const sol=g.shuf(P);const pos=Object.fromEntries(sol.map((p,i)=>[p,i]));const all=perms(P);
    const cand=[];for(const x of P)for(const y of P){if(x===y)continue;const dxy=pos[y]-pos[x];
      if(dxy===1)cand.push({t:`${x} sits immediately to the left of ${y}.`,f:q=>q[y]-q[x]===1});
      if(Math.abs(dxy)>1)cand.push({t:`Exactly ${Math.abs(dxy)-1} ${Math.abs(dxy)-1===1?'person sits':'people sit'} between ${x} and ${y}.`,f:q=>Math.abs(q[y]-q[x])===Math.abs(dxy)});
      if(dxy>1&&x<y)cand.push({t:`${x} sits somewhere to the left of ${y}.`,f:q=>q[x]<q[y]});
      if(Math.abs(dxy)>1&&x<y)cand.push({t:`${x} does not sit next to ${y}.`,f:q=>Math.abs(q[x]-q[y])>1});}
    for(const x of P){if(pos[x]===0||pos[x]===n-1)cand.push({t:`${x} sits at one of the ends.`,f:q=>q[x]===0||q[x]===n-1});else cand.push({t:`${x} does not sit at either end.`,f:q=>q[x]>0&&q[x]<n-1});
      if(g.f()<.25)cand.push({t:`${x} sits ${ord(pos[x]+1)} from the left end.`,f:q=>q[x]===pos[x],fix:x})}
    let clues=[],live=all.map(p=>Object.fromEntries(p.map((v,i)=>[v,i])));for(const c of g.shuf(cand)){const nx=live.filter(c.f);if(nx.length<live.length){clues.push(c);live=nx}if(live.length===1)break}
    if(live.length!==1)continue;
    for(let i=clues.length-1;i>=0;i--){const rest=clues.filter((_,k)=>k!==i);const cnt=all.filter(p=>{const q=Object.fromEntries(p.map((v,k)=>[v,k]));return rest.every(c=>c.f(q))}).length;if(cnt===1)clues=rest}
    best={sol,pos,clues};
  }
  const {sol,pos,clues}=best;const qk=g.pick(['seat','right','between','end']);let stem,ans,dis=[];
  const layout=`Left to right: ${sol.join(' – ')}.`;
  const fixed=new Set(clues.filter(c=>c.fix).map(c=>c.fix));
  if(qk==='seat'){let k;let tries=0;do{k=g.int(1,n-2);tries++}while(fixed.has(sol[k])&&tries<20);ans=sol[k];stem=`Who sits ${ord(k+1)} from the left end?`;dis=P.filter(p=>p!==ans).map(p=>W(p,`${p} is ${ord(pos[p]+1)} from the left in the only arrangement that fits every clue.`,'logic'))}
  else if(qk==='right'){const x=g.pick(sol.slice(0,n-1));ans=sol[pos[x]+1];stem=`Who sits immediately to the right of ${x}?`;dis=P.filter(p=>p!==ans&&p!==x).map(p=>W(p,pos[x]>0&&p===sol[pos[x]-1]?`${p} is immediately to the left of ${x}, not the right.`:`${p} sits ${ord(pos[p]+1)} from the left; ${x} is ${ord(pos[x]+1)}.`,p===sol[pos[x]-1]?'misread':'logic'));dis.push(W(x,'That is the reference person.','misread'))}
  else if(qk==='between'){const [x,y]=g.take(P,2);const v=Math.abs(pos[x]-pos[y])-1;ans=String(v);stem=`How many people sit between ${x} and ${y}?`;dis=[0,1,2,3,4,5].filter(k=>k!==v).map(k=>W(String(k),k===v+1?'Counted one of the two people as well.':k===v+2?'Counted both end people.':'Does not match the final arrangement.',k>v?'calc':'logic'))}
  else{ans=g.f()<.5?sol[0]:sol[n-1];const side=ans===sol[0]?'left':'right';stem=`Who sits at the ${side} end?`;dis=P.filter(p=>p!==ans).map(p=>W(p,p===(side==='left'?sol[n-1]:sol[0])?`${p} is at the other (${side==='left'?'right':'left'}) end.`:`${p} is ${ord(pos[p]+1)} from the left.`,p===(side==='left'?sol[n-1]:sol[0])?'misread':'logic'))}
  return Q(g,{d,topic:'Seating arrangement',stem:`${n} people — ${P.slice().sort().join(', ')} — sit in a straight row facing north (so "left" means towards the west end).<br>${clues.map(c=>'• '+c.t).join('<br>')}<br><b>${stem}</b>`,ans,dis,
    steps:[`Place the most restrictive clues first (fixed positions, ends, "immediately left of", exact gaps), then test the remaining options.`,`Only one arrangement satisfies every clue. ${layout}`,`Answer: ${ans}.`]});
}}
add(S,'lin5',2,'Seating arrangement',linearMake(5,2));
add(S,'lin6',3,'Seating arrangement',linearMake(6,3));
add(S,'lin7',4,'Seating arrangement',linearMake(7,4));

function circMake(n,d){return g=>{
  const P=g.take(PEOPLE,n);let best=null;
  for(let attempt=0;attempt<6&&!best;attempt++){
    const rest=g.shuf(P.slice(1));const sol=[P[0],...rest];const pos=Object.fromEntries(sol.map((p,i)=>[p,i]));
    const all=perms(P.slice(1)).map(p=>Object.fromEntries([P[0],...p].map((v,i)=>[v,i])));const cw=(a,b,q)=>((q[b]-q[a])%n+n)%n;
    const cand=[];for(const x of P)for(const y of P){if(x===y)continue;const k=cw(x,y,pos);
      if(k===n/2&&x<y)cand.push({t:`${x} sits directly opposite ${y}.`,f:q=>cw(x,y,q)===n/2});
      if(k>=1&&k<=2)cand.push({t:`${y} sits ${k===1?'immediately':'second'} to the left of ${x}.`,f:q=>cw(x,y,q)===k});
      if(n-k>=1&&n-k<=2)cand.push({t:`${y} sits ${n-k===1?'immediately':'second'} to the right of ${x}.`,f:q=>cw(x,y,q)===k});
      if((k===1||k===n-1)&&x<y)cand.push({t:`${x} and ${y} are neighbours.`,f:q=>{const v=cw(x,y,q);return v===1||v===n-1}});
      if(k>1&&k<n-1&&x<y)cand.push({t:`${x} is not a neighbour of ${y}.`,f:q=>{const v=cw(x,y,q);return v!==1&&v!==n-1}});}
    let clues=[],live=all;for(const c of g.shuf(cand)){const nx=live.filter(c.f);if(nx.length<live.length){clues.push(c);live=nx}if(live.length===1)break}
    if(live.length!==1)continue;
    for(let i=clues.length-1;i>=0;i--){const r=clues.filter((_,k)=>k!==i);if(all.filter(q=>r.every(c=>c.f(q))).length===1)clues=r}
    best={sol,pos,clues,cw};
  }
  const {sol,pos,clues}=best;const cwp=(a,k)=>sol[((pos[a]+k)%n+n)%n];const x=g.pick(P);const qk=g.pick(n%2===0?['opp','left2','right1']:['left2','right1']);
  let stem,ans;if(qk==='opp'){ans=cwp(x,n/2);stem=`Who sits directly opposite ${x}?`}else if(qk==='left2'){ans=cwp(x,2);stem=`Who sits second to the left of ${x}?`}else{ans=cwp(x,-1);stem=`Who sits immediately to the right of ${x}?`}
  const mirror=qk==='left2'?cwp(x,-2):qk==='right1'?cwp(x,1):null;
  const dis=P.filter(p=>p!==ans&&p!==x).map(p=>W(p,p===mirror?`Mixed up left and right: for someone facing the centre, left is clockwise. ${p} is on the other side.`:`In the only seating that fits, ${p} is ${((pos[p]-pos[x])%n+n)%n} seat(s) clockwise from ${x}.`,p===mirror?'concept':'logic'));
  return Q(g,{d,topic:'Circular arrangement',stem:`${n} friends — ${P.slice().sort().join(', ')} — sit around a circular table, evenly spaced and facing the centre. (Facing the centre, a person’s left is the clockwise direction.)<br>${clues.map(c=>'• '+c.t).join('<br>')}<br><b>${stem}</b>`,ans,dis,
    steps:[`Fix one person’s seat to remove rotations, then place the people linked by "opposite" and "immediately left/right" clues.`,`Only one seating fits every clue. Clockwise from ${sol[0]}: ${sol.join(' → ')}.`,`Answer: ${ans}.`]});
}}
add(S,'circ6',3,'Circular arrangement',circMake(6,3));
add(S,'circ8',4,'Circular arrangement',circMake(7,4));

function floorMake(n,d){return g=>{
  const P=g.take(PEOPLE,n);let best=null;
  for(let attempt=0;attempt<6&&!best;attempt++){
    const sol=g.shuf(P);const fl=Object.fromEntries(sol.map((p,i)=>[p,i+1]));const all=perms(P).map(p=>Object.fromEntries(p.map((v,i)=>[v,i+1])));
    const cand=[];for(const x of P){cand.push({t:fl[x]%2?`${x} lives on an odd-numbered floor.`:`${x} lives on an even-numbered floor.`,f:q=>q[x]%2===fl[x]%2});if(fl[x]!==1&&fl[x]!==n)cand.push({t:`${x} lives neither on the top floor nor on the ground floor.`,f:q=>q[x]!==1&&q[x]!==n});if(g.f()<.2)cand.push({t:`${x} lives on floor ${fl[x]}.`,f:q=>q[x]===fl[x],fix:x})
      for(const y of P){if(x===y)continue;const dv=fl[x]-fl[y];if(dv===1)cand.push({t:`${x} lives immediately above ${y}.`,f:q=>q[x]-q[y]===1});if(dv>1)cand.push({t:`${x} lives somewhere above ${y}.`,f:q=>q[x]>q[y]});if(Math.abs(dv)>1&&x<y)cand.push({t:`Exactly ${Math.abs(dv)-1} floor${Math.abs(dv)-1>1?'s lie':' lies'} between ${x}’s and ${y}’s floors.`,f:q=>Math.abs(q[x]-q[y])===Math.abs(dv)})}}
    let clues=[],live=all;for(const c of g.shuf(cand)){const nx=live.filter(c.f);if(nx.length<live.length){clues.push(c);live=nx}if(live.length===1)break}
    if(live.length!==1)continue;
    for(let i=clues.length-1;i>=0;i--){const r=clues.filter((_,k)=>k!==i);if(all.filter(q=>r.every(c=>c.f(q))).length===1)clues=r}
    best={sol,fl,clues};
  }
  const {sol,fl,clues}=best;const qk=g.pick(['floor','above','between']);let stem,ans,dis;
  const fixed=new Set(clues.filter(c=>c.fix).map(c=>c.fix));
  if(qk==='floor'){let k,tries=0;do{k=g.int(2,n-1);tries++}while(fixed.has(sol[k-1])&&tries<20);ans=sol[k-1];stem=`Who lives on floor ${k}?`;dis=P.filter(p=>p!==ans).map(p=>W(p,`${p} lives on floor ${fl[p]}.`,'logic'))}
  else if(qk==='above'){const x=g.pick(sol.slice(0,n-1));ans=sol[fl[x]];stem=`Who lives immediately above ${x}?`;dis=P.filter(p=>p!==ans&&p!==x).map(p=>W(p,fl[p]===fl[x]-1?`${p} lives immediately below ${x}.`:`${p} lives on floor ${fl[p]}; ${x} is on floor ${fl[x]}.`,fl[p]===fl[x]-1?'misread':'logic'))}
  else{const [x,y]=g.take(P,2);const v=Math.abs(fl[x]-fl[y])-1;ans=String(v);stem=`How many people live between ${x} and ${y}?`;dis=[0,1,2,3,4,5].filter(k=>k!==v).map(k=>W(String(k),k===v+1?'Included one of the two people.':'Does not match the final arrangement.',k===v+1?'calc':'logic'))}
  return Q(g,{d,topic:'Floor puzzle',stem:`${n} people — ${P.slice().sort().join(', ')} — each live on a different floor of a ${n}-storey building (floor 1 is the lowest, floor ${n} the top).<br>${clues.map(c=>'• '+c.t).join('<br>')}<br><b>${stem}</b>`,ans,dis,
    steps:[`Start with fixed floors and "immediately above" pairs, then use gaps and odd/even clues to place the rest.`,`Only one arrangement fits every clue (floor 1 → ${n}): ${sol.join(', ')}.`,`Answer: ${ans}.`]});
}}
add(S,'floor5',2,'Floor puzzle',floorMake(5,2));
add(S,'floor6',3,'Floor puzzle',floorMake(6,3));
add(S,'floor7',4,'Floor puzzle',floorMake(7,4));
})();
