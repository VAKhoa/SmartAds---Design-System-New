import { createRequire } from 'node:module';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
const require = createRequire(new URL('../../../../SDS-docs/website/package.json', import.meta.url));
const { chromium } = require('@playwright/test');
await mkdir(new URL('./shots/', import.meta.url), { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const page = await browser.newPage({ viewport: { width: 748, height: 966 } });
const report = { at: new Date().toISOString(), viewport: [748,966], cases: [], errors: [] };
page.on('pageerror', error => report.errors.push(String(error)));
await page.goto('http://127.0.0.1:4321/components/button/');
for (const [name, selector] of [['playground', '.sa-component-playground'], ['example', '.sa-component-examples .sa-code-viewer']]) {
  const viewer = page.locator(selector).first(), iframe = viewer.locator('iframe'), frame = viewer.frameLocator('iframe');
  const button = frame.locator('button.sa-button').first();
  await iframe.scrollIntoViewIfNeeded(); await page.mouse.move(0, 0);
  const initialHandle = await button.elementHandle();
  const row = { name, steps: [] };
  async function capture(action) {
    row.steps.push({ action, sameRoot: await initialHandle.evaluate(node => node === document.querySelector('button.sa-button')), metrics: await frame.locator('body').evaluate(body => ({
      buttons: body.querySelectorAll('button.sa-button').length,
      roots: [...body.querySelectorAll('button.sa-button')].map(root => { const rect=root.getBoundingClientRect(); return {name:root.getAttribute('aria-label'),width:rect.width,height:rect.height,frames:[...root.querySelectorAll(':scope>.sa-button-frame')].map(face=>{const r=face.getBoundingClientRect();return {state:face.dataset.saState,display:getComputedStyle(face).display,width:r.width,height:r.height};}), visibleTexts:[...root.querySelectorAll('.sa-button-node')].filter(node=>node.textContent.trim() && !node.children.length && node.getBoundingClientRect().width>0).map(node=>({text:node.textContent,width:node.getBoundingClientRect().width})),};}),
    })) });
    if (['rest','hover','down','keyboard-space-down'].includes(action)) await iframe.screenshot({ path: new URL(`./shots/before-${name}-${action}.png`,import.meta.url).pathname.replace(/^\//,'') });
  }
  await capture('rest'); await button.hover(); await capture('hover');
  await page.mouse.down(); await capture('down'); await page.mouse.up(); await capture('up');
  await page.mouse.move(0,0); await capture('leave'); await button.focus(); await capture('keyboard-focus');
  await page.keyboard.down('Space'); await capture('keyboard-space-down'); await page.keyboard.up('Space'); await capture('keyboard-space-up');
  await page.keyboard.press('Enter'); await capture('keyboard-enter');
  report.cases.push(row);
}
report.rules = await page.locator('.sa-component-examples .sa-code-viewer').first().frameLocator('iframe').locator('head').evaluate(head=>[...head.querySelectorAll('style')].map(style=>style.textContent).join('\n').split('\n').filter(line=>line.includes('sa-button-frame') || line.includes('data-sa-states')));
const moduleBytes = await readFile(new URL('../../../../SDS-docs/website/src/lib/button-component.js',import.meta.url));
report.moduleSha256 = createHash('sha256').update(moduleBytes).digest('hex');
await browser.close();
await writeFile(new URL('./dynamic-before.json',import.meta.url),JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report.cases.map(row=>({name:row.name,steps:row.steps.map(step=>({action:step.action,sameRoot:step.sameRoot,roots:step.metrics.roots.map(root=>({name:root.name,width:root.width,height:root.height,visible:root.frames.filter(face=>face.width>0).map(face=>face.state)}))}))})),null,2));
