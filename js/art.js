// All pixel art, drawn in code. 32-colour palette shared by every world.
export const C={ink:'#140f26',night:'#1f1840',deep:'#2b2052',plum:'#3f2d6b',violet:'#5f4799',lilac:'#9280d6',mist:'#cdc2f2',cream:'#fff3d6',gold:'#ffc94a',amber:'#f0893a',rust:'#b8472f',maroon:'#6e2438',red:'#e8414f',pink:'#ff93a3',teal:'#1c8f8a',mint:'#74e0b0',green:'#3a8a4c',leaf:'#a5d65a',sky:'#4aa8e8',ice:'#aeeaff',navy:'#1d2f63',blue:'#2f59a8',stone:'#6b6f90',silver:'#b9bdd3',brown:'#5d3d2e',tan:'#b98552',hide:'#8d6a5c',hide2:'#6d4d47',hide3:'#b08d78',white:'#ffffff',forest:'#12382f',moss:'#1f5a40'};
export class Grid{
 constructor(w,h){this.w=w;this.h=h;this.p=Array(w*h).fill(null)}
 set(x,y,c){x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<this.w&&y<this.h)this.p[y*this.w+x]=c;return this}
 get(x,y){return x>=0&&y>=0&&x<this.w&&y<this.h?this.p[y*this.w+x]:null}
 rect(x,y,w,h,c){for(let j=0;j<h;j++)for(let i=0;i<w;i++)this.set(x+i,y+j,c);return this}
 ell(cx,cy,rx,ry,c){for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++)if(((x-cx)/rx)**2+((y-cy)/ry)**2<=1.02)this.set(x,y,c);return this}
 shade(cx,cy,rx,ry,c,only){for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++)if(((x-cx)/rx)**2+((y-cy)/ry)**2<=1.02&&only.includes(this.get(x,y)))this.set(x,y,c);return this}
 poly(pts,c){for(let y=0;y<this.h;y++)for(let x=0;x<this.w;x++){let s=false;for(let i=0,j=pts.length-1;i<pts.length;j=i++){const[a,b]=pts[i],[d,e]=pts[j];if((b>y+.5)!==(e>y+.5)&&x+.5<(d-a)*(y+.5-b)/(e-b)+a)s=!s}if(s)this.set(x,y,c)}return this}
 map(rows,x,y,key){rows.forEach((r,j)=>[...r].forEach((ch,i)=>{if(key[ch])this.set(x+i,y+j,key[ch])}));return this}
 outline(c=C.ink){const q=this.p.slice();for(let y=0;y<this.h;y++)for(let x=0;x<this.w;x++)if(!q[y*this.w+x]&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>{const X=x+a,Y=y+b;return X>=0&&Y>=0&&X<this.w&&Y<this.h&&q[Y*this.w+X]}))this.p[y*this.w+x]=c;return this}
 canvas(){const k=document.createElement('canvas');k.width=this.w;k.height=this.h;const g=k.getContext('2d');this.p.forEach((c,i)=>{if(c){g.fillStyle=c;g.fillRect(i%this.w,i/this.w|0,1,1)}});return k}
}
// Koup the kouprey calf: pale stockings, small horns, red krama. 32 x 28, faces right.
const LEGS={stand:[0,0,0,0],r0:[-2,2,2,-2],r1:[0,0,0,0],r2:[2,-2,-2,2],r3:[0,0,0,0],jump:[-2,-1,2,3]};
export const SKINS={koup:{a:C.hide,b:C.hide2,c:C.hide3,k:C.red},scholar:{a:C.hide,b:C.hide2,c:C.hide3,k:C.blue,acc:'glasses'},forest:{a:'#5f8a58',b:'#3d6345',c:'#9cc47a',k:C.amber,acc:'leaf'},ember:{a:'#a8482f',b:'#702a2c',c:'#e88a4a',k:C.gold,acc:'flame'},storm:{a:'#4a6fb0',b:'#2c4680',c:'#8fc4ea',k:C.lilac,acc:'bolt'},cap:{a:'#c9b79a',b:'#94805f',c:'#efe2c4',k:C.teal,acc:'cap'},ghost:{a:'#b7b2dc',b:'#7f78ad',c:'#efeaff',k:C.violet},gold:{a:C.gold,b:'#c47f22',c:C.cream,k:C.maroon,acc:'crown'}};
let K=SKINS.koup;
function koup({leg='stand',bob=0,eye='open',mouth='',tail=0,lift=[0,0,0,0]}={}){
 const g=new Grid(32,28),L=LEGS[leg],y=bob;
 const foot=(x,i,back)=>{const X=x+L[i],u=lift[i];g.rect(x+(L[i]>0?1:0),18+y,3,3,back?K.b:K.a);g.rect(X,20-u+(y>0?0:0),3,4,back?C.silver:C.cream);g.rect(X,24-u,3,1,C.ink)};
 foot(6,0,1);foot(15,1,1);
 g.map([['.h','h.','h.','hh'],['h.','h.','h.','hh'],['hh','h.','h.','.h']][tail],2,11+y,{h:K.b}).set(2,15+y,C.ink).set(3,15+y,C.ink);
 g.ell(10.5,15+y,7.5,5,K.a).shade(9.5,12.5+y,6,2.2,K.c,[K.a]).shade(11,19+y,6,1.4,K.b,[K.a]);
 foot(8,2);foot(17,3);
 // krama
 g.rect(14,15+y,6,3,K.k).rect(14,17+y,3,4,K.k);[[15,15],[17,15],[19,15],[14,16],[16,16],[18,16],[15,18],[14,19],[16,20]].forEach(([a,b])=>g.set(a,b+y,C.cream));
 // head
 const h=y+(bob>0?0:0);g.ell(20.5,9+h,6.5,5.8,K.a).shade(19.5,5.6+h,4.5,2,K.c,[K.a]);
 g.rect(23,10+h,6,4,K.c).rect(24,14+h,4,1,K.c).set(28,10+h,null).set(27,11+h,K.b).set(25,13+h,mouth==='o'?C.maroon:K.b).set(26,13+h,mouth?C.maroon:K.b);
 if(mouth==='o')g.rect(25,13+h,3,2,C.maroon);
 // ear, horns
 g.map(['.ee','eep','.e.'],12,6+h,{e:K.b,p:C.pink});g.map(['c..','cc.','.cc'],16,1+h,{c:C.cream});g.map(['..c','.cc','cc.'],22,1+h,{c:C.cream});g.set(18,3+h,C.gold).set(22,3+h,C.gold);
 if(eye==='open')g.rect(21,7+h,2,3,C.ink).set(21,7+h,C.white);else if(eye==='shut')g.rect(20,9+h,3,1,C.ink);
 else if(eye==='happy')g.map(['.i.','i.i'],20,7+h,{i:C.ink});else if(eye==='hurt')g.map(['i.i','.i.','i.i'],20,7+h,{i:C.ink});
 g.set(19,11+h,C.pink).set(20,11+h,C.pink);
 if(K.acc==='glasses')g.map(['gggggg','gw.gwg','gggggg'],19,7+h,{g:C.gold,w:C.white});if(K.acc==='crown')g.map(['c.c.c','ccccc','crcrc'],18,1+h,{c:C.gold,r:C.red});if(K.acc==='leaf')g.map(['..l.','.lll','ll..','l...'],18,0+h,{l:C.leaf});if(K.acc==='bolt')g.map(['.yy','yy.','.yy','.y.'],8,12+y,{y:C.gold});if(K.acc==='flame')g.map(['..r..','.ryr.','ryyyr'],17,1+h,{r:C.red,y:C.gold});if(K.acc==='cap')g.map(['..nnnn..','nnnnnnnn','.nnnnnn.'],16,2+h,{n:C.navy}).set(23,4+h,C.gold).set(24,5+h,C.gold);
 return g.outline().canvas()}
