// baltgt.js: puts BAL.tgt and BAL.dps back. balance.js replaces the BAL object that newheroes.js made, so heroes2.js could not add the four new heroes (Monkey King, Anansi, Obsidian Priest, Naga Queen).
(function(){
'use strict';
const RM={Priest:.9,Bard:.9,Warden:.9,Summoner:.96,Necromancer:.96,Mystic:.97,Tidecaller:.96};
if(typeof BAL!=='object'||!BAL)globalThis.BAL={};
if(typeof BAL.tgt!=='function')BAL.tgt=c=>{const rt=c.sh.rg/16,b=rt<=3.5?860:rt<=5.5?810:rt<=7.5?760:710;return b*(RM[c.role]||1)*(c.sh.pi?.96:1)};
if(typeof BAL.dps!=='function')BAL.dps=c=>{const rate=(1.5+6.5*c.st[5]/75)*c.wr;return rate*c.wd*(.5+c.st[2]/50)*1.98*c.sh.n};
})();
