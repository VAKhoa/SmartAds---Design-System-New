import { chromium } from '../../../../SDS-docs/website/node_modules/playwright-core/index.mjs';import fs from 'node:fs';
const browser=await chromium.launch({channel:'chrome',headless:true});const page=await browser.newPage();const checks=[];
try{await page.goto('http://127.0.0.1:4397/components/date-picker/');const v=page.locator('.sa-component-playground');
await v.getByRole('combobox',{name:'Bộ component',exact:true}).selectOption('primitive-data-picker');await v.getByRole('combobox',{name:'Type',exact:true}).selectOption('Year');const f=v.frameLocator('iframe');
checks.push({name:'Year initial selected November exposed',ok:await f.locator('[data-sa-select-month="11"]').getAttribute('aria-pressed')==='true'});
await f.locator('[data-sa-select-month="2"]').click();checks.push({name:'Year updated state exposed',ok:await f.locator('[data-sa-select-month="2"]').getAttribute('aria-pressed')==='true'&&await f.locator('[data-sa-select-month="11"]').getAttribute('aria-pressed')==='false'});
}catch(e){checks.push({name:'exception',ok:false,error:String(e)});}finally{await browser.close();fs.writeFileSync(new URL('./selection-recheck.json',import.meta.url),JSON.stringify(checks,null,2));}console.log(JSON.stringify(checks));
