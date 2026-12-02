import fs from 'node:fs'; import path from 'node:path'; import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const task=path.dirname(fileURLToPath(import.meta.url)),root=path.resolve(task,'../../..');
const {chromium,expect}=createRequire(path.join(root,'SDS-docs/website/package.json'))('@playwright/test');
const browser=await chromium.launch({channel:'chrome',headless:true}),context=await browser.newContext(),page=await context.newPage();
const prior=process.env.QA_RESUME&&fs.existsSync(path.join(task,'details-audit.json'))?JSON.parse(fs.readFileSync(path.join(task,'details-audit.json'),'utf8')):{results:[]};
const base=process.env.QA_URL||'http://127.0.0.1:4322',results=[...prior.results],failures=[];
page.setDefaultTimeout(7000);
for(const theme of ['light','dark'])for(const width of [1440,390,320])for(const kind of ['avatar','checkbox','radio-button']){
 const label=`${kind} ${width}/${theme}`;
 if(results.some(row=>row.label===label))continue;
 try {
  await context.addInitScript(t=>localStorage.setItem('sds-theme',t),theme);await page.setViewportSize({width,height:1000});await page.goto(base+`/components/${kind}/`);
  const props=page.getByRole('heading',{name:/^Thuộc tính Figma/});const table=props.locator('xpath=following::table[1]');
  await expect(table.locator('thead th')).toHaveText(['Thuộc tính','Bộ áp dụng','Giá trị','Mô tả']);
  const controls=page.locator('.sa-component-controls select');const selects=await controls.count();
  const bounds=[];
  const checkStage=async()=>{
   const stage=page.locator('.sa-component-playground').frameLocator('iframe').locator('.demo-stage');
   const b=await stage.evaluate(n=>{n.scrollLeft=0;const child=n.firstElementChild.getBoundingClientRect(),box=n.getBoundingClientRect();return {left:child.left,stageLeft:box.left,right:child.right,stageRight:box.right,scroll:n.scrollWidth,client:n.clientWidth};});
   expect(b.left).toBeGreaterThanOrEqual(b.stageLeft-0.5);
   if(b.scroll>b.client){const end=await stage.evaluate(n=>{n.scrollLeft=n.scrollWidth;return {right:n.firstElementChild.getBoundingClientRect().right,stageRight:n.getBoundingClientRect().right};});expect(end.right).toBeLessThanOrEqual(end.stageRight+0.5);}
   bounds.push(b);
  };
  await checkStage();
  if(width<400){await page.locator('.sa-component-playground').scrollIntoViewIfNeeded();await page.screenshot({path:path.join(task,`qa-playground-recheck-${kind}-${width}-${theme}.png`)});}
  for(let i=0;i<await controls.count();i++){
   const select=controls.nth(i);const options=await select.locator('option').allTextContents();
   if(options.length>1){await select.selectOption({index:options.length-1});await expect(select).toHaveValue(await select.locator('option').last().getAttribute('value'));}
   const f=page.locator('.sa-component-playground').frameLocator('iframe');await expect(f.locator('.demo-stage > *').first()).toBeAttached();
   expect(await f.locator('body').evaluate(n=>getComputedStyle(n).backgroundColor)).toBe('rgb(255, 255, 255)');
   await checkStage();
  }
  await page.getByRole('heading',{name:/^Hướng dẫn dùng/}).scrollIntoViewIfNeeded();await page.screenshot({path:path.join(task,`qa-guidelines-${kind}-${width}-${theme}.png`)});
  await expect(page.locator('.sa-guideline')).toHaveCount(2);
  for(const box of await page.locator('.sa-guideline').all()){
   const frame=box.frameLocator('iframe');
   await expect.poll(()=>frame.locator('img').evaluateAll(images=>images.every(i=>i.complete&&i.naturalWidth>0))).toBe(true);
  }
  await expect(page.locator('.sa-component-theme-note')).toContainText('Dark chưa có nguồn');
  results.push({label,status:'PASS',selects,properties:4,bounds});
 } catch(e){failures.push({label,message:e.message});}
 fs.writeFileSync(path.join(task,'details-audit.json'),JSON.stringify({time:new Date().toISOString(),base,results,failures},null,2));
}
fs.writeFileSync(path.join(task,'details-audit.json'),JSON.stringify({time:new Date().toISOString(),base,results,failures},null,2));console.log(JSON.stringify({results,failures},null,2));await browser.close();
