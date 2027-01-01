// refresh.js (1.0.72): scheduled server refresh with player warnings. At 12:00 AM and 6:00 PM US Eastern (change with REFRESH_TIMES and REFRESH_TZ) every online player is warned 15, 10 and 5 minutes before. At refresh time the server tells every player to save and leave, then closes their connections and exits so the service manager (systemd) starts it again with the newest code. Players who join during the countdown are told right away.
module.exports=function(getClients,opt){
 opt=opt||{};
 const TZ=process.env.REFRESH_TZ||'America/New_York';
 const TIMES=String(process.env.REFRESH_TIMES||'00:00,18:00').split(',').map(s=>{const m=/^\s*(\d{1,2}):(\d{2})\s*$/.exec(s);return m&&+m[1]<24&&+m[2]<60?+m[1]*3600+ +m[2]*60:null}).filter(v=>v!==null);
 const WARN=[15,10,5],now=opt.now||Date.now,grace=opt.grace===undefined?4000:opt.grace;
 const exitFn=opt.exit||(()=>process.exit(0)),underSystemd=opt.systemd!==undefined?opt.systemd:!!process.env.INVOCATION_ID;
 let fmt=null;try{fmt=new Intl.DateTimeFormat('en-US',{timeZone:TZ,hourCycle:'h23',hour:'2-digit',minute:'2-digit',second:'2-digit'})}catch(e){console.log('refresh: unknown timezone '+TZ+', using UTC-5')}
 function etSecs(ms){let h,m,s;if(fmt){const o={};for(const p of fmt.formatToParts(new Date(ms)))o[p.type]=+p.value;h=o.hour%24;m=o.minute;s=o.second}else{const d=new Date(ms-5*3600e3);h=d.getUTCHours();m=d.getUTCMinutes();s=d.getUTCSeconds()}return h*3600+m*60+s+(ms%1000)/1000}
 function untilNext(ms){if(!TIMES.length)return null;const s=etSecs(ms);let best=1e9;for(const t of TIMES){let d=t-s;if(d<=0)d+=86400;if(d<best)best=d}return best}
 let target=null,hold=0,timer=null;
 function levelFor(rem){let lv=0;for(const w of WARN)if(rem<=w*60)lv=w;return lv}
 function tick(){const t=now();if(t<hold)return;
  if(target===null){const d=untilNext(t);if(d===null)return;target=t+d*1000}
  if(t>=target){fire(t);return}
  let rem=(target-t)/1000;
  if(rem>60){const d=untilNext(t);if(d!==null){target=t+d*1000;rem=d}}
  const lv=levelFor(rem),cl=getClients();
  for(const c of cl.values()){if(!c.hi)continue;if(c.rfl!==lv){c.rfl=lv;if(lv>0)c.send({t:'refresh',min:lv,sec:Math.round(rem)})}}}
 function fire(t){hold=t+180000;target=null;const cl=[...getClients().values()];console.log('scheduled refresh: telling',cl.filter(c=>c.hi).length,'players to save and leave');
  for(const c of cl)if(c.hi)c.send({t:'refresh',min:0,sec:0});
  setTimeout(()=>{for(const c of cl){try{c.s.end()}catch(e){}}
   if(underSystemd){console.log('scheduled refresh: restarting now');exitFn()}else console.log('scheduled refresh: players disconnected (not running under systemd, so the server keeps running)')},grace)}
 if(!opt.manual){timer=setInterval(()=>{try{tick()}catch(e){}},1000)}
 if(TIMES.length)console.log('refresh schedule ('+TZ+'):',TIMES.map(v=>String(v/3600|0).padStart(2,'0')+':'+String(v%3600/60|0).padStart(2,'0')).join(', '));
 return{tick,untilNext,status:()=>({target,rem:target?(target-now())/1000:null})}};
