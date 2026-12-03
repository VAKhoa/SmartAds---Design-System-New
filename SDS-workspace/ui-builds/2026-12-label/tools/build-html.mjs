// Sinh out/native/label.html (markup bàn giao), out/native/index.html (trang minh họa, đủ 72 variant)
// và source/verification-status.json từ source/inventory.json. Chỉ đọc/ghi file trong task.
// HTML/CSS bàn giao không chứa ID Figma; truy vết ID nằm ở source/.
// Badge: TẠM – thay bằng component Badge khi có (mọi badge đi qua hàm badge() bên dưới).
// Avatar: component Avatar có sẵn (out/native/avatar.css), mỗi avatar là MỘT phần tử .sa-avatar.
import fs from 'node:fs'; import path from 'node:path'; import {fileURLToPath} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url)); const task=path.resolve(here,'..');
const inv=JSON.parse(fs.readFileSync(path.join(task,'source/inventory.json'),'utf8'));
const A='../assets/';
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const BADGE_NOTE='<!-- TẠM – thay bằng component Badge khi có -->';

// ---------- Badge TẠM ----------
// kind: 'sm' | 'lg' | 'tag'; tone: 'success' (mặc định) | 'danger' | 'warning'
function badge(text,kind='sm',tone='success',{note=true}={}){
  const cls=['sa-label__badge','sa-label__badge--draft',`sa-label__badge--draft-${kind}`];
  if(tone!=='success')cls.push(`sa-label__badge--draft-${tone}`);
  return `${note?BADGE_NOTE:''}<span class="${cls.join(' ')}">${esc(text)}</span>`;
}

// ---------- primitive-label ----------
const WEIGH={'Bold 700':'bold','Semi 600':'semi','Medium 500':'medium','Regular 400':'regular'};
function primitive(p,{text='Label',required=true,sublabel=true,tag=true,info=true,tagText='Beta',note=true}={}){
  const size=p.Size; const w=WEIGH[p.Weigh];
  const cls=['sa-label',`sa-label--${size}`]; if(w!=='bold')cls.push(`sa-label--${w}`);
  const content=`<span class="sa-label__content"><span class="sa-label__text">${esc(text)}</span>${required?'<span class="sa-label__required" aria-hidden="true">*</span>':''}${sublabel?'<span class="sa-label__sublabel">(Option)</span>':''}</span>`;
  const b=tag?badge(tagText,['lg','xl'].includes(size)?'lg':'sm','success',{note}):'';
  const i=info?`<span class="sa-label__info"><img src="${A}info-16.svg" alt="" width="14" height="14"></span>`:'';
  return `<div class="${cls.join(' ')}"><span class="sa-label__main">${content}${b}</span>${i}</div>`;
}

// ---------- _content-label ----------
const DESC='Insert description right here.';
function dot(){return `<span class="sa-content-label__dot" aria-hidden="true"><img src="${A}dot-danger.svg" alt="" width="10" height="10"></span>`;}
function avatar(kind,size){
  // kind: 'default' (_generic-avatar Text Green) | 'image' (primitive-avatar Enable, Online=false)
  return kind==='default'
    ?`<span class="sa-avatar sa-avatar--${size} sa-avatar--green" aria-hidden="true"><span class="sa-avatar__initials">AJ</span></span>`
    :`<span class="sa-avatar sa-avatar--${size}" aria-hidden="true"><img class="sa-avatar__image" src="${A}avatar.png" alt=""></span>`;
}
function content(p,{note=true}={}){
  const lab=p.label, size=p.Size, dotOn=p.Dot==='true', sw=p['Switch Account']==='true';
  const title=primitive({Size:'md',Weigh:'Bold 700'},{text:'Title here',note});
  if(lab==='Avatar Default'||lab==='Avatar image'){
    const kind=lab==='Avatar Default'?'default':'image';
    const av=sw?`<span class="sa-content-label__switch">${avatar(kind,'xs')}<img class="sa-content-label__switch-ring" src="${A}switch-account-${kind}.svg" alt="" width="31" height="31"></span>`:avatar(kind,size==='lg'?'lg':'sm');
    const name=primitive({Size:size==='lg'?'md':'sm',Weigh:size==='lg'?'Medium 500':'Semi 600'},{text:'Alice Johnson',required:false,sublabel:false,info:false,note});
    return `<div class="sa-content-label sa-content-label--avatar sa-content-label--${size}">${av}<div class="sa-content-label__body">${name}<p class="sa-content-label__email">alice.johnson@example.com</p></div></div>`;
  }
  if(lab==='Title & Badge'){
    return `<div class="sa-content-label sa-content-label--title-badge sa-content-label--${size}"><div class="sa-content-label__title">${title}${badge('Campaign','tag','warning',{note})}</div><p class="sa-content-label__subtitle">${dotOn?dot():''}<span class="sa-content-label__subtitle-text">${DESC}</span></p></div>`;
  }
  if(lab==='Sub & Badge'){
    return `<div class="sa-content-label sa-content-label--sub-badge sa-content-label--${size}">${title}<div class="sa-content-label__subtitle">${dotOn?dot():''}<span class="sa-content-label__subtitle-text">${DESC}</span><span class="sa-content-label__badges">${badge('Transaction','tag','success',{note})}</span></div></div>`;
  }
  const sub=dotOn?`<p class="sa-content-label__subtitle">${dot()}<span class="sa-content-label__subtitle-text">${DESC}</span></p>`:`<p class="sa-content-label__description">${DESC}</p>`;
  return `<div class="sa-content-label sa-content-label--${size}">${title}${sub}</div>`;
}

