// Backup file for progress. Export saves everything earned; Import only adds: for each question and total the higher count stays.
import {save,persist} from './store.js';import * as M from './merge.js';import {dayKey} from './progress.js';
const now=()=>M.share(save,M.empty()),count=t=>Object.keys(t.rec).length;
export const file=()=>JSON.stringify({app:'kouprey-quest',v:1,saved:new Date().toISOString(),progress:M.clean(now())});
export async function exportFile(){const filename=`kels-quest-${dayKey()}.json`,data=file();
 if(globalThis.claude?.use){const d=await claude.use('downloads');if(!d)return'Saving files is not available here.';try{await d.save({filename,data});return'Backup saved: '+filename}catch(e){return({declined:'Backup was not saved.',rate_limited:'Please wait a moment, then try again.',host_unavailable:'This app cannot save files. Open the game in a browser to export.'})[e?.code]||'Could not save the backup.'}}
 const a=document.createElement('a'),u=URL.createObjectURL(new Blob([data],{type:'application/json'}));a.href=u;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(u),10000);return'Backup saved: '+filename}
// Reads a file. Gives {error} or {seen, xp, day, apply}.
export function readBackup(t){let j;try{j=JSON.parse(t)}catch{return{error:"This is not a Kel's Quest backup file."}}if(j?.app!=='kouprey-quest'||!j.progress||typeof j.progress!=='object')return{error:"This is not a Kel's Quest backup file."};if(j.v!==1)return{error:'This backup was made by a newer version of the game.'};
 let b;try{b=M.clean(j.progress)}catch{return{error:'This backup file is damaged.'}}const d=new Date(j.saved);return{seen:count(b),xp:b.c.xp,day:isNaN(d)?'unknown day':dayKey(d),apply(){const was=count(now());M.fill(save,M.same([now(),b]));persist();return count(now())-was}}}
