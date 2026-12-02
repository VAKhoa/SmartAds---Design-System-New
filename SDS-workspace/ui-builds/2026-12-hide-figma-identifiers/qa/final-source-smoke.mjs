import {readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {aiSourceFiles} from '../../../../SDS-docs/website/src/data/ai-source-files.js';
const sha=value=>createHash('sha256').update(value).digest('hex'),inventory=JSON.parse(await readFile(new URL('./current-inventory.json',import.meta.url),'utf8')),checks=[];
for(const row of [...inventory.routes.filter(row=>row.populated).map(row=>({path:`SDS-docs/content/pages/${row.file}`,href:row.sourceHref})),...aiSourceFiles]){
 const canonical=await readFile(new URL(`../../../../${row.path}`,import.meta.url)),response=await fetch(`http://127.0.0.1:4321${row.href}`),served=Buffer.from(await response.arrayBuffer());checks.push({path:row.path,href:row.href,status:response.status,canonicalSha256:sha(canonical),servedSha256:sha(served),pass:response.status===200&&served.equals(canonical)});
}
const result={at:new Date().toISOString(),verdict:checks.every(row=>row.pass)?'PASS':'FAIL',checks,scope:'Final stable build57430; all19canonical raw Markdown sources plus3AI reference files exact bytes overHTTP'};await writeFile(new URL('./final-source-smoke.json',import.meta.url),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify({verdict:result.verdict,checks:checks.length,failures:checks.filter(row=>!row.pass)},null,2));
