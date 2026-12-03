const fs=require('fs'),path=require('path'),{spawnSync}=require('child_process');
const p=path.resolve(__dirname,'../source'),dest=path.join(p,'assets');fs.mkdirSync(dest,{recursive:true});
const map=[];
for(const f of fs.readdirSync(path.join(p,'design')).filter(x=>x.endsWith('.json'))){
 const r=JSON.parse(fs.readFileSync(path.join(p,'design',f)));
 const code=r.content.find(c=>c.type==='text')?.text||'';
 for(const m of code.matchAll(/const (\w+) = "(https:\/\/www\.figma\.com\/api\/mcp\/asset\/([\w-]+)\.svg)";/g)){
 const file=m[3]+'.svg',out=path.join(dest,file);
 if(!fs.existsSync(out)){const q=spawnSync('curl.exe',['-f','-L','-sS','-o',out,m[2]],{windowsHide:true});if(q.status!==0)throw Error('Asset download failed: '+file);}
 if(!fs.statSync(out).size)throw Error('Empty asset: '+file);
 map.push({context:f,constant:m[1],file:'assets/'+file,bytes:fs.statSync(out).size});
 }
}
fs.writeFileSync(path.join(p,'asset-map.json'),JSON.stringify(map,null,2));
console.log(JSON.stringify({references:map.length,files:new Set(map.map(x=>x.file)).size}));
