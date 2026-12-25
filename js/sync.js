// Keeps progress the same on every device, in the Claude version only (the artifact's own private storage).
// Path: data/users/<you>/<device>. Only you can read it. Elsewhere this file does nothing.
import {save,persist,hooks} from './store.js';import * as M from './merge.js';
export const sync={state:'off',changed:null};const say=s=>{sync.state=s;const e=document.querySelector('#sy');if(e)e.textContent=text()};
// A restore before the other devices' progress has arrived would count it twice.
export const canRestore=()=>!globalThis.claude?.use||ready;
export const text=()=>({off:'Your progress is saved on this device only.',wait:'Connecting to your Claude account...',on:'Your progress is saved to your Claude account and follows you to your other devices.',save:'Saving to your Claude account...',late:'Could not reach your Claude account. Progress is saved here and will sync later.',stop:'Syncing is not available now. Progress is saved on this device only.'})[sync.state];
const mint=()=>'d-'+Array.from(crypto.getRandomValues(new Uint8Array(8)),b=>b.toString(16).padStart(2,'0')).join('');
// Same content gives the same text, whatever order the fields come in.
const sig=v=>JSON.stringify(v,(k,x)=>x&&typeof x==='object'&&!Array.isArray(x)?Object.fromEntries(Object.entries(x).sort(([a],[b])=>a<b?-1:1)):x);
let others=M.empty(),me=null,ready=false,sent='',busy=false,timer=0,wait=3000;
const mine=()=>M.share(save,others);
export async function startSync(){const use=globalThis.claude?.use;if(!use)return;say('wait');try{const[db,user]=await Promise.all([claude.use('db'),claude.use('user')]),uid=db&&user&&await user.id();if(!uid)return say('off');
  if(save.sync&&save.sync.uid!==uid)return say('stop'); // someone else's progress is in this browser: never mix
  if(save.sync)others=M.clean(save.sync.others);else save.sync={uid,dev:mint()};const col=db.collection('data/users/'+uid);me=col.doc(save.sync.dev);
  const late=setTimeout(()=>say('late'),10000);
  col.onSnapshot(s=>{if(s.metadata.fromCache||s.metadata.hasPendingWrites)return;clearTimeout(late);const was=sig(M.add([mine(),others]));let own=mine();const list=[];
   for(const d of s.docs)if(d.id===save.sync.dev){const o=M.clean(d.data());own=M.same([own,o]);sent=sig(o)}else list.push(M.clean(d.data()));
   others=M.add(list);const all=M.add([own,others]);save.sync.others=others;ready=true;if(sig(all)!==was){M.fill(save,all);sync.changed?.()}persist();if(!busy)say('on');plan(0)},
   e=>{clearTimeout(late);ready=false;say('stop');console.warn('sync',e.code)});
  hooks.push(()=>plan(wait));document.addEventListener('visibilitychange',()=>{if(document.hidden?timer:sync.state==='late'){wait=3000;plan(0)}});addEventListener('online',()=>{wait=3000;plan(0)})}catch(e){say('stop');console.warn('sync',e?.code||e)}}
// One write at a time, only when this device earned something new.
function plan(ms){if(!ready||busy)return;if(sig(M.clean(mine()))===sent)return;clearTimeout(timer);timer=setTimeout(push,ms)}
async function push(){timer=0;if(busy||!ready)return;const o=JSON.parse(JSON.stringify(M.clean(mine()))),j=sig(o);if(j===sent)return;if(!Object.keys(o.rec).length&&!o.c.xp&&!o.look&&!Object.keys(o.place).length){return}busy=true;say('save');let next=wait;
 try{await me.set(o);sent=j;wait=3000;say('on')}catch(e){if(['unavailable','resource_exhausted'].includes(e.code)||!e.code){wait=Math.min(60000,wait*2);next=wait+Math.random()*1000;say('late')}else{ready=false;say('stop')}console.warn('sync',e.code)}
 busy=false;plan(next)}
