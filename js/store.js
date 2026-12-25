// Progress is saved on this device. In the Claude version sync.js also shares it between devices.
import {vol} from './audio.js';
const K='kouprey-quest';
const fresh=()=>({v:1,xp:0,rec:{},quizzes:0,answered:0,right:0,bestCombo:0,perfect:0,perfect20:0,sranks:0,cleared:0,day:{last:'',n:0,best:0},days:{},lookT:0,boss:{},exams:[],got:{},open:{},place:{},runs:{},skin:'koup',theme:'dusk',scr:'math',set:{lang:'both',music:.5,sound:.8,mute:false,calm:matchMedia('(prefers-reduced-motion: reduce)').matches}});
export let ok=true;
function load(){try{const s=JSON.parse(localStorage.getItem(K));if(s&&s.v===1&&s.rec){const d=fresh();return{...d,...s,set:{...d.set,...s.set}}}if(s)localStorage.setItem(K+'-old',JSON.stringify(s))}catch(e){const raw=(()=>{try{return localStorage.getItem(K)}catch{return null}})();if(raw)try{localStorage.setItem(K+'-old',raw)}catch{}}return fresh()}
export const save=load();
export const hooks=[];
export function persist(){hooks.forEach(f=>f());try{localStorage.setItem(K,JSON.stringify(save));ok=true}catch{ok=false}return ok}
export function applyVol(){vol.music=save.set.music;vol.sound=save.set.sound;vol.mute=save.set.mute}
