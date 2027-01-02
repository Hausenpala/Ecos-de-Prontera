'use strict';

// Pre-Renewal, defensa nivel 1. Las absorciones se limitan a inmunidad.
// https://ratemyserver.net/index.php?page=misc_table_attr
const elements={
  neutral:'Neutral',water:'Agua',earth:'Tierra',fire:'Fuego',wind:'Viento',
  poison:'Veneno',holy:'Sagrado',shadow:'Sombra',ghost:'Fantasma',undead:'Muerto viviente'
};
const elementChart={
  neutral:[100,100,100,100,100,100,100,100, 25,100],
  water:  [100, 25,100,150, 50,100, 75,100,100,100],
  earth:  [100,100,100, 50,150,100, 75,100,100,100],
  fire:   [100, 50,150, 25,100,100, 75,100,100,125],
  wind:   [100,175, 50,100, 25,100, 75,100,100,100],
  poison: [100,100,125,125,125,  0, 75, 50,100,  0],
  holy:   [100,100,100,100,100,100,  0,125,100,150],
  shadow: [100,100,100,100,100, 50,125,  0,100,  0],
  ghost:  [ 25,100,100,100,100,100, 75, 75,125,100],
  undead: [100,100,100,100,100, 50,100,  0,100,  0]
};
const elementIndex=Object.fromEntries(Object.keys(elements).map((id,i)=>[id,i]));
function elementRate(attack='neutral',defense='neutral'){
  return elementChart[attack][elementIndex[defense]]/100;
}
const mobElements={
  vadon:'water',
  hydra:'water',
  kukre:'water',
  marina:'water',
  plankton:'water',
  cornutus:'water',
  obeaune:'water',
  marse:'water',
  merman:'water',
  farmiliar:'shadow',
  skeleton:'undead',
  skel_archer:'undead',
  skel_soldier:'undead',
  drainliar:'shadow',
  eggyra:'ghost',
  munak:'undead',
  bon_gun:'undead',
  nine_tail:'fire',
  skeleton_general:'undead',
  am_mut:'shadow',
  gajomart:'fire',
  drops:'fire',andre:'earth',piere:'earth',deniro:'earth',vitata:'earth',ant_egg:'neutral',frilldora:'fire',metaller:'fire',side_winder:'poison',mummy:'undead',verit:'undead',ancient_mummy:'undead',maya:'earth',scorpion_king:'fire',
  picky:'fire',desert_wolf_b:'fire',muka:'earth',scorpion:'fire',pecopeco:'fire',
  hode:'earth',sand_man:'earth',golem:'neutral',phreeoni:'neutral',desert_wolf:'fire',
  kobold_2:'poison',kobold_3:'fire',kobold_archer:'fire',orc_skeleton:'undead',steel_chonchon:'wind',argos:'poison',argiope:'poison',poison_toad:'poison',hunter_fly:'wind',ghoul:'undead',nightmare:'ghost',
  orc_baby:'earth',kobold_1:'wind',ork_warrior:'earth',orc_lady:'earth',orc_archer:'earth',
  orc_zombie:'undead',high_orc:'fire',ork_hero:'earth',orc_lord:'earth',kobold_leader:'wind',
  poring:'water',fabre:'earth',lunatic:'neutral',hornet:'wind',mimic:'neutral',
  rocker:'earth',creamy:'wind',roda_frog:'water',vocal:'earth',
  spore:'water',wilow:'earth',poporing:'poison',wolf:'earth',
  yoyo:'earth',smokie:'earth',zombie:'undead',vagabond_wolf:'earth',
  toad:'water',dragon_fly:'wind',deviling:'shadow',choco:'fire',savage:'earth',cat_o_nine_tail:'fire',
  mastering:'water',eclipse:'neutral',angeling:'holy',king:'water',
  poison_spore:'poison',elder_wilow:'fire',bigfoot:'earth',eddga:'fire'
};
const skillElements={
  sa_volcano:'fire',sa_deluge:'water',sa_violentgale:'wind',sa_spellbreaker:'neutral',
  mg_firebolt:'fire',mg_fireball:'fire',mg_firewall:'fire',wz_meteorstorm:'fire',buster:'fire',
  mg_lightningbolt:'wind',mg_thunderstorm:'wind',wz_jupitel:'wind',wz_vermilion:'wind',
  mg_coldbolt:'water',wz_stormgust:'water',nova:'water',mg_napalmbeat:'ghost',hw_napalmvulcan:'ghost',
  hw_gravitation:'neutral',al_holylight:'holy',sm_magnum:'fire',
  ht_landmine:'earth',ht_claymoretrap:'fire',ht_freezingtrap:'water',
  tf_invenom:'poison',as_venomdust:'poison',as_venomknife:'poison',tf_throwstone:'neutral'
};
const enemyElements={
  jellyFan:'water',quake:'earth',heavensDrive:'earth','Fire Attack':'fire',
  roots:'earth',earth:'earth',ghost:'ghost',bolt:'fire',flame:'fire',oil:'fire',fire:'fire',
  magnum:'fire',crossfire:'fire',water:'water',holy:'holy',venom:'poison',poison:'poison',mist:'poison',
  'Water Attack':'water','Wind Attack':'wind','Earth Attack':'earth','Poison Attack':'poison','Dark Attack':'shadow'
};
// Solo estas cartas cambian la afinidad del arma o de la armadura principal.
// Una infusión permanente de veneno o sagrado podría impedir derrotar a un jefe.
const weaponCards=new Set(['poring','fabre','hornet','elder_wilow','creamy','roda_frog','desert_wolf','sand_man','kobold_leader']);
const armorCards=new Set([...weaponCards,'zombie','angeling','poison_spore']);
function pieceElement(item,card){
  if(!item)return 'neutral';
  const model=equipment[item.id];
  if(model.place==='weapon' && weaponCards.has(card))return mobElements[card];
  if(model.place==='body' && armorCards.has(card))return mobElements[card];
  return model.element||'neutral';
}
// Perfil defensivo de la especie. King conserva Agua I en lugar del Neutral II de su ficha.
function mobGrade(kind){
  const ro=roMonsters[kind];
  return ro&&ro.element===mobElements[kind]?ro.grade:1;
}
function propertyName(kind){
  return elements[mobElements[kind]]+' '+['','I','II','III','IV'][mobGrade(kind)];
}
const mobRates=Object.fromEntries(Object.entries(mobElements).map(([kind,type])=>{
  const ro=roMonsters[kind];
  return [kind,Object.fromEntries(Object.keys(elements).map(attack=>[attack,
    ro.element===type?ro.affinity[elementIndex[attack]]/100:elementRate(attack,type)]))];
}));
function mobAffinity(kind,attack='neutral',basic=false){
  const raw=mobRates[kind]?.[attack]??1;
  return raw>0?raw:basic?.2:.1;
}
function elementSummary(defense,kind){
  const pairs=Object.keys(elements).map(id=>[id,kind?mobAffinity(kind,id):elementRate(id,defense)]);
  const list=items=>items.map(([id,rate])=>elements[id]+' '+Math.round(rate*100)+' %').join(', ');
  const weak=list(pairs.filter(([,rate])=>rate>1));
  const resist=list(pairs.filter(([,rate])=>rate<1));
  return [kind?propertyName(kind):elements[defense],weak&&'Débil a '+weak,resist&&'Resiste '+resist,
    kind&&pairs.some(([,rate])=>rate===.1)&&'10 % en técnicas · 20 % en básicos'].filter(Boolean).join(' · ');
}
