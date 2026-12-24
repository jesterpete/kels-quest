// The world map: one island, five places, one path. Drawn small and scaled up, like the rest of the art.
import {C,Grid,hero,foes} from './art.js';
export const PLACES=['math','bio','chem','phys','final'];
const rnd=s=>{s=Math.sin(s*127.1+11.7)*43758.5453;return s-Math.floor(s)};
const h2=(x,y)=>rnd(x*3.17+y*57.3),noise=(x,y,k)=>{x/=k;y/=k;const a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b,p=u*u*(3-2*u),q=v*v*(3-2*v);return(h2(a,b)*(1-p)+h2(a+1,b)*p)*(1-q)+(h2(a,b+1)*(1-p)+h2(a+1,b+1)*p)*q};
/* ---------- buildings ---------- */
const lotus=(g,x,base,w,h,a,b,d)=>{const n=Math.round(h/5);for(let i=0;i<n;i++){const t=(i+1)/n,hw=Math.max(1,Math.round(w/2*Math.sqrt(1-(1-t)**2))),y=Math.round(base-h+i*h/n),e=Math.ceil(h/n);g.rect(x-hw,y,hw*2+1,e,a).rect(x-hw,y,Math.max(1,hw>>1),e,b).rect(x+Math.ceil(hw/2),y,Math.floor(hw/2)+1,e,d).rect(x-hw,y+e-1,hw*2+1,1,d)}g.rect(x,base-h-3,1,3,C.gold).rect(x,base-h-4,1,1,C.cream)};
const HOUSE={
math(){const g=new Grid(56,46),a='#e0a94c',b='#ffd980',d='#a8692f';lotus(g,12,38,12,17,a,b,d);lotus(g,44,38,12,17,a,b,d);lotus(g,20,37,12,23,a,b,d);lotus(g,36,37,12,23,a,b,d);lotus(g,28,36,15,31,a,b,d);
 g.rect(5,36,46,4,a).rect(5,36,46,1,b).rect(5,39,46,1,d).rect(2,40,52,4,'#c98a3c').rect(2,40,52,1,b).rect(2,43,52,1,d);for(let x=8;x<50;x+=5)if(x<23||x>32)g.rect(x,37,2,2,d);g.rect(25,34,7,10,C.maroon).rect(26,33,5,1,C.maroon).rect(27,38,3,6,C.gold).rect(23,42,11,2,b);return g},
bio(){const g=new Grid(56,46);g.poly([[24,18],[33,18],[35,36],[42,44],[15,44],[22,36]],C.brown).rect(25,18,3,22,C.tan);for(const[x,l]of[[11,3],[16,6],[38,6],[44,3]])g.rect(x,44-l,3,l,C.brown);
 g.ell(28,13,20,11,C.green).ell(13,18,10,7,C.green).ell(43,18,10,7,C.green).ell(24,9,13,6,'#55a856').ell(11,16,7,4,'#55a856').ell(41,15,7,4,'#55a856').ell(21,7,7,3,C.leaf).ell(9,14,3,1.5,C.leaf).ell(39,13,4,1.5,C.leaf);
 for(const[x,y]of[[16,20],[30,17],[37,9],[46,21],[24,14]])g.rect(x,y,3,3,C.pink).set(x+1,y+1,C.gold);g.rect(26,33,6,11,C.ink).rect(27,34,4,10,C.gold).rect(6,41,6,3,C.red).rect(8,39,2,2,C.red).set(8,41,C.cream).rect(47,42,5,2,C.leaf);return g},
chem(){const g=new Grid(56,46);g.poly([[21,10],[35,10],[52,44],[4,44]],'#7d3a33').poly([[21,10],[27,10],[24,44],[4,44]],'#a3503c').poly([[31,10],[35,10],[52,44],[42,44]],'#55252a').rect(20,9,16,3,C.amber).rect(22,8,12,2,C.gold);
 g.poly([[26,11],[31,11],[33,22],[30,32],[34,44],[25,44],[27,32],[24,20]],C.amber).poly([[27,11],[30,11],[31,21],[29,32],[31,44],[28,44],[28,31],[26,20]],C.gold);
 g.rect(6,24,6,20,C.stone).rect(6,24,2,20,C.silver).rect(5,22,8,3,C.silver).rect(6,30,6,2,C.red).poly([[44,28],[48,28],[48,34],[53,44],[39,44],[44,34]],C.ice).poly([[43,37],[49,37],[53,44],[39,44]],C.leaf).rect(43,27,6,2,C.silver).set(45,40,C.cream).set(48,42,C.cream);return g},
phys(){const g=new Grid(56,46);g.rect(14,28,28,16,C.silver).rect(14,28,7,16,C.white).rect(35,28,7,16,C.stone).rect(12,42,32,3,C.stone).rect(12,42,32,1,C.silver);g.ell(28,27,14,13,C.sky).ell(24,24,8,8,C.ice).rect(13,28,30,2,C.blue).rect(14,30,28,1,C.stone);
 g.poly([[29,14],[36,8],[41,14],[33,22]],C.navy).poly([[36,8],[45,1],[50,7],[41,14]],C.stone).poly([[36,8],[45,1],[47,3],[38,11]],C.silver).rect(45,1,5,6,C.gold);g.rect(25,34,7,10,C.navy).rect(27,36,3,8,C.gold).rect(17,33,4,4,C.gold).rect(36,33,4,4,C.gold);g.rect(6,18,1,26,C.silver).rect(3,18,7,1,C.silver).rect(4,21,5,1,C.silver).rect(5,15,3,3,C.gold);return g},
final(){const g=new Grid(72,54),a='#4b3580',b='#7657b8',d='#2b1a54';for(const[x,w,y]of[[4,13,24],[55,13,24],[15,12,15],[45,12,15]]){g.rect(x,y,w,52-y,a).rect(x,y,3,52-y,b).rect(x+w-3,y,3,52-y,d);for(let i=0;i<w;i+=4)g.rect(x+i,y-2,2,2,b);g.rect(x+(w>>1)-1,y+6,3,5,C.gold)}
 g.rect(25,18,22,34,a).rect(25,18,4,34,b).rect(43,18,4,34,d).poly([[22,19],[36,3],[50,19]],C.maroon).poly([[22,19],[36,3],[36,19]],C.red);g.rect(29,22,14,11,C.cream).rect(29,22,14,1,C.white);for(const x of[31,38])g.rect(x,25,3,3,C.ink).set(x+1,26,C.red);g.rect(32,30,8,1,C.ink);g.rect(30,37,12,15,C.ink).rect(31,36,10,1,C.ink).rect(32,39,2,13,C.stone).rect(36,39,2,13,C.stone).rect(39,39,2,13,C.stone);g.rect(2,50,68,3,d).rect(2,50,68,1,b);return g}};
