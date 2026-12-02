import {readFile,readdir,writeFile,mkdir} from 'node:fs/promises';
import {resolve} from 'node:path';
import {createHash} from 'node:crypto';
const sha=value=>createHash('sha256').update(value).digest('hex'),roots=['SDS-docs/website/.next/dev','SDS-docs/website/.next/server'],files=[];
async function walk(path){for(const item of await readdir(path,{withFileTypes:true})){const next=resolve(path,item.name);if(item.isDirectory())await walk(next);else if(item.name.endsWith('.map'))files.push(next);}}
for(const root of roots)try{await walk(resolve(root));}catch(error){if(error.code!=='ENOENT')throw error;}
await mkdir(new URL('./recovery/',import.meta.url),{recursive:true});const rows=[];
for(const file of files){let map;try{const bytes=await readFile(file,'utf8');if(!bytes.includes('figma-presentation-labels'))continue;map=JSON.parse(bytes);}catch{continue;}
 for(let index=0;index<(map.sources||[]).length;index++){const source=map.sources[index];if(!source.includes('figma-presentation-labels'))continue;const text=map.sourcesContent?.[index];if(typeof text!=='string')continue;const row={file,source,bytes:Buffer.byteLength(text),sha256:sha(text)};let value;try{value=JSON.parse(text);row.keys=Object.keys(value).length;}catch{row.json=false;}if(value){const name=`candidate-${rows.length}-${row.sha256.slice(0,12)}.json`;await writeFile(new URL(`./recovery/${name}`,import.meta.url),text);row.saved=name;}rows.push(row);}
}
const cacheFile=resolve('SDS-docs/website/.next/dev/server/chunks/ssr/src_data_1r5e0ns0aiyx6._.js');
try{const script=await readFile(cacheFile,'utf8'),start=script.indexOf('[project]/src/data/figma-identifiers.generated.json'),section=script.slice(start,script.indexOf('\n}),',start));const match=section.match(/JSON\.parse\(("(?:\\.|[^"\\])*")\)/);if(match){const raw=JSON.parse(match[1]),value=JSON.parse(raw),name='recovered-cached-registry.json';await writeFile(new URL(`./recovery/${name}`,import.meta.url),raw+'\n');rows.push({file:cacheFile,source:'JSON.parse literal from cached dev registry',keys:Object.keys(value).length,sha256:sha(raw),saved:name});}}
catch(error){rows.push({file:cacheFile,error:error.message});}
const overlayBytes=await readFile(resolve('SDS-docs/website/src/data/figma-presentation-labels.json')),overlay=JSON.parse(overlayBytes);
await writeFile(new URL('./recovery/current-overlay-first-seen.json',import.meta.url),overlayBytes);rows.push({source:'Current permanent overlay read-only first seen; do not claim recovery of old byte formatting',bytes:overlayBytes.length,keys:Object.keys(overlay).length,sha256:sha(overlayBytes),saved:'current-overlay-first-seen.json'});
await writeFile(new URL('./recovery/report.json',import.meta.url),JSON.stringify({at:new Date().toISOString(),readOnlyRecovery:true,rows},null,2)+'\n');console.log(JSON.stringify(rows,null,2));
