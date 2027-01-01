// uipolish.js (1.0.53): bigger status icons on the toolbar, easier to read inventory text, a plain-language item card, and clearer red marks on items your hero cannot use.
(function(){'use strict';
if(typeof invUI!=='function'||typeof hud!=='function'||!globalThis.STATUS)return;
const lum=h=>{const n=parseInt(h.slice(1),16);return(n>>16)*.3+(n>>8&255)*.59+(n&255)*.11};
function lift(c){if(typeof c!=='string'||c[0]!=='#'||c.length!==7)return c;if(lum(c)>=165)return c;const n=parseInt(c.slice(1),16),m=v=>Math.round(v+(255-v)*.55);return'rgb('+m(n>>16)+','+m(n>>8&255)+','+m(n&255)+')'}
function better(fn){const t0=txt;let ok=true;try{txt=function(s,x,y,size,col,al){size=Math.max(size||10,9);t0(s,x+1,y+1,size,'#000',al);t0(s,x,y,size,lift(col||'#ffffff'),al)}}catch(e){ok=false}
 try{return fn()}finally{if(ok)try{txt=t0}catch(e){}}}
function wrap(s,max){const out=[];let line='';for(const w of String(s).split(' ')){if(line&&(line+' '+w).length>max){out.push(line);line=w}else line=line?line+' '+w:w}if(line)out.push(line);return out}
const BT2={a:'Attack',d:'Defense',s:'Speed',x:'Dexterity (shoots faster)',h:'Vitality (heals faster)',w:'Wisdom (more mana regen)',l:'Max Health',m:'Max Mana'};
const SLN={weapon:'Weapon',armor:'Armor',ability:'Ability item',ring:'Ring'};
function mainLine(it){let st='';try{st=itemStat(it)}catch(e){}let m;
 if(m=/^DMG \+(\d+)%/.exec(st))return['Damage +'+m[1]+'%: your shots hit '+m[1]+'% harder than a Tier 1 weapon.','#9fffa8'];
 if(m=/^PWR \+(\d+)%/.exec(st))return['Ability power +'+m[1]+'%: your special ability is '+m[1]+'% stronger.','#9fffa8'];
 if(m=/^DEF \+(\d+)/.exec(st))return['Defense +'+m[1]+': every hit you take hurts '+m[1]+' less.','#9fffa8'];
 if(m=/^HP \+(\d+)/.exec(st))return['Health +'+m[1]+': you can take more damage.','#9fffa8'];
 return st?[st,'#9fffa8']:null}
function cardItem(){const K=globalThis.PACK2;if(!K||!P)return null;const S=K.S,n=globalThis.MENUX&&MENUX.NAV;let it=null;
 if(n&&n.on&&n.init){for(const c of S.cells)if(n.fx>=c.x&&n.fx<=c.x+c.w&&n.fy>=c.y&&n.fy<=c.y+c.h){it=c.it||null;break}}
 else if(!(n&&n.on)&&typeof mouse!=='undefined'){for(const c of S.cells)if(mouse.x>=c.x&&mouse.x<=c.x+c.w&&mouse.y>=c.y&&mouse.y<=c.y+c.h){it=c.it||null;break}}
 return it||(S.sel&&S.sel.it)||null}
function geo(){const K=globalThis.PACK2,p=pan;if(!K||!p)return null;const sb=!!K.S.bag;if(sb&&K.S.rt)return null;
 const detW=Math.min(200,Math.max(140,Math.floor(p.w*.36))),top=p.y+30,x=p.x+p.w-detW-8,y=top+(sb?22:0),h=(p.y+p.h-8-top)-(sb?22:0),by=y+h-2*24-4;return{x,y,w:detW,h,by}}
function card(){const g=geo();if(!g)return;const it=cardItem();
 if(!it){let y=g.y+100;const put0=(s,col,size)=>{for(const l of wrap(s,Math.max(12,Math.floor((g.w-12)/(size*.6))))){if(y>g.by)return;txt(l,g.x+6,y,size,col);y+=size+3}};
  const ab=P.c&&P.c.ab;if(!ab)return;const R=globalThis.ROTMG,a=R&&R.AI[P.c.id],i=R&&R.INFO[P.c.id],r=a?a.rng:i?i.rng:null,q=a?a.rad:i?i.rad:null;
  put0('Ability: '+ab.n,'#8af',10);put0('Costs '+Math.round(ab.mp*(1-.025*P.b.w))+' mana','#8af',9);
  if(r!==null)put0((r?'Range '+r+' tiles':'Centered on you')+(q?', area '+q+' tiles':''),'#8af',9);if(a)put0(a.d,'#9ab',9);return}
 ctx.save();ctx.fillStyle='#0d0a16';ctx.fillRect(g.x+2,g.y+42,g.w-4,g.by-g.y-44);ctx.restore();
 let y=g.y+54;const lim=g.by-4,put=(s,col,size)=>{size=size||9;const mc=Math.max(12,Math.floor((g.w-12)/(size*.6)));for(const l of wrap(s,mc)){if(y>lim)return;txt(l,g.x+6,y,size,col);y+=size+3}};
 if(it.slot!=='ring'){let ok=true;try{ok=canUse(it)}catch(e){}put(ok?'You CAN use this item.':'You CANNOT use this item. It is for: '+(typeof usersOf==='function'?usersOf(it):'other classes')+'.',ok?'#7dff9a':'#ff7a7a',9)}
 const ml=mainLine(it);if(ml)put(ml[0],ml[1],9);
 if(it.bon)for(const k in it.bon)put('Bonus: +'+it.bon[k]+' '+(BT2[k]||k),'#8fff9a',9);
 if(globalThis.LOOT)for(const l of LOOT.lines(it))put(l[0],l[1],9);
 const S2=globalThis.STATUS;let info=null;if(S2){info=it.rt?S2.RING[it.rt]:(S2.PERKS[it.slot]&&S2.PERKS[it.slot][it.perk])||null}
 if(info)put((it.rt?'Ring power: ':'Special: ')+info[0]+' - '+info[1],'#ffd27f',9);
 const cur=P.eq&&P.eq[it.slot];
 if(!cur)put('Nothing is equipped in this slot.','#c8cfe0',9);
 else if(cur!==it){const d=it.tier-cur.tier;put(d>0?'Higher tier than what you wear (+'+d+').':d<0?'Lower tier than what you wear ('+d+').':'Same tier as what you wear.',d>0?'#9fffa8':d<0?'#ffb0a0':'#c8cfe0',9)}}
function redMarks(){const K=globalThis.PACK2;if(!K||!P)return;ctx.save();
 for(const c of K.S.cells){const it=c.it;if(!it||!it.slot||(c.ref&&c.ref.kind!=='inv'))continue;let bad=false;try{bad=!canUse(it)}catch(e){}if(!bad)continue;
  ctx.fillStyle='rgba(230,30,40,.26)';ctx.fillRect(c.x,c.y,c.w,c.h);ctx.strokeStyle='#ff4a55';ctx.lineWidth=2;ctx.strokeRect(c.x+1,c.y+1,c.w-2,c.h-2)}
 ctx.restore()}
const inv0=invUI;invUI=function(){const self=this,args=arguments;let out;better(()=>{out=inv0.apply(self,args);card()});redMarks();return out};
function bigBar(list){const now=performance.now(),n=list.length,cellW=Math.max(28,Math.min(42,Math.floor((W-16)/n))),box=cellW-3,total=n*cellW,x0=Math.round(W/2-total/2),y=H-62-box-(globalThis.HUDX?HUDX.lift():0);
 ctx.save();ctx.imageSmoothingEnabled=false;
 list.forEach((e,i)=>{const d=STATUS.DEF[e.id],x=x0+i*cellW,low=e.t<3.2;if(low&&Math.sin(now/75)<0)return;
  ctx.fillStyle='rgba(8,6,14,.9)';ctx.fillRect(x,y,box,box);ctx.strokeStyle=d.good?'#5fd06a':'#e0505a';ctx.lineWidth=2;ctx.strokeRect(x+1,y+1,box-2,box-2);
  if(e.fresh>0){ctx.strokeStyle='rgba(255,255,255,'+Math.min(1,e.fresh*2)+')';ctx.lineWidth=1;ctx.strokeRect(x-2.5,y-2.5,box+5,box+5)}
  const ic=Math.min(box-12,26);ctx.drawImage(STATUS.iconCanvas(e.id),x+Math.round((box-ic)/2),y+2,ic,ic);
  const frac=Math.max(0,Math.min(1,e.t/e.dur));ctx.fillStyle=d.col;ctx.fillRect(x+2,y+box-4,Math.round((box-4)*frac),3);
  txt(Math.ceil(e.t)+'',x+box/2+1,y+box-7,9,'#000','center');txt(Math.ceil(e.t)+'',x+box/2,y+box-8,9,'#fff','center');
  if(e.fresh>0)txt(d.n,x+box/2,y-5,10,d.col,'center')});
 ctx.restore()}
const hud0=hud;hud=function(){const L=STATUS.list;if(!P||scene!=='play'||ui||!L.length)return hud0.apply(this,arguments);
 const saved=L.splice(0,L.length);let r;try{r=hud0.apply(this,arguments)}finally{L.push(...saved)}
 bigBar(saved);return r};
})();
