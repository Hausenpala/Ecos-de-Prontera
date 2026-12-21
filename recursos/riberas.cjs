'use strict';
// Proyección ortográfica de los RSM 1.4 de un solo nodo del campo.
// Los modelos usan el mismo sistema de ejes de exportación. Se normalizan
// antes de proyectar, sin aplicar las traslaciones de su escena de origen.
const fs=require('node:fs'),path=require('node:path'),zlib=require('node:zlib');
const assert=require('node:assert/strict');
const data=path.resolve(__dirname,'../..'),out=path.join(__dirname,'../assets');
const width=1280,height=1984,stride=width*4+1,raw=Buffer.alloc(height*stride);
function bitmap(name){
  const b=fs.readFileSync(path.join(data,'texture',name));
  const w=b.readUInt32LE(18),h=b.readUInt32LE(22),pixels=b.readUInt32LE(10);
  const palette=14+b.readUInt32LE(14),bits=b.readUInt16LE(28);
  assert([8,24].includes(bits) && !b.readUInt32LE(30),name);
  const pitch=Math.ceil(w*bits/32)*4;
  return (u,v)=>{
    const x=Math.max(0,Math.min(w-1,Math.floor(u*w)));
    const y=Math.max(0,Math.min(h-1,Math.floor(v*h)));
    const p=pixels+(h-1-y)*pitch;
    const i=bits===8?palette+4*b[p+x]:p+3*x;
    return [b[i+2],b[i+1],b[i]];
  };
}
function model(file){
  const b=fs.readFileSync(path.join(data,'model',file+'.rsm'));
  assert.equal(b.toString('ascii',0,4),'GRSM');
  assert.equal(b.readUInt16BE(4),0x0104);
  let i=31;
  function uint(){const n=b.readUInt32LE(i);i+=4;return n}
  function real(){const n=b.readFloatLE(i);i+=4;return n}
  const list=read=>Array.from({length:uint()},read);
  const textures=list(()=>{
    const s=b.toString('latin1',i,i+40).split('\0')[0];i+=40;
    return bitmap(s.replaceAll('\\','/'));
  });
  i+=40;
  assert.equal(uint(),1,file);
  i+=80;
  const materials=list(()=>textures[uint()]);
  i+=88;
  const vertices=list(()=>[real(),real(),real()]);
  const uv=list(()=>{i+=4;return [real(),real()]});
  return list(()=>{
    const face=Array.from({length:7},(_,j)=>b.readUInt16LE(i+j*2));i+=24;
    const points=face.slice(0,3).map((v,j)=>[...vertices[v],...uv[face[j+3]]]);
    return {points,sample:materials[face[6]],material:face[6]};
  });
}

// Z-buffer a doble resolución, UV baricéntricas y transparencia por magenta.
function render(ox,oy,w,h,draw){
  const W=2*w,H=2*h,depth=new Float32Array(W*H).fill(-Infinity);
  const colors=new Uint8ClampedArray(W*H*4);
  function triangle(vertices,sample,light){
    const [a,b,c]=vertices.map(([x,y,z,u,v])=>[x*2,y*2,z,u,v]);
    const area=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
    if(Math.abs(area)<1e-5)return;
    const lo=k=>Math.max(0,Math.floor(Math.min(a[k],b[k],c[k])));
    const hi=k=>Math.min(k?H:W,Math.ceil(Math.max(a[k],b[k],c[k])));
    const x0=lo(0),x1=hi(0),y0=lo(1),y1=hi(1);
    for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){
      const dx=x+.5-a[0],dy=y+.5-a[1];
      const t=(dx*(c[1]-a[1])-dy*(c[0]-a[0]))/area;
      const r=((b[0]-a[0])*dy-(b[1]-a[1])*dx)/area,s=1-t-r;
      if(Math.min(s,t,r)<-1e-6)continue;
      const p=x+y*W,z=a[2]*s+b[2]*t+c[2]*r;
      if(z<=depth[p])continue;
      const [red,green,blue]=sample(a[3]*s+b[3]*t+c[3]*r,a[4]*s+b[4]*t+c[4]*r);
      if(red>220 && blue>220 && green<44)continue;
      depth[p]=z;
      const k=p*4;
      colors[k]=red*light;colors[k+1]=green*light;colors[k+2]=blue*light;colors[k+3]=255;
    }
  }
  draw(triangle);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const dest=(oy+y)*stride+1+(ox+x)*4;
    const p=8*(y*W+x),q=p+4*W;
    const n=(colors[p+3]+colors[p+7]+colors[q+3]+colors[q+7])/255;
    if(!n)continue;
    for(let j=0;j<3;j++)raw[dest+j]=(colors[p+j]+colors[p+4+j]+colors[q+j]+colors[q+4+j])/n;
    raw[dest+3]=Math.round(255*n/4);
  }
}

