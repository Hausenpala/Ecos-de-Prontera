'use strict';

// Requisitos Base y atributos adaptados a las expediciones. Una pieza puede
// figurar en varios conjuntos, pero solo se aplica el del personaje en juego.
Object.assign(supplies,{
  phracon:{name:'Phracon',price:100},
  emveretarcon:{name:'Emveretarcon',price:500},
  elunium:{name:'Elunium',price:100}
});

// irowiki.org/classic/Refinement_System, mineral normal. Cada probabilidad
// corresponde al siguiente nivel por encima del umbral de éxito seguro.
const refineRules = [
  {ore:'elunium', zeny:2000, safe:4, odds:[60,40,40,20,20,10]},
  {ore:'phracon', zeny:25, safe:7, odds:[60,40,20]},
  {ore:'emveretarcon', zeny:150, safe:6, odds:[60,40,20,20]},
  {ore:'ore', zeny:5000, safe:5, odds:[60,50,20,20,20]},
  {ore:'ore', zeny:20000, safe:4, odds:[60,40,40,20,20,10]}
];
const mineralPrices = {phracon:100,emveretarcon:600};
function gearSources(kind) {
  return [rewards[kind].gear,...(extraDrops[kind]||[])].filter(id=>equipment[id]);
}
function fitsJob(info,job) {
  return !info.job||lineage(job).includes(info.job)||
    jobs[job].family==='novice'&&(info===equipment.bow||info===equipment.stiletto);
}
function gearJobs(id) {
  const info = equipment[id];
  if (!info.job) return 'Todos los oficios';
  return Object.keys(jobs).filter(job=>fitsJob(info,job)).map(job=>jobs[job].name).join(' · ');
}
function twoHanded(info) {
  return ['bow','twoHandSword','spear','katar'].includes(info?.type);
}
function gearIcon(item) {
  return equipment[item.id].icon || item.id;
}
function gearInfo(p,uid) {
  const item = p.gear[uid];
  return item?.stored ? undefined : equipment[item?.id];
}
function itemLabel(uid) {
  const item = profile.gear[uid];
  return (equipment[item.id].rare?'★ ':'')+'+'+item.plus+' '+equipment[item.id].name+(item.quality>1&&regions[item.origin]?' de '+(regions[item.origin]?.origin||'Payon'):'');
}
function newGear(id,grade=0) {
  return {id,grade,quality:grade?4:1,plus:0,slot:false};
}
function starterWeapon(job) {
  return starterWeapons[jobs[job].family || job];
}
// Hay un solo arco de reserva para Archer si Novice lleva el arco inicial.
function spareWeapon(p,family,exclude){
  const uid=starterWeapon(family);
  if(uid!==exclude&&(!p.gear[uid]?.owner||p.gear[uid].owner===family))return uid;
  if(family==='archer'){
    p.gear.archerSpare??=newGear('bow');
    return 'archerSpare';
  }
}
function prepareWeapon(p,family){
  const set=p.loadouts[family];
  if(!set.weapon){
    set.weapon=spareWeapon(p,family);
    refreshOwners(p);
  }
}
function shareWeapon(p,uid,to,from){
  const item=p.gear[uid],source=p.loadouts[from];
  if(!item||uid==='archerSpare'||!['stiletto','bow'].includes(item.id)||item.owner!==from||
    from===to||!source||source.weapon!==uid||!p.unlocked.includes(to)||!baseJobs.includes(to)||
    !fitsJob(equipment[item.id],to)||item.stored)return false;
  source.weapon=spareWeapon(p,from,uid);
  if(twoHanded(gearInfo(p,source.weapon)))delete source.shield;
  refreshOwners(p);
  return equipGear(p,to,characterLevel(p,to),uid,'weapon',true);
}
function matchesPlace(info,place) {
  return info.place===place || info.place==='ring' && place==='ring2';
}
function ensureEquipment(p) {
  p.gear ||= {};
  p.cards ||= {};
  for (const ore of ['phracon','emveretarcon','elunium']) p[ore] ??= 0;
  // En el guardado anterior la clave era el modelo. No se pierden ni la
  // calidad de Payon, ni los niveles de forja, ni las cartas engarzadas.
  for (const [uid,item] of Object.entries(p.gear)) {
    if (!item || !Object.hasOwn(equipment,item.id || uid)) continue;
    item.id ||= uid;
    item.plus = Math.max(0,Math.min(10,Math.floor(Number(item.plus)||0)));
    if(!item.quality){
      if(item.grade&&!item.origin)item.origin='payon';
      item.quality=item.grade?4:1;
      if(item.grade&&equipment[item.id].place==='ring')item.legacyRing=true;
    }
    const clean=normalizeLoot(item);
    item.quality=clean.quality;
    if(clean.affix)item.affix=clean.affix;else delete item.affix;
    item.grade=item.quality===4?1:0;
    item.slot = !!item.slot;
  }
  p.loadouts ||= {};
  p.starters ||= {};
  p.transfers ||= [];
  const families=[p.selected,...baseJobs.filter(id=>id!==p.selected && p.unlocked.includes(id))];
  // En v1 dos familias podían referenciar el mismo UID. Gana la seleccionada.
  const used=new Map();
  for(const family of families){
    const weapon=starterWeapon(family);
    p.gear[weapon] ||= newGear(weapon);
    const starting=p.loadouts[family]?.body;
    const available=starting==='shirt' && !used.has('shirt');
    const shirt=p.starters[family] || (available||family==='novice'&&!used.has('shirt')?'shirt':'shirt_'+family);
    p.starters[family]=shirt;
    p.gear[shirt] ||= newGear('shirt');
    for(const job of [family,...descendants(family)]){
      if(!p.unlocked.includes(job))continue;
      const base=job===family;
      const set=p.loadouts[job] ||= base?{weapon:spareWeapon(p,family),body:shirt}:{};
      const unique=new Set();
      for(const [place,uid] of Object.entries(set)){
        const info=gearInfo(p,uid);
        if(!info||!fitsJob(info,job)||!matchesPlace(info,place)||unique.has(uid)||
           (!base&&info.job!==job)){
          delete set[place];continue;
        }
        if(used.has(uid)&&used.get(uid)!==family){
          p.transfers.push({uid,from:family,to:used.get(uid)});
          delete set[place];continue;
        }
        unique.add(uid);used.set(uid,family);
      }
      if(base && p.version!==2){
        set.weapon ||= weapon;
        set.body ||= shirt;
        used.set(set.weapon,family);used.set(set.body,family);
      }
      if(twoHanded(gearInfo(p,set.weapon)))delete set.shield;
    }
  }
  refreshOwners(p);
  return p;
}
function rollEquipment(mob,earned,random=Math.random,bonus=regions[mob.route||'campo'].loot) {
  const r=dropRates;
  if(random()<r.phracon*bonus)earned.items.push('phracon');
  if(random()<r.emveretarcon*bonus)earned.items.push('emveretarcon');
  if(random()<(mob.king?.32:r.elunium*bonus))earned.items.push('elunium');
  const chance=mob.stage===4 ? 1 : mob.king ? r.bossGear : mob.huntLeader ? r.huntGear :
    (mob.elite ? r.eliteGear : r.gear)*bonus;
  if(random()>=chance)return;
  const pool = gearSources(mob.kind);
  if (!pool.length) return;
  // Separar los grupos evita que el número de modelos decida la rareza.
  const normal=pool.filter(id=>!equipment[id].rare),rare=pool.filter(id=>equipment[id].rare);
  const rate=mob.stage===4 ? .60 : mob.king||mob.huntLeader ? .33 : mob.elite ? .22 : .06;
  const choices=rare.length&&(!normal.length||random()<rate) ? rare : normal;
  earned.gear=choices[Math.floor(random()*choices.length)];
}
function storeEquipment(p,id,origin='campo',prize={quality:1}) {
  // Cada hallazgo conserva su propio refinado, ranura y procedencia.
  let uid=id;
  while(p.gear[uid])uid=id+'-'+(p.nextUid=(p.nextUid||1)+1);
  p.gear[uid]={...newGear(id),...normalizeLoot({...prize,id}),origin,owner:null,grade:prize.quality===4?1:0};
  return uid;
}
function refreshOwners(p){
  for(const item of Object.values(p.gear))item.owner=null;
  for(const [job,set] of Object.entries(p.loadouts)){
    if(!jobs[job]||!p.unlocked.includes(job))continue;
    for(const uid of Object.values(set))if(p.gear[uid])p.gear[uid].owner=jobs[job].family;
  }
}
function outfit(p,job){
  return Object.assign({},...lineage(job).map(id=>p.loadouts[id]||{}));
}
function gearLevel(p,job){
  return zone==='field'&&p===profile ? run.startCL : characterLevel(p,job);
}
function activeGear(p,job){
  const result={},family=jobs[job].family,level=gearLevel(p,job);
  for(const tier of lineage(job)){
    for(const [place,uid] of Object.entries(p.loadouts[tier]||{})){
      const info=gearInfo(p,uid);
      if(!info || !fitsJob(info,job) || p.gear[uid].owner!==family)continue;
      if(info.min<=level)result[place]=uid;
      else if(place==='weapon'&&!result.weapon)result.weapon=spareWeapon(p,family);
      else if(place==='body'&&!result.body){
        const fallback=p.starters[family];
        if(!p.gear[fallback]?.owner||p.gear[fallback].owner===family)result.body=fallback;
      }
    }
  }
  if(twoHanded(gearInfo(p,result.weapon)))delete result.shield;
  return result;
}
function equipGear(p,job,level,uid,place,plan=false){
  const info=gearInfo(p,uid),set=p.loadouts[job],family=jobs[job].family;
  if(!info||!set||!fitsJob(info,job)||!matchesPlace(info,place)||(!plan&&gearLevel(p,job)<info.min))return false;
  if(uid==='archerSpare'&&family!=='archer')return false;
  if(p.gear[uid].owner&&p.gear[uid].owner!==family)return false;
  if(place==='shield'&&twoHanded(gearInfo(p,set.weapon)))return false;
  if(twoHanded(info))delete set.shield;
  for(const key in set)if(set[key]===uid)delete set[key];
  set[place]=uid;
  refreshOwners(p);
  return true;
}
// Guardar en la etapa que admite la pieza. Una espada de Warrior sigue siendo
// de Warrior aunque la equipe un Knight. Las otras ramas conservan sus reservas.
function changeFieldGear(p,job,uid,place,remove=false){
  const info=gearInfo(p,uid);
  if(!info||!p.unlocked.includes(job)||!fitsJob(info,job)||info.min>gearLevel(p,job))return false;
  const family=jobs[job].family,owner=p.gear[uid].owner;
  if(owner&&owner!==family)return false;
  const active=activeGear(p,job),chain=lineage(job);
  if(remove){
    const slot=Object.keys(active).find(k=>active[k]===uid);
    if(!slot)return false;
    const tier=chain.find(j=>p.loadouts[j]?.[slot]===uid);
    if(!tier)return false;
    delete p.loadouts[tier][slot];
  }else{
    const tier=chain.includes(info.job)?info.job:family;
    if(place==='shield'&&twoHanded(gearInfo(p,active.weapon)))return false;
    if(!equipGear(p,tier,gearLevel(p,job),uid,place))return false;
    for(const j of chain.slice(chain.indexOf(tier)+1)){
      const set=p.loadouts[j];
      const override=gearInfo(p,set?.[place]);
      if(override&&override.min<=gearLevel(p,job))delete set[place];
    }
  }
  refreshOwners(p);
  return true;
}
function pieceStats(item) {
  const info = equipment[item.id];
  const stats = {...info.stats};
  // El ATQ clásico se reduce para la escala de daño del juego. La defensa
  // suma 2 puntos cada 3 niveles y el HP aumenta incluso al redondear DEF.
  const quality=(item.quality??(item.grade?4:1))-1;
  const armor = !info.weapon && info.place!=='ring';
  const refineAttack = info.weapon ? Math.ceil(item.plus*[0,1,1.2,1.6,2][info.weapon]) : 0;
  return {
    refineAttack,
    attack:info.weapon ? info.attack+quality+refineAttack : 0,
    hp:(info.hp||0)+(armor ? 2*quality+2*item.plus : 0),
    def:(info.def||0)+(armor ? Math.round(item.plus*2/3) : 0),
    mdef:info.mdef||0,sp:(info.sp||0)+(info.place==='ring'&&!item.legacyRing?quality:0),crit:info.crit||0,pickup:info.pickup||0,stats
  };
}
function gearModifiers(p,job,level) {
  const equipped = activeGear(p,job,level);
  const weapon = gearInfo(p,equipped.weapon);
  const total = {
    cards:new Set(),affixes:{},sp:0,crit:0,pickup:0,damage:0,flee:0,dodge:0,
    attack:0,refineAttack:0,hp:0,def:0,mdef:0,stats:{str:0,agi:0,vit:0,int:0,dex:0,luck:0},
    magicGuard:0,insectGuard:0,bossDamage:0,treasure:0,
    weaponElement:pieceElement(p.gear[equipped.weapon],activeCard(p,job,'weapon',equipped)),
    armorElement:pieceElement(p.gear[equipped.body],activeCard(p,job,'body',equipped)),
    weaponLevel:weapon?.weapon || 1, weaponType:weapon?.type || 'fist'
  };
  for(const [place,uid] of Object.entries(equipped)){
    const bonus=pieceStats(p.gear[uid]);
    const a=p.gear[uid].affix;
    if(a)total.affixes[a.effect]=Math.max(total.affixes[a.effect]||0,a.value);
    const id=activeCard(p,job,place,equipped);
    if(id&&!total.cards.has(id)){
      total.cards.add(id);
      const card=cardPowers(p,id);
      for(const k of ['hp','sp','crit','damage','dodge','magicGuard','insectGuard','bossDamage','treasure'])total[k]+=card[k];
      for(const [k,n] of Object.entries(card.stats))total.stats[k]+=n;
    }
    for (const key of ['attack','refineAttack','hp','def','mdef','sp','crit','pickup']) total[key] += bonus[key];
    for (const [key,n] of Object.entries(bonus.stats)) total.stats[key] += n;
  }
  for(const key of total.cards)if(total.cards.has(cardTable[key].pair))total.flee+=cardPowers(p,key).flee;
  return total;
}
function gearPrice(p,uid) {
  const item = p.gear[uid], info = gearInfo(p,uid);
  if (!info || uid==='archerSpare' || [...Object.values(p.starters),...Object.values(starterWeapons)].includes(uid)) return 0;
  if (Object.values(p.loadouts).some(set=>Object.values(set).includes(uid))) return 0;
  return 100+info.min*40+(item.quality-1)*50+item.plus*20;
}
function sellGear(p,uid) {
  const price = gearPrice(p,uid);
  if (!price) return false;
  p.zeny += price;
  delete p.gear[uid];
  return true;
}
function smithCost(item,action='upgrade') {
  if (action==='slot') return item.slot ? null : {iron:6,ore:2};
  const info = equipment[item.id];
  if (action!=='upgrade' || info.place==='ring' || item.plus>=10) return null;
  const rule = refineRules[info.weapon||0];
  // Una camisa de aprendiz debe poder competir con el coste del arma inicial.
  return {[rule.ore]:1, zeny:info.weapon?rule.zeny:Math.min(rule.zeny,100*info.min)};
}
function refineChance(item) {
  if (!smithCost(item)) return 0;
  const rule = refineRules[equipment[item.id].weapon||0];
  return item.plus<rule.safe ? 100 : rule.odds[item.plus-rule.safe];
}
// Una entrega es atómica. Kafra solo aporta materiales, nunca Zeny ni equipo.
function materialBalance(p,key){
  const bag=p[key]||0,stored=Object.hasOwn(supplies,key)?p.storage?.[key]||0:0;
  return {bag,stored,total:bag+stored};
}
function canPay(p,cost) {
  return !!cost && Object.entries(cost).every(([key,n])=>materialBalance(p,key).total>=n);
}
function spendMaterials(p,cost){
  if(!canPay(p,cost))return false;
  for(const [key,n] of Object.entries(cost)){
    const {bag}=materialBalance(p,key);
    p[key]=Math.max(0,bag-n);
    if(n>bag)p.storage[key]-=n-bag;
  }
  return true;
}
function buyMineral(p,key) {
  if (!Object.hasOwn(mineralPrices,key) || p.zeny<mineralPrices[key]) return false;
  p.zeny -= mineralPrices[key];
  receive(p,key,1);
  return true;
}
const weaponBreakRate=.20;
function breakWeapon(p,uid){
  const item=p.gear[uid];
  // Reponer el arma básica sin mejoras. Las demás copias se pierden.
  if(uid==='archerSpare'||Object.values(starterWeapons).includes(uid))p.gear[uid]=newGear(item.id);
  else {
    for(const set of Object.values(p.loadouts)){
      if(set.weapon===uid)delete set.weapon;
    }
    delete p.gear[uid];
  }
  refreshOwners(p);
}
function forge(p,uid,action,random=Math.random) {
  const item = p.gear[uid];
  if (!gearInfo(p,uid)) return false;
  const cost=smithCost(item,action);
  if(!spendMaterials(p,cost))return false;
  if(action==='slot')item.slot=true;
  else {
    const chance=refineChance(item);
    if(chance===100 || random()*100<chance)item.plus++;
    else if(equipment[item.id].weapon && random()<weaponBreakRate){
      breakWeapon(p,uid);
      return 'broken';
    }else item.plus--;
  }
  return true;
}