const cache={};export const house=k=>cache[k]||(cache[k]=HOUSE[k]().outline().canvas());
const bit=(id,rows,key)=>cache['b'+id]||(cache['b'+id]=new Grid(rows[0].length+2,rows.length+2).map(rows,1,1,key).outline().canvas());
const BITS={
math:[()=>bit('sp',['..ll.ll..','.lgglggl.','l.gglgg.l','..lgbgl..','....b....','....b....','....b....','....b....'],{l:C.leaf,g:C.green,b:C.brown}),()=>bit('st',['.sss.','sswss','ddddd'],{s:C.tan,w:C.cream,d:C.brown}),()=>bit('lo',['..p..','.ppp.','lplpl','.lll.'],{p:C.pink,l:C.green})],
bio:[()=>bit('tr',['..lll..','.lllgg.','lllgggg','llggggg','.ggggg.','...b...','...b...'],{l:C.leaf,g:C.green,b:C.brown}),()=>bit('bu',['.ll..','llggg','ggggg'],{l:C.leaf,g:C.green}),()=>bit('mu',['.rrr.','rwrrw','..c..','..c..'],{r:C.red,w:C.cream,c:C.cream})],
chem:[()=>bit('ro',['..ss..','.ssdd.','ssdddd'],{s:'#8c5a55',d:'#5a3036'}),()=>bit('la',['.aaaa.','aaggaa','.aaaa.'],{a:C.amber,g:C.gold}),()=>bit('ch',['sd','sd','rr','sd','sd','sd'],{s:C.silver,d:C.stone,r:C.red})],
phys:[()=>bit('pi',['...w...','..wws..','..sss..','.wwsss.','.sssss.','wwsssss','...b...'],{w:C.white,s:C.teal,b:C.brown}),()=>bit('cr',['..i..','.iis.','.iss.','iisss','iisss'],{i:C.ice,s:C.sky}),()=>bit('sn',['.www..','wwwwi.','wwwiii'],{w:C.white,i:C.ice})],
final:[()=>bit('de',['b...b..','.b.b..b','..bb.b.','...bb..','...b...','...b...'],{b:'#7a62a0'}),()=>bit('pg',['ccccc','cttcc','ccccc','ctttc','cccc.'],{c:C.cream,t:C.stone}),()=>bit('gr',['.vv.','vvdd','vvdd'],{v:C.lilac,d:C.violet})]};
const LAND={math:['#d9ae62','#e6c27a','#c2954c'],bio:['#4e9a50','#64b05c','#3d8246'],chem:['#8a4238','#9d5342','#70322f'],phys:['#a9cfe6','#c6e4f2','#8bb6d6'],final:['#54407f','#654e94','#43316a']};
/* ---------- layout: up the screen on a phone, across it on a laptop ---------- */
export function layout(W,H){const tall=W<H*1.15,p=tall?[[.26,.895],[.73,.725],[.27,.555],[.73,.385],[.47,.215]]:[[.15,.8],[.33,.52],[.5,.82],[.69,.53],[.89,.68]];
 const nodes=PLACES.map((k,i)=>{const x=Math.round(p[i][0]*W),y=Math.round(p[i][1]*H);return{k,x,y,px:x+(tall?[31,-31,31,-31,40][i]:[34,34,34,34,-40][i]),py:y+1}});
 // Path: from the shore to each place, sampled every pixel or so.
 const start=tall?[Math.round(W*.62),H-7]:[12,Math.round(H*.93)],pts=[{x:start[0],y:start[1],i:0}];let a=start;nodes.forEach((n,i)=>{const b=[n.px,n.py],L=Math.hypot(b[0]-a[0],b[1]-a[1]),c1=tall?[a[0]+(b[0]-a[0])*.1,a[1]+(b[1]-a[1])*.55]:[a[0]+(b[0]-a[0])*.5,a[1]],c2=tall?[b[0]-(b[0]-a[0])*.1,a[1]+(b[1]-a[1])*.45]:[a[0]+(b[0]-a[0])*.5,b[1]],N=Math.max(8,Math.round(L));
  for(let s=1;s<=N;s++){const t=s/N,u=1-t;pts.push({x:u*u*u*a[0]+3*u*u*t*c1[0]+3*u*t*t*c2[0]+t*t*t*b[0],y:u*u*u*a[1]+3*u*u*t*c1[1]+3*u*t*t*c2[1]+t*t*t*b[1],i})}n.at=pts.length-1;a=b});return{W,H,tall,nodes,pts}}
