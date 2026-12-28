// Calculator: a tab on the right edge that slides open. Shown wherever there is a question or a note (see #calc in style.css).
import {calculate,shown,FNS} from './sums.js';
import {sfx} from './audio.js';
const KEYS=[['deg','DEG','f'],['sin(','sin','f'],['cos(','cos','f'],['tan(','tan','f'],['2nd','2nd','f'],
 ['log(','log','f'],['ln(','ln','f'],['√(','√','f'],['^','xʸ','f'],['²','x²','f'],
 ['(','('],[')',')'],['!','n!','f'],['%','%'],['π','π','f'],
 ['7','7','n'],['8','8','n'],['9','9','n'],['del','DEL','r'],['ac','AC','r'],
 ['4','4','n'],['5','5','n'],['6','6','n'],['×','×'],['÷','÷'],
 ['1','1','n'],['2','2','n'],['3','3','n'],['+','+'],['-','-'],
 ['0','0','n'],['.','.','n'],['E','×10ⁿ','f'],['Ans','Ans','f'],['=','=','g']];
const SECOND={'sin(':['sin⁻¹(','sin⁻¹'],'cos(':['cos⁻¹(','cos⁻¹'],'tan(':['tan⁻¹(','tan⁻¹'],'√(':['∛(','∛'],'π':['e','e']};
const NAMES={'del':'Delete','ac':'Clear all','2nd':'Second functions','^':'Power','²':'Squared','÷':'Divide','×':'Times','-':'Minus','+':'Plus','=':'Equals','E':'Times ten to the power','√(':'Square root','∛(':'Cube root','!':'Factorial'};
let T=[],ans=0,done=false,deg=true,second=false,open=false;
const el=document.createElement('section');el.id='calc';el.setAttribute('aria-label','Calculator');el.tabIndex=-1;
el.innerHTML=`<button class="ctab" aria-expanded="false" aria-controls="cbody" aria-label="Open calculator"><svg viewBox="0 0 12 14" width="24" height="28" shape-rendering="crispEdges" aria-hidden="true"><path fill="#140f26" d="M0 0h12v14H0z"/><path fill="#74e0b0" d="M2 2h8v3H2z"/><path fill="#fff3d6" d="M2 7h2v2H2zM5 7h2v2H5zM2 10h2v2H2zM5 10h2v2H5z"/><path fill="#f0893a" d="M8 7h2v5H8z"/></svg><span aria-hidden="true">▶</span></button><div id="cbody" inert><div class="cscr"><div class="cin"></div><div class="cout" role="status">0</div></div><div class="ckeys">${KEYS.map(([k,t,c=''])=>`<button data-c="${k}" class="${c}" ${NAMES[k]?`aria-label="${NAMES[k]}"`:''}>${t}</button>`).join('')}</div></div>`;
document.body.append(el);
const $=s=>el.querySelector(s),tab=$('.ctab'),body=$('#cbody'),IN=$('.cin'),OUT=$('.cout'),pretty=t=>t.replaceAll('E','×10^').replaceAll('-','−');
const draw=()=>{IN.textContent=pretty(T.join(''));IN.scrollTop=1e4};
const say=(t,err=false)=>{OUT.textContent=t;OUT.classList.toggle('err',err)};
function toggle(o=!open){open=o;el.classList.toggle('on',open);document.body.classList.toggle('calcon',open);body.inert=!open;tab.setAttribute('aria-expanded',open);tab.setAttribute('aria-label',open?'Minimize calculator':'Open calculator');sfx('click');open?el.focus({preventScroll:true}):tab.focus({preventScroll:true,focusVisible:false})}
const OP=['+','-','×','÷'],ends=t=>t!==undefined&&(/^[\d.πe²!%)]$/.test(t)||t==='Ans');
export function press(k){sfx('click');
 if(k==='deg'){deg=!deg;$('[data-c=deg]').textContent=deg?'DEG':'RAD';if(done){T=T.slice();equals()}return}
 if(k==='2nd'){second=!second;seconds();return}
 if(k==='ac'){T=[];done=false;say('0');return draw()}
 if(k==='del'){if(done)done=false;T.pop();say('0');return draw()}
 if(k==='=')return equals();
 const last=()=>T[T.length-1];
 // After an answer: + − × ÷ and powers go on from it, anything else starts a new sum.
 if(done){done=false;T=OP.includes(k)||'^²!%'.includes(k)?['Ans']:[];say('0')}
 if(T.length>=80)return;
 if(OP.includes(k)){if(last()==='E'&&k!=='-')return;if(!T.length&&k!=='-')T.push('Ans');
  if(k==='-'){if(last()==='-'||last()==='+')T.pop()}else while(T.length>1&&OP.includes(last()))T.pop();
  if(k!=='-'&&(last()==='-'||last()?.endsWith('(')||last()==='^'))return draw();T.push(k)}
 else if('^²!%'.includes(k)||k==='E'){if(!T.length&&k!=='E')T.push('Ans');if(k==='E'?!/^[\d.]$/.test(last())||tail().includes('E'):!ends(last()))return draw();T.push(k)}
 else if(k===')'){if(!ends(last())||T.filter(t=>t.endsWith('(')).length<=T.filter(t=>t===')').length)return draw();T.push(k)}
 else{const num=/^[\d.]$/.test(k);if(k==='.'&&/[.E]/.test(tail()))return;if(ends(last())&&!(num&&/^[\d.]$/.test(last())))T.push('×');T.push(k)}
 if(second&&Object.values(SECOND).some(s=>s[0]===k)){second=false;seconds()}
 draw()}
