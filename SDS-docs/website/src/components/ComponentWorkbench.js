'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import CodeSnippetTabs from './CodeSnippetTabs';
import PlaygroundBox from './PlaygroundBox';
import ComponentCatalogMatrix from './ComponentCatalogMatrix';
import { componentModel, componentPreview, escapeHtml, matrixBody, property } from '../lib/component-docs';
import { propertyLabel } from '../lib/figma-display';

// Previews block scripts. A component with a delivered behavior module has it
// attached from the docs page to the same-origin preview document.
function usePreviewBehavior(enhance) {
  const ref = useRef(null);
  useEffect(() => {
    if (!enhance || !ref.current) return undefined;
    const removals = [...ref.current.querySelectorAll('.sa-code-preview iframe')].map(frame => {
      let destroy;
      const attach = () => { destroy?.(); destroy = frame.contentDocument?.body ? enhance(frame.contentDocument) : undefined; };
      frame.addEventListener('load', attach);
      attach();
      return () => { frame.removeEventListener('load', attach); destroy?.(); };
    });
    return () => removals.forEach(remove => remove());
  });
  return ref;
}

export function ComponentPlayground({ kind, source, title }) {
  const model = useMemo(() => componentModel(kind, source), [kind, source]);
  const [key, setKey] = useState(model.initial.key);
  const [instanceValues, setInstanceValues] = useState({});
  const selected = model.rows.find(row => row.key === key) || model.initial;
  const id = useId();
  const behavior = usePreviewBehavior(model.enhance);
  function options(field, index) {
    const parents = model.fields.slice(0, index);
    return [...new Set(model.rows.filter(row => parents.every(parent => property(row, parent) === property(selected, parent))).map(row => property(row, field)))];
  }
  function choose(field, value, index) {
    const parents = model.fields.slice(0, index);
    const candidates = model.rows.filter(row => property(row, field) === value && parents.every(parent => property(row, parent) === property(selected, parent)));
    candidates.sort((a, b) => model.fields.reduce((score, name) => score + Number(property(b, name) === property(selected, name)) - Number(property(a, name) === property(selected, name)), 0));
    if (candidates.length) { setKey(candidates[0].key); setInstanceValues({}); }
  }
  const native = model.native ? model.render([selected], { instanceValues }) : null;
  const html = native ? native.html : (selected.html.includes('#sa-avatar-verified') ? `${model.sprite}\n` : '') + selected.html;
  const preview = componentPreview(model, native ? native.previewHtml || native.html : selected.preview, { interactive: Boolean(native), css: native ? native.css + (model.viewerCss || '') : undefined });
  const instanceProperties = model.instanceProperties?.(selected) || [];
  const controls = <aside className="sa-component-controls" aria-label={`Thuộc tính ${title}`} tabIndex={0}>
      <h3>Thuộc tính</h3>
      {model.fields.map((field, index) => {
        const available = options(field, index);
        if (available.length === 1 && available[0] === '—') return null;
        return <label htmlFor={`${id}-${index}`} key={field}>{field === 'set' ? 'Bộ component' : field}<select id={`${id}-${index}`} value={property(selected, field)} disabled={available.length < 2} onChange={event => choose(field, event.target.value, index)}>{available.map(value => <option key={value} value={value}>{value}</option>)}</select></label>;
      })}
      {instanceProperties.map((field, index) => <label htmlFor={`${id}-instance-${index}`} key={field.name}>{propertyLabel(field.name)}<select id={`${id}-instance-${index}`} value={field.supported === false ? 'unmapped' : String(instanceValues[field.name] ?? field.value)} disabled={field.value === undefined || field.supported === false} onChange={event => setInstanceValues(previous => ({ ...previous, [field.name]: event.target.value === 'true' }))}>{field.supported === false ? <option value="unmapped">Chưa đủ ánh xạ boundary</option> : field.value === undefined ? <option value="undefined">Binding có giá trị khác nhau</option> : <><option value="true">true</option><option value="false">false</option></>}</select></label>)}
      {model.note?.(selected) && <p className="sa-component-caption sa-component-source-note" role="status"><strong>{model.note(selected)}</strong></p>}
      <p className="sa-component-caption">{model.native ? model.controlsCaption : 'Chỉ có tổ hợp trong nguồn. Mẫu đang xem không xác lập default sản phẩm.'}</p>
      {selected.id && <a className="sa-component-caption" href={`https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System?node-id=${selected.id.replace(':', '-')}&m=dev`} target="_blank" rel="noreferrer">Mở thiết kế trong Figma<span className="sr-only"> (tab mới)</span></a>}
    </aside>;
  return <div ref={behavior} className="sa-component-playground" data-component="ComponentPlayground">
    <PlaygroundBox sourceScope={kind} title={`${title} · Mẫu đang xem`} html={html} css={native ? native.css : model.css} js={model.js} previewDoc={preview} previewHeight={model.previewHeight || 190} replay={Boolean(model.replay)} controls={controls} statusText={model.native ? model.playgroundStatus : 'Preview và mã dùng chung source vanilla. State Hover / Focus hiển thị tĩnh để đối chiếu; HTML copy dùng tương tác native.'}/>
    <p className="sa-component-theme-note"><strong>{model.native ? 'Product Light theo D9.' : 'Dark chưa có nguồn.'}</strong> Theme tài liệu không đổi theme sản phẩm.</p>
  </div>;
}

