import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { formatCode, formatCss, formatHtml } from '../src/lib/code-format.js';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const fences = (slug, language) => [...read(`../content/pages/components/${slug}.md`).matchAll(new RegExp('^```' + language + '\\n([\\s\\S]*?)\\n```', 'gm'))].map(match => match[1]);
const NATIVE = ['alert/native/alert', 'alert/native/button-slot', 'button-group/native/button-group', 'button-group/native/button-slot'];
const css = [...NATIVE.map(name => read(`src/lib/${name}.css`)), read('src/lib/date-picker/native/date-picker.css'), ...fences('avatar', 'css'), ...fences('checkbox', 'css')];
const html = [...NATIVE.map(name => read(`src/lib/${name}.html`)), ...fences('avatar', 'html'), ...fences('checkbox', 'html')];

test('formats one child element per line with two-space indentation and one declaration per line', () => {
  expect(formatHtml('<div class="a"><button type="button"><span>Go</span></button><p>Text <strong>x</strong>.</p></div>')).toBe('<div class="a">\n  <button type="button">\n    <span>Go</span>\n  </button>\n  <p>Text <strong>x</strong>.</p>\n</div>');
  expect(formatHtml('<button type="button" class="sa-button sa-button--secondary-tinted sa-button--xs" data-sa-toast-dismiss>x</button>')).toBe('<button\n  type="button"\n  class="sa-button sa-button--secondary-tinted sa-button--xs"\n  data-sa-toast-dismiss>x</button>');
  expect(formatCss('.a { color:red; content: ";}" } .b{margin:0}')).toBe('.a {\n  color: red;\n  content: ";}";\n}\n\n.b {\n  margin: 0;\n}');
  expect(formatCode('const a = 1;  // kept', 'js')).toBe('const a = 1;  // kept');
});

test('formatting real component sources is stable and changes neither the DOM nor the CSS rules', async ({ page }) => {
  expect(css.length).toBeGreaterThan(4);
  expect(html.length).toBeGreaterThan(3);
  await page.goto('/404/');
  for (const [index, source] of css.entries()) {
    const formatted = formatCss(source);
    expect(formatCss(formatted), `css ${index} stable`).toBe(formatted);
    const [before, after] = await page.evaluate(values => values.map(value => { const sheet = new CSSStyleSheet(); sheet.replaceSync(value); return [...sheet.cssRules].map(rule => rule.cssText.replace(/\s+/g, ' ')); }), [source, formatted]);
    expect(before.length, `css ${index}`).toBeGreaterThan(0);
    expect(after, `css ${index}`).toEqual(before);
  }
  for (const [index, source] of html.entries()) {
    const formatted = formatHtml(source);
    expect(formatHtml(formatted), `html ${index} stable`).toBe(formatted);
    const [before, after] = await page.evaluate(values => values.map(value => {
      const root = document.createElement('template');
      root.innerHTML = value;
      const walk = node => node.nodeType === 3 ? node.textContent.replace(/\s+/g, ' ').trim() : node.nodeType === 8 ? '' : [node.nodeName, [...(node.attributes || [])].map(attribute => [attribute.name, attribute.value]), [...(node.content || node).childNodes].map(walk).filter(item => item !== '')];
      return JSON.stringify(walk(root));
    }), [source, formatted]);
    expect(after, `html ${index}`).toBe(before);
  }
});
