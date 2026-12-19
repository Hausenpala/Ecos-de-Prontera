'use strict';
// Extrae sectores del suelo local GND 1.7. La navegación del juego sigue siendo 2D.
const fs=require('node:fs'), path=require('node:path'), zlib=require('node:zlib');
const assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../..'),out=path.join(__dirname,'../assets');
const read=filename=>fs.readFileSync(path.join(root,filename));
const selections={
  prt_fild07:[122,142],prt_fild06:[12,80],prt_fild05:[116,122],
  pay_fild02:[62,46],pay_fild03:[146,30],pay_fild06:[110,114],
  moc_fild11:[23,134],moc_fild07:[110,11],moc_fild14:[32,92],moc_fild17:[35,125],
  gef_fild07:[20,68],gef_fild05:[38,62],gef_fild12:[41,62],gef_fild10:[35,53]
};
const cols=44, rows=36, tileSize=64, stride=64, width=stride*tileSize;
const tiles=[],textures=new Map(),indices=new Map(),grounds={};
function bitmap(name){
  if(textures.has(name))return textures.get(name);
  const bmp=read(path.join('texture',name.replaceAll('\\','/')));
  const w=bmp.readUInt32LE(18),h=bmp.readUInt32LE(22),pixels=bmp.readUInt32LE(10);
  assert(bmp.readUInt16LE(28)===8 && bmp.readUInt32LE(30)===0,name);
  const palette=14+bmp.readUInt32LE(14);
  const sample=(u,v)=>{
    const x=Math.min(w-1,Math.max(0,Math.floor(w*u))), y=Math.min(h-1,Math.max(0,Math.floor(h*v)));
    const at=palette+bmp[pixels+(h-y-1)*Math.ceil(w/4)*4+x]*4;
    return [bmp[at+2],bmp[at+1],bmp[at]];
  };
  textures.set(name,sample);
  return sample;
}
// Comprueba el área conexa de los tipos 0 y 3 del GAT de origen.
function connectivity(name,left,top){
  const gat=read(name+'.gat'), w=cols*2,h=rows*2, row=gat.readUInt32LE(6);
  const open=new Set();
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const type=gat.readUInt32LE(14+20*((top*2+y)*row+left*2+x)+16);
    if(type===0||type===3)open.add(y*(w+1)+x);
  }
  let largest=0;
  while(open.size){
    const pending=[open.values().next().value];
    let n=0;
    while(pending.length){
      const k=pending.pop();
      if(!open.delete(k))continue;
      n++;
      pending.push(k-1,k+1,k-w-1,k+w+1);
    }
    largest=Math.max(largest,n);
  }
  return Math.round(100*largest/(w*h));
}
for(const [name,[left,top]] of Object.entries(selections)){
  const b=read(name+'.gnd'),int=o=>b.readUInt32LE(o);
  assert(b.toString('ascii',0,4)==='GRGN'&&b[4]===1&&b[5]===7);
  const w=int(6),h=int(10),count=int(18),size=int(22);
  const light=26+count*size,faces=light+16+int(light)*int(light+4)*int(light+8)*int(light+12)*4;
  const cells=faces+4+40*int(faces);
  assert(cells+w*h*28===b.length && left+cols<=w && top+rows<=h);
  const grid=[];
  for(let y=top;y<top+rows;y++)for(let x=left;x<left+cols;x++){
    const tile=b.readInt32LE(cells+28*(y*w+x)+16);
    assert(tile>=0 && tile<int(faces));
    const record=faces+4+40*tile;
    const at=26+b.readUInt16LE(record+32)*size;
    const file=b.toString('latin1',at,at+size).split('\0')[0];
    const uv=Array.from({length:8},(_,i)=>b.readFloatLE(record+i*4));
    const key=file+':'+uv.join(',');
    if(!indices.has(key)){
      indices.set(key,tiles.length);
      tiles.push({sample:bitmap(file),uv});
    }
    grid.push(indices.get(key));
  }
  const connected=connectivity(name,left,top);
  console.log(name,left,top,connected+' % área conexa');
  assert(connected>=80,'Conectividad insuficiente en '+name);
  grounds[name]={left,top,connected,grid};
}
const foliage=['prt-leaf1','prt-leaf2','prt-fie-tree2','pay-bamboo2',
  'des_cactus','desert_branches','desert_tree02','moro_tree1_01','newtree_02','gl_di_tree.01','rachel_rock01','mo-leaves3'];
const first= Math.ceil(tiles.length/stride)*tileSize;
const height=first+256, pitch=width*4+1, raw=Buffer.alloc(pitch*height);
assert(height<=4096 && foliage.length*256<=width,'El atlas de suelo supera el límite de textura');
function paint(x,y,r,g,b,transparent=false){
  const k=pitch*y+1+x*4;
  raw[k]=r;raw[k+1]=g;raw[k+2]=b;
  raw[k+3]=transparent&&r>225&&b>225&&g<35?0:255;
}
tiles.forEach(({sample,uv},i)=>{
  const blend=(k,s,t)=>(uv[k]*(1-s)+uv[k+1]*s)*(1-t)+(uv[k+2]*(1-s)+uv[k+3]*s)*t;
  const x0=(i%stride)*tileSize,y0=Math.floor(i/stride)*tileSize;
  for(let y=0;y<tileSize;y++)for(let x=0;x<tileSize;x++){
    const s=(x+.5)/tileSize,t=(y+.5)/tileSize;
    paint(x0+x,y0+y,...sample(blend(0,s,t),blend(4,s,t)));
  }
});
foliage.forEach((file,i)=>{
  const sample=bitmap('³ª¹«ÀâÃÊ²É/'+file+'.bmp');
  for(let y=0;y<256;y++)for(let x=0;x<256;x++)paint(i*256+x,first+y,...sample(x/256,y/256),true);
});
// Cuatro texturas continuas de Prontera ocupan el espacio libre junto al follaje.
const meadow=['prt_ÃÊ¿ø01','prt_ÃÊ¿ø04','prt_ÃÊ¿ø02','prt_Èë02'];
assert((foliage.length+meadow.length)*256<=width);
meadow.forEach((file,i)=>{
  const sample=bitmap('ÇÊµå¹Ù´Ú/'+file+'.bmp');
  for(let y=0;y<256;y++)for(let x=0;x<256;x++)paint((foliage.length+i)*256+x,first+y,...sample(x/256,y/256));
});
function chunk(name,data){
  const tag=Buffer.from(name),box=Buffer.alloc(12+data.length);
  box.writeUInt32BE(data.length);tag.copy(box,4);data.copy(box,8);
  box.writeUInt32BE(zlib.crc32(box.subarray(4,-4)),box.length-4);
  return box;
}
const header=Buffer.alloc(13);
header.writeUInt32BE(width);header.writeUInt32BE(height,4);header[8]=8;header[9]=6;
fs.writeFileSync(path.join(out,'terrain.png'),Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),
  chunk('IHDR',header),chunk('IDAT',zlib.deflateSync(raw)),chunk('IEND',Buffer.alloc(0))]));
fs.writeFileSync(path.join(out,'terrain.js'),'const terrainAtlas='+JSON.stringify({cols,rows,tileSize,stride,first,grounds,foliage,meadow})+';\n');
console.log(tiles.length,'baldosas en el atlas');