// The parts that do not move. lit[k] = share of that world's questions seen: its stretch of path fills with gold.
export function ground(M,lit){const{W,H,tall,nodes,pts}=M,cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d'),im=g.createImageData(W,H),D=im.data,hex=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16)),pal=Object.fromEntries(PLACES.map(k=>[k,LAND[k].map(hex)])),sea=['#1d4f86','#235c98'].map(hex),foam=hex('#bfe6f2'),beach=hex('#ecd49a'),beach2=hex('#cfae6e');
 const own=new Uint8Array(W*H),shore=(x,y)=>Math.min(x,W-1-x,y,H-1-y)-3-noise(x,y,17)*7;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const s=shore(x,y);let c;own[y*W+x]=9;if(s<0)c=s>-1.2?foam:sea[noise(x,y*3,9)>.55?1:0];else if(s<2.4)c=beach;else{const n=(noise(x,y,13)-.5)*22;let b=0,q=1e9;nodes.forEach((m,i)=>{const dx=x-m.x,dy=y-(m.y-14),d=tall?Math.hypot(dx*.3,dy+n):Math.hypot(dx+n,dy*.3);if(d<q){q=d;b=i}});own[y*W+x]=b;const r=h2(x,y),p=pal[PLACES[b]],m=noise(x+90,y,8);c=r>.965?p[1]:r<.03?p[2]:m>.72?p[1]:p[0]}const o=(y*W+x)*4;D[o]=c[0];D[o+1]=c[1];D[o+2]=c[2];D[o+3]=255}
 g.putImageData(im,0,0);
 for(const[w,c]of[[4,'rgba(20,15,38,.35)'],[3,'#8a6238'],[2,'#e9cf98']])for(const p of pts)g.fillStyle=c,g.fillRect(Math.round(p.x)-w,Math.round(p.y)-w+(w===4?2:0),w*2,Math.max(2,w*2-1));
 nodes.forEach((n,i)=>{const seg=pts.filter(p=>p.i===i),st=8,k=Math.floor(seg.length/st),on=lit[n.k]>0?Math.max(1,Math.round(lit[n.k]*k)):0;for(let j=0;j<k;j++){const p=seg[Math.min(seg.length-1,j*st+4)];g.fillStyle=C.ink;g.fillRect(Math.round(p.x)-2,Math.round(p.y)-2,4,3);g.fillStyle=j<on?C.gold:'#fff6e2';g.fillRect(Math.round(p.x)-1,Math.round(p.y)-2,2,2)}});
 // Trees and rocks, kept away from the path, the places and their names.
 const put=[],far=(x,y)=>pts.every(p=>Math.abs(p.x-x)>10||Math.abs(p.y-y+3)>9)&&nodes.every(n=>{const w=n.k==='final'?42:34;return x<n.x-w||x>n.x+w||y<n.y-(n.k==='final'?50:40)||y>n.y+24})&&put.every(q=>Math.hypot(q.x-x,(q.y-y)*1.4)>10);
 for(let i=0;i<900&&put.length<W*H/520;i++){const x=Math.round(rnd(i+.3)*W),y=Math.round(rnd(i+400.7)*H);if(shore(x,y)<7||shore(x,Math.max(0,y-9))<3||!far(x,y))continue;const o=own[y*W+x];if(o>4)continue;const L=BITS[PLACES[o]];put.push({x,y,im:L[rnd(i+9)<.55?0:rnd(i+77)<.6?1:2]()})}
 put.sort((a,b)=>a.y-b.y).forEach(q=>{g.fillStyle='rgba(20,15,38,.25)';g.fillRect(q.x-(q.im.width>>1)+1,q.y-1,q.im.width-1,2);g.drawImage(q.im,q.x-(q.im.width>>1),q.y-q.im.height)});
 nodes.forEach(n=>{const h=house(n.k);g.fillStyle='rgba(20,15,38,.3)';g.fillRect(n.x-(h.width>>1)+2,n.y-2,h.width-3,4);g.drawImage(h,n.x-(h.width>>1),n.y-h.height+1)});return cv}
