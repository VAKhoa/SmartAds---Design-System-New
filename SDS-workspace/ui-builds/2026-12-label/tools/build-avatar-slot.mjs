// Nhúng lại component Avatar CÓ SẴN (chỉ đọc khối ```css của SDS-docs/content/pages/components/avatar.md).
// Giữ nguyên từng quy tắc CSS của Avatar; chỉ thay comment đầu file (comment gốc có ID Figma) bằng comment không ID.
// Mỗi Avatar trong Label là MỘT phần tử `.sa-avatar` (trạng thái của Avatar viết bằng CSS trên chính phần tử,
// không có khung trạng thái chép song song). Ghi out/native/avatar.css + source/avatar-slot.json (truy vết).
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import {fileURLToPath} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url)); const task=path.resolve(here,'..');
const mdPath=path.resolve(task,'../../../SDS-docs/content/pages/components/avatar.md');
const md=fs.readFileSync(mdPath,'utf8');
const css=md.match(/^```css\r?\n([\s\S]*?)\r?\n```/m)[1];
const head=css.match(/^\/\*[\s\S]*?\*\/\n/)[0];
const body=css.slice(head.length);
const newHead=`/* avatar.css · component Avatar CÓ SẴN của SDS, nhúng lại cho Label (chỉ Light, D9).
   Nguồn: khối CSS của bài Avatar (SDS-docs/content/pages/components/avatar.md), chép nguyên các quy tắc,
   chỉ thay comment đầu này. Không sửa ở đây: sửa ở bài Avatar rồi chạy lại tools/build-avatar-slot.mjs.
   Tên token theo scripts/css-name.mjs; giá trị sau dấu phẩy là bản chụp Figma dùng khi chưa nạp token SDS. */
`;
const out=newHead+body+'\n';
fs.writeFileSync(path.join(task,'out/native/avatar.css'),out);
const sha=s=>crypto.createHash('sha256').update(s).digest('hex').slice(0,16);
fs.writeFileSync(path.join(task,'source/avatar-slot.json'),JSON.stringify({
  generated:'2026-12-03',
  from:'SDS-docs/content/pages/components/avatar.md (khối ```css, chỉ đọc; bài updated 01/12/2026)',
  avatarFigma:{fileKey:'cRZ5kIi4kD6j9lh1dbh5mh',frame:'11667:52598',image:{file:'SDS-docs/website/public/figma/avatar/avatar.png',imageHash:'85d4b947ec9772d4555bb13547f15687c74caa79',note:'Ảnh mẫu của chính file Figma, dùng chung cho mọi primitive-avatar (source.json của Avatar liệt kê ellipse xs 1044:446 cùng hash); _content-label dùng instance primitive-avatar lg 519:3247, sm 2634:3972, xs 1044:445 (Enable, Online=false).'}},
  rulesBodySha256_16:sha(body), outSha256_16:sha(out),
  headerReplaced:head.trim(),
  usage:{
    'Avatar Default lg':'_generic-avatar Style=Text Color=Green Size=lg Type=Default → <span class="sa-avatar sa-avatar--lg sa-avatar--green" aria-hidden="true"><span class="sa-avatar__initials">AJ</span></span>',
    'Avatar Default md':'_generic-avatar Text Green sm → sa-avatar--sm sa-avatar--green',
    'Avatar Default md Switch Account':'_generic-avatar Text Green xs → sa-avatar--xs sa-avatar--green, đặt giữa vòng Union 31px trong khung 32px của Label',
    'Avatar image lg / md / md Switch Account':'primitive-avatar lg / sm / xs, State=Enable, Online=false → <span class="sa-avatar sa-avatar--lg" aria-hidden="true"><img class="sa-avatar__image" src="../assets/avatar.png" alt=""></span>'
  },
  a11y:'Tên người dùng hiển thị ngay cạnh avatar nên avatar là trang trí: aria-hidden="true", alt="" (không lặp tên cho trình đọc màn hình).'
},null,2)+'\n');
console.log('avatar.css',out.length,'bytes; IDs in output:',(out.match(/\d+:\d+/g)||[]).length);
