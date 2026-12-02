import documents from '../data/docs.generated.json';
import DocsShell from './DocsShell';
import LogoExplorer from './LogoExplorer';
import SmartAdsLogoPreview from './SmartAdsLogoPreview';
import '../styles/logo-reference.css';

export default function LogoReference() {
  const original = documents.find(item => item.id === 'foundation/logo');
  const document = original && { ...original, headings: original.headings.flatMap(heading => heading.id === 'nguon-va-gioi-han' ? [{ id: 'logo-code-preview', text: 'Logo SmartAds · Preview / Code', level: 2 }, heading] : [heading]) };
  if (!document) throw new Error('Missing foundation/logo Markdown source');
  const marker = '<!-- smartads-logo-assets -->';
  const parts = document.html.split(marker);
  if (parts.length !== 2) throw new Error('Missing or duplicated logo gallery marker in Markdown');
  const searchIndex = documents.map(({ id, title, href, description, searchText, icon }) => ({ id, title, href, description, searchText, icon }));

  return <DocsShell document={document} searchIndex={searchIndex}>
    <LogoExplorer />
    <SmartAdsLogoPreview />
    <div className="sa-prose" dangerouslySetInnerHTML={{ __html: parts[0] }} />
    <details className="sa-foundation-source"><summary>Chi tiết nguồn Logo</summary><div className="sa-prose" dangerouslySetInnerHTML={{ __html: parts[1] }} /></details>
  </DocsShell>;
}