export const hero={};
export function makeHero(skin){K=SKINS[skin]||SKINS.koup;Object.assign(hero,{idle:[koup(),koup({bob:1,tail:1}),koup({bob:1,tail:2}),koup()],blink:[koup({eye:'shut'})],
 run:[koup({leg:'r0',tail:1,lift:[0,1,1,0]}),koup({leg:'r1',bob:1,tail:0}),koup({leg:'r2',tail:2,lift:[1,0,0,1]}),koup({leg:'r3',bob:1,tail:0})],
 charge:[koup({leg:'jump',eye:'open',mouth:'o',tail:2,lift:[1,2,2,1]})],cheer:[koup({eye:'happy',mouth:'o',tail:1}),koup({leg:'jump',eye:'happy',mouth:'o',tail:2,lift:[1,1,1,1]})],hurt:[koup({eye:'hurt',mouth:'o',tail:2})]})}
// Glitches: living maths shapes that got corrupted. 22 x 22.
const FOES=[
 {c:C.red,d:C.maroon,l:C.pink,pts:[[11,2],[20,17],[2,17]],eye:[8,11]},
 {c:C.sky,d:C.blue,l:C.ice,pts:[[4,3],[18,3],[18,17],[4,17]],eye:[7,7]},
 {c:C.leaf,d:C.green,l:C.cream,pts:[[7,2],[15,2],[20,10],[15,18],[7,18],[2,10]],eye:[7,8]},
 {c:C.amber,d:C.rust,l:C.gold,pts:[[11,1],[20,9],[11,18],[2,9]],eye:[7,8]},
 {c:C.lilac,d:C.violet,l:C.mist,pts:[[11,2],[20,8],[17,18],[5,18],[2,8]],eye:[7,9]}];
