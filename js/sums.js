// The calculator's maths. No screen code here, so it can be tested on its own.
export const FNS=['sin(','cos(','tan(','sin⁻¹(','cos⁻¹(','tan⁻¹(','log(','ln(','√(','∛('];
const LEX=/\s*(\d+\.?\d*|\.\d+|(?:sin|cos|tan)(?:⁻¹)?\(|log\(|ln\(|√\(|∛\(|Ans|[πeE+\-×÷^()!%²])/y;
const bad=t=>{throw Error(t)},ok=n=>Number.isFinite(n)?n:bad('Math error');
// Tiny leftovers of computer arithmetic (0.3 - 0.1 - 0.2) become a true zero.
const add=(a,b)=>{const r=a+b;return Math.abs(r)<4e-16*Math.max(Math.abs(a),Math.abs(b))?0:r};
const near=n=>Math.abs(n)<1e-15?0:n;
export function calculate(text,{deg=true,ans=0}={}){
 const T=[];LEX.lastIndex=0;for(let i=0;i<text.length;){LEX.lastIndex=i;const m=LEX.exec(text);if(!m)bad('Check the sum');T.push(m[1]);i=LEX.lastIndex}
 if(!T.length)bad('Check the sum');
 let p=0;const eat=t=>T[p]===t&&(p++,true),rad=x=>deg?x*Math.PI/180:x,out=x=>deg?x*180/Math.PI:x;
 const fn={'sin(':x=>near(Math.sin(rad(x))),'cos(':x=>near(Math.cos(rad(x))),'tan(':x=>{const c=near(Math.cos(rad(x)));return c?near(Math.tan(rad(x))):NaN},'sin⁻¹(':x=>out(Math.asin(x)),'cos⁻¹(':x=>out(Math.acos(x)),'tan⁻¹(':x=>out(Math.atan(x)),'log(':x=>x>0?Math.log10(x):NaN,'ln(':x=>x>0?Math.log(x):NaN,'√(':Math.sqrt,'∛(':Math.cbrt};
 const sum=()=>{let a=mul();for(;;)if(eat('+'))a=add(a,mul());else if(eat('-'))a=add(a,-mul());else return ok(a)};
 const mul=()=>{let a=neg();for(;;)if(eat('×'))a*=neg();else if(eat('÷')){const b=neg();if(!b)bad('Cannot divide by 0');a/=b}else return ok(a)};
 const neg=()=>eat('-')?-neg():eat('+')?neg():pow();
 const pow=()=>{const a=post();if(!eat('^'))return a;const b=neg();if(!a&&b<=0)bad('Math error');return ok(a**b)};
 const post=()=>{let a=atom();for(;;)if(eat('²'))a=ok(a*a);else if(eat('%'))a/=100;else if(eat('!')){if(a<0||a%1||a>170)bad('Math error');let f=1;for(let i=2;i<=a;i++)f*=i;a=f}else return a};
 const atom=()=>{const t=T[p++];if(t===undefined)bad('Check the sum');
  if(/^[\d.]/.test(t)){if(!eat('E'))return+t;const s=eat('-')?'-':(eat('+'),'');if(!/^\d+$/.test(T[p]||''))bad('Check the sum');return ok(+(t+'e'+s+T[p++]))}
  if(t==='π')return Math.PI;if(t==='e')return Math.E;if(t==='Ans')return ans;
  if(t==='('||fn[t]){const v=sum();if(!eat(')')&&p<T.length)bad('Check the sum');return t==='('?v:ok(fn[t](v))}
  bad('Check the sum')};
 const v=sum();if(p<T.length)bad('Check the sum');return v}
// Up to 10 digits, like a school calculator. Very big and very small numbers as a ×10^n.
export function shown(n){if(!n)return'0';const r=+n.toPrecision(10),a=Math.abs(r);if(a>=1e10||a<1e-6){const[m,x]=r.toExponential().split('e');return m+'×10^'+(+x)}return a<1e-3?r.toFixed(16).replace(/0+$/,''):String(r)}
