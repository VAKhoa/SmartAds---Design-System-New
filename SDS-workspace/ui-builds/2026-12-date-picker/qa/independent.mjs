import { chromium } from '../../../../SDS-docs/website/node_modules/playwright-core/index.mjs';
import fs from 'node:fs';
const browser=await chromium.launch({channel:'chrome',headless:true});
const page=await browser.newPage(); const results=[]; const errors=[];
page.on('pageerror',e=>errors.push(e.message));
const check=(name,ok,data)=>{results.push({name,ok,data});if(!ok)throw new Error(name+': '+JSON.stringify(data));};
const base='http://127.0.0.1:4397';
try {
for(const theme of ['light','dark'])for(const width of [1440,768,390,320]){
 await page.setViewportSize({width,height:950});await page.goto(base+'/components/date-picker/');
 await page.evaluate(t=>localStorage.setItem('sds-theme',t),theme);await page.reload();
 check('theme '+width+theme,await page.locator('html').getAttribute('data-theme')===theme);
 check('no page overflow '+width+theme,await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 check('source position '+width+theme,await page.locator('.sa-title-block').evaluate(e=>e.nextElementSibling.classList.contains('sa-ai-files')));
 await page.locator('details').evaluateAll(es=>es.forEach(e=>e.open=true));
 const bad=await page.locator('#main-content').evaluate(e=>[e.innerText,...Array.from(e.querySelectorAll('[title],[aria-label]')).flatMap(x=>[x.title,x.getAttribute('aria-label')||''])].filter(s=>/\b\d{3,}:\d+|VariableID:|StyleID:/.test(s)));
 check('ID free '+width+theme,bad.length===0,bad);
 const frame=page.locator('.sa-component-playground').frameLocator('iframe');
 await frame.locator('.sa-date-picker__trigger').click();
 const bounds=await frame.locator('.sa-calendar-panel').evaluate(e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,vw:innerWidth,vh:innerHeight,sw:document.documentElement.scrollWidth,sh:document.documentElement.scrollHeight};});
 const stage=await frame.locator('.demo-stage').evaluate(e=>{e.scrollLeft=e.scrollWidth;const r=e.getBoundingClientRect();const a=e.querySelector('[data-sa-apply]').getBoundingClientRect();return {client:e.clientWidth,scroll:e.scrollWidth,left:e.scrollLeft,right:r.right,actionRight:a.right,actionLeft:a.left};});
 check('overlay reachable '+width+theme,stage.actionRight<=stage.right+1&&stage.actionLeft>=0,{bounds,stage});
 check('product Light '+width+theme,await frame.locator('.sa-calendar-panel').evaluate(e=>getComputedStyle(e).backgroundColor)==='rgb(255, 255, 255)');
 if(width===320||width===1440)await page.screenshot({path:decodeURIComponent(new URL(`./${width}-${theme}.png`,import.meta.url).pathname).replace(/^\/([A-Z]:)/,'$1'),fullPage:false});
 results.push({name:'overlay bounds '+width+theme,ok:true,data:bounds});
}
await page.goto(base+'/date-picker/');const p=page.locator('[data-sa-date-picker]').first();const t=p.locator('.sa-date-picker__trigger');
await t.focus();await t.press('ArrowDown');await page.keyboard.press('Home');
check('Home Sunday focus',await p.locator('[data-sa-date="2024-10-27"]').evaluate(e=>e===document.activeElement));
await page.keyboard.press('End');check('End Saturday focus',await p.locator('[data-sa-date="2024-11-02"]').evaluate(e=>e===document.activeElement));
await page.keyboard.press('Escape');check('Escape focus return',await t.evaluate(e=>e===document.activeElement));
check('no browser errors',errors.length===0,errors);
}catch(e){results.push({name:'exception',ok:false,error:String(e)});}finally{await browser.close();fs.writeFileSync(new URL('./independent-result.json',import.meta.url),JSON.stringify(results,null,2));}
console.log(JSON.stringify({checks:results.length,failed:results.filter(r=>!r.ok)}));
