import { expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';

export async function component(page, kind, slug = kind) {
  await page.goto(`/components/${slug}/`);
  return { viewer: page.locator('.sa-component-playground'), frame: page.frameLocator(`#${kind}-matrix iframe`) };
}
export async function fenced(kind, lang) {
  const markdown = await readFile(new URL(`../../content/pages/components/${kind}.md`, import.meta.url), 'utf8');
  return markdown.match(new RegExp('^```' + lang + '\\r?\\n([\\s\\S]*?)\\r?\\n```', 'm'))[1].replace(/\r/g, '');
}
export async function copied(page, viewer, tab) {
  await viewer.getByRole('tab', { name: tab, exact: true }).click();
  await viewer.getByRole('button', { name: `Sao chép ${tab}`, exact: true }).click();
  await expect(viewer.locator('.sa-code-viewer-notice')).toContainText(`Copied! ${tab}`);
  return (await page.evaluate(() => navigator.clipboard.readText())).replace(/\r\n/g, '\n');
}
