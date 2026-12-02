// Sinh nút Button có sẵn dùng trong Alert dưới dạng MỘT <button> ngữ nghĩa mỗi nút (quyết định người dùng 02/12/2026).
// Dữ liệu: renderer canonical + button-source.json của task Button (CHỈ ĐỌC, không sửa file Button).
// Đầu ra: out/native/button-slot.css (CSS component Button), out/native/button-slot.html (mẫu), source/button-slot.json (truy vết ID Figma).
// Instance (đọc get_design_context 02/12/2026): toast Interactive dùng nút xs không icon; inline-alert Button Action dùng Secondary Gray xs + Primary xs.
import fs from 'node:fs'; import path from 'node:path'; import {fileURLToPath} from 'node:url';
import {createNativeButtons} from './button-native.mjs';
const here = path.dirname(fileURLToPath(import.meta.url)); const task = path.resolve(here, '..');
const nb = await createNativeButtons({buttonOut: path.resolve(task, '../2026-11-button-component/out'), sdsDocs: path.resolve(task, '../../../SDS-docs')});
const slots = [
  {key: 'toast-sucess', id: '4957:12200', type: 'secondary-tinted', size: 'xs', label: 'button-main-system · Secondary Tinted · xs (toast Sucess)', labels: ['View status', 'Dismiss']},
  {key: 'toast-error', id: '12932:589262', type: 'error-tint', size: 'xs', label: 'button-state · Error Tint · xs (toast Error)', labels: ['View status', 'Dismiss']},
  {key: 'toast-warning', id: '12932:586253', type: 'warning-tint', size: 'xs', label: 'button-state · Warning Tint · xs (toast Warning)', labels: ['View status', 'Dismiss']},
  {key: 'toast-info', id: '12930:16822', type: 'info-tint', size: 'xs', label: 'button-state · Info Tint · xs (toast Info)', labels: ['View status', 'Dismiss']},
  {key: 'inline-secondary', id: '5475:79609', type: 'secondary-gray', size: 'xs', label: 'button-main-system · Secondary Gray · xs (inline-alert Button Action)', labels: ['Xem chi tiết']},
  {key: 'inline-primary', id: '4900:4660', type: 'primary', size: 'xs', label: 'button-main-system · Primary · xs (inline-alert Button Action)', labels: ['Chỉnh sửa']},
];
const cssParts = [nb.BASE]; const html = {}; const trace = [];
for (const s of slots) {
  const {css, trace: t} = nb.css(s);
  cssParts.push(css); trace.push({key: s.key, ...t});
  html[s.key] = s.labels.map(l => nb.html(s, l));
}
fs.writeFileSync(path.join(task, 'out/native/button-slot.css'), cssParts.join('\n') + '\n');
let doc = '<!-- Nút Button có sẵn dùng trong Alert: mỗi nút là một <button>, trạng thái bằng CSS. Sinh bằng tools/build-button-slot.mjs; không sửa tay. -->\n';
for (const s of slots) doc += `<!-- ${s.label} -->\n${html[s.key].join('\n')}\n`;
fs.writeFileSync(path.join(task, 'out/native/button-slot.html'), doc);
fs.writeFileSync(path.join(task, 'source/button-slot.json'), JSON.stringify({generated: '2026-12-02', decision: 'Một <button> ngữ nghĩa mỗi nút, trạng thái bằng :hover/:focus-visible/:active/:disabled (người dùng 02/12/2026)', data: 'SDS-workspace/ui-builds/2026-11-button-component/out (renderer + button-source.json, chỉ đọc)', slots: trace, html}, null, 1) + '\n');
console.log(JSON.stringify(trace.map(t => [t.key, Object.keys(t.figmaIds).join('/')])));
