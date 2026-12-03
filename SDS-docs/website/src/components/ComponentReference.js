import documents from '../data/docs.generated.json';
import DocsShell from './DocsShell';
import { ComponentExamples, ComponentMatrix, ComponentPlayground } from './ComponentWorkbench';
import { readAvatarSource } from '../lib/avatar-preview';
import { readCheckboxSource } from '../lib/checkbox-preview';
import { componentModel, componentPreview, escapeHtml } from '../lib/component-docs';
import '../styles/component-reference.css';

function prose(html, key) {
  return <div key={key} className="sa-prose" dangerouslySetInnerHTML={{ __html: html }} />;
}

function guidelineSpecimen(model, positive) {
  let body;
  let sourceCss;
  if (model.native) {
    const rendered = model.recipe(model.guidelines?.[positive ? 'do' : 'dont']);
    body = rendered.html;
    sourceCss = rendered.css;
  } else if (model.kind === 'avatar') {
    body = `<div style="display:flex;align-items:center;gap:12px">${model.initial.html}${positive ? '<span>Nguyễn An</span>' : ''}</div>`;
  } else {
    const rows = model.rows.filter(row => row.set.startsWith('_input-') && row.props.Size === 'md' && row.props.State === 'Default' && row.props[model.kind === 'radio' ? 'Flip Radio' : 'Flip Checkbox'] === 'Left').slice(0, 2);
    body = `<div style="display:grid;gap:20px;min-width:max-content">${rows.map((row, index) => row.html.replace('>Title here</span>', `>${positive ? ['Mục thứ nhất', 'Mục thứ hai'][index] : 'Lựa chọn'}</span>`)).join('')}</div>`;
  }
  const context = model.guidelineCaptions?.context;
  const caption = model.guidelineCaptions?.[positive ? 'do' : 'dont'];
  const doc = componentPreview(model, `${context ? `<p>${escapeHtml(context)}</p>` : ''}<div${model.kind === 'button' ? '' : ' inert'}>${body.replaceAll('src="avatar.png"', 'src="/figma/avatar/avatar.png"')}</div>`, { css: sourceCss });
  return `<figure class="sa-guideline-specimen"><iframe title="${positive ? 'Nên' : 'Không nên'} · Ví dụ minh họa" sandbox="allow-same-origin" srcdoc="${escapeHtml(doc)}"></iframe><figcaption>${escapeHtml(caption || 'Ví dụ minh họa · source component Light')}</figcaption></figure>`;
}

export default function ComponentReference({ kind, id, suppliedSource }) {
  const document = documents.find(item => item.id === id);
  if (!document) throw new Error(`Missing component Markdown: ${id}`);
  const source = suppliedSource || (kind === 'avatar' ? readAvatarSource(document.markdown) : kind === 'checkbox' ? readCheckboxSource(document.markdown) : null);
  const model = componentModel(kind, source);
  // Full Markdown remains available to source readers and page copy. Source
  // fences are displayed through the shared workbench rather than duplicated.
  let html = document.html;
  const sourceAt = html.indexOf('<!-- sds-component-source -->');
  if (sourceAt < 0) throw new Error(`Missing component source marker: ${id}`);
  const sourceHeadingAt = html.lastIndexOf('<h2', sourceAt);
  const sourceEvidence = html.slice(sourceAt).replace('<!-- sds-component-source -->', '').replace(/<h[23][^>]*>[^<]*(?:Code bàn giao|Triển khai HTML|HTML|CSS|JavaScript)[^<]*<\/h[23]>/g, '').replace(/<pre>[\s\S]*?<\/pre>/g, '');
  html = html.slice(0, sourceHeadingAt >= 0 ? sourceHeadingAt : sourceAt);
  html = html.replace(/(<h3[^>]*>)Thuộc tính(?=<)/, '$1Thuộc tính Figma');
  // prepare.mjs appends an accessible anchor inside each heading. Preserve it
  // when recognizing the authored Do / Don't blocks.
  html = html.replace(/(<h3[^>]*>Do(?:<a\b[^>]*>[\s\S]*?<\/a>)?<\/h3>)([\s\S]*?)(<h3[^>]*>Don(?:&#39;|’|')t(?:<a\b[^>]*>[\s\S]*?<\/a>)?<\/h3>)([\s\S]*?)(?=<h[23]|$)/g, (_, doHeading, doBody, dontHeading, dontBody) => `<div class="sa-guideline-grid"><div class="sa-guideline sa-guideline-do">${doHeading}${guidelineSpecimen(model, true)}${doBody}</div><div class="sa-guideline sa-guideline-dont">${dontHeading}${guidelineSpecimen(model, false)}${dontBody}</div></div>`);
  const parts = html.split(kind === 'date-picker' ? /<!-- (sds-playground|sds-variants|sds-examples|sds-date-picker-panels|sds-date-picker-cells) -->/ : /<!-- (sds-playground|sds-variants|sds-examples) -->/);
  for (const marker of ['sds-playground', 'sds-variants', 'sds-examples']) if (!parts.includes(marker)) throw new Error(`Missing ${marker}: ${id}`);
  if (kind === 'date-picker') for (const marker of ['sds-date-picker-panels', 'sds-date-picker-cells']) if (!parts.includes(marker)) throw new Error(`Missing ${marker}: ${id}`);
  const searchIndex = documents.map(({ id, title, href, description, searchText, icon }) => ({ id, title, href, description, searchText, icon }));
  return <DocsShell document={document} searchIndex={searchIndex}>
    <div className={`sa-component-page sa-component-${kind}`}>
      {parts.map((part, index) => part === 'sds-playground' ? <ComponentPlayground key={part} kind={kind} source={source} title={document.title}/> : part === 'sds-variants' ? <ComponentMatrix key={part} kind={kind} source={source} title={document.title} scopeSet={kind === 'date-picker' ? '_date-picker' : undefined}/> : part === 'sds-date-picker-panels' ? <ComponentMatrix key={part} kind={kind} source={source} title="Primitive — panel lịch" scopeSet="primitive-data-picker" regionId="date-picker-panels-matrix"/> : part === 'sds-date-picker-cells' ? <ComponentMatrix key={part} kind={kind} source={source} title="Primitive — calendar cell" scopeSet="primitive-calendar-cell" regionId="date-picker-cells-matrix"/> : part === 'sds-examples' ? <ComponentExamples key={part} kind={kind} source={source} title={document.title}/> : prose(part, index))}
      {sourceEvidence.trim() && <details className="sa-component-provenance"><summary>Chi tiết nguồn & triển khai</summary>{prose(sourceEvidence, 'source')}</details>}
    </div>
  </DocsShell>;
}
