'use strict';
// node recursos/profesiones.cjs --morroc [--verificar]
const path=require('node:path'),output=require('./exportar.cjs');
const sources={"drops":"drops","andre":"andre","piere":"piere","deniro":"deniro","vitata":"vitata","ant_egg":"ant_egg","frilldora":"frilldora","metaller":"metaller","side_winder":"side_winder","mummy":"mummy","verit":"mutant_verit","ancient_mummy":"ancient_mummy","maya":"maya","scorpion_king":"scorpion"};
const geffenSources={"kobold_2":"kobold_2","kobold_3":"kobold_3","kobold_archer":"kobold_archer","orc_skeleton":"orc_skeleton","steel_chonchon":"steel_chocho","argos":"argos","argiope":"argiope","poison_toad":"poison_toad","hunter_fly":"hunter_fly","ghoul":"ghoul","nightmare":"nightmare"};
module.exports=({files,read,paint,boxes,png,root,out,buf,width,geffen})=>{
  const sheet=geffen?'geffen':'desierto';
  const clips={},deaths={},poses=new Map();
  for(const [kind,file] of Object.entries(geffen?geffenSources:sources)){
    files.set(kind,path.join(root,'sprite','Monstruos y Pjs',file+'.spr'));
    const actions=read(kind);
    clips[kind]={};deaths[kind]=[];
    for(const [index,key] of ['idle','walk','attack','hit','death'].entries()){
      for(let d=0;d<8;d++){
        const seq=actions[8*index+d].filter(f=>f.layers.length);
        const n=Math.min(seq.length,[2,8,8,3,4][index]);
        if(!n)throw Error(kind+key+d);
        const frames=Array.from({length:n},(_,i)=>{
          const {layers}=seq[index===4?Math.round(i*(seq.length-1)/Math.max(1,n-1)):Math.floor(i*seq.length/n)];
          const id=file+JSON.stringify(layers.map(l=>[l.frame.frameId,l.x,l.y,l.flip]));
          if(!poses.has(id)){
            const parts=layers.map(l=>({...l,x:l.x-(l.frame.w>>1),y:l.y-(l.frame.h>>1)}));
            poses.set(id,{parts,h:Math.max(...parts.map(l=>l.frame.h)),box:[]});
          }
          return poses.get(id).box;
        });
        if(index===4)deaths[kind].push(frames);
        else clips[kind][key+d]=frames;
      }
    }
  }
  // Recortar solo píxeles transparentes, trasladando el ancla la misma distancia.
  for(const pose of poses.values()){
    const parts=[];
    for(const part of pose.parts){
      const {w,h,data}=part.frame;
      let x0=w,x1=-1,y0=h,y1=-1;
      for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(data[4*(y*w+x)+3]){
        x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);
      }
      if(x1<0)continue;
      const W=x1-x0+1,H=y1-y0+1,pixels=Buffer.alloc(W*H*4);
      for(let y=0;y<H;y++)data.copy(pixels,y*W*4,((y+y0)*w+x0)*4,((y+y0)*w+x1+1)*4);
      parts.push({x:part.x+(part.flip?w-1-x1:x0),y:part.y+y0,flip:part.flip,frame:{w:W,h:H,data:pixels}});
    }
    if(parts.length)pose.parts=parts;
    pose.h=Math.max(...pose.parts.map(l=>l.frame.h));
  }
  for(const {box,parts} of [...poses.values()].sort((a,b)=>b.h-a.h))box.push(...paint(parts));
  for(const box of boxes)box[4]=geffen?5:4;
  const height=1+Math.max(...boxes.map(([,y,,h])=>y+h));
  png(sheet,width,height,buf);
  output(out,sheet+'.js','const '+(geffen?'geffenFrames':'desertFrames')+'='+JSON.stringify({clips,boxes,deaths})+';\n');
  console.log(sheet,boxes.length,width,height);
};
module.exports.sources={...sources,...geffenSources};
