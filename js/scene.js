// Animated worlds: low resolution canvas layers, shared by the page background, menu cards and the quiz arena.
import {C} from './art.js';
export const WORLDS={
 math:{name:'ANGLE TEMPLE',km:'គណិតវិទ្យា',en:'MATH',main:C.gold,dark:'#8a5a1c',sky:[C.night,C.deep,C.plum,C.violet,'#9a5f8f','#dd8a72'],far:'#4d3678',mid:C.deep,near:C.night,floor:[C.gold,'#5b4a7a','#463963','#352a52'],moon:C.cream,solid:C.gold},
 bio:{name:'FLOODED FOREST',km:'ជីវវិទ្យា',en:'BIOLOGY',main:C.mint,dark:'#1f6b4c',sky:['#0c2430','#123640','#17504c','#23705a','#4c9a68','#a5d65a'],far:'#1d6050',mid:'#164a40',near:C.forest,floor:[C.leaf,'#2f6b46','#235339','#183d2d'],moon:'#e9ffd0',solid:C.mint},
 chem:{name:'EMBER WORKS',km:'គីមីវិទ្យា',en:'CHEMISTRY',main:C.amber,dark:'#8c3a22',sky:['#200e1c','#381424','#5a1c2c','#8a2f30','#c4553a','#f0a04a'],far:'#6b2430',mid:'#471a28',near:'#2c101c',floor:[C.amber,'#6a3a3a','#502b30','#3a1e26'],moon:'#ffe0a0',solid:C.amber},
 phys:{name:'STORM ORBIT',km:'រូបវិទ្យា',en:'PHYSICS',main:C.sky,dark:'#1f4c86',sky:['#0b1030','#111a46','#1a2b66','#264b8c','#3f7cb8','#8fd0ea'],far:'#294a86',mid:'#1b3266','near':'#111f45',floor:[C.ice,'#3c5a8c','#2d466f','#203455'],moon:C.ice,solid:C.ice},
 all:{name:'FOUR WORLDS',km:'មុខវិជ្ជាទាំងបួន',en:'ALL FOUR',main:C.lilac,dark:'#4b3a86',sky:[C.night,C.deep,C.plum,C.violet,'#9a5f8f','#dd8a72'],far:'#4d3678',mid:C.deep,near:C.night,floor:[C.lilac,'#5b4a7a','#463963','#352a52'],moon:C.cream,solid:C.mist}};
WORLDS.final={name:'THE LAST PAGE',km:'មុខវិជ្ជាទាំងបួន',en:'FINAL',main:C.lilac,dark:'#4b3a86',sky:['#0d0818','#1a0f30','#2a1748','#451f5a','#7a2e5c','#c0506a'],far:'#321a50',mid:'#1f1138',near:'#140b26',floor:[C.lilac,'#43306b','#332453','#241840'],moon:'#0d0818',solid:C.lilac};
const rnd=s=>{s=Math.sin(s*127.1+11.7)*43758.5453;return s-Math.floor(s)};
const SOLID=[
 {v:[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],e:[[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,4],[2,5],[3,4],[3,5]]},
 {v:[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]].map(p=>p.map(a=>a*.68)),e:[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]]},
 {v:[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]].map(p=>p.map(a=>a*.75)),e:[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]]}];
