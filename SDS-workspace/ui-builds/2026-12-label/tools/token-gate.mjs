// Tra gate + tên CSS + giá trị Light cho các variable Figma mà Label bind (đọc tokens.json, chỉ đọc).
import fs from 'node:fs'; import path from 'node:path'; import {fileURLToPath,pathToFileURL} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url));
const sds=path.resolve(here,'../../../../SDS-docs');
const {cssVarName}=await import(pathToFileURL(path.join(sds,'scripts/css-name.mjs')).href);
const t=JSON.parse(fs.readFileSync(path.join(sds,'tokens/generated/tokens.json'),'utf8'));
const names=JSON.parse(fs.readFileSync(path.join(here,'../source/bound-variables.json'),'utf8')).names;
const idx={};for(const [cn,c] of Object.entries(t.collections))for(const [n,v] of Object.entries(c.tokens))idx[n]={collection:cn,...v};
const lv=v=>{const x=Object.values(v.values)[0];return x&&typeof x==='object'?(x.resolved??JSON.stringify(x)):x;};
const out=names.map(n=>{const v=idx[n];return v?{figma:n,css:v.css,cssRule:cssVarName('sa',n),collection:v.collection,gate:v.gate,gateReasons:v.gateReasons||[],light:lv(v),inCode:(v.gate==='A'||v.gate==='B')?'var()':'literal + comment'}:{figma:n,css:cssVarName('sa',n),gate:'[NOT FOUND] in tokens.json',light:null,inCode:'literal + comment'};});
const count={};for(const o of out)count[o.gate]=(count[o.gate]||0)+1;
fs.writeFileSync(path.join(here,'../source/token-map.json'),JSON.stringify({generatedFrom:'SDS-docs/tokens/generated/tokens.json (meta.readDate '+t.meta.readDate+')',at:'2026-12-03',count,tokens:out},null,2)+'\n');
for(const o of out)console.log([o.gate,o.figma,o.css,o.light,(o.gateReasons||[]).join('+')].join(' | '));
console.log(count);
