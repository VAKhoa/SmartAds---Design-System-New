import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { renderDatePicker } from '../src/lib/date-picker/native/date-picker.js';

const target = new URL('../public/date-picker/', import.meta.url);
mkdirSync(target, { recursive: true });
for (const extension of ['css', 'js']) writeFileSync(new URL(`date-picker.${extension}`, target), readFileSync(new URL(`../src/lib/date-picker/native/date-picker.${extension}`, import.meta.url)));
const sample = renderDatePicker({ state: 'Placeholder', devices: 'Mobile' });
writeFileSync(new URL('index.html', target), `<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Date Picker · HTML/CSS/JavaScript</title><link rel="stylesheet" href="./date-picker.css"><style>body{margin:0;padding:32px;font-family:"Public Sans",sans-serif;background:#fff;color:#1f1f1f}main{display:flex;gap:48px;flex-wrap:wrap}main>section{display:grid;gap:12px;align-content:start}</style></head>
<body><h1>Chọn khoảng ngày</h1><p>Ví dụ triển khai độc lập · hai instance cùng source native.</p><main><section aria-label="Báo cáo thứ nhất">Báo cáo thứ nhất${sample}</section><section aria-label="Báo cáo thứ hai">Báo cáo thứ hai${sample}</section></main><script type="module">import {initDatePickers} from './date-picker.js';const destroy=initDatePickers(document);window.addEventListener('pagehide',destroy,{once:true});</script></body></html>\n`);
