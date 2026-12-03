'use client';

import { useId, useMemo, useState } from 'react';
import { TokenBadge, SourceDetails } from './DocsPrimitives';

export default function TokenCatalog({ tokens, id, title = 'Tra cứu token', showSourceDetails = true, showColorSwatch = false }) {
  const uid = useId();
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState('all');
  const [limit, setLimit] = useState(24);
  const [message, setMessage] = useState('');
  const groups = [...new Set(tokens.map(token => token.group))];
  const filtered = useMemo(() => tokens.filter(token => (group === 'all' || token.group === group) && `${token.name} ${token.cssName} ${token.value}`.toLowerCase().includes(query.trim().toLowerCase())), [tokens, query, group]);
  async function copy(token) {
    try { await navigator.clipboard.writeText(`var(${token.cssName})`); setMessage(`Copied! var(${token.cssName})`); }
    catch { setMessage('Không thể sao chép. Hãy chọn tên CSS trực tiếp.'); }
  }
  return <section className="sa-token-catalog" id={id} aria-labelledby={`${uid}-title`}>
    <div className="sa-docs-section-head"><h2 id={`${uid}-title`}>{title}</h2><p>Tìm tên Figma, giá trị hoặc CSS variable từ snapshot của trang.</p></div>
    <div className="sa-catalog-toolbar"><label>Tìm token<input type="search" value={query} onChange={event => { setQuery(event.target.value); setLimit(24); }} placeholder="Tên token, CSS variable, giá trị…"/></label><label>Nhóm<select value={group} onChange={event => { setGroup(event.target.value); setLimit(24); }}><option value="all">Tất cả nhóm</option>{groups.map(name => <option key={name}>{name}</option>)}</select></label></div>
    <div className="sa-catalog-summary"><span role="status">{filtered.length} / {tokens.length} token</span><button type="button" onClick={() => { setQuery(''); setGroup('all'); setLimit(24); }}>Xóa bộ lọc</button></div>
    <p className="sa-token-badge-guide"><strong>Token badge (nhãn token)</strong>: box xám chứa tên Figma và CSS variable <code>--sa-*</code>, khác class selector <code>.class-name</code>. Tên CSS theo rule để tra cứu, chưa phải gói sản phẩm phát hành.</p>
    {filtered.length ? <div className="sa-token-catalog-grid">{filtered.slice(0, limit).map(token => <article className="sa-token-catalog-card" key={token.id}>
      <button className="sa-token-copy" type="button" disabled={token.collision} title={token.collision ? 'Tên CSS trùng với variable khác; cần đối chiếu ID trước khi triển khai.' : `Sao chép var(${token.cssName})`} aria-label={`Sao chép var(${token.cssName})`} onClick={() => copy(token)}><TokenBadge name={token.name} cssName={token.cssName}/></button>
      <strong className="sa-token-catalog-value">{showColorSwatch && typeof token.value === 'string' && /^#(?:[\da-f]{3}|[\da-f]{4}|[\da-f]{6}|[\da-f]{8})$/i.test(token.value) && <span className="sa-token-color-swatch" style={{ backgroundColor: token.value }} aria-hidden="true"/>}{token.value}</strong>{token.collision && <small>Tên CSS trùng · đối chiếu ID nguồn</small>}
      {showSourceDetails && <SourceDetails id={token.id}>{token.note && <span>{token.note}</span>}</SourceDetails>}
    </article>)}</div> : <p className="sa-catalog-empty">Không tìm thấy token. Thử tên khác hoặc xóa bộ lọc.</p>}
    {limit < filtered.length && <button className="sa-catalog-more" type="button" onClick={() => setLimit(value => value + 24)}>Xem thêm token</button>}
    <p className="sa-catalog-copy-status" role="status" aria-live="polite">{message}</p>
  </section>;
}
