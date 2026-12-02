// Sinh out/native/alert.html (markup bàn giao), out/native/index.html (trang minh họa) và
// source/verification-status.json từ source/inventory.json + source/button-slot.json. Chỉ đọc/ghi file trong task.
// Mỗi variant Figma → một mẫu HTML qua renderVariant(); trạng thái xác minh:
//   read       có get_design_context của chính variant (source/design-reads.json)
//   inferred   suy từ biến thể cùng bộ, chưa đối chiếu Figma
//   unverified [UNVERIFIED] chưa có nguồn cho một thuộc tính hiển thị; trang minh họa ghi chú thay vì mẫu
import fs from 'node:fs'; import path from 'node:path'; import {fileURLToPath} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url)); const task=path.resolve(here,'..');
const inv=JSON.parse(fs.readFileSync(path.join(task,'source/inventory.json'),'utf8'));
const reads=JSON.parse(fs.readFileSync(path.join(task,'source/design-reads.json'),'utf8')).reads;
const slot=JSON.parse(fs.readFileSync(path.join(task,'source/button-slot.json'),'utf8')).html;
const readIds=new Set(Object.keys(reads));
const A='../assets/';
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const img=(file,alt,w,h,cls='sa-alert__icon')=>`<img class="${cls}" src="${A}${file}" alt="${esc(alt)}" width="${w}" height="${h}">`;
const ALT={info:'Thông tin',success:'Thành công',error:'Lỗi',warning:'Cảnh báo'};
const close=(file,attr,ghost=false)=>`<button type="button" class="sa-alert-close${ghost?' sa-alert-close--ghost':''}" ${attr} aria-label="Đóng thông báo">${ghost?`<img src="${A}${file}" alt="" width="20" height="20">`:`<img src="${A}${file}" alt="" width="16" height="16">`}</button>`;

// ---------- alert-plain-inline ----------
const PLAIN_STATE={alt_info:'info',alt_sucess:'success',alt_error:'error',alt_waring:'warning',alt_info_gray:'info'};
function plain(p,text='{Alert Title}'){
  const st=PLAIN_STATE[p.State]; const cls=['sa-alert-plain',`sa-alert-plain--${st}`];
  if(p.Alignment==='Center')cls.push('sa-alert-plain--center'); if(p.Alignment==='Right')cls.push('sa-alert-plain--right');
  if(p.State==='alt_info_gray')cls.push('sa-alert-plain--info-gray'); else if(p['Text Color']==='Color Default')cls.push('sa-alert-plain--text-default');
  return `<div class="${cls.join(' ')}">${img(`alert-${st}-20.svg`,ALT[st],20,20)}<span class="sa-alert__title">${esc(text)}</span></div>`;
}

// ---------- toast-alert ----------
const TOAST_STATE={Sucess:'success',Warning:'warning',Error:'error',Info:'info'};
const TOAST_TEXT={
  'Single line':{Sucess:'Processing completed',Warning:'There were some minor errors',Error:'Process failed due to a critical error',Info:'For your information'},
  multi:{Sucess:'Newest alert',Error:'Second newest alert',Warning:'Oldest alert',Info:'For your information'},
};
const LOREM='Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid pariatur, ipsum similique veniam.';
function toastButtons(st){
  const key={success:'toast-sucess',error:'toast-error',warning:'toast-warning',info:'toast-info'}[st];
  const [view,dismiss]=slot[key];
  return view+'\n'+dismiss.replace('<button type="button" ','<button type="button" data-sa-toast-dismiss ');
}
function toast(p,{duration=null,extraAttr=''}={}){
  const st=TOAST_STATE[p.State]; const type=p.Type;
  const cls=['sa-toast',`sa-toast--${st}`]; if(type==='Multi line')cls.push('sa-toast--multi'); if(type==='Interactive')cls.push('sa-toast--interactive');
  const role=st==='error'?'alert':'status';
  const title=type==='Single line'?TOAST_TEXT['Single line'][p.State]:TOAST_TEXT.multi[p.State];
  const icon=st==='error'?'toast-error-20.svg':`alert-${st}-20.svg`;
  const content=`<div class="sa-toast__content"><p class="sa-alert__title">${esc(title)}</p>${type==='Single line'?'':`<p class="sa-alert__message">${LOREM}</p>`}</div>`;
  const actions=type==='Interactive'?`<div class="sa-toast__actions">${toastButtons(st)}</div>`:'';
  // Interactive không tự đóng (quyết định người dùng 02/12/2026) → ghi rõ duration 0 trong markup.
  const d=duration===null&&type==='Interactive'?0:duration;
  const dur=d===null?'':` data-sa-toast-duration="${d}"`;
  return `<div class="${cls.join(' ')}" role="${role}" data-sa-toast${dur}${extraAttr}><div class="sa-toast__main"><div class="sa-toast__alert">${img(icon,ALT[st],20,20)}${content}</div>${actions}</div>${close(`close-${st}-16.svg`,'data-sa-toast-close')}<span class="sa-toast__progress" aria-hidden="true"></span></div>`;
}