function foe(f,{step=0,mood='idle',tear=0}={}){const g=new Grid(24,24);g.poly(f.pts.map(([a,b])=>[a+1,b+1]),f.c);
 const inn=f.pts.map(([a,b])=>[a+1,b+1]);for(let y=0;y<24;y++)for(let x=0;x<24;x++)if(g.get(x,y)===f.c){if(!g.get(x-1,y)||!g.get(x,y-1)||(!g.get(x-2,y)&&y<13))g.set(x,y,f.l);else if(!g.get(x+1,y)||!g.get(x,y+1)||!g.get(x+2,y))g.set(x,y,f.d)}
 const[ex,ey]=[f.eye[0]+1,f.eye[1]+1];
 if(mood==='hurt'){for(const o of[0,5])g.map(['i.i','.i.','i.i'],ex+o,ey,{i:C.ink})}
 else{for(const o of[0,5]){g.rect(ex+o,ey,3,4,C.white).rect(ex+o,ey+1+(step?1:0),2,2,C.ink)}
  if(mood==='laugh')g.rect(ex+2,ey+5,4,2,C.ink).rect(ex+3,ey+6,2,1,C.red);else g.rect(ex+2,ey+5,4,1,C.ink)}
 const by=20;g.rect(7,by-1,2,step?2:3,C.ink).rect(15,by-1,2,step?3:2,C.ink).rect(6,by+(step?1:2),3,1,C.ink).rect(15,by+(step?2:1),3,1,C.ink);
 g.outline();
 if(tear)for(const[y,o]of[[6+tear,2],[7+tear,2],[13,-2]]){const r=[];for(let x=0;x<24;x++)r.push(g.get(x-o,y));r.forEach((c,x)=>g.p[y*24+x]=c)}
 return g.canvas()}
