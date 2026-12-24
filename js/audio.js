// Every sound is made in code with Web Audio. Original tunes.
let ac,mus,sfxG,comp,noiseBuf,song=null,want=null,pos=0,next=0,timer;
export const vol={music:.5,sound:.8,mute:false};
const f=n=>440*2**((n-69)/12);
export function unlock(){if(!ac){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A();comp=ac.createDynamicsCompressor();comp.connect(ac.destination);mus=ac.createGain();sfxG=ac.createGain();mus.connect(comp);sfxG.connect(comp);noiseBuf=ac.createBuffer(1,ac.sampleRate*.5,ac.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;apply();if(want)music(want)}if(ac.state!=='running'&&!document.hidden)ac.resume()}
export function apply(){if(!ac)return;mus.gain.value=vol.mute?0:vol.music*vol.music*.42;sfxG.gain.value=vol.mute?0:vol.sound*vol.sound*.7}
function tone(n,t,d,type='square',v=.2,out=sfxG,to){const o=ac.createOscillator(),a=ac.createGain();o.type=type;o.frequency.setValueAtTime(f(n),t);if(to!==undefined)o.frequency.exponentialRampToValueAtTime(f(to),t+d);a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(v,t+.006);a.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(a).connect(out);o.start(t);o.stop(t+d+.02)}
function hiss(t,d,v,fr,out=sfxG,type='bandpass'){const s=ac.createBufferSource(),a=ac.createGain(),b=ac.createBiquadFilter();s.buffer=noiseBuf;b.type=type;b.frequency.value=fr;a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(b).connect(a).connect(out);s.start(t,Math.random()*.2);s.stop(t+d+.02)}
const scale=[0,2,4,7,9,12,14,16,19,21,24];
const FX={roar:t=>{hiss(t,.5,.5,220,sfxG,'lowpass');tone(41,t,.5,'sawtooth',.16,sfxG,29);tone(48,t+.06,.4,'square',.08,sfxG,31)},boom:t=>{for(let i=0;i<6;i++){hiss(t+i*.13,.26,.5,700-i*90);tone(50-i*3,t+i*.13,.2,'square',.16,sfxG,30-i)}},click:t=>tone(76,t,.05,'square',.12),move:t=>tone(69,t,.04,'triangle',.2),select:t=>{tone(72,t,.05,'square',.12);tone(79,t+.05,.08,'square',.12)},
 correct:(t,c=1)=>{const b=67+scale[Math.min(10,c-1)];[0,4,7,12].forEach((n,i)=>tone(b+n,t+i*.055,.16,'square',.13));tone(b+24,t+.22,.22,'triangle',.16)},
 wrong:t=>{tone(55,t,.14,'sawtooth',.13,sfxG,50);tone(49,t+.13,.26,'sawtooth',.13,sfxG,42)},hit:t=>{hiss(t,.16,.5,900);tone(52,t,.14,'square',.22,sfxG,34)},
 retry:t=>{tone(67,t,.09,'triangle',.25);tone(72,t+.09,.16,'triangle',.25)},star:(t,i=0)=>tone(79+i*2,t,.12,'square',.09),stamp:t=>{hiss(t,.22,.6,300,sfxG,'lowpass');tone(40,t,.25,'triangle',.5,sfxG,28)},
 level:t=>[60,64,67,72,76,79,84].forEach((n,i)=>{tone(n,t+i*.07,.2,'square',.12);tone(n-12,t+i*.07,.2,'triangle',.18)}),
 victory:t=>[[67,0,.12],[67,.13,.12],[67,.26,.12],[72,.39,.3],[70,.7,.14],[72,.85,.6]].forEach(([n,a,d])=>{tone(n,t+a,d,'square',.14);tone(n-5,t+a,d,'square',.07);tone(n-24,t+a,d,'triangle',.25)}),
 defeat:t=>[64,62,60,57,52].forEach((n,i)=>tone(n,t+i*.17,.28,'triangle',.28,sfxG,n-1))};
export function sfx(name,arg){if(!ac||vol.mute||ac.state!=='running')return;FX[name](ac.currentTime+.002,arg)}
// Songs: 16 steps a bar. Numbers are MIDI notes, 0 is a rest.
const bar=s=>s.trim().split(/\s+/).map(x=>x==='.'?0:+x);
const SONGS={
 boss:{bpm:138,lead:bar(`64 . . 64 . 67 . 64 . . 71 . 69 . 67 . 64 . . 64 . 67 . 69 . . 67 . 66 . 63 . 60 . . 60 . 64 . 67 . . 69 . 67 . 64 . 59 . . 63 . 66 . 69 . . 71 . 69 . 66 .  76 . 74 . 71 . 67 . 69 . 71 . 67 . 64 . 72 . 71 . 69 . 67 . 66 . 67 . 69 . . . 72 . . 72 . 71 . 69 . . 67 . 69 . 71 . 75 . . 71 . 69 . 66 . 63 . 66 . 59 . . .`),
  bass:[40,40,40,43,36,36,35,35],arp:[[52,55,59],[52,55,60],[48,52,55],[47,51,54]],drum:1,lv:.06},
 menu:{bpm:116,lead:bar(`69 . . 72 . . 74 . 76 . . 74 . 72 . . 67 . . 69 . . 72 . 74 . . . . . . . 65 . . 69 . . 72 . 74 . . 76 . 72 . . 71 . . 67 . . 71 . 76 . . . 74 . 71 .  69 . . 72 . . 74 . 79 . . 76 . 74 . . 72 . . 74 . . 67 . 69 . . . . . . . 65 . 69 . 72 . 77 . 76 . 74 . 72 . 69 . 71 . . 74 . . 76 . 69 . . . . . . .`),
  bass:[45,45,43,43,41,41,40,40,45,45,48,43,41,41,40,45],arp:[[57,60,64],[55,59,62],[53,57,60],[52,56,59],[57,60,64],[55,60,64],[53,57,60],[52,56,59]],drum:1,lv:.075},
 quiz:{bpm:84,lead:bar(`72 . . . . . . . 76 . . . 74 . . . 72 . . . . . . . 67 . . . . . . . 69 . . . . . . . 72 . . . 74 . . . 71 . . . . . . . . . . . . . . .`),
  bass:[48,48,45,45,41,41,43,43],arp:[[60,64,67],[57,60,64],[57,60,65],[59,62,67]],drum:0,lv:.045}};
function sched(){if(!ac||!song||ac.state!=='running')return;const s=SONGS[song],st=60/s.bpm/4;if(next<ac.currentTime)next=ac.currentTime+.05;
 while(next<ac.currentTime+.22){const i=pos%s.lead.length,b=i>>4,q=i%16,n=s.lead[i];if(n){tone(n,next,st*3.2,'square',s.lv,mus);tone(n,next+st*1.5,st*2.5,'square',s.lv*.3,mus)}
  if(q%8===0||(s.drum&&q%8===6))tone(s.bass[(b*2+(q>>3))%s.bass.length],next,st*(s.drum?3:7),'triangle',.24,mus);
  const a=s.arp[b%s.arp.length];if(s.drum?q%2===0:q%4===2)tone(a[(q>>1)%3],next,st*1.6,'triangle',s.drum?.07:.06,mus);
  if(s.drum){if(q===0||q===10)tone(36,next,.1,'triangle',.4,mus,24);if(q===4||q===12)hiss(next,.09,.09,1800,mus);if(q%4===2)hiss(next,.03,.05,7000,mus,'highpass')}
  next+=st;pos++}}
export function music(name){want=name;if(!ac||song===name)return;song=name;pos=0;next=ac.currentTime+.08;clearInterval(timer);if(!name)return;timer=setInterval(sched,60)}
document.addEventListener('visibilitychange',()=>{if(!ac)return;document.hidden?ac.suspend():ac.resume()});
