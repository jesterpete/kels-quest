import {C,makeHero,makeFoes,hero,foesOf,BOSSES,boss} from './art.js';
import {WORLDS,drawWorld,startBg} from './scene.js';
import {burst,confetti,fly,shake,skip} from './fx.js';
import {unlock,sfx,apply} from './audio.js';
import {save,persist,applyVol} from './store.js';
import * as R from './logic.js';
import * as P from './progress.js';
import {esc} from './text.js';
import {Arena} from './arena.js';
import {$,$$,app,modal,SUBS,SN,ui,go,home,time,seg,ic,muteBtn,head,show,calm,mute,explainHTML,picks,ords,qHTML,putFig,relangQ,markOpts,dialog,line,answers,countUp} from './ui.js';
import {award,levelScene,profile} from './profile.js';
import {examMenu,examState,examResume} from './exam.js';
import {bossMenu} from './boss.js';
import {study} from './study.js';
import {weak,weakest} from './weak.js';
import './report.js';
import {exportFile,readBackup} from './backup.js';
import {sync,startSync,canRestore,text as syncText} from './sync.js';
const QS=ui.QS;
const days=()=>Math.ceil((new Date(2027,1,21)-Date.now())/864e5);
/* ---------- title ---------- */
function title(){const d=days();show(`<div class="title" data-go><h1 class="logo px"><span>KEL'S</span><span>QUEST</span></h1><div class="press"><div class="tag px">${d>0?d+' days to the cup':d>-1?'Cup day! Good luck!':'Linker Scientia Cup'}</div><button class="btn start px">▶ START</button></div></div>`,
 {world:home(),music:'menu',focus:'.start',after:(g,W,H,gy,t)=>{const s=W>250?2:1,x=Math.round(W*.5-16*s);g.imageSmoothingEnabled=false;const im=save.set.calm?hero.idle[0]:hero.run[(t*9|0)%4];g.fillStyle='rgba(20,15,38,.45)';g.fillRect(x+7*s,gy+1,18*s,2);g.drawImage(im,x,gy-24*s+s,32*s,28*s);
  if(!save.set.calm)for(let i=0;i<3;i++){const f=foesOf(home())[i];const fx=Math.round(W*.5-(46+i*26)*s);g.drawImage(f.idle[(t*5+i|0)%4],fx,gy-21*s-(Math.abs(Math.sin(t*6+i))*3|0),24*s,24*s)}}});
 $('[data-go]').onclick=()=>{unlock();sfx('select');menu()}}
/* ---------- menus ---------- */
function menu(){const ex=examState();if(ex?.over)return examResume();const grades=[...new Set([10,11,12,...QS.map(q=>q.g)])].sort((a,b)=>a-b),col=[C.mint,C.sky,C.pink];
 const it=(a,i,c,t,km,sub,off,cls='')=>`<button class="item ${cls}" data-a="${a}" ${off?'disabled':''}>${ic(off?'lock':i,off?'#8d86ac':c,4)}<span><span class="px">${t}</span><small>${km?`<span lang="km">${km}</span> · `:''}${sub}</small></span><span class="px ar">◀</span></button>`.replace('◀','←');
 const lv=R.levelOf(save.xp),a=R.xpAt(lv),b=R.xpAt(lv+1),nb=Object.keys(save.boss).length,nm=missed('all').length,sk=P.streak(save),wk=weakest();
 show(`<div class="wrap">${head('Choose your quest')}<div class="box panel row"><span class="px" style="color:var(--gold)">LV ${lv}</span><div class="bar"><i style="width:${(save.xp-a)/(b-a)*100}%"></i></div><span class="px">${save.xp-a}/${b-a} XP</span></div>
 <div class="menu">${it('all','all',C.gold,'All grades','ថ្នាក់ទី ១០–១២',QS.length+' questions',!QS.length,'hot')}${grades.map((g,i)=>{const n=QS.filter(q=>q.g===g).length;return it('g'+g,'flame',col[i%3],'Grade '+g,'ថ្នាក់ទី '+String(g).replace(/\d/g,x=>'០១២៣៤៥៦៧៨៩'[x]),n?n+' questions':'Coming soon',!n)}).join('')}</div>
 <div class="menu">${it('study','book',C.sky,'Study','រៀន','Notes, questions and answers',!QS.length)}</div>
 <div class="menu two">${it('boss','skull',C.red,'Boss fight','',nb?nb+' beaten':'Five bosses are waiting',0)}${it('cup','clock',C.gold,'Cup exam','',ex?`In progress · ${time(ex.left)} left`:'80 questions · 90 minutes',0,ex?'hot':'')}${it('rev','flag',C.mint,'Review mistakes','',nm?nm+' to clear':'Nothing to clear',0)}${it('weak','grid',C.pink,'Weak topics','',wk?`Weakest: ${esc(wk.t)} (${SN[wk.s]})`:'Find what to study next',!QS.length)}${it('prof','star',C.sky,'Profile','',`${P.titleOf(lv)}${sk?` · ${sk}-day streak`:''}`,0)}${it('set','sound',C.mist,'Settings','','Sound, language, motion',0)}</div></div>`,{world:home(),music:'menu',back:title,keys:arrows,fresh:menu});
 $$('[data-a]').forEach(b=>b.onclick=()=>{sfx('select');const a=b.dataset.a;if(a==='all')subjects('all');else if(a[0]==='g')subjects(+a.slice(1));else({set:settings,boss:bossMenu,cup:examMenu,rev:review,prof:profile,study,weak})[a]()});award()}
