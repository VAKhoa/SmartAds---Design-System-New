'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import CodeSnippetTabs from './CodeSnippetTabs';
import { SourceDetails } from './DocsPrimitives';
import { figmaDisplay } from '../lib/figma-display';
import { buildPanel, buildPreviewDoc, renderCopyHtml, STATES, PRIMITIVE_SIZES, PRIMITIVE_TYPES, INPUT_SIZES, INPUT_CONTENTS, FLIPS } from '../lib/checkbox-preview';

// Docs-only viewer. The delivered component is the html/css/js read from content/pages/components/checkbox.md
// (see src/lib/checkbox-preview.js); nothing about Checkbox styling is defined here.
const PANELS = [
  { id: 'primitive', label: 'primitive-checkbox', figma: 'primitive-checkbox · 3768:315', summary: '64 variant: Size (xl 20, lg (main) 16, md 14, sm 12px) × State × Type (Default, Checked, Indeteriminate, Number). Đây là ô chọn không nhãn; code dùng sa-checkbox--only. Figma không có bản có nhãn cho cỡ md 14 và sm 12, nên viewer không vẽ.' },
  { id: 'input', label: '_input-checkbox', figma: '_input-checkbox · 449:4138', summary: '96 variant: 64 có nhãn (Size md 324 × 36, lg 328 × 38; Flip Checkbox Left và Right) và 32 chỉ ô chọn (Checbox Only=true, Flip Checkbox=Null, ô 16 và 20px). Nhãn cố định như Figma: "Title here", badge "Beta", "Insert description right here.". Dòng nhỏ dưới mỗi ô ghi đúng property Figma của variant.' },
  { id: 'example', label: 'Ví dụ trong bài', figma: 'frame 11728:182184', summary: 'Đúng khối HTML ở mục Code bàn giao, không thêm bớt (tab HTML giống từng byte). Ô Indeterminate hiện dấu trừ nhờ quy tắc chỉ của viewer; ngoài viewer cần sa-checkbox.js. Ở khung hẹp (như 320px) nhãn Figma 300px không co: vùng ví dụ cuộn ngang, focus được bằng Tab.' },
];

const ALL = ['all', 'Tất cả'];

function Choice({ label, value, onChange, options }) {
  return <div role="group" aria-label={label} className="sa-checkbox-viewer-choice">
    <span className="sa-checkbox-viewer-choice-label" aria-hidden="true">{label}</span>
    {options.map(([key, text]) => <button type="button" key={key} aria-pressed={value === key} onClick={() => onChange(key)}>{text}</button>)}
  </div>;
}