// ---------- _count-character ----------
function count(p,{current='0',max='65',help=true,forId=''}={}){
  const cls=['sa-count-character',`sa-count-character--${p.Size}`,`sa-count-character--${p.Color.toLowerCase()}`];
  const attr=forId?` data-sa-count-for="${forId}" aria-live="polite"`:'';
  return `<p class="${cls.join(' ')}"${attr}><span class="sa-count-character__current">${esc(current)}</span><span class="sa-count-character__divider">/</span><span class="sa-count-character__max">${esc(max)}</span>${help?'<span class="sa-count-character__help">Characters</span>':''}</p>`;
}

// ---------- _hint-text ----------
const HINT_ALT={Default:'',Error:'Lỗi',Warning:'Cảnh báo',Brand:'',Sucess:'Thành công',Disable:''};
function hint(p,{text='This is a hint text to help user.',icon=true}={}){
  const st=p.State, s=p.Size, px=s==='lg'?16:14, sug=p.Suggest==='true';
  const cls=['sa-hint-text',`sa-hint-text--${s}`]; if(st!=='Default')cls.push(`sa-hint-text--${st.toLowerCase()}`); if(sug)cls.push('sa-hint-text--suggest');
  if(sug){
    const ic=icon?`<span class="sa-hint-text__icon"><img src="${A}hashtag-${st.toLowerCase()}-${px}.svg" alt="" width="${px}" height="${px}"></span>`:'';
    return `<p class="${cls.join(' ')}">${ic}<span class="sa-hint-text__prefix">Suggest:</span><span class="sa-hint-text__value">Native Ads, Display Ads, Brand Video</span></p>`;
  }
  let ic='';
  if(icon){
    ic=st==='Default'
      ?`<span class="sa-hint-text__icon"><span class="sa-hint-text__info"><img src="${A}info-${px}.svg" alt="" width="${px-2}" height="${px-2}"></span></span>`
      :`<span class="sa-hint-text__icon"><img src="${A}hint-${st.toLowerCase()}-${px}.svg" alt="${HINT_ALT[st]}" width="${px}" height="${px}"></span>`;
  }
  return `<p class="${cls.join(' ')}">${ic}<span class="sa-hint-text__text">${esc(text)}</span></p>`;
}

