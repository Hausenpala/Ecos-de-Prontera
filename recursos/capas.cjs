'use strict';
const {execFileSync}=require('node:child_process'),assert=require('node:assert/strict');
const write=require('./exportar.cjs'),png=require('./png.cjs');
// Solo códec. Geometría, iluminación y separación por profundidad se calculan en JS.
function webp(dir,name,width,height,input){
  const script='import sys;from PIL import Image;im=Image.frombytes("RGBA",('+width+','+height+'),sys.stdin.buffer.read());im.save(sys.stdout.buffer,"WEBP",quality=90,method=4)';
  const data=execFileSync(process.env.PYTHON||'python',['-c',script],{input,maxBuffer:32*1024*1024});
  assert.equal(data.toString('ascii',8,12),'WEBP');
  write(dir,name+'.webp',data);
}
function pack(dir,plan,bake,division){
  const {W,H,unit,pixels,ground,ids,roots}=bake;
  const {map,cols,rows,open}=plan;
  const [left,top,width,height]=map.grid.frame;
  // Etiqueta por píxel visible. Nunca se dibuja por segunda vez el mismo objeto.
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const id=ids[y*W+x];if(!id)continue;
    const b=roots[id];
    b.l=Math.min(b.l,x);b.t=Math.min(b.t,y);b.r=Math.max(b.r,x+1);b.b=Math.max(b.b,y+1);
    if(!b.visible&&y<=b.y){
      const u=Math.floor((x/unit-left)*cols/width),v=rows-1-Math.floor((y/unit-top)*rows/height);
      if(u>=0&&u<cols&&v>=0&&v<rows&&open[v*cols+u])b.visible=true;
    }
  }
  const layers=roots.slice(1).filter(b=>b.visible&&b.b-b.t>12&&b.r-b.l>5).sort((a,b)=>(b.b-b.t)-(a.b-a.t));
  const atlasWidth=/^(gef|pay|moc)_fild/.test(plan.map.code)?4096:2048;
  let x=1,y=1,row=0;
  map.layers=[];
  for(const b of layers){
    const w=b.r-b.l,h=b.b-b.t;
    if(x+w>=atlasWidth){x=1;y+=row+2;row=0}
    assert(x+w<atlasWidth&&y+h<=4095,'Dividir atlas de '+map.code);
    b.sx=x;b.sy=y;
    map.layers.push([x,y,w,h,b.l,b.t,Math.round(b.x),Math.round(b.y)]);
    row=Math.max(row,h);x+=w+2;
  }
  const atlasHeight=y+row+1;
  const atlas=Buffer.alloc(atlasHeight*atlasWidth*4);
  for(let p=0;p<ids.length;p++){
    const id=ids[p];if(!id)continue;
    const b=roots[id];
    if(b.sx){
      const q=((Math.floor(p/W)-b.t+b.sy)*atlasWidth+p%W-b.l+b.sx)*4;
      atlas.writeUInt32LE(pixels.readUInt32LE(p*4),q);
    }else ground.writeUInt32LE(pixels.readUInt32LE(p*4),p*4);
  }
  const code=map.code;
  map.division=division;
  if(layers.length)png(dir,code+'-objetos',atlasWidth,atlasHeight,atlas);
  // Respaldo panorámico y mosaicos con un píxel compartido en cada orilla.
  const thumb=Buffer.alloc(1056*828*4);
  for(let y=0;y<H;y+=division)for(let x=0;x<W;x+=division){
    const q=4*(y/division*1056+x/division);
    let r=0,g=0,b=0;
    for(let j=0;j<division;j++)for(let i=0;i<division;i++){
      const p=4*((y+j)*W+x+i);
      r+=ground[p];g+=ground[p+1];b+=ground[p+2];
    }
    const n=division*division;
    thumb[q]=r/n;thumb[q+1]=g/n;thumb[q+2]=b/n;thumb[q+3]=255;
  }
  png(dir,code,1056,828,thumb);
  const tile=Buffer.alloc(1058*830*4);
  for(let j=0;j<division;j++)for(let i=0;i<division;i++){
    for(let a=0;a<830;a++){
      const start=(Math.max(0,Math.min(H-1,j*828+a-1))*W+i*1056)*4;
      const dest=a*1058*4;
      ground.copy(tile,dest+4,start,start+1056*4);
      tile.writeUInt32LE(ground.readUInt32LE(i?start-4:start),dest);
      tile.writeUInt32LE(ground.readUInt32LE(start+4*(i===division-1?1055:1056)),dest+1057*4);
    }
    webp(dir,code+'-'+(j*division+i),1058,830,tile);
  }
  console.log(code,layers.length,'objetos en primer plano ·',atlasWidth,atlasHeight,'·',division**2,'sectores');
}
module.exports=pack;
