import {readFile,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const json=async path=>JSON.parse((await readFile(new URL(path,import.meta.url),'utf8')).replace(/^\uFEFF/,''));
const source=await json('../../../../SDS-docs/website/src/data/button-source.json'),scan=await json('../source/token-scan.json'),html=await readFile(new URL('../out/native/button.html',import.meta.url),'utf8'),css=(await readFile(new URL('../out/native/button.css',import.meta.url),'utf8')).split(/\r?\n/);
const variables=new Map(source.variables.map(v=>[v.id,v])),variants=new Map(source.variants.map(v=>[v.id,v])),nodes=new Map(),slots=new Map(source.assetSlots.map(s=>[s.renderTargetNodeId||s.nodeId,s])),classNodes=new Map([...html.matchAll(/class="sa-button-node ([^"]+)" data-sa-node="([^"]+)"/g)].map(m=>[m[1],m[2]]));
for(const family of source.families){const data=family.data||family,styles=data.styles.map(row=>Object.fromEntries(Array.from({length:row.length/2},(_,i)=>[data.fields[row[i*2]],data.values[row[i*2+1]]]))),list=data.nodes.map(row=>({id:row[0],parentIndex:row[1],type:data.values[row[2]],name:data.values[row[3]],style:styles[row[4]],children:[]}));for(const node of list){nodes.set(node.id,node);if(node.parentIndex>=0){node.parent=list[node.parentIndex];node.parent.children.push(node);}}}
const tuple=v=>JSON.stringify([v.setId,...Object.entries(v.props).filter(([k])=>k!=='State').sort(([a],[b])=>a.localeCompare(b))]);
function logicalPath(node){const path=[];for(let n=node;n.parent;n=n.parent){const siblings=n.parent.children.filter(v=>v.type===n.type&&v.name===n.name);path.unshift({type:n.type,name:n.name,index:siblings.indexOf(n)});}return path;}
function atPath(root,path){let node=root;for(const part of path)node=node?.children.filter(v=>v.type===part.type&&v.name===part.name)[part.index];return node;}
const alias=value=>(Array.isArray(value)?value.flat(Infinity):[value]).filter(Boolean)[0],rgba=(color,alpha=1)=>`rgba(${color.r*255},${color.g*255},${color.b*255},${alpha})`;
const decisions=[];
for(const finding of scan.findings){const result={...finding,accepted:false};try{
 if(finding.file.endsWith('button.css')){
  const line=css[finding.line-1],definition=finding.detail.match(/^(--sa-[\w-]+):/);
  if(definition){const variable=source.variables.find(v=>v.cssName===definition[1]);assert(variable&&['A','B'].includes(variable.gate));result.category='Định nghĩa A/B';result.binding={id:variable.id,name:variable.name,gate:variable.gate};result.accepted=true;}
  else{
   const classMatch=line.match(/\.(sa-button-g-(\d+)-(\d+)-[a-z0-9]+)-n(\d+)(?=[:{])/);assert(classMatch,`no logical node class at line${finding.line}`);
   const group=classMatch[1],className=`${group}-n${classMatch[4]}`,canonical=nodes.get(classNodes.get(className));assert(canonical,`no canonical node${className}`);
   const base=variants.get(`${classMatch[2]}:${classMatch[3]}`),condition=line.slice(line.indexOf(group)+group.length),state=condition.startsWith(':hover')?'Hover':condition.startsWith(':focus-visible')?'Focus':condition.startsWith(':active')?'Press':condition.startsWith(':disabled')?'Disable':'Default';
   const peer=source.variants.find(v=>tuple(v)===tuple(base)&&v.props.State===state);assert(peer);const node=atPath(nodes.get(peer.id),logicalPath(canonical));assert(node,`no source logical node at${state}`);
   const property=finding.detail.split(':')[0],style=node.style,paint=(property==='box-shadow'?style.strokes:style.fills)?.find(v=>v.visible!==false),slot=slots.get(node.id);let binding,observed;
   if(property==='font-size'){binding=alias(style.boundVariables?.fontSize);observed=`${style.fontSize}px`;}
   else if(line.includes('::before')&&property==='background-color'){assert(slot);binding=alias(slot.binding);observed=rgba(slot.color,slot.color.a??1);}
   else{assert(paint?.type==='SOLID',`missing actual paint ${node.id}/${property}`);binding=alias(paint.boundVariables?.color||style.boundVariables?.[property==='box-shadow'?'strokes':'fills']?.[0]);observed=rgba(paint.color,paint.opacity??1);if(property==='box-shadow')observed=`0 0 0 ${style.strokeWeight}px ${observed}`;}
   const value=line.split('{').slice(1).join('{').match(new RegExp(`(?:^|;)${property}:([^;}]+)`))?.[1];assert.equal(value,observed,`${node.id}/${property} literal does not match source`);
   const variable=variables.get(binding?.id);assert(!variable||['E','NOT_FOUND'].includes(variable.gate),`unexpected literal of consumed token${variable?.name}`);result.category='Observed fallback';result.nodeId=node.id;result.variantId=peer.id;result.state=state;result.property=property;result.observed=observed;result.binding=variable?{id:variable.id,name:variable.name,gate:variable.gate}:{id:binding?.id,gate:binding?'NOT_FOUND':'UNBOUND'};result.accepted=true;
  }
 }else if(finding.file.endsWith('demo.css')){result.category='Demo host';result.accepted=true;result.reason='Wrapper only, separate from native button.css; existing neutral border and host typography.';}
 else if(finding.file.endsWith('button-component.js')&&finding.value==='#NaNNaNff'){result.category='Parser false positive';result.accepted=true;result.reason='Regex reads rgba JS template as a literal; finite native rendered CSS independently verified.';}
 }catch(error){result.error=error.message;}decisions.push(result);}
const counts=decisions.reduce((out,row)=>(out[row.category||'UNCLASSIFIED']=(out[row.category||'UNCLASSIFIED']||0)+1,out),{}),gates=decisions.filter(row=>row.category==='Observed fallback').reduce((out,row)=>(out[row.binding?.gate||'UNCLASSIFIED']=(out[row.binding?.gate||'UNCLASSIFIED']||0)+1,out),{});
const result={at:new Date().toISOString(),verdict:decisions.every(row=>row.accepted)?'ACCEPTED_WITH_DISCLOSED_FINDINGS':'FAIL',summary:scan.summary,counts,gates,decisions,limitations:['68 scanner warnings remain; exit1 and zero allowlist retained.','E/remote/unbound observed values are source debt, not newly approved standard tokens.','Old50-findings bundle is historical; current61product+6host+1parser reviewed.']};
await writeFile(new URL('./token-review.json',import.meta.url),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify({verdict:result.verdict,counts,gates,rejected:decisions.filter(row=>!row.accepted)},null,2));
