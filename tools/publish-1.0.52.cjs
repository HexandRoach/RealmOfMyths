const fs=require('fs');
const rep=[];const log=(s)=>{rep.push(s);console.log(s)};
function read(f){return fs.existsSync(f)?fs.readFileSync(f,'utf8'):null}
{const f='assets/www/index.html';let t=read(f);if(t===null)log('MISSING FILE '+f);else if(t.includes("src='slots.js'"))log('ALREADY '+f+' [slots.js]');else if(t.split('</body>').length===2){fs.writeFileSync(f,t.replace('</body>',()=>"<script src='slots.js'></script></body>"));log('OK '+f+' [slots.js added]')}else log('AMBIGUOUS body tag in '+f)}
{const f='desktop/package.json';let t=read(f);if(t===null)log('MISSING FILE '+f);else{const m=/"version"\s*:\s*"([^"]*)"/.exec(t);if(!m)log('NO VERSION in '+f);else{fs.writeFileSync(f,t.replace(m[0],()=>'"version": "1.0.52"'));JSON.parse(fs.readFileSync(f,'utf8'));log('OK '+f+' [version '+m[1]+' -> 1.0.52]')}}}
fs.writeFileSync('CHANGELOG_1.0.52.md',"# Game 1.0.52\n\n- Three character slots. Your hero is saved automatically every few seconds and when you close the game, so updates and restarts no longer lose it.\n- If you were playing online, the game reopens on your last character and takes you back online after a short countdown (you can cancel it).\n- The CHARACTERS button (hero screen, and in the Nexus) lets you swap between your 3 heroes, start a new one in an empty slot, or delete one.\n- Dying still ends that hero and frees its slot.\n- Fixed the NAME button covering MAIN MENU on the hero screen.\n");
log('OK CHANGELOG_1.0.52.md');
fs.writeFileSync('PUBLISH_REPORT.txt',rep.join('\n')+'\n');
