'use strict';
// Recortes de los efectos del cliente local. Las capas aditivas vienen sobre negro.
const fs=require('node:fs'),path=require('node:path'),png=require('./png.cjs'),output=require('./exportar.cjs');
const root=path.join(__dirname,'../..'),out=path.join(__dirname,'../assets');
const layers=['myul_a','myul_b','snow_a','snow_b','shockwave_d','puyan','twirl_soft','magician_strorn_a','stone','stone-1','stone_part','stone64','explosive_1_128','flame','icearrow.tga','fireorb','fire_fall_b','ice_fall_bb','bubble_a','fire_a',
  'asura1.tga','asura2.tga','asura3.tga','asura4.tga','asura5.tga','asura6.tga','extremityfist.tga','explosive.tga','spark01','blast',
  'magical_bullet.tga','slash01.tga','purpleslash.tga','e9_counter_slash.tga','spark',
  'invenom_ring','poison_smoke','cross_old','lens_b','ring',
  'coin_a','coin_b','coin_c','coin_d','coin_e',
  'jong0001','jong0003','jong0005','jong0011','jong0014',
  'ring_b','freeze_ice_part','pokjuk_a','lens_r',
  'round_sphere','pika02','lexaeterna_sword','lexaeterna_balance','freeze_a_small',
  'lord_blast_b_small','lord_blast_b_small','safeline','shockwave_a','lord_blast_b_small','pika02',
  'weapone','armor','helm','shield','spear',
  '@베넘나이프','@수리검','@쿠나이_풍','@풍마_대차륜','@스틸레토'];
