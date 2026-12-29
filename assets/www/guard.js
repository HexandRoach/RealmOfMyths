(function(){const l0=loop;let msg='';addEventListener('error',e=>{msg=(e.message||'')+' @'+String(e.filename||'').split('/').pop()+':'+e.lineno});
loop=function(n){try{l0(n)}catch(e){msg=String(e&&e.stack||e).split('\n').slice(0,2).join(' ');requestAnimationFrame(loop)}
 if(msg){ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='rgba(0,0,0,.85)';ctx.fillRect(0,H-46,W,46);ctx.font='10px monospace';ctx.textAlign='left';ctx.fillStyle='#f66';ctx.fillText('ERR: '+msg.slice(0,110),6,H-30);ctx.fillText(msg.slice(110,220),6,H-16)}}})();
