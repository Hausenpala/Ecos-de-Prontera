'use strict';
// Empaqueta las capas de los SPR/ACT locales, sin tocar el atlas original.
const fs=require('node:fs'),path=require('node:path'),zlib=require('node:zlib');
const root=path.join(__dirname,'..','..'),out=path.join(__dirname,'..','assets');
const files=new Map();
const kr=new TextDecoder('euc-kr');
const bases=path.join(root,'sprite','Main Hands');
for(const f of fs.readdirSync(bases,{recursive:true})){
  if(/\.spr$/i.test(f))files.set(kr.decode(Buffer.from(path.parse(f).name,'latin1')),path.join(bases,f));
}
function png(name,w,h,rgba){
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
  fs.writeFileSync(path.join(out,name+'.png'),Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',head),chunk('IDAT',zlib.deflateSync(raw)),chunk('IEND',Buffer.alloc(0))]));
}
const itemsDir=path.join(root,'texture','À¯ÀúÀÎÅÍÆäÀÌ½º','item');
const bmp=new Map(fs.readdirSync(itemsDir).map(f=>[kr.decode(Buffer.from(f,'latin1')).toLowerCase(),f]));
function icon(id,source=id){
  const p=path.join(itemsDir,bmp.get(source+'.bmp'));
  const b=fs.readFileSync(p),w=b.readInt32LE(18),h=b.readInt32LE(22),depth=b.readUInt16LE(28);
  const pixels=Buffer.alloc(w*h*4),stride=Math.ceil(w*depth/32)*4;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const pos=b.readUInt32LE(10)+(h-1-y)*stride+x*depth/8;
    const i=depth===8?14+b.readInt32LE(14)+4*b[pos]:pos;
    if(b[i]>240&&b[i+1]<18&&b[i+2]>240)continue;
    pixels.set([b[i+2],b[i+1],b[i],255],4*(y*w+x));
  }
  png(id,w,h,pixels);
}
function read(name){
  const file=files.get(name);
  if(!file)throw Error(name);
  const b=fs.readFileSync(file),rle=b.readUInt16LE(2)>=513;
  let n=b.readUInt16LE(2)>=512?8:6;
  const frames=Array.from({length:b.readUInt16LE(4)},()=>{
    const w=b.readUInt16LE(n),h=b.readUInt16LE(n+2);
    n+=4;
    const end=rle?n+2+b.readUInt16LE(n):n+w*h;
    if(rle)n+=2;
    const data=Buffer.alloc(w*h*4);
    for(let j=0;n<end;){
      const color=b[n++];
      if(!color){j+=rle?(b[n++]||1):1;continue}
      const start=b.length-1024+color*4;
      b.copy(data,4*j,start,start+3);data[j++*4+3]=255;
    }
    return {w,h,data};
  });
  const a=fs.readFileSync(file.replace(/\.spr$/i,'.act')),version=a.readUInt16LE(2);
  let pos=16;
  function int(){pos+=4;return a.readInt32LE(pos-4)}
  return Array.from({length:a.readUInt16LE(4)},()=>Array.from({length:int()},()=>{
    pos+=32;
    const layers=Array.from({length:int()},()=>{
      const x=int(),y=int(),id=int(),flip=int();
      pos+=version>=517?28:version>=516?20:16;
      return {x,y,frame:frames[id],flip};
    }).filter(l=>l.frame);
    int();
    const anchors=Array.from({length:int()},()=>[int(),int(),int(),int()]);
    const [,x=0,y=0]=anchors[0]||[];
    return {layers,x,y};
  }));
}
const width=4096,buf=Buffer.alloc(width*4096*4),clips={},boxes=[];
let u=1,v=1,rowHeight=0;
function paint(layers){
  const left=Math.min(...layers.map(l=>l.x)),top=Math.min(...layers.map(l=>l.y));
  const w=Math.max(...layers.map(l=>l.x+l.frame.w))-left,h=Math.max(...layers.map(l=>l.y+l.frame.h))-top;
  if(!w||!h||!Number.isFinite(w+h))throw Error('Fotograma vacío');
  if(u+w>=width){u=1;v+=rowHeight+2;rowHeight=0}
  if(v+h>=4096)throw Error('Atlas lleno');
  for(const {frame,x,y,flip} of layers)for(let j=0;j<frame.h;j++)for(let i=0;i<frame.w;i++){
    const src=(j*frame.w+(flip?frame.w-i-1:i))*4;
    if(frame.data[src+3])frame.data.copy(buf,4*((v+y-top+j)*width+u+x-left+i),src,src+4);
  }
  boxes.push([u,v,w,h,2]);u+=w+2;rowHeight=Math.max(rowHeight,h);
  return [boxes.length-1,left,top];
}
const hair=read('1_남');
for(const [id,body,weapon,attack] of [['lord','로드나이트','기사_남_검',80],['sniper','스나이퍼','헌터_남_활',88],['high','하이위저드','위저드_남_롯드',80],
  ['thief','도둑','도둑_남_단검',80],['assassin','어세신','어세신_남_단검',80],['cross','어쌔신크로스','어세신_남_단검',80]]){
  const base=read(body+'_남'),actions={idle:[0],walk:[8],cast:[96],attack:[attack,weapon]};
  if(id==='assassin'||id==='cross')actions.katar=[88,'어세신_남_카타르_카타르'];
  if(id==='lord')Object.assign(actions,{twoHandSword:[80,'기사_남_양손검'],spear:[88,'기사_남_창']});
  clips[id]={};
  for(const [key,[action,hand]] of Object.entries(actions)){
    const arm=hand&&read(hand);
    for(let face=0;face<8;face++){
      const a=action+face;
      clips[id][key+face]=base[a].slice(0,key==='idle'?1:undefined).map((part,t)=>{
        const layers=[];
        function add(p,x=0,y=0){
          for(const l of p.layers)layers.push({...l,x:x+l.x-Math.floor(l.frame.w/2),y:y+l.y-Math.floor(l.frame.h/2)});
        }
        const head=hair[a][t]||hair[a][0];
        const overlay=arm?.[a]?.[t];
        if(overlay&&face>=3&&face<=5)add(overlay);
        add(part);
        add(head,part.x-head.x,part.y-head.y);
        if(overlay&&(face<3||face>5))add(overlay);
        return [...paint(layers),a,part.x,part.y];
      });
    }
  }
}
// Los monstruos comparten el atlas. Muestrea el ciclo completo sin repetir poses.
for(const id of ['rocker','roda_frog','creamy','vocal','smokie','yoyo','zombie','vagabond_wolf']){
  files.set(id,path.join(root,'sprite','Monstruos y Pjs',id+'.spr'));
  const act=read(id);
  clips[id]={};
  for(const [key,offset,max] of [['idle',0,1],['walk',8,8],['attack',16,8],['hit',24,3]]){
    for(let d=0;d<8;d++){
      const seq=act[offset+d],count=Math.min(seq.length,max);
      clips[id][key+d]=Array.from({length:count},(_,i)=>{
        const part=seq[Math.floor(i*seq.length/count)];
        return paint(part.layers.map(l=>({...l,x:l.x-Math.floor(l.frame.w/2),y:l.y-Math.floor(l.frame.h/2)})));
      });
    }
  }
}
png('advanced',width,v+rowHeight+1,buf);
fs.writeFileSync(path.join(out,'advanced.js'),'const advancedFrames='+JSON.stringify({clips,boxes})+';\n');
for(const id of 'lk_aurablade lk_concentration lk_spiralpierce lk_headcrush lk_jointbeat lk_berserk sn_sight sn_falconassault sn_sharpshooting sn_windwalk hw_magicpower hw_napalmvulcan hw_gravitation hw_ganbantein'.split(' '))icon(id);
for(const id of 'tf_steal tf_hiding tf_detoxify as_katar as_sonicblow as_grimtooth as_enchantpoison as_venomdust as_venomknife as_cloaking asc_edp asc_breaker asc_meteorassault asc_katar'.split(' '))icon(id);
for(const [id,name] of Object.entries({badge:'마패',concentration:'집중포션',stiletto:'스틸레토',katar:'카타르',firekatar:'불의카타르'}))icon(id,name);
console.log(boxes.length,'fotogramas',width,v+rowHeight+1);
