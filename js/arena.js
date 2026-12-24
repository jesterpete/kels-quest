// The little stage above each question: Koup against the Glitches.
import {hero,foesOf,boss,BOSSES,C} from './art.js';import {drawWorld} from './scene.js';import {fx,burst,fly} from './fx.js';
export class Arena{
 constructor(cv,world,o={}){this.o=o;this.cv=cv;this.g=cv.getContext('2d');this.world=world;this.s=o.s||3;this.t=0;this.scroll=0;this.foe=0;this.mode='enter';this.mt=0;this.last=0;this.on=true;this.size();this.ro=new ResizeObserver(()=>this.size());this.ro.observe(cv.parentElement);requestAnimationFrame(n=>this.loop(n))}
 size(){const b=this.cv.parentElement.getBoundingClientRect();this.W=Math.max(80,Math.ceil(b.width/this.s));this.H=Math.ceil(b.height/this.s)||36;this.cv.width=this.W;this.cv.height=this.H;this.cv.style.width=this.W*this.s+'px';this.cv.style.height=this.H*this.s+'px';this.draw()}
 stop(){this.on=false;this.ro.disconnect()}
 set(m){this.mode=m;this.mt=0;if(fx.off)this.draw()}
 get foes(){return foesOf(this.world)}
 next(){const n=this.foes.length;this.foe=(this.foe+1+(Math.random()*(n-1)|0))%n;this.set('enter')}
 foePos(){const b=this.cv.getBoundingClientRect();return[b.left+this.fx0()*this.s+36,b.top+b.height*.55]}
 fx0(){return Math.round(Math.min(this.W-34,this.W*.72))}
 hit(){this.set('attack')}win(){this.set('attack')}miss(){this.set('miss')}
 loop(n){if(!this.on||!this.cv.isConnected){this.on=false;return}requestAnimationFrame(n=>this.loop(n));if(document.hidden||n-this.last<33)return;const d=Math.min(.08,(n-this.last)/1000);this.last=n;if(fx.off)return;this.t+=d;this.mt+=d;
  if(this.mode==='enter'){this.scroll+=d*60;if(this.mt>.45)this.set('idle')}
  if(this.mode==='attack'&&this.mt>.16&&!this.boom){this.boom=true;const[x,y]=this.foePos(),f=this.foes[this.foe%this.foes.length];burst(x,y,[f.c,f.l,C.gold,C.cream],26,1.1)}
  if(this.mode!=='attack')this.boom=false;this.draw()}
 draw(){if(!this.g)return;const g=this.g,{W,H,t,mt}=this,gy=drawWorld(g,W,H,t*.5,{world:this.world,scroll:this.scroll}),f=this.foes[this.foe%this.foes.length],hx=Math.round(Math.max(10,W*.16)),ex=this.fx0(),k=t*4|0;
  let x=hx,y=gy-24,im=hero.idle[k%4],fi=f.idle[(t*3|0)%4],fx1=ex,fy=gy-21,show=true;if(k%14===5)im=hero.blink[0];
  if(this.mode==='enter'&&!fx.off){im=hero.run[(t*12|0)%4];fx1=Math.round(ex+(1-Math.min(1,mt/.4))*50)}
  if(this.mode==='attack'){if(fx.off){im=hero.cheer[0];show=false}else if(mt<.16){im=hero.charge[0];x=Math.round(hx+(ex-hx-20)*(mt/.16))}else if(mt<.5){im=hero.charge[0];x=Math.round(ex-20-(ex-20-hx)*((mt-.16)/.34));y-=Math.round(Math.sin((mt-.16)/.34*3.14)*9);fi=f.hurt[0];fx1=ex+Math.round((mt-.16)*170);fy-=Math.round((mt-.16)*70)}else{const c=(mt*5|0)%2;im=hero.cheer[c];y-=c*4;show=false}}
  if(this.mode==='miss'){fi=f.laugh[(t*8|0)%2];if(mt<.7||fx.off){im=hero.hurt[0];if(!fx.off)x-=Math.round(Math.max(0,.3-mt)*20)}if(mt>1.4)this.mode='idle'}
  g.fillStyle='rgba(20,15,38,.45)';g.fillRect(x+7,gy+1,17,2);if(show)g.fillRect(fx1+5,gy+1,14,2);
  if(show)g.drawImage(fi,fx1,fy);g.drawImage(im,x,y+1)}
 say(text,color,big=1){const[x,y]=this.foePos();fly(text,x,y-20,color,big)}
}

