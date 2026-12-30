const fs=require('fs');
const edits=[
 ['assets/www/menu.js',"const cols=(H<430||W>=760)?2:1,per=Math.ceil(R.length/cols),rh=24,","if(globalThis.OPTX)OPTX.rows(R);\n const cols=(H<430||W>=760)?2:1,per=Math.ceil(R.length/cols),rh=R.length>14?22:24,"],
 ['assets/www/social.js',"idleTimer=setTimeout(()=>{if(!Q.open)root.classList.add('idle')},9000)","idleTimer=setTimeout(()=>{if(!Q.open)root.classList.add('idle')},((save.set&&save.set.chatfade!=null?save.set.chatfade:9)*1000)||2147000000)"],
 ['assets/www/index.html',"<script src='loot.js'></script>","<script src='loot.js'></script><script src='dunmobs.js'></script><script src='perf.js'></script><script src='menufx.js'></script>"],
 ['desktop/package.json','"version": "1.0.7"','"version": "1.0.8"']];
const out=[];
for(const [f,a,b] of edits){const t=fs.readFileSync(f,'utf8');if(t.split(a).length!==2)throw Error('Expected text not found exactly once in '+f);out.push([f,t.replace(a,()=>b)])}
out.push(['CHANGELOG_1.0.8.md',"# Desktop 1.0.8\n\n- Every dungeon has its own three themed monsters (81 in total); regular-world monsters no longer appear in dungeons.\n- Animated backdrop for the title screen and hero select.\n- New options: frame rate, effects quality, damage numbers, reduce flashing, chat fade, menu animation.\n- Sprites are prepared during menus so new monsters do not hitch on first sight.\n"]);
for(const [f,t] of out)fs.writeFileSync(f,t);
console.log('Applied '+out.length+' files for desktop 1.0.8');