// ---------- inline-alert ----------
const IA_STATE={Info:'info',Success:'success',Error:'error',Waring:'warning'};
const IA_STYLE={'Border Outlined':'outlined','Border Left Outline':'left','Filled Tinted':'tinted','Filled Subtle (Main)':'subtle','Filled Neutral':'neutral','System Banner':'banner'};
const REQ_ITEMS=['Thông báo nhà ở đủ điều kiện bán/cho thuê mua','Giấy chứng nhận đăng ký đầu tư hoặc chấp thuận chủ trương','Thông báo đủ điều kiện huy động vốn',...Array(6).fill('Giấy chứng nhận đăng ký đầu tư hoặc chấp thuận chủ trương')];
function inline(p,{title='{Alert Title}',message='{Alert Mesage}',actionTitle='4/10 creative chưa đạt yêu cầu ảnh'}={}){
  const st=IA_STATE[p.State]; const sty=IA_STYLE[p.Style];
  const cls=['sa-inline-alert',`sa-inline-alert--${st}`,`sa-inline-alert--${sty}`];
  const icon=img(`alert-${st}-20.svg`,ALT[st],20,20);
  if(p['Requirement Info']==='true'){
    cls.push('sa-inline-alert--requirement');
    return `<div class="${cls.join(' ')}"><div class="sa-inline-alert__header">${icon}<p class="sa-alert__title">${esc(title)}</p><img class="sa-inline-alert__chevron" src="${A}chevron-down-24.svg" alt="" width="20" height="20"></div><div class="sa-inline-alert__panel" tabindex="0" role="region" aria-label="Danh sách giấy phép"><p class="sa-inline-alert__panel-title"><img src="${A}file-16.svg" alt="" width="16" height="16">Danh sách giấy phép cần thiết cho chiến dịch của bạn:</p><ul class="sa-inline-alert__list">${REQ_ITEMS.map(i=>`<li>${esc(i)}</li>`).join('')}</ul></div></div>`;
  }
  if(p['Button Action']==='true'){
    cls.push('sa-inline-alert--actions');
    const [sec]=slot['inline-secondary']; const [pri]=slot['inline-primary'];
    return `<div class="${cls.join(' ')}"><div class="sa-inline-alert__body">${icon}<div class="sa-inline-alert__content"><p class="sa-alert__title">${esc(actionTitle)}</p></div></div><div class="sa-inline-alert__actions">${sec}\n${pri}\n${close('close-gray-16.svg','data-sa-alert-close')}</div></div>`;
  }
  const hasDesc=p['Has Description']==='true';
  // Has Description=false: Info Subtle dùng Button Close Filled 24px (khung 48); bản còn lại cao 44 → Ghost 20px (đọc ở Success Subtle).
  const ghost=!hasDesc && !(p.State==='Info'&&sty==='subtle');
  const closeBtn=ghost?close('close-ghost-20.svg','data-sa-alert-close',true):close('close-gray-16.svg','data-sa-alert-close');
  return `<div class="${cls.join(' ')}"><div class="sa-inline-alert__body">${icon}<div class="sa-inline-alert__content"><p class="sa-alert__title">${esc(title)}</p>${hasDesc?`<p class="sa-alert__message">${esc(message)}</p>`:''}</div></div>${closeBtn}</div>`;
}

