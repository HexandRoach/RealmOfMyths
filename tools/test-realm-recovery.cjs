// In-process client/server regression tests. Not a real multiplayer playtest.
'use strict';
const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm'),os=require('os'),path=require('path');
let checks=0;function check(name,fn){fn();checks++;console.log('PASS',name)}
function client(){let now=1000;const listeners=[],sent=[],calls={hits:0,hurt:0,spawn:0,nexus:0};
 const ws={readyState:1,send:s=>sent.push(JSON.parse(s)),addEventListener:(t,fn)=>listeners.push(fn)};
 const c={NET:{st:'on',ws,me:{id:1}},mode:'realm',scene:'play',R:{bio:new Uint8Array([1])},RINST:1,EN:[{id:'test',hp:100,pk:[1,1]}],en:[],eb:[],P:{x:100,y:100},performance:{now:()=>now},globalThis:null,console,Uint8Array,Math,Promise,setTimeout,btoa:s=>Buffer.from(s,'binary').toString('base64'),GW:64,blk:new Uint8Array(4096),bio:new Uint8Array(4096),zone:new Uint8Array(4096),note:()=>{},upd:()=>{},hurt:()=>calls.hurt++,hitP:()=>calls.hits++,spawn:()=>calls.spawn++,enterNexus:()=>{calls.nexus++;c.mode='nexus'}};
 c.globalThis=c;vm.createContext(c);vm.runInContext(fs.readFileSync('assets/www/coop.js','utf8'),c);c.upd(.1);
 const msg=m=>listeners.forEach(f=>f({data:JSON.stringify(m)}));
 msg({t:'rsrv',realmProtocol:2});
 return{c,ws,sent,calls,msg,time:n=>{now=n},ready:(ep='e1')=>{msg({t:'rready',a:'realm:1.1',ep,ids:['test']});msg({t:'rs',a:'realm:1.1',ep,e:[[1,0,100,100,100]]})}}}