// The number being typed, with its ×10 power.
function tail(){let s='';for(let i=T.length-1;i>=0&&(/^[\d.E]$/.test(T[i])||T[i]==='-'&&T[i-1]==='E');i--)s=T[i]+s;return s}
function equals(){if(!T.length)return;try{const v=calculate(T.join(''),{deg,ans:done?prev:ans});if(!done)prev=ans;ans=v;done=true;say(shown(v))}catch(e){done=false;say(e.message,true)}}
let prev=0;
function seconds(){const b=$('[data-c="2nd"]');b.setAttribute('aria-pressed',second);for(const[k,[k2,t2]]of Object.entries(SECOND)){const x=el.querySelector(`[data-c="${second?k:k2}"]`);if(!x)continue;x.dataset.c=second?k2:k;x.textContent=second?t2:KEYS.find(y=>y[0]===k)[1];const n=NAMES[x.dataset.c];n?x.setAttribute('aria-label',n):x.removeAttribute('aria-label')}}
seconds();
tab.onclick=()=>toggle();
$('.ckeys').onclick=e=>{const b=e.target.closest('[data-c]');if(b){press(b.dataset.c);el.focus({preventScroll:true})}};
// Typing goes to the calculator only after touching it, so 1–4 still pick answers in the quiz.
el.addEventListener('keydown',e=>{if(!open||e.metaKey||e.ctrlKey||e.altKey)return;const k={'*':'×',x:'×','/':'÷',Enter:'=',Backspace:'del',Delete:'ac',',':'.',p:'π'}[e.key]||e.key;
 if(k==='Escape'){e.preventDefault();e.stopPropagation();return toggle(false)}
 if(e.key==='Enter'&&e.target===tab){e.stopPropagation();return}
 if(k==='e'||k!=='E'&&k!=='2nd'&&k!=='deg'&&KEYS.some(x=>x[0]===k)||k==='='){e.preventDefault();e.stopPropagation();press(k)}else if(!['Tab','Shift',' '].includes(e.key))e.stopPropagation()});
// Sit just above the button bar, whatever its height.
const place=()=>{const a=document.querySelector('#app .act');el.style.setProperty('--ab',(a?a.offsetHeight:0)+'px')};
let due=0;new MutationObserver(()=>{if(!due)due=requestAnimationFrame(()=>{due=0;place()})}).observe(document.getElementById('app'),{childList:true,subtree:true,attributes:true,attributeFilter:['class']});addEventListener('resize',place);
