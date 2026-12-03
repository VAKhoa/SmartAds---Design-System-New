// Docs-only code formatting for the Playground: used when code is shown and
// copied. Delivered native files are never rewritten.
const INDENT = '  ';
const LINE = 80;
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const RAW = new Set(['script', 'style', 'pre', 'textarea']);

const HTML_TOKEN = /<!--[\s\S]*?-->|<![^>]*>|<\/[a-zA-Z][^>]*>|<[a-zA-Z](?:"[^"]*"|'[^']*'|[^'">])*>|[^<]+|</g;
const ATTRIBUTE = /[^\s"'=\/>]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?|\//g;

function parseHtml(source) {
  const root = { children: [] };
  const stack = [root];
  const tokens = source.match(HTML_TOKEN) || [];
  for (let index = 0; index < tokens.length; index += 1) {
    const token = tokens[index];
    const parent = stack[stack.length - 1];
    if (token.startsWith('<!')) parent.children.push({ comment: token });
    else if (token.startsWith('</')) {
      const name = token.slice(2, -1).trim().toLowerCase();
      const at = stack.findLastIndex(node => node.name?.toLowerCase() === name);
      if (at > 0) stack.length = at;
    } else if (/^<[a-zA-Z]/.test(token)) {
      const [, name, rest] = token.match(/^<([^\s/>]+)([\s\S]*)>$/);
      const selfClosing = /\/\s*$/.test(rest);
      const attributes = (rest.replace(/\/\s*$/, '').match(ATTRIBUTE) || []).filter(item => item !== '/');
      const node = { name, attributes, selfClosing, spaced: /\s\/\s*$/.test(rest), children: [] };
      parent.children.push(node);
      const lower = name.toLowerCase();
      if (RAW.has(lower)) {
        let raw = '';
        while (index + 1 < tokens.length && tokens[index + 1].toLowerCase() !== `</${lower}>`) raw += tokens[++index];
        node.raw = raw;
        index += 1;
      } else if (!selfClosing && !VOID.has(lower)) stack.push(node);
    } else parent.children.push({ text: token });
  }
  return root.children;
}

function openTag(node, depth) {
  const pad = INDENT.repeat(depth);
  // A self-closing tag keeps its authored form, with or without the space.
  const close = node.spaced ? ' />' : '/>';
  const end = node.selfClosing ? close : '>';
  const single = `<${[node.name, ...node.attributes].join(' ')}${end}`;
  if (pad.length + single.length <= LINE || node.attributes.length < 2) return single;
  return `<${node.name}\n${node.attributes.map(item => `${pad}${INDENT}${item}`).join('\n')}${node.selfClosing ? close : '>'}`;
}

const hasText = node => node.children.some(child => child.text !== undefined && child.text.trim());

// Text content keeps its own spacing: an element that mixes text and elements
// stays inline, so formatting never adds or removes a visible space.
function inline(node, depth) {
  if (node.text !== undefined) return node.text.replace(/\s*\n\s*/g, ' ');
  if (node.comment) return node.comment;
  const open = openTag(node, depth);
  if (node.raw !== undefined) return `${open}${node.raw}</${node.name}>`;
  if (node.selfClosing || VOID.has(node.name.toLowerCase())) return open;
  return `${open}${node.children.map(child => inline(child, depth)).join('')}</${node.name}>`;
}

function block(node, depth) {
  const pad = INDENT.repeat(depth);
  if (node.text !== undefined) return node.text.trim() ? `${pad}${node.text.trim().replace(/\s*\n\s*/g, ' ')}` : '';
  if (node.comment) return `${pad}${node.comment}`;
  const elements = node.children.filter(child => child.text === undefined);
  if (node.raw !== undefined || !elements.length || hasText(node)) return `${pad}${inline(node, depth)}`;
  const children = node.children.map(child => block(child, depth + 1)).filter(Boolean);
  return `${pad}${openTag(node, depth)}\n${children.join('\n')}\n${pad}</${node.name}>`;
}

export function formatHtml(source) {
  return parseHtml(String(source).replace(/\r\n/g, '\n')).map(node => block(node, 0)).filter(Boolean).join('\n');
}

export function formatCss(source) {
  const text = String(source).replace(/\r\n/g, '\n');
  const lines = [];
  let depth = 0;
  let buffer = '';
  let parens = 0;
  const push = line => lines.push(`${INDENT.repeat(depth)}${line}`);
  const blank = () => { if (lines.length && lines[lines.length - 1] !== '' && !lines[lines.length - 1].endsWith('{')) lines.push(''); };
  const clean = value => value.trim().replace(/\s*\n\s*/g, ' ');
  const declaration = value => {
    const content = clean(value);
    if (!content) return;
    const match = content.match(/^(--[\w-]+|[a-zA-Z-]+)\s*:\s*([\s\S]*)$/);
    push(match ? `${match[1]}: ${match[2]};` : `${content};`);
  };
  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    if (char === '/' && text[index + 1] === '*') {
      const end = text.indexOf('*/', index + 2);
      const comment = text.slice(index, end < 0 ? text.length : end + 2);
      index += comment.length - 1;
      if (buffer.trim()) buffer += comment;
      else {
        // A comment written after a declaration stays on that line.
        const sameLine = !buffer.includes('\n') && lines.length && lines[lines.length - 1].endsWith(';');
        if (sameLine) lines[lines.length - 1] += ` ${comment}`;
        else { if (/\n[ \t]*\n/.test(buffer)) blank(); push(comment); }
        buffer = '';
      }
      continue;
    }
    if (char === '"' || char === "'") {
      let end = index + 1;
      while (end < text.length && text[end] !== char) end += text[end] === '\\' ? 2 : 1;
      buffer += text.slice(index, end + 1);
      index = end;
      continue;
    }
    if (char === '(') parens += 1;
    if (char === ')') parens -= 1;
    if (parens === 0 && char === '{') {
      if (depth === 0 && lines.length && lines[lines.length - 1].endsWith('}')) blank();
      const selector = buffer.trim();
      // Selector lists keep one selector per line when they were authored so.
      push(`${selector.split('\n').map(part => part.trim()).filter(Boolean).join(`\n${INDENT.repeat(depth)}`)} {`);
      depth += 1;
      buffer = '';
    } else if (parens === 0 && char === ';') {
      if (depth === 0) push(`${clean(buffer)};`);
      else declaration(buffer);
      buffer = '';
    } else if (parens === 0 && char === '}') {
      declaration(buffer);
      depth = Math.max(0, depth - 1);
      push('}');
      buffer = '';
    } else buffer += char;
  }
  if (buffer.trim()) push(buffer.trim());
  return lines.join('\n');
}

export function formatCode(value, language) {
  if (language === 'html') return formatHtml(value);
  if (language === 'css') return formatCss(value);
  return String(value);
}
