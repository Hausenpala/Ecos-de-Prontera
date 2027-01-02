'use strict';
// Lectores locales. Un formato desconocido debe detener la preparación del piso.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../..');
const text=(b,p,n)=>b.toString('latin1',p,p+n).split('\0')[0];
const vec=(b,p,n)=>Array.from({length:n},(_,j)=>b.readFloatLE(p+j*4));
function read(file,magic,version){
  const target=path.resolve(root,file.replaceAll('\\','/'));
  assert(target.startsWith(root+path.sep),'Ruta inválida');
  const b=fs.readFileSync(target);
  assert.equal(b.toString('ascii',0,4),magic,file);
  assert.equal(b.readUInt16BE(4),version,'Versión no ensayada en '+file);
  return b;
}
function catalog(){
  const names=fs.readdirSync(root),files=new Map(names.map(n=>[n.toLowerCase(),n]));
  const table=new Map(new TextDecoder('euc-kr').decode(fs.readFileSync(path.join(root,'mapNameTable.txt')))
    .split(/\r?\n/).map(l=>l.split('#')).map(([code,title])=>[code.toLowerCase(),title]));
  return [...files.keys()].filter(k=>k.endsWith('.rsw')).sort().map(rsw=>{
    const code=rsw.slice(0,-4);
    const versions=['rsw','gnd','gat'].map(e=>{
      const name=files.get(code+'.'+e);
      if(!name)return '-';
      const fd=fs.openSync(path.join(root,name),'r'),head=Buffer.alloc(6);
      try{fs.readSync(fd,head)}finally{fs.closeSync(fd)}
      return head[4]+'.'+head[5];
    });
    return {code,label:table.get(rsw)||'',versions:versions.join('/'),compatible:versions.join('/')==='2.1/1.7/1.2'};
  });
}
function bitmap(file){
  const b=fs.readFileSync(path.join(root,'texture',file.replaceAll('\\','/')));
  const w=b.readInt32LE(18),h=b.readInt32LE(22),off=b.readUInt32LE(10),bits=b.readUInt16LE(28);
  assert(b.toString('ascii',0,2)==='BM'&&w>0&&h>0&&[8,24].includes(bits)&&!b.readUInt32LE(30),'Revisar textura '+file);
  const pitch=Math.ceil(w*bits/32)*4,base=14+b.readUInt32LE(14),rgb=new Int32Array(w*h);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const p=off+(h-1-y)*pitch,q=bits===8?base+4*b[p+x]:p+3*x;
    const r=b[q+2],g=b[q+1],blue=b[q];
    rgb[y*w+x]=r>220&&blue>220&&g<44?-1:(r<<16)|(g<<8)|blue;
  }
  // Pirámide de muestras para superficies que se reducen en la proyección.
  const full={w,h,rgb,file};
  for(let src=full;src.w>=4&&src.h>=4&&!(src.w%2||src.h%2);src=src.next){
    const w=src.w/2,h=src.h/2,dst=new Int32Array(w*h);
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const a=2*y*src.w+2*x;
      let r=0,g=0,b=0,n=0;
      for(const p of [a,a+1,a+src.w,a+src.w+1]){
        const c=src.rgb[p];if(c<0)continue;
        r+=c>>16;g+=(c>>8)&255;b+=c&255;n++;
      }
      dst[y*w+x]=n<2?-1:((r/n)<<16)|((g/n)<<8)|(b/n|0);
    }
    src.next={w,h,rgb:dst};
  }
  return full;
}
function rotation([x,y,z],angle,[a,b,c]){
  const co=Math.cos(angle),si=Math.sin(angle),d=(a*x+b*y+c*z)*(1-co);
  return [x*co+a*d+(b*z-c*y)*si,y*co+b*d+(c*x-a*z)*si,z*co+c*d+(a*y-b*x)*si];
}
// Pose de referencia de la jerarquía RSM 1.4. No anima nodos durante la partida.
function model(file,tex){
  const b=read('model/'+file,'GRSM',0x104);
  let i=31;
  function uint(){const n=b.readUInt32LE(i);i+=4;return n}
  function str(){const s=text(b,i,40);i+=40;return s}
  function floats(n){i+=n*4;return vec(b,i-n*4,n)}
  const list=fn=>{const n=uint();assert(n<1000000,'Conteo RSM '+file);return Array.from({length:n},fn)};
  const materials=list(()=>tex(str())),main=str(),nodes=new Map();
  const meshes=list(()=>{
    const name=str(),parent=str(),textures=list(()=>materials[uint()]);
    const m=floats(9),offset=floats(3),shift=floats(3),[angle,...axis]=floats(4),scale=floats(3);
    const vertices=list(()=>floats(3)),uv=list(()=>{i+=4;return floats(2)});
    const faces=list(()=>{
      const ids=Array.from({length:7},(_,k)=>b.readUInt16LE(i+2*k));i+=24;
      assert(textures[ids[6]],'Material RSM '+file);
      return {indices:ids.slice(0,3),uv:ids.slice(3,6).map(j=>uv[j]),texture:textures[ids[6]]};
    });
    const keys=uint();i+=keys*20;
    assert(i<=b.length,file);
    const node={name,parent,m,offset,shift,angle,axis,scale,vertices,faces};
    nodes.set(name,node);
    return node;
  });
  const all=[];
  for(const node of meshes){
    const {m,vertices,offset}=node;
    node.points=vertices.map(([x,y,z])=>{
      let v=offset.map((a,k)=>a+x*m[k]+y*m[k+3]+z*m[k+6]);
      let depth=0;
      for(let p=node;p;p=p.name===main?null:nodes.get(p.parent)){
        assert(++depth<=meshes.length,'Ciclo RSM '+file);
        v=rotation(v.map((a,k)=>a*p.scale[k]),p.angle,p.axis);
        if(p.name!==main)v=v.map((a,k)=>a+p.shift[k]);
      }
      all.push(v);
      return v;
    });
  }
  const lo=[Infinity,Infinity,Infinity],hi=lo.map(n=>-n);
  for(const v of all)for(let k=0;k<3;k++){lo[k]=Math.min(lo[k],v[k]);hi[k]=Math.max(hi[k],v[k])}
  for(const v of all){v[0]-=(lo[0]+hi[0])/2;v[1]-=hi[1];v[2]-=(lo[2]+hi[2])/2}
  return meshes;
}
function scene(code){
  const rsw=read(code+'.rsw','GRSW',0x201),gnd=read(code+'.gnd','GRGN',0x107),gat=read(code+'.gat','GRAT',0x102);
  const textures=new Map(),models=new Map(),objects=[];
  function tex(f){
    if(!textures.has(f))textures.set(f,bitmap(f));
    return textures.get(f);
  }
  const int=i=>gnd.readUInt32LE(i);
  const w=int(6),h=int(10),n=int(18),stride=int(22),light=26+n*stride;
  assert.equal(gat.readUInt32LE(6),2*w);assert.equal(gat.readUInt32LE(10),2*h);
  assert.equal(gat.length,14+w*h*80);
  assert.equal(gnd.readFloatLE(14),10);
  assert(int(light+4)===8&&int(light+8)===8&&int(light+12)===1,'Lightmaps '+code);
  const f=light+16+int(light)*256,cells=f+4+40*int(f);
  assert.equal(cells+w*h*28,gnd.length);
  const tiles=Array.from({length:n},(_,j)=>tex(text(gnd,26+j*stride,stride)));
  const faces=Array.from({length:int(f)},(_,j)=>{
    const p=f+4+j*40,c=vec(gnd,p,8),l=gnd.readUInt16LE(p+34);
    return {texture:tiles[gnd.readUInt16LE(p+32)],light:l<int(light)?light+16+l*256:0,
      tint:[gnd[p+38]/255,gnd[p+37]/255,gnd[p+36]/255],uv:c.slice(0,4).map((a,k)=>[a,c[k+4]])};
  });
  let p=246;
  for(let i=0;i<rsw.readUInt32LE(242);i++){
    const type=rsw.readUInt32LE(p);
    assert(type>0&&type<=4,'Objeto RSW '+code+' en '+p);
    if(type===1){
      const file=text(rsw,p+56,80);
      if(!models.has(file))models.set(file,model(file,tex));
      objects.push({file,meshes:models.get(file),transform:vec(rsw,p+216,9)});
    }
    p+=[0,252,112,196,120][type];
  }
  assert.equal(rsw.length-p,65520,'Árbol de escena '+code);
  return {code,gnd,gat,w,h,faces,cells,objects,resources:[models.size,textures.size],
    sun:vec(rsw,198,3),ambient:vec(rsw,210,3),water:rsw.readFloatLE(166),waterType:rsw.readUInt32LE(170)};
}
module.exports={scene,catalog,rotation};
