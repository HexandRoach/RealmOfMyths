const fs=require('fs');
const rep=[];const log=(s)=>{rep.push(s);console.log(s)};
function read(f){return fs.existsSync(f)?fs.readFileSync(f,'utf8'):null}
{const f='assets/www/index.html';let t=read(f);if(t===null)log('MISSING FILE '+f);else if(t.includes("src='bigfix.js'"))log('ALREADY '+f+' [bigfix.js]');else if(t.split('</body>').length===2){fs.writeFileSync(f,t.replace('</body>',()=>"<script src='bigfix.js'></script></body>"));log('OK '+f+' [bigfix.js added last]')}else log('AMBIGUOUS body tag in '+f)}
{const f='desktop/package.json';let t=read(f);if(t===null)log('MISSING FILE '+f);else{const m=/"version"\s*:\s*"([^"]*)"/.exec(t);if(!m)log('NO VERSION in '+f);else{fs.writeFileSync(f,t.replace(m[0],()=>'"version": "1.0.54"'));JSON.parse(fs.readFileSync(f,'utf8'));log('OK '+f+' [version '+m[1]+' -> 1.0.54]')}}}
fs.writeFileSync('CHANGELOG_1.0.54.md',"# Game 1.0.54\n\n- Fixed the error-log entries for Frost Wolf, Mire Lurker, Bog Witch and similar hand-drawn monsters, huts and shrines. If the sprite cache is cleared they are restored before drawing, so they are no longer grey placeholders or failed draws.\n");
log('OK CHANGELOG_1.0.54.md');
fs.writeFileSync('PUBLISH_REPORT.txt',rep.join('\n')+'\n');
