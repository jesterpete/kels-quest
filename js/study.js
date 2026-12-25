// Study area: notes and every question with its answer. Reading here never changes marks or XP.
import {WORLDS} from './scene.js';import {sfx} from './audio.js';import {save,persist} from './store.js';import * as R from './logic.js';import {placeOf,runOf,dropRun,lastPlace,follow,goTo} from './place.js';
import {both,choice,figure,tex,L,esc} from './text.js';
import {$,$$,ui,go,SUBS,SN,seg,ic,head,show,explainHTML,repBtn,picks,ords,zoom} from './ui.js';
let notes=null,index=null,word='',y=0;const st=()=>save.study||(save.study={g:'all',s:'math'});
const load=async()=>{if(!notes)try{const r=await fetch('data/notes.json',{cache:'no-cache'});if(!r.ok)throw 0;notes=new Map((await r.json()).map(n=>[n.p?'p'+n.p:n.s+'/'+n.t,n]))}catch{return new Map()}return notes};
const grades=()=>['all',...new Set(ui.QS.map(q=>q.g))].sort((a,b)=>a==='all'?-1:b==='all'?1:a-b);
const pool=(s,t)=>ui.QS.filter(q=>q.s===s&&(st().g==='all'||q.g===st().g)&&(!t||q.t===t)).sort((a,b)=>a.g-b.g);
const chip=(k,v,t,on)=>`<button class="chip px" data-${k}="${v}" aria-pressed="${on}">${t}</button>`;
const gradeRow=()=>`<div class="chips" role="group" aria-label="Grade">${grades().map(g=>chip('g',g,g==='all'?'All':'Gr '+g,st().g===g)).join('')}</div>`;
const onGrade=f=>$$('[data-g]').forEach(b=>b.onclick=()=>{st().g=b.dataset.g==='all'?'all':+b.dataset.g;persist();sfx('click');$$('[data-g]').forEach(x=>x.setAttribute('aria-pressed',x===b));f()});
/* ---------- list of topics + search ---------- */
export async function study(){const N=await load(),keep=y;y=0;
 show(`<div class="wrap">${head('Study')}<label class="find">${ic('book','#ffc94a',3)}<input id="sq" type="search" autocomplete="off" placeholder="Search / ស្វែងរក" aria-label="Search all questions" value="${esc(word)}"></label><div class="chips" role="group" aria-label="Sort by">${chip('m','topic','By topic',st().m!=='pack')}${chip('m','pack','By package',st().m==='pack')}</div>${gradeRow()}<div id="su"></div><div id="sl" class="menu"></div></div>`,{world:save.scr||'math',calm:true,music:'menu',back:()=>{word='';go.menu()},keys:go.arrows});
 const draw=()=>{const w=word.trim(),byP=st().m==='pack';$('#su').innerHTML=w||byP?'':`<div class="chips" role="group" aria-label="Subject">${SUBS.map(s=>chip('s',s,SN[s],st().s===s)).join('')}</div>`;$$('.chip[data-s]').forEach(b=>b.onclick=()=>{st().s=b.dataset.s;persist();sfx('click');draw()});
  if(w)return found(w);if(byP)return packs();const s=st().s,all=pool(s),ts=[...new Set(all.map(q=>q.t))].sort();$('#sl').className='menu';
  $('#sl').innerHTML=ts.map(t=>`<button class="item tp" data-t="${esc(t)}" style="--k:${WORLDS[s].main}"><i class="dot"></i><span><b>${esc(t)}</b><small>${N.has(s+'/'+t)?'Notes · ':''}${all.filter(q=>q.t===t).length} questions</small></span><span class="px ar">←</span></button>`).join('')||'<div class="box panel c">Nothing here yet.</div>';
  $$('[data-t]').forEach(b=>b.onclick=()=>{y=scrollY;sfx('select');topic(s,b.dataset.t)})};
 $$('[data-m]').forEach(b=>b.onclick=()=>{st().m=b.dataset.m;persist();sfx('click');$$('[data-m]').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()});onGrade(draw);let id;$('#sq').oninput=e=>{word=e.target.value;clearTimeout(id);id=setTimeout(()=>{if($('#sq'))draw()},180)};ui.relang=()=>{if(word.trim())draw()};draw();scrollTo(0,keep)}
