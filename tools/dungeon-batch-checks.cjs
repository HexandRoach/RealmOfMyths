// Run actual runtime checks and save readable results plus a complete, validated catalog.
'use strict';
const fs=require('fs'),cp=require('child_process');
if(process.argv[2]==='run'){
 let source=fs.readFileSync('tools/check-all-dungeons.cjs','utf8');
 const marker=" if(!report.catalog.length)throw Error('No dungeons loaded');";
 if(source.split(marker).length!==2)throw Error('Readiness runner changed; refusing an ambiguous edit');
 source=source.replace(marker,marker+"\n report.clientCatalog=await page.evaluate(()=>JSON.stringify(DUN));");
 const temp='tools/.runtime-dungeon-check.cjs';fs.writeFileSync(temp,source);
 try{const r=cp.spawnSync(process.execPath,[temp],{stdio:'inherit'});process.exitCode=r.status===null?1:r.status}finally{fs.unlinkSync(temp)}
}else if(process.argv[2]==='collect'){
 fs.mkdirSync('reports',{recursive:true});let report;
 try{report=JSON.parse(fs.readFileSync('dungeon-readiness-report.json','utf8'))}catch(e){report={errors:['No report was produced; inspect workflow startup/dependency steps.']}}
 report.checkedCommit=process.env.GITHUB_SHA||'local';
 const errors=Array.isArray(report.errors)?report.errors.slice():[],s=report.summary,entries=Array.isArray(report.catalog)?report.catalog.map(d=>({k:d.k,name:d.name,z:d.z,boss:d.boss,layout:d.layout})):[];
 let runtime;try{runtime=JSON.parse(report.clientCatalog)}catch(e){errors.push('Missing or invalid full runtime catalog')}
 const cases=Array.isArray(report.cases)?report.cases:[],expected=new Set();
 for(const d of entries)for(const g of [1,2,3,4,5])for(const seed of [1,4660,3735928559])expected.add(JSON.stringify([d.k,g,seed]));
 let valid=!!(s&&entries.length>0&&s.dungeons===entries.length&&s.cases===entries.length*15&&cases.length===s.cases&&s.passed===s.cases&&s.failed===0&&s.startupErrors===0&&Array.isArray(runtime)&&runtime.length===entries.length);
 const ids=new Set();
 for(const d of entries){const id=JSON.stringify([d.boss,d.name]),r=Array.isArray(runtime)&&runtime[d.k];if(typeof d.name!=='string'||typeof d.boss!=='string'||ids.has(id)||!r||r.n!==d.name||!r.boss||r.boss.id!==d.boss)valid=false;ids.add(id)}
 for(const c of cases){const k=JSON.stringify([c.k,c.grade,c.seed]);if(!expected.delete(k)||!c.passed||!c.deterministic||!c.checks||!c.checks.entered||!c.checks.grade||!c.checks.spawn||!c.checks.bossAttackSmoke||(c.layout==='arena'&&!c.checks.arena)||(c.layout==='hub'&&!c.checks.gates))valid=false}
 if(expected.size)valid=false;
 if(!valid)errors.push('Runtime catalog or full dungeon/grade/seed coverage did not validate');
 const ok=valid&&errors.length===0;report.errors=errors;report.catalogGenerated=ok;
 if(ok)fs.writeFileSync('server/dungeon-catalog.json',JSON.stringify({entries,clientCatalog:report.clientCatalog,checkedCommit:report.checkedCommit},null,2));
 fs.writeFileSync('reports/dungeon-readiness.json',JSON.stringify(report,null,2));
 let md='# Dungeon readiness\n\nChecked commit: `'+report.checkedCommit+'`\n\nResult: '+(ok?'PASS':'FAIL / INCOMPLETE')+'\n\n';
 if(s)md+='Dungeons: '+s.dungeons+'; cases: '+s.cases+'; passed: '+s.passed+'; failed: '+s.failed+'; startup errors: '+s.startupErrors+'.\n\n';
 md+='Offline generator/encounter checks with networking and player damage mocked. Not proof of multiplayer or loot correctness.\n\n';
 for(const e of errors)md+='- '+String(e).replace(/\n/g,' ')+'\n';
 for(const c of cases.filter(c=>!c.passed))md+='- '+c.name+' / grade '+c.grade+' / seed '+c.seed+': '+c.error+'\n';
 fs.writeFileSync('reports/dungeon-readiness.md',md);console.log(JSON.stringify({passed:ok,dungeons:entries.length,checkedCommit:report.checkedCommit}));if(!ok)process.exitCode=1;
}else throw Error('Expected run or collect');
