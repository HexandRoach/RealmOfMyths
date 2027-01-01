const fs=require('fs'),path=require('path'),zlib=require('zlib'),crypto=require('crypto');
const root='assets/www',out=process.argv[2]||'out',files={};
(function walk(d){for(const n of fs.readdirSync(d)){const p=path.join(d,n),s=fs.statSync(p);if(s.isDirectory())walk(p);else if(!/\.(map|md)$/i.test(n)){const rel=path.relative(root,p).split(path.sep).join('/');
 if(/[\\:\x00-\x1f]/.test(rel)||rel.split('/').some(q=>q===''||q==='.'||q==='..'))throw Error('Unsupported file name: '+rel);files[rel]=fs.readFileSync(p).toString('base64')}}})(root);
if(!files['index.html'])throw Error('assets/www/index.html is missing');
const pkg=JSON.parse(fs.readFileSync('desktop/package.json','utf8')),sha=(process.env.GITHUB_SHA||'dev').slice(0,7),v=pkg.version+'-'+sha;
const buf=zlib.gzipSync(Buffer.from(JSON.stringify({v,files})),{level:9});
fs.mkdirSync(out,{recursive:true});fs.writeFileSync(path.join(out,'game.bundle'),buf);
let notes='';try{notes=fs.readFileSync('CHANGELOG_'+pkg.version+'.md','utf8').split('\n').map(l=>l.replace(/^#+\s*/,'').replace(/^-\s+/,'\u2022 ').trim()).filter(Boolean).join('\n').slice(0,1600)}catch(e){}
const man={v,label:pkg.version,notes,size:buf.length,sha256:crypto.createHash('sha256').update(buf).digest('hex'),url:'https://github.com/HexandRoach/RealmOfMyths/releases/download/game-latest/game.bundle'};
fs.writeFileSync(path.join(out,'game-manifest.json'),JSON.stringify(man));
console.log('bundle',v,Object.keys(files).length+' files',buf.length+' bytes');
