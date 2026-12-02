throw new Error('Historical bulk request generator disabled after quota incident. Plan at most 8 representative family reads after Core confirms access; preserve the 97 successful contexts.');
const fs=require('fs'),path=require('path');const base=path.resolve(__dirname,'..');const inv=require('../source/inventory.json');
const args={fileKey:'cRZ5kIi4kD6j9lh1dbh5mh',sessionId:'c49f8454-5b2a-4e38-8509-6b014e5eabe6',clientLanguages:'html,css,javascript',clientFrameworks:'none',skillNames:'figma-design-to-code',excludeScreenshot:true};
const sample=inv.variants;
const req=sample.map(v=>({tool:'get_design_context',arguments:{...args,nodeId:v.id},output:'design/'+v.id.replace(':','-')+'.json',skipExisting:true}));
fs.writeFileSync(path.join(__dirname,'design-requests.json'),JSON.stringify(req,null,2));
