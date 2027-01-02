'use strict';

// ID estable, modelo visual, características propias y fuentes. No se duplican los sprites.
const headPlaces=['head','headMid','headBottom'];
const slotBudget={weapon:100,body:60,shield:45,cloak:35,feet:35,head:40,headMid:20,headBottom:15,ring:30};
const careerWeapons=[
  ['axe','Axe','merchant',1,6,'heavy',10,'poring'],
  ['battleaxe','Battle Axe','merchant',6,13,'physicalArea',12,'high_orc golem'],
  ['mace','Mace','acolyte',1,6,'heavy',10,'fabre'],
  ['morningstar','Morning Star','acolyte',5,10,'chill',20,'bigfoot zombie'],
  ['bible','Bible','priest',1,8,'healing',10,'elder_wilow ghoul'],
  ['knuckle','Knuckle Duster','monk',1,9,'haste',6,'wolf golem'],
  ['huuma','Huuma Shuriken','ninja',1,10,'line',10,'side_winder hunter_fly'],
  ['revolver','Six Shooter','gunslinger',1,8,'haste',6,'pecopeco'],
  ['rifle','Lever Action','gunslinger',3,13,'pierce',10,'vagabond_wolf orc_archer'],
  ['shotgun','Gate Keeper','gunslinger',4,14,'physicalArea',10,'golem orc_lady'],
  ['gatling','Drifter','gunslinger',6,9,'haste',8,'maya ork_hero'],
  ['grenadeLauncher','Destroyer','gunslinger',7,16,'elite',12,'phreeoni orc_lord']
];
for(const [id,name,job,min,attack,,,sources] of careerWeapons){
  const type={morningstar:'mace',bible:'book'}[id]||id;
  equipment[id]={name,job,min,attack,type,place:'weapon',weapon:min>=6?3:min>=3?2:1,rare:min>=6};
  for(const k of sources.split(' '))(extraDrops[k]??=[]).push(id);
}
const weaponProfiles={battleaxe:2,axe:1,knuckle:1,huuma:2,revolver:2,rifle:2,shotgun:2,gatling:2,grenadeLauncher:2,sword:1,twoHandSword:2,bow:2,spear:2,katar:2,dagger:1,rod:1,book:1,instrument:1,whip:1,mace:1};
const families={
  merchant:{starter:'axe'},acolyte:{starter:'mace'},novice:{starter:'training'},archer:{starter:'bow'},
  sword:{starter:'blade'},thief:{starter:'knife'},mage:{starter:'rod'}
};
const reserveOwners={};
for(const [id,f] of Object.entries(families)){
  f.reserve=id+'Spare';
  reserveOwners[f.reserve]=id;
}
// Base sin bonificaciones. La cadencia multiplica el intervalo del oficio.
const meleeProfiles={
  dagger:{name:'Daga',reach:47,delay:.87},sword:{name:'Espada',reach:60,delay:1},
  twoHandSword:{name:'Espadón',reach:76,delay:1.16},battleaxe:{name:'Hacha',reach:76,delay:1.16},
  axe:{name:'Hacha',reach:55,delay:1.07},mace:{name:'Maza',reach:55,delay:1},
  spear:{name:'Lanza',reach:82,delay:1.13},katar:{name:'Katar',reach:70,delay:.95},
  knuckle:{name:'Puño',reach:55,delay:1}
};
// Una fila por grupo de modelos. Las ramas heredan el permiso de su raíz.
const modelAccess={};
for(const [models,roots] of [
  ['knife stiletto gladius damascus','novice sword thief archer mage merchant'],
  ['blade','novice sword thief merchant'],
  ['saber fireblend icefalchion mail','sword thief merchant'],
  ['pike spear lance fullplate','sword'],
  ['battleaxe','sword merchant'],
  ['axe','novice sword thief merchant'],
  ['mace morningstar','novice sword acolyte merchant'],
  ['rod wand staff arcwand skullstaff survivalrod','mage acolyte super'],
  ['bible grimoire','priest sage'],
  ['knuckle','monk priest'],
  ['circlet','mage acolyte'],
  ['robe','sword mage acolyte merchant'],
  ['applearcher','sword thief mage archer acolyte merchant super ninja gunslinger'],
  ['bow','archer thief novice'],
  ['crossbow composite gakkung','archer thief'],
  ['katana','sword super']
])for(const id of models.split(' '))modelAccess[id]=roots.split(' ');
function capabilities(job){
  return new Set(lineage(job).flatMap(id=>jobs[id].capabilities||[]));
}
const newModels=[
  ['scubamask','Máscara de buceo','circlet',3,{icon:'scubamask',rare:true,job:null,place:'headMid',def:1,stats:{dex:1}},'kukre vadon hydra'],
  ['aquarobe','Aqua Robe','robe',7,{icon:'aquarobe',def:3,mdef:7,stats:{int:2},rare:true},'marina obeaune cornutus'],
  ['aquashoes','Aqua Shoes','boots',5,{icon:'aquashoes',def:2,stats:{agi:1}},'marse merman'],
  ['foxmask','Máscara de zorro','circlet',8,{icon:'foxmask',job:null,place:'headMid',stats:{luck:3},rare:true},'nine_tail am_mut'],
  ['mortsash','Diadema del difunto','circlet',3,{icon:'mortsash',rare:true,job:null,def:2,stats:{vit:1}},'skeleton skel_soldier bon_gun'],
  ['earint','Pendiente de sabio','goldring',5,{icon:'earint',stats:{int:2}},'eggyra munak drainliar'],
  ['matyrchain','Collar de Matyr','goldring',9,{icon:'matyrchain',stats:{agi:2},hp:12,rare:true},'skeleton_general gajomart am_mut'],
  ['crossshield','Cross Shield','buckler',6,{icon:'crossshield',job:'crusader',def:4,rare:true},'high_orc ork_hero'],
  ['shield','Escudo de torre','buckler',5,{def:4},'ork_warrior orc_archer'],
  ['stoneguard','Rodela de piedra','guard',8,{def:5,rare:true},'golem ancient_mummy phreeoni'],
  ['formal','Traje formal','leather',6,{def:3,rare:true},'choco kobold_leader'],
  ['thiefcoat','Ropa de ladrón','leather',4,{def:3,job:'thief'},'smokie side_winder'],
  ['berserker','Botas del berserker','boots',7,{hp:10,rare:true},'high_orc eddga'],
  ['ring','Anillo de fuerza','goldring',3,{stats:{str:2}},'poring mastering'],
  ['necklace','Collar','rosary',3,{stats:{vit:2}},'fabre toad'],
  ['expert','Anillo de experto','criticalring',8,{rare:true},'kobold_archer orc_lord'],
  ['spiritual','Anillo espiritual','rosary',6,{sp:6},'elder_wilow nightmare'],
  ['safety','Anillo de seguridad','brooch',5,{def:1},'bigfoot golem'],
  ['seal','Sello guardián','goldring',8,{rare:true},'maya ork_hero'],
  ['huntersmark','Marca del cazador','glove',6,{stats:{dex:1}},'wolf hunter_fly'],
  ['execution','Anillo del verdugo','criticalring',9,{rare:true},'scorpion_king orc_lord'],
  ['arcaneloop','Aro arcano','earring',7,{sp:5,rare:true},'angeling cat_o_nine_tail'],
  ['charm','Talismán venenoso','clip',4,{mdef:1},'poison_spore argiope'],
  ['medal','Medalla de aventurero','goldring',4,{stats:{luck:1}},'mimic king'],
  ['fireblend','Fireblend','saber',8,{rare:true,attack:11},'eddga high_orc'],
  ['icefalchion','Ice Falchion','saber',7,{attack:10},'sand_man vagabond_wolf'],
  ['muramasa','Muramasa','claymore',11,{rare:true,attack:15},'ork_hero orc_lord'],
  ['spear','Lanza de guerra','lance',6,{attack:11,rare:false},'andre maya'],
  ['pike','Pica','lance',4,{attack:9,rare:false},'pecopeco hornet'],
  ['damascus','Damascus','stiletto',7,{attack:10},'side_winder scorpion'],
  ['jur','Jur','katar',3,{attack:8},'deniro wolf'],
  ['infiltrator','Infiltrator','katar',10,{rare:true,attack:14},'nightmare phreeoni']
];
for(const [id,name,model,min,props,sources] of newModels){
  const {icon,place,job,type,weapon}=equipment[model];
  equipment[id]={name,place,job,type,weapon,min,icon:icon||model,...props};
  for(const k of sources.split(' '))(extraDrops[k]??=[]).push(id);
}
equipment.thiefscarf.place='headBottom';
// El anclaje gráfico de espalda es independiente del espacio de equipo.
for(const id of ['bluewings','fairywings','fallenwings','urielwings']){
  const m=equipment[id];
  m.wings=true;
  m.place='headMid';
  m.occupies=['fallenwings','urielwings'].includes(id)?['headMid','headBottom']:['headMid'];
}
const regionalHats=[
  ['pupcap','Gorro de cachorro',0,1,1,{fluff:5,jelly:5,feather:3}],
  ['leafhelm','Casco de hojas',0,1,3,{leaf:4,root:6,shell:4}],
  ['plumecap','Sombrero de plumas',0,1,4,{feather:7,wingDust:3,clover:6}],
  ['wizardhat','Sombrero de mago',0,1,5,{spores:7,fang:4,wingDust:4}],
  ['snakehat','Turbante de serpiente',0,1,7,{tail:6,hide:6,wormhide:4}],
  ['royalcap','Gorra de la guardia',0,1,9,{orcMark:5,iron:8,hammer:4}],
  ['flowerband','Diadema de flores',0,1,1,{clover:6,fluff:4}],
  ['blackears','Orejas de gato negro',0,1,2,{hide:4,leaf:4,fluff:6}],
  ['trailgoggles','Gafas de explorador',1,1,3,{iron:5,shell:4,antenna:3}],
  ['ravenhat','Sombrero de cuervo',0,1,5,{feather:8,fang:5,wingDust:3}],
  ['cowboyhat','Sombrero del desierto',0,1,7,{plume:8,wormhide:5,tail:4}],
  ['griffinhat','Yelmo de grifo',0,1,9,{orcMark:6,orcNail:4,plume:6}],
  ['sunglasses','Gafas de sol',1,1,2,{wingDust:3,iron:3}],
  ['masquerade','Masquerade',1,1,5,{hide:5,leaf:4}],
  ['binoculars','Binoculares',1,1,4,{iron:5,plume:3}],
  ['flower','Flor romántica',2,1,1,{clover:5,fluff:3}],
  ['pipe','Pipa',2,1,3,{root:8,leaf:2}],
  ['flumask','Mascarilla',2,1,2,{fluff:8,spores:3}],
  ['gasmask','Máscara de gas',1,2,6,{sand:6,wormhide:4,iron:4}],
  ['opera','Máscara de ópera',1,2,6,{leaf:6,wingDust:4,hide:4}],
  ['herohelm','Yelmo de Orc Hero',0,2,8,{orcMark:5,hammer:5,iron:9}],
  ['majestic','Yelmo majestuoso',0,3,10,{orcFang:7,orcNail:5,ore:5,iron:15}]
];
for(const [id,name,start,n,min,cost] of regionalHats){
  equipment[id]={name,min,place:headPlaces[start],occupies:headPlaces.slice(start,start+n),rare:n>1};
  hatRecipes[id]={...cost,zeny:500*min};
}
const rolesByEffect={
  Slayer:'elite normal pierce execute hunter controlled recovery heavy windup',
  Reaper:'cleave area physicalArea extra pierceShot kingPulse wave',
  Duelist:'closeHit edgeHit haste crit critPower streak physical physicalSkill projectile speed range line shotRange stride hasteHit',
  Vanguard:'density block reflect seal',
  Sentinel:'small physicalGuard heavyGuard heavyPhysical magicGuard chargeGuard shotGuard areaGuard guardAll dodge poisonRes slowRes hp',
  Battlemage:'echo magic steady',Elementalist:'elemental fire trail',Controller:'chill poison venom spread controlArea poisoned',
  Sustain:'regen healing leech sustain clearHeal findMana eliteMana',Channeler:'cdr magicCdr physicalCdr sp efficiency mana pipe',
  Summoner:'summon',TreasureHunter:'loot pickup branch affixPower'
};
const traitLabels={
  aquatic:'daño contra peces',exorcist:'daño contra muertos vivientes',
  closeHit:'daño básico a 32 px o menos',edgeHit:'daño básico en el último 25 % del alcance',
  normal:'daño a normales',elite:'daño a élites y jefes',execute:'daño bajo 25 % de HP del blanco',pierce:'DEF ignorada',hunter:'daño por impacto al mismo blanco (5 cargas, 3 s)',
  controlled:'daño a enemigos controlados',recovery:'daño durante recuperación',heavy:'daño a pesados',windup:'daño durante preparación',
  cleave:'ATQ en barrido cada 5 básicos · 1 s',extra:'ATQ adicional cada 5 básicos',pierceShot:'ATQ a otro blanco en línea cada 5 básicos',
  area:'área',physicalArea:'área física',controlArea:'área de control',haste:'frecuencia',crit:'puntos de crítico',critPower:'potencia crítica',
  streak:'puntos por básico sin crítico · máximo 20 hasta crítico',physical:'daño físico',magic:'daño mágico',physicalSkill:'daño de habilidades físicas',
  density:'mitigación por rival a 90 px · máximo 16 %',block:'bloqueo de un golpe cada 8 s',seal:'mitigación de golpe fuerte cada 12 s',
  small:'mitigación de golpes menores',physicalGuard:'mitigación física',heavyGuard:'mitigación de golpes ≥15 % HP',heavyPhysical:'mitigación física ante golpes ≥15 % HP',
  magicGuard:'mitigación mágica',chargeGuard:'mitigación de cargas',shotGuard:'mitigación de proyectiles',areaGuard:'mitigación de área',
  guardAll:'mitigación',dodge:'puntos de esquiva',poisonRes:'resistencia al veneno',slowRes:'resistencia a lentitud',hp:'HP máximo',
  echo:'MATK cada 5 lanzamientos · hasta 4 blancos cercanos',steady:'daño mágico tras 2 s quieto · gracia 1,5 s',elemental:'daño elemental',fire:'ATQ en pulso de fuego cada 5 s',
  chill:'lentitud por 2 s cada 5 s',poison:'ATQ de veneno en 3 s cada 5 básicos',spread:'veneno restante a 3 enemigos cada 3 s',poisoned:'daño a envenenados',
  regen:'recuperación HP',healing:'curación',leech:'HP cada 10 impactos · 5 s',sustain:'HP cada 15 bajas · 5 s',cdr:'reducción de recarga',magicCdr:'recarga mágica reducida',
  physicalCdr:'recarga física reducida',sp:'SP máximo',efficiency:'ahorro de SP',mana:'regeneración SP',pipe:'regeneración SP tras 5 s sin daño',
  findMana:'SP por objeto recogido · espera 4 s',clearHeal:'HP al superar el tramo',eliteMana:'SP al derrotar élites',summon:'daño de invocaciones',loot:'botín relativo',pickup:'radio de recogida',branch:'botín adicional de eventos',
  speed:'movimiento',range:'alcance',line:'alcance lineal',shotRange:'alcance de proyectil',projectile:'daño de proyectil',affixPower:'potencia de afijos numéricos',
  stride:'frecuencia por segundo en movimiento · máximo 12 %, pierde 2 por segundo quieto',
  reflect:'ATQ de contraataque cada 4 s',hasteHit:'velocidad al recibir daño · 3 s cada 8 s',
  venom:'ATQ de veneno en 3 s · espera 5 s',kingPulse:'ATQ y cura 2 % cada 30 bajas · 8 s',trail:'ATQ/s en estela de fuego de 3 s · espera 8 s',wave:'ATQ en onda tras golpe fuerte · 12 s'
};
const modelTraits={
  normal:[10,'training'],cleave:[40,'blade'],controlled:[12,'saber'],physicalSkill:[8,'excalibur'],fire:[40,'fireblend firekatar'],chill:[20,'icefalchion'],
  physicalArea:[10,'katana'],extra:[50,'claymore'],crit:[5,'muramasa jur'],line:[10,'pike'],elite:[12,'lance'],pierce:[10,'spear'],
  haste:[6,'knife dagger brooch lunacap'],poison:[30,'stiletto'],poisoned:[10,'damascus'],critPower:[12,'katar'],execute:[12,'infiltrator execution assassindagger'],
  range:[10,'bow'],pierceShot:[100,'crossbow orcbow'],windup:[10,'gakkung elvenbow'],shotRange:[8,'glove composite'],efficiency:[10,'rod'],
  magic:[8,'wand circlet'],elemental:[10,'arcwand skullstaff'],echo:[60,'grimoire arcaneloop'],healing:[10,'angeldagger survivalrod'],
  cdr:[5,'violin harp expert'],controlArea:[10,'whip rosewhip'],physical:[6,'ring gladius'],speed:[5,'boots pecoband'],small:[8,'leather'],
  physicalGuard:[10,'mail helm'],heavyGuard:[12,'fullplate'],magicGuard:[10,'silkrobe'],steady:[15,'robe'],dodge:[4,'hood raccoon thiefcoat'],
  affixPower:[10,'formal'],block:[30,'guard'],chargeGuard:[15,'buckler'],shotGuard:[15,'shield'],areaGuard:[15,'stoneguard'],
  density:[2,'muffler'],stride:[1,'berserker'],hp:[6,'necklace bearcap angelguard'],sp:[10,'clip'],mana:[15,'spiritual sandals'],
  streak:[2,'criticalring'],seal:[25,'seal'],hunter:[2,'huntersmark'],spread:[50,'charm'],branch:[10,'medal'],loot:[8,'poringpack goldring'],
  pickup:[15,'poringhat'],heavyPhysical:[12,'orchelm'],poisonRes:[15,'sporehat'],recovery:[8,'catcap'],magicCdr:[5,'jester witchcap staff'],
  regen:[8,'flower shoes'],pipe:[10,'pipe'],slowRes:[25,'tidal'],guardAll:[12,'majestic'],summon:[10,'fairywings']
};
const intrinsic={};
for(const [key,[n,ids]] of Object.entries(modelTraits))for(const id of ids.split(' '))intrinsic[id]={[key]:n};
Object.assign(intrinsic,{
  pupcap:{normal:5},leafhelm:{areaGuard:8},plumecap:{haste:5},wizardhat:{efficiency:7},
  scubamask:{aquatic:13},aquarobe:{elemental:8},aquashoes:{controlled:9},foxmask:{recovery:14},
  mortsash:{exorcist:12},earint:{healing:6},matyrchain:{elite:8},
  snakehat:{poison:24},royalcap:{windup:10},crossshield:{physicalSkill:7,heavyGuard:8},
  flowerband:{healing:6},blackears:{dodge:3},trailgoggles:{pickup:12},ravenhat:{magic:5},cowboyhat:{shotRange:8},griffinhat:{elite:9},
  shirt:{speed:3},mirror:{magicGuard:15},earring:{magic:6},rosary:{magicGuard:8},safety:{heavyGuard:8},froghat:{regen:10,mana:10},
  bunny:{crit:4},thiefscarf:{poisoned:8},beret:{shotGuard:8},applearcher:{shotRange:10},wolfcap:{elite:10},
  sunglasses:{crit:3},masquerade:{windup:8},binoculars:{range:6},flumask:{poisonRes:10},gasmask:{poisonRes:20},opera:{dodge:5},herohelm:{heavyPhysical:15},
  sandals:{findMana:1},angelguard:{clearHeal:5},skullstaff:{eliteMana:5},coat:{shotGuard:9},bluewings:{speed:4},fallenwings:{physical:5},urielwings:{magicGuard:9},angelingcap:{healing:8},devilingcap:{execute:9}
});
for(const [id,,,,,trait,value] of careerWeapons)intrinsic[id]={[trait]:value};
const eventTypes={onPickup:'findMana',onFieldClear:'clearHeal',onEliteKill:'eliteMana',onBasicHit:'cleave extra pierceShot poison streak',onCritical:'streak',onSkillCast:'echo',onHit:'hunter chill venom leech',
  onKill:'kingPulse spread sustain',onDamageTaken:'seal block reflect wave hasteHit',onTick:'trail fire stride steady pipe density'};