function bridge(wood,front){
  // El modelo de madera de gef_fild07 contiene medio puente, con dos postes.
  const faces=model(wood?'¿ÜºÎ¼ÒÇ°/³ª¹«´Ù¸®':'¿ÜºÎ¼ÒÇ°/ÀÌÁî·çµå´Ù¸®');
  const slope=wood?.16:.21;
  render(wood?640:0,front?704:256,640,front?320:448,triangle=>{
    for(const side of wood?[1,-1]:[1])for(const {points,sample,material} of faces){
      const railing=points.every(([,y,z])=>y<0 && (wood||z>95));
      if(front && !railing)continue;
      const projected=points.map(([x,y,z,u,v])=>{
        const along=wood?side*(x-400.2)*.30:x*5.1;
        const across=-y*(wood?.314:3.35);
        const high=wood?z*.216:(z-95.3)*3.16;
        const floorY=slope*along+across;
        return [320+along-slope*across/.36,185+floorY-high,floorY+high*.5625,u,v];
      });
      const top=points.every(p=>Math.abs(points[0][2]-p[2])<.1);
      const light=wood?(material===0?1.04:.95):top?1:points.some(p=>p[2]<91)?.69:.85;
      triangle(projected,sample,light);
    }
  });
}

function scenery(col,file,size,row=0){
  const faces=model(file),all=faces.flatMap(f=>f.points);
  const min=k=>Math.min(...all.map(p=>p[k])),max=k=>Math.max(...all.map(p=>p[k]));
  const x0=(min(0)+max(0))/2,y0=(min(1)+max(1))/2,z0=min(2);
  const scale=size/Math.max(max(0)-min(0),max(2)-z0);
  render(col*256,1024+row*320,256,320,triangle=>{
    for(const {points,sample} of faces){
      triangle(points.map(([x,y,z,u,v])=>{
        const d=(y0-y)*scale,h=(z-z0)*scale;
        return [128+(x-x0)*scale,232+d*.60-h*.8,d*.8+h*.60,u,v];
      }),sample,1);
    }
  });
}
// La tercera celda queda transparente para conservar las coordenadas del resto.
const tiles=['prt_ÃÊ¿ø01','prt_Èë02',null,'prt_ÃÊ¿ø04','°ÔÆæ¾ð´ö-08'];
tiles.forEach((file,i)=>{
  if(!file)return;
  const sample=bitmap('ÇÊµå¹Ù´Ú/'+file+'.bmp');
  for(let y=0;y<256;y++)for(let x=0;x<256;x++){
    const k=y*stride+1+(i*256+x)*4;
    const [r,g,b]=sample(x/256,y/256);
    raw[k]=r;raw[k+1]=g;raw[k+2]=b;raw[k+3]=255;
  }
});
for(const wood of [false,true])for(const front of [false,true])bridge(wood,front);
// El pilar se sumerge en el cauce, debajo del arco. Solo afecta a su alfa.
for(let y=0;y<448;y++)for(let x=0;x<640;x++){
  const d=y-185-.21*(x-320);
  raw[(256+y)*stride+1+x*4+3]*=Math.max(0,Math.min(1,(217-d)/36));
}
scenery(0,'³ª¹«ÀâÃÊ²É/³ª¹«01',247);
scenery(1,'³ª¹«ÀâÃÊ²É/³ª¹«02',247);
scenery(2,'³ª¹«ÀâÃÊ²É/´ýºÒ01',210);
scenery(3,'³ª¹«ÀâÃÊ²É/¹ö¼¸01',180);
scenery(4,'³ª¹«ÀâÃÊ²É/´ýºÒ02',206);
// Campo seco. Las columnas comparten la misma ancla de suelo que las riberas.
const flora='³ª¹«ÀâÃÊ²É/';
for(const [i,name] of ['¼±ÀÎÀå01','¼±ÀÎÀå02','¼±ÀÎÀå03','¾ßÀÚ¼ö01','¾ßÀÚ¼ö02'].entries())
  scenery(i,flora+name,230,1);
scenery(0,'¸ð·ÎÄÚ/°Å´ë¾Ï¼®01',196,2);
scenery(1,flora+'³ª¹«03',240,2);
scenery(2,flora+'ÆäÀÌ¿æ-³ª¹«01',240,2);
scenery(3,flora+'³ª¹«07',240,2);
function chunk(type,data){
  const block=Buffer.alloc(data.length+12);
  block.writeUInt32BE(data.length);block.write(type,4);data.copy(block,8);
  block.writeUInt32BE(zlib.crc32(block.subarray(4,-4)),block.length-4);
  return block;
}
const header=Buffer.alloc(13);
header.writeUInt32BE(width);header.writeUInt32BE(height,4);header[8]=8;header[9]=6;
const output=require('./exportar.cjs');
output(out,'riberas.png',Buffer.concat([
  Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',header),chunk('IDAT',zlib.deflateSync(raw)),chunk('IEND',Buffer.alloc(0))
]));
output(out,'water000.jpg',fs.readFileSync(path.join(data,'texture/¿öÅÍ/water000.jpg')));