const missed=s=>R.poolOf(QS,'all',s).filter(q=>save.rec[q.id]?.m>0);
function subjects(g){const pl=k=>R.poolOf(QS,g,k),card=k=>{const n=pl(k).length,w=WORLDS[k],seen=pl(k).filter(q=>save.rec[q.id]?.n).length;return`<button class="world" style="--c:${w.main}" data-s="${k}" ${n?'':'disabled'}><canvas class="wv" data-w="${k}" width="124" height="44"></canvas><span class="lab"><span><b class="px">${w.en}</b> <span lang="km">${w.km}</span></span><span class="px">${n?`${seen}/${n}`:'Coming soon'}</span></span></button>`};
 show(`<div class="wrap">${head(g==='all'?'All grades':'Grade '+g)}<div class="menu two">${SUBS.map(card).join('')}</div><div class="menu">${card('all')}</div><p class="c" style="color:var(--mist);text-shadow:0 2px 0 var(--ink)">The numbers show how many questions you have seen.</p></div>`,{world:home(),music:'menu',back:menu,keys:arrows});
 $$('canvas.wv').forEach((c,i)=>{const W=c.width=Math.ceil(c.parentElement.clientWidth/3)||124;c.height=42;const x=c.getContext('2d'),k=c.dataset.w,gy=drawWorld(x,W,42,i*3+2,{world:k==='all'?'all':k,scroll:i*31});});
 $$('[data-s]').forEach(b=>b.onclick=()=>{sfx('select');setup(g,b.dataset.s)})}