// ---------- _password-strength ----------
export const PW_ITEMS=["Password can't be blank",'Minimum 12 characters','At least one number & special character','At least one lowercase & uppercase letter','Password must match'];
const M={tone:'muted',icon:'check-gray'}, OK={tone:'met',icon:'check-green'}, NO={tone:'unmet',icon:'x-red'}, NOG={tone:'unmet',icon:'x-red-group'};
export const PW_STATES={
  'level=Weak, Error=0, Confirm=false':{bars:['off','off','off'],title:'Must contain at least',items:[M,M,M,M,M]},
  'level=Weak, Error=1, Confirm=false':{bars:['danger','off','off'],title:'Weak password. Must contain at least',items:[NO,M,M,M,M]},
  'level=Weak, Error=2, Confirm=false':{bars:['danger','off','off'],title:'Weak password. Must contain at least',items:[NO,NO,M,M,M]},
  'level=Weak, Error=3, Confirm=false':{bars:['danger','off','off'],title:'Weak password. Must contain at least',items:[NO,NO,NO,M,M]},
  'level=Weak, Error=5, Confirm=false':{bars:['danger','off','off'],title:'Weak password. Must contain at least',items:[NO,NO,NO,NOG,NOG]},
  // Figma: hai mục cuối chữ xám nhưng icon xanh (giữ đúng Figma, xem designer-feedback)
  'level=Moderate, Error=0, Confirm=false':{bars:['warning','warning','off'],title:'Moderate password. Must contain at least',items:[OK,OK,OK,{tone:'muted',icon:'check-green'},{tone:'muted',icon:'check-green'}]},
  'level=Strong, Error=0, Confirm=true':{bars:['success','success','success'],title:'Strong password. Your password is secure.',items:[OK,OK,OK,OK,OK]},
  // Figma: tiêu đề "Weak password…" dù level=Moderate; ba mục đầu chữ xanh nhưng icon xám (giữ đúng Figma)
  'level=Moderate, Error=2, Confirm=true':{bars:['warning','warning','off'],title:'Weak password. Must contain at least',items:[{tone:'met',icon:'check-gray'},{tone:'met',icon:'check-gray'},{tone:'met',icon:'check-gray'},NOG,NOG]},
};
const PW_ICON={'check-gray':['password-check-gray-20.svg','Chưa kiểm tra'],'check-green':['password-check-green-20.svg','Đạt'],'x-red':['password-x-red-20.svg','Chưa đạt'],'x-red-group':['password-x-red-group-20.svg','Chưa đạt']};
function password(name){
  const s=PW_STATES[name];
  const bars=s.bars.map(b=>`<span class="sa-password-strength__bar${b==='off'?'':` sa-password-strength__bar--${b}`}"></span>`).join('');
  const items=s.items.map((it,i)=>{const [f,alt]=PW_ICON[it.icon];return `<li class="sa-password-strength__item${it.tone==='muted'?'':` sa-password-strength__item--${it.tone}`}"><img class="sa-password-strength__icon" src="${A}${f}" alt="${alt}" width="20" height="20"><span class="sa-password-strength__text">${esc(PW_ITEMS[i])}</span></li>`;}).join('');
  return `<div class="sa-password-strength"><div class="sa-password-strength__level"><div class="sa-password-strength__bars" aria-hidden="true">${bars}</div><p class="sa-password-strength__title">${esc(s.title)}</p></div><ul class="sa-password-strength__list">${items}</ul></div>`;
}

function render(setName,v,opts){
  switch(setName){
    case 'primitive-label':return primitive(v.props,opts);
    case '_content-label':return content(v.props,opts);
    case '_count-character':return count(v.props);
    case '_hint-text':return hint(v.props);
    case '_password-strength':return password(v.name);
  }
}
// Bộ có chiều rộng cố định trong Figma (fluid trong code) → khung demo đặt đúng độ rộng metadata.
const FIXED=new Set(['_content-label','_hint-text','_password-strength']);

// ---------- verification-status.json ----------
const status={generated:'2026-12-03',figmaReadDate:'2026-12-03',
  legend:{read:'có get_design_context Figma (mã điều kiện cho từng variant của bộ, đọc 03/12/2026)',inferred:'Suy từ biến thể cùng bộ, chưa đối chiếu Figma',unverified:'[UNVERIFIED] chưa có nguồn style'},
  note:'Cả 5 bộ trả mã đầy đủ khi gọi get_design_context trên node bộ (giống alert-plain-inline của Alert), nên mọi variant tính là read. Chi tiết chưa xác minh trong từng variant (khoảng trắng trước "Characters", tên boolean gốc, hành vi) ghi ở spec §8, không làm đổi trạng thái variant.',
  counts:{read:0,inferred:0,unverified:0},bySet:{},variants:{}};