const flat=t=>t.toLowerCase().replace(/\\(ce|text|mathrm)|[\u200b${}\\_^]/g,'');
function found(w){index||=ui.QS.map(q=>[q,flat([q.id,q.km,q.en,q.t,q.st,...q.c.flat()].join(' '))]);const ws=flat(w).split(/\s+/).filter(Boolean),g=st().g,r=ws.length?index.filter(([q,t])=>(g==='all'||q.g===g)&&ws.every(x=>t.includes(x))).map(x=>x[0]):[];
 $('#sl').className='';$('#sl').innerHTML=`<div class="row sp"><span class="px">${r.length} found</span>${r.length?seg():''}</div><div id="qs"></div>`;cards($('#qs'),r,new Set())}
// A line wider than its card: make it a little smaller, so nothing scrolls sideways.
const fit=(r,sel)=>$$(sel,r).forEach(e=>{for(let z=.94;e.scrollWidth>e.clientWidth+1&&z>=.55;z-=.06)e.style.zoom=z});
/* ---------- one topic ---------- */
let tab='notes';
export async function topic(s,t,back=study,here=false){const n=(await load()).get(s+'/'+t),open=new Set(),pl=placeOf('topic');if(here&&pl?.s===s&&pl.n===t)tab=pl.v;else here=false;if(!n)tab='qs';if(here&&tab==='qs'&&pl.q&&!pool(s,t).some(q=>q.id===pl.q))st().g='all';let all=false;
 show(`<div class="wrap">${head('Study')}<h2 class="tt">${esc(t)}</h2><div class="chips" role="group" aria-label="View">${chip('v','notes','Notes',0)}${chip('v','qs','Questions',0)}</div>${gradeRow()}<div class="row sp" id="tl"></div><div id="tb"></div><button class="btn px" id="pr">▶ Practise this topic</button></div>`,{world:s,calm:true,music:'menu',back,keys:go.arrows});
 const bar=()=>{$('#tl').innerHTML=seg()+(tab==='qs'?`<button class="btn alt px sa" aria-pressed="${all}">${all?'Hide answers':'Show answers'}</button>`:'');const b=$('.sa');if(b)b.onclick=()=>{all=!all;open.clear();sfx('click');draw()}};
 const draw=()=>{$$('[data-v]').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.v===tab);b.disabled=b.dataset.v==='notes'&&!n});bar();const el=$('#tb');if(tab==='notes'){el.innerHTML=noteHTML(n);fit(el,'li')}else cards(el,pool(s,t),open,all,false,at)};let at=here?pl.q:'';
 $$('[data-v]').forEach(b=>b.onclick=()=>{tab=b.dataset.v;sfx('click');draw()});onGrade(draw);ui.relang=draw;draw();if(at)goTo($('#tb'),at);at='';const f=follow($('#tb'),()=>({k:'topic',s,n:t,v:tab}));ui.leave=f.stop;f.now();
 $('#pr').onclick=()=>{sfx('select');go.quiz(s,R.pick(pool(s,t),10,save.rec),()=>topic(s,t,back,true))}}
function noteHTML(n){const g=n.p?'all':st().g,lang=save.set.lang,one=i=>i.t?`<div class="tw"><table>${i.t.map((r,k)=>`<tr>${r.map(c=>{const p=c.split(/\n|\s\/\s/),v=p.length<2||lang==='both'?p:lang==='km'?[p[0]]:p.slice(1);return`<t${k?'d':'h'}>${v.map(tex).join('<br>')}</t${k?'d':'h'}>`}).join('')}</tr>`).join('')}</table></div>`:
  `<li class="${i.w?'mk':''}">${i.w?`<span class="px">Mistake</span>`:''}${lang==='en'&&i.f?`<div class="t-en">${tex(i.f)}</div>`:''}${i.k===i.e?`<div class="t-en">${tex(i.e)}</div>`:both(i.k,i.e)}</li>`;
 return(n.idea?`<section class="box idea">${both(n.idea[0],n.idea[1])}</section>`:'')+(Object.keys(n.g).filter(k=>g==='all'||+k===g).map(k=>`<section class="box q nt"><h3 class="px">${n.p?SN[k]:'Grade '+k}</h3>${n.g[k].map(x=>`${x.h?`<h4>${lang==='km'?x.h[0]:lang==='en'?x.h[1]:x.h[0]===x.h[1]?x.h[0]:x.h.join(' · ')}</h4>`:''}${x.i.filter(i=>i.t).map(one).join('')}<ul>${x.i.filter(i=>!i.t).map(one).join('')}</ul>`).join('')}</section>`).join('')||'<div class="box panel c">No notes for this grade yet.</div>')}