// ---------- _notification-alert ----------
const NOTE1='SmartAds Announcement: From June 3, 2025, to July 3, 2025, the cost per click on VnExpress sites will be adjusted from ';
const NOTE_TAIL='. For more information, please contact: support@smartads.tech or Hotline: 0932422789.';
function notification(p){
  const hl='<strong class="sa-notification-alert__highlight">5,500 VND to 6,600 VND</strong>';
  const text=p.Line==='1'?`${NOTE1}${hl}.`:`${NOTE1}${hl}${NOTE_TAIL} ${NOTE1}${hl}${NOTE_TAIL}${NOTE1}5,500 VND to 6,600 VND${NOTE_TAIL}`;
  return `<div class="sa-notification-alert sa-notification-alert--line-${p.Line}" role="status"><div class="sa-notification-alert__body">${img('notification-20.svg','Thông báo',20,20)}<p class="sa-alert__title">${text}</p></div>${close('close-gray-16.svg','data-sa-alert-close')}</div>`;
}

// ---------- trạng thái xác minh ----------
function statusOf(setName,v){
  if(readIds.has(v.id))return 'read';
  if(setName==='alert-plain-inline')return 'read';   // get_design_context trên cả set trả code cho đủ 27 variant (design-reads.setLevel)
  if(setName==='inline-alert'&&v.props['Requirement Info']==='true'&&v.props.Style==='Filled Neutral')return 'unverified';
  return 'inferred';
}
const NOTE_UNVERIFIED={'inline-alert':'Màu tiêu đề của Requirement Info ở Filled Neutral chưa có nguồn (Subtle dùng màu state, Neutral không yêu cầu dùng đen).'};
const status={generated:'2026-12-02',figmaReadDate:inv.readDate,legend:{read:'có design context Figma của chính variant (đọc 02/12/2026)',inferred:'Suy từ biến thể cùng bộ, chưa đối chiếu Figma',unverified:'[UNVERIFIED] chưa có nguồn style, trang minh họa ghi chú thay vì mẫu'},counts:{read:0,inferred:0,unverified:0},bySet:{},variants:{}};
const render={'alert-plain-inline':plain,'toast-alert':(p)=>toast(p,{duration:0}),'inline-alert':inline,'_notification-alert':notification};
const cells={};
for(const s of inv.sets){
  status.bySet[s.setName]={read:0,inferred:0,unverified:0};
  cells[s.setName]=s.variants.map(v=>{const st=statusOf(s.setName,v);status.counts[st]++;status.bySet[s.setName][st]++;
    status.variants[v.id]={set:s.setName,name:v.name,status:st,...(st==='unverified'?{note:NOTE_UNVERIFIED[s.setName]}:{})};
    return {v,st};});
}
fs.writeFileSync(path.join(task,'source/verification-status.json'),JSON.stringify(status,null,1)+'\n');

