const fs=require('fs'),path=require('path');
const p=path.resolve(__dirname,'../source/design');
if(fs.existsSync(p))for(const file of fs.readdirSync(p).filter(x=>x.endsWith('.json'))){
 const r=JSON.parse(fs.readFileSync(path.join(p,file))); const stem=file.slice(0,-5);
 fs.writeFileSync(path.join(p,stem+'.txt'),r.content.filter(c=>c.type==='text').map(c=>c.text).join('\n\n'));
 for(const [i,c] of r.content.entries())if(c.type==='image')fs.writeFileSync(path.join(p,stem+'-'+i+'.png'),Buffer.from(c.data,'base64'));
 console.log(stem,r.isError?'ERROR':r.content.map(c=>c.type).join(','));
}