for(const s of inv.sets){status.bySet[s.setName]={read:0,inferred:0,unverified:0};for(const v of s.variants){status.variants[v.id]={set:s.setName,name:v.name,status:'read'};status.counts.read++;status.bySet[s.setName].read++;}}
fs.writeFileSync(path.join(task,'source/verification-status.json'),JSON.stringify(status,null,1)+'\n');

// ---------- index.html (minh họa + ma trận 72 variant) ----------
const SET_INFO={
  'primitive-label':'Nhãn chữ có dấu bắt buộc, chữ phụ “(Option)”, badge và icon thông tin.',
  '_content-label':'Bộ nội bộ. Tiêu đề + mô tả, chấm trạng thái, badge, hoặc avatar + tên + email.',
  '_count-character':'Bộ nội bộ. Số ký tự đã nhập / tối đa, đặt dưới ô nhập.',
  '_hint-text':'Bộ nội bộ. Văn bản hỗ trợ dưới ô nhập hoặc menu thả xuống; Suggest=true hiện gợi ý.',
  '_password-strength':'Bộ nội bộ. Thanh mức độ và danh sách yêu cầu, dưới ô nhập mật khẩu.'
};
let matrix='';
for(const s of inv.sets){
  const cards=s.variants.map(v=>{
    const fixed=FIXED.has(s.setName);
    const frame=fixed?` style="width:${v.w}px"`:'';
    return `<figure class="demo-card"><figcaption>${esc(v.name)}</figcaption><div class="demo-frame" data-demo-set="${esc(s.setName)}" data-demo-w="${v.w}" data-demo-h="${v.h}" data-demo-fixed="${fixed}"${frame}>${render(s.setName,v,{note:false})}</div></figure>`;
  }).join('\n');
  matrix+=`<section class="demo-section"><h2>${esc(s.setName)}${s.internal?' <small>(bộ nội bộ)</small>':''}</h2><p class="demo-note">${SET_INFO[s.setName]} ${s.count} variant.</p><div class="demo-grid">\n${cards}\n</div></section>\n`;
}
const pwOptions=Object.keys(PW_STATES).map(k=>`<option value="${esc(k)}">${esc(k)}</option>`).join('');
const index=`<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Label — trang minh họa native</title>
<link rel="stylesheet" href="demo.css">
<link rel="stylesheet" href="avatar.css">
<link rel="stylesheet" href="label.css">
</head>
<body>
<main class="demo">
<h1>Label</h1>
<p class="demo-note">Năm bộ Figma, chỉ Light (D9). Ma trận dưới đây là đủ 72 variant thực có; khung bộ có độ rộng cố định trong Figma được đặt đúng độ rộng metadata. ${BADGE_NOTE} Badge trong trang là Badge TẠM (<code>sa-label__badge--draft</code>), thay bằng component Badge khi có.</p>

<section class="demo-section">
<h2>Chạy thử</h2>
<div class="demo-live">
  <div class="demo-field">
    ${primitive({Size:'sm',Weigh:'Semi 600'},{text:'Tên chiến dịch',tag:false,info:false,note:false}).replace('<span class="sa-label__content">','<label class="sa-label__content" for="demo-name">').replace('</span></span></div>','</label></span></div>')}
    <input id="demo-name" class="demo-input" maxlength="65" required aria-describedby="demo-name-count demo-name-hint">
    <div class="demo-field-foot">${hint({State:'Default',Suggest:'false',Size:'md'},{text:'Tên hiển thị trong báo cáo.'}).replace('<p class="','<p id="demo-name-hint" class="')}${count({Color:'Green',Size:'sm'},{forId:'demo-name'}).replace('<p class="','<p id="demo-name-count" class="')}</div>
  </div>
  <div class="demo-field">
    <label class="demo-select-label" for="demo-pw-state">Trạng thái _password-strength (8 variant Figma)</label>
    <select id="demo-pw-state" class="demo-input">${pwOptions}</select>
    <div id="demo-pw">${password('level=Weak, Error=0, Confirm=false')}</div>
  </div>
</div>
</section>

${matrix}
</main>
<script type="module">
  import { initCountCharacter, setPasswordStrength } from './label.js';
  const PW_STATES = ${JSON.stringify(PW_STATES)};
  initCountCharacter(document);
  const sel = document.getElementById('demo-pw-state');
  const pw = document.querySelector('#demo-pw .sa-password-strength');
  sel.addEventListener('change', () => setPasswordStrength(pw, PW_STATES[sel.value]));
</script>
</body>
</html>
`;
fs.writeFileSync(path.join(task,'out/native/index.html'),index);