const ball=(g,x,y,rx,ry,c,l,d)=>{g.ell(x,y,rx,ry,c);const q=g.p.slice();for(let j=0;j<g.h;j++)for(let i=0;i<g.w;i++){const v=((i-x)/rx)**2+((j-y)/ry)**2;if(v>1.02||q[j*g.w+i]!==c)continue;const n=(i-x)/rx*.6+(j-y)/ry*.8;if(n>.48)g.set(i,j,d);else if(n<-.5&&v>.3)g.set(i,j,l)}return g};
// Bodies for the other worlds. Each returns where the eyes go.
const BODY={bio:[
 {c:C.mint,l:C.cream,f:g=>{for(let i=0;i<10;i++){const a=i*.628;g.rect(12+Math.cos(a)*9-1,11+Math.sin(a)*8-1,2,2,C.teal)}ball(g,12,11,7.5,7,C.mint,C.cream,C.teal);return[8,8]}},
 {c:C.red,l:C.pink,f:g=>{g.rect(8,11,8,8,C.cream).rect(14,11,2,8,C.tan);ball(g,12,8,10,6,C.red,C.pink,C.maroon);g.rect(5,7,3,2,C.cream).rect(12,3,3,2,C.cream).rect(17,8,2,2,C.cream);return[8,11]}},
 {c:C.leaf,l:C.cream,f:g=>{g.poly([[3,18],[4,8],[13,1],[21,3],[21,11],[14,19]],C.leaf);for(let i=0;i<13;i++)g.set(5+i,17-i,C.green);g.rect(14,14,5,2,C.green);return[8,8]}},
 {c:C.pink,l:C.white,f:g=>{ball(g,12,11,9,8,C.pink,C.white,'#c0527a');g.ell(17,14,2,2,C.violet).rect(4,3,2,3,C.pink).rect(18,2,2,4,C.pink);return[7,8]}}],
chem:[
 {c:C.leaf,l:C.cream,f:g=>{g.rect(9,1,6,7,C.ice).poly([[9,7],[15,7],[22,18],[2,18]],C.ice).poly([[7,11],[17,11],[21,18],[3,18]],C.leaf).rect(8,1,8,2,C.silver).set(16,13,C.cream).set(6,15,C.cream);return[8,11]}},
 {c:C.amber,l:C.gold,f:g=>{g.poly([[12,0],[18,8],[21,14],[17,19],[7,19],[3,14],[6,7]],C.red).poly([[12,5],[17,11],[18,16],[15,19],[8,19],[5,15]],C.amber).poly([[12,11],[15,16],[13,19],[10,19],[8,16]],C.gold);return[8,11]}},
 {c:C.sky,l:C.ice,f:g=>{g.poly([[12,0],[19,10],[20,14],[16,19],[8,19],[4,14],[5,10]],C.sky).rect(7,10,2,4,C.ice).rect(16,13,2,4,C.blue);return[9,10]}},
 {c:C.lilac,l:C.mist,f:g=>{g.rect(5,9,14,2,C.silver);ball(g,5,7,4,4,C.red,C.pink,C.maroon);ball(g,20,7,3.5,3.5,C.red,C.pink,C.maroon);ball(g,12,12,7,7,C.lilac,C.mist,C.violet);return[8,10]}}],
phys:[
 {c:C.red,l:C.silver,f:g=>{g.rect(3,2,6,16,C.red).rect(15,2,6,16,C.blue).rect(3,11,18,8,C.red).rect(12,11,9,8,C.blue).rect(3,1,6,4,C.silver).rect(15,1,6,4,C.silver);return[8,12]}},
 {c:C.sky,l:C.ice,f:g=>{ball(g,12,11,8,8,C.sky,C.ice,C.blue);for(let i=0;i<24;i++){const y=11+Math.round((i-12)*-.35);if(i<5||i>19||i%24>20)g.rect(i,y,1,2,C.gold);else if(y>11)g.rect(i,y+3,1,1,C.gold)}return[8,8]}},
 {c:C.silver,l:C.gold,f:g=>{ball(g,8,10,6,5,C.silver,C.white,C.stone);ball(g,16,10,6,5.5,C.silver,C.white,C.stone);ball(g,12,7,6,5,C.silver,C.white,C.stone);g.map(['.yy','yy.','.yy','yy.'],10,15,{y:C.gold});return[8,8]}},
 {c:C.mint,l:C.cream,f:g=>{g.rect(9,1,6,3,C.silver).rect(5,4,14,15,C.mint).rect(5,4,3,15,C.cream).rect(16,4,3,15,C.teal).rect(5,15,14,4,C.navy);return[8,7]}}]};
