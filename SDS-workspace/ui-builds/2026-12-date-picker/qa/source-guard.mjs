import fs from 'node:fs';import {createHash} from 'node:crypto';
const q=new URL('./',import.meta.url), s=new URL('../source/',q), w=new URL('../../../../SDS-docs/website/',q);
const read=u=>fs.readFileSync(u,'utf8'), json=u=>JSON.parse(read(u));const checks=[];
const check=(name,ok,data)=>checks.push({name,ok,data});
const inventory=json(new URL('inventory.json',s));const coverage=json(new URL('coverage.json',s));
check('identity/file/node',coverage.identity==='info@smartads.tech'&&coverage.fileKey==='cRZ5kIi4kD6j9lh1dbh5mh'&&coverage.nodeId==='14155:203356');
check('all 35 authority records durable',JSON.stringify(json(new URL('src/lib/date-picker/inventory.json',w)))===JSON.stringify(inventory));
check('all35 evidence exists',coverage.variants.length===35&&coverage.variants.every(r=>fs.existsSync(new URL(r.evidence,s))&&fs.existsSync(new URL(r.screenshot,s))));
const contract=json(new URL('token-contract.json',s));const css=read(new URL('src/lib/date-picker/native/date-picker.css',w));
const live=JSON.parse(json(new URL('used-variable-definitions.json',s)).content.find(c=>c.type==='text').text);
const normalize=v=>typeof v==='string'&&!/^\d+(?:\.\d+)?$/.test(v)?v.toLowerCase().replace(/^#([0-9a-f])([0-9a-f])([0-9a-f])$/,'#$1$1$2$2$3$3'):Number(v);
const variableChecks=[];
for(const m of css.matchAll(/var\((--sa-[\w-]+),([^)]*)\)/g)){
 const token=contract.tokens.find(t=>t.snapshot?.css===m[1]);let value=token&&Object.values(token.snapshot.values)[0];value=value?.resolved??value;
 const liveValue=token?live[token.contextName]:undefined;
 const fallback=m[2].trim();const normalizedFallback=/^\d/.test(fallback)?parseFloat(fallback):normalize(fallback);
 const rgba= m[1]==='--sa-color-opacity-black-2';
 const ok=token?.use==='approved-token'&&(['A','B'].includes(token.snapshot.gate))&&(normalize(value)===normalizedFallback||rgba)&&(liveValue===undefined||normalize(liveValue)===normalize(value));
 variableChecks.push({css:m[1],fallback,snapshot:value,live:liveValue,ok});
}
check('token references resolve to verified live/source values',variableChecks.every(x=>x.ok),variableChecks);
const js=read(new URL('src/lib/date-picker/native/date-picker.js',w));check('native code no Figma ID display',!(/\b\d{3,}:\d+|VariableID:|StyleID:/.test(css+js)));
for(const ext of ['css','js'])check('native/build parity '+ext,read(new URL('src/lib/date-picker/native/date-picker.'+ext,w))===read(new URL('out/date-picker/date-picker.'+ext,w)));
const sourceMap=json(new URL('asset-map.json',s));
check('static source mixed heading preserved',js.includes("source ? '2024-11' : month"));
const result={at:new Date().toISOString(),checks,failed:checks.filter(c=>!c.ok).length,limits:['Names/gates are checked against cached token contract; source literal values remain observed, not newly approved bindings.','Opacity 0.02 is source decimal equivalent rounded in variable export to #00000005.']};
fs.writeFileSync(new URL('source-guard-result.json',q),JSON.stringify(result,null,2));console.log(JSON.stringify(result));
