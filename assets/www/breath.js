// breath.js v13: whole-pixel breathing (no more rippling) - the head and shoulders lift one pixel instead of the whole sprite being stretched
spr=function(id,x,y,k,flip,bob,flash,fr,dir,atk){
 if(dir===undefined&&k===1&&scene=='play'&&P&&id==P.c.id){dir=pdir();atk=P.shoot&&P.cd>.55/rateP()?1:0}
 const key=skey(id,fr,dir,atk),c=S(id,fr,dir,atk),img=flash?FL[key]:c,w=c.width*k,h=c.height*k,pt=c.pt||0,ph=(c.height-pt)*k,hero=HEROW.has(id),
  still=(typeof PROPSET!='undefined'&&PROPSET.has(id))||(typeof OFS!='undefined'&&OFS[id]),
  lift=!still&&Math.sin(T*2.4+(x*.13+y*.07))>.35?1:0;
 ctx.save();ctx.translate(Math.round(x),Math.round(y+(bob||0)+ph/2));if(flip)ctx.scale(-1,1);
 if(lift){const cut=hero?pt+11:Math.max(3,Math.round(c.height*.42)),ch=c.height-cut+1;
  ctx.drawImage(img,0,0,c.width,cut,-w/2,-h-1,w,cut*k);
  ctx.drawImage(img,0,cut-1,c.width,ch,-w/2,-h+(cut-1)*k,w,ch*k)}
 else ctx.drawImage(img,-w/2,-h,w,h);
 ctx.restore()};
