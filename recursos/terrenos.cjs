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
function terrainData(name,left,top,cliffs,raised){
  const gat=read(name+'.gat'), w=cols*2,h=rows*2, row=gat.readUInt32LE(6);
  assert(gat.toString('ascii',0,4)==='GRAT' && (left*2+w)<=row && (top*2+h)<=gat.readUInt32LE(10));
  const open=new Set(),blocked=new Set();
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const type=gat.readUInt32LE(14+20*((top*2+y)*row+left*2+x)+16);
    if(type===0||type===3)open.add(y*(w+1)+x);
    const tile=(y>>1)*cols+(x>>1);
    if((type!==0 && type!==3 && cliffs[tile]) || raised[tile]?.[(y%2)*2+x%2])blocked.add(y*(w+1)+x);
  }
  function component(set){
    const pending=[set.values().next().value],group=[];
    while(pending.length){
      const k=pending.pop();
      if(!set.delete(k))continue;
      group.push(k);
      pending.push(k-1,k+1,k-w-1,k+w+1);
    }
    return group;
  }
  let largest=0;
  while(open.size)largest=Math.max(largest,component(open).length);
  // Ignorar restos aislados de objetos RSW ausentes en el fondo 2D.
  const mask=new Set(),relief=[];
  while(blocked.size){
    const group=component(blocked);
    if(group.length>=6)for(const k of group)mask.add(k);
  }
  // El núcleo oscuro de los hormigueros también es un hueco en el plano.
  // El GAT original permite pisar incluso el centro del primero.
  const pits={moc_fild11:[[32,14]],moc_fild17:[[50,32],[74,64]]};
  for(const [cx,cy] of pits[name]||[])for(let y=cy-4;y<cy+4;y++)for(let x=cx-4;x<cx+4;x++){
    if(Math.hypot(x+.5-cx,y+.5-cy)<=3.6)mask.add(y*(w+1)+x);
  }
  for(let y=0;y<h;y++)for(let x=0;x<w;){
    const start=x;
    while(mask.has(y*(w+1)+x))x++;
    if(x>start)relief.push([y,start,x]);
    else x++;
  }
  return {connected:Math.round(100*largest/(w*h)),relief};
}
// Solo superficies de talud visibles en estos recortes. En el GAT también
// hay bloqueos sobre hierba plana de árboles y edificios que aquí no existen.
const korean=new TextDecoder('euc-kr');
const ledge=/^(?:prt_언덕\d+|게펜언덕-\d+|숲속바닥-0[23459]|moc_맨땅0[239]|개미지옥.*)\.bmp$/i;
for(const [name,[left,top]] of Object.entries(selections)){
  const b=read(name+'.gnd'),int=o=>b.readUInt32LE(o);
  assert(b.toString('ascii',0,4)==='GRGN'&&b[4]===1&&b[5]===7);
  const w=int(6),h=int(10),count=int(18),size=int(22);
  const light=26+count*size,faces=light+16+int(light)*int(light+4)*int(light+8)*int(light+12)*4;
  const cells=faces+4+40*int(faces);
  assert(cells+w*h*28===b.length && left+cols<=w && top+rows<=h);
  const grid=[],cliffs=[],raised=[];
  for(let y=top;y<top+rows;y++)for(let x=left;x<left+cols;x++){
    const cell=cells+28*(y*w+x),tile=b.readInt32LE(cell+16);
    assert(tile>=0 && tile<int(faces));
    const record=faces+4+40*tile;
    const at=26+b.readUInt16LE(record+32)*size;
    const file=b.toString('latin1',at,at+size).split('\0')[0];
    const texture=korean.decode(Buffer.from(file,'latin1')).split('\\').pop();
    cliffs.push(ledge.test(texture));
    // En Mar de arena el GAT deja libre el afloramiento. Interpolar la
    // altura de sus cuatro vértices en el centro de cada subcelda.
    if(name==='moc_fild07' && texture==='moc_맨땅04.bmp'){
      const [a,b1,c,d]=[0,4,8,12].map(offset=>b.readFloatLE(cell+offset));
      raised[grid.length]=[0,1,2,3].map(i=>{
        const u=i%2*.5+.25,v=(i>>1)*.5+.25;
        return (a*(1-u)+b1*u)*(1-v)+(c*(1-u)+d*u)*v<=-1.5;
      });
    }
    const uv=Array.from({length:8},(_,i)=>b.readFloatLE(record+i*4));
    const key=file+':'+uv.join(',');
    if(!indices.has(key)){
      indices.set(key,tiles.length);
      tiles.push({sample:bitmap(file),uv,texture});
    }
    grid.push(indices.get(key));
  }
  const {connected,relief}=terrainData(name,left,top,cliffs,raised);
  console.log(name,left,top,connected+' % área conexa ·',relief.reduce((n,[,a,b])=>n+b-a,0),'celdas de relieve');
  assert(connected>=80,'Conectividad insuficiente en '+name);
  grounds[name]={left,top,connected,grid,relief};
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
// Usar el espacio libre al final del atlas para la arena de Ruta de las caravanas.
// Una máscara identifica el suelo arenoso y otra conserva el trazado de los tonos GND.
const {grid}=grounds.moc_fild11;
const mw=cols*7,mh=rows*7,offset=foliage.length*256;
assert(offset+384+2*mw<=width && mh<=256);
const sand=[['moc_맨땅08.bmp',offset,240,0],['moc_맨땅05.bmp',offset+256,112,128]];
for(const [name,left,n,start] of sand){
  const {sample}=tiles.find(t=>t.texture===name);
  // Solapar los 16 últimos píxeles con el comienzo para cerrar ambas direcciones.
  const taps=i=>i<16?[[i,i/16],[i+n,1-i/16]]:[[i,1]];
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const rgb=[0,0,0];
    for(const [u,a] of taps(x))for(const [v,b] of taps(y)){
      const c=sample((start+u)/256,v/256);
      for(let i=0;i<3;i++)rgb[i]+=c[i]*a*b;
    }
    paint(left+x,first+y,...rgb.map(Math.round));
  }
}
const tones=new Float32Array(mw*mh);
for(let y=0;y<mh;y++)for(let x=0;x<mw;x++){
  const tile=grid[Math.floor(y/7)*cols+Math.floor(x/7)];
  const {texture}=tiles[tile];
  if(texture.startsWith('개미지옥')){tones[y*mw+x]=1;continue}
  if(!/^moc_맨땅0[5-8]\.bmp$/i.test(texture)){tones[y*mw+x]=-1;continue}
  const u=tile%stride*tileSize+Math.floor((x%7+.5)*tileSize/7);
  const v=Math.floor(tile/stride)*tileSize+Math.floor((y%7+.5)*tileSize/7);
  let total=0;
  for(let j=v-4;j<=v+4;j++)for(let i=u-4;i<=u+4;i++)total+=raw[j*pitch+2+i*4];
  // Los verdes medios de la arena oscura y clara del cliente son 146 y 178.
  tones[y*mw+x]=Math.min(1,Math.max(0,(total/81-146)/32));
}
for(let y=0;y<mh;y++)for(let x=0;x<mw;x++){
  if(tones[y*mw+x]<0)continue;
  let sum=0,weight=0,all=0;
  for(let j=-5;j<=5;j++)for(let i=-5;i<=5;i++){
    const w=Math.max(0,30-i*i-j*j);
    const t=tones[Math.max(0,Math.min(mh-1,y+j))*mw+Math.max(0,Math.min(mw-1,x+i))];
    all+=w;
    if(t>=0){sum+=t*w;weight+=w}
  }
  const k=(first+y)*pitch+4+4*(offset+384+x);
  // El pozo está centrado en la celda GAT (32,14). Fundir solo su perímetro de arena.
  const radius=Math.hypot((x+.5)/7-16,(y+.5)/7-7);
  const edge=Math.min(1,Math.max(0,(radius-2.65)/1.3));
  const coverage=weight/all*edge*edge*(3-2*edge),light=coverage*sum/weight;
  // La capa clara se aplica en segundo lugar. Compensar su opacidad en la capa oscura.
  raw[k]=light<1?Math.round(255*(coverage-light)/(1-light)):0;
  raw[k+mw*4]=Math.round(255*light);
}
grounds.moc_fild11.sand=sand.map(([,left,n],i)=>[left,n,offset+384+i*mw,mw,mh]);
function chunk(name,data){
  const tag=Buffer.from(name),box=Buffer.alloc(12+data.length);
  box.writeUInt32BE(data.length);tag.copy(box,4);data.copy(box,8);
  box.writeUInt32BE(zlib.crc32(box.subarray(4,-4)),box.length-4);
  return box;
}
const header=Buffer.alloc(13);
header.writeUInt32BE(width);header.writeUInt32BE(height,4);header[8]=8;header[9]=6;
const output=require('./exportar.cjs');
output(out,'terrain.png',Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),
  chunk('IHDR',header),chunk('IDAT',zlib.deflateSync(raw)),chunk('IEND',Buffer.alloc(0))]));
output(out,'terrain.js','const terrainAtlas='+JSON.stringify({cols,rows,tileSize,stride,first,grounds,foliage})+';\n');
console.log(tiles.length,'baldosas en el atlas');
