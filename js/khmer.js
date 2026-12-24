// Keeps Khmer words whole at line ends. Khmer has no spaces between words, and browsers guess wrong on science words.
// Between words: an invisible space (may break here). Inside a word: an invisible joiner (never break here).
import {WORDS} from './words.js';
const W=new Map(WORDS.split(' ').map((w,i)=>[w,i])),N=W.size,Z='\u200b',J='\u2060';
export const parts=s=>s.match(/[\u1780-\u17b3](?:\u17d2[\u1780-\u17b3]|[\u17b6-\u17d1\u17d3\u17dd])*|[^]/gu)||[];
let max=1;for(const w of W.keys())max=Math.max(max,parts(w).length);
// The reading with the fewest unknown letters, then the fewest words, then the most common words.
export function words(run){const c=parts(run),n=c.length,best=[[0,-1]];for(let i=1;i<=n;i++){best[i]=[best[i-1][0]+30,i-1,1];let w='';for(let j=i-1;j>=0&&i-j<=max;j--){w=c[j]+w;const r=W.get(w);if(r!==undefined){const k=best[j][0]+10+3*r/N;if(k<best[i][0])best[i]=[k,j]}}}
 const o=[];for(let i=n;i>0;i=best[i][1])o.unshift([c.slice(best[i][1],i),best[i][2]]);const r=[];for(const[p,u]of o){if(u&&r.length&&r.at(-1)[1])r.at(-1)[0].push(...p);else r.push([p,u])}return r.map(([p,u])=>[p,!!u])}
const seen=new Map();
export function wrap(s){return s.replace(/[\u1780-\u17d3\u17dd]{2,}/g,r=>{let v=seen.get(r);if(!v)seen.set(r,v=words(r).map(([p])=>p.join(J)).join(Z));return v})}
