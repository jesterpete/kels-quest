// Pure rules: picking questions, marks, XP. No page code here, so it can be tested alone.
export const shuffle=(a,r=Math.random)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
export const poolOf=(qs,grade,subject)=>qs.filter(q=>(grade==='all'||q.g===grade)&&(subject==='all'||q.s===subject));
// rec[id]={n:times seen, m:misses still to clear}. Missed ones may take up to a quarter of the quiz. The rest: least seen first.
export function pick(pool,n,rec,r=Math.random){n=Math.min(n,pool.length);const missed=shuffle(pool.filter(q=>rec[q.id]?.m>0),r).slice(0,Math.ceil(n/4)),ids=new Set(missed.map(q=>q.id));
 const rest=shuffle(pool.filter(q=>!ids.has(q.id)),r).sort((a,b)=>(rec[a.id]?.n||0)-(rec[b.id]?.n||0));return shuffle([...missed,...rest.slice(0,n-missed.length)],r)}
export const order=(q,r=Math.random)=>q.fix?[0,1,2,3]:shuffle([0,1,2,3],r);
export function record(rec,id,first){const o=rec[id]||(rec[id]={n:0,m:0,r:0});o.n++;if(first){o.r++;o.m=Math.max(0,o.m-1)}else o.m=2;return o}
export const mult=c=>c>=10?3:c>=5?2:c>=3?1.5:1;
export const xpFirst=(d,combo)=>Math.round((10+d*2)*mult(combo));export const XP_RETRY=3;
export const rank=p=>p>=90?'S':p>=80?'A':p>=65?'B':p>=50?'C':'D';
export const levelOf=xp=>Math.floor((1+Math.sqrt(1+xp/12.5))/2);export const xpAt=l=>50*l*(l-1);
export function summary(items){const g=k=>{const o={};for(const i of items){const e=o[i.q[k]]||(o[i.q[k]]={ok:0,n:0});e.n++;if(i.first)e.ok++}return o};let c=0,best=0;for(const i of items){c=i.first?c+1:0;best=Math.max(best,c)}
 const ok=items.filter(i=>i.first).length,pct=items.length?Math.round(ok/items.length*100):0;return{ok,n:items.length,pct,rank:rank(items.length?ok/items.length*100:0),best,bySubject:g('s'),byTopic:items.reduce((o,i)=>{const k=i.q.s+'|'+i.q.t,e=o[k]||(o[k]={ok:0,n:0});e.n++;if(i.first)e.ok++;return o},{})}}

/* ---------- Cup Exam ---------- */
export const EXAM={per:20,ms:90*60e3,subs:['math','bio','chem','phys']};
export const examGaps=qs=>EXAM.subs.map(s=>[s,qs.filter(q=>q.s===s).length]).filter(([,n])=>n<EXAM.per);
// 20 per subject, grades shared out evenly, least seen first.
export function examPick(qs,rec,r=Math.random){return EXAM.subs.flatMap(s=>{const pool=qs.filter(q=>q.s===s),gs=shuffle([...new Set(pool.map(q=>q.g))],r),by=new Map(gs.map(g=>[g,shuffle(pool.filter(q=>q.g===g),r).sort((a,b)=>(rec[a.id]?.n||0)-(rec[b.id]?.n||0))])),out=[];while(out.length<EXAM.per&&gs.some(g=>by.get(g).length))for(const g of gs)if(out.length<EXAM.per&&by.get(g).length)out.push(by.get(g).shift());return shuffle(out,r)})}
export function examScore(items){const by={};let ok=0,blank=0;for(const i of items){const e=by[i.s]||(by[i.s]={ok:0,n:0,ms:0});e.n++;e.ms+=i.ms||0;if(i.ok){e.ok++;ok++}if(i.pick==null)blank++}return{ok,n:items.length,blank,by,pct:items.length?ok/items.length*100:0}}
/* ---------- Boss Fight ---------- */
export const bossStats=(k,g)=>{const t=Math.max(0,Math.min(2,g-10)),f=k==='final';return{hp:Math.round([120,170,220][t]*(f?1.5:1)),hearts:[5,4,3][t]+(f?1:0),bonus:[50,75,100][t]*(f?2:1)}};
export const bossDamage=(d,combo)=>Math.round((10+d*2)*mult(combo));
export const bossPool=(qs,k,g)=>poolOf(qs,g,k==='final'?'all':k);
export const bossReady=(qs,k,g)=>{const p=bossPool(qs,k,g);return k==='final'?EXAM.subs.every(s=>p.filter(q=>q.s===s).length>=5):p.length>=10};
// Endless list: the final boss takes the four subjects in turn.
export function bossList(qs,k,g,rec,r=Math.random){const p=bossPool(qs,k,g);if(k!=='final')return pick(p,p.length,rec,r).sort((a,b)=>(rec[a.id]?.n||0)-(rec[b.id]?.n||0));const c=shuffle(EXAM.subs,r).map(s=>shuffle(p.filter(q=>q.s===s),r).sort((a,b)=>(rec[a.id]?.n||0)-(rec[b.id]?.n||0))),o=[];for(let i=0;c.some(x=>i<x.length);i++)for(const x of c)if(x[i])o.push(x[i]);return o}

/* ---------- Weak topics ---------- */
// How well each topic is known now. Right = 1, missed = 0, missed then right once = a half. So clearing mistakes lifts a topic.
// Fewer than MIN answers says too little to rank. The +1/+2 keeps a topic with few answers from jumping to the top or bottom.
export const MIN=5;
export function topicStats(qs,rec){const m=new Map();for(const q of qs){const k=q.s+'|'+q.t;let e=m.get(k);if(!e)m.set(k,e={s:q.s,t:q.t,n:0,seen:0,known:0,miss:0});e.n++;const r=rec[q.id];if(!r?.n)continue;e.seen++;e.known+=r.m>1?0:r.m===1?.5:1;if(r.m>0)e.miss++}
 const a=[...m.values()];for(const e of a){e.pct=e.seen?Math.round(e.known/e.seen*100):0;e.score=(e.known+1)/(e.seen+2)}
 return{ranked:a.filter(e=>e.seen>=Math.min(MIN,e.n)).sort((x,y)=>x.score-y.score||y.miss-x.miss||x.t.localeCompare(y.t)),few:a.filter(e=>e.seen<Math.min(MIN,e.n)).sort((x,y)=>y.seen-x.seen||x.s.localeCompare(y.s)||x.t.localeCompare(y.t))}}
// n questions shared between the weakest topics, the weakest getting the most.
export function weakPick(qs,topics,n,rec,r=Math.random){const out=[];topics.forEach((e,i)=>{const left=n-out.length,k=Math.ceil(left/(topics.length-i));out.push(...pick(qs.filter(q=>q.s===e.s&&q.t===e.t),k,rec,r))});return shuffle(out,r)}
