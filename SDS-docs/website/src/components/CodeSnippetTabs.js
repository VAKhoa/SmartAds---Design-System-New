'use client';

import { useId, useRef, useState } from 'react';
import { figmaDisplay } from '../lib/figma-display';
import Icon from './Icon';

function HighlightLine({ text }) {
  const pattern = /(<!--.*?(?:-->|$)|\/\/.*$|\/\*.*?(?:\*\/|$)|"[^"\n]*"|'[^'\n]*'|<\/?[a-zA-Z][\w-]*|\b(?:const|let|if|else|true|false|return)\b|\b\d+(?:\.\d+)?(?:px|rem|em|%)?|[\w-]+(?=\s*:))/g;
  const parts = []; let last = 0;
  for (const match of text.matchAll(pattern)) {
    parts.push(text.slice(last, match.index));
    const value = match[0];
    const kind = /^(<!--|\/\/|\/\*)/.test(value) ? 'comment' : /^["']/.test(value) ? 'string' : /^<\/?/.test(value) ? 'tag' : /^\d/.test(value) ? 'number' : 'keyword';
    parts.push(<span className={`sa-syntax-${kind}`} key={match.index}>{value}</span>); last = match.index + value.length;
  }
  parts.push(text.slice(last)); return parts;
}

export function CodeLines({ code, label }) {
  return <pre tabIndex="0" aria-label={label}><code>{code.split('\n').map((line, index) => <span className="sa-code-line" key={index}><span className="sa-code-line-number" aria-hidden="true">{index + 1}</span><span><HighlightLine text={line}/>{!line && ' '}</span></span>)}</code></pre>;
}

// previewDoc / previewHeight / statusText are optional: a page that needs a larger or
// composed preview (e.g. the Avatar matrix) passes its own full srcDoc (it must keep the
// scripts-blocked CSP). The panes have readable diagnostics; copying retains
// the delivered html/css/js unchanged.
export default function CodeSnippetTabs({ title, html, css, js, previewBackground = '#ffffff', previewDoc, previewHeight, statusText, children, tabs, additionalCopies = [], sourceScope, replay = false }) {
  const id = useId();
  const [tab, setTab] = useState('preview');
  const [split, setSplit] = useState(false);
  const [notice, setNotice] = useState('');
  const refs = useRef([]);
  const frame = useRef(null);
  const names = tabs || ['preview', 'html', 'css', 'js'];
  const labels = { preview: 'Preview', html: 'HTML', css: 'CSS', js: 'JavaScript' };
  const snippets = { html, css, js: js || '// Thành phần tĩnh này không cần JavaScript.' };
  // Copy/preview retain canonical native source and its functional/provenance
  // hooks. Only the readable code pane projects Figma diagnostics into names.
  const displaySnippets = Object.fromEntries(Object.entries(snippets).map(([name, value]) => [name, figmaDisplay.code(value, name, sourceScope)]));
  const source = tab === 'preview' ? 'html' : tab;
  // Authored static component source. The iframe blocks scripts and uses the same
  // HTML/CSS as the tabs, isolated from the documentation stylesheet.
  const srcDoc = previewDoc || `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src 'self' data:; style-src 'unsafe-inline'; script-src 'none'"><style>body{margin:0;min-height:180px;display:flex;align-items:center;justify-content:center;background:${previewBackground}}${css}</style></head><body>${html}</body></html>`;
  // Setting srcdoc again reloads the isolated preview, so behavior such as a toast starts from its first state.
  function replayPreview() { if (frame.current) frame.current.srcdoc = srcDoc; setNotice('Đã phát lại Preview'); }
  async function copy(name) {
    try { await navigator.clipboard.writeText(snippets[name]); setNotice(`Copied! ${labels[name]}`); }
    catch { setNotice('Không thể sao chép. Hãy chọn mã trực tiếp.'); }
  }
  return <div className="sa-code-viewer">
    <div className="sa-code-viewer-heading"><strong>{title}</strong><button type="button" aria-pressed={split} onClick={() => setSplit(value => !value)}>{split ? 'Xem từng tab' : 'Xem song song'}</button></div>
    {children && <div className="sa-code-viewer-options">{children}</div>}
    <div className="sa-code-viewer-toolbar"><div role="tablist" aria-label={`Mã nguồn ${title}`}>{names.map((name, index) => <button key={name} ref={node => { refs.current[index] = node; }} type="button" id={`${id}-${name}`} role="tab" aria-selected={tab === name} aria-controls={`${id}-${name}-panel`} tabIndex={tab === name ? 0 : -1} onClick={() => setTab(name)} onKeyDown={event => {
      const next = event.key === 'ArrowRight' ? (index + 1) % names.length : event.key === 'ArrowLeft' ? (index + names.length - 1) % names.length : event.key === 'Home' ? 0 : event.key === 'End' ? names.length - 1 : null;
      if (next === null) return; event.preventDefault(); setTab(names[next]); refs.current[next]?.focus();
    }}>{labels[name]}</button>)}</div>{replay ? <span className="sa-code-viewer-actions"><button type="button" className="sa-code-viewer-replay" aria-label="Phát lại" title="Phát lại" onClick={replayPreview}><Icon name="refresh" size={16}/></button><button type="button" onClick={() => copy(source)}>Sao chép {labels[source]}</button></span> : <button type="button" onClick={() => copy(source)}>Sao chép {labels[source]}</button>}{additionalCopies.filter(name => name !== source).map(name => <button key={name} type="button" onClick={() => copy(name)}>Sao chép {labels[name]}</button>)}</div>
    <div className={`sa-code-viewer-body${split ? ' is-split' : ''}`}>
      <div id={`${id}-preview-panel`} role="tabpanel" aria-labelledby={`${id}-preview`} hidden={!split && tab !== 'preview'} className="sa-code-preview"><iframe ref={frame} title={`Preview ${title}`} sandbox="allow-same-origin" srcDoc={srcDoc} style={previewHeight ? { height: previewHeight } : undefined}/></div>
      {['html', 'css', 'js'].map(name => <div id={`${id}-${name}-panel`} key={name} role="tabpanel" aria-labelledby={`${id}-${name}`} hidden={split ? name !== source : tab !== name} className="sa-code-source"><div className="sa-code-filename">{`example.${name}`}</div><CodeLines code={displaySnippets[name]}/></div>)}
    </div><p className="sa-code-viewer-notice" role="status" aria-live="polite">{notice || statusText || 'HTML / CSS / JavaScript thuần · Preview dùng cùng source đang hiển thị.'}</p>
  </div>;
}
