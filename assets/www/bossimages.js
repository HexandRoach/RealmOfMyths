// Uploaded boss art: cached transparent sprites. The five unlisted bosses retain existing art.
(function(){
'use strict';
const ids=["hydra", "redcap", "warden", "jarl", "leviathan", "oni", "jotun", "camazotz", "minoking", "hecate", "sphinx", "kraken", "fenrir", "yaga", "anansi", "quetz", "talos", "archon", "helix", "roc", "gladiator", "lich", "wyrm", "champ"],cache=Object.create(null),failed=[];
const previous=spr;
const state={ids:ids.slice(),cache,failed,ready:false};
globalThis.UPLOADED_BOSSES=state;
state.loaded=new Promise(resolve=>{
 let left=ids.length;
 const done=()=>{if(--left===0){state.ready=true;resolve(state)}};
 ids.forEach(id=>{
  const im=new Image();
  im.onload=()=>{
   const normal=document.createElement('canvas');normal.width=im.width;normal.height=im.height;
   normal.getContext('2d').drawImage(im,0,0);
   const hit=document.createElement('canvas');hit.width=im.width;hit.height=im.height;
   const g=hit.getContext('2d');g.drawImage(im,0,0);g.globalCompositeOperation='source-atop';g.fillStyle='#fff';g.fillRect(0,0,hit.width,hit.height);
   cache[id]=[normal,hit];done();
  };
  im.onerror=()=>{failed.push(id);console.warn('Boss image unavailable:',id);done()};
  im.src='assets/bosses/'+id+'.png';
 });
});
spr=function(id,x,y,k,flip,bob,flash,fr,dir,atk){
 const pair=cache[id];
 if(!pair||k<2||HEROW.has(id))return previous.apply(this,arguments);
 const image=pair[flash?1:0],phase=T*2.2+x*.013+y*.007,breathe=Math.sin(phase);
 const size=Math.max(.65,Math.min(1.25,k/2.6));
 ctx.save();ctx.translate(Math.round(x),Math.round(y+(bob||0)+12*size));
 ctx.scale((flip?-1:1)*size*(1-.018*breathe),size*(1+.025*breathe));
 ctx.imageSmoothingEnabled=false;ctx.drawImage(image,-Math.round(image.width/2),-image.height);ctx.restore();
};
})();