/* ---------- the parts that move ---------- */
const flag=(g,x,y,c,t,i)=>{g.fillStyle=C.ink;g.fillRect(x-1,y-13,3,14);g.fillRect(x+1,y-13,9,7);g.fillStyle=C.silver;g.fillRect(x,y-12,1,13);g.fillStyle=c;const w=Math.sin(t*5+i)>0?1:0;g.fillRect(x+1,y-12,4,5);g.fillRect(x+5,y-12+w,4,5-w)};
export function drawMap(g,M,base,t,S){const{W,H,nodes,pts}=M;g.drawImage(base,0,0);
 g.fillStyle='#6fb4dc';for(let i=0;i<W*H/900;i++){const e=i%4,q=rnd(i+3),x=e<2?q*W:e===2?rnd(i)*5:W-1-rnd(i)*5,y=e===0?rnd(i)*4:e===1?H-1-rnd(i)*4:q*H;if(Math.sin(t*1.7+i*2.3)>.35)g.fillRect(x|0,y|0,3,1)}
 const N=k=>nodes.find(n=>n.k===k),c=N('chem'),p=N('phys'),f=N('final');
 for(let i=0;i<5;i++){const q=(t*.35+i/5)%1;g.fillStyle=`rgba(${q<.25?'240,137,58':'205,194,226'},${(1-q)*.75})`;const r=2+q*4|0;g.fillRect(c.x+Math.sin(i*2+q*4)*4-r/2|0,c.y-38-q*17|0,r,r)}
 if(t%5<.25){g.fillStyle=C.gold;[[0,0],[-2,3],[1,3],[-1,7],[2,6],[0,10]].forEach(([a,b])=>g.fillRect(p.x-22+a,p.y-44+b,2,3))}
 const bio=N('bio');for(let i=0;i<4;i++){g.fillStyle=[C.gold,C.cream][i%2];if(Math.sin(t*3+i*1.9)>0)g.fillRect(bio.x+Math.sin(t*.7+i*1.7)*26|0,bio.y-20+Math.cos(t*.9+i*2.2)*16|0,1,1)}
 const e=Math.sin(t*2.2)>0?C.red:C.amber;g.fillStyle=e;g.fillRect(f.x-4,f.y-27,1,1);g.fillRect(f.x+3,f.y-27,1,1);
 // Glitches guard the path to each world until its boss is beaten in every grade.
 nodes.forEach((n,i)=>{const w=S.wins[n.k]||[];w.forEach((_,j)=>flag(g,n.x-(n.k==='final'?34:26)+j*11,n.y-5,[C.mint,C.sky,C.pink][j%3],t,j+i));if(n.k==='final'||w.length>2)return;const a=i?nodes[i-1].at:0,q=pts[Math.round(a+(n.at-a)*(M.tall?i?.5:.64:i?.3:.2))],im=foes[n.k][i%4].idle[(t*4+i|0)%4],b=Math.abs(Math.sin(t*3+i))*3|0;g.fillStyle='rgba(20,15,38,.35)';g.fillRect(q.x-7|0,q.y|0,14,2);g.drawImage(im,q.x-12|0,q.y-22-b|0)});
 // Koup
 const q=pts[Math.max(0,Math.min(pts.length-1,Math.round(S.at)))],run=S.at!==S.to,fr=run?hero.run[(t*12|0)%4]:t%3.4<.15?hero.blink[0]:hero.idle[(t*4|0)%4],x=Math.round(q.x),y=Math.round(q.y);if(run){const z=pts[Math.max(0,Math.min(pts.length-1,Math.round(S.at)+(S.to>S.at?2:-2)))];if(Math.abs(z.x-q.x)>.4)S.left=z.x<q.x}
 g.fillStyle='rgba(20,15,38,.4)';g.fillRect(x-10,y,20,3);g.save();g.translate(x,y+3);if(S.left)g.scale(-1,1);g.drawImage(fr,-16,-27);g.restore();
 if(!run){const b=Math.sin(t*4)>0?1:0;g.fillStyle=C.ink;g.fillRect(x-4,y-35-b,9,4);g.fillRect(x-2,y-31-b,5,3);g.fillStyle=C.gold;g.fillRect(x-3,y-34-b,7,2);g.fillRect(x-1,y-32-b,3,2);g.fillRect(x,y-30-b,1,1)}
 g.fillStyle='rgba(255,255,255,.5)';for(let i=0;i<2;i++){const X=((t*(3+i*2)+i*W*.6)%(W+50)-40)|0,Y=(i?.64:.31)*H|0;for(const[a,b,w]of[[4,0,12],[0,3,24],[2,6,18]])g.fillRect(X+a,Y+b,w,3)}}