let lastN=10;
function setup(g,s){const pool=R.poolOf(QS,g,s),w=WORLDS[s];const nm=pool.filter(q=>save.rec[q.id]?.m>0).length;
 show(`<div class="wrap">${head(w.name)}<div class="arena" style="height:150px"><canvas></canvas></div><div class="box panel"><div class="row sp"><span class="px">${g==='all'?'All grades':'Grade '+g} · ${w.en}</span><span>${pool.length} questions${nm?` · ${nm} missed to clear`:''}</span></div></div>
 <h2 class="px c" style="font-weight:400;text-shadow:0 4px 0 var(--ink)">How many questions?</h2><div class="pick">${[10,20,40].map(n=>`<button class="btn alt px" data-n="${n}" aria-pressed="${n===lastN}">${n}</button>`).join('')}</div><p class="note" id="nt" hidden></p><button class="btn px s24" id="go" style="padding:20px 20px 28px">▶ GO!</button></div>`,{world:s,music:'menu',back:()=>subjects(g),focus:'#go',keys:e=>{if(e.key==='Enter'&&!e.target.closest?.('button')){start();return true}return arrows(e)}});
 ui.arena=new Arena($('.arena canvas'),s);ui.arena.set('idle');
 const upd=()=>{$$('[data-n]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.n===lastN));const t=$('#nt');t.hidden=pool.length>=lastN;t.textContent=`There are only ${pool.length} questions here, so this quiz will have ${pool.length}.`};upd();
 $$('[data-n]').forEach(b=>b.onclick=()=>{lastN=+b.dataset.n;sfx('click');upd()});const start=()=>{sfx('select');quiz(s,R.pick(pool,lastN,save.rec),()=>setup(g,s))};$('#go').onclick=start}
function arrows(e){const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(!d)return;const b=$$('button:not(:disabled)',app).filter(x=>!x.matches('[data-back],[data-mute]')),i=b.indexOf(document.activeElement);const n=b[(i+d+b.length)%b.length]||b[0];n.focus();sfx('move');return true}
/* ---------- review mistakes ---------- */
let revS='all';
function review(){if(!missed(revS).length)revS='all';const n=missed(revS).length;show(`<div class="wrap">${head('Review mistakes')}${missed('all').length?`<div class="box panel"><p>A question leaves this list after you get it right on the first try <b>twice</b>.</p></div>
 <div class="menu two">${['all',...SUBS].map(k=>{const c=missed(k).length;return`<button class="item" data-r="${k}" aria-pressed="${revS===k}" ${c?'':'disabled'}>${ic(revS===k?'check':'book',WORLDS[k].main,4)}<span><span class="px">${k==='all'?'All subjects':SN[k]}</span><small>${c?c+' to clear':'All clear'}</small></span><span></span></button>`}).join('')}</div>
 <div class="pick">${[...new Set([10,20,n].map(x=>Math.min(x,n)))].map((x,i,a)=>`<button class="btn ${i===0?'':'alt'} px" data-n="${x}">${x===n&&(a.length>1||n<10)?'All '+x:x}</button>`).join('')}</div>`:`<div class="box panel c"><canvas id="hc" style="image-rendering:pixelated;width:128px"></canvas><p class="px" style="color:var(--mint);margin:10px 0">Nothing to clear!</p><p>Questions you miss in a quiz, boss fight or exam will wait for you here.</p></div>`}</div>`,{world:home(),music:'menu',back:menu,keys:arrows});
 const h=$('#hc');if(h){const c=hero.cheer[0];h.width=c.width;h.height=c.height;h.getContext('2d').drawImage(c,0,0)}
 $$('[data-r]').forEach(b=>b.onclick=()=>{revS=b.dataset.r;sfx('click');review()});$$('[data-n]').forEach(b=>b.onclick=()=>{sfx('select');quiz(revS,R.shuffle(missed(revS)).slice(0,+b.dataset.n),review)})}
/* ---------- settings ---------- */
function settings(){show(`<div class="wrap">${head('Settings')}<div class="box panel set"><label for="mv" class="px">Music</label><input id="mv" type="range" min="0" max="100" value="${save.set.music*100}"><label for="sv" class="px">Sounds</label><input id="sv" type="range" min="0" max="100" value="${save.set.sound*100}">
 <span class="px">Mute all</span><button class="btn alt px" id="mu" aria-pressed="${save.set.mute}">${save.set.mute?'On':'Off'}</button><span class="px">Language</span><span>${seg()}</span><span><span class="px">Reduced motion</span><br><small>No shaking, particles or moving background</small></span><button class="btn alt px" id="rm" aria-pressed="${save.set.calm}">${save.set.calm?'On':'Off'}</button><span><span class="px">Backup</span><br><small>Save your progress as a file</small></span><button class="btn alt px" id="bx">Export</button><span><span class="px">Restore</span><br><small>Add progress from a backup file</small></span><button class="btn alt px" id="bi">Import</button>${globalThis.kqInstall?`<span><span class="px">Install</span><br><small>Play from your home screen, even offline</small></span><button class="btn px" id="in">Install</button>`:''}<input type="file" id="bf" accept=".json,application/json" hidden></div>
 <p class="c" id="bm" role="status"></p>
 <p class="c" id="sy" style="color:var(--mist)">${syncText()}</p></div>`,{world:home(),music:'menu',back:menu});
 $('#mv').oninput=e=>{save.set.music=e.target.value/100;applyVol();apply();persist()};$('#sv').oninput=e=>{save.set.sound=e.target.value/100;applyVol();apply()};$('#sv').onchange=()=>{persist();sfx('correct',1)};
 $('#mu').onclick=()=>{mute();settings()};$('#rm').onclick=()=>{save.set.calm=!save.set.calm;persist();calm();sfx('click');settings()};
 const tell=t=>{const e=$('#bm');if(e)e.textContent=t};$('#bx').onclick=async()=>{sfx('click');tell('');tell(await exportFile())};const soon='Not connected to your Claude account yet. Try again in a moment.';if($('#in'))$('#in').onclick=async()=>{sfx('click');await globalThis.kqInstall?.();if($('#bm'))settings()};$('#bi').onclick=()=>{sfx('click');if(!canRestore())return tell(soon);$('#bf').click()};
 $('#bf').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;if(f.size>5e6)return tell("This is not a Kel's Quest backup file.");let b;try{b=readBackup(await f.text())}catch{return tell('Could not read this file.')}if(b.error)return tell(b.error);
  dialog('Restore progress?',`Backup from ${b.day}: ${b.seen} questions, ${b.xp} XP. It is added to what you have here. Nothing is removed.`,'Restore','Cancel',null,()=>{if(!canRestore())return tell(soon);const n=b.apply();makeHero(save.skin);document.body.dataset.theme=save.theme;settings();sfx('star');$('#bm').textContent=n?`Done. ${n} more questions restored.`:'Done. Your progress is up to date.'})}}
/* ---------- practice quiz ---------- */
function quiz(s,list,again){let i=0,combo=0,xp=0,arena;const items=[],lv0=R.levelOf(save.xp);let st;
 show(`<div class="wrap quiz"><div class="hud"><button class="btn alt sq px" data-back aria-label="Quit quiz">✗</button><div><div class="px" id="cnt"></div><div class="pips">${list.map(()=>'<i></i>').join('')}</div></div>${seg()}${muteBtn()}</div><div class="arena"><canvas></canvas><div class="combo px" id="cb" hidden></div><div class="xpn px" id="xp">0 XP</div></div><div id="body" style="display:contents"></div><div class="act" id="act"></div></div>`,
 {world:s,calm:true,music:'quiz',back:quit,keys:onKey});
 arena=ui.arena=new Arena($('.arena canvas'),s==='all'?list[0].s:s);
 function quit(){if(!items.length&&!st.tries.length)return again();sfx('click');dialog('Leave this quiz?','The questions you answered are saved, but you will not get a final score.','Keep playing','Leave',again)}
 function next(){if(i>=list.length)return end(s,items,xp,lv0,again);const q=list[i];st={q,ord:R.order(q),sel:null,tries:[],done:false,open:false};ords[q.id]=st.ord;if(s==='all')arena.world=q.s;if(i)arena.next();const w=WORLDS[q.s];app.style.setProperty('--w',w.main);app.style.setProperty('--wd',w.dark);render();scrollTo(0,0)}
 function hud(){$('#cnt').textContent=`${i+1}/${list.length}`;$$('.pips i').forEach((p,k)=>p.className=k<items.length?(items[k].first?'ok':'no'):k===i?'now':'')}
 function render(){const me=st;hud();$('#body').innerHTML=qHTML(st.q,st.ord);$$('.opt').forEach(b=>b.onclick=()=>select(+b.dataset.k));marks();acts();putFig(st.q,()=>st===me)}
 const marks=()=>markOpts(st.ord,{bad:st.tries,good:st.done?st.q.a:null,sel:st.sel,lock:st.done});
 function acts(){const a=$('#act');if(st.done){a.innerHTML=`<div class="msg good-t"><span class="px">${st.tries.length?'Got it!':combo>=10?'Unstoppable!':combo>=5?'Amazing!':combo>=3?'Great!':'Correct!'}</span><span class="kh" lang="km">${st.tries.length?'ត្រូវហើយ!':'ត្រឹមត្រូវ!'}</span></div><button class="btn alt px" id="xb">Explain</button><button class="btn ok px" id="nx">${i+1<list.length?'Next':'Results'} →</button>`;$('#xb').onclick=explain;$('#nx').onclick=fwd}
  else{a.innerHTML=`<div class="msg ${st.tries.length?'bad-t':''}">${st.tries.length?'<span class="px">Try again</span><span class="kh" lang="km">ព្យាយាមម្ដងទៀត</span>':'<span class="kh" lang="km">ជ្រើសរើសចម្លើយ រួចចុច CHECK</span>'}</div><button class="btn px" id="ck" ${st.sel===null?'disabled':''}>Check</button>`;$('#ck').onclick=check}}
 function select(k){if(st.done||st.tries.includes(st.ord[k]))return;st.sel=k;sfx('click');marks();const c=$('#ck');c?c.disabled=false:0}
 function check(){if(st.done||st.sel===null)return;const q=st.q,c=st.ord[st.sel],first=!st.tries.length;
  if(first){picks[q.id]=c;const ok=c===q.a;combo=ok?combo+1:0;P.mark(save,q.id,ok,combo);items.push({q,first:ok,pick:c});comboUI(ok)}
  if(c===q.a){st.done=true;const gain=first?R.xpFirst(q.d,combo):R.XP_RETRY;const l=R.levelOf(save.xp);xp+=gain;save.xp+=gain;$('#xp').textContent=xp+' XP';arena.hit();arena.say('+'+gain+' XP',first?C.gold:C.mist,1);
   if(first){sfx('correct',combo);const b=$$('.opt')[st.sel].getBoundingClientRect();burst(b.left+22,b.top+b.height/2,[C.mint,C.gold,C.cream],20+Math.min(30,combo*3));if(combo>=3)shake(.6);if([5,10,20].includes(combo))confetti(50)}else sfx('retry');
   if(R.levelOf(save.xp)>l){sfx('level');fly('LEVEL '+R.levelOf(save.xp)+'!',innerWidth/2,innerHeight*.4,C.mint,2);confetti(60)}}
  else{st.tries.push(c);st.sel=null;sfx('wrong');shake(1);arena.miss();if(first)arena.say('MISS',C.pink)}
  persist();hud();marks();acts()}
 function comboUI(ok){const b=$('#cb');b.hidden=combo<2;if(combo>=2){b.innerHTML=`${combo} combo${combo>2?' ×'+R.mult(combo):''}<span class="m"><i style="width:${Math.min(100,combo*10)}%"></i></span>`;b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')}}
 function explain(){st.open=!st.open;sfx('click');$('#ex').innerHTML=st.open?`<section class="box ex">${explainHTML(st.q)}</section>`:'';$('#xb').textContent=st.open?'Hide':'Explain';if(st.open)$('#ex').scrollIntoView({block:'center',behavior:save.set.calm?'auto':'smooth'})}
 function fwd(){skip();sfx('click');i++;next()}
 function onKey(e){if(modal.innerHTML)return;if('1234'.includes(e.key)&&e.key.length===1){select(+e.key-1);return true}if(e.key==='Enter'){if(document.activeElement?.closest?.('.hud,.ex,.fig,.rep'))return;st.done?fwd():check();return true}if(st.done&&e.key.toLowerCase()==='e'){explain();return true}}
 ui.relang=()=>{relangQ(st.q,st.ord);if(st.open)$('#ex').innerHTML=`<section class="box ex">${explainHTML(st.q)}</section>`};
 next()}
/* ---------- end screen ---------- */
function end(s,items,xp,lv0,again){const r=R.summary(items);save.quizzes++;if(r.pct===100&&r.n>=10){save.perfect++;if(r.n>=20)save.perfect20++}if(r.rank==='S'&&r.n>=10)save.sranks++;persist();const win=r.pct>=50,miss=items.filter(i=>!i.first),col={S:C.gold,A:C.mint,B:C.sky,C:C.amber,D:C.pink}[r.rank],lv=R.levelOf(save.xp);
 show(`<div class="wrap"><div class="top"><span style="width:56px"></span><h1 class="px">${r.pct===100?'Perfect!':win?'Quest clear!':'Keep training!'}</h1>${muteBtn()}</div><div class="box panel c" style="display:grid;justify-items:center;gap:14px"><div class="rank px" style="color:${col}" aria-label="Rank ${r.rank}">${r.rank}</div><div class="px s32" id="sc">${r.ok}/${r.n}</div>
 <div class="stats" style="width:100%"><div><b class="px" data-up="${r.pct}" data-suf="%">${r.pct}%</b><span class="px">Score</span></div><div><b class="px" data-up="${r.best}">${r.best}</b><span class="px">Best combo</span></div><div><b class="px" data-up="${xp}" data-pre="+">+${xp}</b><span class="px">XP</span></div><div><b class="px">${lv}</b><span class="px">${lv>lv0?'Level up!':'Level'}</span></div></div><small style="color:var(--mist)">The score counts first tries only. Combos and XP never change it.</small></div>
 <div class="row c"><button class="btn px" id="ag">▶ Play again</button><button class="btn alt px" id="mn">Menu</button></div>
 <div class="box panel"><h2 class="px h">By subject</h2>${Object.entries(r.bySubject).map(([k,o])=>line(SN[k],o)).join('')}<h2 class="px h" style="margin-top:16px">By topic</h2>${Object.entries(r.byTopic).sort((a,b)=>a[1].ok/a[1].n-b[1].ok/b[1].n).map(([k,o])=>line(esc(k.split('|')[1])+(Object.keys(r.bySubject).length>1?` <small>(${SN[k.split('|')[0]]})</small>`:''),o)).join('')}</div>
 <div class="row sp"><h2 class="px h2">${miss.length?'Missed: '+miss.length:'No missed questions!'}</h2>${miss.length?seg():''}</div><div id="ms"></div></div>`,{world:s,music:'menu',back:menu,keys:arrows,focus:'#ag'});
 answers($('#ms'),miss.map(m=>({q:m.q,pick:m.pick})));
 $('#ag').onclick=()=>{sfx('select');again()};$('#mn').onclick=()=>{sfx('select');menu()};
 sfx(win?'victory':'defeat');if(!save.set.calm){setTimeout(()=>sfx('stamp'),80);if(r.pct>=80)confetti(r.pct===100?160:90);countUp()}award();if(lv>lv0)levelScene(lv0,lv)}
Object.assign(go,{menu,arrows,title,quiz});
/* ---------- start ---------- */
// Progress arrived from another device: show it, without moving the screen.
let look='';const looks=()=>[save.skin,save.theme].join();look=looks();sync.changed=()=>{if(looks()!==look){look=looks();makeHero(save.skin);document.body.dataset.theme=save.theme}if(ui.fresh&&!modal.innerHTML){ui.quiet=true;try{ui.fresh()}finally{ui.quiet=false}}};
applyVol();calm();document.body.dataset.theme=save.theme;makeHero(save.skin);makeFoes();
try{const m=await(await fetch('data/manifest.json',{cache:'no-cache'})).json();QS.push(...await(await fetch('data/questions.json?v='+m.version)).json());QS.forEach(q=>ui.byId.set(q.id,q))}catch{app.innerHTML='<div class="wrap"><div class="box panel" style="margin-top:20vh"><p class="px">No questions found</p><p>Run <b>node game/sync.mjs</b>, then open the game with <b>game/play.sh</b>.</p></div></div>'}
await document.fonts.load('16px KoupPixel').catch(()=>{});startBg();startSync();if(QS.length)examState()?examResume():title();
