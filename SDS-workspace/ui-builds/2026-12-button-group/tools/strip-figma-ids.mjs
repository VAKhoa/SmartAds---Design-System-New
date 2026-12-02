// Bỏ định danh Figma (node-id dạng 123:456, data-figma-node) khỏi out/native/*.html|css (quyết định người dùng 02/12/2026).
// Trước khi bỏ, ghi mọi dòng chứa ID vào source/native-id-trace.json để giữ truy vết. Chạy lại an toàn (không còn ID thì không ghi đè trace).
import fs from 'node:fs'; import path from 'node:path'; import {fileURLToPath} from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)); const task = path.resolve(here, '..');
const dir = path.join(task, 'out/native');
const ID = /I?\d+:\d+(?:\/\d+)?(?:;\d+:\d+)*/g;
const traceFile = path.join(task, 'source/native-id-trace.json');
const trace = fs.existsSync(traceFile) ? JSON.parse(fs.readFileSync(traceFile, 'utf8')) : {generated: '2026-12-02', note: 'Các dòng chứa ID Figma trong out/native trước khi bỏ ID (website-ui-rules: định danh chỉ giữ ở source).', files: {}};
for (const f of fs.readdirSync(dir).filter(f => /\.(html|css)$/.test(f))) {
  const p = path.join(dir, f); const src = fs.readFileSync(p, 'utf8');
  const lines = src.split('\n').map((l, i) => [i + 1, l]).filter(([, l]) => ID.test(l) && (ID.lastIndex = 0, true));
  ID.lastIndex = 0;
  if (!lines.length) continue;
  trace.files[f] = lines.map(([n, l]) => ({line: n, ids: l.match(ID), text: l.trim().slice(0, 300)}));
  let out = src.replace(/ data-figma-node="[^"]*"/g, '').replace(ID, '');
  out = out.replace(/\(\s*(?:[,/+·]|và|\s|lg|md|sm|xs|2xs|Hover|Press|Focus|Disable)*\)/g, '')
    .replace(/node\s*\+\s*,/g, ',')
    .replace(/\s+[—–]\s*(?=(?:-->|\*\/|:|\n|$))/g, '')
    .replace(/[—–]\s*:/g, ':')
    .replace(/,(\s*,)+/g, ',')
    .replace(/[ \t]{2,}(?=\S)/g, (m, o, s) => (s.slice(s.lastIndexOf('\n', o) + 1, o).trim() ? ' ' : m))
    .replace(/ +(\*\/|-->)/g, ' $1')
    .replace(/\/\*\s*\*\//g, '');
  fs.writeFileSync(p, out);
}
fs.writeFileSync(traceFile, JSON.stringify(trace, null, 1) + '\n');
console.log(Object.fromEntries(Object.entries(trace.files).map(([k, v]) => [k, v.length])));
