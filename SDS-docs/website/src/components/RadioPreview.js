'use client';

import { useMemo, useState } from 'react';
import CodeSnippetTabs from './CodeSnippetTabs';
import { SourceDetails } from './DocsPrimitives';
import { RADIO_CSS, RADIO_JS, RADIO_VARIANTS, radioPreviewDoc } from '../lib/radio-component';

const fields = [
  ['set', 'Component set', [['primitive', 'primitive-radio-button'], ['input', '_input-radio-button']]],
  ['size', 'Size Figma', ['sm', 'md', 'lg', 'xl'].map(value => [value, value])],
  ['state', 'State', ['Default', 'Hover', 'Focus', 'Disable'].map(value => [value, value])],
  ['checked', 'Checked', [['false', 'false'], ['true', 'true']]],
  ['flip', 'Flip Radio', ['Left', 'Right', 'Null'].map(value => [value, value])],
  ['radioOnly', 'Radio Only', [['false', 'false'], ['true', 'true']]],
];
const empty = { set: 'all', size: 'all', state: 'all', checked: 'all', flip: 'all', radioOnly: 'all' };

export default function RadioPreview() {
  const [mode, setMode] = useState('catalog');
  const [filter, setFilter] = useState(empty);
  const [query, setQuery] = useState('');
  const variants = useMemo(() => RADIO_VARIANTS.filter(variant => fields.every(([key]) => filter[key] === 'all' || (key !== 'radioOnly' || variant.set === 'input') && String(variant[key]) === filter[key]) && `${variant.name} ${variant.id} ${variant.set === 'primitive' ? 'primitive-radio-button' : '_input-radio-button'}`.toLowerCase().includes(query.toLowerCase().trim())), [filter, query]);
  const interactive = mode === 'interactive';
  const examples = useMemo(() => [false, true].map(checked => RADIO_VARIANTS.find(variant => variant.set === 'input' && variant.size === 'md' && variant.flip === 'Left' && variant.state === 'Default' && variant.checked === checked)).concat(RADIO_VARIANTS.find(variant => variant.set === 'input' && variant.size === 'md' && variant.flip === 'Left' && variant.state === 'Disable' && !variant.checked)), []);
  const model = useMemo(() => radioPreviewDoc(interactive ? examples : variants, interactive), [interactive, variants, examples]);
  return <section id="radio-preview" className="sa-radio-viewer" aria-labelledby="radio-preview-heading">
    <div className="sa-docs-section-head"><h2 id="radio-preview-heading">Radio Button · Preview / Code</h2><p>Đủ 80 variant từ node Figma: 32 primitive và 48 input. Preview giữ nguyên SVG, nội dung, kích thước và các khác biệt của nguồn; mẫu sản phẩm chỉ Light mode.</p></div>
    <div className="sa-radio-mode" role="group" aria-label="Chế độ preview"><button type="button" aria-pressed={!interactive} onClick={() => setMode('catalog')}>Catalog · 80 variant</button><button type="button" aria-pressed={interactive} onClick={() => setMode('interactive')}>Thử chọn nhóm</button></div>
    {!interactive && <>
      <div className="sa-catalog-toolbar sa-radio-filters"><label>Tìm variant<input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Tên hoặc thuộc tính biến thể…"/></label>{fields.map(([key, label, choices]) => <label key={key}>{label}<select value={filter[key]} onChange={event => setFilter(value => ({ ...value, [key]: event.target.value }))}><option value="all">Tất cả</option>{choices.map(([value, text]) => <option key={value} value={value}>{text}</option>)}</select></label>)}</div>
      <div className="sa-catalog-summary"><span role="status">{variants.length} / 80 variant</span><button type="button" onClick={() => { setFilter(empty); setQuery(''); }}>Xóa bộ lọc</button></div>
      {!variants.length && <p role="status">Không có tổ hợp này trong nguồn. Primitive không có Flip Radio; input chỉ có size md và lg.</p>}
    </>}
    <CodeSnippetTabs title="Radio Button" html={model.html} css={RADIO_CSS} js={RADIO_JS} previewDoc={model.previewDoc} previewHeight={interactive ? 240 : 640} statusText="HTML/CSS thuần dùng đúng source trong Preview · input radio native hoạt động không cần JS; JavaScript tích hợp tùy chọn không chạy trong viewer."/>
    <p className="sa-radio-viewer-note">{interactive ? 'Hai Default và một Disable dùng cùng name. Click nhãn, dùng Tab / phím mũi tên / Space để chọn; Disable được bỏ qua. Đây là triển khai HTML native cho các mẫu đã có, không khẳng định Figma đã định nghĩa luồng nghiệp vụ.' : 'Catalog hiển thị trạng thái tĩnh bằng data-sa-state để đối chiếu cả Hover và Focus. Bỏ thuộc tính này khi tích hợp tương tác thật; checked và disabled là thuộc tính HTML native. Khu vực mẫu giữ chiều rộng gốc, cuộn trong khung khi màn hình nhỏ.'}</p>
    <SourceDetails id="11700:7676" label="Figma node"><p>Đọc metadata, full design context, screenshot, variable definitions và 33 SVG export ngày 25/11/2026 bằng phiên đã xác minh <code>info@smartads.tech</code>. Set <code>471:2234</code> và <code>479:1595</code>. Không sửa Figma. SVG giữ màu xuất nguồn, không lấy màu neutral mới của docs để tô lại.</p></SourceDetails>
  </section>;
}