// Không để ID Figma trong HTML bàn giao/minh họa (quyết định 02/12/2026); truy vết ở source/verification-status.json.
const stripIds=s=>s.replace(/ data-figma-node="[^"]*"/g,'');
// ---------- alert.html (markup bàn giao) ----------
const H=[];
H.push('<!-- SmartAds Alert — markup bàn giao (Light, D9). CSS: alert.css · JS: alert.js (toast, nút đóng) · Nút hành động: button-slot.css (CSS component Button, sinh từ renderer Button).');
H.push('     Nhãn trong {ngoặc nhọn} và văn bản mẫu là text slot, thay bằng nội dung thật. Truy vết Figma: ../../source/. -->');
H.push('\n<!-- 1. alert-plain-inline · Alignment=Left · State=alt_info · Text Color=Color State -->');
H.push(plain({Alignment:'Left',State:'alt_info','Text Color':'Color State'}).replace('<div ','<div data-figma-node="5747:108767" '));
H.push('<!-- 1b. Alignment=Center · State=alt_sucess · Color State -->');
H.push(plain({Alignment:'Center',State:'alt_sucess','Text Color':'Color State'}).replace('<div ','<div data-figma-node="5747:108799" '));
H.push('<!-- 1c. Alignment=Right · State=alt_error · Color Default -->');
H.push(plain({Alignment:'Right',State:'alt_error','Text Color':'Color Default'}).replace('<div ','<div data-figma-node="7646:151842" '));
H.push('<!-- 1d. Alignment=Left · State=alt_info_gray · Color Default -->');
H.push(plain({Alignment:'Left',State:'alt_info_gray','Text Color':'Color Default'}).replace('<div ','<div data-figma-node="7646:152793" '));
H.push('\n<!-- 2. toast-alert — vùng thông báo đặt một lần trong trang (góc trên phải). Toast mới chèn bằng showToast(region, el). -->');
H.push('<div class="sa-toast-region" aria-label="Thông báo"></div>');
H.push('<!-- 2a. Type=Single line · State=Sucess (dùng làm <template>) -->');
H.push(`<template id="sa-toast-single-success">${toast({Type:'Single line',State:'Sucess'})}</template>`);
H.push('<!-- 2b. Type=Multi line · State=Info -->');
H.push(`<template id="sa-toast-multi-info">${toast({Type:'Multi line',State:'Info'})}</template>`);
H.push('<!-- 2c. Type=Interactive · State=Error — nút "View status" / "Dismiss" là component Button (Error Tint, xs). KHÔNG tự đóng (data-sa-toast-duration="0", quyết định 02/12/2026) -->');
H.push(`<template id="sa-toast-interactive-error">${toast({Type:'Interactive',State:'Error'})}</template>`);
H.push('\n<!-- 3. inline-alert · State=Info · Style=Border Outlined · Has Description=true -->');
H.push(inline({State:'Info',Style:'Border Outlined','Requirement Info':'false','Has Description':'true','Button Action':'false'}).replace('<div ','<div data-figma-node="2219:6599" '));
H.push('<!-- 3b. State=Error · Style=Filled Neutral -->');
H.push(inline({State:'Error',Style:'Filled Neutral','Requirement Info':'false','Has Description':'true','Button Action':'false'}).replace('<div ','<div data-figma-node="5731:84312" '));
H.push('<!-- 3c. State=Waring · Style=Filled Subtle (Main) · Button Action=true — nút là component Button (Secondary Gray xs, Primary xs) -->');
H.push(inline({State:'Waring',Style:'Filled Subtle (Main)','Requirement Info':'false','Has Description':'true','Button Action':'true'}).replace('<div ','<div data-figma-node="14470:207736" '));
H.push('<!-- 3d. State=Info · Style=System Banner · Button Action=true -->');
H.push(inline({State:'Info',Style:'System Banner','Requirement Info':'false','Has Description':'false','Button Action':'true'}).replace('<div ','<div data-figma-node="14470:286242" '));
H.push('<!-- 3e. State=Info · Style=Border Outlined · Requirement Info=true -->');
H.push(inline({State:'Info',Style:'Border Outlined','Requirement Info':'true','Has Description':'true','Button Action':'false'}).replace('<div ','<div data-figma-node="3532:90" '));
H.push('\n<!-- 4. _notification-alert (BỘ NỘI BỘ) · Line=1 -->');
H.push(notification({Line:'1'}).replace('<div ','<div data-figma-node="14478:315229" '));
fs.writeFileSync(path.join(task,'out/native/alert.html'),stripIds(H.join('\n'))+'\n');

