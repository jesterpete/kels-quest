// Where the player stopped. Reading place per package (synced), one topic, and unfinished quizzes (this device only).
// save.place = {p3:{v:'notes' or day, q:question id or 'n12' (12th note line), t}, topic:{s,n,v,q,t}}. save.runs = {'p3-1' or 'x': an unfinished quiz}.
import {ui,$$} from './ui.js';import {save,persist} from './store.js';
export const TOP=12;
export const placeOf=k=>save.place?.[k];
const hasPack=p=>ui.QS.some(q=>q.p===p);
// The unfinished quiz for a key, or null when it can no longer be continued.
export function runOf(k){const r=save.runs?.[k];if(!r||!Array.isArray(r.ids)||!Array.isArray(r.items)||!r.ids.every(id=>ui.byId.has(id)))return null;return r}
export const saveRun=(k,r)=>{(save.runs||={})[k]={...r,t:Date.now()}};
export const dropRun=k=>{if(save.runs)delete save.runs[k]};
// The newest place: {t, run:key} or {t, pack:number} or {t, topic:{...}}.
export function lastPlace(){const l=[];for(const k in save.runs||{}){const r=runOf(k);if(r)l.push({t:r.t,run:k,r})}
 for(const[k,x]of Object.entries(save.place||{}))if(k==='topic'){if(ui.QS.some(q=>q.s===x.s&&q.t===x.n))l.push({t:x.t,topic:x})}else if(hasPack(+k.slice(1)))l.push({t:x.t,pack:+k.slice(1),x});
 return l.sort((a,b)=>b.t-a.t)[0]||null}
// What the player is looking at in el: the first question or note line that is at least partly at the top of the screen.
const items=el=>$$('article[data-q]',el).length?$$('article[data-q]',el):$$('li,.tw',el);
function seen(el){const l=items(el),i=l.findIndex(e=>{const r=e.getBoundingClientRect();return r.top>=TOP-6||r.bottom>100}),e=l[i];return!e?'':e.dataset.q||'n'+i}
// Remembers the place while the player scrolls. get() gives {k, v, ...}. Returns {now, stop}.
export function follow(el,get){let id=0,old='';const now=()=>{clearTimeout(id);if(!el.isConnected||!items(el).length)return;const{k,...x}=get(),q=seen(el),s=JSON.stringify([k,x,q]);if(s===old)return;old=s;(save.place||={})[k]={...x,q,t:Date.now()};persist()},
 sc=()=>{clearTimeout(id);id=setTimeout(now,400)},hid=()=>{if(document.hidden)now()};addEventListener('scroll',sc,{passive:true});addEventListener('pagehide',now);document.addEventListener('visibilitychange',hid);
 return{now,stop(){now();removeEventListener('scroll',sc);removeEventListener('pagehide',now);document.removeEventListener('visibilitychange',hid)}}}
// Scrolls to a saved place and holds it while figures and fonts load, until the player touches the page.
export function goTo(el,q){const l=items(el),e=q?.[0]==='n'?l[+q.slice(1)]:l.find(x=>x.dataset.q===q);if(!e||e===l[0])return;const go=()=>e.isConnected?scrollTo(0,scrollY+e.getBoundingClientRect().top-TOP):end(),ro=new ResizeObserver(go),ev=['pointerdown','wheel','keydown','touchstart'];
 function end(){ro.disconnect();clearTimeout(id);ev.forEach(n=>removeEventListener(n,end,true))}const id=setTimeout(end,4000);ev.forEach(n=>addEventListener(n,end,{capture:true,passive:true}));ro.observe(el);go()}
