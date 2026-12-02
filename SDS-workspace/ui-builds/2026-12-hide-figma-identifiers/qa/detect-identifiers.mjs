export function detectIdentifiers(value,{fileKeys=[],provenanceHashes=[]}={}){
 const text=String(value),findings=[],exceptions=[];
 const add=(type,match)=>{const index=match.index,context=text.slice(Math.max(0,index-65),Math.min(text.length,index+match[0].length+65)).replace(/\s+/g,' ');findings.push({type,value:match[0],context});};
 for(const match of text.matchAll(/\b(?:VariableID|VariableCollectionId|StyleID|CollectionID|ComponentID):[A-Za-z0-9/:,;._-]+/gi))add('qualified Figma identifier',match);
 for(const match of text.matchAll(/\bS:[a-f0-9]{12,}(?:,[\d:;]+)?/gi))add('Figma style identifier',match);
 for(const match of text.matchAll(/#\d+:\d+/g))add('property key suffix',match);
 for(const match of text.matchAll(/(?<![\w:.])I?\d{1,10}:\d{1,12}(?:;\d+:\d+)*(?![\w:.])/g)){
  const [left,right]=match[0].replace(/^I/,'').split(':').map(Number);if(left<=59&&right<=59&&!match[0].startsWith('I'))continue;
  const before=text.slice(Math.max(0,match.index-30),match.index),after=text.slice(match.index+match[0].length,match.index+match[0].length+18);
  if(/(?:tỷ lệ|ratio|contrast)\s*[:=]?\s*$/i.test(before)||/^\s*(?:ratio|tỷ lệ)/i.test(after)){exceptions.push({value:match[0],reason:'explicit ratio context'});continue;}add('node-like source identifier',match);
 }
 for(const match of text.matchAll(/\bnode[-_]id=(?:[A-Za-z0-9%:;-]+)/gi))add('visible Figma URL node query',match);
 for(const key of fileKeys){const pattern=new RegExp(`(?<![\\w-])${key.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}(?![\\w-])`,'g');for(const match of text.matchAll(pattern))add('Figma file key',match);}
 for(const hash of provenanceHashes)for(const match of text.matchAll(new RegExp(`(?<![a-f0-9])${hash}(?![a-f0-9])`,'gi')))add('typed Figma provenance hash',match);
 return {findings:[...new Map(findings.map(row=>[`${row.type}|${row.value}|${row.context}`,row])).values()],exceptions};
}
