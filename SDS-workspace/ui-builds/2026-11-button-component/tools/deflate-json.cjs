function deflateJson(text){
 const binary=unescape(encodeURIComponent(text)),input=new Uint8Array(binary.length);for(let i=0;i<binary.length;i++)input[i]=binary.charCodeAt(i);
 const out=[];let bits=0,bitCount=0;function write(value,count){bits|=value<<bitCount;bitCount+=count;while(bitCount>=8){out.push(bits&255);bits>>>=8;bitCount-=8;}}
 function reverse(value,count){let r=0;for(let i=0;i<count;i++){r=(r<<1)|(value&1);value>>>=1;}return r;}
 function symbol(value){if(value<=143)write(reverse(48+value,8),8);else if(value<=255)write(reverse(400+value-144,9),9);else if(value<=279)write(reverse(value-256,7),7);else write(reverse(192+value-280,8),8);}
 const lb=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258];
 const le=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0];
 const db=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577];
 const de=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13];
 const heads=new Int32Array(65536),chain=new Int32Array(input.length);heads.fill(-1);chain.fill(-1);
 const hash=i=>((input[i]*251+input[i+1])*251+input[i+2])&65535;
 function add(i){if(i+2<input.length){const h=hash(i);chain[i]=heads[h];heads[h]=i;}}
 write(3,3);let pos=0;
 while(pos<input.length){let best=0,distance=0;if(pos+2<input.length){let candidate=heads[hash(pos)],depth=0;const max=Math.min(258,input.length-pos);while(candidate>=0&&pos-candidate<=32768&&depth++<64){if(input[candidate+best]===input[pos+best]){let len=0;while(len<max&&input[candidate+len]===input[pos+len])len++;if(len>best&&len>=3){best=len;distance=pos-candidate;if(len===max)break;}}candidate=chain[candidate];}}
 if(best>=3){let i=lb.length-1;while(lb[i]>best)i--;symbol(257+i);write(best-lb[i],le[i]);i=db.length-1;while(db[i]>distance)i--;write(reverse(i,5),5);write(distance-db[i],de[i]);for(let j=0;j<best;j++)add(pos+j);pos+=best;}else{symbol(input[pos]);add(pos);pos++;}}
 symbol(256);if(bitCount)out.push(bits&255);
 const abc='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';let result='';for(let i=0;i<out.length;i+=3){const a=out[i],b=out[i+1],c=out[i+2],n=(a<<16)|((b||0)<<8)|(c||0);result+=abc[(n>>18)&63]+abc[(n>>12)&63]+(b===undefined?'=':abc[(n>>6)&63])+(c===undefined?'=':abc[n&63]);}return result;
}
module.exports={deflateJson};
