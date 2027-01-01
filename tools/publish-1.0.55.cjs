const fs=require('fs');
const rep=[];const log=(s)=>{rep.push(s);console.log(s)};
function read(f){return fs.existsSync(f)?fs.readFileSync(f,'utf8'):null}
{const f='assets/www/index.html';let t=read(f);if(t===null)log('MISSING FILE '+f);else if(t.includes("src='playercard.js'"))log('ALREADY '+f+' [playercard.js]');else if(t.split('</body>').length===2){fs.writeFileSync(f,t.replace('</body>',()=>"<script src='playercard.js'></script></body>"));log('OK '+f+' [playercard.js added last]')}else log('AMBIGUOUS body tag in '+f)}
{const f='desktop/package.json';let t=read(f);if(t===null)log('MISSING FILE '+f);else{const m=/"version"\s*:\s*"([^"]*)"/.exec(t);if(!m)log('NO VERSION in '+f);else{fs.writeFileSync(f,t.replace(m[0],()=>'"version": "1.0.55"'));JSON.parse(fs.readFileSync(f,'utf8'));log('OK '+f+' [version '+m[1]+' -> 1.0.55]')}}}
fs.writeFileSync('CHANGELOG_1.0.55.md',"# Game 1.0.55\n\n- Clicking another player opens their card (friend, trade, party, lock on, block) at the bottom right. It now stays open until you close it with X, even after you use one of its buttons or click elsewhere. Clicking a different player switches the card to them. On a controller it still opens and closes as before.\n");
log('OK CHANGELOG_1.0.55.md');
fs.writeFileSync('PUBLISH_REPORT.txt',rep.join('\n')+'\n');
