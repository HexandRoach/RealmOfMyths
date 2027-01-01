// stats.js (1.0.73): server health numbers in the log. Every 60 seconds while players are online (every 10 minutes when nobody is), one line shows players online, CPU use, event-loop delay (how late the server's timers run; high numbers mean the server cannot keep up), memory, and data sent to players per second. Read it with:  journalctl -u realm-of-myths | grep stats
module.exports=function(getClients,opt){
 opt=opt||{};const now=opt.now||Date.now;
 let lastT=now(),lastCpu=process.cpuUsage(),lastTick=now(),lagSum=0,lagMax=0,lagN=0,bytes=0,bytesMax=0,sec=0,secBytes=0,wrapped=null,idle=0,lastLog=now(),peak=0;
 function wrap(){const c=getClients().values().next().value;if(!c)return;const pr=Object.getPrototypeOf(c);if(wrapped===pr||typeof pr.send!=='function')return;wrapped=pr;const s0=pr.send;
  pr.send=function(o){try{const n=JSON.stringify(o).length+6;bytes+=n;secBytes+=n}catch(e){}return s0.call(this,o)}}
 function tick(){const t=now(),lag=Math.max(0,t-lastTick-1000);lastTick=t;lagSum+=lag;lagN++;if(lag>lagMax)lagMax=lag;
  if(secBytes>bytesMax)bytesMax=secBytes;secBytes=0;wrap();
  const players=[...getClients().values()].filter(c=>c.hi).length;if(players>peak)peak=players;
  const every=players>0?60000:600000;if(t-lastLog<every)return;
  const el=(t-lastT)/1000||1,cpu=process.cpuUsage(lastCpu),pct=Math.round((cpu.user+cpu.system)/1000/(el*1000)*100),mem=Math.round(process.memoryUsage().rss/1048576);
  console.log('stats: players='+players+' (peak '+peak+') cpu='+pct+'% lag='+Math.round(lagSum/Math.max(1,lagN))+'ms (max '+Math.round(lagMax)+'ms) mem='+mem+'MB out='+(bytes/el/1024).toFixed(1)+'KB/s (peak '+(bytesMax/1024).toFixed(1)+'KB/s)');
  lastT=t;lastCpu=process.cpuUsage();lastLog=t;lagSum=0;lagMax=0;lagN=0;bytes=0;bytesMax=0;peak=players};
 if(!opt.manual)setInterval(()=>{try{tick()}catch(e){}},1000);
 return{tick}};
