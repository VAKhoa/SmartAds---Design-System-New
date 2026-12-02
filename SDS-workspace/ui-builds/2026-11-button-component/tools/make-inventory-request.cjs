const fs=require('fs');const path=require('path');
const code=`const roots=await Promise.all(['11662:25211','11662:25957'].map(id=>figma.getNodeByIdAsync(id)));
const sets=[];const loose=[];let nodes=0;
function walk(n,rootId){nodes++;if(n.type==='COMPONENT_SET'){sets.push({id:n.id,name:n.name,rootId,width:n.width,height:n.height,properties:n.componentPropertyDefinitions,count:n.children.filter(c=>c.type==='COMPONENT').length});}else if(n.type==='COMPONENT'&&n.parent.type!=='COMPONENT_SET'){loose.push({id:n.id,name:n.name,rootId,width:n.width,height:n.height,properties:n.componentPropertyDefinitions});} if('children'in n){for(const c of n.children)walk(c,rootId);}}
for(const r of roots){if(!r)throw Error('Missing assigned root');walk(r,r.id);}return {fileKey:figma.fileKey,roots:roots.map(r=>({id:r.id,name:r.name,width:r.width,height:r.height})),nodes,sets,loose};`;
const req=[{tool:'use_figma',arguments:{fileKey:'cRZ5kIi4kD6j9lh1dbh5mh',sessionId:'c49f8454-5b2a-4e38-8509-6b014e5eabe6',skillNames:'figma-use',description:'Read-only inventory restricted to the two assigned Button subtrees; return component set properties and actual variant counts.',code},output:'inventory-raw.json'}];
fs.writeFileSync(path.join(__dirname,'inventory-request.json'),JSON.stringify(req,null,2));
