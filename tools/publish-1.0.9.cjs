const fs=require('fs');
const edits=[
[
"assets/www/social.js",
"#rom-chat-log{max-height:110px;overflow:auto;background:#110d1bbd;padding:5px;pointer-events:auto;overflow-wrap:anywhere}",
"#rom-chat-log{max-height:52px;overflow:auto;background:#110d1b99;padding:3px 6px;border-radius:8px;margin-bottom:5px;width:fit-content;max-width:100%;font-size:11px;line-height:1.25;pointer-events:auto;overflow-wrap:anywhere;scrollbar-width:none}#rom-chat-log::-webkit-scrollbar{display:none}#rom-chat-log:empty{display:none}#rom-chat.open #rom-chat-log{max-height:96px}"
],
[
"assets/www/social.js",
"#rom-chat-toggle{pointer-events:auto;background:#30243e;color:#ffe1a0;border:1px solid #80639a;padding:5px;margin-top:3px;font:12px monospace}",
"#rom-chat-toggle{pointer-events:auto;position:relative;width:44px;height:40px;padding:0;margin:0;background:#3a2a52;border:2px solid #b08ad8;border-radius:50% 50% 50% 10px;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px #0008}#rom-chat-toggle svg{width:24px;height:24px}#rom-chat-badge{position:absolute;top:-6px;right:-6px;min-width:17px;height:17px;border-radius:9px;background:#e8453c;color:#fff;font:bold 10px/17px monospace;text-align:center;padding:0 3px;box-sizing:border-box}#rom-chat-badge[hidden]{display:none}"
],
[
"assets/www/social.js",
"#rom-chat.idle #rom-chat-toggle{opacity:.3}",
"#rom-chat.idle #rom-chat-toggle{opacity:.6}"
],
[
"assets/www/social.js",
"toggle.textContent='CHAT [Enter / View]';toggle.onclick",
"toggle.title='Chat (Enter)';toggle.setAttribute('aria-label','Open chat');toggle.innerHTML='<svg viewBox=\"0 0 24 24\"><path d=\"M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-8l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z\" fill=\"#ffe1a0\" stroke=\"#fff\" stroke-width=\"1\"/><circle cx=\"8\" cy=\"10.5\" r=\"1.4\" fill=\"#3a2a52\"/><circle cx=\"12\" cy=\"10.5\" r=\"1.4\" fill=\"#3a2a52\"/><circle cx=\"16\" cy=\"10.5\" r=\"1.4\" fill=\"#3a2a52\"/></svg><span id=\"rom-chat-badge\" hidden></span>';toggle.onclick"
],
[
"assets/www/social.js",
"log.scrollTop=log.scrollHeight;Q.log.push(text);",
"log.scrollTop=log.scrollHeight;if(!Q.open&&!system){Q.unread=(Q.unread||0)+1;const bd=document.getElementById('rom-chat-badge');if(bd){bd.textContent=Q.unread>9?'9+':String(Q.unread);bd.hidden=false}}Q.log.push(text);"
],
[
"assets/www/social.js",
"Q.open=true;Q.controller=controller;",
"Q.open=true;Q.unread=0;root.classList.add('open');{const bd=document.getElementById('rom-chat-badge');if(bd)bd.hidden=true}Q.controller=controller;"
],
[
"assets/www/social.js",
"function closeChat(){Q.open=false;",
"function closeChat(){Q.open=false;root.classList.remove('open');"
],
[
"assets/www/index.html",
"<script src='menufx.js'></script>",
"<script src='menufx.js'></script><script src='itemart.js'></script><script src='tune.js'></script>"
],
[
"desktop/package.json",
"\"version\": \"1.0.8\"",
"\"version\": \"1.0.9\""
]
];
const cache={};const out=[];
for(const [f,a,b] of edits){const t=cache[f]!==undefined?cache[f]:fs.readFileSync(f,'utf8');if(t.split(a).length!==2)throw Error('Expected text not found exactly once in '+f+': '+a.slice(0,50));cache[f]=t.replace(a,()=>b)}
for(const f of Object.keys(cache))fs.writeFileSync(f,cache[f]);
fs.writeFileSync('CHANGELOG_1.0.9.md','# Desktop 1.0.9\n\n- Chat is now a small speech-bubble button with an unread badge; the message box above it is much shorter.\n- XP gain is halved by default and adjustable in options (100/75/50/35%).\n- Item icons now differ by style, trait and unique, not just by color.\n');
console.log('Applied '+(Object.keys(cache).length+1)+' files for desktop 1.0.9');