/* ---------- packages: same order as the printed files (notes, then Day 1, 2, 3) ---------- */
const dayOf=q=>+(/-D(\d+)/.exec(q.id)?.[1]||1),numOf=q=>+(/-Q(\d+)/.exec(q.id)?.[1]||ui.QS.filter(x=>x.p===q.p).indexOf(q)+1),kh=n=>String(n).replace(/\d/g,x=>'០១២៣៤៥៦៧៨៩'[x]);
const inPack=p=>ui.QS.filter(q=>q.p===p).sort((a,b)=>dayOf(a)-dayOf(b)||numOf(a)-numOf(b));
function packs(){const g=st().g,ps=[...new Set(ui.QS.map(q=>q.p))].sort((a,b)=>a-b).map(p=>({p,l:inPack(p)})).filter(x=>g==='all'||x.l.some(q=>q.g===g));$('#sl').className='menu two';
 $('#sl').innerHTML=ps.map(({p,l})=>{const gs=[...new Set(l.map(q=>q.g))],w=whereIn(p);return`<button class="item tp" data-pk="${p}" style="--k:${{10:'#74e0b0',11:'#7cc7f0',12:'#ff93a3'}[gs[0]]||'#ffc94a'}"><i class="dot"></i><span><span class="px">Package ${p}</span><small><span lang="km">កញ្ចប់ទី${kh(p)}</span> · Grade ${gs.join(', ')} · ${l.length} questions</small>${w?`<small class="at">Stopped at: ${w}</small>`:''}</span><span class="px ar">←</span></button>`}).join('')||'<div class="box panel c">Nothing here yet.</div>';
 $$('[data-pk]').forEach(b=>b.onclick=()=>{y=scrollY;sfx('select');pack(+b.dataset.pk)})}
