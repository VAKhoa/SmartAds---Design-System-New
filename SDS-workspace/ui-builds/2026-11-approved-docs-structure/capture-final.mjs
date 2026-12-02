import fs from 'node:fs';import path from 'node:path';import {createRequire} from 'node:module';import {fileURLToPath} from 'node:url';
const task=path.dirname(fileURLToPath(import.meta.url)),root=path.resolve(task,'../../..');const {chromium}=createRequire(path.join(root,'SDS-docs/website/package.json'))('@playwright/test');
const browser=await chromium.launch({channel:'chrome',headless:true}),context=await browser.newContext(),page=await context.newPage();
for(const theme of ['light','dark'])for(const width of [390,320])for(const kind of ['checkbox','radio-button']){
 await context.addInitScript(t=>localStorage.setItem('sds-theme',t),theme);await page.setViewportSize({width,height:1000});await page.goto(`http://127.0.0.1:4321/components/${kind}/`);await page.waitForLoadState('networkidle');
 await page.evaluate(()=>window.scrollTo(0,document.querySelector('.sa-component-playground').getBoundingClientRect().top+scrollY-100));
 await page.locator('.sa-component-playground').frameLocator('iframe').locator('.demo-stage').evaluate(n=>n.scrollLeft=0);
 await page.screenshot({path:path.join(task,`qa-playground-final-${kind}-${width}-${theme}.png`)});
}
await browser.close();console.log('Captured8 final source-origin screenshots');
