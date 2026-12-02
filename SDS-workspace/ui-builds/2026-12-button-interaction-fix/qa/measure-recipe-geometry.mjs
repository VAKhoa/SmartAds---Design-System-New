import { createRequire } from 'node:module';
import { writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const require = createRequire(new URL('../../../../SDS-docs/website/package.json',import.meta.url));
const {chromium}=require('@playwright/test');
const phase=process.argv[2]||'before';
await mkdir(new URL('./shots/',import.meta.url),{recursive:true});
const browser=await chromium.launch({channel:'chrome',headless:true});
const page=await browser.newPage({viewport:{width:748,height:966}});
await page.goto('http://127.0.0.1:4321/components/button/');
const data=[];
const viewers=page.locator('.sa-component-examples .sa-code-viewer,.sa-guideline-do,.sa-guideline-dont');
for(let index=0;index<await viewers.count();index++){
 const viewer=viewers.nth(index);await viewer.scrollIntoViewIfNeeded();await page.mouse.move(0,0);
 const metrics=await viewer.frameLocator('iframe').locator('body').evaluate(body=>[...body.querySelectorAll('button.sa-button')].map(button=>{
  const root=button.getBoundingClientRect();
  const text=[...button.querySelectorAll('span')].filter(node=>!node.children.length&&node.textContent.trim()&&node.getBoundingClientRect().width>0).map(node=>{
   const box=node.getBoundingClientRect(),range=document.createRange();range.selectNodeContents(node);const glyph=range.getBoundingClientRect();
   const chain=[];for(let current=node;current&&current!==button;current=current.parentElement){const r=current.getBoundingClientRect(),s=getComputedStyle(current);chain.push({tag:current.tagName,className:current.className,id:current.dataset.saNode||current.dataset.saSource||current.dataset.saState,width:r.width,height:r.height,left:r.left-root.left,right:root.right-r.right,padding:[s.paddingTop,s.paddingRight,s.paddingBottom,s.paddingLeft],gap:s.gap,display:s.display});}
   return {text:node.textContent,slotWidth:box.width,glyphWidth:glyph.width,inkLeft:glyph.left-root.left,inkRight:root.right-glyph.right,chain};
  });
  return {name:button.getAttribute('aria-label'),variant:button.dataset.saVariant,width:root.width,height:root.height,text};
 }));data.push({index,metrics});
 await viewer.screenshot({path:fileURLToPath(new URL(`./shots/geometry-${phase}-${index}.png`,import.meta.url))});
}
await browser.close();await writeFile(new URL(`./geometry-${phase}.json`,import.meta.url),JSON.stringify(data,null,2)+'\n');
console.log(JSON.stringify(data.map(row=>({index:row.index,buttons:row.metrics.map(({name,width,height,text})=>({name,width,height,text:text.map(({text,slotWidth,glyphWidth,inkLeft,inkRight})=>({text,slotWidth,glyphWidth,inkLeft,inkRight}))}))})),null,2));
