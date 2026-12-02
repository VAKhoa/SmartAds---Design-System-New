'use client';

import { useId, useMemo, useState } from 'react';
import { componentPreview, escapeHtml, property } from '../lib/component-docs';
import { figmaDisplay } from '../lib/figma-display';

// Docs pagination bounds the rendered specimens; it does not synthesize variants.
const PAGE_SIZE = 24;
const unique = items => [...new Set(items)];

export default function ComponentCatalogMatrix({ model, title }) {
  const id = useId();
  const [set, setSet] = useState(model.rows[0].set);
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState({});
  const [page, setPage] = useState(0);
  const sets = unique(model.rows.map(row => row.set));
  const inSet = useMemo(() => set ? model.rows.filter(row => row.set === set) : model.rows, [model, set]);
  const fields = model.fields.filter(field => field !== 'set' && inSet.some(row => row.props[field] !== undefined));
  const filtered = useMemo(() => {
    const term = query.trim().toLocaleLowerCase();
    return inSet.filter(row => Object.entries(filters).every(([field, value]) => !value || property(row, field) === value) && (!term || [row.id, row.label, row.set, ...Object.entries(row.props).flat()].join(' ').toLocaleLowerCase().includes(term)));
  }, [inSet, filters, query]);
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, pages - 1);
  const visible = filtered.slice(current * PAGE_SIZE, (current + 1) * PAGE_SIZE);
  const previewDoc = useMemo(() => {
    const rendered = model.render(visible, { staticState: true });
    const samples = new Map(rendered.items.map(item => [item.id, item.html]));
    const body = `<div class="demo-grid">${visible.map(row => `<section class="demo-cell"><div class="demo-stage" inert data-variant-id="${escapeHtml(row.id)}" data-set="${escapeHtml(row.set)}">${samples.get(row.id)}</div><p>${escapeHtml(figmaDisplay.text(row.label))}<br>${row.width} × ${row.height}px</p></section>`).join('')}</div>`;
    return componentPreview(model, body, { matrix: true, css: rendered.css });
  }, [model, visible]);
  function reset() { setQuery(''); setFilters({}); setPage(0); }
  return <div id={`${model.kind}-matrix`} className="sa-component-matrix sa-component-catalog" data-source-count={model.rows.length} data-result-count={filtered.length}>
    <h3>Ma trận biến thể</h3>
    <p className="sa-component-caption">{model.rows.length} mẫu nguồn trong {sets.length} bộ component; xem từng bộ và tối đa {PAGE_SIZE} mẫu mỗi trang.</p>
    <div className="sa-component-catalog-controls">
      <label htmlFor={`${id}-set`}>Bộ component<select id={`${id}-set`} value={set} onChange={event => { setSet(event.target.value); reset(); }}><option value="">Tất cả bộ component · {model.rows.length}</option>{sets.map(name => <option key={name} value={name}>{name} · {model.rows.filter(row => row.set === name).length}</option>)}</select></label>
      <label htmlFor={`${id}-query`}>Tìm biến thể<input id={`${id}-query`} type="search" placeholder="Tên hoặc thuộc tính biến thể" value={query} onChange={event => { setQuery(event.target.value); setPage(0); }}/></label>
      {fields.map((field, index) => <label key={field} htmlFor={`${id}-property-${index}`}>{field}<select id={`${id}-property-${index}`} value={filters[field] || ''} onChange={event => { setFilters(previous => ({ ...previous, [field]: event.target.value })); setPage(0); }}><option value="">Tất cả</option>{unique(inSet.map(row => property(row, field))).map(value => <option key={value} value={value}>{value}</option>)}</select></label>)}
    </div>
    <div className="sa-component-catalog-summary">
      <p role="status" aria-live="polite">{filtered.length ? `${current * PAGE_SIZE + 1}–${Math.min((current + 1) * PAGE_SIZE, filtered.length)}` : '0'} / {filtered.length} mẫu · {inSet.length} mẫu trong phạm vi</p>
      <button type="button" onClick={reset} disabled={!query && !Object.values(filters).some(Boolean)}>Xóa bộ lọc</button>
    </div>
    {filtered.length ? <iframe title={`Ma trận ${title}`} sandbox="allow-same-origin" srcDoc={previewDoc}/> : <p className="sa-component-catalog-empty">Không có biến thể khớp bộ lọc.</p>}
    <nav className="sa-component-catalog-pagination" aria-label={`Trang biến thể ${title}`}>
      <button type="button" disabled={current === 0} onClick={() => setPage(current - 1)}>Trang trước</button>
      <span>Trang {current + 1} / {pages}</span>
      <button type="button" disabled={current + 1 >= pages} onClick={() => setPage(current + 1)}>Trang sau</button>
    </nav>
  </div>;
}
