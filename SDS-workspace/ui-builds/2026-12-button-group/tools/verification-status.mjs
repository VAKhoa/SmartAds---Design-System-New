// Sinh source/verification-status.json: mỗi variant ID → read | inferred | unverified | helper.
// read: có design context trong source/design-reads.json (hoặc đọc qua instance ghi rõ).
// unverified: model website (SDS-docs/website/src/lib/button-group/model.js, chỉ import để đọc) render [UNVERIFIED].
// helper: _Internal/Slot, _border-on-surface (không phải nút).
// inferred: suy từ biến thể cùng bộ, chưa đối chiếu Figma.
import fs from 'node:fs'; import path from 'node:path'; import {fileURLToPath,pathToFileURL} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url)); const task=path.resolve(here,'..');
const inv=JSON.parse(fs.readFileSync(path.join(task,'source/inventory.json'),'utf8'));
const reads=JSON.parse(fs.readFileSync(path.join(task,'source/design-reads.json'),'utf8')).reads;
const model=await import(pathToFileURL(path.resolve(task,'../../../SDS-docs/website/src/lib/button-group/model.js')).href);
const readIds=new Set(Object.keys(reads).map(k=>k.split(' ')[0]));
const viaInstance={'14200:294066':'Position=Right đọc qua instance I14204:414921 trong 14204:414919'};
// Đọc bởi ui-qa-auditor vòng 1 (qa/ui-qa-round1.md, 01/12/2026) và đã đưa vào CSS (C2, m3) hoặc xác nhận khớp.
for(const id of ['13707:212234','14926:567957','12959:237174','14926:567961','13707:215100','6538:37691'])viaInstance[id]='đọc bởi ui-qa-auditor vòng 1 (qa/ui-qa-round1.md)';
const out={generated:new Date().toISOString().slice(0,10),figmaReadDate:inv.readDate,legend:{read:'có design context Figma (đọc 01/12/2026)',inferred:'suy từ biến thể cùng bộ, chưa đối chiếu Figma',unverified:'[UNVERIFIED] chưa có nguồn style, website hiện ghi chú thay vì mẫu',helper:'helper thiết kế, không phải nút'},counts:{},bySet:{},variants:{}};
for(const s of inv.sets){const set=s.setName.trim();out.bySet[set]={read:0,inferred:0,unverified:0,helper:0};
 for(const v of s.variants){const r=model.renderVariant({set:s.setName,props:v.props});
  let status=r.helper?'helper':readIds.has(v.id)?'read':r.unverified?'unverified':'inferred';
  const designRead=readIds.has(v.id)||!!viaInstance[v.id];
  if(viaInstance[v.id]&&!r.helper)status='read';
  // ô đã đọc nhưng model vẫn render unverified: giữ unverified để đồng bộ hiển thị
  if(r.unverified&&status==='read')status='unverified';
  out.variants[v.id]={set,name:v.name,status,designRead,...(viaInstance[v.id]?{note:viaInstance[v.id]}:{})};
  out.bySet[set][status]++;out.counts[status]=(out.counts[status]||0)+1;}}
fs.writeFileSync(path.join(task,'source/verification-status.json'),JSON.stringify(out,null,1)+'\n');
console.log(JSON.stringify(out.counts));for(const [k,v] of Object.entries(out.bySet))console.log(k,JSON.stringify(v));
