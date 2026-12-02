const {spawn}=require('node:child_process');
const fs=require('node:fs');
const path=require('node:path');
const readline=require('node:readline');
const root=path.resolve(__dirname,'..');
const req=process.argv[2]?JSON.parse(fs.readFileSync(process.argv[2],'utf8')):null;
const queue=req?(Array.isArray(req)?req:(req.calls||[req])):[];
const reviewedBatch=process.argv.includes('--reviewed-batch');
const singleProbe=process.argv.includes('--single-probe');
if(queue.length>8)throw Error('Hard cap: at most 8 Figma reads per reviewed batch. Bulk per-variant queues are prohibited.');
if(singleProbe){
 if(queue.length!==1||queue[0].tool!=='get_design_context')throw Error('Core-authorized probe permits exactly one child design-context read.');
 const previousFile=path.join(root,'source','design',queue[0].arguments.nodeId.replace(':','-')+'.json');const old=JSON.parse(fs.readFileSync(previousFile));
 if(!old.isError||!/tool call limit|rate.limit/i.test(JSON.stringify(old)))throw Error('Probe must target a previously quota-blocked child ID.');
 const designDir=path.join(root,'source','design');const lastRead=Math.max(...fs.readdirSync(designDir).map(f=>fs.statSync(path.join(designDir,f)).mtimeMs));
 if(Date.now()-lastRead<60000)throw Error('Probe requires at least 60 seconds with no source read calls.');
 if(fs.existsSync(path.join(root,'source','single-probe-result.json')))throw Error('The one authorized probe has already completed; no automatic repeat.');
}else if(reviewedBatch){
 if(!req.batchId||!Array.isArray(req.calls)||req.calls.length>8)throw Error('A reviewed batch requires a named calls manifest of at most 8 calls.');
 if(req.calls.some(q=>!['whoami','use_figma','get_design_context','get_variable_defs','get_screenshot','download_assets'].includes(q.tool)))throw Error('Unsupported reviewed read tool.');
 const marker=path.join(root,'source',req.batchId+'-started.json');fs.writeFileSync(marker,JSON.stringify({at:new Date().toISOString(),calls:queue.length}),{flag:'wx'});
}else if(fs.existsSync(path.join(root,'source','READS-BLOCKED.json'))&&queue.some(q=>q.tool!=='whoami'))throw Error('Figma source reads are latched BLOCKED after quota. Do not retry until Core confirms read access is available.');
const cli='C:/Users/khoava3/AppData/Roaming/npm/node_modules/@openai/codex/bin/codex.js';
const lockPath=path.join(root,'source','figma-read.lock');
let ownsLock=false;
if(queue.length){const fd=fs.openSync(lockPath,'wx');fs.writeFileSync(fd,JSON.stringify({pid:process.pid,batchId:req.batchId||null,startedAt:new Date().toISOString(),requestPath:process.argv[2]}));fs.closeSync(fd);ownsLock=true;}
function releaseLock(){if(ownsLock){const held=JSON.parse(fs.readFileSync(lockPath,'utf8'));if(held.pid===process.pid)fs.unlinkSync(lockPath);ownsLock=false;}}
const child=spawn(process.execPath,[cli,'app-server','--stdio'],{cwd:path.resolve(root,'../../..'),windowsHide:true,stdio:['pipe','pipe','pipe']});
let seq=0; const pending=new Map();
readline.createInterface({input:child.stdout}).on('line',line=>{try{const m=JSON.parse(line); if(m.id&&pending.has(m.id)){const p=pending.get(m.id); pending.delete(m.id);m.error?p.reject(m.error):p.resolve(m.result);} else if(m.id){child.stdin.write(JSON.stringify({id:m.id,error:{code:-32601,message:'No interactive or mutation approval in read-only source task'}})+'\n');}}catch{}});
child.stderr.on('data',()=>{});
function rpc(method,params){return new Promise((resolve,reject)=>{const id=++seq;pending.set(id,{resolve,reject});child.stdin.write(JSON.stringify({id,method,params})+'\n');setTimeout(()=>{if(pending.has(id)){pending.delete(id);reject(new Error('Timeout '+method));}},90000).unref();});}
const save=(name,value)=>{fs.mkdirSync(path.dirname(path.join(root,'source',name)),{recursive:true});fs.writeFileSync(path.join(root,'source',name),JSON.stringify(value,null,2));};
(async()=>{
 await rpc('initialize',{clientInfo:{name:'sds-figma-source-read',version:'1.0'},capabilities:{experimentalApi:true}});child.stdin.write(JSON.stringify({method:'initialized'})+'\n');
 const t=await rpc('thread/start',{cwd:path.resolve(root,'../../..'),ephemeral:true,sandbox:'read-only',approvalPolicy:'on-request',baseInstructions:'Read-only Figma source inspection. No turn execution, no writes to Figma, no OAuth.'});
 const threadId=t.thread.id;
 const inventory=await rpc('mcpServerStatus/list',{threadId,detail:'toolsAndAuthOnly',limit:100});
 const servers=inventory.data||inventory.servers||[];
 const fig=servers.filter(s=>/figma/i.test(s.name));
 save('mcp-tools.json',fig);
 console.log(JSON.stringify({threadId,servers:fig.map(s=>({name:s.name,toolCount:Object.keys(s.tools||{}).length}))}));
 if(process.argv[2]){
  let next=0,halt=false,done=0,failed=0,lastStarted=0;
  async function worker(){while(!halt&&next<queue.length){const item=queue[next++];
   if(item.skipExisting&&fs.existsSync(path.join(root,'source',item.output))){const old=JSON.parse(fs.readFileSync(path.join(root,'source',item.output)));if(!old.isError)continue;}
   const stampPath=path.join(root,'source','last-read-dispatch.json');
   const persisted=fs.existsSync(stampPath)?JSON.parse(fs.readFileSync(stampPath,'utf8')).startedAtMs:0;
   const dispatchLogPath=path.join(root,'source','read-dispatch-log.jsonl');
   const logLines=fs.existsSync(dispatchLogPath)?fs.readFileSync(dispatchLogPath,'utf8').trim().split('\n'):[];
   const logged=logLines.length?Date.parse(JSON.parse(logLines[logLines.length-1]).at):0;
   const waitMs=Math.max(0,7500-(Date.now()-Math.max(lastStarted,persisted,logged)));if(waitMs)await new Promise(resolve=>setTimeout(resolve,waitMs));lastStarted=Date.now();
   fs.writeFileSync(stampPath,JSON.stringify({startedAtMs:lastStarted,at:new Date(lastStarted).toISOString(),pid:process.pid,threadId,tool:item.tool,output:item.output}));
   fs.appendFileSync(path.join(root,'source','read-dispatch-log.jsonl'),JSON.stringify({at:new Date().toISOString(),threadId,tool:item.tool,nodeId:item.arguments?.nodeId,output:item.output})+'\n');
   const res=await rpc('mcpServer/tool/call',{threadId,server:item.server||fig[0]?.name,tool:item.tool,arguments:item.arguments||{}});
   save(item.output||item.tool+'.json',res);done++;if(res.isError)failed++;
   if(item.tool==='whoami'&&!res.isError){const info=JSON.parse(res.content.find(c=>c.type==='text').text);if(info.whoami?.email!=='info@smartads.tech')throw Error('Identity gate failed: only info@smartads.tech is authorized. No subsequent reads dispatched.');}
   if(singleProbe)save('single-probe-result.json',{at:new Date().toISOString(),nodeId:item.arguments.nodeId,isError:res.isError||false,evidence:item.output,requiresCoreReviewBeforeAnyFurtherReads:true});
   if(res.isError){halt=true;if(/tool call limit|rate.limit/i.test(JSON.stringify(res)))save('READS-BLOCKED.json',{status:'blocked',at:new Date().toISOString(),errorEvidence:item.output,reason:'Figma quota/rate limit. No automatic retry or assumed reset time.'});console.log(JSON.stringify({halt:'Figma tool error; no automatic retry',output:item.output,result:res}));}
   else if(queue.length<=10||res.isError||done%50===0)console.log(JSON.stringify({tool:item.tool,output:item.output,done,failed}));
  }}await worker();console.log(JSON.stringify({completed:done,failed,halted:halt,queued:queue.length}));
 }
 child.kill();
})().catch(e=>{console.error(JSON.stringify({message:e.message||String(e),code:e.code}));child.kill();process.exitCode=1;}).finally(releaseLock);
