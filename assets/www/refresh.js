// refresh.js (1.0.72): warns you before a scheduled server refresh. 15, 10 and 5 minutes before, a message and a countdown banner tell you to return to the Nexus and save. When the server refreshes, your hero is saved automatically, you are taken back to the character select screen, and you can pick your hero to rejoin a minute later. Only applies while playing online.
(function(){'use strict';
if(typeof NET==='undefined'||typeof upd!=='function'||typeof hud!=='function'||typeof menu!=='function')return;
const RF={at:0,min:0,done:false,msgUntil:0};let sock=null;
const secs=()=>Math.max(0,Math.ceil((RF.at-Date.now())/1000));
const clock=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const online=()=>NET.st==='on';
function announce(min){if(scene!=='play')return;const u=min===1?' MINUTE':' MINUTES';
 if(mode==='nexus')note('SERVER REFRESH IN '+min+u+' - you are in the Nexus, your hero is saved');
 else note('SERVER REFRESH IN '+min+u+' - return to the Nexus now to save your hero')}
function kick(){if(RF.done)return;RF.min=0;if(NET.st==='off')return;if(scene!=='play'||!P)return;RF.done=true;
 try{if(globalThis.SLOTS)SLOTS.saveNow();else if(typeof store==='function')store()}catch(e){}
 try{if(globalThis.ONLINE)ONLINE.stop();else if(globalThis.NETX)NETX.disconnect()}catch(e){}
 ui=null;try{if(typeof clearAll==='function')clearAll()}catch(e){}
 scene='menu';if(globalThis.MENUX)MENUX.title=false;
 if(globalThis.SLOTS){SLOTS.SL.open=true;SLOTS.SL.online=true;SLOTS.SL.cd=0}
 RF.msgUntil=Date.now()+45000;try{note('The server is refreshing. Your hero was saved.')}catch(e){}}
function attach(){const w=NET.ws;if(sock===w)return;sock=w;if(!w)return;
 w.addEventListener('message',ev=>{if(NET.ws!==w)return;let m;try{m=JSON.parse(ev.data)}catch(e){return}
  if(m.t!=='refresh')return;
  if(m.min>0){RF.at=Date.now()+((+m.sec>0?+m.sec:m.min*60))*1000;RF.min=m.min;RF.done=false;announce(Math.max(1,Math.ceil(secs()/60)))}
  else kick()})}
const u0=upd;upd=function(dt){u0.apply(this,arguments);attach();
 if(RF.min>0&&!RF.done){if(!online()&&NET.st!=='connecting')RF.min=0;else if(Date.now()>RF.at+3000)kick()}};
function banner(){if(!(RF.min>0&&!RF.done&&online()&&scene==='play'&&P))return;const s=secs(),safe=mode==='nexus',hot=s<=300&&!safe,w=Math.min(W-16,440),x=Math.round((W-w)/2),y=78;
 ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.fillStyle=safe?'rgba(10,50,24,.88)':(hot&&Math.floor(Date.now()/400)%2?'rgba(120,20,20,.92)':'rgba(70,40,10,.9)');ctx.fillRect(x,y,w,30);
 ctx.strokeStyle=safe?'#5d9':'#fc5';ctx.strokeRect(x+.5,y+.5,w-1,29);
 txt('SERVER REFRESH IN '+clock(s),x+w/2,y+13,12,safe?'#9fe8b0':'#ffd76a','center');
 txt(safe?'You are in the Nexus - your hero is saved':'Return to the Nexus now to save your hero',x+w/2,y+25,9,'#fff','center')}
const h0=hud;hud=function(){h0.apply(this,arguments);try{banner()}catch(e){}};
const m0=menu;menu=function(){const r=m0.apply(this,arguments);
 if(Date.now()<RF.msgUntil){ctx.setTransform(1,0,0,1,0,0);const w=Math.min(W-16,460),x=Math.round((W-w)/2);ctx.fillStyle='rgba(10,30,60,.9)';ctx.fillRect(x,40,w,36);ctx.strokeStyle='#6af';ctx.strokeRect(x+.5,40.5,w-1,35);
  txt('THE SERVER IS REFRESHING',x+w/2,55,12,'#8cf','center');txt('Your hero was saved. Pick it to rejoin in about a minute.',x+w/2,69,9,'#fff','center')}
 return r};
globalThis.REFRESH={RF,kick};
})();
