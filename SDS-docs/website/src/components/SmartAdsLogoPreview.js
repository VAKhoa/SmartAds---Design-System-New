'use client';

import { useState } from 'react';
import CodeSnippetTabs from './CodeSnippetTabs';
import { SourceDetails } from './DocsPrimitives';

const css = `/* Nhóm SVG gốc Figma: 294.75 × 90px; chỉ scale đồng đều. */
.sa-example-logo { display: block; position: relative; width: 220px; height: 67.1755725px; }
.sa-example-logo-native {
  display: flex; position: absolute; align-items: center; gap: 18px;
  width: 294.75px; height: 90px; transform: scale(0.7463952502);
  transform-origin: top left;
}
.sa-example-logo-native img { display: block; flex-shrink: 0; max-width: none; }
.sa-example-logo-type { display: flex; flex-direction: column; align-items: flex-end; gap: 9px; }
.sa-example-logo-signature { display: flex; align-items: center; gap: 6.75px; }`;

function markup(dark) {
  const prefix = dark ? 'smartads-dark-' : 'smartads-';
  return `<span class="sa-example-logo" role="img" aria-label="SmartAds — Powered by FPT Online" data-figma-node="${dark ? '15828:129796' : '123:497'}">
  <span class="sa-example-logo-native">
    <img src="/brand/${prefix}symbol.svg" width="65.25" height="90" alt="">
    <span class="sa-example-logo-type">
      <img src="/brand/${prefix}wordmark.svg" width="211.5" height="36" alt="">
      <span class="sa-example-logo-signature">
        <img src="/brand/${prefix}powered-by.svg" width="124.675" height="18" alt="">
        <img src="/brand/smartads-fpt-online.svg" width="80.0751" height="28.6364" alt="">
      </span>
    </span>
  </span>
</span>`;
}

export default function SmartAdsLogoPreview() {
  const [dark, setDark] = useState(false);
  return <section id="logo-code-preview" className="sa-logo-code-preview" aria-labelledby="sa-logo-code-title">
    <div className="sa-docs-section-head"><h2 id="sa-logo-code-title">Logo SmartAds · Preview / Code</h2><p>Component logo đầy đủ từ các lớp SVG gốc. Chọn variant để xem và sao chép đúng HTML; tỷ lệ asset được giữ nguyên.</p></div>
    <CodeSnippetTabs title="Logo SmartAds" html={markup(dark)} css={css} previewBackground={dark ? '#1f1f22' : '#ffffff'}>
      <div role="group" aria-label="Variant logo"><button type="button" aria-pressed={!dark} onClick={() => setDark(false)}>Light</button><button type="button" aria-pressed={dark} onClick={() => setDark(true)}>Dark</button></div>
    </CodeSnippetTabs>
    <SourceDetails id={dark ? '15828:129796' : '123:497'} label="Figma node"><p>File SmartAds Design System · nguồn <code>public/brand/source.json</code>. Light export 02/11/2026; metadata Dark không ghi ngày export riêng. Chưa đối chiếu Figma live trong lượt này. Snippet cần các SVG tại <code>/brand/</code>; khi mang sang dự án khác, sao chép asset và điều chỉnh đường dẫn tương ứng.</p></SourceDetails>
  </section>;
}
