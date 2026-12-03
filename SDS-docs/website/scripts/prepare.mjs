import { updateSiteInfo } from './site-info.mjs';
import './generate-mingcute-catalog.mjs';
import './prepare-date-picker.mjs';
import { renderToStaticMarkup } from 'react-dom/server';
import Icon from '../src/components/Icon.js';
import { readFileSync, writeFileSync, mkdirSync, existsSync, rmSync } from 'node:fs';
import matter from 'gray-matter';
import { Marked } from 'marked';
import { generateTheme } from './generate-theme.mjs';
import { cssVarName } from '../../scripts/css-name.mjs';
import { navigation, plannedNavigation } from '../src/lib/navigation.js';
import { aiSourceFiles } from '../src/data/ai-source-files.js';
import { figmaResourcePage } from '../src/lib/figma-resources.js';
import { resolveSidebarTag } from '../src/lib/sidebar-tags.js';
import { presentation } from './figma-presentation.mjs';
import { dirname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

generateTheme();
const output = new URL('../src/data/', import.meta.url);
mkdirSync(output, { recursive: true });
const colorPrimitives = JSON.parse(readFileSync(new URL('../../variable-figma-export/variables.primitives.json', import.meta.url), 'utf8'));
const colorAliases = JSON.parse(readFileSync(new URL('../../variable-figma-export/variables.alias.json', import.meta.url), 'utf8'));
const { prefix: colorPrefix } = JSON.parse(readFileSync(new URL('../../ds.config.json', import.meta.url), 'utf8'));
const colorCatalog = {
  primitives: colorPrimitives.variables.filter(item => item.type === 'COLOR').map(({ id, name, resolvedValues }) => ({ id, name, cssName: cssVarName(colorPrefix, name), resolvedValues })),
  aliases: colorAliases.variables.filter(item => item.type === 'COLOR').map(({ id, name, values, resolvedValues }) => ({ id, name, cssName: cssVarName(colorPrefix, name), values, resolvedValues })),
};
writeFileSync(new URL('color.generated.json', output), JSON.stringify(colorCatalog) + '\n');
const publicDirectory = resolve(fileURLToPath(new URL('../public/', import.meta.url)));
const sourceDirectory = resolve(publicDirectory, 'source');
if (!sourceDirectory.startsWith(publicDirectory + sep)) throw new Error('Unsafe generated source directory');
rmSync(sourceDirectory, { recursive: true, force: true });

const icon = (name, size = 16) => renderToStaticMarkup(Icon({ name, size }));
const clean = (text) => text.replace(/<[^>]*>/g, ' ').replace(/[`*_#]/g, '').replace(/\s+/g, ' ').trim();
const slugify = (text) => clean(text).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const plannedItems = plannedNavigation.flatMap(group => group.items).filter(item =>
  existsSync(new URL(`../../content/pages/${item.file}`, import.meta.url))
);
const documents = [...navigation, ...plannedItems, figmaResourcePage].map(item => {
  const source = readFileSync(new URL(`../../content/pages/${item.file}`, import.meta.url), 'utf8');
  const { data, content } = matter(source);
  for (const key of ['title', 'description', 'section', 'updated', 'status', 'sources']) {
    if (!data[key]) throw new Error(`Missing ${key} in ${item.file}`);
  }
  if (item.section && data.section !== item.section) throw new Error(`Expected section ${item.section} in ${item.file}`);
  if (!['draft', 'in-review', 'beta', 'stable'].includes(data.status)) throw new Error(`Invalid status: ${item.file}`);
  // `tag` (tùy chọn) là tag trạng thái ở sidebar, khác `status` ở tiêu đề trang. Thiếu thì mặc định In Review.
  const tag = resolveSidebarTag(data.tag, item.file);
  const headings = [];
  const ids = new Map();
  const parser = new Marked({
    gfm: true,
    renderer: {
      heading({ tokens, depth, text }) {
        const base = slugify(presentation.text(text));
        const count = ids.get(base) || 0;
        ids.set(base, count + 1);
        const id = count ? `${base}-${count}` : base;
        if (depth === 2) headings.push({ id, text: clean(presentation.text(text)) });
        return `<h${depth} id="${id}">${this.parser.parseInline(tokens)}<a class="sa-heading-anchor" href="#${id}" aria-label="Liên kết đến phần này">${icon('link', 14)}</a></h${depth}>`;
      },
      table(token) { return `<div class="sa-table-scroll" tabindex="0" role="region" aria-label="Bảng thông tin">${tableHtml(this, token)}</div>`; },
      code({ text, lang }) {
        const readable = presentation.code(text, lang || '');
        const escaped = readable.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
        return `<pre><code${lang ? ` class="language-${lang}"` : ''}>${escaped}\n</code></pre>`;
      },
    },
  });
  // Content is authored in this repository, never supplied by visitors.
  const html = presentation.html(parser.parse(content)
    .replace(/<span data-icon="([a-z-]+)" aria-hidden="true"><\/span>/g, (_, name) => '<span aria-hidden="true">' + icon(name) + '</span>')
    .replace(/(<a class="sa-entry"[^>]*>)/g, '$1' + renderToStaticMarkup(Icon({ name: 'arrow', size: 16, className: 'sa-entry-icon' }))));

  const sourceHref = `/source/docs/${item.file}`;
  const sourceTarget = new URL(`../public${sourceHref}`, import.meta.url);
  mkdirSync(dirname(fileURLToPath(sourceTarget)), { recursive: true });
  writeFileSync(sourceTarget, source);
  const primitiveSearch = item.id === 'foundation/colors'
    ? colorCatalog.primitives.flatMap(({ name, cssName, resolvedValues }) => [name, cssName, resolvedValues.Value]).join(' ')
    : '';
  return { ...item, ...data, title: presentation.text(data.title), description: presentation.text(data.description), sources: data.sources.map(source => ({ ...source, label: presentation.text(source.label) })), tag, sourceHref, html, headings, markdown: `# ${data.title}\n\n${content}`, publicMarkdown: presentation.markdown(`# ${data.title}\n\n${content}`), searchText: clean(`${html} ${primitiveSearch}`) };
});

for (const file of aiSourceFiles) {
  const source = readFileSync(new URL(`../../../${file.path}`, import.meta.url), 'utf8');
  const target = new URL(`../public${file.href}`, import.meta.url);
  mkdirSync(dirname(fileURLToPath(target)), { recursive: true });
  writeFileSync(target, source);
}

function tableHtml(renderer, token) {
  const tokenColumn = /^(Token|Variable Figma|Figma variable)/i.test(clean(renderer.parser.parseInline(token.header[0]?.tokens || [])));
  const sourceColumns = new Set(token.header.flatMap((cell, index) => {
    const label = clean(renderer.parser.parseInline(cell.tokens));
    return /\b(?:ID|Node)\b|(?:^|\/)\s*frame(?:\s|$)/i.test(label) && !/tỷ lệ|ratio|aspect|time|giờ/i.test(label) ? [index] : [];
  }));
  const row = (cells, tag) => '<tr>' + cells.map((cell, index) => {
    const rendered = renderer.parser.parseInline(cell.tokens);
    const headerLabel = clean(renderer.parser.parseInline(token.header[index]?.tokens || []));
    const provenance = tag === 'td' && sourceColumns.size > 0 && !/tỷ lệ|ratio|aspect|time|giờ/i.test(headerLabel);
    const value = presentation.html(presentation.referencesHtml(rendered, tag === 'td' && sourceColumns.has(index), provenance));
    if (tag === 'td' && tokenColumn && index === 0) {
      const match = value.match(/^<code>([a-zA-Z0-9 /_.()%-]+)<\/code>$/);
      if (match && match[1].includes('/')) {
        return `<td><span class="sa-token-badge"><code>${match[1]}</code><span>${cssVarName('sa', match[1])}</span></span></td>`;
      }
    }
    if (tag === 'th' && sourceColumns.has(index)) return '<th scope="col">Nguồn</th>';
    if (tag === 'td' && sourceColumns.has(index)) {
      return `<td><details class="sa-source-details"><summary>Chi tiết nguồn</summary><div class="sa-source-details-panel">${value}</div></details></td>`;
    }
    return `<${tag}${tag === 'th' ? ' scope="col"' : ''}>${value}</${tag}>`;
  }).join('') + '</tr>';
  return `<table><thead>${row(token.header, 'th')}</thead><tbody>${token.rows.map(cells => row(cells, 'td')).join('')}</tbody></table>`;
}

writeFileSync(new URL('docs.generated.json', output), JSON.stringify(documents, null, 2) + '\n');
// Bản nhỏ cho sidebar (client component): chỉ tab đã có bài mới có mục; tab chưa có bài không có tag.
writeFileSync(new URL('sidebar-tags.generated.json', output), JSON.stringify(Object.fromEntries(documents.map(doc => [doc.id, doc.tag])), null, 2) + '\n');
console.log(`Prepared ${documents.length} documentation pages and the Figma theme.`);


updateSiteInfo();