// The place in words, for the package list and the map.
export function whereIn(p){const x=placeOf('p'+p);if(!x)return'';if(x.v==='notes')return'Notes';const q=ui.byId.get(x.q);return'Day '+x.v+(q?' · Question '+numOf(q):'')}
// Opens where the player stopped. v: open this part (and the place in it, if they stopped there).
export async function pack(p,v){const pl=placeOf('p'+p);v??=pl?.v??'notes';let at=pl&&pl.v===v?pl.q:'';const n=(await load()).get('p'+p),l=inPack(p),days=[...new Set(l.map(dayOf))],open=new Set();let all=false;if(v==='notes'?!n:!days.includes(v))v=n?'notes':days[0];
 show(`<div class="wrap">${head('Package '+p)}<p class="c" style="color:var(--mist)"><span lang="km">កញ្ចប់ទី${kh(p)}</span> · Grade ${[...new Set(l.map(q=>q.g))].join(', ')}</p><div class="chips" role="group" aria-label="Part">${n?chip('v','notes','Notes',0):''}${days.map(d=>chip('v',d,'Day '+d,0)).join('')}</div><div class="row sp" id="tl"></div><div id="tb"></div><div class="two3"><button class="btn px" id="pr"></button><button class="btn alt px" id="pn" hidden>Start again</button></div></div>`,{world:'all',calm:true,music:'menu',back:study,keys:go.arrows});
 const draw=()=>{const nt=v==='notes',el=$('#tb');$$('[data-v]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===String(v)));$('#tl').innerHTML=seg()+(nt?'':`<button class="btn alt px sa" aria-pressed="${all}">${all?'Hide answers':'Show answers'}</button>`);const b=$('.sa');if(b)b.onclick=()=>{all=!all;open.clear();sfx('click');draw()};
  if(nt){look?.disconnect();el.innerHTML=noteHTML(n);fit(el,'li')}else cards(el,l.filter(q=>dayOf(q)===v),open,all,true,at);const r=!nt&&runOf(`p${p}-${v}`);$('#pr').textContent=nt?`Day ${days[0]} →`:r?(r.i<r.ids.length?`▶ Continue quiz ${r.i+1}/${r.ids.length}`:'▶ See quiz result'):'▶ Play this day as a quiz';$('#pn').hidden=!r};
 const to=x=>{v=x;all=false;draw();f.now()};$$('[data-v]').forEach(b=>b.onclick=()=>{sfx('click');to(b.dataset.v==='notes'?'notes':+b.dataset.v)});ui.relang=draw;draw();if(at)goTo($('#tb'),at);at='';const f=follow($('#tb'),()=>({k:'p'+p,v}));ui.leave=f.stop;f.now();
 const play=fresh=>{const d=v,k=`p${p}-${d}`,r=fresh?null:runOf(k);sfx('select');if(fresh)dropRun(k);go.quiz('all',r?r.ids.map(id=>ui.byId.get(id)):l.filter(q=>dayOf(q)===d),()=>pack(p,d),k,r)};$('#pn').onclick=()=>play(true);
 $('#pr').onclick=()=>{if(v==='notes'){sfx('click');to(days[0]);scrollTo(0,0)}else play()}}
/* ---------- continue where the player stopped ---------- */
export function resume(menu){const L=lastPlace();if(!L)return null;const day=k=>k.slice(1).split('-').map(Number);
 if(L.run){const r=L.r,[p,d]=L.run==='x'?[]:day(L.run),n=Math.min(r.i+1,r.ids.length);return{s:`${p?`Package ${p} · Day ${d} quiz`:'Quiz'} · Question ${n} of ${r.ids.length}`,f:()=>go.quiz(r.s,r.ids.map(id=>ui.byId.get(id)),p?()=>pack(p,d):menu,L.run,r)}}
 if(L.pack)return{s:`Package ${L.pack} · ${whereIn(L.pack)}`,f:()=>{st().m='pack';pack(L.pack)}};
 const x=L.topic;return{s:`${esc(x.n)} (${SN[x.s]})`,f:()=>{st().m='topic';st().s=x.s;topic(x.s,x.n,study,true)}}}
/* ---------- question cards: tap to see the answer ---------- */
let look=null;
function cards(el,list,open,all=false,pack=false,upto=''){look?.disconnect();el.innerHTML='';if(!list.length){el.innerHTML='<div class="box panel c">No questions here.</div>';return}
 const shown=q=>open.has(q.id)!==all;let i=0,k0='';const end=document.createElement('div');end.className='more';el.append(end);
 const fill=(c,q)=>{const on=shown(q);if(on){ords[q.id]=[0,1,2,3];delete picks[q.id]}
  $('.cc',c).innerHTML=q.c.map((x,k)=>`<div class="${on?(k===q.a?'yes':'no'):''}"><span lang="km">${on&&k===q.a?'<span class="px">✓</span>':L[k]}</span><div>${choice(x)}</div></div>`).join('');const b=$('.rv',c);b.textContent=on?'Hide answer':'Show answer';b.setAttribute('aria-expanded',on);$('.xx',c).innerHTML=on?`<div class="ex2">${explainHTML(q)}</div>`:'';if(c.isConnected)fit(c,'.cc>div>div,.ex2 .t-km,.ex2 .t-en,.opt-a')};
 const add=()=>{for(const q of list.slice(i,i+=10)){const c=document.createElement('article');c.className='box q sc';c.dataset.q=q.id;if(pack&&(k0!==q.s)){k0=q.s;const h=document.createElement('h2');h.className='px sh';h.textContent=SN[q.s];h.style.color=WORLDS[q.s].main;end.before(h)}c.innerHTML=`<div class="meta mr"><span>${pack?'<b>Question '+numOf(q)+'</b>':`Grade ${q.g} · ${SN[q.s]}`} · ${esc(q.t)}</span>${repBtn(q)}</div>${both(q.km,q.en)}<div class="fg"></div><div class="cc"></div><button class="btn px rv"></button><div class="xx"></div>`;fill(c,q);
   c.onclick=e=>{if(e.target.closest('.fig,[data-copy],[data-rep],.ex2')||String(getSelection()))return;open.has(q.id)?open.delete(q.id):open.add(q.id);sfx('click');fill(c,q)};end.before(c);fit(c,':scope>.t-km,:scope>.t-en,.cc>div>div');
   if(q.f)figure(q).then(f=>{const h=$('.fg',c);h.innerHTML=f===null?'<div class="miss">The figure is missing.</div>':`<button class="fig" aria-label="Make the figure bigger">${f}</button>`;const b=$('.fig',h);if(b)b.onclick=()=>zoom(f)})}
  if(i>=list.length){look.disconnect();end.remove()}};
 look=new IntersectionObserver(e=>{if(!e[0].isIntersecting)return;add();if(end.isConnected){look.unobserve(end);look.observe(end)}},{rootMargin:'900px'});do add();while(upto&&end.isConnected&&!$$('article',el).some(c=>c.dataset.q===upto));if(end.isConnected)look.observe(end)}
