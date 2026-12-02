import documents from '../data/docs.generated.json';
import DocsShell from './DocsShell';
import IconConnectionGuide from './IconConnectionGuide';
import IconExplorer from './IconExplorer';
import '../styles/icon-reference.css';

export default function IconReference() {
  const document = documents.find(item => item.id === 'foundation/icons');
  if (!document) throw new Error('Missing foundation/icons Markdown source');
  const parts = document.html.split(/<!-- (smartads-icon-connection|smartads-icon-catalog) -->/);
  if (!parts.includes('smartads-icon-connection') || !parts.includes('smartads-icon-catalog')) throw new Error('Missing Icons visual markers');
  const searchIndex = documents.map(({ id, title, href, description, searchText, icon }) => ({ id, title, href, description, searchText, icon }));

  return <DocsShell document={document} searchIndex={searchIndex}>
    {parts.map((part, index) => part === 'smartads-icon-connection' ? <IconConnectionGuide key={part}/> : part === 'smartads-icon-catalog' ? <IconExplorer key={part}/> : <div key={index} className="sa-prose" dangerouslySetInnerHTML={{ __html: part }}/>) }
  </DocsShell>;
}
