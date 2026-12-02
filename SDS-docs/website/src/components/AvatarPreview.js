'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import CodeSnippetTabs from './CodeSnippetTabs';
import { SourceDetails } from './DocsPrimitives';
import { figmaDisplay } from '../lib/figma-display';
import { buildPanel, buildPreviewDoc, renderCopyHtml } from '../lib/avatar-preview';

// Docs-only viewer. The delivered component is the html/css/js read from content/pages/components/avatar.md
// (see src/lib/avatar-preview.js); nothing about Avatar styling is defined here.
const PANELS = [
  { id: 'size', label: 'Avatar theo size', figma: 'primitive-avatar · 519:3246', summary: '9 kích thước 4xs đến 2xl của primitive-avatar (54 variant: Avatar × State × Online). Chọn State và Online; nhãn ghi đường kính, phần tô chấm và viền trắng ngoài.' },
  { id: 'indicator', label: 'Online indicator', figma: 'primitive-avatar-online-indicator · 2635:4016', summary: 'Chấm đứng riêng (class sa-avatar-indicator) xs đến 2xl, Online = True và False (12 variant). Nhãn ghi phần tô (kích thước node) và viền trắng ngoài; nền xám nhạt phía sau mỗi chấm là khung của viewer, không thuộc component và không có trong code; chỉ để thấy viền trắng và chấm Online = False.' },
  { id: 'generic', label: 'Generic avatar', figma: '_generic-avatar · 5439:2699', summary: 'Ma trận 60 variant: Style × Color × Type (Default, Verify, Dot) × Size xs đến lg. Ba ô trống (dấu —) là tổ hợp Style / Color / Type mà Figma không có.' },
  { id: 'group', label: 'Avatar group', figma: '_avatar-group · 6198:174798', summary: 'Bốn avatar ảnh chồng nhau và chip "+9" ở 4 kích thước nhóm sm, md, lg, xl (avatar 24, 32, 40, 48px).' },
];

// Short facts read from the Figma variant tables in avatar.md ("Viền tương phản theo variant"); no extra rules.
function stateNote(state, online) {
  if (state === 'focus') return online
    ? 'Focus + Online Bật: vòng focus 1px #048845, không có viền tương phản (như Figma).'
    : 'Focus + Online Tắt: không có vòng focus, giữ viền tương phản 1px (như Figma); vòng focus chỉ có ở Online = true.';
  if (state === 'disable') return online
    ? 'Disable + Online Bật: lớp phủ trắng 50%, viền tương phản 1px, chấm online không bị phủ (như Figma).'
    : 'Disable + Online Tắt: lớp phủ trắng 50%, không có viền tương phản (như Figma).';
  return online
    ? 'Enable + Online Bật: viền tương phản 1px ở mọi kích thước (như Figma).'
    : 'Enable + Online Tắt: viền tương phản 0,5px ở 4xs đến sm và 1px ở md đến 2xl (như Figma).';
}

function Choice({ label, value, onChange, options }) {
  return <div role="group" aria-label={label} className="sa-avatar-viewer-choice">
    <span className="sa-avatar-viewer-choice-label" aria-hidden="true">{label}</span>
    {options.map(([key, text]) => <button type="button" key={key} aria-pressed={value === key} onClick={() => onChange(key)}>{text}</button>)}
  </div>;
}

