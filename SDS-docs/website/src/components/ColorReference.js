import DocsShell from './DocsShell';
import ColorShowcase from './ColorShowcase';
import PrimitiveScaleGallery from './PrimitiveScaleGallery';
import TokenCatalog from './TokenCatalog';
import catalog from '../data/color.generated.json';

const marker = '<!-- smartads-color-primitives -->';

export default function ColorReference({ document, searchIndex }) {
  document = { ...document, headings: document.headings.flatMap(heading => heading.id === 'danh-muc-alias-trong-snapshot-figma' ? [{ id: 'color-token-catalog', text: 'Tra cứu Color Alias · Light', level: 2 }, heading] : [heading]) };
  const parts = document.html.split(marker);
  if (parts.length !== 2) throw new Error('Missing or duplicated Primitive Color marker in Markdown');

  return <DocsShell document={document} searchIndex={searchIndex}>
    <ColorShowcase />
    <PrimitiveScaleGallery />
    <TokenCatalog id="color-token-catalog" title="Tra cứu Color Alias · Light" showSourceDetails={false} showColorSwatch tokens={catalog.aliases.map(token => ({ id: token.id, name: token.name, cssName: token.cssName, value: token.resolvedValues['Accessible (Light Mode)'], group: token.name.split('/')[0], note: 'Alias · Light · snapshot cập nhật 16/11/2026' }))}/>
    <div className="sa-prose" dangerouslySetInnerHTML={{ __html: parts[0] }} />
    <details className="sa-foundation-source"><summary>Chi tiết dữ liệu Alias & nguồn</summary><div className="sa-prose sa-color-alias-catalog" dangerouslySetInnerHTML={{ __html: parts[1] }} /></details>
  </DocsShell>;
}
