const fs=require('fs');
const rep=[];const log=(s)=>{rep.push(s);console.log(s)};
function read(f){return fs.existsSync(f)?fs.readFileSync(f,'utf8'):null}
{const f='desktop/package.json';let t=read(f);if(t===null)log('MISSING FILE '+f);else{const m=/"version"\s*:\s*"([^"]*)"/.exec(t);if(!m)log('NO VERSION in '+f);else{fs.writeFileSync(f,t.replace(m[0],()=>'"version": "1.0.66"'));JSON.parse(fs.readFileSync(f,'utf8'));log('OK '+f+' [version '+m[1]+' -> 1.0.66]')}}}
fs.writeFileSync('CHANGELOG_1.0.66.md',"# Game 1.0.66\n\n- Fix: Frostwisp (and any other monster whose art or colours are missing or malformed) no longer throws a drawing error every frame. The art fix now checks the colours as well as the art, and repairs them with a similar creature's art and its own colours.\n");
log('OK CHANGELOG_1.0.66.md');
fs.writeFileSync('PUBLISH_REPORT.txt',rep.join('\n')+'\n');