const face=(g,ex,ey,mood,step)=>{if(mood==='hurt'){for(const o of[0,5])g.map(['i.i','.i.','i.i'],ex+o,ey,{i:C.ink})}else{for(const o of[0,5])g.rect(ex+o,ey,3,4,C.white).rect(ex+o,ey+1+(step?1:0),2,2,C.ink);if(mood==='laugh')g.rect(ex+2,ey+5,4,2,C.ink).rect(ex+3,ey+6,2,1,C.red);else g.rect(ex+2,ey+5,4,1,C.ink)}};
function foe2(b,{step=0,mood='idle'}={}){const g=new Grid(24,24),[ex,ey]=b.f(g);face(g,ex,ey,mood,step);g.rect(7,19,2,step?2:3,C.ink).rect(15,19,2,step?3:2,C.ink).rect(6,20+(step?1:2),3,1,C.ink).rect(15,20+(step?2:1),3,1,C.ink);return g.outline().canvas()}
export const foes={math:[],bio:[],chem:[],phys:[]};
export const foesOf=w=>foes[w]||[0,1,2,3].flatMap(i=>['math','bio','chem','phys'].map(k=>foes[k][i]));
export function makeFoes(){FOES.forEach(f=>foes.math.push({c:f.c,l:f.l,idle:[foe(f),foe(f,{step:1}),foe(f),foe(f,{step:1,tear:1})],laugh:[foe(f,{mood:'laugh'}),foe(f,{mood:'laugh',step:1})],hurt:[foe(f,{mood:'hurt',tear:3})]}));
 for(const k in BODY)for(const b of BODY[k]){const i0=foe2(b),i1=foe2(b,{step:1});foes[k].push({c:b.c,l:b.l,idle:[i0,i1,i0,i1],laugh:[foe2(b,{mood:'laugh'}),foe2(b,{mood:'laugh',step:1})],hurt:[foe2(b,{mood:'hurt'})]})}}
