'use client';

import { useId, useMemo, useRef, useState } from 'react';
import { CodeLines } from './CodeSnippetTabs';
import Icon from './Icon';
import { formatCode } from '../lib/code-format';
import { figmaDisplay } from '../lib/figma-display';

const NAMES = ['html', 'css', 'js'];
const LABELS = { html: 'HTML', css: 'CSS', js: 'JavaScript' };

// The one Playground layout of every component page (website-ui-rules, "Playground"):
// preview with the properties beside it, then the code of the selected specimen.
// Code is formatted and Figma identifiers are projected for reading; "Copy code"
// copies exactly what the open tab shows. Delivered source files are not changed.
export default function PlaygroundBox({ title, html, css, js, previewDoc, previewHeight = 190, controls, statusText, replay = false, sourceScope }) {
  const id = useId();
  const [tab, setTab] = useState('html');
  const [notice, setNotice] = useState('');
  const refs = useRef([]);
  const frame = useRef(null);
  const code = useMemo(() => {
    const snippets = { html, css, js: js || '// Thành phần tĩnh này không cần JavaScript.' };
    // Project first, then format: removed diagnostic attributes leave no empty line behind.
    return Object.fromEntries(NAMES.map(name => [name, formatCode(figmaDisplay.code(snippets[name], name, sourceScope), name)]));
  }, [html, css, js, sourceScope]);
  // Setting srcdoc again reloads the isolated preview, so behavior such as a toast starts from its first state.
  function replayPreview() { if (frame.current) frame.current.srcdoc = previewDoc; setNotice('Đã phát lại Preview'); }
  async function copy() {
    try { await navigator.clipboard.writeText(code[tab]); setNotice(`Copied! ${LABELS[tab]}`); }
    catch { setNotice('Không thể sao chép. Hãy chọn mã trực tiếp.'); }
  }
  const heights = { '--sa-playground-height': `${Math.max(360, previewHeight)}px`, '--sa-playground-preview': `${previewHeight}px` };
  return <div className="sa-code-viewer sa-playground-box" style={heights}>
    <div className="sa-code-viewer-heading"><strong>{title}</strong>{replay && <button type="button" className="sa-code-viewer-replay" aria-label="Phát lại" title="Phát lại" onClick={replayPreview}><Icon name="refresh" size={16}/></button>}</div>
    <div className="sa-playground-main">
      <div className="sa-playground-preview sa-code-preview"><iframe ref={frame} title={`Preview ${title}`} sandbox="allow-same-origin" srcDoc={previewDoc}/></div>
      {controls}
    </div>
    <div className="sa-playground-code">
      <div className="sa-code-viewer-toolbar"><div role="tablist" aria-label={`Mã nguồn ${title}`}>{NAMES.map((name, index) => <button key={name} ref={node => { refs.current[index] = node; }} type="button" id={`${id}-${name}`} role="tab" aria-selected={tab === name} aria-controls={`${id}-${name}-panel`} tabIndex={tab === name ? 0 : -1} onClick={() => { setTab(name); setNotice(''); }} onKeyDown={event => {
        const next = event.key === 'ArrowRight' ? (index + 1) % NAMES.length : event.key === 'ArrowLeft' ? (index + NAMES.length - 1) % NAMES.length : event.key === 'Home' ? 0 : event.key === 'End' ? NAMES.length - 1 : null;
        if (next === null) return; event.preventDefault(); setTab(NAMES[next]); setNotice(''); refs.current[next]?.focus();
      }}>{LABELS[name]}</button>)}</div><button type="button" className="sa-playground-copy" onClick={copy}>Copy code</button></div>
      {NAMES.map(name => <div key={name} id={`${id}-${name}-panel`} role="tabpanel" aria-labelledby={`${id}-${name}`} hidden={tab !== name} className="sa-code-source"><CodeLines code={code[name]} label={`Mã ${LABELS[name]}`}/></div>)}
    </div>
    <p className="sa-code-viewer-notice" role="status" aria-live="polite">{notice || statusText}</p>
  </div>;
}