export default function CheckboxPreview({ source }) {
  const [panelId, setPanelId] = useState('primitive');
  const [kind, setKind] = useState('all');
  const [primitiveSize, setPrimitiveSize] = useState('all');
  const [inputSize, setInputSize] = useState('all');
  const [state, setState] = useState('all');
  const [content, setContent] = useState('all');
  const [flip, setFlip] = useState('all');
  const [height, setHeight] = useState(0);
  const rootRef = useRef(null);

  const panel = PANELS.find(item => item.id === panelId);
  const { previewDoc, html, count } = useMemo(() => {
    const filters = panelId === 'primitive' ? { size: primitiveSize, state, content } : { kind, size: inputSize, state, content, flip };
    const model = buildPanel(source, panelId, filters);
    return { previewDoc: buildPreviewDoc(source, model), html: renderCopyHtml(source, model), count: model.groups.reduce((sum, group) => sum + group.cells.length, 0) };
  }, [source, panelId, kind, primitiveSize, inputSize, state, content, flip]);

  // Fit the sandboxed iframe to its content (same origin srcdoc, no scripts inside).
  useEffect(() => {
    const frame = rootRef.current?.querySelector('.sa-code-preview iframe');
    if (!frame) return undefined;
    let observer;
    const attach = () => {
      observer?.disconnect();
      const body = frame.contentDocument?.body;
      if (!body || !body.firstElementChild) return;
      const measure = () => { const next = Math.ceil(body.getBoundingClientRect().height); if (next > 0) setHeight(next); };
      measure();
      observer = new ResizeObserver(measure);
      observer.observe(body);
    };
    attach();
    frame.addEventListener('load', attach);
    return () => { frame.removeEventListener('load', attach); observer?.disconnect(); };
  }, [previewDoc]);

  const contentOptions = panelId === 'primitive' ? PRIMITIVE_TYPES.map(([key, text]) => [key, text]) : INPUT_CONTENTS;
  const showFlip = panelId === 'input' && kind !== 'only';

  return <section id="checkbox-preview" className="sa-checkbox-viewer" aria-labelledby="sa-checkbox-viewer-title" ref={rootRef}>
    <div className="sa-docs-section-head"><h2 id="sa-checkbox-viewer-title">Checkbox · Preview / Code</h2><p>Xem trực tiếp mọi variant của hai bộ component Checkbox trong Figma. Preview chạy đúng CSS và class <code>sa-checkbox*</code> trong tab CSS và HTML; chỉ Light mode (D9).</p></div>
    <CodeSnippetTabs title="Checkbox" html={html} css={source.css} js={source.js} previewDoc={previewDoc} previewHeight={height || 320}
      statusText="Preview dùng đúng CSS ở tab CSS. Hover, Focus và Indeterminate được hiển thị tĩnh bằng thuộc tính chỉ của viewer (data-sa-preview, data-sa-indeterminate); JavaScript tùy chọn không chạy trong viewer. Ô trong preview là ảnh tĩnh, không bấm được."
    >
      <div className="sa-checkbox-viewer-controls">
        <Choice label="Bộ component" value={panelId} onChange={setPanelId} options={PANELS.map(item => [item.id, item.label])} />
        {panelId === 'input' && <Choice label="Kiểu" value={kind} onChange={setKind} options={[ALL, ['label', 'Có nhãn'], ['only', 'Chỉ ô chọn']]} />}
        {panelId === 'primitive' && <Choice label="Size" value={primitiveSize} onChange={setPrimitiveSize} options={[ALL, ...PRIMITIVE_SIZES.map(size => [size.id, `${size.label} ${size.box}`])]} />}
        {panelId === 'input' && <Choice label="Size" value={inputSize} onChange={setInputSize} options={[ALL, ...INPUT_SIZES.map(size => [size.id, `${size.label} (ô ${size.box})`])]} />}
        {panelId !== 'example' && <Choice label="State" value={state} onChange={setState} options={[ALL, ...STATES]} />}
        {panelId !== 'example' && <Choice label={panelId === 'primitive' ? 'Type' : 'Nội dung'} value={content} onChange={setContent} options={[ALL, ...contentOptions]} />}
        {showFlip && <Choice label="Flip Checkbox" value={flip} onChange={setFlip} options={[ALL, ...FLIPS]} />}
      </div>
    </CodeSnippetTabs>
    <p className="sa-checkbox-viewer-summary" aria-live="polite"><strong>{panel.label}</strong> · Figma {figmaDisplay.text(panel.figma)}. {panel.summary}{panelId !== 'example' && ` Đang hiển thị ${count} variant.`}{panelId === 'input' && kind !== 'label' && flip !== 'all' && ' Nhóm chỉ ô chọn luôn là Flip Checkbox=Null trong Figma nên không lọc theo Flip.'}</p>
    {panelId === 'input' && (state === 'all' || state === 'disable') && kind !== 'only' && content !== 'checked' && content !== 'indeterminate' && content !== 'count' && <p className="sa-checkbox-viewer-summary" data-note="figma-bug">Lỗi Figma đã ghi ở mục Phản hồi cho Designer: bốn variant Disable chưa chọn có nhãn chứa ô ở State=Focus. Viewer vẽ theo code, tức Disable đúng nghĩa, không chép lỗi này.</p>}
    <SourceDetails id="11728:182184" label="Figma node">
      <p>File SmartAds Design System <code>cRZ5kIi4kD6j9lh1dbh5mh</code>, frame <code>body</code> gồm hai component set (<code>3768:315</code> primitive-checkbox, <code>449:4138</code> _input-checkbox). Số đo, variant và token do bài ghi (đọc Figma ngày 25/11/2026). Bản thân viewer không đọc Figma khi chạy: nó dựng lại từ đúng ba khối code trong bài. Hover, Focus và Indeterminate tĩnh dùng thuộc tính <code>data-sa-preview</code> và <code>data-sa-indeterminate</code> chỉ trong preview; code bàn giao dùng <code>:hover</code>, <code>:focus-visible</code> và <code>input.indeterminate</code> (qua <code>sa-checkbox.js</code>). Phông Public Sans 400/500/700 nạp từ <code>public/fonts/public-sans/</code>.</p>
    </SourceDetails>
  </section>;
}
