// Install and offline. A new version only takes over on the title screen, never in the middle of a quiz.
let ask=null;const had=!!navigator.serviceWorker?.controller;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;globalThis.kqInstall=async()=>{const a=ask;if(!a)return false;ask=null;delete globalThis.kqInstall;a.prompt();return(await a.userChoice).outcome==='accepted'}});
addEventListener('appinstalled',()=>{delete globalThis.kqInstall});
const idle=()=>!document.querySelector('#app')?.children.length||!!document.querySelector('#app .start');
if('serviceWorker'in navigator){let done=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!done&&idle()){done=true;location.reload()}});
 // Asks again every second while the title screen shows, until the new version has taken over.
 navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>setInterval(()=>{if(r.waiting&&navigator.serviceWorker.controller&&idle())r.waiting.postMessage('now')},1000)).catch(e=>console.warn('offline',e));
 navigator.storage?.persist?.().catch(()=>{})}
