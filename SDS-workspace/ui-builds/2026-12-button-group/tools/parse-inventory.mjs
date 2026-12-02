// Đọc 2 bản metadata XML (nguyên văn từ Figma MCP, 01/12/2026) → source/inventory.json. Chỉ đọc file cục bộ.
import fs from 'node:fs'; import path from 'node:path'; import {fileURLToPath} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url)); const src=path.join(here,'../source');
const dec=s=>s.replace(/&amp;/g,'&').replace(/&quot;/g,'"');
const roots=[['11666:23704','figma/metadata-11666-23704.xml'],['6831:117605','figma/metadata-6831-117605.xml']];
const sets=[]; 
for(const [root,file] of roots){
  const xml=fs.readFileSync(path.join(src,file),'utf8'); let cur=null;
  for(const line of xml.split('\n')){
    const f=line.match(/^\s{2}<frame id="([^"]+)" name="([^"]+)"/);
    if(f){cur={root,setId:f[1],setName:dec(f[2]),variants:[]};sets.push(cur);continue;}
    const s=line.match(/<symbol id="([^"]+)" name="([^"]+)" x="[^"]+" y="[^"]+" width="([^"]+)" height="([^"]+)"/);
    if(s&&cur){const props=Object.fromEntries(dec(s[2]).split(', ').map(kv=>kv.split('=')));cur.variants.push({id:s[1],name:dec(s[2]),props,w:+s[3],h:+s[4]});}
  }
}
const out={readDate:'2026-12-01',fileKey:'cRZ5kIi4kD6j9lh1dbh5mh',account:'info@smartads.tech',method:'get_metadata (MCP Figma, chỉ đọc) trên 2 root; set = frame cấp 1 có symbol',note:'Metadata hiển thị container dạng <frame>; việc các frame này là COMPONENT_SET suy từ tên property=value của symbol con [UNVERIFIED loại node]',sets:[]};
let total=0;
for(const s of sets.filter(s=>s.variants.length)){
  const keys=[...new Set(s.variants.flatMap(v=>Object.keys(v.props)))];
  const values=Object.fromEntries(keys.map(k=>[k,[...new Set(s.variants.map(v=>v.props[k]))]]));
  const cartesian=keys.reduce((a,k)=>a*values[k].length,1);
  const seen={};const dupNames=[];for(const v of s.variants){if(seen[v.name])dupNames.push(v.name);seen[v.name]=1;}
  const sizes={};for(const v of s.variants){const k=v.props.Size??'-';(sizes[k]??=new Set()).add(v.w+'x'+v.h);}
  total+=s.variants.length;
  out.sets.push({root:s.root,setId:s.setId,setName:s.setName,count:s.variants.length,properties:values,cartesianIfFull:cartesian,actualCombos:s.variants.length,duplicateNames:dupNames,heightsBySize:Object.fromEntries(Object.entries(sizes).map(([k,v])=>[k,[...v]])),variants:s.variants});
}
out.totalVariants=total; out.setCount=out.sets.length;
fs.writeFileSync(path.join(src,'inventory.json'),JSON.stringify(out,null,1));
for(const s of out.sets)console.log(`${s.setId} | ${s.setName} | n=${s.count} (cartesian ${s.cartesianIfFull}) | dup=${s.duplicateNames.length} | ${Object.entries(s.properties).map(([k,v])=>k+':'+v.join('/')).join(' ; ')}`);
console.log('TOTAL sets',out.setCount,'variants',total);