// El taller combina los materiales de la mochila y Kafra.
const hatRecipes = {
  poringhat:{largejelly:3,jelly:5,zeny:500},
  froghat:{webfoot:3,shell:3,zeny:850},
  raccoon:{leaf:3,hide:3,zeny:1100},
  pecoband:{plume:4,wingDust:3,zeny:1500},
  orchelm:{orcFang:4,orcMark:3,hammer:2,zeny:1900},
  bunny:{feather:2,clover:8,fluff:12,zeny:600},
  sporehat:{spores:10,mucus:6,root:5,zeny:850},
  lunacap:{fluff:7,clover:5,zeny:650},
  thiefscarf:{hide:3,antenna:4,zeny:1000},
  catcap:{leaf:5,fluff:9,zeny:1250},
  bearcap:{claw:7,hide:5,zeny:1400},
  beret:{feather:8,wingDust:5,zeny:1600},
  jester:{largejelly:6,leaf:4,sand:3,zeny:2100},
  helm:{iron:10,hammer:3,zeny:2800},
  applearcher:{feather:10,leaf:6,zeny:2600},
  circlet:{ore:2,wingDust:6,zeny:2800},
  wolfcap:{hide:8,tail:5,wormhide:4,zeny:3500},
  poringpack:{largejelly:4,fluff:8,zeny:1200}
};
// Los encargos avanzan juntos. Se conservan solo las bajas que necesita el taller.
const hatHunts={
  poringhat:['poring',120],froghat:['roda_frog',55],raccoon:['smokie',40],
  pecoband:['pecopeco',40],orchelm:['ork_warrior',85],bunny:['lunatic',75],
  sporehat:['spore',80],lunacap:['lunatic',45],thiefscarf:['hornet',100],
  catcap:['yoyo',55],bearcap:['bigfoot',2],beret:['creamy',60],jester:['mastering',2],
  helm:['kobold_1',65],applearcher:['orc_archer',65],circlet:['elder_wilow',2],wolfcap:['desert_wolf_b',95]
};
const huntGoals={};
for(const [kind,n] of Object.values(hatHunts))huntGoals[kind]=Math.max(huntGoals[kind]||0,n);
function huntProgress(p,id){
  const [kind,goal]=hatHunts[id]||[];
  return kind?Math.min(p.hatKills?.[kind]||0,goal):0;
}
function hasModel(p,id){return Object.values(p.gear).some(item=>item?.id===id)}
function craftHat(p,id) {
  if (!Object.hasOwn(hatRecipes,id) || hasModel(p,id)) return false;
  const cost=hatRecipes[id];
  if (hatHunts[id]&&huntProgress(p,id)<hatHunts[id][1])return false;
  if (!spendMaterials(p,cost)) return false;
  p.gear[id]=newGear(id);
  return true;
}

