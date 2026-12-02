const fs=require('fs'),path=require('path');const root=path.resolve(__dirname,'..'),base=path.join(root,'source');
const raw=JSON.parse(fs.readFileSync(path.join(base,'inventory-raw.json')));const inv=JSON.parse(raw.content.find(c=>c.type==='text').text);
const dec=s=>s.replace(/&quot;/g,'"').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>');
const all=[];
for(const name of ['root-button-metadata','root-actions-metadata']){
 const res=JSON.parse(fs.readFileSync(path.join(base,name+'.json')));const xml=res.content.map(c=>c.text||'').join('\n');let set;
 for(const line of xml.split('\n')){
  const attrs={};for(const m of line.matchAll(/([\w]+)="([^"]*)"/g))attrs[m[1]]=dec(m[2]);
  if(line.startsWith('  <frame'))set=inv.sets.find(s=>s.id===attrs.id);
  if(set&&line.startsWith('    <symbol')){const props=Object.fromEntries(attrs.name.split(', ').map(x=>{const i=x.indexOf('=');return[x.slice(0,i),x.slice(i+1)];}));all.push({id:attrs.id,setId:set.id,set:set.name,name:attrs.name,props,width:+attrs.width,height:+attrs.height,x:+attrs.x,y:+attrs.y});}
 }
}
inv.variants=all; inv.sourceDate='2026-11-27';fs.writeFileSync(path.join(base,'inventory.json'),JSON.stringify(inv,null,2));
console.log(JSON.stringify({nodes:inv.nodes,loose:inv.loose,sets:inv.sets.map(s=>({id:s.id,name:s.name,count:s.count,metadataCount:all.filter(v=>v.setId===s.id).length,properties:s.properties})),total:all.length},null,2));