const decode=x=>new TextDecoder('euc-kr').decode(Buffer.from(x,'latin1'));
const items=path.join(root,'texture',fs.readdirSync(path.join(root,'texture')).find(x=>fs.existsSync(path.join(root,'texture',x,'cardbmp'))),'item');
const filenames=new Map(fs.readdirSync(items).map(x=>[decode(x),x]));
const size=128,width=5*size,height=Math.ceil(layers.length/5)*size,atlas=Buffer.alloc(width*height*4);
for(const [i,name] of layers.entries()){
  const tga=name==='flame'||name.endsWith('.tga');
  const dir=path.join(root,'texture','effect');
  const file=name==='flame'?fs.readdirSync(dir).find(f=>new TextDecoder('euc-kr').decode(Buffer.from(f,'latin1'))==='불화살4.tga'):name+(tga?'':'.bmp');
  const b=fs.readFileSync(name.startsWith('@')?path.join(items,filenames.get(file.slice(1))):path.join(dir,file));
  const outline=i>=20&&i<=25?fs.readFileSync(path.join(dir,'asura'+(i-9)+'.tga')):null;
  const w=tga?b.readUInt16LE(12):b.readInt32LE(18),h=tga?b.readUInt16LE(14):b.readInt32LE(22);
  const depth=tga?b[16]:b.readUInt16LE(28),stride=Math.ceil(w*depth/32)*4;
  if(outline&&(outline[2]!==2||outline[16]!==32||outline.readUInt16LE(12)!==w||outline.readUInt16LE(14)!==h||outline[17]!==b[17]))
    throw Error('Máscara de Asura incompatible con '+name);
  if(tga?b[2]!==2||depth!==32:![8,24].includes(depth)||b.readUInt32LE(30))throw Error(name);
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    let px=Math.floor(x*w/size),py=h-1-Math.floor(y*h/size);
    // Las líneas de 연환 se componen una vez en la hoja, sin rotar 13 capas por golpe.
    if(i===64){
      const dx=x-63.5,dy=y-63.5,angle=Math.atan2(dy,dx)*13/(2*Math.PI);
      const ray=Math.round(angle),radius=Math.hypot(dx,dy);
      px=Math.floor(w*(.5+(angle-ray)*2.5));
      py=Math.floor(h*(.5+(radius-39-5*Math.sin(ray*7))/52));
      if(px<0||py<0||px>=w||py>=h)continue;
    }
    const at=(tga?18+b[0]:b.readUInt32LE(10))+py*stride+px*depth/8;
    const k=depth===8?14+b.readUInt32LE(14)+4*b[at]:at;
    const r=b[k+2],g=b[k+1],blue=b[k],magenta=r>240&&blue>240&&g<14;
    const a=tga?b[k+3]:magenta?0:Math.max(r,g,blue);
    if(outline){
      // asura11–16 contienen la silueta difusa. Componer la tinta clara sobre
      // el contorno negro una vez, conservando la transparencia del fondo.
      const blur=outline[at-b[0]+outline[0]+3]/255;
      const shadow=(1-(1-blur)**3)*Math.min(1,x/9,y/9,(127-x)/9,(127-y)/9);
      const ink=a/255,opacity=ink+(1-ink)*shadow;
      if(opacity){
        const light=ink/opacity;
        atlas.set([Math.round(r*light),Math.round(g*light),Math.round(blue*light),Math.round(opacity*255)],
          (Math.floor(i/5)*size*width+y*width+(i%5)*size+x)*4);
      }
      continue;
    }
    if(i>=65){
      const opacity=magenta?0:i>=70?255:a;
      atlas.set([r,g,blue,opacity],((Math.floor(i/5)*size+y)*width+(i%5)*size+x)*4);
      continue;
    }
    if(i>=54){
      const edge=Math.min(x,y,127-x,127-y),fade=Math.min(1,edge/7);
      const p=((Math.floor(i/5)*size+y)*width+(i%5)*size+x)*4;
      if(i===56||i===57){if(!magenta)atlas.set([r,g,blue,255],p);continue}
      if(i===59||i===60){
        const tint=i===59?[255,225,177]:[99,255,164];
        atlas.set([...tint,Math.round(fade*(75+.62*a))],p);
        continue;
      }
      const tint=i===54?[176,151,255]:i===58||i===61?[135,255,197]:i===63?[135,106,255]:[255,236,176];
      atlas.set([...tint,Math.min(255,Math.round(a*fade*(i===64?2.2:1)))],p);
      continue;
    }
    if(!a)continue;
    if(i===8){
      // Recortar la textura de roca en facetas con la punta arriba.
      if(Math.abs(x-64)>(y+1)*.46)continue;
      atlas.set([r*.75,g*.61,blue*.46,255],((Math.floor(i/5)*size+y)*width+(i%5)*size+x)*4);
      continue;
    }
    if(i<=1){atlas.set([255,207,39,a],((Math.floor(i/5)*size+y)*width+(i%5)*size+x)*4);continue}
    // holyhit.str. Suavizar los extremos que conservan luz en el borde de los BMP.
    if(name==='ring_b'||name==='lens_r'){
      const u=(x+.5)/size,v=(y+.5)/size;
      const fade=name==='ring_b'?Math.min(1,Math.max(0,(.5-Math.hypot(u-.5,v-.5))*16)):
        Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
      const rgb=name==='ring_b'?[255,204,102]:[255,Math.round(g*255/a),Math.round(blue*255/a)];
      atlas.set([...rgb,Math.round(a*fade)],((Math.floor(i/5)*size+y)*width+(i%5)*size+x)*4);
      continue;
    }
    const f=tga?1:255/a;
    atlas.set([Math.round(r*f),Math.round(g*f),Math.round(blue*f),a],((Math.floor(i/5)*size+y)*width+(i%5)*size+x)*4);
  }
}
// Una sola celda para el orbe en órbita y en vuelo. Núcleo de pika02 sobre el halo.
const pixel=(i,x,y)=>((Math.floor(i/5)*size+y)*width+(i%5)*size+x)*4;
for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const p=pixel(54,x,y),glow=atlas[pixel(63,x,y)+3]/255;
  const white=Math.min(1,atlas[pixel(55,x,y)+3]/115);
  const fade=Math.min(1,Math.max(0,(63.5-Math.hypot(x-63.5,y-63.5))/18));
  const alpha=fade*Math.min(1,glow*1.65+atlas[p+3]/350+white);
  atlas.set([Math.round(124+131*white),Math.round(97+158*white),255,Math.round(255*alpha)],p);
}
for(let i=54;i<=64;i++)for(let j=0;j<size;j++){
  if([pixel(i,j,0),pixel(i,j,127),pixel(i,0,j),pixel(i,127,j)].some(p=>atlas[p+3]))
    throw Error('Borde sin transparencia en '+layers[i]);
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
for(const [key,id] of Object.entries({mon_chain:'연환',mon_finger:'탄지신통',mon_finish:'맹룡과강'})){
  const file=fs.readdirSync(effects).find(f=>new TextDecoder('euc-kr').decode(Buffer.from(f,'latin1'))==='mon_'+id+'.wav');
  output(out,key+'.wav',fs.readFileSync(path.join(effects,file)));
}
for(const id of ['ef_ruwach','priest_lexaeterna','priest_magnus','priest_sanctuary'])
  output(out,id+'.wav',fs.readFileSync(path.join(effects,id+'.wav')));
output(out,'gunfire.wav',fs.readFileSync(path.join(root,'wav','gunfire.wav')));
const sounds=fs.readdirSync(path.join(root,'wav'),{recursive:true});
for(const id of 'ef_firearrow ef_icearrow ef_lightbolt ef_fireball ef_napalmbeat wizard_earthspike wizard_stormgust assasin_sonicblow _stonecurse ef_angelus ef_magnumbreak thief_invenom ef_coin merch_maemor ab_duplelight'.split(' ')){
  const file=sounds.find(f=>path.basename(f)===id+'.wav');
  output(out,id+'.wav',fs.readFileSync(path.join(root,'wav',file)));
}
