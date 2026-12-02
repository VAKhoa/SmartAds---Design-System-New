// Internal documentation UI. These are not product component deliverables.
import { Children, cloneElement, isValidElement } from 'react';
import { figmaDisplay } from '../lib/figma-display';

function readableChildren(children) {
  return Children.map(children, child => {
    if (typeof child === 'string') return figmaDisplay.text(child);
    if (!isValidElement(child)) return child;
    const props = {};
    for (const name of ['title', 'alt', 'aria-label', 'placeholder']) if (typeof child.props[name] === 'string') props[name] = figmaDisplay.text(child.props[name]);
    const raw = Children.toArray(child.props.children);
    const contents = child.type === 'code' && raw.length === 1 && typeof raw[0] === 'string' && figmaDisplay.isIdentifier(raw[0]) ? figmaDisplay.reference(raw[0]) : readableChildren(child.props.children);
    return cloneElement(child, props, contents);
  });
}
export function SourceDetails({ id, label = 'Variable ID', children, className = '' }) {
  function useful(nodes) {
    return Children.toArray(nodes).some(node => typeof node === 'string' ? Boolean(node.trim()) && !figmaDisplay.isIdentifier(node) : typeof node === 'number' || isValidElement(node) && (node.type === 'a' || useful(node.props.children)));
  }
  if (!useful(children)) return null;
  return <details className={`sa-source-details ${className}`.trim()} data-figma-source={id}>
    <summary>Chi tiết nguồn</summary>
    <div className="sa-source-details-panel">
      {id && <span className="sa-source-details-label">Figma · bản chụp nguồn</span>}
      {readableChildren(children)}
    </div>
  </details>;
}

export function TokenBadge({ name, cssName, className = '' }) {
  return <span className={`sa-token-badge ${className}`.trim()}>
    <code>{name}</code>{cssName && <span>{cssName}</span>}
  </span>;
}
