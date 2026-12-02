import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {fileURLToPath,pathToFileURL} from 'node:url';
const task=path.dirname(fileURLToPath(import.meta.url));
const root=path.resolve(task,'../../..');
const website=path.join(root,'SDS-docs/website');
const require=createRequire(path.join(website,'package.json'));
const {chromium}=require('@playwright/test');
const {navigation,plannedNavigation}=await import(pathToFileURL(path.join(website,'src/lib/navigation.js')).href);
const docs=JSON.parse(fs.readFileSync(path.join(website,'src/data/docs.generated.json'),'utf8'));
const routes=[...navigation.map(x=>x.href),'/resource/figma/',...plannedNavigation.flatMap(x=>x.items.map(x=>x.href))];
const populated=new Set(docs.map(x=>x.href)); populated.add('/resource/figma/');
const browser=await chromium.launch({channel:'chrome',headless:true});
const context=await browser.newContext({permissions:['clipboard-read','clipboard-write']});
const page=await context.newPage();
const failures=[],results=[],pageErrors=[];
page.on('pageerror',e=>pageErrors.push({url:page.url(),message:e.message}));
const base=process.env.QA_URL||'http://127.0.0.1:4322';
const check=(pass,category,detail)=>{if(!pass) failures.push({category,detail});};
for(const theme of ['light','dark']) {
 await context.addInitScript(t=>localStorage.setItem('sds-theme',t),theme);
 for(const width of [1440,390]) {
  await page.setViewportSize({width,height:1000});
  for(const route of routes){
   const response=await page.goto(base+route); await page.waitForLoadState('networkidle');
   const actual=await page.evaluate(()=>{
    const source=document.querySelector('.sa-ai-files'),title=document.querySelector('.sa-title-block'),main=document.querySelector('main');
    const css=s=>s?getComputedStyle(s):{}; const sc=css(source); const h=source?.querySelector('h2'); const hc=css(h);
    return {width:innerWidth,scroll:document.documentElement.scrollWidth,theme:document.documentElement.dataset.theme,h1:document.querySelector('h1')?.textContent,sourceCount:document.querySelectorAll('.sa-ai-files').length,
     nextAfterTitle:title?.nextElementSibling===source,sourceH2:h?.textContent,sourceH2Style:[hc.fontSize,hc.fontWeight,hc.lineHeight],sourceBox:[sc.borderTopWidth,sc.padding,sc.backgroundColor],cards:source?[...source.querySelectorAll('a')].map(a=>({href:a.getAttribute('href'),imgs:a.querySelectorAll('img').length,text:a.textContent})):[],
     forbidden:document.querySelectorAll('.sa-mobile-toc,.sa-toc,.sa-foundation-journey,.component-meta,.toc-disclosure,.page-toc').length,
     brokenImages:[...main.querySelectorAll('img')].filter(i=>i.complete&&i.naturalWidth===0).map(i=>i.getAttribute('src')),
     headings:[...main.querySelectorAll('article h2')].map(h=>({id:h.id,text:h.textContent})),
     sourceIcons:source?[...source.querySelectorAll('.sa-ai-file-icon img')].slice(0,3).map(i=>{const s=css(i);return [s.width,s.height,s.left,s.top]}):[],
    };
   });
   const tag=`${route} ${width}/${theme}`;
   check(response.status()===200,'route',`${tag}: ${response.status()}`);
   check(actual.scroll<=width,'overflow',`${tag}: ${actual.scroll}`);
   check(actual.theme===theme,'theme',`${tag}: ${actual.theme}`);
   check(actual.forbidden===0,'removed-ui',`${tag}: ${actual.forbidden}`);
   if(populated.has(route)){
    check(!!actual.h1,'title',tag);check(actual.sourceCount===1,'source-count',`${tag}: ${actual.sourceCount}`);check(actual.nextAfterTitle,'source-position',tag);
    check(actual.sourceH2==='Mở file Markdown','source-copy',tag);
    check(JSON.stringify(actual.sourceH2Style)===JSON.stringify(['20px','600','40px']),'source-style',`${tag}: ${actual.sourceH2Style}`);
    check(actual.cards.every(c=>c.imgs===6&&!/[↗→]/.test(c.text)),'source-card',tag);
    check(actual.brokenImages.length===0,'image',`${tag}: ${actual.brokenImages.join(',')}`);
    for(const card of actual.cards){const r=await context.request.get(base+card.href);check(r.status()===200,'markdown-source',`${tag}: ${card.href} ${r.status()}`);}
   }else check(!actual.h1&&actual.sourceCount===0,'empty-route',tag);
   results.push({route,width,theme,status:response.status(),populated:populated.has(route),...actual});
   if(populated.has(route)&&['/','/introduction/faq/','/introduction/glossary/','/resource/figma/','/foundation/colors/','/foundation/spacing/','/foundation/typography/','/foundation/icons/','/foundation/logo/','/foundation/layout/','/components/avatar/','/components/checkbox/','/components/radio-button/'].includes(route)){
    const slug=route==='/'?'overview':route.split('/').filter(Boolean).join('-');
    await page.screenshot({path:path.join(task,`qa-${slug}-${width}-${theme}.png`),fullPage:false});
   }
  }
 }
}
for(const theme of ['light','dark'])for(const width of [1920,1440,1280,960,768,390,320]){
 await context.addInitScript(t=>localStorage.setItem('sds-theme',t),theme);
 await page.setViewportSize({width,height:950});await page.goto(base+'/components/radio-button/');await page.waitForLoadState('networkidle');
 const metrics=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,width:innerWidth,menu:getComputedStyle(document.querySelector('.sa-menu-toggle')).display,sidebar:getComputedStyle(document.querySelector('.sa-sidebar')).display}));
 check(metrics.scroll<=width,'shared-shell-overflow',`${width}/${theme}: ${metrics.scroll}`);results.push({sharedShell:true,theme,...metrics});
 if(width===320)await page.screenshot({path:path.join(task,`qa-radio-shell-${width}-${theme}.png`)});
}
check(pageErrors.length===0,'pageerror',JSON.stringify(pageErrors));
fs.writeFileSync(path.join(task,'runtime-audit.json'),JSON.stringify({time:new Date().toISOString(),base,routes:routes.length,populated:populated.size,failures,pageErrors,results},null,2));
await browser.close();
console.log(JSON.stringify({routes:routes.length,populated:populated.size,checks:results.length,failures,pageErrors},null,2));
