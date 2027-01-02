'use strict';
// Cámara ortográfica fija. El plano de los pies se registra con GAT, sin encoger
// la retícula al proyectar una pendiente. Sólo se resuelve profundidad al hornear.
const {rotation}=require('./escena.cjs');
const path=require('node:path'),{execFileSync}=require('node:child_process');
const codec=process.env.PYTHON||'python';
function waterRGB(type){
  const file=path.resolve(__dirname,'../../texture/¿öÅÍ/water'+type+'00.jpg');
  const bytes=execFileSync(codec,['-c','from PIL import Image;import sys;im=Image.open(sys.argv[1]);assert im.width==im.height;sys.stdout.buffer.write(im.convert("RGB").tobytes())',file]);
  return {bytes,side:Math.sqrt(bytes.length/3)};
}
function bake(scene,plan,style,division){
  const {gnd,gat,w,h,cells,faces,objects,sun,ambient,water}=scene;
  const {nearest,open,cols,rows,map}=plan;
  const [left,top,width,height]=map.grid.frame;
  const W=1056*division,H=828*division,size=W*H,unit=division/3;
  const sx=width*unit/(10*w),sy=height*unit/(10*h),up=sx*.63;
  const pixels=Buffer.alloc(size*4),rgb=new Uint8ClampedArray(pixels.buffer,pixels.byteOffset,pixels.length);
  const depth=new Float32Array(size).fill(-Infinity);
  const {bytes:waterTile,side}=waterRGB(scene.waterType);
  const sea=style==='sea',cave=style==='cave';
  const fog=sea?[5,17,26]:cave?[12,9,11]:[9,17,12];
  const tint=sea?[.80,1.02,1.17]:cave?[1.08,1.01,.97]:[1,1.03,.95];
  const illumination=tint.map((n,i)=>n*(.79+.32*Math.min(1.2,ambient[i]+sun[i])));
  function cell(x,z){return Math.max(0,Math.min(cols-1,Math.floor(x/5)))+cols*Math.max(0,Math.min(rows-1,Math.floor(z/5)))}
  // Campo de alturas de referencia. Suavizar solo las alturas, nunca los pasos.
  let base=new Float32Array(cols*rows),tmp=base.slice();
  for(let k=0;k<base.length;k++){
    const p=14+20*nearest[k];
    base[k]=(gat.readFloatLE(p)+gat.readFloatLE(p+4)+gat.readFloatLE(p+8)+gat.readFloatLE(p+12))/4;
  }
  for(let j=0;j<4;j++){
    for(let i=0;i<base.length;i++)tmp[i]=(4*base[i]+(base[i-1]??base[i])+(base[i+1]??base[i])+(base[i-cols]??base[i])+(base[i+cols]??base[i]))/8;
    [base,tmp]=[tmp,base];
  }
  function project(x,y,z,floor=base[cell(x,z)]){
    return [(left*unit+x*sx),(top+height)*unit-z*sy+(y-floor)*up,-z*up-y*sy,y,x,z];
  }
  const ids=new Uint16Array(size);
  let id=0;
  function triangle(a,b,c,face,i,j,k,shade){
    if(!face?.texture)return;
    const area=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
    if(Math.abs(area)<.00001)return;
    const x0=Math.max(0,Math.floor(Math.min(a[0],b[0],c[0]))),x1=Math.min(W,Math.ceil(Math.max(a[0],b[0],c[0])));
    const y0=Math.max(0,Math.floor(Math.min(a[1],b[1],c[1]))),y1=Math.min(H,Math.ceil(Math.max(a[1],b[1],c[1])));
    const {uv,light}=face,ua=uv[i],ub=uv[j],uc=uv[k];
    let texture=face.texture;
    const du=(ub[0]-ua[0])*(uc[1]-ua[1])-(ub[1]-ua[1])*(uc[0]-ua[0]);
    while(texture.next&&Math.abs(du*texture.w*texture.h/area)>2.8)texture=texture.next;
    const ax=(c[1]-a[1])/area,ay=(a[0]-c[0])/area,bx=(a[1]-b[1])/area,by=(b[0]-a[0])/area;
    for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){
      const dx=x+.5-a[0],dy=y+.5-a[1],t=dx*ax+dy*ay,r=dx*bx+dy*by,s=1-t-r;
      if(Math.min(s,t,r)<-.000001)continue;
      const p=x+y*W,z=a[2]*s+b[2]*t+c[2]*r;
      if(z<depth[p])continue;
      const u=ua[0]*s+ub[0]*t+uc[0]*r,v=ua[1]*s+ub[1]*t+uc[1]*r;
      const tx=Math.floor((id?u-Math.floor(u):Math.max(0,Math.min(.999999,u)))*texture.w);
      const ty=Math.floor((id?v-Math.floor(v):Math.max(0,Math.min(.999999,v)))*texture.h);
      const color=texture.rgb[ty*texture.w+tx];
      if(color<0)continue;
      let bright=shade,lr=0,lg=0,lb=0;
      if(light){
        const px=.5+6*(i===0?t:1-t),py=.5+6*(i===0?r:1-r);
        const ix=px|0,iy=py|0,fx=px-ix,fy=py-iy;
        const v=ix+iy*8,L=light+v,A=light+64+v*3;
        const f=(gnd[L]*(1-fx)+gnd[L+1]*fx)*(1-fy)+(gnd[L+8]*(1-fx)+gnd[L+9]*fx)*fy;
        bright*=.28+.72*f/255;
        const mix=n=>((gnd[n]*(1-fx)+gnd[n+3]*fx)*(1-fy)+(gnd[n+24]*(1-fx)+gnd[n+27]*fx)*fy)*.47;
        lr=mix(A+2);lg=mix(A+1);lb=mix(A);
      }
      const tone=n=>a[6]?s*a[6][n]+t*b[6][n]+r*c[6][n]:1;
      let red=(color>>>16)*bright*tone(0)+lr,green=((color>>8)&255)*bright*tone(1)+lg,blue=(color&255)*bright*tone(2)+lb;
      const yWorld=a[3]*s+b[3]*t+c[3]*r;
      if(yWorld>water){
        const n=3*((x%side)+side*(y%side)),mix=Math.min(.63,.18+(yWorld-water)*.017);
        red=red*(1-mix)+waterTile[n]*mix;green=green*(1-mix)+waterTile[n+1]*mix;blue=blue*(1-mix)+waterTile[n+2]*mix;
      }
      depth[p]=z;ids[p]=id;
      rgb[p*4]=red*illumination[0];rgb[p*4+1]=green*illumination[1];rgb[p*4+2]=blue*illumination[2];rgb[p*4+3]=255;
    }
  }
  function quad(v,face,shade=1){
    triangle(v[0],v[1],v[2],face,0,1,2,shade);
    triangle(v[3],v[2],v[1],face,3,2,1,shade);
  }
  function point(x,z,p){
    const v=project(10*x,gnd.readFloatLE(p),10*z);
    const at=cells+28*(Math.min(x,w-1)+w*Math.min(z,h-1));
    v[6]=faces[gnd.readInt32LE(at+16)]?.tint||[1,1,1];
    return v;
  }
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
    const p=cells+28*(i+j*w),north=p+28*w;
    const a=point(i,j,p),b=point(i+1,j,p+4),c=point(i,j+1,p+8),d=point(i+1,j+1,p+12);
    quad([a,b,c,d],faces[gnd.readInt32LE(p+16)]);
    if(j<h-1&&gnd.readInt32LE(p+20)>=0)
      quad([c,d,point(i,j+1,north),point(i+1,j+1,north+4)],faces[gnd.readInt32LE(p+20)],.87);
    // Una cara este es de canto con esta cámara (sin rotación horizontal).
  }
  // Atenuar hacia la roca sin inventar nuevas plataformas o cambiar la malla.
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const p=(x+y*W)*4;
    const gx=(x-left*unit)/sx,gz=((top+height)*unit-y)/sy;
    const at=nearest[cell(gx,gz)];
    const distance=Math.hypot(gx/5-(at%cols+.5),gz/5-(Math.floor(at/cols)+.5));
    const factor=Math.max(.08,Math.min(1,1.16-distance*.085));
    for(let k=0;k<3;k++)rgb[p+k]=fog[k]+rgb[p+k]*factor*(sea?.92:.97);
    rgb[p+3]=255;
  }
  const ground=Buffer.from(pixels),roots=[null];
  for(const item of objects){
    const [px,py,pz,rx,ry,rz,xs,ys,zs]=item.transform,x=px+w*5,z=pz+h*5;
    const level=base[cell(x,z)],anchor=project(x,py,z,level);
    roots.push({x:anchor[0],y:anchor[1],l:W,r:0,t:H,b:0,visible:false});
    id++;
    for(const mesh of item.meshes){
      const vertices=mesh.points.map(([u,v,w])=>{
        let t=[u*xs,v*ys,w*zs];
        if(rz)t=rotation(t,rz*Math.PI/180,[0,0,1]);
        if(rx)t=rotation(t,rx*Math.PI/180,[1,0,0]);
        if(ry)t=rotation(t,-ry*Math.PI/180,[0,1,0]);
        return project(x+t[0],py+t[1],z+t[2],level);
      });
      // Con cámara fija se ven las tapas BLACK.BMP del techo y la zona negra
      // de dong-ki. Conservar su geometría y tomar la piedra de la misma pieza.
      const stone=mesh.faces.find(f=>!/^black\.bmp$/i.test(f.texture.file))?.texture;
      const summit=mesh.points.reduce((a,p)=>Math.min(a,p[1]),Infinity);
      for(const face of mesh.faces){
        const [a,b,c]=face.indices.map(i=>vertices[i]);
        const nx=(b[3]-a[3])*(c[5]-a[5])-(b[5]-a[5])*(c[3]-a[3]);
        const ny=(b[5]-a[5])*(c[4]-a[4])-(b[4]-a[4])*(c[5]-a[5]);
        const nz=(b[4]-a[4])*(c[3]-a[3])-(b[3]-a[3])*(c[4]-a[4]);
        const light=.77+.34*Math.abs((nx*.42+ny*.80+nz*.42)/(Math.hypot(nx,ny,nz)||1));
        const cap=stone&&(/^black\.bmp$/i.test(face.texture.file)||
          (/dong-ki\.bmp$/i.test(face.texture.file)&&face.indices.every(i=>mesh.points[i][1]<summit+.21)));
        if(cap){
          const uv=[a,b,c].map(p=>[p[4]/28,p[5]/28]);
          triangle(a,b,c,{texture:stone,uv},0,1,2,.73);
        }else triangle(a,b,c,face,0,1,2,light);
      }
    }
  }
  return {W,H,unit,pixels,ground,ids,roots,fog};
}
module.exports=bake;
