// profile.js v13: side view has a narrower, turned torso
const da13=dirArt;
dirArt=function(art,dir){const r=da13(art,dir);if(dir!='side')return r;
 return r.map((s,y)=>y<10?s:'..'+s.slice(0,3)+s.slice(5,11)+s.slice(13)+'..')};
for(const k in SP)delete SP[k];for(const k in FL)delete FL[k];
