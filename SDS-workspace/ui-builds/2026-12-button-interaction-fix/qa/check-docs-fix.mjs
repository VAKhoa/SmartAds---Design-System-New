import {createRequire} from 'node:module';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {createButtonRenderer,renderButtonRecipe} from '../../../../SDS-docs/website/src/lib/button-component.js';
const require=createRequire(new URL('../../../../SDS-docs/website/package.json',import.meta.url));
const {chromium,expect}=require('@playwright/test');
const source=JSON.parse(await readFile(new URL('../../../../SDS-docs/website/src/data/button-source.json',import.meta.url),'utf8'));
const overlay=JSON.parse(await readFile(new URL('../source/button-recipes.json',import.meta.url),'utf8'));
const renderer=createButtonRenderer(source), normalize=value=>value.replace(/\r\n/g,'\n'), cssEq=value=>normalize(value).replace(/(?<![\w-])-?\d+\.\d+(?:e[+-]?\d+)?/gi,v=>String(Number(Number(v).toPrecision(14))));
await mkdir(new URL('./shots/',import.meta.url),{recursive:true});
const browser=await chromium.launch({channel:'chrome',headless:true}),context=await browser.newContext({viewport:{width:748,height:966},permissions:['clipboard-read','clipboard-write']}),page=await context.newPage();
const checks=[],errors=[],failedRequests=[];page.on('pageerror',error=>errors.push(String(error)));page.on('requestfailed',request=>failedRequests.push({url:request.url(),error:request.failure()}));
async function simpleSnapshot(root){return root.evaluate(button=>{const rect=button.getBoundingClientRect();return {width:rect.width,height:rect.height,content:button.querySelectorAll(':scope>.sa-button-content').length,frames:button.querySelectorAll('.sa-button-frame').length,domNodes:button.querySelectorAll('*').length,texts:[...button.querySelectorAll('.sa-button-node')].filter(node=>!node.children.length&&node.textContent.trim()).map(node=>node.textContent.trim()),background:getComputedStyle(button.querySelector('.sa-button-node')).backgroundColor};});}
async function sequence(viewer,label){
 const root=viewer.frameLocator('iframe').locator('button.sa-button').first();await root.scrollIntoViewIfNeeded();await page.mouse.move(0,0);
 const handle=await root.elementHandle(),original=await simpleSnapshot(root),steps=[];
 async function capture(action){const actual=await simpleSnapshot(root);expect(actual.content).toBe(1);expect(actual.frames).toBe(0);expect(actual.domNodes).toBe(original.domNodes);expect(actual.texts).toHaveLength(original.texts.length);expect(await handle.evaluate(node=>node===node.ownerDocument.querySelector('button.sa-button'))).toBe(true);expect(Math.abs(actual.width-original.width)).toBeLessThanOrEqual(1);expect(Math.abs(actual.height-original.height)).toBeLessThanOrEqual(1);steps.push({action,...actual});}
 await capture('rest');await root.hover();await capture('hover');await page.mouse.down();await capture('down');await page.mouse.up();await capture('up');await page.mouse.move(0,0);await capture('leave');
 await root.focus();await page.keyboard.press('Shift');await root.hover();await page.keyboard.down('Space');await capture('focus+hover+Space-down');await page.keyboard.up('Space');await capture('Space-up');await page.keyboard.press('Enter');await capture('Enter');await page.mouse.move(0,0);
 return {label,steps};
}
try{
 for(const width of [748,320,390,1440])for(const theme of ['light','dark']){
  await page.setViewportSize({width,height:966});await page.goto('http://127.0.0.1:4321/components/button/');
  if(await page.locator('html').getAttribute('data-theme')!==theme)await page.getByRole('button',{name:theme==='dark'?'Chuyển giao diện tối':'Chuyển giao diện sáng',exact:true}).click();
  for(const frame of page.frames())await frame.evaluate(()=>document.fonts.ready);
  const metrics=await page.evaluate(()=>({width:innerWidth,documentWidth:document.documentElement.scrollWidth,source:document.querySelector('.sa-title-block')?.nextElementSibling?.classList.contains('sa-ai-files'),sourceHref:document.querySelector('#main-content>.sa-ai-files a')?.getAttribute('href'),catalogCount:document.querySelector('#button-matrix')?.dataset.sourceCount,toc:(()=>{const node=document.querySelector('.sa-page-toc');return node?{visible:getComputedStyle(node).display!=='none'&&!!node.getClientRects().length,inBody:!!node.closest('#main-content')}:null;})(),frames:[...document.querySelectorAll('#main-content iframe')].map(frame=>({background:getComputedStyle(frame.contentDocument.body).backgroundColor,scheme:getComputedStyle(frame.contentDocument.documentElement).colorScheme}))}));
  expect(metrics.documentWidth).toBeLessThanOrEqual(width);expect(metrics.source).toBe(true);expect(metrics.sourceHref).toBe('/source/docs/components/button.md');expect(metrics.catalogCount).toBe('3045');expect(!!metrics.toc?.visible).toBe(width>=1280);expect(metrics.toc?.inBody).toBe(false);expect(metrics.frames.every(row=>row.background==='rgb(255, 255, 255)'&&row.scheme==='light')).toBe(true);
  const dynamics=[];dynamics.push(await sequence(page.locator('.sa-component-playground'),'Playground'));dynamics.push(await sequence(page.locator('.sa-component-examples .sa-code-viewer').first(),'Lưu/Hủy'));dynamics.push(await sequence(page.locator('.sa-component-examples .sa-code-viewer').nth(1),'Icon-only'));
  for(const selector of ['.sa-guideline-do','.sa-guideline-dont']){const card=page.locator(selector);await expect(card.frameLocator('iframe').locator('body')).toContainText('Trong biểu mẫu chỉnh sửa');await card.scrollIntoViewIfNeeded();await card.screenshot({path:fileURLToPath(new URL(`./shots/${selector.slice(1)}-${width}-${theme}.png`,import.meta.url))});}
  await expect(page.locator('.sa-guideline-do')).toContainText('Lưu thay đổi');await expect(page.locator('.sa-guideline-dont')).toContainText('OK');
  await expect(page.locator('.sa-component-examples').first()).toContainText('Biểu mẫu chỉnh sửa');
  for(const viewer of await page.locator('.sa-component-examples .sa-code-viewer').all()){await viewer.getByRole('tab',{name:'HTML',exact:true}).click();const copy=viewer.getByRole('button',{name:'Sao chép CSS',exact:true});await copy.scrollIntoViewIfNeeded();const rect=await copy.boundingBox();expect(rect.x>=0&&rect.x+rect.width<=width).toBe(true);}
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  await page.locator('.sa-component-examples').scrollIntoViewIfNeeded();await page.screenshot({path:fileURLToPath(new URL(`./shots/examples-html-${width}-${theme}.png`,import.meta.url))});
  checks.push({name:`${width}/${theme}`,pass:true,metrics,dynamics});
 }
 await page.setViewportSize({width:748,height:966});await page.goto('http://127.0.0.1:4321/components/button/');
 for(let index=0;index<overlay.examples.length;index++){
  const viewer=page.locator('.sa-component-examples .sa-code-viewer').nth(index),expected=renderButtonRecipe(renderer,overlay.examples[index].items);
  const cssAction=viewer.getByRole('button',{name:'Sao chép CSS',exact:true});await cssAction.focus();await page.keyboard.press('Enter');await expect(viewer.locator('.sa-code-viewer-notice')).toContainText('Copied! CSS');expect(cssEq(await page.evaluate(()=>navigator.clipboard.readText()))).toBe(cssEq(expected.css));
  expect(cssEq(await viewer.frameLocator('iframe').locator('head style').last().textContent())).toBe(cssEq(expected.css));await viewer.getByRole('tab',{name:'HTML',exact:true}).click();await viewer.getByRole('button',{name:'Sao chép HTML',exact:true}).click();expect(normalize(await page.evaluate(()=>navigator.clipboard.readText()))).toBe(expected.html);expect(expected.html.includes('sa-button-frame')).toBe(false);checks.push({name:`example${index+1} actual clipboard/preview canonical parity`,pass:true});
 }
 const catalog=page.locator('#button-matrix'),frame=catalog.frameLocator('iframe'),staticButton=frame.locator('button.sa-button').first();await staticButton.scrollIntoViewIfNeeded();await page.mouse.move(0,0);const before=await simpleSnapshot(staticButton);await staticButton.hover({force:true});await page.mouse.down();const during=await simpleSnapshot(staticButton);await page.mouse.up();expect(during).toEqual(before);expect(await frame.locator('[data-variant-id]').count()).toBeLessThanOrEqual(24);checks.push({name:'Source catalog inert representative remains static at pointer bounds;3045 source count/paging24 preserved',pass:true});
 expect(errors).toHaveLength(0);expect(failedRequests).toHaveLength(0);
}catch(error){checks.push({name:'docs targeted assertion',pass:false,error:error.stack});}
finally{await browser.close();const result={at:new Date().toISOString(),verdict:checks.every(row=>row.pass)&&!errors.length&&!failedRequests.length?'PASS':'FAIL',checks,errors,failedRequests,scope:'Eight feedback/mobile/desktop Light/Dark cases; actual mouse/key content-count regression; contextual examples/guidelines; source catalog sample and clipboard parity'};await writeFile(new URL('./docs-fix.json',import.meta.url),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify({verdict:result.verdict,checks:checks.map(({name,pass,error})=>({name,pass,error})),errors,failedRequests},null,2));}
