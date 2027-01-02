// Actual game scripts and dungeon generators in Chromium; networking and player damage mocked.
'use strict';
const fs=require('fs'),path=require('path'),http=require('http'),crypto=require('crypto');
const {chromium}=require('playwright');
const base=path.resolve('assets/www'),out=path.resolve('dungeon-readiness-report.json');
const report={scope:'Actual full-script browser startup and dungeon generators; offline networking and player damage mocked. Not a multiplayer synchronization or loot-correctness proof.',catalog:[],cases:[],errors:[]};
const hash=s=>crypto.createHash('sha256').update(s).digest('hex');
let browser,server;
(async()=>{
 server=http.createServer((req,res)=>{try{
  const name=decodeURIComponent(new URL(req.url,'http://localhost').pathname),p=path.resolve(base,'.'+(name==='/'?'/index.html':name));
  if(p!==base&&!p.startsWith(base+path.sep)){res.writeHead(403);res.end();return}
  let data=fs.readFileSync(p);
  if(path.basename(p)==='dungeons2.js'){
   let s=data.toString(),i=s.lastIndexOf('})();');if(i<0)throw Error('dungeons2 instrumentation marker missing');
   s=s.slice(0,i)+'globalThis.__dungeon2Mock={hz:HZ,tl:TL,world:()=>LASTW};\n'+s.slice(i);data=Buffer.from(s);
  }
  res.writeHead(200,{'Content-Type':p.endsWith('.js')?'application/javascript':p.endsWith('.html')?'text/html':'application/octet-stream'});res.end(data);
 }catch(e){res.writeHead(404);res.end(String(e))}});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 browser=await chromium.launch({headless:true});const context=await browser.newContext({viewport:{width:1024,height:768}});
 await context.addInitScript(()=>{
  const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=f=>raf(t=>{if(!window.__mockPaused)f(t)});
  class OfflineSocket extends EventTarget{constructor(){super();this.readyState=3;queueMicrotask(()=>{this.onclose&&this.onclose({})})}send(){}close(){this.readyState=3}};
  OfflineSocket.OPEN=1;OfflineSocket.CLOSED=3;window.WebSocket=OfflineSocket;
 });
 await context.route('**/*',route=>new URL(route.request().url()).hostname==='127.0.0.1'?route.continue():route.abort());
 const page=await context.newPage();page.on('pageerror',e=>report.errors.push(String(e)));
 await page.goto('http://127.0.0.1:'+server.address().port,{waitUntil:'load'});
 await page.waitForFunction(()=>typeof DUN!=='undefined'&&typeof CL!=='undefined'&&typeof start==='function'&&typeof enterDungeon==='function'&&typeof NX!=='undefined'&&typeof R!=='undefined'&&R&&R.bio,null,{timeout:60000});
 report.catalog=await page.evaluate(()=>{window.__mockPaused=true;if(typeof NET!=='undefined'){NET.st='off';NET.ws=null}hitP=function(){};return DUN.map((d,k)=>({k,name:d.n,layout:d.lay,z:d.z,boss:d.boss&&d.boss.id}))});
 if(!report.catalog.length)throw Error('No dungeons loaded');
 const run=async(k,grade,seed,smoke)=>Promise.race([
  page.evaluate(({k,grade,seed,smoke})=>{
   start(CL[0]);if(typeof NET!=='undefined'){NET.st='off';NET.ws=null}scene='play';mode='realm';mouse.d=0;P.shoot=0;keys={};T=100;PGR=grade;
   let state=seed>>>0;const old=Math.random;Math.random=()=>{state=(state+0x6D2B79F5)>>>0;let t=state;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
   try{
    enterDungeon(k);if(mode!=='dungeon'||!DG||DG.k!==k)throw Error('Wrong dungeon entered');if(DG.g!==grade)throw Error('Wrong grade: '+DG.g);
    if(!canMove(P.x,P.y,4))throw Error('Spawn is blocked');
    const enemy=e=>e?{id:e.id,x:e.x,y:e.y,hp:e.hp,mx:e.mx,boss:!!e.boss,mini:!!e.mini,r:e.r,dmg:e.dmg,xp:e.xp}:null;
    const initial=JSON.stringify({k:DG.k,grade:DG.g,GW,bio:Array.from(bio),blk:Array.from(blk),obs:typeof obs!=='undefined'?Array.from(obs):[],spawn:[P.x,P.y],en:en.map(enemy),reserved:enemy(DG.pb),wave:DG.wave,belts:DG.belts,hz:globalThis.__dungeon2Mock?__dungeon2Mock.hz:[],hz3:globalThis.DUNGEONS3?DUNGEONS3.hz:[]});
    const checks={entered:true,grade:true,spawn:true};
    if(smoke&&DG.d.lay==='arena'){
     const waves=[];for(let i=0;i<8;i++){for(const e of en)e.dead=1;upd(.05);waves.push(DG.wave);if(DG.bossOut)break}
     if(DG.wave!==5||!DG.bossOut||!en.some(e=>e.boss&&!e.dead))throw Error('Arena wave/boss progression failed: '+JSON.stringify(waves));checks.arena=true;
    }
    if(smoke&&DG.d.lay==='hub'){
     if(!en.some(e=>e.mini))throw Error('Missing gatewardens');for(const e of en)if(e.mini)e.dead=1;upd(.05);
     const w=globalThis.__dungeon2Mock&&__dungeon2Mock.world();if(!DG.open||!w||!w.gates||w.gates.some(i=>blk[i]))throw Error('Hub gates failed to open');checks.gates=true;
    }
    if(smoke){const boss=en.find(e=>e.boss&&!e.dead)||DG.pb;if(!boss)throw Error('Missing dungeon boss');for(const f of [1,.5,.2]){boss.hp=boss.mx*f;for(let j=0;j<6;j++){T+=.5;atkE(boss,100,0)}}checks.bossAttackSmoke=true}
    return {initial,checks};
   }finally{Math.random=old}
  },{k,grade,seed,smoke}),
  new Promise((_,reject)=>{const timer=setTimeout(()=>reject(Error('Dungeon case exceeded 30 seconds')),30000);timer.unref()})
 ]);
 for(const d of report.catalog)for(const grade of [1,2,3,4,5])for(const seed of [1,4660,3735928559]){
  const record={...d,grade,seed};
  try{const a=await run(d.k,grade,seed,false),b=await run(d.k,grade,seed,true);record.deterministic=a.initial===b.initial;record.signature=hash(a.initial);record.checks=b.checks;record.passed=record.deterministic;if(!record.passed)record.error='Same seed produced different generated dungeon state'}catch(e){record.passed=false;record.error=String(e)}
  report.cases.push(record);
 }
 report.summary={dungeons:report.catalog.length,cases:report.cases.length,passed:report.cases.filter(c=>c.passed).length,failed:report.cases.filter(c=>!c.passed).length,startupErrors:report.errors.length};
 if(report.summary.failed||report.summary.startupErrors)process.exitCode=1;
})().catch(e=>{report.errors.push(String(e));process.exitCode=1}).finally(async()=>{
 fs.writeFileSync(out,JSON.stringify(report,null,2));if(browser)await browser.close();if(server)await new Promise(resolve=>server.close(resolve));console.log(JSON.stringify(report.summary||{errors:report.errors}));
});