// ---------- label.html (markup bàn giao, mẫu đại diện) ----------
const P=(o)=>o;
const handoff=`<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Label — markup bàn giao</title>
<!-- Nạp font Public Sans 400/500/600/700 theo dự án. avatar.css chỉ cần khi dùng _content-label có avatar. -->
<link rel="stylesheet" href="avatar.css">
<link rel="stylesheet" href="label.css">
</head>
<body>

<!-- 1. primitive-label · Size xl | lg | md | sm | xs · Weigh: (Bold mặc định) | --semi | --medium | --regular
     Boolean Figma: required (dấu *), sublabel ("(Option)"), tag (badge), information (icon thông tin).
     Gắn với ô nhập: đổi .sa-label__content thành <label for="…">; ô nhập đặt required. -->
${primitive(P({Size:'lg',Weigh:'Bold 700'}))}
${primitive(P({Size:'md',Weigh:'Semi 600'}))}
${primitive(P({Size:'xs',Weigh:'Regular 400'}))}
<div class="sa-label sa-label--sm sa-label--semi"><span class="sa-label__main"><label class="sa-label__content" for="campaign-name"><span class="sa-label__text">Tên chiến dịch</span><span class="sa-label__required" aria-hidden="true">*</span></label></span></div>
<input id="campaign-name" required aria-describedby="campaign-name-hint campaign-name-count" maxlength="65">

<!-- 2. _content-label (bộ nội bộ) · Default | Dot | Title & Badge | Sub & Badge | Avatar Default | Avatar image | Switch Account
     Avatar là component Avatar có sẵn (avatar.css): MỘT phần tử .sa-avatar, trang trí (aria-hidden) vì tên đã hiển thị. -->
${content(P({Dot:'false',label:'Default',Size:'lg','Switch Account':'false'}))}
${content(P({Dot:'true',label:'Default',Size:'lg','Switch Account':'false'}))}
${content(P({Dot:'true',label:'Title & Badge',Size:'lg','Switch Account':'false'}))}
${content(P({Dot:'true',label:'Sub & Badge',Size:'lg','Switch Account':'false'}))}
${content(P({Dot:'false',label:'Avatar Default',Size:'lg','Switch Account':'false'}))}
${content(P({Dot:'false',label:'Avatar image',Size:'md','Switch Account':'false'}))}
${content(P({Dot:'false',label:'Avatar image',Size:'md','Switch Account':'true'}))}

<!-- 3. _count-character (bộ nội bộ) · --lg | --md | --sm · --green | --yellow | --red | --black
     data-sa-count-for="<id ô nhập>" + label.js initCountCharacter() cập nhật số; màu do sản phẩm đặt (ngưỡng: needs-value). -->
${count({Color:'Green',Size:'lg'},{forId:'campaign-name'}).replace('<p class="','<p id="campaign-name-count" class="')}

<!-- 4. _hint-text (bộ nội bộ) · --lg | --md · State: (Default) | --error | --warning | --brand | --sucess | --disable · --suggest -->
${hint({State:'Error',Suggest:'false',Size:'lg'}).replace('<p class="','<p id="campaign-name-hint" class="')}
${hint({State:'Default',Suggest:'false',Size:'md'})}
${hint({State:'Brand',Suggest:'true',Size:'lg'})}

<!-- 5. _password-strength (bộ nội bộ) · màu từng vạch, chữ và icon từng mục theo đúng variant Figma.
     label.js setPasswordStrength(el, state) vẽ lại theo trạng thái truyền vào; không tự chấm mật khẩu (needs-value). -->
${password('level=Weak, Error=1, Confirm=false')}

<script type="module">
  import { initCountCharacter } from './label.js';
  initCountCharacter(document);
</script>
</body>
</html>
`;
fs.writeFileSync(path.join(task,'out/native/label.html'),handoff);
console.log('variants',status.counts,'index bytes',index.length,'label.html bytes',handoff.length);
