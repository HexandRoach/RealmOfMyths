// nexus2.js v21: the Pantheon grows from 48x48 to 96x96 with outer districts: ring road, Arboretum, Training Grounds, Monument Hill, Harbor
(function(){
const og=48,g=96,off=24,N=g*g,wx=t=>t*16+8;
const ob=NX.bio,oo=NX.obs,ok=NX.blk;
const bio=new Uint8Array(N),obs=new Uint8Array(N),blk=new Uint8Array(N),zone=new Uint8Array(N);
const ID=n=>OBN[n];
const set=(x,y,b,k)=>{if(x<0||y<0||x>=g||y>=g)return;const i=y*g+x;bio[i]=b;blk[i]=k?1:0;obs[i]=0};
const prop=(x,y,n,blocks)=>{if(x<0||y<0||x>=g||y>=g)return;const i=y*g+x;if(bio[i]==0||bio[i]==5||bio[i]==13||bio[i]==7)return;obs[i]=typeof n=='number'?n:ID(n);if(blocks&&!NOBLOCK.has(obs[i]))blk[i]=1};
for(let y=0;y<g;y++)for(let x=0;x<g;x++){const i=y*g+x,h=hash2(x,y,41);let b=3;
 if(x<4||y<4||x>=g-4||y>=g-4)b=5;else if(x<9||y<9||x>=g-9||y>=g-9)b=h<.45?4:3;
 bio[i]=b;blk[i]=b==5?1:0;if(b==3&&h<.05)obs[i]=ID('flowers');else if(b==3&&h<.08)obs[i]=ID('bush');else if(b==4&&h<.4)obs[i]=h<.2?1:2;if(b==5&&h<.5)obs[i]=3}
// old pantheon copied into the middle
for(let y=0;y<og;y++)for(let x=0;x<og;x++){const o=y*og+x,n=(y+off)*g+x+off;bio[n]=ob[o];obs[n]=oo[o];blk[n]=ok[o]}
const c=48;
// ring road (radius ~38)
for(let y=0;y<g;y++)for(let x=0;x<g;x++){const d=Math.hypot(x-c+.5,y-c+.5);if(d>=36.8&&d<=38.6&&bio[y*g+x]!=5){set(x,y,13,0)}}
// gates in the old wall: south, west, east, plus avenues out to the ring road
for(let x=46;x<=49;x++)for(let y=66;y<=67;y++)set(x,y,7,0);
for(let y=47;y<=48;y++)for(let x=30;x<=31;x++)set(x,y,7,0);
for(let y=47;y<=48;y++)for(let x=64;x<=65;x++)set(x,y,7,0);
for(let y=68;y<=84;y++)for(let x=46;x<=49;x++)set(x,y,13,0);
for(let x=10;x<=29;x++)for(let y=47;y<=48;y++)set(x,y,13,0);
for(let x=66;x<=86;x++)for(let y=47;y<=48;y++)set(x,y,13,0);
// north steps up to the Monument Hill
for(let y=9;y<=22;y++)for(let x=46;x<=49;x++)if(y<23)set(x,y,13,0);
// Harbor (south): lake with docks
for(let y=76;y<=91;y++)for(let x=22;x<=74;x++){const d=Math.hypot((x-48)/26,(y-86)/8.5);if(d<1.12&&d>=.95&&y<g-5)set(x,y,2,0);else if(d<.95)set(x,y,d<.55?0:1,d<.55)}
for(let y=76;y<=88;y++)for(let x=46;x<=49;x++)set(x,y,12,0);
for(let x=40;x<=56;x++)for(let y=82;y<=83;y++)set(x,y,12,0);
[[40,81],[56,81],[40,84],[56,84]].forEach(p=>{prop(p[0],p[1],'torchst',1)});
// Arboretum (west): grove, pond, statues
for(let y=34;y<=62;y++)for(let x=9;x<=26;x++){if(bio[y*g+x]==13)continue;const d=Math.hypot(x-17,y-48);const h=hash2(x,y,53);if(d<4.6){set(x,y,d<3.2?0:2,d<3.2)}else{set(x,y,4,0);if(h<.28)obs[y*g+x]=h<.12?1:2;else if(h<.34)obs[y*g+x]=ID('flowers')}}
for(let y=47;y<=48;y++)for(let x=9;x<=29;x++)set(x,y,13,0);
[[17,41],[17,55],[12,48],[22,44],[22,52]].forEach((p,i)=>{set(p[0],p[1],7,0);prop(p[0],p[1],'statue',1)});
// Training Grounds (east): cobbled yard with banners, torches and boulders as targets
for(let y=36;y<=60;y++)for(let x=70;x<=90;x++){if(bio[y*g+x]==13)continue;set(x,y,7,0)}
for(let x=70;x<=90;x++){prop(x,36,'banner',1);prop(x,60,'banner',1)}for(let y=36;y<=60;y+=4){prop(70,y,'torchst',1);prop(90,y,'torchst',1)}
for(let y=40;y<=56;y+=4)for(let x=76;x<=86;x+=5)if(!(y>=46&&y<=49))prop(x,y,'boulder',1);
for(let y=47;y<=48;y++)for(let x=66;x<=90;x++)set(x,y,13,0);
// Monument Hill (north): obelisks and statues around a stepped plaza
for(let y=8;y<=22;y++)for(let x=34;x<=62;x++){const d=Math.hypot((x-48)/14,(y-14)/6.5);if(d<1&&bio[y*g+x]!=13)set(x,y,d<.55?10:7,0)}
for(let x=46;x<=49;x++)for(let y=8;y<=22;y++)set(x,y,13,0);
[[40,12],[56,12],[38,16],[58,16],[42,19],[54,19]].forEach(p=>prop(p[0],p[1],'obelisk',1));
[[44,10],[52,10],[44,20],[52,20]].forEach(p=>prop(p[0],p[1],'statue',1));
// corner gardens: ponds and trees
[[16,16],[80,16],[16,80],[80,80]].forEach(p=>{for(let y=-5;y<=5;y++)for(let x=-6;x<=6;x++){const d=Math.hypot(x,y*1.2);if(d<4.5)set(p[0]+x,p[1]+y,d<3?0:2,d<3);else if(d<6.5&&bio[(p[1]+y)*g+p[0]+x]!=13){const h=hash2(p[0]+x,p[1]+y,5);bio[(p[1]+y)*g+p[0]+x]=3;blk[(p[1]+y)*g+p[0]+x]=0;obs[(p[1]+y)*g+p[0]+x]=h<.5?ID('flowers'):ID('bush')}}});
// keep entrances clear of clutter
for(let y=60;y<=70;y++)for(let x=44;x<=51;x++)if(bio[y*g+x]!=8){obs[y*g+x]=0;blk[y*g+x]=0}
NX.GW=g;NX.bio=bio;NX.obs=obs;NX.blk=blk;NX.zone=zone;NX.SX+=off*16;NX.SY+=off*16;
NXD.forEach(d=>{d.x+=off*16;d.y+=off*16});NXL.forEach(l=>{l.x+=off*16;l.y+=off*16});
// lanterns along the ring road and avenues
for(let a=0;a<6.2832;a+=.2618){const x=Math.round(c-.5+Math.cos(a)*39.8),y=Math.round(c-.5+Math.sin(a)*39.8);if(x>5&&y>5&&x<g-6&&y<g-6&&bio[y*g+x]!=5&&bio[y*g+x]!=0){blk[y*g+x]=1;NXD.push({dc:'brazier',x:wx(x),y:wx(y)+4});NXL.push({x:wx(x),y:wx(y)-4,r:60,c:'255,170,80'})}}
for(let y=70;y<=82;y+=4)[44,51].forEach(x=>{blk[y*g+x]=1;NXD.push({dc:'brazier',x:wx(x),y:wx(y)+4});NXL.push({x:wx(x),y:wx(y)-4,r:60,c:'255,170,80'})});
[[88,47],[88,48]].forEach(p=>0);
// Arboretum + Harbor + Training lights
NXL.push({x:wx(17),y:wx(48),r:90,c:'120,255,200'},{x:wx(48),y:wx(84),r:110,c:'120,200,255'},{x:wx(80),y:wx(48),r:110,c:'255,200,120'},{x:wx(48),y:wx(14),r:100,c:'200,160,255'});
const nx22=enterNexus;
enterNexus=function(){nx22();for(const n of NP){n.x+=off*TS;n.y+=off*TS}};
})();
