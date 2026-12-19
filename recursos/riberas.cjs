'use strict';
// Texturas del cliente local en una hoja de 4 columnas, sin dependencias externas.
const fs=require('node:fs'),path=require('node:path'),zlib=require('node:zlib');
const assert=require('node:assert/strict');
const tiles=[
  'ÇÊµå¹Ù´Ú/prt_ÃÊ¿ø01','ÇÊµå¹Ù´Ú/prt_Èë02','±âÅ¸¸¶À»/izld-br1','±âÅ¸¸¶À»/izld-br2',
  '±âÅ¸¸¶À»/izld-br5','ÇÁ·ÐÅ×¶ó/bri-1','ÇÁ·ÐÅ×¶ó³»ºÎ/prt_column','¿ÜºÎ¼ÒÇ°/prt-fie-h1'
];
const width=1024,height=512,stride=width*3+1,raw=Buffer.alloc(height*stride);
tiles.forEach((file,i)=>{
  const bmp=fs.readFileSync(path.join(__dirname,'../../texture',file+'.bmp'));
  const w=bmp.readUInt32LE(18),h=bmp.readUInt32LE(22),palette=14+bmp.readUInt32LE(14);
  assert(bmp.readUInt16LE(28)===8 && !bmp.readUInt32LE(30) && w===256,file);
  for(let y=0;y<256;y++)for(let x=0;x<256;x++){
    const row=h-1-Math.floor(y*h/256);
    const p=palette+4*bmp[bmp.readUInt32LE(10)+row*w+x];
    const k=(Math.floor(i/4)*256+y)*stride+1+(i%4*256+x)*3;
    raw[k]=bmp[p+2];raw[k+1]=bmp[p+1];raw[k+2]=bmp[p];
  }
});
function chunk(type,data){
  const block=Buffer.alloc(data.length+12);
  block.writeUInt32BE(data.length);block.write(type,4);data.copy(block,8);
  block.writeUInt32BE(zlib.crc32(block.subarray(4,-4)),block.length-4);
  return block;
}
const header=Buffer.alloc(13);
header.writeUInt32BE(width);header.writeUInt32BE(height,4);header[8]=8;header[9]=2;
fs.writeFileSync(path.join(__dirname,'../assets/riberas.png'),Buffer.concat([
  Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',header),chunk('IDAT',zlib.deflateSync(raw)),chunk('IEND',Buffer.alloc(0))
]));
fs.copyFileSync(path.join(__dirname,'../../texture/¿öÅÍ/water000.jpg'),path.join(__dirname,'../assets/water000.jpg'));
