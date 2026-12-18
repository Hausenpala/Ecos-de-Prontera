'use strict';
// Ejecutar con Node 24. Solo escribe el índice y las miniaturas del catálogo.
const fs=require('node:fs'),path=require('node:path'),zlib=require('node:zlib');
const root=path.resolve(__dirname,'../..');
const files=[], byPath=new Map(), extensions={}, folders={};
const get=f=>path.join(root,f);
const decode=new TextDecoder('euc-kr',{fatal:true});
function original(s){
  try { return decode.decode(Buffer.from(s,'latin1')); } catch {return s;}
}
function scan(dir=''){
  for(const e of fs.readdirSync(get(dir),{withFileTypes:true})){
    if(e.name.startsWith('.') || e.isSymbolicLink() || (!dir&&e.name==='Survivors'))continue;
    const file=dir?dir+'/'+e.name:e.name;
    if(e.isDirectory())scan(file);
    else if(e.isFile()){
      const ext=path.extname(file).slice(1).toLowerCase();
      extensions[ext]=(extensions[ext]||0)+1;
      const folder=dir.split('/')[0]||'Raíz';
      folders[folder]=(folders[folder]||0)+1;
      files.push(file);
      byPath.set(file.toLowerCase(),file);
    }
  }
}
function read(f,len,offset=0){
  const buf=Buffer.alloc(len),h=fs.openSync(get(f),'r');
  try {const n=fs.readSync(h,buf,0,len,offset);if(n!==len)throw Error(f);return buf;}
  finally {fs.closeSync(h);}
}
function chunk(type,data){
  const out=Buffer.alloc(data.length+12);
  out.writeUInt32BE(data.length);out.write(type,4);data.copy(out,8);
  out.writeUInt32BE(zlib.crc32(out.subarray(4,-4)),out.length-4);
  return out;
}
const tile=48,columns=32,size=tile*columns,stride=size*4+1;
const pixels=Buffer.alloc(size*stride);
let thumb=0;
function sheet(){
  const header=Buffer.alloc(13);
  header.writeUInt32BE(size);header.writeUInt32BE(size,4);header[8]=8;header[9]=6;
  const buf=Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',header),
    chunk('IDAT',zlib.deflateSync(pixels)),chunk('IEND',Buffer.alloc(0))]);
  fs.writeFileSync(path.join(__dirname,'spr-'+Math.floor((thumb-1)/(columns*columns))+'.png'),buf);
  pixels.fill(0);
}
// SPR indexado. Cero es transparente. Desde 2.1 se comprimen rachas de ceros.
function firstFrame(file){
  const fd=fs.openSync(get(file),'r');
  function part(pos,n){
    const buf=Buffer.alloc(n);
    if(fs.readSync(fd,buf,0,n,pos)!==n)throw Error(file);
    return buf;
  }
  try{
    const head=part(0,8),v=head.readUInt16LE(2),total=head.readUInt16LE(4);
    if(head.toString('ascii',0,2)!=='SP'||v>0x201||!total)return -1;
    const palette=part(fs.fstatSync(fd).size-1024,1024);
    let pos=v>=0x200?8:6;
    for(let k=0;k<Math.min(6,total);k++){
      const info=part(pos,6),w=info.readUInt16LE(),h=info.readUInt16LE(2);
      if(w*h>4e6)return -1;
      const rle=v>=0x201,length=rle?info.readUInt16LE(4):w*h;
      pos+=rle?6:4;
      const data=part(pos,length);pos+=length;
      if(!w||!h)continue;
      const ids=Buffer.alloc(w*h);
      for(let i=0,j=0;i<data.length&&j<ids.length;i++){
        if(rle && !data[i])j+=data[++i]||1;
        else ids[j++]=data[i];
      }
      if(!ids.some(Boolean))continue;
      const scale=Math.min((tile-2)/w,(tile-2)/h,2);
      const rw=Math.max(1,Math.floor(w*scale)),rh=Math.max(1,Math.floor(h*scale));
      const x0=(thumb%columns)*tile+Math.floor((tile-rw)/2);
      const y0=(Math.floor(thumb/columns)%columns)*tile+Math.floor((tile-rh)/2);
      for(let y=0;y<rh;y++)for(let x=0;x<rw;x++){
        const id=ids[Math.floor(y*h/rh)*w+Math.floor(x*w/rw)];
        if(!id)continue;
        const at=(y0+y)*stride+1+(x0+x)*4;
        pixels[at]=palette[id*4];pixels[at+1]=palette[id*4+1];
        pixels[at+2]=palette[id*4+2];pixels[at+3]=255;
      }
      thumb++;
      if(thumb%(columns*columns)===0)sheet();
      return thumb-1;
    }
  }finally{fs.closeSync(fd);}
  return -1;
}
scan();
const rows=[],mapSummary=[],errors=[];
let paired=0,complete=0;
for(const file of files){
  const lower=file.toLowerCase(),ext=path.extname(lower),key=lower.slice(0,-ext.length);
  let type=ext.slice(1).toUpperCase(),preview=null,detail='';
  if(ext==='.spr'){
    const act=byPath.get(key+'.act');
    if(act)paired++;
    try{
      preview=firstFrame(file);
      detail=act?read(act,6).readUInt16LE(4)+' acciones':'Sin ACT';
    }catch(err){errors.push(file);}
    type=key.includes('/¸öåë/')?'Cuerpos':key.includes('/¸ó¸®åë/')?'Cabezas':key.includes('/monstruos y pjs/')?'Criaturas':key.includes('/npc/')?'NPC':key.includes('/efectos/')?'Efectos SPR':key.includes('/accesorios/')?'Accesorios':'Otros SPR';
  } else if(ext==='.gat'){
    const gnd=byPath.get(key+'.gnd'),rsw=byPath.get(key+'.rsw');
    if(gnd&&rsw)complete++;
    type='Mapas';
    const buf=fs.readFileSync(get(file)),w=buf.readUInt32LE(6),h=buf.readUInt32LE(10);
    let open=0;
    for(let i=30;i+3<buf.length;i+=20)if([0,3].includes(buf.readUInt32LE(i)))open++;
    const percent=Math.round(open*100/(w*h));
    detail=w+' × '+h+' · '+percent+' % suelo 0/3'+(gnd?' · GND':'')+(rsw?' · RSW':'');
    preview=byPath.get('texture/à¯àúàîåíæäàì½º/map/'+key+'.bmp')||null;
    if(/^(prt|pay)_fild\d+$/.test(key))mapSummary.push([key,w,h,percent,!!preview]);
  } else if(['.jpg','.png','.bmp'].includes(ext)){
    preview=file;
    type=lower.includes('/item/')?'Iconos':lower.includes('/collection/')?'Colección':lower.includes('/effect/')?'Efectos':lower.includes('à¯àúàîåíæäàì½º')?'Interfaz':'Texturas';
  } else if(ext==='.wav')type='Sonido';
  else if(ext==='.pal')type='Paletas';
  else if(ext==='.rsm')type='Modelos';
  const name=original(path.basename(file,ext));
  rows.push([file,type,preview,detail,name===path.basename(file,ext)?'':name]);
}
if(thumb%(columns*columns))sheet();
const summary={folders,extensions,paired,complete,thumb,errors,mapSummary};
fs.writeFileSync(path.join(__dirname,'indice.js'),'const inventory='+JSON.stringify({summary,rows})+';\n');
console.log({folders,extensions,paired,complete,thumb,errors:errors.length,mapSummary});