function line(g,x0,y0,x1,y1){x0|=0;y0|=0;x1|=0;y1|=0;const dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let e=dx+dy;for(let n=0;n<400;n++){g.fillRect(x0,y0,1,1);if(x0===x1&&y0===y1)break;const q=2*e;if(q>=dy){e+=dy;x0+=sx}if(q<=dx){e+=dx;y0+=sy}}}
function solid(g,k,cx,cy,r,t,col,dot){const s=SOLID[k],a=t*.5,b=t*.33,P=s.v.map(([x,y,z])=>{let X=x*Math.cos(a)+z*Math.sin(a),Z=-x*Math.sin(a)+z*Math.cos(a),Y=y*Math.cos(b)-Z*Math.sin(b);return[cx+X*r,cy+Y*r]});g.fillStyle=col;s.e.forEach(([i,j])=>line(g,...P[i],...P[j]));g.fillStyle=dot;P.forEach(([x,y])=>g.fillRect((x|0)-1,(y|0)-1,2,2))}
function mk(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));return c}
// Things that float in each world's sky
const shapes=(g,W,H,gy,t,w)=>[[.14,.24,11,0],[.33,.12,7,2],[.2,.72,8,1],[.9,.45,9,0],[.08,.52,7,2]].forEach(([x,y,r,k],i)=>{if(W<170&&i===2)return;solid(g,k,x*W,y*H+Math.sin(t*.8+i)*3,r*(W<170?.85:1.2),t*(i%2?1:-1)+i,i%2?w.sky[4]:w.main,C.cream)});
const AMB={math:shapes,all:shapes,
 bio(g,W,H,gy,t){for(let i=0;i<5;i++){const x=(rnd(i)*W+t*(9+i*3)*(i%2?1:-1)%W+W*9)%W|0,y=H*(.18+rnd(i+4)*.4)+Math.sin(t*1.6+i)*7|0,d=i%2?1:-1,f=Math.sin(t*22+i)>0;g.fillStyle=[C.mint,C.gold,C.sky][i%3];g.fillRect(x-4,y,9,1);g.fillRect(x+4*d,y-1,2,3);g.fillStyle=C.ice;g.fillRect(x+d,y-(f?5:2),2,f?5:2);g.fillRect(x-2*d,y-(f?4:2),2,f?4:2)}
  for(let i=0;i<14;i++){const y=(rnd(i+20)*gy+t*(5+i%4*2))%gy|0,x=(rnd(i+40)*W+Math.sin(t+i)*10+W)%W|0;g.fillStyle=i%3?C.leaf:C.cream;g.fillRect(x,y,2,1);g.fillRect(x+(Math.sin(t*2+i)>0?1:0),y+1,1,1)}},
 chem(g,W,H,gy,t){[[.14,.26,9],[.9,.5,8],[.1,.58,7],[.36,.14,7]].forEach(([x,y,r],i)=>{const cx=x*W,cy=y*H+Math.sin(t*.7+i)*4,a=t*.6*(i%2?1:-1)+i,n=i%2?2:3;for(let k=0;k<n;k++){const q=a+k*6.283/n*(n===2?.8:1),X=cx+Math.cos(q)*r*1.7,Y=cy+Math.sin(q)*r*1.1;g.fillStyle=C.silver;line(g,cx,cy,X,Y);line(g,cx,cy+1,X,Y+1);g.fillStyle=[C.cream,C.sky][i%2];g.fillRect(X-2|0,Y-3|0,5,7);g.fillRect(X-3|0,Y-2|0,7,5)}g.fillStyle=[C.red,C.leaf][i%2];g.fillRect(cx-3|0,cy-4|0,7,9);g.fillRect(cx-4|0,cy-3|0,9,7);g.fillStyle=C.cream;g.fillRect(cx-2|0,cy-2|0,2,2)});
  for(let i=0;i<26;i++){const y=gy-(rnd(i)*gy+t*(10+i%5*5))%gy|0,x=(rnd(i+30)*W+Math.sin(t*1.3+i)*6+W)%W|0;g.fillStyle=[C.amber,C.gold,C.red][i%3];g.fillRect(x,y,1+(i%4===0),1+(i%4===0))}},
 phys(g,W,H,gy,t,w){[[.13,.25,9,C.amber,C.gold],[.9,.52,7,C.pink,C.cream]].forEach(([x,y,r,c,l],i)=>{const X=x*W|0,Y=y*H+Math.sin(t*.5+i)*3|0;g.fillStyle=c;for(let j=-r;j<=r;j++){const h=Math.sqrt(r*r+r*.6-j*j)|0;g.fillRect(X-h,Y+j,h*2+1,1)}g.fillStyle=l;g.fillRect(X-r*.6|0,Y-r*.5|0,r*.8|0,2);g.fillRect(X-r*.5|0,Y+2,r|0,1);g.fillStyle=w.sky[5];for(let k=-r*2;k<=r*2;k++){if(Math.abs(k)>r*.9||k%1===0&&i===0)g.fillRect(X+k,Y-k*.28|0,1,1)}});
  const ax=W*.12,ay=H*.58;g.fillStyle=w.sky[4];for(let e=0;e<3;e++)for(let k=0;k<44;k++){const a=k/44*6.283,u=Math.cos(a)*15,v=Math.sin(a)*5,q=e*1.047;g.fillRect(ax+u*Math.cos(q)-v*Math.sin(q)|0,ay+u*Math.sin(q)+v*Math.cos(q)|0,1,1)}for(let e=0;e<3;e++){const a=t*2.4+e*2,u=Math.cos(a)*15,v=Math.sin(a)*5,q=e*1.047;g.fillStyle=C.ice;g.fillRect(ax+u*Math.cos(q)-v*Math.sin(q)-1|0,ay+u*Math.sin(q)+v*Math.cos(q)-1|0,3,3)}g.fillStyle=C.gold;g.fillRect(ax-2|0,ay-2|0,4,4);
  const p=t%6.5;if(p<.32){const k=Math.floor(t/6.5),x0=rnd(k)*W;g.fillStyle=C.ice;let x=x0,y=0;while(y<gy*.7){const nx=x+(rnd(y+k)-.5)*18,ny=y+9;line(g,x,y,nx,ny);line(g,x+1,y,nx+1,ny);x=nx;y=ny}}},
 final(g,W,H,gy,t){[C.gold,C.mint,C.amber,C.sky].forEach((c,i)=>{const a=t*.35+i*1.571,x=W/2+Math.cos(a)*W*.4,y=H*.36+Math.sin(a)*H*.16;solid(g,i%3,x,y,8,t+i,c,C.cream)});for(let i=0;i<18;i++){const x=(rnd(i)*W-t*(6+i%4*4)%W+W*9)%W|0,y=(rnd(i+9)*gy+Math.sin(t+i)*5)|0;g.fillStyle=i%3?'#6d4a86':C.cream;g.fillRect(x,y,3,4);g.fillStyle='#0d0818';g.fillRect(x+1,y+1,1,1)}}};
