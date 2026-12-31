const fs=require('fs');
const edits=[["assets/www/net.js", "function gate(){", "function fixAddr(v){v=String(v).trim().replace(/[<>\\s]/g,'');if(/^https:/i.test(v))v=v.replace(/^https:/i,'wss:');else if(/^http:/i.test(v))v=v.replace(/^http:/i,'ws:');else if(!/^wss?:/i.test(v))v='ws://'+v;if(/^ws:\\/\\/[^\\/:]+$/i.test(v))v+=':8787';return v}\nfunction gate(){"], ["assets/www/net.js", "else if(SN().custom)go();else ask(", "else ask("], ["assets/www/net.js", "SN().addr=v.startsWith('ws')?v:'ws://'+v;", "SN().addr=fixAddr(v);"], ["assets/www/net.js", "S.addr=v.startsWith('ws')?v:'ws://'+v;", "S.addr=fixAddr(v);"], ["desktop/package.json", "\"version\": \"1.0.14\"", "\"version\": \"1.0.15\""]];
const cache={};
for(const [f,a,b] of edits){const t=cache[f]!==undefined?cache[f]:fs.readFileSync(f,'utf8');if(t.split(a).length!==2)throw Error('Expected text not found exactly once in '+f+': '+a.slice(0,50));cache[f]=t.replace(a,()=>b)}
for(const f of Object.keys(cache))fs.writeFileSync(f,cache[f]);
fs.writeFileSync('CHANGELOG_1.0.15.md','# Desktop 1.0.15\n\n- The ONLINE key prompt now always asks for the server address (pre-filled), so a mistyped address can be fixed.\n- Addresses are cleaned up: http:// becomes ws://, spaces and < > are removed, and :8787 is added when no port is given.\n');
console.log('Applied '+(Object.keys(cache).length+1)+' files for desktop 1.0.15');
