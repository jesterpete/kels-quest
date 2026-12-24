// Levels, streaks, badges and unlocks. Pure rules: everything is worked out from the save, nothing here touches a mark.
import {record,levelOf} from './logic.js';
export const dayKey=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const before=k=>{const[y,m,d]=k.split('-').map(Number);return dayKey(new Date(y,m-1,d-1,12))};
export function studied(s,today=dayKey()){const d=s.day;(s.days||={})[today]=1;if(d.last===today)return;d.n=d.last===before(today)?d.n+1:1;d.last=today;d.best=Math.max(d.best,d.n)}
export const streak=(s,today=dayKey())=>s.day.last===today||s.day.last===before(today)?s.day.n:0;
// One first answer, in any mode.
export function mark(s,id,ok,combo=0){const m=s.rec[id]?.m||0;record(s.rec,id,ok);s.rec[id].t=Date.now();s.answered++;if(ok)s.right++;if(ok&&m===1)s.cleared++;s.bestCombo=Math.max(s.bestCombo,combo);studied(s)}
const TITLES=[[1,'Krama Calf'],[3,'Field Scout'],[5,'Page Hunter'],[8,'Formula Runner'],[11,'Glitch Breaker'],[14,'Temple Guard'],[17,'Storm Rider'],[20,'Grand Scholar'],[25,'Cup Legend']];
export const titleOf=l=>TITLES.filter(t=>t[0]<=l).pop()[1];
export const nextTitle=l=>TITLES.find(t=>t[0]>l);
const beat=(s,k)=>[10,11,12].filter(g=>s.boss[k+g]).length,best=s=>Math.max(0,...s.exams.map(e=>e.ok));
export function subjectStats(s,qs){const o={};for(const q of qs){const e=o[q.s]||(o[q.s]={n:0,seen:0,right:0,tries:0,good:0}),r=s.rec[q.id];e.n++;if(r?.n){e.seen++;e.tries+=r.n;e.right+=r.r||0;if(r.r)e.good++}}return o}
const B=(id,ic,name,text,goal,get)=>({id,ic,name,text,goal,get});
export const BADGES=[
 B('q1','flame','First Spark','Finish 1 quiz',1,s=>s.quizzes),B('q10','flame','Warm Hooves','Finish 10 quizzes',10,s=>s.quizzes),B('q50','flame','Wildfire','Finish 50 quizzes',50,s=>s.quizzes),
 B('a100','book','Hundred Pages','Answer 100 questions',100,s=>s.answered),B('a500','book','Half a Library','Answer 500 questions',500,s=>s.answered),B('a1500','book','Living Library','Answer 1500 questions',1500,s=>s.answered),
 B('c5','star','On a Roll','Reach a combo of 5',5,s=>s.bestCombo),B('c10','star','Stampede','Reach a combo of 10',10,s=>s.bestCombo),B('c20','star','Untouchable','Reach a combo of 20',20,s=>s.bestCombo),
 B('p10','check','Clean Sheet','Get 100% in a quiz of 10 or more',1,s=>s.perfect),B('p20','check','Flawless','Get 100% in a quiz of 20 or more',1,s=>s.perfect20),B('s10','star','Gold Stamp','Earn rank S ten times',10,s=>s.sranks),
 B('d3','flame','Three Suns','Study 3 days in a row',3,s=>s.day.best),B('d7','flame','Full Week','Study 7 days in a row',7,s=>s.day.best),B('d30','flame','Iron Month','Study 30 days in a row',30,s=>s.day.best),
 B('m10','check','Second Chance','Clear 10 mistakes',10,s=>s.cleared),B('m50','check','No Regrets','Clear 50 mistakes',50,s=>s.cleared),
 ...[['math','Angle Breaker','Polygrath'],['bio','Weed Puller','Mossmaw'],['chem','Cool Head','Vitriox'],['phys','Grounded','Gravolt'],['final','The Last Page','Nullarch']].map(([k,n,b])=>B('b'+k,'skull',n,`Beat ${b} in grades 10, 11 and 12`,3,s=>beat(s,k))),
 B('e1','cup','Cup Rookie','Finish a Cup Exam',1,s=>s.exams.length),B('e40','cup','Halfway There','Score 40 in a Cup Exam',40,best),B('e60','cup','Podium Pace','Score 60 in a Cup Exam',60,best),B('e72','cup','Cup Ready','Score 72 in a Cup Exam',72,best),
 ...[['math','Temple Mapped'],['bio','Forest Mapped'],['chem','Works Mapped'],['phys','Orbit Mapped']].map(([k,n])=>B('w'+k,'all',n,`See every ${({math:'Math',bio:'Biology',chem:'Chemistry',phys:'Physics'})[k]} question`,c=>c.sub[k]?.n||1,(s,c)=>c.sub[k]?.seen||0))];