// A lotus-bud temple tower, stepped in tiers
function tower(g,x,base,w,h){const n=Math.max(4,Math.round(h/5)),th=h/n;for(let i=0;i<n;i++){const t=(i+1)/n,hw=Math.max(1,Math.round(w/2*Math.sqrt(1-(1-t)**2.1))),y0=Math.round(base-h+i*th),y1=Math.round(base-h+(i+1)*th);g.fillRect(x-hw+1,y0,hw*2-1,y1-y0);g.fillRect(x-hw,y1-2,hw*2+1,1);if(hw>4){g.fillRect(x-hw,y1-3,1,1);g.fillRect(x+hw,y1-3,1,1)}}const s=Math.max(2,Math.round(h*.09));g.fillRect(x,base-h-s,1,s);g.fillRect(x-1,base-h-1,3,1)}
function palm(g,x,base,h){for(let i=0;i<h;i++)g.fillRect(x+(i>h*.6?1:0),base-i,i<3?3:2,1);const y=base-h;for(const[a,b]of[[-6,2],[-5,-2],[-3,-5],[0,-6],[3,-5],[6,-2],[7,2]]){line(g,x+1,y,x+1+a,y+b);line(g,x+1,y+1,x+1+a,y+b+1);if(Math.abs(a)>4)line(g,x+1+a,y+b,x+1+a*1.25,y+b+3)}}
const cache=new Map();
function layers(key,H){const id=key+H;if(cache.has(id))return cache.get(id);if(cache.size>14)cache.clear();
 const w=WORLDS[key],gy=H-Math.max(9,Math.round(H*.1)),T=240,s=Math.min(1,Math.max(.42,H/190));
 const sky=mk(4,gy,g=>{const n=w.sky.length,b=gy/n;for(let y=0;y<gy;y++)for(let x=0;x<4;x++){const f=y/b-.5,i=Math.max(0,Math.floor(f)),q=f-i,d=[[.1,.6,.2,.7],[.85,.35,.95,.45]][y%2][x];g.fillStyle=w.sky[Math.min(n-1,i+(q>d?1:0))];g.fillRect(x,y,1,1)}});
 const R=v=>Math.round(v*s);
 const far=mk(T,H,g=>{g.fillStyle=w.far;if(key==='bio'){for(let i=0;i<12;i++){const x=i*20+rnd(i)*8,h=R(34+rnd(i+9)*22);g.fillRect(x|0,gy-h,2,h);for(let k=1;k<4;k++){line(g,x,gy-R(14),x-k*3,gy);line(g,x+1,gy-R(14),x+1+k*3,gy)}for(let k=0;k<4;k++)g.fillRect((x-7+k*2)|0,gy-h-3+k*2,15-(k%2)*4,3)}g.fillRect(0,gy-R(3),T,R(3))}
  else if(key==='chem'){for(let i=0;i<6;i++){const x=20+i*40,h=R(30+rnd(i)*34);g.fillRect(x-5,gy-h,10,h);g.fillRect(x-7,gy-h,14,3);g.fillRect(x+9,gy-R(18),16,R(18))}g.fillRect(0,gy-R(9),T,R(9))}
  else if(key==='phys'){for(let x=0;x<T;x++){const h=R(24+16*Math.sin(x/T*Math.PI*4)+8*Math.sin(x/T*Math.PI*10));g.fillRect(x,gy-h,1,h)}for(const x of[50,170]){g.fillRect(x-1,gy-R(62),3,R(62));g.fillRect(x-7,gy-R(62),15,2);g.fillRect(x-5,gy-R(56),11,2)}}
  else{tower(g,120,gy-R(13),R(30),R(66));tower(g,92,gy-R(12),R(23),R(46));tower(g,148,gy-R(12),R(23),R(46));tower(g,66,gy-R(6),R(18),R(32));tower(g,174,gy-R(6),R(18),R(32));g.fillRect(54,gy-R(14),132,R(14));g.fillRect(40,gy-R(7),160,R(7));
   g.fillStyle=w.sky[4];for(let x=60;x<182;x+=6)g.fillRect(x,gy-R(11),2,Math.max(1,R(5)));g.fillStyle=w.far;tower(g,10,gy,R(16),R(26));tower(g,226,gy,R(16),R(30))}});
 const mid=mk(T,H,g=>{g.fillStyle=w.mid;for(let x=0;x<T;x++){const h=R(7+3*Math.sin(x/T*Math.PI*6)+2*Math.sin(x/T*Math.PI*14));g.fillRect(x,gy-h,1,h)}
  if(key==='chem'){for(const x of[30,140,200]){g.fillRect(x-1,gy-R(30),3,R(20));for(let i=0;i<R(14);i++)g.fillRect(x-i*.8|0,gy-R(14)+i,1+i*1.6|0,1)}}
  else if(key!=='phys')for(const[x,h]of[[22,44],[34,34],[108,38],[190,48],[204,36]])palm(g,x,gy,R(h)+4)});
 const floor=mk(48,H-gy,g=>{const f=w.floor,h=H-gy;g.fillStyle=f[1];g.fillRect(0,0,48,h);g.fillStyle=f[0];g.fillRect(0,0,48,1);g.fillStyle=f[3];g.fillRect(0,2,48,1);for(let y=3,r=0;y<h;y+=6,r++){g.fillStyle=f[Math.min(3,1+(r>>1)+(r%2))]||f[3];g.fillRect(0,y,48,5);g.fillStyle=f[3];g.fillRect(0,y+5,48,1);for(let x=(r%2)*8;x<48;x+=16)g.fillRect(x,y,1,5)}});
 const L={sky,far,mid,floor,gy,T};cache.set(id,L);return L}
