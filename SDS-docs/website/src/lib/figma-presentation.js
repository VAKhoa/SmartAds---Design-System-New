// Presentation only. The source dictionaries, Markdown, hrefs and compiler
// inputs retain their original identifiers for provenance and automation.
const escaped = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
export const propertyLabel = value => String(value).replace(/#\d+:\d+(?=$|\s|[,|])/g, '');

export function createFigmaPresentation(registry, commentScopes = {}) {
  const entries = Object.entries(registry);
  const makePattern = keys => keys.length ? new RegExp(`(?<![\\w:])(${keys.map(escaped).sort((a, b) => b.length - a.length).join('|')})(?:\\/\\d{4,})*(?!\\w|:\\w)`, 'g') : null;
  const bareNumber = value => /^\d+:\d+$/.test(value);
  const ambiguous = value => bareNumber(value) || /^[a-f\d]{40}$/i.test(value);
  const pattern = makePattern(entries.filter(([id]) => !ambiguous(id)).map(([id]) => id));
  const names = new Map(entries);
  const encode = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
  const htmlNames = new Map(entries.map(([id, name]) => [encode(id), encode(propertyLabel(name))]));
  const htmlPattern = makePattern([...htmlNames.keys()].filter(id => !ambiguous(id)));
  function replace(value, dictionary, matcher) {
    return String(value).split(/(https?:\/\/[^\s<>"']+)/g).map((part, index) => {
      if (index % 2) return part;
      const readable = matcher ? part.replace(matcher, (_, id) => dictionary.get(id)) : part;
      return readable.replace(/\b(imageHash[\s:=]+)([a-f\d]{40})\b/gi, (whole, field, id) => dictionary.has(id) ? field + dictionary.get(id) : whole);
    }).join('');
  }
  const text = value => replace(value, names, pattern);
  const htmlText = value => replace(value, htmlNames, htmlPattern);
  const reference = value => names.get(String(value).trim()) ?? text(value);
  const sourceContext = /Figma|\b(?:node|frame|variant|component|style|variable|binding|source|page|set|primitive|checkbox|radio|avatar|button)\b|typography\/|color\/|spacing\/|mẫu|bộ|nguồn|đọc|_[a-z]+-/i;
  function mathematical(before, after = '') {
    const prefix = before.replace(/<[^>]+>/g, ' ').slice(-90);
    const suffix = after.replace(/<[^>]+>/g, ' ').slice(0, 32);
    return /(?:tỷ lệ|ratio|aspect|giờ|time|thời gian|khớp\s+Figma|matches?\s+Figma)[\s(:=]*$/i.test(prefix) || /^(?:\s|[):;,])*\b(?:ratio|aspect|time)\b/i.test(suffix) || /(?:tương phản|contrast)[\s(:=]*$/i.test(prefix) && !/kiểm tra\s+(?:tương phản|contrast)[\s(:=]*$/i.test(prefix);
  }
  function referencesHtml(value, typed = false, provenanceTable = false) {
    const source = String(value);
    if (typed) {
      const all = makePattern([...htmlNames.keys()]);
      return source.split(/(<[^>]*>)/g).map((part, index) => index % 2 ? part : replace(part, htmlNames, all)).join('');
    }
    if (!typed && !provenanceTable && !sourceContext.test(source.replace(/<[^>]+>/g, ' '))) return source;
    return source.replace(/<code>([^<]+)<\/code>/g, (whole, id, offset) => {
      if (!htmlNames.has(id) || !typed && mathematical(source.slice(0, offset), source.slice(offset + whole.length))) return whole;
      return `<code>${htmlNames.get(id)}</code>`;
    });
  }
  const aliasNames = new Map();
  const usedAliases = new Map();
  for (const [id, name] of entries) {
    const base = propertyLabel(name).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'figma-source';
    const occurrence = usedAliases.get(base) || 0;
    usedAliases.set(base, occurrence + 1);
    aliasNames.set(id, `${base}${occurrence ? `-${occurrence + 1}` : ''}`);
  }
  function code(value, language = '', scope) {
    let output = String(value || '');
    // These attributes are diagnostics only, never CSS/JS hooks. Other data
    // attributes, real HTML IDs and classes are left intact.
    if (language === 'html') output = output.replace(/\sdata-(?:sa-node|sa-variant|figma-node|variant-id)=("[^"]*"|'[^']*')/g, '');
    // Radio's two exact-source CSS exceptions use data-sa-source selectors.
    // Project that hook consistently across readable HTML/CSS/JS panes,
    // without changing copied source or the preview's internal data.
    output = output.replace(/(data-sa-source\s*=\s*)(["'])([^"']+)\2/g, (whole, prefix, quote, id) => names.has(id) ? `${prefix}${quote}${aliasNames.get(id)}${quote}` : whole);
    if (language === 'html') output = output.replace(/<input\b[^>]*>/g, tag => {
      // Radio's canonical value is its source variant ID. Change the readable
      // pane only, scoped to the known native Radio input; preserve general
      // product values and every real DOM id/name/reference.
      if (!/\bclass=["'][^"']*\bsa-radio__input\b/.test(tag) || !/\btype=["']radio["']/.test(tag)) return tag;
      return tag.replace(/(\bvalue\s*=\s*)(["'])([^"']+)\2/g, (whole, prefix, quote, id) => names.has(id) ? `${prefix}${quote}${aliasNames.get(id)}${quote}` : whole);
    });
    output = output.replace(/<!--[\s\S]*?-->|\/\*[\s\S]*?\*\/|(^|\n)[ \t]*\/\/[^\n]*/g, comment => {
      if (commentScopes[scope]) return commentScopes[scope][comment] ?? text(comment);
      const readable = text(comment);
      if (!sourceContext.test(comment)) return readable;
      const numeric = makePattern(entries.filter(([id]) => bareNumber(id)).map(([id]) => id));
      return numeric ? readable.replace(numeric, (whole, id, offset) => mathematical(readable.slice(0, offset), readable.slice(offset + whole.length)) ? whole : names.get(id)) : readable;
    });
    return output;
  }
  function html(value) {
    const fragment = source => source.split(/(<!--[\s\S]*?-->|<[^>]*>)/g).map((part, index) => {
      if (!(index % 2)) return htmlText(part);
      // Only accessible/readable attributes. href/src/id/data-* are provenance
      // or functional hooks and must never be rewritten by a text projector.
      return part.replace(/\b(title|alt|aria-label|placeholder)=("[^"]*"|'[^']*')/g, (_, name, quoted) => {
        const raw = quoted.slice(1, -1);
        const field = part.includes(`data-figma-node="${raw}"`) || part.includes(`data-figma-source="${raw}"`);
        return `${name}=${quoted[0]}${field && htmlNames.has(raw) ? htmlNames.get(raw) : htmlText(raw)}${quoted[0]}`;
      });
    }).join('');
    // Fenced code has already gone through the language-specific projector.
    // Never run prose replacement over legitimate HTML IDs or CSS values.
    return String(value).split(/(<pre\b[^>]*>[\s\S]*?<\/pre>)/gi).map((part, index) => index % 2 ? part : fragment(part.replace(/(<a\b[^>]*href="https:\/\/(?:www\.)?figma\.com\/[^"\s]+"[^>]*>)([^<]+)(<\/a>)/gi, (whole, open, label, close) => htmlNames.has(label) ? `${open}${htmlNames.get(label)}${close}` : whole).replace(/<(p|li|td|dd)\b[^>]*>[\s\S]*?<\/\1>/gi, block => referencesHtml(block)))).join('');
  }
  function markdown(value) {
    return String(value).split(/(```[^\n]*\n[\s\S]*?\n```)/g).map((part, index) => {
      if (index % 2) return part.replace(/^```([^\n]*)\n([\s\S]*?)\n```$/, (_, language, body) => `\`\`\`${language}\n${code(body, language.trim())}\n\`\`\``);
      return html(part);
    }).join('');
  }
  return { text, html, code, markdown, reference, referencesHtml, isIdentifier: value => names.has(String(value).trim()) };
}