async function main(){
 const x=client(),{c}=x;
 check('online readiness blocks local spawning',()=>{c.spawn();assert.equal(x.calls.spawn,0)});
 check('wrong-realm readiness is ignored',()=>{x.msg({t:'rready',a:'realm:2.1',ep:'bad',ids:['test']});assert.equal(c.COOP.C.ready,false)});
 check('valid snapshot makes combat ready and acknowledges epoch',()=>{x.ready();assert.ok(c.COOP.fresh());assert.ok(x.sent.some(m=>m.t==='rack'&&m.ep==='e1'&&m.a==='realm:1.1'))});
 check('same-epoch refresh does not erase current mirrors',()=>{x.msg({t:'rready',a:'realm:1.1',ep:'e1',ids:['test']});assert.ok(c.COOP.fresh());assert.equal(c.en.length,1)});
 check('old-epoch snapshots cannot move current monsters',()=>{x.msg({t:'rs',a:'realm:1.1',ep:'old',e:[[1,0,999,999,100]]});assert.equal(c.en[0].tx,100)});
 check('invalid snapshot cannot refresh the recovery timer',()=>{x.time(2000);x.msg({t:'rs',a:'realm:1.1',ep:'e1',e:[[1,99,100,100,100]]});assert.equal(c.COOP.C.last,1000)});
 check('stale combat is blocked and bullets cleared during recovery',()=>{x.time(3000);c.eb.push({});c.hitP();c.hurt(c.en[0],5);c.upd(.1);assert.equal(x.calls.hits,0);assert.equal(x.calls.hurt,0);assert.equal(c.eb.length,0);assert.equal(c.mode,'realm')});
 check('a fresh snapshot resumes the same encounter',()=>{x.msg({t:'rs',a:'realm:1.1',ep:'e1',e:[[1,0,110,110,80]]});assert.ok(c.COOP.fresh());c.hitP();assert.equal(x.calls.hits,1)});
 check('a changed epoch discards old mirrors',()=>{x.msg({t:'rready',a:'realm:1.1',ep:'e2',ids:['test']});assert.equal(c.en.length,0);assert.equal(c.COOP.fresh(),false);x.ready('e2');assert.equal(c.en.length,1)});
 check('prolonged snapshot loss exits to Nexus',()=>{x.time(9000);c.upd(.1);assert.equal(c.mode,'nexus');assert.equal(x.calls.nexus,1)});
 const y=client();y.ready();check('disconnect exits to safety rather than local monsters',()=>{y.c.NET.st='off';y.c.NET.ws=null;y.c.upd(.1);assert.equal(y.c.mode,'nexus')});
 check('explicit offline gameplay still calls original combat and spawning',()=>{y.c.mode='realm';y.c.spawn();y.c.hurt({},1);y.c.hitP();assert.equal(y.calls.spawn,1);assert.equal(y.calls.hurt,1);assert.equal(y.calls.hits,1)});
 const z=client();z.msg({t:'rneed',a:'realm:1.1'});z.c.mode='nexus';await new Promise(r=>setTimeout(r,25));check('an asynchronous upload cannot send chunks after changing realms',()=>assert.equal(z.sent.filter(m=>m.t==='rmap').length,0));
 const old=client();old.msg({t:'rsrv',v:1});check('incompatible server cannot trigger online solo fallback',()=>{old.c.upd(.1);assert.equal(old.c.mode,'nexus')});
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'realm-recovery-'));try{
 let now=100000;const timers=[];const stub={tick(){},leave(){},msg(){return false},spawnPortal(){}};
 const h={createServer:()=>({on(){return this},listen(){}})};
 const ctx={__dirname:tmp,require:n=>n==='http'?h:n.startsWith('./')?()=>stub:require(n),process:{env:{MAPS_DIR:tmp}},console:{log(){}},Buffer,Date:class extends Date{static now(){return now}},setInterval:(fn,ms)=>{timers.push({fn,ms});return 1},setTimeout(){},globalThis:null};ctx.globalThis=ctx;vm.createContext(ctx);
 vm.runInContext(fs.readFileSync('server/server.js','utf8')+'\nglobalThis.TEST={C,Cl,onMsg,REALM};',ctx);
 const T=ctx.TEST,out=[];const sock={destroyed:false,write:b=>{let p=2,n=b[1]&127;if(n===126){n=b.readUInt16BE(2);p=4}else if(n===127){n=Number(b.readBigUInt64BE(2));p=10}out.push(JSON.parse(b.subarray(p,p+n).toString()))}};
 const p=new T.Cl(sock);p.hi=true;p.name='Test';T.C.set(p.id,p);T.onMsg(p,{t:'pos',a:'realm:1.1',x:100,y:100,hp:1});T.REALM.msg(p,{t:'rpos',sx:100,sy:100});
 const R=T.REALM.realms.get(p.area),d={id:'test',i:0,hp:100,spd:20,dmg:2,xp:1,r:4,pk:[1,1],mvt:'chase',atk:'none'};
 Object.assign(R,{ready:true,GW:64,cg:8,blk:Buffer.alloc(512),bio:Buffer.alloc(64,3),zone:Buffer.alloc(64),defs:[d],byId:{test:d},tdefs:[],ttT:1000,spawnT:{[p.id]:1000}});R.chFor=R.defs;
 const e={id:1,def:d,x:130,y:100,hp:100,cd:99,ph:0,wa:0,wt:1,by:new Set()};R.en.set(1,e);const tick=timers.find(t=>t.ms>60&&t.ms<70).fn;
 check('server gives every realm a generation identifier',()=>assert.ok(typeof R.ep==='string'&&R.ep));
 check('unacknowledged players do not activate enemy AI',()=>{tick();assert.equal(e.x,130)});
 check('refresh replies include current realm and epoch',()=>{T.REALM.msg(p,{t:'rrefresh',a:p.area});const m=out.find(m=>m.t==='rready');assert.equal(m.a,p.area);assert.equal(m.ep,R.ep)});
 check('stale epoch acknowledgement is rejected',()=>{T.REALM.msg(p,{t:'rack',a:p.area,ep:'old'});assert.notEqual(p.rAck,R.ep)});
 check('damage without a current acknowledgement is rejected',()=>{T.REALM.msg(p,{t:'rhit',a:p.area,ep:R.ep,i:1,d:5});assert.equal(e.hp,100)});
 check('current acknowledgement allows active enemy simulation',()=>{T.REALM.msg(p,{t:'rack',a:p.area,ep:R.ep});tick();assert.ok(e.x<130)});
 check('valid epoch-scoped combat reaches the server entity',()=>{T.REALM.msg(p,{t:'rhit',a:p.area,ep:R.ep,i:1,d:5});assert.equal(e.hp,95)});
 check('expired readiness blocks subsequent damage',()=>{now+=3000;T.REALM.msg(p,{t:'rhit',a:p.area,ep:R.ep,i:1,d:5});assert.equal(e.hp,95)});
 check('changing realm invalidates readiness',()=>{T.onMsg(p,{t:'pos',a:'realm:1.2',x:100,y:100,hp:1});assert.equal(p.rAck,'');assert.equal(p.rAckAt,0)});
 check('realm packets cannot create a simulation outside a realm',()=>{T.onMsg(p,{t:'pos',a:'nexus',x:100,y:100,hp:1});T.REALM.msg(p,{t:'rdef',en:[d]});assert.equal(T.REALM.realms.has('nexus'),false)});
 }finally{fs.rmSync(tmp,{recursive:true,force:true})}
 const report={checks,passed:checks,failed:0,scope:'In-process realm recovery regression tests; not a real multiplayer or loot test',hostMigrationImplemented:false,lootValidationImplemented:false};fs.mkdirSync('reports',{recursive:true});fs.writeFileSync('reports/realm-recovery-unit-tests.json',JSON.stringify(report,null,2));
}
main().catch(e=>{console.error(e);process.exitCode=1});