export function ComponentMatrix({ kind, source, title, scopeSet, regionId }) {
  const model = useMemo(() => componentModel(kind, source), [kind, source]);
  const previewDoc = useMemo(() => model.catalog ? '' : componentPreview(model, matrixBody(model), { matrix: true }), [model]);
  if (model.catalog) return <ComponentCatalogMatrix model={model} title={title} scopeSet={scopeSet} regionId={regionId}/>;
  return <div id={`${kind}-matrix`} className="sa-component-matrix">
    <h3>Ma trận biến thể</h3>
    <p className="sa-component-caption">{model.rows.length} mẫu nguồn hiển thị cùng lúc, nhóm theo bộ component và kích cỡ. Cuộn trong ma trận để đối chiếu State và các thuộc tính.</p>
    <iframe title={`Ma trận ${title}`} sandbox="allow-same-origin" srcDoc={previewDoc}/>

  </div>;
}

function exampleModel(model, index) {
  if (model.kind === 'radio') {
    const right = index === 1;
    const entries = model.rows.filter(row => row.set === '_input-radio-button' && row.props.Size === (right ? 'lg' : 'md') && row.props['Flip Radio'] === (right ? 'Right' : 'Left') && row.props.State === 'Default');
    if (!right) entries.push(model.rows.find(row => row.set === '_input-radio-button' && row.props.Size === 'md' && row.props['Flip Radio'] === 'Left' && row.props.State === 'Disable' && row.props.Checked === 'false'));
    const title = right ? 'Chọn phạm vi' : 'Chọn cách trình bày';
    const text = right ? [['Một mục', 'Áp dụng cho mục đang chọn.'], ['Toàn bộ danh sách', 'Áp dụng cho tất cả mục.']] : [['Xem dạng gọn', 'Chỉ hiện thông tin chính.'], ['Xem đầy đủ', 'Hiện thêm thông tin chi tiết.'], ['Tùy chỉnh', 'Chưa khả dụng trong ví dụ này.']];
    // Same source renderer. Only approved example text slots and group identity change.
    const units = entries.map((row, i) => row.html.replaceAll('name="playground-', `name="example-${index}-`).replace(/name="example-[^"]+"/, `name="example-${index}"`).replace('>Title here</span>', `>${escapeHtml(text[i][0])}</span>`).replace('>Insert description right here.</span>', `>${escapeHtml(text[i][1])}</span>`));
    return { title, html: `<fieldset>\n<legend>${title}</legend>\n<div style="display:grid;gap:20px;overflow-x:auto">${units.map(unit => `<div style="padding:4px;min-width:max-content">${unit}</div>`).join('\n')}</div>\n</fieldset>` };
  }
  if (model.kind === 'checkbox') {
    const entries = model.rows.filter(row => row.set === '_input-checkbox' && row.props.Size === 'md' && row.props.State === 'Default' && row.props['Flip Checkbox'] === (index ? 'Right' : 'Left') && !row.props.Indeterminate && !row.props['Count Number']);
    const title = index ? 'Nhãn bên trái' : 'Chọn nhiều mục';
    return { title, html: `<fieldset>\n<legend>${title}</legend>\n<div style="display:grid;gap:20px;overflow-x:auto">${entries.map((row, i) => `<div style="padding:4px;min-width:max-content">${row.html.replace('>Title here</span>', `>${i ? 'Mục thứ hai' : 'Mục thứ nhất'}</span>`).replace('>Insert description right here.</span>', '>Nội dung minh họa cho lựa chọn.</span>')}</div>`).join('\n')}</div>\n</fieldset>` };
  }
  const row = index ? model.rows.find(item => item.set === '_avatar-group' && item.props.Size === 'md') : model.initial;
  return { title: index ? 'Nhóm avatar' : 'Avatar có ảnh', html: `${row.html.includes('#sa-avatar-verified') ? model.sprite : ''}${row.html}` };
}

export function ComponentExamples({ kind, source, title }) {
  const model = useMemo(() => componentModel(kind, source), [kind, source]);
  const behavior = usePreviewBehavior(model.enhance);
  const examples = model.native ? model.examples : [0, 1].map(index => exampleModel(model, index));
  return <div ref={behavior} className="sa-component-examples" data-component="ComponentExamples">{examples.map((example, index) => {
    const rendered = model.native ? model.recipe(example.items) : example;
    const previewBody = rendered.html.replaceAll('src="avatar.png"', 'src="/figma/avatar/avatar.png"');
    return <section key={index} aria-label={example.title}><h4>{example.title}</h4><p className="sa-component-caption">{example.caption || `Ví dụ minh họa bằng source ${title}; text slots được thay cho dễ thử, không mô tả workflow SmartAds đã xác minh.`}</p><CodeSnippetTabs sourceScope={kind} title={example.title} html={rendered.html} css={model.native ? rendered.css : model.css} js={model.js} tabs={['preview', 'html']} additionalCopies={model.native ? model.exampleCopies : []} replay={Boolean(model.replay)} previewDoc={componentPreview(model, previewBody, { interactive: true, css: model.native ? rendered.css + (model.viewerCss || '') : undefined })} previewHeight={model.examplePreviewHeight || (kind === 'radio' ? 290 : 240)} statusText={model.native ? model.exampleStatus : 'HTML copy và Preview cùng markup. Dùng CSS của component và Public Sans; tương tác native trong khung, script tùy chọn không chạy.'}/></section>;
  })}</div>;
}
