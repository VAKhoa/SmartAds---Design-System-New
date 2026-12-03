const fs=require('fs'),path=require('path');
(async()=>{const p=path.resolve(__dirname,'../source'),repo=path.resolve(__dirname,'../../../..');
const {slugToken}=await import(require('url').pathToFileURL(path.join(repo,'SDS-docs/scripts/css-name.mjs')).href);
const snap=JSON.parse(fs.readFileSync(path.join(repo,'SDS-docs/tokens/generated/tokens.json')));
const normalize=n=>n.toLowerCase().replace(/-\(/g,' (');
const index=new Map(),byName=new Map();for(const [collection,c]of Object.entries(snap.collections))for(const[name,t]of Object.entries(c.tokens)){index.set(slugToken(name),{name,collection,...t});byName.set(normalize(name),{name,collection,...t});}
const used=new Map();for(const file of fs.readdirSync(p+'/design').filter(f=>f.endsWith('.json'))){const r=JSON.parse(fs.readFileSync(p+'/design/'+file));const code=r.content.find(c=>c.type==='text')?.text||'';
for(const m of code.matchAll(/var\(--([^,]+),/g)){const name=m[1].replace(/\\/g,'');const key=normalize(name);if(!used.has(key))used.set(key,{contextName:name,examples:[],snapshot:byName.get(key)||null});used.get(key).examples.push(file);}}
const out=[...used.values()].map(t=>({...t,examples:[...new Set(t.examples)],use:t.snapshot&&['A','B'].includes(t.snapshot.gate)?'approved-token':'literal-source-value'}));
fs.writeFileSync(p+'/token-contract.json',JSON.stringify({liveEvidence:'design/*.json and used-variable-definitions.json',snapshotDate:'2026-11-16; gate generated2026-11-25',tokens:out},null,2));console.log(out.map(t=>({name:t.snapshot?.name||t.contextName,gate:t.snapshot?.gate||'NOT FOUND',use:t.use})));})();