/* ---------- bosses: 76 x 62, facing left ---------- */
const eye=(g,x,y,m,w=5,c=C.gold)=>{if(m==='hit'){g.map(['i...i','.i.i.','..i..','.i.i.','i...i'],x,y,{i:C.ink});return}g.rect(x,y,w,5,C.white).rect(x,y+(m==='attack'?1:2),3,3,C.ink).set(x,y+(m==='attack'?1:2),c);g.rect(x-1,y-1,w+2,m==='attack'?2:1,C.ink);if(m==='blink')g.rect(x,y,w,5,c).rect(x,y+3,w,1,C.ink)};
const B={
math(g,m,b){const a=m==='attack'?-8:0,u=m==='hit'?3:0,y=b;
 g.poly([[26,48],[37,48],[35,61],[22,61]],C.stone).poly([[44,48],[55,48],[60,61],[46,61]],'#50547a').rect(22,59,14,3,C.silver).rect(46,59,15,3,C.stone);
 g.poly([[41,18+y],[60,27+y],[59,45+y],[41,54+y],[23,45+y],[22,27+y]],C.stone).poly([[41,18+y],[41,36+y],[22,27+y]],C.silver).poly([[22,27+y],[41,36+y],[23,45+y]],'#8d91b3').poly([[60,27+y],[59,45+y],[41,36+y]],'#50547a').poly([[41,54+y],[41,36+y],[59,45+y]],'#3f4266');
 g.poly([[41,29+y],[49,43+y],[33,43+y]],C.gold).poly([[41,34+y],[45,41+y],[37,41+y]],m==='attack'?C.red:C.amber);
 const X=u;g.poly([[41+X,1+y],[56+X,12+y],[41+X,23+y],[26+X,12+y]],C.gold).poly([[41+X,1+y],[41+X,23+y],[26+X,12+y]],'#ffe39a').poly([[41+X,23+y],[56+X,12+y],[41+X,14+y]],C.amber);eye(g,31+X,9+y,m);eye(g,41+X,9+y,m);if(m==='attack')g.rect(33,17+y,12,3,C.ink).rect(35,17+y,2,1,C.white).rect(40,17+y,2,1,C.white);else g.rect(35+X,17+y,9,1,C.ink);
 const cube=(x,yy)=>g.poly([[x,yy],[x+7,yy-4],[x+14,yy],[x+14,yy+9],[x+7,yy+13],[x,yy+9]],C.stone).poly([[x,yy],[x+7,yy-4],[x+14,yy],[x+7,yy+4]],C.mist).poly([[x+7,yy+4],[x+14,yy],[x+14,yy+9],[x+7,yy+13]],'#50547a');cube(7+a,m==='attack'?20:34-y*2);cube(61,34+y*2)},
bio(g,m,b){const op=m==='attack'?7:m==='hit'?1:3,y=b,x=m==='hit'?3:m==='attack'?-4:0;
 g.poly([[14,61],[25,51],[52,51],[66,61]],C.brown).rect(24,53,30,2,C.tan);for(const[a,l]of[[18,8],[30,5],[46,6],[58,8]])g.rect(a,56,3,l,C.brown);
 for(let i=0;i<20;i++)g.rect(40+x*(1-i/20)+Math.round(Math.sin(i/4)*3),32+i+y*(1-i/20),6,1,i%5<2?C.moss:C.green);
 const leaf=(p,c,d)=>{g.poly(p,c);g.poly([p[0],p[1],p[2]],d)};leaf([[40,50],[20,38+y],[5,45-y*2],[18,51]],C.leaf,C.green);leaf([[45,50],[60,36-y],[74,42+y*2],[62,51]],C.leaf,C.green);
 for(let i=0;i<9;i++){const a=i*.7;const px=40+x+Math.cos(a)*20,py=20+y+Math.sin(a)*15;ball(g,px,py,6,5,i%2?C.pink:'#d65f8c',C.cream,'#a03a6c')}
 ball(g,40+x,20+y,17,13,C.red,C.pink,C.maroon);g.poly([[21+x,20+y-op/2],[48+x,18+y],[50+x,26+y],[23+x,25+y+op]],C.ink).rect(27+x,24+y,14,op>3?4:2,'#a03a6c');
 for(let i=0;i<6;i++)g.poly([[23+x+i*4,18.5+y-op/2+i*.4],[27+x+i*4,18.5+y-op/2+i*.4],[25+x+i*4,23+y-op/3]],C.cream).poly([[24+x+i*4,26+y+op*.8-i*.6],[28+x+i*4,26+y+op*.8-i*.6],[26+x+i*4,22+y+op*.5]],C.cream);
 eye(g,31+x,8+y,m,5,C.leaf);eye(g,41+x,8+y,m,5,C.leaf);g.rect(53+x,15+y,3,3,C.cream).rect(50+x,10+y,2,2,C.cream)},
chem(g,m,b){const x=m==='hit'?3:m==='attack'?-3:0,y=b;
 g.poly([[31+x,16],[47+x,16],[47+x,24],[67+x,53],[64+x,60],[14+x,60],[11+x,53],[31+x,24]],C.ice).poly([[28+x,31+y],[50+x,31-y],[66+x,53],[63+x,59],[15+x,59],[12+x,53]],C.leaf).poly([[52+x,34],[66+x,53],[63+x,59],[46+x,59]],C.green).rect(27+x,12,24,5,C.silver).rect(27+x,15,24,2,C.stone).rect(33+x,18,2,10,C.white);
 for(const[a,c]of[[22,50],[30,38],[54,48],[45,55],[36,56],[49,38]]){const q=(c-b*3);g.rect(a+x,q,3,3,C.cream).set(a+1+x,q+1,C.leaf)}
 g.poly([[31+x,12],[33+x,4-y],[37+x,8],[40+x,0+y],[43+x,8],[46+x,3+y],[48+x,12]],m==='attack'?C.red:C.amber).poly([[35+x,12],[38+x,6],[42+x,12]],C.gold);
 eye(g,26+x,40+y,m,6,C.red);eye(g,40+x,40+y,m,6,C.red);if(m==='attack')g.rect(29+x,49,15,6,C.ink).rect(31+x,49,3,2,C.white).rect(38+x,49,3,2,C.white).rect(33+x,53,8,2,C.red);else g.rect(31+x,50+y,11,2,C.ink);
 const goo=(sx,dir,h)=>{for(let i=0;i<13;i++)g.rect(sx+dir*i,45-Math.round(Math.sin(i/12*2.2)*h),3,5,i%4===0?C.cream:C.leaf)};goo(14+x,-1,m==='attack'?20:7+y*2);goo(60+x,1,8-y*2)},
phys(g,m,b){const x=m==='hit'?3:m==='attack'?-4:0,y=b;
 const bolt=(sx,sy,d,c)=>g.poly([[sx,sy],[sx+d*9,sy-3],[sx+d*7,sy+3],[sx+d*17,sy+1],[sx+d*5,sy+11],[sx+d*7,sy+5],[sx,sy+7]],c);
 for(let i=0;i<120;i++){const a=i/120*6.283;if(Math.sin(a)<0)g.rect(39+x+Math.cos(a)*33,29+y+Math.sin(a)*9+Math.cos(a)*-4,2,2,i%6<3?C.gold:C.amber)}
 ball(g,39+x,29+y,20,20,C.blue,C.sky,C.navy);for(const[yy,h,c]of[[18,3,C.sky],[27,2,C.lilac],[38,4,C.sky]])for(let i=19;i<60;i++)for(let j=0;j<h;j++){const q=g.get(i+x,yy+j+y);if(q===C.blue)g.set(i+x,yy+j+y+(i%9<4?0:1),c)}
 for(let i=0;i<120;i++){const a=i/120*6.283;if(Math.sin(a)>=0)g.rect(39+x+Math.cos(a)*33,31+y+Math.sin(a)*9+Math.cos(a)*-4,2,3,i%6<3?C.gold:C.amber)}
 if(m==='hit')g.map(['i.....i','.i...i.','..i.i..','...i...','..i.i..','.i...i.','i.....i'],27+x,18+y,{i:C.white});else{g.ell(30+x,23+y,8,m==='blink'?1.5:7,C.white);if(m!=='blink')g.ell(27+x,23+y,4,4,m==='attack'?C.red:C.gold).ell(26+x,23+y,2,2.5,C.ink)}
 if(m==='attack')g.poly([[22+x,15+y],[38+x,13+y],[36+x,17+y]],C.ink);
 bolt(19+x,36+y,-1,C.gold);bolt(59+x,34-y,1,C.gold);ball(g,64,8+y*2,4,4,C.silver,C.white,C.stone);g.rect(30+x,55,3,2,C.gold).rect(38+x,57,3,3,C.gold).rect(47+x,54,2,3,C.gold)},
final(g,m,b){const x=m==='hit'?3:m==='attack'?-4:0,y=b;
 g.poly([[38+x,2+y],[53+x,10+y],[58+x,28+y],[66,61],[12,61],[20+x,28+y],[24+x,10+y]],'#3a2468').poly([[38+x,2+y],[24+x,10+y],[20+x,28+y],[12,61],[26,61],[29+x,28+y]],C.violet).poly([[50+x,24+y],[58+x,28+y],[66,61],[52,61]],'#24164a');
 for(let i=0;i<9;i++)g.poly([[12+i*6,62],[15+i*6,56-(i%2)*2],[18+i*6,62]],null);
 g.poly([[27+x,11+y],[49+x,11+y],[51+x,34+y],[25+x,34+y]],C.ink).rect(28+x,12+y,20,20,C.cream).rect(28+x,12+y,20,2,C.white).rect(46+x,14+y,2,18,C.tan);
 for(const[a,c]of[[30,15],[39,15]]){if(m==='hit')g.map(['i...i','.i.i.','..i..','.i.i.','i...i'],a+x,c+y,{i:C.red});else g.ell(a+2.5+x,c+2.5+y,2.6,m==='blink'?1:2.6,C.ink).ell(a+2.5+x,c+2.5+y,1.2,1,m==='attack'?C.red:C.cream)}
 for(const a of[30,39])g.ell(a+2.5+x,25+y,2.4,2.4,C.ink).ell(a+2.5+x,25+y,1.2,1.2,m==='attack'?C.red:C.cream);g.rect(30+x,30+y,13,1,C.stone);
 const gem=(a,c,q,l)=>g.poly([[a,c-5],[a+5,c],[a,c+5],[a-5,c]],q).poly([[a,c-5],[a,c],[a-5,c]],l);gem(8+x,16+y*2,C.gold,C.cream);gem(68,14-y*2,C.mint,C.cream);gem(70,36+y*2,C.sky,C.ice);gem(6+x,m==='attack'?34:38-y*2,C.amber,C.gold);
 const hand=(hx,hy)=>{g.rect(hx,hy,7,4,C.mist).rect(hx-3,hy,3,1,C.mist).rect(hx-4,hy+2,4,1,C.mist).rect(hx-2,hy+4,3,1,C.mist)};hand(m==='attack'?12:18,m==='attack'?22:44-y);hand(56,45+y)}};
