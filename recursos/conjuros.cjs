'use strict';
// Recortes de los efectos del cliente local. Las capas aditivas vienen sobre negro.
const fs=require('node:fs'),path=require('node:path'),png=require('./png.cjs'),output=require('./exportar.cjs');
const root=path.join(__dirname,'../..'),out=path.join(__dirname,'../assets');
const layers=['myul_a','myul_b','snow_a','snow_b','shockwave_d','puyan','twirl_soft','magician_strorn_a','stone','stone-1','stone_part','stone64','explosive_1_128','flame','icearrow.tga','fireorb','fire_fall_b','ice_fall_bb','bubble_a','fire_a',
  'asura1.tga','asura2.tga','asura3.tga','asura4.tga','asura5.tga','asura6.tga','extremityfist.tga','explosive.tga','spark01','blast',
  'magical_bullet.tga','slash01.tga','purpleslash.tga','e9_counter_slash.tga','spark',
  'invenom_ring','poison_smoke','cross_old','lens_b','ring',
  'coin_a','coin_b','coin_c','coin_d','coin_e',
  'jong0001','jong0003','jong0005','jong0011','jong0014'];
const size=128,width=5*size,height=Math.ceil(layers.length/5)*size,atlas=Buffer.alloc(width*height*4);
for(const [i,name] of layers.entries()){
  const tga=name==='flame'||name.endsWith('.tga');
  const dir=path.join(root,'texture','effect');
  const file=name==='flame'?fs.readdirSync(dir).find(f=>new TextDecoder('euc-kr').decode(Buffer.from(f,'latin1'))==='불화살4.tga'):name+(tga?'':'.bmp');
  const b=fs.readFileSync(path.join(dir,file));
  const w=tga?b.readUInt16LE(12):b.readInt32LE(18),h=tga?b.readUInt16LE(14):b.readInt32LE(22);
  const depth=tga?b[16]:b.readUInt16LE(28),stride=Math.ceil(w*depth/32)*4;
  if(tga?b[2]!==2||depth!==32:![8,24].includes(depth)||b.readUInt32LE(30))throw Error(name);
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const px=Math.floor(x*w/size),py=h-1-Math.floor(y*h/size);
    const at=(tga?18+b[0]:b.readUInt32LE(10))+py*stride+px*depth/8;
    const k=depth===8?14+b.readUInt32LE(14)+4*b[at]:at;
    const r=b[k+2],g=b[k+1],blue=b[k],magenta=r>240&&blue>240&&g<14;
    const a=tga?b[k+3]:magenta?0:Math.max(r,g,blue);
    if(!a)continue;
    if(i===8){
      // Recortar la textura de roca en facetas con la punta arriba.
      if(Math.abs(x-64)>(y+1)*.46)continue;
      atlas.set([r*.75,g*.61,blue*.46,255],((Math.floor(i/5)*size+y)*width+(i%5)*size+x)*4);
      continue;
    }
    if(i<=1){atlas.set([255,207,39,a],((Math.floor(i/5)*size+y)*width+(i%5)*size+x)*4);continue}
    const f=tga?1:255/a;
    atlas.set([Math.round(r*f),Math.round(g*f),Math.round(blue*f),a],((Math.floor(i/5)*size+y)*width+(i%5)*size+x)*4);
  }
}
// Flecha vertical del arquero del cliente. SPR 2.1, paleta y ceros comprimidos.
const arrow=fs.readFileSync(path.join(root,'sprite','Monstruos y Pjs','skel_archer_arrow.spr'));
const w=arrow.readUInt16LE(8),h=arrow.readUInt16LE(10),data=Buffer.alloc(w*h*4);
let cursor=0;
for(let i=14;i<14+arrow.readUInt16LE(12);i++){
  const index=arrow[i];
  if(!index){cursor+=arrow[++i];continue}
  const at=arrow.length-1024+4*index;
  data.set([arrow[at],arrow[at+1],arrow[at+2],255],4*cursor++);
}
if(cursor!==w*h)throw Error('Flecha incompleta');
png(out,'flecha',w,h,data);
png(out,'conjuros',width,height,atlas);
const effects=path.join(root,'wav','effect');
const monk=fs.readdirSync(effects).find(f=>new TextDecoder('euc-kr').decode(Buffer.from(f,'latin1')).startsWith('mon_아수라'));
output(out,'mon_asura.wav',fs.readFileSync(path.join(effects,monk)));
output(out,'gunfire.wav',fs.readFileSync(path.join(root,'wav','gunfire.wav')));
const sounds=fs.readdirSync(path.join(root,'wav'),{recursive:true});
for(const id of 'ef_firearrow ef_icearrow ef_lightbolt ef_fireball ef_napalmbeat wizard_earthspike wizard_stormgust assasin_sonicblow _stonecurse ef_angelus ef_magnumbreak thief_invenom ef_coin merch_maemor ab_duplelight'.split(' ')){
  const file=sounds.find(f=>path.basename(f)===id+'.wav');
  output(out,id+'.wav',fs.readFileSync(path.join(root,'wav',file)));
}