const eventKey=id=>Object.keys(eventTypes).find(k=>eventTypes[k].split(' ').includes(id))||'passive';
const describeEffects=(values)=>Object.entries(values).map(([id,n])=>
  '+'+Number(n.toFixed(2))+(id==='sustain'?' ':id==='crit'||id==='streak'||id==='dodge'?' ':' % ')+traitLabels[id]).join(' · ');
const refineFactor=n=>1+(n>=10?.20:n>=9?.15:n>=7?.10:n>=4?.05:0);
function intrinsicValues(item){
  const m=equipment[item.id],scale=m.refineProfile||m.wings?refineFactor(item.plus):1;
  return Object.fromEntries(m.effects.map(e=>[e.id,e.value*scale]));
}
function modelText(item){
  const m=equipment[item.id];
  return m.roles.join(' / ')+' · '+describeEffects(intrinsicValues(item));
}
for(const [id,m] of Object.entries(equipment)){
  m.id=id;
  m.occupies??=m.place==='weapon'&&weaponProfiles[m.type]===2?['weapon','shield']:[m.place];
  m.budget=m.weapon&&m.occupies.length===2?130:m.occupies.reduce((s,k)=>s+slotBudget[k],0);
  m.refineProfile=['headMid','headBottom','ring'].includes(m.place)?null:m.place;
  m.requires??=modelAccess[id]?{lineages:modelAccess[id]}:m.job?{lineage:m.job}:{};
  m.effects=Object.entries(intrinsic[id]||{}).map(([id,value])=>({id,value,trigger:eventKey(id)}));
  m.roles=[Object.keys(rolesByEffect).find(r=>rolesByEffect[r].split(' ').includes(m.effects[0]?.id))||'Duelist'];
}
for(const [id,j] of Object.entries(jobs)){
  const types=Object.values(equipment).filter(m=>m.type&&fitsJob(m,id)).map(m=>m.type);
  j.masteries=[...new Set(types)];
  j.capabilities=j.masteries.map(t=>'weapon:'+t);
  j.starter=starterWeapons[j.family];
}