export function drawWorld(g,W,H,t,o={}){const key=o.world||'math',w=WORLDS[key],L=layers(key,H),gy=L.gy,sc=o.scroll||0,small=H<80;
 for(let x=0;x<W;x+=4)g.drawImage(L.sky,x,0);
 const n=small?14:Math.min(70,W*H/700);for(let i=0;i<n;i++){const x=rnd(i)*W|0,y=rnd(i+50)*gy*.62|0,tw=Math.sin(t*1.5+i*2.1);g.fillStyle=tw>.55?C.white:w.sky[5];if(tw>-.75)g.fillRect(x,y,1,1);if(tw>.93&&!small){g.fillRect(x-1,y,3,1);g.fillRect(x,y-1,1,3)}}
 if(!o.plain){const mr=small?7:Math.round(Math.min(W,H)*.1+6),mx=Math.round(W*(small?.62:W>H?.79:.74)),my=Math.round(small?13:H*.2);
 g.fillStyle=w.moon;for(let y=-mr;y<=mr;y++){const hw=Math.round(Math.sqrt(mr*mr+mr*.6-y*y));if(hw>0)g.fillRect(mx-hw,my+y,hw*2+1,1)}
 if(key==='final'){g.fillStyle=C.pink;for(let i=0;i<120;i++){const a=i/120*6.283,q=mr+1+(i%5===0?3+Math.sin(t*2+i)*2:0);for(let k=mr+1;k<=q;k++)g.fillRect(mx+Math.cos(a)*k|0,my+Math.sin(a)*k|0,1,1)}}
 g.fillStyle='rgba(120,80,140,.22)';for(const[a,b,r]of[[-.35,-.2,.24],[.3,.35,.18],[.25,-.45,.13]]){const q=Math.max(1,mr*r|0);g.fillRect(mx+a*mr-q|0,my+b*mr-q|0,q*2,q*2)}
 if(!small&&!o.plain){g.fillStyle=w.solid;const R=mr*1.6;for(let i=0;i<72;i++){const a=i/72*6.283+t*.03,q=i%6===0?3:1;for(let k=0;k<q;k++)g.fillRect(mx+Math.cos(a)*(R+k)|0,my+Math.sin(a)*(R+k)|0,1,1)}
  AMB[key]?.(g,W,H,gy,t,w)||0}}
 const tile=(img,sp)=>{let x=-((sc*sp)%L.T);if(x>0)x-=L.T;x=Math.round(x+((W-L.T)/2%L.T)-L.T);for(;x<W;x+=L.T)g.drawImage(img,x,0)};
 tile(L.far,.12);tile(L.mid,.4);
 for(let x=-Math.round(sc%48);x<W;x+=48)g.drawImage(L.floor,x,gy);
 if(key==='bio'){g.fillStyle='#8fe0c0';for(let i=0;i<W/14;i++){const x=(rnd(i)*W+Math.sin(t+i)*4)|0,y=gy+3+rnd(i+5)*(H-gy-4)|0;g.fillRect(x,y,3+(i%3)*2,1)}}if(key==='chem'){for(let i=0;i<W/18;i++){const x=rnd(i)*W|0,y=gy+3+rnd(i+5)*(H-gy-4)|0;g.fillStyle=Math.sin(t*2+i)>0?C.gold:C.red;g.fillRect(x,y,4+(i%3)*2,1)}}
 if(!o.plain){for(let i=0;i<(small?5:16);i++){const x=(rnd(i+7)*W+Math.sin(t*.7+i)*8+W)%W|0,y=gy-4-rnd(i+3)*(small?22:gy*.3)+Math.cos(t*.9+i*2)*3|0;if(Math.sin(t*2+i*1.7)>0){g.fillStyle=w.main;g.fillRect(x,y,1,1)}}}
 return gy}
