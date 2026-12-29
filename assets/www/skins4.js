// skins4.js v25: every Reaper and Tidecaller skin now has its own hand-drawn head, body and detail pixels (not recolors)
(function(){
const V=(h,b)=>h.length==10&&b.length==6&&h.concat(b).every(r=>r.length==8);
const px2=(l)=>(d,px)=>l(d,px);
const CS={
'revenant:0':{h:['c..c..cc','cc.cc.cc','.cbaaaaa','..aaaaaa','..aakraa','..aaaaaa','..aaakaa','...aaaaa','...akaka','....bbbc'],b:['cbbbbbcc','.baaaabc','.bbbbbbb','..baabaa','..bbbbbb','b.bb.b.b'],
 f:(d,px)=>{const C='#ff4040',D='#2a1418';if(d=='down'){for(let y=9;y<=15;y++){px(0,y,y%2?C:D);px(15,y,y%2?D:C)}px(7,11,C);px(8,11,C)}else if(d=='side'){for(let y=8;y<=15;y++)px(2+(y%2),y,y%2?C:D)}else{for(let y=7;y<=15;y++){px(4,y,C);px(11,y,C)}px(7,4,C);px(8,4,C)}}},
'revenant:1':{h:['......cc','.....cbb','....bbbb','...bbbbb','..bbbbbb','.bbbkraa','.bbbaaaa','.bbbbbbb','..bbbbbb','...bbbbc'],b:['.bbbbbbb','bbbcbbcb','bbbbbbbb','bcbbbbcb','bbbbbbbb','bbbbbbbb'],
 f:(d,px)=>{const W='#ffffff',M='#aab8ff';[[3,10],[12,12],[5,13],[10,10],[8,14]].forEach(p=>px(p[0],p[1],W));px(6,0,W);px(5,1,M);px(4,2,M);px(5,3,M);if(d=='down'){px(2,9,M);px(13,9,M)}}},
'revenant:2':{h:['....bbbb','....bbbb','..bbbbbb','bbbbbbbb','..bbaaaa','..bbykaa','..bbaaaa','...baaaa','....baaa','.....bbc'],b:['.bbbbbbb','bbbabbbc','bbbbbbbb','.bbbcbbb','.bbbbbbb','bb.bb.bb'],
 f:(d,px)=>{const G='#c8ff4a',L='#7a5a3a';if(d!='up'){px(1,12,L);px(2,12,L);px(1,13,L);px(2,13,L);px(1,14,G);px(2,14,G);px(0,11,'#8a8a98')}px(7,10,G);px(8,10,G)}},
'selkie:0':{h:['.......c','.......b','.....bbb','...bbbbb','..bbbbbb','.bbbykaa','.bbbaaaa','.bbbacac','..bbbaaa','...bbbcc'],b:['.bbbbbbb','bbcbbbcb','bbbbbbbb','.bbcbbcb','.bbbbbbb','b.bb.bb.'],
 f:(d,px)=>{const T='#2a8aaa',G='#40ffe0';for(let y=11;y<=15;y++){px(0+(y%2),y,T);px(15-(y%2),y,T)}px(6,14,G);px(10,13,G);px(5,12,G);px(8,0,G);px(7,0,G)}},
'selkie:1':{h:['c.c..c.c','.cc.cccc','.cccbbbb','.cbbbbbb','.bbaaaaa','.bbaykaa','.bbaaaaa','.bbbaaar','..bbbaaa','...bbccc'],b:['.cbbbbcc','.bbbcccc','.bbbbbbb','bbbbcbbb','bbbbbbbb','bbbbbbbb'],
 f:(d,px)=>{const P='#fff0e8',R='#ff8a8a';px(6,9,P);px(9,9,P);px(7,10,P);px(8,10,P);for(let y=11;y<=15;y++){px(2,y,R);px(13,y,R)}if(d=='up')for(let y=4;y<=12;y++){px(6+(y%2),y,R)}}},
'selkie:2':{h:['...c..cc','..ccb.cc','.ccbbbbb','ccbbbbbb','cbbbaaaa','.bbbykaa','.bbbaaaa','..bbbaaa','...bbaaa','....bbbc'],b:['cbbbbbbb','cbbcbbcb','.bbbcbbc','..bcbcbb','..bbbbbb','bb.bb.bb'],
 f:(d,px)=>{const Y='#ffee66';if(d!='up'){px(6,11,Y);px(7,12,Y);px(6,13,Y);px(7,14,Y);px(8,13,Y)}for(let y=0;y<4;y++)px(0+y%2,12+y,Y)}}};
for(const k in CS)if(!V(CS[k].h,CS[k].b)){console.log('bad skin '+k);delete CS[k]}
const GEAR={'revenant:0':[['#e8e0cc','#2a1418','#ff4040'],[['runes','#ff4040']]],'revenant:1':[['#dfe4f8','#2a3060','#aab8ff'],[['halo','#ffffff']]],'revenant:2':[['#b8c890','#3a4a22','#c8ff4a'],[['runes','#c8ff4a']]],
 'selkie:0':[['#7ac8e0','#0a2a5a','#40ffe0'],[['tentacles','#2a8aaa']]],'selkie:1':[['#f0c8b8','#c04a6a','#ffd0a0'],[['scarf','#ff8a8a']]],'selkie:2':[['#c8d8e8','#2a3a5a','#ffee66'],[['runes','#ffee66']]]};
for(const h of['revenant','selkie'])SKB[h].forEach((s,i)=>{const k=h+':'+i;if(CS[k]){s.cs=CS[k];s.p=GEAR[k][0];s.x=GEAR[k][1]}});
const S40=S;
S=function(id,fr,dir,atk){const sp=(id=='revenant'||id=='selkie')?skinSpec(id):null;if(!sp||!sp.cs)return S40(id,fr,dir,atk);
 const oa=ART[id],of=COSF[id];ART[id]=mir(sp.cs.h.concat(sp.cs.b));COSF[id]=sp.cs.f;try{return S40(id,fr,dir,atk)}finally{ART[id]=oa;COSF[id]=of}};
for(const k in SP)if(k.startsWith('revenant')||k.startsWith('selkie'))delete SP[k];for(const k in FL)if(k.startsWith('revenant')||k.startsWith('selkie'))delete FL[k];
})();