const lv=n=>[`Reach level ${n}`,s=>levelOf(s.xp)>=n],kill=(k,n)=>[`Beat ${n} once`,s=>beat(s,k)>0];
const good=(k,n)=>[`Get ${n} ${({bio:'Biology',chem:'Chemistry',phys:'Physics'})[k]} questions right`,(s,c)=>(c.sub[k]?.good||0)>=n];
const U=(kind,id,name,[text,test])=>({kind,id,name,text,test}),free=['Yours from the start',()=>true];
export const UNLOCKS=[
 U('skin','koup','Koup',free),U('skin','scholar','Scholar',lv(3)),U('skin','forest','Moss Coat',kill('bio','Mossmaw')),U('skin','ember','Ember Coat',kill('chem','Vitriox')),U('skin','storm','Storm Coat',kill('phys','Gravolt')),U('skin','cap','Graduate',['Finish a Cup Exam',s=>s.exams.length>0]),U('skin','ghost','Moon Spirit',['Study 7 days in a row',s=>s.day.best>=7]),U('skin','gold','Golden King',kill('final','Nullarch')),
 U('theme','dusk','Dusk',free),U('theme','lotus','Lotus',lv(4)),U('theme','jungle','Jungle',lv(6)),U('theme','lava','Lava',lv(8)),U('theme','ocean','Ocean',lv(10)),U('theme','royal','Royal',kill('math','Polygrath')),
 U('scr','math','Angle Temple',free),U('scr','bio','Flooded Forest',good('bio',30)),U('scr','chem','Ember Works',good('chem',30)),U('scr','phys','Storm Orbit',good('phys',30)),U('scr','final','The Last Page',kill('final','Nullarch'))];
export const goalOf=(b,c)=>typeof b.goal==='function'?b.goal(c):b.goal;
// Gives anything newly earned. Once earned it stays earned.
export function claim(s,qs){const c={sub:subjectStats(s,qs)},out=[];for(const b of BADGES)if(!s.got[b.id]&&b.get(s,c)>=goalOf(b,c)){s.got[b.id]=dayKey();out.push({head:'New badge!',name:b.name+' · '+b.text,ic:b.ic})}
 for(const u of UNLOCKS){const k=u.kind+':'+u.id;if(!s.open[k]&&u.test(s,c)){s.open[k]=1;if(u.test!==free[1])out.push({head:({skin:'New avatar!',theme:'New colors!',scr:'New title screen!'})[u.kind],name:u.name+' · choose it in Profile',ic:'star'})}}return out}
/* ---------- Daily quests: worked out from today's answers, so every device agrees ---------- */
export const QUEST_XP=30;const seed=s=>[...s].reduce((h,c)=>Math.imul(h^c.charCodeAt(0),16777619)>>>0,2166136261);
export function quests(s,qs,today=dayKey()){let all=0,right=0,old=0,hard=0,miss=0;const sub=new Set();
 for(const q of qs){const r=s.rec[q.id];if(!r?.n)continue;const back=r.n>(r.r||0);if(back)miss++;if(!r.t||dayKey(new Date(r.t))!==today)continue;all++;sub.add(q.s);if(r.m<2){right++;if(back)old++;if(q.d>=6)hard++}}
 const P={right:['Get 10 questions right',10,right],subs:['Play all four worlds',4,sub.size],hard:['Get 5 hard questions right',5,hard],old:['Get 3 old mistakes right',3,old]};
 let ks=Object.keys(P),h=seed(today);const a=ks.splice(h%4,1)[0],b=ks.splice((h>>>4)%3,1)[0];let two=[a,b].map(k=>k==='old'&&miss<3?ks.find(x=>x!=='old'):k);
 return[['all',['Answer 15 questions',15,all]],...two.map(k=>[k,P[k]])].map(([k,[text,goal,n]])=>({key:`q:${today}:${k}`,text,goal,n:Math.min(goal,n),done:!!s.got[`q:${today}:${k}`]||n>=goal}))}
export function claimQuests(s,qs,today=dayKey()){const out=[];for(const q of quests(s,qs,today))if(q.done&&!s.got[q.key]){s.got[q.key]=today;s.xp+=QUEST_XP;out.push({head:'Quest done!',name:`${q.text} · +${QUEST_XP} XP`,ic:'star'})}return out}
