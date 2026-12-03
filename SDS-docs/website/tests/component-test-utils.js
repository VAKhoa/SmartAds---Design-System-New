import { expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { formatCode } from '../src/lib/code-format.js';
import { createFigmaPresentation } from '../src/lib/figma-presentation.js';

const generated = async name => JSON.parse(await readFile(new URL(`../src/data/${name}.generated.json`, import.meta.url), 'utf8'));
const display = createFigmaPresentation(await generated('figma-identifiers'), await generated('figma-code-comments'));
// What the Playground code area shows for a source, and therefore what "Copy code" puts on the clipboard.
export const shown = (code, language, scope) => formatCode(display.code(code.replace(/\r\n/g, '\n'), language, scope), language);

export async function component(page, kind, slug = kind) {
  await page.goto(`/components/${slug}/`);
  return { viewer: page.locator('.sa-component-playground'), frame: page.frameLocator(`#${kind}-matrix iframe`) };
}
export async function fenced(kind, lang) {
  const markdown = await readFile(new URL(`../../content/pages/components/${kind}.md`, import.meta.url), 'utf8');
  return markdown.match(new RegExp('^```' + lang + '\\r?\\n([\\s\\S]*?)\\r?\\n```', 'm'))[1].replace(/\r/g, '');
}
export async function copied(page, viewer, tab) {
  // A heavy page may not be hydrated on the first click; retry until the tab is really selected.
  await expect(async () => {
    await viewer.getByRole('tab', { name: tab, exact: true }).click();
    await expect(viewer.getByRole('tab', { name: tab, exact: true })).toHaveAttribute('aria-selected', 'true', { timeout: 500 });
  }).toPass();
  // The Playground has one "Copy code" button for the open tab; example viewers name each language.
  const single = viewer.getByRole('button', { name: 'Copy code', exact: true });
  await (await single.count() ? single : viewer.getByRole('button', { name: `Sao chép ${tab}`, exact: true })).click();
  await expect(viewer.locator('.sa-code-viewer-notice')).toContainText(`Copied! ${tab}`);
  return (await page.evaluate(() => navigator.clipboard.readText())).replace(/\r\n/g, '\n');
}
