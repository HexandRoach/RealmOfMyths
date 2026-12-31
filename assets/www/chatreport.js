// chatreport.js (1.0.37): click a chat line to report that player. Sends /report NAME reason through normal chat; the server logs it, hides that player for you, and auto-mutes after 3 reports.
(function(){
'use strict';
const log=document.getElementById('rom-chat-log');if(!log)return;
function tag(n){if(n.nodeType===1&&n.parentNode===log&&!n.dataset.rp){n.dataset.rp='1';n.style.cursor='pointer';n.title='Click to report this player'}}
new MutationObserver(ms=>{for(const m of ms)m.addedNodes.forEach(tag)}).observe(log,{childList:true});
log.addEventListener('click',e=>{const d=e.target.closest&&e.target.closest('#rom-chat-log>div');if(!d||!globalThis.SOCIAL)return;const t=d.textContent,i=t.indexOf(': ');
 if(i<1||/^DUNGEON/.test(t)||/\[offline\]/.test(t.slice(0,i)))return;const name=t.slice(0,i);
 SOCIAL.open(false);setTimeout(()=>{const inp=document.getElementById('rom-chat-input');if(inp){inp.value='/report '+name+' ';inp.focus()}},60)});
})();
