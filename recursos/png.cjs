'use strict';
const zlib=require('node:zlib');
module.exports=function png(out,name,w,h,rgba){
  function chunk(type,data){
    const b=Buffer.alloc(data.length+12);
    b.writeUInt32BE(data.length);b.write(type,4);data.copy(b,8);
    b.writeUInt32BE(zlib.crc32(b.subarray(4,-4)),b.length-4);
    return b;
  }
  const head=Buffer.alloc(13),stride=w*4;
  head.writeUInt32BE(w);head.writeUInt32BE(h,4);head[8]=8;head[9]=6;
  const raw=Buffer.alloc(h*(stride+1));
  for(let y=0;y<h;y++)rgba.copy(raw,y*(stride+1)+1,y*stride,(y+1)*stride);
  require('./exportar.cjs')(out,name+'.png',Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',head),chunk('IDAT',zlib.deflateSync(raw)),chunk('IEND',Buffer.alloc(0))]));
}
