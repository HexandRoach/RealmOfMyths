// face.js v12.2: faces follow the facing direction (profile view moves eyes, mouth and muzzle to the front; back view has no face)
dirArt=function(art,dir){if(dir=='down')return art;const F='kywr',M=art[0].length,h=M/2,g=art.map(s=>s.split(''));
 const feats=[];for(let y=0;y<10;y++)for(let x=0;x<M;x++)if(F.includes(g[y][x])){feats.push([x,y,g[y][x]]);g[y][x]='a'}
 if(dir=='side')for(const f of feats){if(f[0]<h)continue;const nx=f[0]+(f[2]=='k'&&f[1]>=7?3:1);if(nx<M-2&&g[f[1]][nx]!='.')g[f[1]][nx]=f[2]}
 return g.map(r=>r.join(''))};
for(const k in SP)delete SP[k];for(const k in FL)delete FL[k];