// Full page background
const cv=document.getElementById('bg'),g=cv.getContext('2d');
export const bg={world:'math',calm:false,scroll:0,still:false,scale:3,after:null};
let last=0,time=0;
export function sizeBg(){const s=bg.scale=innerWidth>1500?4:3,W=Math.ceil(innerWidth/s),H=Math.ceil(innerHeight/s);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}cv.style.width=W*s+'px';cv.style.height=H*s+'px';last=0;if(bg.still||bg.calm)paint()}
export function paint(){const gy=drawWorld(g,cv.width,cv.height,time,{world:bg.world,scroll:bg.scroll,plain:bg.calm});bg.after&&bg.after(g,cv.width,cv.height,gy,time);if(bg.calm){g.fillStyle='rgba(20,15,38,.66)';g.fillRect(0,0,cv.width,cv.height)}}
export function setBg(o){Object.assign(bg,{after:null,calm:false},o);paint()}
function loop(now){requestAnimationFrame(loop);if(document.hidden||bg.calm||bg.still||now-last<50)return;const dt=Math.min(.1,(now-last)/1000);last=now;time+=dt;bg.scroll+=dt*9;paint()}
addEventListener('resize',sizeBg);
export function startBg(){sizeBg();paint();requestAnimationFrame(loop)}
