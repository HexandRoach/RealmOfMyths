// fame.js v26: Realm-of-the-Mad-God-style fame. Fame is only banked when a hero dies: base fame (from XP) + fame bonuses. One-time reset of the old fame balance.
(function(){
function reset26(){if(save.fr26)return;save.fame=0;save.bf={};save.fr26=1;store()}
reset26();globalThis.fameReset26=reset26;
let LF=save.fame;
const BASE1=7600,R1=380,R2=842;
const baseF=()=>{const t=P.txp||0;return Math.min(t,BASE1)/R1+Math.max(0,t-BASE1)/R2};
const tiers=(v,a)=>a.reduce((s,t)=>s+(v>=t[0]?t[1]:0),0);
const st40=start;
start=function(c){st40(c);P.txp=0;P.lf=0;P.fd=0;P.ti0=(save.st&&save.st.ktitan)||0;LF=save.fame};
const gx40=gainXp;
gainXp=function(x){if(P)P.txp=(P.txp||0)+x;gx40(x)};
const hu40=hurt;
hurt=function(e,d){const n0=ft.length,was=e.dead;hu40(e,d);if(!was&&e.dead){let s=0;for(let i=ft.length-1;i>=n0;i--){const m=/^\+(\d+)g$/.exec(String(ft[i].s));if(m){s+=+m[1];ft.splice(i,1)}}if(s>0)save.fame=Math.max(0,save.fame-s)}};
const up40=upd;
upd=function(dt){if(P&&scene=='play'&&!P.fd){const d=save.fame-LF;if(d>0){P.lf=(P.lf||0)+d;save.fame=LF;if(d>=1)note('+'+Math.round(d)+' Fame - banked when this hero dies')}}
 up40(dt);LF=save.fame};
const di40=die;
die=function(){if(!P||P.fd)return di40();P.fd=1;const f0=save.fame,bf0=Object.assign({},save.bf),id=P.c.id;di40();
 const base=baseF(),FBn=[],mx=count8();let flat=0,pct=0;
 FBn.push(['Base fame (XP): '+Math.round(P.txp||0)+' XP',Math.round(base)]);
 if(P.lf>=1)FBn.push(['Deeds & rewards this life',Math.round(P.lf)]);
 const add=(n,v)=>{if(v>0){flat+=v;FBn.push([n,Math.round(v)])}};
 add('Monster slayer ('+P.k+' kills)',tiers(P.k,[[100,10],[500,40],[2000,150],[5000,400]])+(P.k>5000?Math.floor((P.k-5000)/5000)*400:0));
 add('Boss hunter ('+P.boss+' bosses)',tiers(P.boss,[[1,10],[5,40],[20,150],[50,400]]));
 add('Dungeon delver ('+(P.dun||0)+' cleared)',tiers(P.dun||0,[[1,15],[5,60],[15,200],[40,600]]));
 add('Realm closer ('+(P.realms||0)+' closed)',tiers(P.realms||0,[[1,40],[3,120],[10,400]]));
 const ti=Math.max(0,((save.st&&save.st.ktitan)||0)-(P.ti0||0));add('Titan slayer x'+ti,ti*100);
 if(mx){add('Maxed stats x'+mx,mx*50);pct+=mx*3.1;FBn.push(['  +'+(mx*3.1).toFixed(1)+'% of base fame',Math.round(base*mx*.031)])}
 if(mx==8)add('8/8 Master',200);
 const t8=SLOT.filter(s=>tr(s)>=8).length;add('Tier 8 gear x'+t8,t8*25);if(t8==4){pct+=10;FBn.push(['  Fully geared: +10% of base fame',Math.round(base*.1)])}
 {const we=globalThis.T13?T13.legendPct():0,n13=globalThis.T13?T13.count13():0;if(n13)add('Tier 13 gear x'+n13,n13*100);if(we>0){pct+=we;FBn.push(['  Well equipped: +'+we.toFixed(1)+'% of base fame',Math.round(base*we/100)])}}
if(save.deaths<=1)add('Ancestor (first death)',20);
 const gainN=Math.max(1,Math.round(base*(1+pct/100)+(P.lf||0)+flat));
 FB=FBn;gain=gainN;save.fame=f0+gainN;save.bf=bf0;const old=starsOf(id);save.bf[id]=Math.max(bf0[id]||0,Math.round(base));newStar=starsOf(id)>old;
 try{save.st.stars=Math.max(save.st.stars,CL.reduce((a,c)=>a+starsOf(c.id),0));const lg=save.legends.find(q=>q.n==P.c.n&&q.L==P.L&&q.k==P.k&&q.b==P.boss);if(lg){lg.s=gainN;save.legends.sort((a,c)=>c.s-a.s)}}catch(e){}
 store();LF=save.fame};
const hud40=hud;
hud=function(){hud40();if(P&&scene=='play'&&!P.fd){const b=Math.round(baseF()),l=Math.round(P.lf||0);txt('Fame '+b+(l?' +'+l:'')+' (banked at death)',10,72,9,'#f90')}};
})();
