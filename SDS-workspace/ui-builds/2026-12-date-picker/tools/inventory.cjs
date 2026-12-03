const fs=require('fs'),path=require('path');
const p=path.resolve(__dirname,'../source');
const r=require(p+'/root-metadata.json');
const x=r.content.filter(c=>c.type==='text').map(c=>c.text).join('\n');
const out=[];let group='';
for(const l of x.split('\n')) {
 if(l.includes('<frame')&&/name="(_date-picker|primitive-data-picker|primitive-calendar-cell)"/.test(l))group=l.match(/name="([^"]+)/)[1];
 if(l.includes('<symbol')) {const o={group};for(const m of l.matchAll(/(\w+)="([^"]*)"/g))o[m[1]]=m[2];out.push(o)}
}
fs.writeFileSync(p+'/inventory.json',JSON.stringify({fileKey:'cRZ5kIi4kD6j9lh1dbh5mh',nodeId:'14155:203356',readDate:'2026-12-03',count:out.length,variants:out},null,2));
console.log(out.length);
