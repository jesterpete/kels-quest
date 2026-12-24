// Particles, flying numbers, shake and screen wipes. Never blocks a tap (pointer-events: none).
import {C} from './art.js';
const cv=document.getElementById('fx'),g=cv.getContext('2d'),S=3;let P=[],T=[],wipe=null,run=false,last=0;
export const fx={off:false};
const size=()=>{cv.width=Math.ceil(innerWidth/S);cv.height=Math.ceil(innerHeight/S);cv.style.width=cv.width*S+'px';cv.style.height=cv.height*S+'px'};size();addEventListener('resize',size);
const go=()=>{if(!run){run=true;last=performance.now();requestAnimationFrame(step)}};
export function burst(x,y,cols,n=22,pow=1){if(fx.off)return;for(let i=0;i<n;i++){const a=Math.random()*6.28,v=(30+Math.random()*70)*pow;P.push({x:x/S,y:y/S,vx:Math.cos(a)*v,vy:Math.sin(a)*v-30,l:.45+Math.random()*.4,s:Math.random()<.4?2:1+(Math.random()*2|0),c:cols[i%cols.length],g:170})}go()}
export function confetti(n=90){if(fx.off)return;const cs=[C.gold,C.red,C.mint,C.sky,C.pink,C.cream];for(let i=0;i<n;i++)P.push({x:Math.random()*cv.width,y:-Math.random()*50,vx:(Math.random()-.5)*24,vy:35+Math.random()*45,l:2.6,s:2,c:cs[i%6],g:12,w:Math.random()*6});go()}
export function fly(text,x,y,color=C.gold,big=1){T.push({text,x:x/S,y:y/S,c:color,l:fx.off?.9:1,big,m:fx.off?0:26});go()}
export function shake(k=1){if(fx.off)return;const a=document.getElementById('app');a.style.setProperty('--k',k*4+'px');a.classList.remove('shake');void a.offsetWidth;a.classList.add('shake')}
export function transition(color){if(fx.off)return;wipe={t:0,c:color||C.gold};go()}
export function skip(){wipe=null}
function step(now){const dt=Math.min(.04,(now-last)/1000);last=now;g.clearRect(0,0,cv.width,cv.height);
 P=P.filter(p=>(p.l-=dt)>0&&p.y<cv.height+4);for(const p of P){p.vy+=p.g*dt;p.x+=p.vx*dt+(p.w?Math.sin(now/200+p.w)*.3:0);p.y+=p.vy*dt;g.fillStyle=p.c;g.fillRect(p.x|0,p.y|0,p.s,p.s)}
 T=T.filter(t=>(t.l-=dt)>0);for(const t of T){t.y-=t.m*t.l*dt;g.font=8*t.big+'px KoupPixel';g.textAlign='center';const w=g.measureText(t.text).width/2,x=Math.round(Math.max(w+2,Math.min(cv.width-w-2,t.x))),y=Math.round(t.y);g.fillStyle=C.ink;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1]])g.fillText(t.text,x+a,y+b);g.fillStyle=t.l>.92&&t.m?C.white:t.c;g.fillText(t.text,x,y)}
 if(wipe){wipe.t+=dt/.34;const B=14,cols=Math.ceil(cv.width/B),rows=Math.ceil(cv.height/B),D=cols+rows;for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){const k=1-(wipe.t*1.7-(x+y)/D*.7);if(k<=0)continue;const s=Math.ceil(B*Math.min(1,k)),o=(B-s)/2|0;g.fillStyle=(x+y)%2?C.ink:wipe.c;g.fillRect(x*B+o,y*B+o,s,s)}if(wipe.t>=1)wipe=null}
 if(P.length||T.length||wipe)requestAnimationFrame(step);else{run=false;g.clearRect(0,0,cv.width,cv.height)}}
