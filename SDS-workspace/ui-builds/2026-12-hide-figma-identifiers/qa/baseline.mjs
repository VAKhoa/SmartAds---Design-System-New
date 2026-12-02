import {readFile,writeFile,readdir,mkdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {relative,resolve} from 'node:path';
import {createRequire} from 'node:module';
import {navigation,plannedNavigation} from '../../../../SDS-docs/website/src/lib/navigation.js';
import {figmaResourcePage} from '../../../../SDS-docs/website/src/lib/figma-resources.js';
const require=createRequire(new URL('../../../../SDS-docs/website/package.json',import.meta.url)),matter=require('gray-matter');
const root=resolve(process.cwd()),sha=bytes=>createHash('sha256').update(bytes).digest('hex'),output=new URL('./',import.meta.url),name=process.argv[2]||'baseline';
await mkdir(output,{recursive:true});
async function exists(path){try{await readFile(path);return true;}catch{return false;}}
const nav=[...navigation,...plannedNavigation.flatMap(group=>group.items),figmaResourcePage],routes=[];
for(const item of nav){const path=resolve(root,'SDS-docs/content/pages',item.file),populated=await exists(path),row={id:item.id,href:item.href,file:item.file,populated};if(populated){const bytes=await readFile(path),text=bytes.toString(),{data,content}=matter(text);Object.assign(row,{title:data.title,updated:data.updated,sha256:sha(bytes),sourceHref:`/source/docs/${item.file}`,figmaHrefs:[...text.matchAll(/https:\/\/(?:www\.)?figma\.com\/[^\s)>"`]+/g)].map(m=>m[0]),ids:[...new Set(text.match(/(?:VariableID:|StyleID:|S:)?(?:I?\d{1,8}:\d{1,12})(?:;\d+:\d+)*/g)||[])],fences:[...content.matchAll(/```([^\n]*)\n([\s\S]*?)```/g)].map(m=>({language:m[1],sha256:sha(m[2]),bytes:Buffer.byteLength(m[2])}))});}routes.push(row);}
const paths=[];async function walk(path){for(const item of await readdir(path,{withFileTypes:true})){const next=resolve(path,item.name);if(item.isDirectory())await walk(next);else paths.push(next);}}
for(const folder of ['SDS-docs/variable-figma-export','SDS-docs/tokens','SDS-docs/website/public/figma','SDS-docs/website/public/fonts','SDS-docs/website/public/brand','SDS-docs/website/public/mingcute'])await walk(resolve(root,folder));
if(name!=='baseline'){
 for(const folder of ['SDS-docs/website/src/lib/button-group/native','SDS-docs/website/public/button-group']){try{await walk(resolve(root,folder));}catch(error){if(error.code!=='ENOENT')throw error;}}
 for(const path of ['SDS-docs/website/src/lib/button-group/inventory.json','SDS-docs/website/src/lib/button-group/verification-status.json'])if(await exists(resolve(root,path)))paths.push(resolve(root,path));
}
for(const path of ['SDS-docs/website/src/data/button-source.json','SDS-docs/website/src/data/button-recipes.json','SDS-docs/website/src/data/radio-figma.json','SDS-docs/website/src/lib/button-component.js','SDS-docs/website/src/lib/radio-component.js','SDS-docs/website/src/lib/avatar-preview.js','SDS-docs/website/src/lib/checkbox-preview.js'])paths.push(resolve(root,path));
const protectedFiles=[];for(const path of paths){const bytes=await readFile(path);protectedFiles.push({path:relative(root,path).replaceAll('\\','/'),bytes:bytes.length,sha256:sha(bytes)});}
const result={at:new Date().toISOString(),counts:{navigation:routes.length,populated:routes.filter(r=>r.populated).length,empty:routes.filter(r=>!r.populated).length,protectedFiles:protectedFiles.length},routes,protectedFiles};
await writeFile(new URL(`./${name}.json`,import.meta.url),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify({counts:result.counts,routes:routes.map(({href,populated,ids})=>({href,populated,rawIDCount:ids?.length}))},null,2));
