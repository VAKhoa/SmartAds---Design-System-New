// Recipe 6 (split Type=Group): nút Button có sẵn (Ghost Border, xs, chỉ icon) dưới dạng MỘT <button> ngữ nghĩa
// (quyết định người dùng 02/12/2026: không còn 5 khung trạng thái song song, trạng thái viết bằng CSS trên chính nút).
// Dữ liệu: renderer canonical + button-source.json của task Button (CHỈ ĐỌC). tools/button-native.mjs giống hệt bản ở task Alert.
// Đầu ra: out/native/button-slot.css, out/native/button-slot.html, source/button-slot.json (truy vết ID Figma);
// thay khối nút cũ trong out/native/button-group.html và index.html. CSS Button Group không import file này.
import fs from 'node:fs'; import path from 'node:path'; import {fileURLToPath} from 'node:url';
import {createNativeButtons} from './button-native.mjs';
const here = path.dirname(fileURLToPath(import.meta.url)); const task = path.resolve(here, '..');
const nb = await createNativeButtons({buttonOut: path.resolve(task, '../2026-11-button-component/out'), sdsDocs: path.resolve(task, '../../../SDS-docs')});
const spec = {id: '5128:7887', type: 'ghost-border', size: 'xs', iconOnly: true, label: 'button-main-system · Ghost Border · xs · chỉ icon (split Type=Group)'};
const {css, trace} = nb.css(spec);
const button = nb.html(spec, '[Quay lại]');
fs.writeFileSync(path.join(task, 'out/native/button-slot.css'), nb.BASE + css + '\n');
fs.writeFileSync(path.join(task, 'out/native/button-slot.html'), `<!-- Nút Button có sẵn (Ghost Border, xs, chỉ icon) cho recipe 6: một <button>, trạng thái bằng CSS. Sinh bằng tools/build-button-slot.mjs; không sửa tay. -->\n${button}\n`);
fs.writeFileSync(path.join(task, 'source/button-slot.json'), JSON.stringify({generated: '2026-12-02', decision: 'Một <button> ngữ nghĩa mỗi nút, trạng thái bằng :hover/:focus-visible/:active/:disabled (người dùng 02/12/2026)', data: 'SDS-workspace/ui-builds/2026-11-button-component/out (renderer + button-source.json, chỉ đọc)', slots: [{key: 'split-group', usedIn: 'split Type=Group (recipe 6)', ...trace}], html: {'split-group': button}}, null, 1) + '\n');
// Thay khối nút cũ (5 khung trạng thái) trong markup bàn giao và trang minh họa
let replaced = 0;
for (const f of ['button-group.html', 'index.html']) {
  const p = path.join(task, 'out/native', f); let s = fs.readFileSync(p, 'utf8');
  // khối cũ (5 khung trạng thái, data-sa-variant) hoặc nút ngữ nghĩa đã sinh lần trước → chạy lại an toàn
  s = s.replace(/<button type="button" class="sa-button(?:"[^>]*data-sa-variant[\s\S]*?| sa-button--ghost-border[^"]*"[^>]*>[\s\S]*?)<\/button>/g, () => { replaced++; return button; });
  fs.writeFileSync(p, s);
}
// Asset icon (mask) dùng trong CSS phải có trong out/figma/button/
const urls = [...new Set([...css.matchAll(/url\("\.\.\/figma\/button\/([^"]+)"\)/g)].map(m => m[1]))];
for (const u of urls) if (!fs.existsSync(path.join(task, 'out/figma/button', u))) fs.copyFileSync(path.resolve(task, '../2026-11-button-component/out/figma/button', u), path.join(task, 'out/figma/button', u));
console.log(JSON.stringify({replaced, assets: urls, states: Object.keys(trace.figmaIds)}));
