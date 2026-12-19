'use strict';
// El lector de SPR/ACT y el empaquetador de PNG se comparten con --taller.
const path=require('node:path');
module.exports=function salon({read,paint,files,root,bodies,sexes,costume,icon}){
  const cuts=[1,3,5,8,12,17,23,29],actors={};
  const actions=[0,1,4,10,11,12].flatMap(group=>Array.from({length:8},(_,i)=>group*8+i));
  const cache=new Map();
  function load(id){
    if(!cache.has(id))cache.set(id,read(id));
    return cache.get(id);
  }
  // Compartir imágenes repetidas, conservando el desplazamiento de cada fotograma.
  const painted=new Map();
  function tile(id,part,relative=false){
    if(!part?.layers.length)return null;
    const layers=part.layers.map(l=>({...l,x:l.x-Math.floor(l.frame.w/2),y:l.y-Math.floor(l.frame.h/2)}));
    const dx=Math.min(...layers.map(l=>l.x)),dy=Math.min(...layers.map(l=>l.y));
    const key=id+JSON.stringify(layers.map(l=>[l.frame.frameId,l.x-dx,l.y-dy,l.flip]));
    if(!painted.has(key))painted.set(key,paint(layers)[0]);
    return [painted.get(key),dx-(relative?part.x:0),dy-(relative?part.y:0)];
  }
  for(const [sex,s] of Object.entries(sexes)){
    const clips={},heads={};
    actors[sex]={clips,heads};
    for(const cut of cuts){
      const id=cut+'_'+s,head=load(id);
      heads[cut]=Object.fromEntries(actions.map(a=>[a,head[a].map(part=>tile(id,part,true))]));
    }
    const hand=(body,weapon)=>body+'_'+s+'_'+weapon;
    const attacks={
      novice:hand('궁수','활'),super:hand('궁수','활'),
      sword:hand('검사','검'),knight:hand('기사','검'),lord:hand('기사','검'),
      crusader:hand('크루세이더','검'),paladin:hand('크루세이더','검'),
      rogue:hand('로그','단검'),stalker:hand('로그','단검'),
      archer:hand('궁수','활'),hunter:hand('헌터','활'),sniper:hand('헌터','활'),
      bard:'바드_남_악기',clown:'바드_남_악기',dancer:'무희_여_채찍',gypsy:'무희_여_채찍',
      mage:hand('마법사','롯드'),wizard:hand('위저드','롯드'),high:hand('위저드','롯드'),
      sage:hand('세이지','롯드'),professor:hand('세이지','롯드'),
      thief:hand('도둑','단검'),assassin:hand('어세신','단검'),cross:hand('어세신','단검')
    };
    for(const [job,body] of Object.entries(bodies)){
      const id=body+'_'+sexes[costume[job]||sex],base=load(id),sheet=clips[job]={};
      const shield=['crusader','paladin'].includes(job)?hand('크루세이더','쉴드'):null;
      function motion(name,action,armId){
        const arm=armId&&load(armId);
        if(arm){
          action=[80,88].find(n=>arm[n]?.some(p=>p.layers.length));
          if(!action)throw Error('Arma sin ataque compatible '+armId);
        }
        for(let face=0;face<8;face++){
          const a=action+face;
          sheet[name+face]=base[a].slice(0,name==='idle'?1:undefined).map((part,t)=>{
            const frame=tile(id,part);
            if(!frame)throw Error('Cuerpo sin imagen '+id+' '+a+' '+t);
            const pose=[...frame,a,part.x,part.y];
            if(arm)pose.push(tile(armId,arm[a]?.[t]));
            if(name==='guard')pose[7]=tile(shield,load(shield)[a]?.[t]);
            return pose;
          });
        }
      }
      motion('idle',0);motion('walk',8);motion('cast',96);motion('attack',null,attacks[job]);
      if(costume[job])motion('bow',null,costume[job]==='m'?'바드_남_활':'무희_여_활');
      if(shield){
        motion('guard',32);
        motion('twoHandSword',null,hand('크루세이더','양손검'));
      }
      if(job==='novice'||job==='super')motion('dagger',null,hand(body,'단검'));
      if(job==='assassin'||job==='cross')motion('katar',null,hand('어세신','카타르_카타르'));
      if(job==='sage'||job==='professor')motion('book',null,hand('세이지','책'));
      if(['sword','knight','lord'].includes(job)){
        // La espada a dos manos de 검사_여 solo trae 40 acciones. Knight comparte su postura.
        motion('twoHandSword',null,hand(job==='sword'&&sex==='m'?'검사':'기사','양손검'));
        motion('spear',null,hand(job==='sword'?'검사':'기사','창'));
      }
    }
  }
  files.set('stylist',path.join(root,'sprite','npc','2_m_dyeinger.spr'));
  const stylist=read('stylist')[0].map(part=>tile('stylist',part));
  icon('comb','머리빗');
  icon('grimoire','대백과사전');
  for(const [id,source] of Object.entries({crossguard:'크로스쉴드',avenger:'홀리어벤져',damascus:'다마스커스',weeder:'위더나이프'}))icon(id,source);
  for(const id of ['cr_holycross','cr_grandcross','cr_trust','cr_autoguard','cr_shieldboomerang','cr_shieldcharge','cr_reflectshield',
    'pa_pressure','pa_shieldchain','pa_gospel','pa_sacrifice',
    'rg_backstap','rg_raid','rg_snatcher','rg_tunneldrive','rg_plagiarism','rg_striparmor','rg_closeconfine',
    'st_chasewalk','st_fullstrip','st_preserve','st_rejectsword'])icon(id);
  for(const [id,source] of Object.entries({violin:'바이올린',harp:'하프',whip:'로프',rosewhip:'여왕님의채찍'}))icon(id,source);
  for(const id of ['ba_musicalstrike','ba_musicallesson','ba_dissonance','ba_frostjoke','ba_poembragi','ba_appleidun','ba_assassincross',
    'dc_throwarrow','dc_dancinglesson','dc_uglydance','dc_dontforgetme','dc_fortunekiss','dc_serviceforyou','dc_humming','dc_scream',
    'cg_arrowvulcan','bd_encore','bd_drumbattlefield','bd_lullaby','cg_tarotcard','cg_moonlit','cg_hermode'])icon(id);
  for(const id of ['sa_autospell','sa_freecast','sa_magicrod','sa_spellbreaker','sa_volcano','sa_deluge','sa_violentgale',
    'pf_doublecasting','pf_fogwall','pf_memorize','pf_spiderweb'])icon(id);
  return {actors,cuts,stylist};
};
