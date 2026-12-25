// Joining progress from several devices. Pure rules, no page code.
// Each device keeps one "share": only what was earned on it. Totals = the sum of the shares, so no device can overwrite another.
export const COUNT=['xp','quizzes','answered','right','perfect','perfect20','sranks','cleared'];
const part=v=>v&&typeof v==='object'?Object.fromEntries(Object.entries(v).filter(([k])=>/^[a-z]+$/.test(k)).map(([k,x])=>[k,num(x)])):num(v);
const num=v=>Number.isFinite(+v)&&+v>0?+v:0,date=k=>/^\d{4}-\d\d-\d\d$/.test(k),plus=(k,d)=>{const[y,m,a]=k.split('-').map(Number),t=new Date(Date.UTC(y,m-1,a+d));return t.toISOString().slice(0,10)};
const run=(ds,k)=>{let n=0;while(ds[k]){n++;k=plus(k,-1)}return n};
export const empty=()=>({c:{},rec:{},boss:{},exams:{},got:{},open:{},days:{},place:{},combo:0,streak:0,look:null});
// The days a save knows about (older saves only kept the last day and the length of the run).
export function daysOf(s){const o={...s.days};if(date(s.day.last))for(let i=0;i<Math.min(s.day.n,400);i++)o[plus(s.day.last,-i)]=1;return o}
// Untrusted stored data -> a clean share.
export function clean(d){const o=empty();d=d||{};for(const k of COUNT)o.c[k]=num(d.c?.[k]);for(const[id,r]of Object.entries(d.rec||{}))if(Array.isArray(r))o.rec[id]=r.slice(0,4).map(num);for(const[k,b]of Object.entries(d.boss||{}))o.boss[k]={n:num(b?.n),best:num(b?.best)};
 for(const[k,e]of Object.entries(d.exams||{}))if(e&&num(e.d)&&num(e.n))o.exams[k]={by:Object.fromEntries(Object.entries(e.by||{}).filter(([k])=>/^[a-z]+$/.test(k)).map(([k,v])=>[k,part(v)])),auto:!!e.auto,...(Array.isArray(e.items)&&{items:e.items.filter(i=>Array.isArray(i)&&typeof i[0]==='string').map(i=>[i[0],Number.isInteger(i[1])?i[1]:null,num(i[2])])}),d:num(e.d),ok:num(e.ok),n:num(e.n),blank:num(e.blank),used:num(e.used),xp:num(e.xp)};
 for(const[k,v]of Object.entries(d.got||{}))if(date(v))o.got[k]=v;for(const k of Object.keys(d.open||{}))o.open[k]=1;for(const k of Object.keys(d.days||{}))if(date(k))o.days[k]=1;o.combo=num(d.combo);o.streak=num(d.streak);if(d.look&&num(d.look.t))o.look={skin:String(d.look.skin),theme:String(d.look.theme),scr:String(d.look.scr),t:num(d.look.t)};
 for(const[k,x]of Object.entries(d.place||{}))if((k==='topic'||/^p\d+$/.test(k))&&x&&num(x.t)&&(k!=='topic'||typeof x.s==='string'&&typeof x.n==='string'))o.place[k]={...(k==='topic'&&{s:x.s,n:x.n}),v:Number.isInteger(x.v)?x.v:x.v==='qs'?'qs':'notes',q:String(x.q||'').slice(0,40),t:num(x.t)};return o}
const soft=(o,a)=>{for(const k in a.got)if(!o.got[k]||a.got[k]<o.got[k])o.got[k]=a.got[k];Object.assign(o.open,a.open);Object.assign(o.days,a.days);for(const k in a.place)if(!o.place[k]||a.place[k].t>o.place[k].t)o.place[k]=a.place[k];o.combo=Math.max(o.combo,a.combo);o.streak=Math.max(o.streak,a.streak);if(a.look&&(!o.look||a.look.t>o.look.t))o.look=a.look;for(const k in a.exams)if(!o.exams[k]||a.exams[k].items)o.exams[k]=a.exams[k]};
// m = times still to get right, t = when it was last answered. The latest answer decides.
const newer=(a,b)=>!b||a[3]>b[3]||a[3]===b[3]&&a[2]>=b[2]?[a[2],a[3]]:[b[2],b[3]];
const join=(f)=>(list)=>{const o=empty();for(const a of list){for(const k of COUNT)o.c[k]=f(o.c[k]||0,a.c[k]||0);for(const id in a.rec){const x=a.rec[id],y=o.rec[id];o.rec[id]=[f(y?.[0]||0,x[0]),f(y?.[1]||0,x[1]),...newer(x,y)]}for(const k in a.boss){const x=a.boss[k],y=o.boss[k]||{n:0,best:0};o.boss[k]={n:f(y.n,x.n),best:Math.max(y.best,x.best)}}soft(o,a)}return o};
export const add=join((a,b)=>a+b);          // different devices
export const same=join(Math.max);           // two copies of one device's share: a share only grows
// This device's share = the save minus what came from the others.
export function share(s,F){const o=empty(),d=(a,b)=>Math.max(0,(a||0)-(b||0));for(const k of COUNT)o.c[k]=d(s[k],F.c[k]);
 for(const id in s.rec){const r=s.rec[id],f=F.rec[id]||[0,0],n=d(r.n,f[0]);if(n)o.rec[id]=[n,d(r.r,f[1]),r.m||0,r.t||0]}
 for(const k in s.boss){const n=d(s.boss[k].n,F.boss[k]?.n);if(n)o.boss[k]={n,best:s.boss[k].best||0}}
 for(const e of s.exams)if(!F.exams[e.d])o.exams[e.d]=e;o.got={...s.got};o.open={...s.open};o.place={...s.place};o.days=daysOf(s);o.combo=s.bestCombo;o.streak=s.day.best;if(s.lookT)o.look={skin:s.skin,theme:s.theme,scr:s.scr,t:s.lookT};return o}
// Writes the joined totals into the save.
export function fill(s,t){for(const k of COUNT)s[k]=t.c[k]||0;const rec={};for(const id in t.rec){const[n,r,m,w]=t.rec[id];rec[id]={n,m,r};if(w)rec[id].t=w}s.rec=rec;s.boss=structuredClone(t.boss);
 s.exams=Object.values(t.exams).sort((a,b)=>a.d-b.d).map(e=>({...e}));s.exams.slice(0,-10).forEach(e=>delete e.items);s.got={...t.got};s.open={...t.open};s.place={...t.place};s.bestCombo=t.combo;s.days={...t.days};
 const ds=Object.keys(t.days).sort(),last=ds.at(-1)||'';let best=t.streak;for(const k of ds)if(!t.days[plus(k,1)])best=Math.max(best,run(t.days,k));s.day={last,n:last?run(t.days,last):0,best};
 if(t.look&&t.look.t>(s.lookT||0)&&['skin','theme','scr'].every(k=>t.open[k+':'+t.look[k]])){s.skin=t.look.skin;s.theme=t.look.theme;s.scr=t.look.scr;s.lookT=t.look.t}return s}