// Boss stage. Modes: enter, idle, attack (Koup hits), miss (boss hits), dead, lose.
export class BossArena extends Arena{
 bx(){return Math.max(44,Math.round(Math.min(this.W-82,this.W*.62)))}
 foePos(){const b=this.cv.getBoundingClientRect();return[b.left+(this.bx()+38)*this.s,b.top+b.height*.5]}
 loop(n){if(!this.on||!this.cv.isConnected){this.on=false;return}requestAnimationFrame(n=>this.loop(n));if(document.hidden||n-this.last<33)return;const d=Math.min(.08,(n-this.last)/1000);this.last=n;if(fx.off)return;this.t+=d;this.mt+=d;const m=this.mode,k=this.mt,[x,y]=this.foePos(),c=[BOSSES[this.o.k].c,C.gold,C.cream,C.red];
  if(m==='attack'||m==='miss'){if(k>.16&&!this.boom){this.boom=true;if(m==='attack')burst(x-20,y,c,30,1.2);else{const b=this.cv.getBoundingClientRect();burst(b.left+(this.W*.1+16)*this.s,b.top+b.height*.7,[C.red,C.pink,C.cream],20)}}}else this.boom=false;
  if(m==='dead'&&k<1.5&&(this.bt=(this.bt||0)-d)<0){this.bt=.13;burst(x+(Math.random()-.5)*60*this.s,y+(Math.random()-.5)*44*this.s,c,18,1.2)}
  if(m==='enter'&&k>.5||m==='attack'&&k>1.1||m==='miss'&&k>1)this.set('idle');this.draw()}
 draw(){if(!this.g||!this.o.k)return;const g=this.g,{W,H,t,mt}=this,b=boss(this.o.k),off=fx.off,m=this.mode,gy=drawWorld(g,W,H,t*.5,{world:this.world,scroll:this.scroll}),hx=Math.round(Math.max(4,W*.1)),bx=this.bx(),k=t*4|0;
  let x=hx,y=gy-24,im=hero.idle[k%4],bi=b.idle[(t*2.2|0)%2],X=bx,Y=gy-62,show=true;if((t*4|0)%13===7)bi=b.blink;
  if(m==='enter'&&!off){im=hero.run[(t*12|0)%4];X=Math.round(bx+(1-Math.min(1,mt/.45))*90)}
  if(m==='attack'){if(off){im=hero.cheer[0];bi=b.hit}else if(mt<.16){im=hero.charge[0];x=Math.round(hx+(bx-hx-14)*(mt/.16))}else if(mt<.5){im=hero.charge[0];x=Math.round(bx-14-(bx-14-hx)*((mt-.16)/.34));y-=Math.round(Math.sin((mt-.16)/.34*3.14)*12);bi=mt<.25?b.white:b.hit;X+=Math.round(Math.sin(mt*70)*3)+3}else{const c=(mt*5|0)%2;im=hero.cheer[c];y-=c*4;if(mt<.75)bi=b.hit}}
  if(m==='miss'){bi=b.attack;if(off)im=hero.hurt[0];else{X-=Math.round(Math.sin(Math.min(1,mt/.36)*3.14)*(bx-hx-26));if(mt>.12&&mt<.85){im=hero.hurt[0];x-=Math.round(Math.max(0,.4-mt)*12)}}}
  if(m==='dead'){im=hero.cheer[off?0:(t*5|0)%2];if(off||mt>1.6)show=false;else{bi=(mt*14|0)%3?b.hit:b.white;X+=Math.round(Math.sin(mt*60)*2);Y+=Math.round(mt*mt*22)}}
  if(m==='lose'){im=hero.hurt[0];bi=(t*3|0)%2?b.attack:b.idle[0]}
  g.fillStyle='rgba(20,15,38,.45)';g.fillRect(x+7,gy+1,17,2);if(show)g.fillRect(X+10,gy+1,56,2);
  if(show){g.save();g.beginPath();g.rect(0,0,W,gy+2);g.clip();g.drawImage(bi,X,Y);g.restore()}g.drawImage(im,x,y+1)}
}
