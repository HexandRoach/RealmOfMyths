// PLAY ONLINE: one button that joins the official 24/7 server, with automatic reconnect.
(function(){
'use strict';
// Set addr when the official server exists, for example 'wss://play.example.com' or 'ws://203.0.113.5:8787'.
const OFFICIAL={name:'Official server',addr:'ws://192.241.174.85:8787'};
let wantNext=false,keep=false,tries=0,nextTry=0;
const net=()=>typeof NET!=='undefined'?NET:null;
function join(){if(!OFFICIAL.addr||!globalThis.NETX)return false;const sn=save.net;if(!sn.key){NETX.gate(1);return true}if(sn.addr!==OFFICIAL.addr){sn.prev=sn.addr;sn.addr=OFFICIAL.addr;store()}keep=true;tries=0;NETX.connect();return true}
globalThis.ONLINE={OFFICIAL,want(){wantNext=true},join,stop(){keep=false;if(globalThis.NETX)NETX.disconnect()}};
const st0=start;start=function(c){const r=st0.apply(this,arguments);
 if(wantNext){wantNext=false;setTimeout(()=>{if(!join())note('The official server is not open yet. Use ONLINE in the pause menu for a friend\'s server.')},600)}
 return r};
const u0=upd;upd=function(dt){u0(dt);const n=net();if(!keep||!n||!OFFICIAL.addr)return;
 if(n.st==='off'&&performance.now()>nextTry){if(tries>=8){keep=false;note('Could not reach the official server');return}tries++;nextTry=performance.now()+4000*Math.min(tries,5);NETX.connect()}
 if(n.st==='on')tries=0};
})();
