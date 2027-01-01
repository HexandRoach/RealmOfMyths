const fs=require('fs');
const rep=[];const log=(s)=>{rep.push(s);console.log(s)};
function read(f){return fs.existsSync(f)?fs.readFileSync(f,'utf8'):null}
function edit(f,a,b,tag){let t=read(f);if(t===null){log('MISSING FILE '+f+' ['+tag+']');return}
 const n=t.split(a).length-1;
 if(n===1){fs.writeFileSync(f,t.replace(a,()=>b));log('OK '+f+' ['+tag+']');return}
 if(n===0&&t.includes(b)){log('ALREADY '+f+' ['+tag+']');return}
 log((n===0?'NOT FOUND ':'AMBIGUOUS x'+n+' ')+f+' ['+tag+']')}
edit('server/server.js',"if(!R.ready){const ps=players(a);if(ps.length&&now-R.need>20000){R.need=now;const up=ps[0];up.send({t:'rneed',a});}continue}","if(!R.ready){const ps=players(a);if(R.parts&&R.parts.data&&now-R.need>15000)R.parts={};if(ps.length&&now-R.need>5000&&!(R.parts&&R.parts.data)){R.need=now;R.tries=(R.tries||0)+1;const up=ps[R.tries%ps.length];console.log('realm asks for map:',a,'from',up.name,'try',R.tries);up.send({t:'rneed',a});}continue}",'server asks for the map every 5s, rotating players');
{const f='assets/www/index.html';let t=read(f);if(t===null)log('MISSING FILE '+f);else if(t.includes("src='coopfix.js'"))log('ALREADY '+f+' [coopfix]');else if(t.split('</body>').length===2){fs.writeFileSync(f,t.replace('</body>',()=>"<script src='coopfix.js'></script></body>"));log('OK '+f+' [coopfix.js added]')}else log('AMBIGUOUS body tag in '+f)}
{const f='desktop/package.json';let t=read(f);if(t===null)log('MISSING FILE '+f);else{const m=/"version"\s*:\s*"([^"]*)"/.exec(t);if(!m)log('NO VERSION in '+f);else{fs.writeFileSync(f,t.replace(m[0],()=>'"version": "1.0.50"'));JSON.parse(fs.readFileSync(f,'utf8'));log('OK '+f+' [version '+m[1]+' -> 1.0.50]')}}}
fs.writeFileSync('CHANGELOG_1.0.50.md',"# Game 1.0.50\n\n- Shared monsters: the game now keeps asking the server for the shared realm for up to 90 seconds instead of dropping to solo monsters after 15. The server asks every 5 seconds and rotates which player uploads the map.\n");
log('OK CHANGELOG_1.0.50.md');
fs.writeFileSync('PUBLISH_REPORT.txt',rep.join('\n')+'\n');
