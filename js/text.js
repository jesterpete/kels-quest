import {save} from './store.js';
import {wrap} from './khmer.js';
export const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const G='\u00a0',END='</span></span></span>';
// Numbers stay with their units, "=" stays with its value, and Khmer words stay whole.
const glue=s=>wrap(s.replace(/([\d)²³]) (?=[A-Za-zΩ°µμ%])(?=(?:[a-zA-ZΩ°µμ]{1,3}|mol|torr|[a-zA-ZΩ°µμ·]+\/[^\s]+|[A-Za-z]+[²³])(?:[\s,.;:?!)។៖]|$))/g,'$1'+G).replace(/(^|[\s(;,])([^\s(]{1,6}) ([=≈<>]) (?=\S)/g,`$1$2${G}$3${G}`));
// A formula takes what belongs to it (" = 10", " m/s", "?"), so none of it starts a line alone.
const U='(?:[cmkdn]?m|[mk]?g|mol|ms|s|min|h|N|[kM]?J|[mk]?V|m?A|[kM]?W|K|[kM]?Ω|k?Pa|atm|[kM]?Hz|m?L|eV|C|T|°C|%|[A-Za-zΩ°µ·]+[²³]|[A-Za-zΩ°µ·²³]+\\/[^\\s,;)។?]+)(?=[\\s,.;:?!)។៖]|$)';
const tail=new RegExp(`^(?: [=≈] [^\\s,;)។?]+)?(?: ${U})?[)\\]»”"]*(?: ?\\.\\.\\.[។]?|[។៖៕,.;:?!%ៗ)]+)?`);
export const tex=s=>{const l=s.split('$');let o='';l.forEach((p,i)=>{if(i%2===0){if(i&&o.endsWith(END)){const m=tail.exec(p)[0];if(m){o=o.slice(0,-END.length)+`<span class="pt">${esc(m)}</span>`+END;p=p.slice(m.length)}}if(i<l.length-1)p=p.replace(/ ([=≈]) $/,G+'$1'+G);o+=esc(glue(p))}else try{o+=katex.renderToString(p,{throwOnError:false,strict:false})}catch{o+=esc(p)}});return o};
export const L=['ក','ខ','គ','ឃ'];
export function both(km,en,a='t-km',b='t-en',lang=save.set.lang){const k=`<div class="${a}" lang="km">${tex(km)}</div>`,e=`<div class="${b}" lang="en">${tex(en)}</div>`;return lang==='km'?k:lang==='en'?e:k+e}
export function choice(c){return c.length===1?`<div class="k">${tex(c[0])}</div>`:both(c[0],c[1],'k','e')}
const figs=new Map();let uid=0,all=null;
export async function figure(q){if(!q.f)return'';if(q.f==='missing')return null;if(!figs.has(q.f)){try{all||=fetch('data/figures.json').then(r=>{if(!r.ok)throw 0;return r.json()});const t=(await all)[q.f];if(!t)return null;figs.set(q.f,t)}catch{all=null;return null}}
 const n='f'+(++uid)+'-';return figs.get(q.f).replace(/\bid="([^"]+)"/g,`id="${n}$1"`).replace(/url\(#([^)]+)\)/g,`url(#${n}$1)`).replace(/href="#([^"]+)"/g,`href="#${n}$1"`)}
export const figText=q=>figs.get(q.f);