export default function AvatarPreview({ source }) {
  const [panelId, setPanelId] = useState('size');
  const [state, setState] = useState('enable');
  const [online, setOnline] = useState(false);
  const [genericSize, setGenericSize] = useState('md');
  const [groupSize, setGroupSize] = useState('all');
  const [height, setHeight] = useState(0);
  const rootRef = useRef(null);

  const panel = PANELS.find(item => item.id === panelId);
  const options = { state, online, size: panelId === 'group' ? groupSize : genericSize };
  const { previewDoc, html } = useMemo(() => {
    const model = buildPanel(source, panelId, options);
    return { previewDoc: buildPreviewDoc(source, model), html: renderCopyHtml(source, model) };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [source, panelId, state, online, genericSize, groupSize]);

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

  return <section id="avatar-preview" className="sa-avatar-viewer" aria-labelledby="sa-avatar-viewer-title" ref={rootRef}>
    <div className="sa-docs-section-head"><h2 id="sa-avatar-viewer-title">Avatar · Preview / Code</h2><p>Xem trực tiếp bốn bộ component Avatar trong Figma. Preview chạy đúng CSS và class <code>sa-avatar*</code> trong tab CSS và HTML; chỉ Light mode (D9).</p></div>
    <CodeSnippetTabs title="Avatar" html={html} css={source.css} js={source.js} previewDoc={previewDoc} previewHeight={height || 320}
      statusText="Preview dùng đúng CSS ở tab CSS; ảnh là ảnh gốc 400 × 400 xuất từ Figma (tab HTML ghi avatar.png). JavaScript tùy chọn (tự chuyển khi ảnh lỗi, tự gộp +K) không chạy trong viewer."
    >
      <div className="sa-avatar-viewer-controls">
        <Choice label="Bộ component" value={panelId} onChange={setPanelId} options={PANELS.map(item => [item.id, item.label])} />
        {panelId === 'size' && <>
          <Choice label="State" value={state} onChange={setState} options={[['enable', 'Enable'], ['focus', 'Focus'], ['disable', 'Disable']]} />
          <Choice label="Online" value={online ? 'on' : 'off'} onChange={value => setOnline(value === 'on')} options={[['off', 'Tắt'], ['on', 'Bật']]} />
        </>}
        {panelId === 'generic' && <Choice label="Size" value={genericSize} onChange={setGenericSize} options={[['xs', 'xs 24'], ['sm', 'sm 32'], ['md', 'md 40'], ['lg', 'lg 48'], ['all', 'Cả 4 cỡ']]} />}
        {panelId === 'group' && <Choice label="Size nhóm" value={groupSize} onChange={setGroupSize} options={[['sm', 'sm'], ['md', 'md'], ['lg', 'lg'], ['xl', 'xl'], ['all', 'Cả 4 cỡ']]} />}
      </div>
    </CodeSnippetTabs>
    <p className="sa-avatar-viewer-summary" aria-live="polite"><strong>{panel.label}</strong> · Figma {figmaDisplay.text(panel.figma)}. {panel.summary}{panelId === 'size' && state === 'focus' && online && ' Vòng focus đã hiển thị sẵn (viewer gắn thuộc tính data-sa-preview); bấm Tab vào avatar trong preview cho kết quả y hệt.'}</p>
    {panelId === 'size' && <p className="sa-avatar-viewer-summary" data-note="state">{stateNote(state, online)}</p>}
    <SourceDetails id="11667:52598" label="Figma node">
      <p>File SmartAds Design System <code>cRZ5kIi4kD6j9lh1dbh5mh</code>, frame <code>body</code> gồm bốn component set (node <code>519:3246</code>, <code>2635:4016</code>, <code>5439:2699</code>, <code>6198:174798</code>). Số đo, variant và token do bài ghi; bài đã được đối chiếu với Figma live ngày 25/11/2026 (bởi components-handler và ui-qa-auditor). Bản thân viewer không đọc Figma khi chạy: nó chỉ dựng lại từ code trong bài, và nhãn px lấy từ chính CSS trong bài. Ảnh avatar là ảnh gốc 400 × 400 (imageHash 85d4b947ec9772d4555bb13547f15687c74caa79) xuất từ Figma, lưu ở public/figma/avatar/. State Focus tĩnh dùng thuộc tính <code>data-sa-preview</code> chỉ của viewer; code bàn giao dùng <code>:focus-visible</code>.</p>
    </SourceDetails>
  </section>;
}