export const BOSSES={math:{name:'POLYGRATH',line:'Your angles are all wrong, little calf!',c:C.gold},bio:{name:'MOSSMAW',line:'Everything that grows ends up in my mouth!',c:C.pink},chem:{name:'VITRIOX',line:'I have reached my boiling point!',c:C.leaf},phys:{name:'GRAVOLT',line:'Resistance is useless. Feel the force!',c:C.sky},final:{name:'NULLARCH',line:'I am the empty answer sheet. Fill me if you can.',c:C.lilac}};
const bc={};export function boss(k){if(bc[k])return bc[k];const mk=(m,b=0)=>{const g=new Grid(76,62);B[k](g,m,b);return g.outline().canvas()};const o={idle:[mk('idle'),mk('idle',1)],blink:mk('blink'),hit:mk('hit'),attack:mk('attack')};
 const w=document.createElement('canvas');w.width=76;w.height=62;const x=w.getContext('2d');x.drawImage(o.hit,0,0);x.globalCompositeOperation='source-in';x.fillStyle=C.white;x.fillRect(0,0,76,62);o.white=w;return bc[k]=o}
export function heroStill(skin){const o=K;K=SKINS[skin]||SKINS.koup;const c=koup();K=o;return c}
export function icon(name,color){const I={
 math:['...##...','..#..#..','..#..#..','.#....#.','.#.##.#.','#..##..#','########','........'],bio:['.....###','...####.','..#####.','.####.#.','.###.#..','.##.#...','.#.#....','#.......'],
 chem:['..####..','...##...','...##...','..#..#..','.#....#.','.######.','########','.######.'],phys:['...###..','..###...','.###....','.######.','...###..','..###...','.##.....','#.......'],
 gear:['...##...','.######.','.##..##.','##....##','##....##','.##..##.','.######.','...##...'],target:['..####..','.#....#.','#..##..#','#.####.#','#.####.#','#..##..#','.#....#.','..####..'],all:['##....##','##....##','........','...##...','...##...','........','##....##','##....##'],lock:['..####..','.##..##.','.#....#.','########','###..###','###..###','########','########'],
 sound:['...#..#.','..##...#','####.#.#','####.#.#','####.#.#','..##...#','...#..#.','........'],mute:['...#....','..##....','####.#.#','####..#.','####.#.#','..##....','...#....','........'],
 check:['.......#','......##','.....##.','#...##..','##.##...','.###....','..#.....','........'],flag:['.#......','.#####..','.######.','.#####..','.#......','.#......','.#......','###.....'],grid:['##.##.##','##.##.##','........','##.##.##','##.##.##','........','##.##.##','##.##.##'],heart:['.##..##.','########','########','########','.######.','..####..','...##...','........'],star:['...##...','...##...','########','.######.','..####..','.######.','.##..##.','........'],book:['########','#..##..#','#..##..#','#..##..#','#..##..#','#..##..#','########','...##...'],skull:['.######.','########','#..##..#','#..##..#','########','.##..##.','.######.','.#.##.#.'],clock:['..####..','.#....#.','#..#...#','#..#...#','#..###.#','#......#','.#....#.','..####..'],cup:['########','#.####.#','#.####.#','.######.','..####..','...##...','..####..','.######.'],
 flame:['...#....','...##...','..####..','.#####..','.######.','##.####.','##..###.','.######.']}[name];
 return new Grid(8,8).map(I,0,0,{'#':color}).canvas()}
