'use strict';

// Requisitos Base y atributos adaptados a las expediciones. Una pieza puede
// figurar en varios conjuntos, pero solo se aplica el del personaje en juego.
Object.assign(supplies,{
  protection:{name:'Protección de forja',price:100},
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
const mineralPrices = {phracon:100,emveretarcon:supplies.emveretarcon.price};
function gearSources(kind) {
  return [rewards[kind].gear,...(extraDrops[kind]||[])].filter(id=>equipment[id]);
}
function fitsJob(info,job) {
  if(!info||!jobs[job])return false;
  const req=info.requires||{},root=req.lineage||info.job;
  if(req.lineages){
    if(!lineage(job).some(id=>req.lineages.includes(id)))return false;
  }else if(root&&!lineage(job).includes(root))return false;
  if(!req.anyTags&&!req.allTags)return true;
  const tags=capabilities(job);
  return (!req.anyTags||req.anyTags.some(k=>tags.has(k)))&&(!req.allTags||req.allTags.every(k=>tags.has(k)));
}
function gearJobs(id) {
  const info=equipment[id],req=info.requires||{};
  if(req.lineages){
    if(id==='applearcher')return 'Todos salvo Novice';
    return req.lineages.map(k=>jobs[k].name).join(' · ');
  }
  if(!req.anyTags&&!req.allTags)return jobs[req.lineage||info.job]?.name||'Todos los oficios';
  return Object.keys(jobs).filter(k=>fitsJob(info,k)&&!fitsJob(info,jobs[k].from)).map(k=>jobs[k].name).join(' · ');
}
function gearTier(info,job){
  return lineage(job).find(id=>fitsJob(info,id));
}
function reserveFits(uid,family){
  return !Object.hasOwn(reserveOwners,uid)||reserveOwners[uid]===family;
}
function protectedWeapon(uid){
  return Object.hasOwn(reserveOwners,uid)||Object.values(starterWeapons).includes(uid);
}
function twoHanded(info) {
  return info?.occupies?info.place==='weapon'&&info.occupies.includes('shield'):weaponProfiles[info?.type]===2;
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
  return (equipment[item.id].rare?'★ ':'')+(item.plus?'+'+item.plus+' ':'')+gearName(item);
}
function newGear(id,grade=0) {
  return {id,grade,quality:grade?4:1,plus:0,slot:false};
}
function starterWeapon(job) {
  const family=jobs[job].family||job;
  return families[family]?.starter||jobs[family].starter||starterWeapons[family];
}
// Una única reserva personal por familia si se presta su arma inicial.
function spareWeapon(p,family,exclude){
  const uid=starterWeapon(family);
  if(uid!==exclude&&(!p.gear[uid]?.owner||p.gear[uid].owner===family))return uid;
  const reserve=families[family]?.reserve||jobs[family].reserve;
  if(reserve&&reserve!==exclude){
    p.gear[reserve]??=newGear(uid);
    return reserve;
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
  if(!item||Object.hasOwn(reserveOwners,uid)||equipment[item.id]?.place!=='weapon'||item.owner!==from||
    from===to||!source||source.weapon!==uid||!p.unlocked.includes(to)||!baseJobs.includes(to)||!p.loadouts[to]||
    Object.entries(p.loadouts).some(([id,set])=>id!==from&&set.weapon===uid)||
    !fitsJob(equipment[item.id],to)||item.stored)return false;
  source.weapon=spareWeapon(p,from,uid);
  if(twoHanded(gearInfo(p,source.weapon)))delete source.shield;
  refreshOwners(p);
  return equipGear(p,to,characterLevel(p,to),uid,'weapon',true);
}
function matchesPlace(info,place) {
  return info.place===place || info.place==='ring' && place==='ring2';
}
function occupies(info,place=info.place){
  return info.place==='ring'?[place]:info.occupies||[place];
}
function occupying(p,set,place){
  for(const [key,uid] of Object.entries(set)){
    const m=gearInfo(p,uid);
    if(m&&occupies(m,key).includes(place))return uid;
  }
}
function removeConflicts(p,set,info,place){
  if(info.occupies.length===1&&!headPlaces.includes(place)&&place!=='shield'){
    delete set[place];
    return;
  }
  for(const k of occupies(info,place)){
    const uid=occupying(p,set,k);
    if(uid)for(const old in set)if(set[old]===uid)delete set[old];
  }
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
    if(!Number.isSafeInteger(item.itemLevel)||item.itemLevel<1)delete item.itemLevel;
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
  // El arma de Thief anterior a 27 pasa a Assassin solo si hay hueco.
  const previous=p.loadouts.thief?.weapon;
  if(p.gear[previous]?.id==='assassindagger'&&families.includes('thief')){
    if(p.unlocked.includes('assassin'))(p.loadouts.assassin??={}).weapon??=previous;
    p.loadouts.thief.weapon=spareWeapon(p,'thief');
  }
  // En v1 dos familias podían referenciar el mismo UID. Gana la seleccionada.
  const used=new Map();
  for(const family of families){
    const weapon=starterWeapon(family);
    p.gear[weapon] ||= newGear(weapon);
    const starting=p.loadouts[family]?.body;
    const available=starting==='shirt' && !used.has('shirt');
    const shirt=p.starters[family] || (available||family==='novice'&&!used.has('shirt')?'shirt':'shirt_'+family);
    // La entrada en starters registra la entrega aunque se haya vendido la camisa.
    if(!p.starters[family])p.gear[shirt] ||= newGear('shirt');
    p.starters[family]=shirt;
    for(const job of [family,...descendants(family)]){
      if(!p.unlocked.includes(job))continue;
      const base=job===family;
      const set=p.loadouts[job] ||= base?{weapon:spareWeapon(p,family),body:shirt}:{};
      if(p.gear[set.head]?.id==='thiefscarf'){
        set.headBottom??=set.head;
        if(p.cardSets?.[family]?.head&&!p.cardSets[family].headBottom){
          p.cardSets[family].headBottom=p.cardSets[family].head;
          delete p.cardSets[family].head;
        }
        delete set.head;
      }
      // Antes de 18.7 las alas usaban la capa. Si la cara está ocupada,
      // conservar el conjunto actual y devolver las alas intactas a la mochila.
      const wings=gearInfo(p,set.cloak);
      if(wings?.wings){
        const uid=set.cloak;
        delete set.cloak;
        if(!wings.occupies.some(k=>occupying(p,set,k)))set.headMid=uid;
      }
      const unique=new Set(),busy=new Set();
      for(const [place,uid] of Object.entries(set).sort((a,b)=>Number(b[0]==='weapon')-Number(a[0]==='weapon'))){
        const info=gearInfo(p,uid);
        if(!info||!fitsJob(info,job)||!matchesPlace(info,place)||unique.has(uid)||occupies(info,place).some(k=>busy.has(k))||
           !reserveFits(uid,family)||(!base&&place!=='shield'&&info.job!==job&&gearTier(info,job)!==job)){
          delete set[place];continue;
        }
        if(used.has(uid)&&used.get(uid)!==family){
          p.transfers.push({uid,from:family,to:used.get(uid)});
          delete set[place];continue;
        }
        for(const key of occupies(info,place))busy.add(key);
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
  const chance=mob.stage===4 ? (run?.format==='guild'&&run.sector<2?.5:1) : mob.king ? r.bossGear : mob.huntLeader ? r.huntGear :
    (mob.elite ? r.eliteGear : r.gear)*bonus;
  if(random()>=chance*challenge().reward)return;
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
  while(p.gear[uid]||Object.values(p.starters||{}).includes(uid))uid=id+'-'+(p.nextUid=(p.nextUid||1)+1);
  p.gear[uid]={...newGear(id),...newLootCopy(id,origin,prize),itemLevel:prize.itemLevel||Math.max(1,equipment[id].min),origin,owner:null,grade:prize.quality===4?1:0};
  markObtained(p,'gear',uid);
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
  const set={};
  for(const tier of lineage(job))for(const [place,uid] of Object.entries(p.loadouts[tier]||{})){
    const info=gearInfo(p,uid);
    if(info){removeConflicts(p,set,info,place);set[place]=uid}
  }
  return set;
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
      if(info.min<=level){
        removeConflicts(p,result,info,place);
        result[place]=uid;
      }
      else if(place==='weapon'&&!result.weapon)result.weapon=spareWeapon(p,family);
      else if(place==='body'&&!result.body){
        const fallback=p.starters[family];
        if(p.gear[fallback]&&!p.gear[fallback].stored&&(!p.gear[fallback].owner||p.gear[fallback].owner===family))result.body=fallback;
      }
    }
  }
  if(twoHanded(gearInfo(p,result.weapon)))delete result.shield;
  return result;
}
function equipGear(p,job,level,uid,place,plan=false){
  const info=gearInfo(p,uid),set=p.loadouts[job],family=jobs[job].family;
  if(!info||!set||!fitsJob(info,job)||!matchesPlace(info,place)||(!plan&&gearLevel(p,job)<info.min))return false;
  if(!reserveFits(uid,family))return false;
  if(p.gear[uid].owner&&p.gear[uid].owner!==family)return false;
  if(place==='shield'&&twoHanded(gearInfo(p,outfit(p,job).weapon)))return false;
  removeConflicts(p,set,info,place);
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
    let tier=gearTier(info,job);
    if(!tier)return false;
    if(place==='shield'){
      if(twoHanded(gearInfo(p,active.weapon)))return false;
      // Un arco inicial no bloquea el escudo de una rama que ya lleva una mano.
      if(twoHanded(gearInfo(p,outfit(p,tier).weapon))){
        tier=chain.find(j=>p.loadouts[j]?.weapon===active.weapon&&fitsJob(info,j))||tier;
      }
    }
    if(!equipGear(p,tier,gearLevel(p,job),uid,place))return false;
    for(const j of chain.slice(chain.indexOf(tier)+1)){
      const set=p.loadouts[j];
      if(set)removeConflicts(p,set,info,place);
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
  const quality=item.imprint?0:(item.quality??(item.grade?4:1))-1;
  const armor = !info.weapon && info.place!=='ring';
  const refineAttack = info.weapon ? Math.ceil(item.plus*[0,1,1.2,1.6,2][info.weapon]) : 0;
  return {
    refineAttack,
    attack:info.weapon ? info.attack+quality+refineAttack : 0,
    hp:(info.hp||0)+(armor ? 2*quality+(item.imprint&&(info.wings||['shield','cloak'].includes(info.place))?0:2*item.plus) : 0),
    def:(info.def||0)+(armor ? Math.round(item.plus*(item.imprint&&info.place==='shield'?1:2/3)) : 0),
    flee:info.place==='cloak'||info.wings?item.plus:0,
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
    total.flee+=bonus.flee;
    const a=p.gear[uid].affix;
    if(a&&!p.gear[uid].imprint)total.affixes[a.effect]=Math.max(total.affixes[a.effect]||0,a.value);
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
  total.traits=buildTraits(p,equipped,total.cards);
  return total;
}
function gearPrice(p,uid) {
  const item = p.gear[uid], info = gearInfo(p,uid);
  if (!info || protectedWeapon(uid)) return 0;
  if (Object.values(p.loadouts).some(set=>Object.values(set).includes(uid))) return 0;
  if(Object.values(p.starters).includes(uid)&&Object.keys(p.starters).some(f=>p.starters[f]===uid&&activeGear(p,f).body===uid))return 0;
  return Math.round((100+info.min*40+(item.quality-1)*50+item.plus*20)*(info.rare?1.3:1))+(item.slot?100:0);
}
function sellGear(p,uid) {
  const price = gearPrice(p,uid);
  if (!Number.isSafeInteger(price)||price<=0||!Number.isSafeInteger(p.zeny+price)) return false;
  p.zeny += price;
  delete p.gear[uid];
  return true;
}
function smithCost(item,action='upgrade') {
  if (action==='slot') return item.slot ? null : {iron:6,ore:2};
  const info = equipment[item.id];
  if(action==='protected'){
    const cost=smithCost(item);
    return cost&&refineChance(item)<100?{...cost,protection:1}:null;
  }
  if (action!=='upgrade' || !info.refineProfile || item.plus>=10) return null;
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
  if(protectedWeapon(uid))p.gear[uid]=newGear(item.id);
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
    else if(action==='protected')return 'protected';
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
  markObtained(p,'gear',id);
  return true;
}

