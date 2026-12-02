function packJson(text){
 const binary=unescape(encodeURIComponent(text));const dict=new Map();let next=256,phrase='',codes=[];
 for(let i=0;i<binary.length;i++){const ch=binary[i],candidate=phrase+ch;if(dict.has(candidate)||(candidate.length===1)){phrase=candidate;}else{codes.push(phrase.length===1?phrase.charCodeAt(0):dict.get(phrase));if(next<65535)dict.set(candidate,next++);phrase=ch;}}
 if(phrase)codes.push(phrase.length===1?phrase.charCodeAt(0):dict.get(phrase));
 const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';let result='';const bytes=[];for(const code of codes)bytes.push(code>>8,code&255);
 for(let i=0;i<bytes.length;i+=3){const a=bytes[i],b=bytes[i+1],c=bytes[i+2],n=(a<<16)|((b||0)<<8)|(c||0);result+=alphabet[(n>>18)&63]+alphabet[(n>>12)&63]+(b===undefined?'=':alphabet[(n>>6)&63])+(c===undefined?'=':alphabet[n&63]);}
 return result;
}
function unpackJson(packed){const data=Buffer.from(packed,'base64'),dict=[];for(let i=0;i<256;i++)dict[i]=String.fromCharCode(i);let next=256,previous='',out=[];for(let i=0;i<data.length;i+=2){const code=data.readUInt16BE(i);let value=dict[code];if(value===undefined&&code===next)value=previous+previous[0];if(value===undefined)throw Error('Invalid packed code '+code);out.push(value);if(previous&&next<65535)dict[next++]=previous+value[0];previous=value;}return decodeURIComponent(escape(out.join('')));}
module.exports={packJson,unpackJson};
