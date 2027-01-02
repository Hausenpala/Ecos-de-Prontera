'use strict';
// Empaqueta las capas de los SPR/ACT locales, sin tocar el atlas original.
const fs=require('node:fs'),path=require('node:path');
const zlib=require('node:zlib');
const output=require('./exportar.cjs');
const root=path.join(__dirname,'..','..'),out=path.join(__dirname,'..','assets');
const extra=process.argv.includes('--expedicion');
const regionsOnly=extra||process.argv.includes('--regiones');
const files=new Map();
const kr=new TextDecoder('euc-kr');
const bases=path.join(root,'sprite','Main Hands');
for(const f of fs.readdirSync(bases,{recursive:true})){
  if(/\.spr$/i.test(f))files.set(kr.decode(Buffer.from(path.parse(f).name,'latin1')),path.join(bases,f));
}
const png=require('./png.cjs').bind(null,out);
const itemsDir=path.join(root,'texture','À¯ÀúÀÎÅÍÆäÀÌ½º','item');
const bmp=new Map(fs.readdirSync(itemsDir).map(f=>[kr.decode(Buffer.from(f,'latin1')).toLowerCase(),f]));
function icon(id,source=id){
  exportBitmap(id,path.join(itemsDir,bmp.get(source+'.bmp')));
}
function exportBitmap(id,p){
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
if(process.argv.includes('--portada')){
  for(const name of ['wz_earthspike','lk_parrying','kn_chargeatk','pr_sanctuary'])icon(name);
  for(const name of ['grand cross','holy cross','shield boomerang']){
    output(out,'cru_'+name.replace(' ','_')+'.wav',fs.readFileSync(path.join(root,'wav','effect','cru_'+name+'.wav')));
  }
  for(const name of ['cross1','shield_boomerang','glow01','star01'])exportBitmap(name,path.join(root,'texture','effect',name+'.bmp'));
  for(const id of ['00','03','05']){
    const file='loading'+id+'.jpg';
    output(out,file,fs.readFileSync(path.join(itemsDir,'..',file)));
  }
  process.exit(0);
}
if(process.argv.includes('--viaje')){
  const items={flywing:'파리의날개',oca:'낡은카드첩',mystic:'낡은카드첩_까망',
    orangePot:'주홍포션',yellowPot:'노란포션',whitePot:'하얀포션',greenHerb:'초록허브',
    awakening:'각성포션',fury:'버서크포션'};
  for(const [id,name] of Object.entries(items))icon(id,name);
  process.exit(0);
}
if(process.argv.includes('--piel')){
  const folder=path.join(itemsDir,'..','basic_interface');
  if(!process.argv.includes('--verificar'))fs.mkdirSync(path.join(out,'basic'),{recursive:true});
  for(const name of ['titlebar_mid','sys_base_off','sys_close_off','sys_close_on','itemwin_mid',
    'gzeblue_mid','gzered_mid','gze_bg','btnbar_mid']){
    exportBitmap('basic/'+name,path.join(folder,name+'.bmp'));
  }
  process.exit(0);
}
if(process.argv.includes('--tecnicas')){
  const script=fs.readFileSync(path.join(out,'..','professions.js'),'utf8');
  const icons=require('node:vm').runInNewContext(script+';professionIcons');
  for(const name of new Set(Object.values(icons)))icon(name);
  process.exit(0);
}
function read(name){
  const file=files.get(name);
  if(!file)throw Error(name);
  const b=fs.readFileSync(file),rle=b.readUInt16LE(2)>=513;
  let n=b.readUInt16LE(2)>=512?8:6;
  const frames=Array.from({length:b.readUInt16LE(4)},(_,frameId)=>{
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
    return {w,h,data,frameId};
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
if(process.argv.includes('--hielo')){
  // 얼음땡. La primera acción es el bloque. La segunda contiene las esquirlas.
  files.set('freeze',path.join(root,'sprite','Efectos','¾óÀ½¶¯.spr'));
  const [solid,breakup]=read('freeze');
  const boxes=[],width=256,height=128,pixels=Buffer.alloc(width*height*4);
  let left=0;
  function pose({layers}){
    const ids=new Set(),result=[];
    for(const {frame:{frameId:id,w,h,data},x,y,flip} of layers){
      // Una instancia por forma para limitar el coste de romper un grupo.
      if(ids.has(id))continue;
      ids.add(id);
      if(!boxes[id]){
        if(left+w>width||h>height)throw Error('Falta espacio para el hielo');
        boxes[id]=[left,0,w,h];
        for(let row=0;row<h;row++)data.copy(pixels,(row*width+left)*4,row*w*4,(row+1)*w*4);
        left+=w+1;
      }
      result.push([id,x,y,flip]);
    }
    return result;
  }
  const block=pose(solid[0]),shards=breakup.map(pose);
  png('freeze',width,height,pixels);
  require('./exportar.cjs')(out,'freeze.js','const freezeFrames='+JSON.stringify({boxes,block,shards})+';\n');
  process.exit(0);
}
const geffen=process.argv.includes('--geffen'),desert=geffen||process.argv.includes('--morroc');
const width=extra?4096:desert?2048:4096,buf=Buffer.alloc(width*4096*4),clips={},boxes=[];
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
  boxes.push([u,v,w,h,regionsOnly?3:2]);u+=w+2;rowHeight=Math.max(rowHeight,h);
  return [boxes.length-1,left,top];
}
if(desert){
  require('./morroc.cjs')({files,read,paint,boxes,png,root,out,buf,width,geffen});
  process.exit(0);
}
if(process.argv.includes('--plaza')){
  require('./plaza.cjs')({files,read,paint,boxes,png,icon,exportBitmap,itemsDir,root,out,buf,width});
  process.exit(0);
}
const bodies={"novice":"초보자","super":"슈퍼노비스","sword":"검사","knight":"기사","lord":"로드나이트","archer":"궁수","hunter":"헌터","sniper":"스나이퍼","mage":"마법사","wizard":"위저드","high":"하이위저드","thief":"도둑","assassin":"어세신","cross":"어쌔신크로스","sage":"세이지","professor":"프로페서"};
const sexes={m:'남',f:'여'};
Object.assign(bodies,{bard:'바드',dancer:'무희',clown:'클라운',gypsy:'집시'});
if(process.argv.includes('--salon')||process.argv.includes('--taller'))Object.assign(bodies,{
  crusader:'크루세이더',paladin:'팔라딘',rogue:'로그',stalker:'스토커',merchant:'상인',blacksmith:'제철공',
  whitesmith:'화이트스미스',alchemist:'연금술사',creator:'크리에이터',acolyte:'성직자',priest:'프리스트',highpriest:'하이프리',
  monk:'몽크',champion:'챔피온',ninja:'닌자',gunslinger:'건너'
});
// Los trajes y las capas son propios del oficio. La cabeza usa el aspecto elegido.
const costume={bard:'m',clown:'m',dancer:'f',gypsy:'f'};
if(process.argv.includes('--salon')){
  const queue=[];
  const enqueue=layers=>{
    const height=Math.max(...layers.map(l=>l.y+l.frame.h))-Math.min(...layers.map(l=>l.y));
    const index=queue.length;
    queue.push({layers,height,index});
    return [index];
  };
  const data=require('./salon.cjs')({read,paint:enqueue,files,root,bodies,sexes,costume,icon});
  for(const sound of ['guitar.wav','attack_whip.wav'])output(out,sound,fs.readFileSync(path.join(root,'wav',sound)));
  const ordered=[];
  let page=0;
  const flush=()=>png(page?'salon2':'salon',width,v+rowHeight+1,buf);
  for(const {index,layers,height} of queue.sort((a,b)=>b.height-a.height)){
    if(!page&&v+rowHeight+2+height>=4096){
      flush();page++;buf.fill(0);u=v=1;rowHeight=0;
    }
    ordered[index]=[...boxes[paint(layers)[0]].slice(0,4),page];
  }
  flush();
  output(out,'salon.js','const salonFrames='+JSON.stringify({boxes:ordered,...data})+';\n');
  console.log('Salón',boxes.length,'recortes',width,v+rowHeight+1);
  process.exit(0);
}
if(process.argv.includes('--taller')){
  const crafts={"poringhat":"포링모자","froghat":"개구리모자","raccoon":"너구리모자","pecoband":"페코페코머리띠","orchelm":"오크족헬름"};
  Object.assign(crafts,{"catcap":"늘어진고양이","lunacap":"루나틱모자","bearcap":"곰돌이모자","witchcap":"마녀의모자","thiefscarf":"도적두건","wolfcap":"데저트울프모자","angelingcap":"엔젤링모자","devilingcap":"데빌링모자","jester":"광대모자","beret":"깃털베레모"});
  Object.assign(crafts,{sunglasses:'선글래스',masquerade:'나비가면',binoculars:'망원경',flower:'꽃잎',pipe:'파이프담배',
    flumask:'마스크',gasmask:'가스마스크',opera:'오페라가면',herohelm:'오크히어로투구',majestic:'마제스틱고우트'});
  Object.assign(crafts,{flowerband:'꽃머리띠',blackears:'검은고양이귀',trailgoggles:'고글',ravenhat:'까마귀모자',cowboyhat:'검은색카우보이모자',griffinhat:'그리폰모자'});
  Object.assign(crafts,{scubamask:'스쿠버마스크',foxmask:'여우가면',mortsash:'망자의머리띠'});
  Object.assign(crafts,{pupcap:'강아지모자',leafhelm:'나뭇잎투구',plumecap:'깃털모자',wizardhat:'마법사의모자',snakehat:'똬리튼뱀모자1',royalcap:'근위병의모자'});
  icon('crossshield','크로스쉴드');
  icon('protection','무기제련권');
  const backs={"poringpack":"포링가방","fallenwings":"타락천사의날개","bluewings":"C_BlueAngeling_Wing","urielwings":"우리엘의날개","fairywings":"요정의파란날개"};
  const equipmentIcons={"saber":"세이버","claymore":"크레이모어","composite":"컴포지트보우","elvenbow":"엘븐보우","arcwand":"아크완드","skullstaff":"해골지팡이","assassindagger":"어새신대거","angeldagger":"천사날개단검","fullplate":"플레이트","buckler":"버클러","mirror":"미러쉴드","hood":"후드","sandals":"샌들","shoes":"슈즈","tidal":"타이달슈즈","brooch":"브로치","earring":"이어링","glove":"글러브","rosary":"로자리","criticalring":"크리티컬링","goldring":"금반지","zenybag":"금화","silkrobe":"실크로브","leather":"가죽재킷"};
  const materials={"largejelly":"라지젤로피","shell":"단단한껍질","antenna":"날카로운더듬이","wingDust":"나비날개분","webfoot":"끈적이는물갈퀴","hide":"동물가죽","leaf":"너구리나뭇잎","fang":"망자의이빨","fungus":"버섯","needle":"고슴도치가시","tail":"전갈의꼬리","plume":"페코날개깃털","sand":"마른모래","wormhide":"지렁이가죽","orcFang":"오크의송곳니","orcMark":"오크전사의증표","hammer":"강철망치","orcNail":"오크의손톱"};
  for(const [id,source] of Object.entries({...crafts,...materials,...backs,...equipmentIcons}))icon(id,source.toLowerCase());
  const sourceDir=path.join(root,'sprite','Dorams');
  const hats={};
  for(const [sex,suffix] of Object.entries(sexes)){
    const folder=path.join(sourceDir,fs.readdirSync(sourceDir).find(f=>kr.decode(Buffer.from(f,'latin1'))===suffix));
    const sources=new Map(fs.readdirSync(folder).filter(f=>/\.spr$/i.test(f))
      .map(f=>[kr.decode(Buffer.from(path.parse(f).name,'latin1')).slice(2),path.join(folder,f)]));
    const extra=sex==='f'?{bunny:'토끼머리띠',helm:'헬름',sporehat:'스포아모자',applearcher:'명사수의사과',circlet:'서클릿'}:{};
    for(const [model,source] of Object.entries({...crafts,...extra})){
      const id=sex==='f'?model+'_f':model;
      files.set(id,sources.get(source));
      const data=read(id),seen=new Map();
      hats[id]=data.map(seq=>seq.map(part=>{
        if(!part.layers.length)return null;
        const layers=part.layers.map(l=>({...l,x:l.x-part.x-Math.floor(l.frame.w/2),y:l.y-part.y-Math.floor(l.frame.h/2)}));
        const key=JSON.stringify(layers.map(l=>[l.frame.frameId,l.x,l.y,l.flip]));
        if(!seen.has(key))seen.set(key,paint(layers));
        return seen.get(key);
      }));
      for(let dir=0;dir<8;dir++)if(!hats[id][dir]?.[0])throw Error(id+' sin orientación '+dir);
      console.log(id,data.length,seen.size,hats[id][0][0]);
    }
  }
  // El ACT de cada accesorio usa las coordenadas del cuerpo de su profesión.
  // Conservamos las anclas por fotograma y compartimos los recortes idénticos.
  const folders=base=>new Map(fs.readdirSync(base).map(f=>[kr.decode(Buffer.from(f,'latin1')),path.join(base,f)]));
  const backDirs=folders(path.join(root,'sprite','Accesorios'));
  const cloaks={},poses=[],poseIndex=new Map(),tiles=new Map();
  const actions=[0,1,6,10,11,12].flatMap(group=>Array.from({length:8},(_,d)=>group*8+d));
  for(const [id,source] of Object.entries(backs)){
    const byJob=cloaks[id]={};
    for(const [sex,suffix] of Object.entries(sexes)){
      const sources=folders(folders(backDirs.get(source)).get(suffix));
      for(const [model,body] of Object.entries(bodies)){
        const job=sex==='f'?model+'_f':model;
        const suit=sexes[costume[model]||sex];
        const folder=suit===suffix?sources:folders(folders(backDirs.get(source)).get(suit));
        files.set(id,folder.get(body+'_'+suit+'.spr'));
        const data=read(id),clips=byJob[job]={};
        for(const a of actions){
          if(!data[a]?.length)throw Error(id+' sin acción '+a+' para '+job);
          clips[a]=data[a].map(part=>{
            if(!part.layers.length)return null;
            const layers=part.layers.map(l=>({...l,x:l.x-part.x-Math.floor(l.frame.w/2),y:l.y-part.y-Math.floor(l.frame.h/2)}));
            const dx=Math.min(...layers.map(l=>l.x)),dy=Math.min(...layers.map(l=>l.y));
            const key=JSON.stringify(layers.map(l=>[zlib.crc32(l.frame.data),l.frame.w,l.frame.h,l.flip,l.x-dx,l.y-dy]));
            if(!tiles.has(key))tiles.set(key,paint(layers)[0]);
            const pose=[tiles.get(key),dx,dy];
            if(!poseIndex.has(pose.join()))poseIndex.set(pose.join(),poses.push(pose)-1);
            return poseIndex.get(pose.join());
          });
          if(clips[a][0]==null)throw Error(id+' sin pose '+a+' para '+job);
        }
      }
    }
    console.log(id,Object.keys(byJob).length,'profesiones');
  }
  png('workshop',width,v+rowHeight+1,buf);
  output(out,'workshop.js','const workshopFrames='+JSON.stringify({boxes,hats,cloaks,poses})+';\n');
  process.exit(0);
}
if(!regionsOnly){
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
}
// Con --regiones se escribe un atlas independiente para las dos rutas nuevas.
const regionalMobs=['picky','desert_wolf_b','muka','scorpion','pecopeco','hode','sand_man','golem','phreeoni','desert_wolf',
  'orc_baby','kobold_1','ork_warrior','orc_lady','orc_archer','orc_zombie','high_orc','ork_hero','orc_lord','kobold_leader',
  'toad','dragon_fly','deviling','choco','savage','cat_o_nine_tail'];
const originalMobs=['rocker','roda_frog','creamy','vocal','smokie','yoyo','zombie','vagabond_wolf'];
// Compartir poses idénticas y empaquetar las más altas primero evita huecos grandes.
const poses=new Map();
function regionFrame(id,layers){
  const key=id+JSON.stringify(layers.map(l=>[l.frame.frameId,l.x,l.y,l.flip]));
  if(!poses.has(key)){
    const height=Math.max(...layers.map(l=>l.y+l.frame.h))-Math.min(...layers.map(l=>l.y));
    poses.set(key,{height,layers,box:[]});
  }
  return poses.get(key).box;
}
const counts=[1,8,8,3,5];
for(const id of extra?['skel_archer','rideword','isis','pupa','marina','marse','cornutus','crab','marc','obeaune','drainliar','skeleton','deviace','skeleton_general','vadon','hydra','kukre','plankton','merman','farmiliar','skel_soldier','eggyra','munak','bon_gun','nine_tail','am_mut','gajomart']:regionsOnly?regionalMobs:originalMobs){
  files.set(id,path.join(root,'sprite','Monstruos y Pjs',id+'.spr'));
  const act=read(id);
  clips[id]={};
  for(const [index,key] of ['idle','walk','attack','hit',...(extra?['death']:[])].entries()){
    const offset=index*8,max=counts[index];
    for(let d=0;d<8;d++){
      const seq=extra&&index===4?act[32+d]?.length?act[32+d]:act[0]:extra&&id==='pupa'?act[0]:extra&&id==='hydra'&&!act[offset+d]?.length?(act[offset]||act[0]):act[offset+d],count=Math.min(seq.length,max);
      if(!count)throw Error('Falta animación '+id+' '+key+d);
      clips[id][key+d]=Array.from({length:count},(_,i)=>{
        const part=seq[Math.floor(i*seq.length/count)];
        const layers=part.layers.map(l=>({...l,x:l.x-Math.floor(l.frame.w/2),y:l.y-Math.floor(l.frame.h/2)}));
        return regionsOnly?regionFrame(id,layers):paint(layers);
      });
    }
  }
}
if(regionsOnly){
  for(const {box,layers} of [...poses.values()].sort((a,b)=>b.height-a.height))box.push(...paint(layers));
  if(extra){
    png('encounters',width,v+rowHeight+1,buf);
    output(out,'encounters.js','const visitorFrames='+JSON.stringify({clips,boxes})+';\n');
    for(const [id,name] of Object.entries({scubamask:'스쿠버마스크',aquarobe:'아쿠아로브',aquashoes:'아쿠아슈즈',foxmask:'여우가면',mortsash:'망자의머리띠',earint:'이어링',matyrchain:'마타의목걸이',butterfly:'나비의날개',branch:'고목나무가지',bloody:'피묻은나뭇가지'})){
      if(bmp.has(name+'.bmp'))icon(id,name);
      else console.log(id,[...bmp.keys()].filter(k=>/나비|나뭇가지|고목|나무가지/.test(k)));
    }
    process.exit(0);
  }
  png('regional',width,v+rowHeight+1,buf);
  output(out,'regional.js','const regionalFrames='+JSON.stringify({clips,boxes})+';\n');
}else{
png('advanced',width,v+rowHeight+1,buf);
output(out,'advanced.js','const advancedFrames='+JSON.stringify({clips,boxes})+';\n');
for(const id of 'lk_aurablade lk_concentration lk_spiralpierce lk_headcrush lk_jointbeat lk_berserk sn_sight sn_falconassault sn_sharpshooting sn_windwalk hw_magicpower hw_napalmvulcan hw_gravitation hw_ganbantein'.split(' '))icon(id);
for(const id of 'tf_steal tf_hiding tf_detoxify as_katar as_sonicblow as_grimtooth as_enchantpoison as_venomdust as_venomknife as_cloaking asc_edp asc_breaker asc_meteorassault asc_katar'.split(' '))icon(id);
for(const [id,name] of Object.entries({badge:'마패',concentration:'집중포션',stiletto:'스틸레토',katar:'카타르',firekatar:'불의카타르'}))icon(id,name);
}
console.log(boxes.length,'fotogramas',width,v+rowHeight+1);
