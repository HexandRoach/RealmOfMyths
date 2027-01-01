const fs=require('fs');
const rep=[];const log=(s)=>{rep.push(s);console.log(s)};
function read(f){return fs.existsSync(f)?fs.readFileSync(f,'utf8'):null}
function edit(f,a,b,tag,marker,soft){let t=read(f);if(t===null){log((soft?'WARN ':'')+'MISSING FILE '+f+' ['+tag+']');return}
 if(marker&&t.includes(marker)){log('ALREADY '+f+' ['+tag+']');return}
 const n=t.split(a).length-1;
 if(n===1){fs.writeFileSync(f,t.replace(a,()=>b));log('OK '+f+' ['+tag+']');return}
 log((soft?'WARN skipped: ':'')+(n===0?'NOT FOUND ':'AMBIGUOUS x'+n+' ')+f+' ['+tag+']')}
edit('assets/www/extras2.js',"slotPot(x,y,'h',P.pots,gp?'X':(save.set.keys&&save.set.keys.potion)||'h');btn(x,y,30,30,usePot);slotPot(x+34,y,'m',mpots(),gp?'LB':'g');btn(x+34,y,30,30,useMana);","",'no potion bottle pictures beside the toolbar (the right-side buttons show them)',"y=H-40;globalThis.HUDX&&HUDX.end()",true);
edit('assets/www/inputmode.js',"(pad?'B':'J')","(pad?'B':'G')",'the Spirit button shows the G key',"(pad?'B':'G')",true);
edit('assets/www/invlayout.js',"'  '+cnt+'/6',rw-8-10-84","'  '+cnt+'/8',rw-8-10-84",'potions carry up to 8',"'  '+cnt+'/8',rw-8-10-84",true);
edit('assets/www/invlayout.js',"['Potions '+P.pots+'/6','#f88']","['Potions '+P.pots+'/8','#f88']",'potions carry up to 8 (stats tab)',"['Potions '+P.pots+'/8','#f88']",true);
{const f='desktop/package.json';let t=read(f);if(t===null)log('MISSING FILE '+f);else{const m=/"version"\s*:\s*"([^"]*)"/.exec(t);if(!m)log('NO VERSION in '+f);else{fs.writeFileSync(f,t.replace(m[0],()=>'"version": "1.0.71"'));JSON.parse(fs.readFileSync(f,'utf8'));log('OK '+f+' [version '+m[1]+' -> 1.0.71]')}}}
fs.writeFileSync('CHANGELOG_1.0.71.md',"# Game 1.0.71\n\n- Testers no longer see SYNC error messages. Keeping local-only monsters out of the shared realm is now done quietly: the game stops them being created while you are online (and sweeps out any that slip through before the next frame is drawn), with no message and nothing vanishing in front of players. Local monsters still appear in offline mode.\n- One potion system: the game had two separate Spirit (Mana) potion counts, one in the potion bar and one in the inventory tray and right-side buttons, which is why they disagreed (for example x0 and x6). Spirit potions are now counted in one place (saved with your hero, up to 8, same as Health), and the G key, the right-side Spirit button and the inventory tray all agree. Spirit potions from the older count are added to the new one.\n- The two bottle pictures beside the toolbar are gone. The right-side buttons and the inventory tray show your potions instead, and the Spirit button now shows G (B on a controller).\n- The unseen-shooter shadow is now a faint shadow only, with no question mark and no error.\n");
log('OK CHANGELOG_1.0.71.md');
fs.writeFileSync('PUBLISH_REPORT.txt',rep.join('\n')+'\n');