// ---------- index.html (trang minh họa) ----------
const badge=st=>st==='read'?'':`<span class="demo-badge demo-badge--${st}">${st==='inferred'?'Suy từ biến thể cùng bộ':'[UNVERIFIED]'}</span>`;
function grid(setName,{label,cell}){
  return cells[setName].map(({v,st})=>{
    const body=st==='unverified'?`<div class="demo-unverified">${esc(NOTE_UNVERIFIED[setName])}</div>`:cell(v);
    return `<figure class="demo-cell" data-figma-node="${v.id}" data-figma-w="${v.w}" data-figma-h="${v.h}"><figcaption>${esc(label(v))} ${badge(st)}</figcaption><div class="demo-frame" style="width:${v.w}px">${body}</div></figure>`;
  }).join('\n');
}
const I=[];
I.push(`<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>SmartAds Alert — native handoff</title>
<link rel="stylesheet" href="alert.css">
<link rel="stylesheet" href="button-slot.css"><!-- CSS component Button cho nút hành động -->
<link rel="stylesheet" href="demo.css">
</head>
<body>
<h1>Alert — bản bàn giao HTML/CSS/JS (Light)</h1>
<p class="demo-note">Nguồn Figma đọc 02/12/2026. Mỗi ô có khung rộng đúng metadata Figma để so kích thước. Nhãn “Suy từ biến thể cùng bộ” = chưa đối chiếu Figma; “[UNVERIFIED]” = chưa có nguồn, không vẽ mẫu.</p>
<div class="sa-toast-region" id="toast-region" aria-label="Thông báo"></div>

<h2>toast-alert — chạy thật</h2>
<p class="demo-note">Single line, Multi line tự đóng sau 5 giây (mô tả component trong Figma); rê chuột hoặc Tab vào toast để tạm dừng. Interactive không tự đóng (quyết định 02/12/2026). Esc hoặc nút X / Dismiss đóng ngay.</p>
<div class="demo-row" id="toast-launchers">
${['Single line','Multi line','Interactive'].flatMap(t=>['Sucess','Warning','Error','Info'].map(s=>`<button type="button" class="demo-launch" data-type="${t}" data-state="${s}">${t} · ${s}</button>`)).join('\n')}
</div>
${['Single line','Multi line','Interactive'].flatMap(t=>['Sucess','Warning','Error','Info'].map(s=>`<template data-toast-template="${t}|${s}">${toast({Type:t,State:s})}</template>`)).join('\n')}

<h2>alert-plain-inline · 27 variant</h2>
<div class="demo-grid">${grid('alert-plain-inline',{label:v=>`${v.props.Alignment} · ${v.props.State} · ${v.props['Text Color']}`,cell:v=>plain(v.props)})}</div>

<h2>toast-alert · 36 variant (tĩnh)</h2>
<p class="demo-note">Active run = thanh tiến trình đủ; Active overtime = thanh đã chạy hết; Hidden = opacity 0 (khung chấm là vị trí). Mẫu tĩnh không tự đóng.</p>
<div class="demo-grid">${grid('toast-alert',{label:v=>`${v.props.Type} · ${v.props.State} · ${v.props.Animation}`,cell:v=>toast(v.props,{duration:0,extraAttr:` data-demo-anim="${v.props.Animation}"`})})}</div>

<h2>inline-alert · 52 variant</h2>
<div class="demo-grid">${grid('inline-alert',{label:v=>`${v.props.State} · ${v.props.Style} · Req ${v.props['Requirement Info']} · Desc ${v.props['Has Description']} · Action ${v.props['Button Action']}`,cell:v=>inline(v.props)})}</div>

<h2>_notification-alert · 2 variant (bộ nội bộ)</h2>
<div class="demo-grid demo-grid--wide">${grid('_notification-alert',{label:v=>`Line=${v.props.Line}`,cell:v=>notification(v.props)})}</div>

<script type="module">
import { initAlerts, showToast } from './alert.js';
initAlerts(document);
const region = document.getElementById('toast-region');
document.getElementById('toast-launchers').addEventListener('click', (e) => {
  const b = e.target.closest('.demo-launch'); if (!b) return;
  const tpl = document.querySelector(\`template[data-toast-template="\${b.dataset.type}|\${b.dataset.state}"]\`);
  showToast(region, tpl.content.firstElementChild.cloneNode(true), { returnFocus: b });
});
</script>
</body>
</html>`);
fs.writeFileSync(path.join(task,'out/native/index.html'),stripIds(I.join('\n'))+'\n');
console.log(JSON.stringify(status.counts),JSON.stringify(status.bySet));
