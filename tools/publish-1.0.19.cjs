const fs=require('fs');
const edits=[["assets/www/online.js", "const OFFICIAL={name:'Official server',addr:''};", "const OFFICIAL={name:'Official server',addr:'ws://192.241.174.85:8787'};"], ["assets/www/online.js", "const sn=save.net;if(sn.addr!==OFFICIAL.addr)", "const sn=save.net;if(!sn.key){NETX.gate(1);return true}if(sn.addr!==OFFICIAL.addr)"], ["assets/www/net.js", "gate:()=>gate()", "gate:q=>gate(q)"], ["assets/www/net.js", "function gate(){const go=", "function gate(q){const go="], ["assets/www/net.js", "if(globalThis.ONLINE&&ONLINE.OFFICIAL.addr){N.gate=1;ONLINE.join()}", "if(globalThis.ONLINE&&ONLINE.OFFICIAL.addr){N.gate=q?0:1;ONLINE.join()}"], ["desktop/package.json", "\"version\": \"1.0.18\"", "\"version\": \"1.0.19\""]];
const cache={};
for(const [f,a,b] of edits){const t=cache[f]!==undefined?cache[f]:fs.readFileSync(f,'utf8');if(t.split(a).length!==2)throw Error('Expected text not found exactly once in '+f+': '+a.slice(0,50));cache[f]=t.replace(a,()=>b)}
for(const f of Object.keys(cache))fs.writeFileSync(f,cache[f]);
fs.writeFileSync('CHANGELOG_1.0.19.md','# Desktop 1.0.19\n\n- PLAY ONLINE now connects to the official test server. It asks for your tester key the first time, then remembers it and reconnects automatically.\n');
console.log('Applied '+(Object.keys(cache).length+1)+' files for desktop 1.0.19');
