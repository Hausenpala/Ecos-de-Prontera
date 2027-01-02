'use strict';

// Coste clásico y puntos de la expedición. Los 48 puntos de creación se pueden redistribuir en Prontera.
function statCost(value) { return 2+Math.floor((value-1)/10); }
// RO clásico. El nivel de origen determina los puntos de cada subida.
const creationPoints=48;
function levelPoints(level) { return 3+Math.floor(level/5); }
const basePoints=[0,0];
for(let level=1;level<limits.base;level++)
  basePoints.push(basePoints[level]+levelPoints(level));
function earnedPoints(level) { return basePoints[level]; }
function nextGrant(level) {
  if(level>=limits.base)return 'Base máxima';
  return 'Base '+(level+1)+' · +'+levelPoints(level)+' pts';
}
function remainingPoints(powers,level) {
  let n = creationPoints+earnedPoints(level);
  for (const k of Object.keys(attributes)) {
    if (!Number.isInteger(powers[k]) || powers[k]<1 || powers[k]>99) return -1;
    for (let v=1;v<powers[k];v++) n-=statCost(v);
  }
  return n;
}
function startingStats(job) {
  const keys = jobs[job].from && jobs[job].family==='novice' ? ['dex','vit','int'] : {merchant:['str','vit','dex'],acolyte:['int','vit','dex'],sword:['str','vit','dex'],novice:['dex','agi','vit'],
    thief:['str','agi','dex'],mage:['int','dex','agi'],archer:['dex','agi','int']}[jobs[job].family];
  return Object.fromEntries(Object.keys(attributes).map(k=>[k,keys.includes(k)?9:1]));
}
function emptyProfile() {
  return {soul:0,iron:0,ore:0,zeny:0,storage:{},gear:{},cards:{},records:{},bestiary:{}};
}
// Los porcentajes de VIT e INT se suman al equipo sin anular golpes débiles.
function defenseFor(family,gear,bonus,vit,int){
  const [physical,magical]=defenseProfiles[family];
  return {
    def:Math.min(55,Math.round((gear.def+(bonus.def||0))*(bonus.armor??1))+Math.floor(vit/10)*physical),
    mdef:Math.min(50,gear.mdef+Math.floor(int/10)*magical)
  };
}
const gunTypes=['revolver','shotgun','rifle','gatling','grenadeLauncher'];
const dexWeapon=type=>['bow','instrument','whip','huuma',...gunTypes].includes(type);
// La LUK efectiva incluye equipo, cartas y mejoras. Los bonos siguen contando sobre 99.
function luckCurve(luck=1){
  const squared=Math.max(0,luck-1)**2;
  return squared/(squared+80**2);
}
function statsFor(hero, profile) {
  const job = jobs[hero.job], gear = gearModifiers(profile,hero.job,hero.level);
  const bonus = skillBonuses(hero,gear),t=gear.traits;
  const rate=k=>1+(t[k]||0)/100;
  const cdr=(base,k)=>base+(1-base)*Math.min(20,(t.cdr||0)+(t[k]||0))/100;
  const stats = {...hero.powers};
  for (const key of Object.keys(stats)) stats[key] += gear.stats[key] + (bonus[key] || 0);
  const {str,agi,vit,int,dex,luck} = stats;
  const {weaponType,weaponLevel,attack} = gear;
  const mastery=(hero.jobLevel||1)-1+(hero.pastJob||0);
  const ranged=dexWeapon(weaponType)&&weaponType!=='whip', rod = weaponType==='rod'||weaponType==='book';
  // Suaviza el término cuadrático al especializarse, sin reducir HIT, SP ni velocidad.
  const scale=run?.challenge==='hard'?.005:run?.challenge==='medium'?.0025:0;
  const offense=n=>n<=40?n:40+.68*(n-40)/(1+scale*(n-40));
  const intellect=offense(int);
  const dexBased=dexWeapon(weaponType);
  const main = offense(dexBased ? dex : str);
  const tens=n=>Math.floor(n/10);
  const atkStep=Math.floor((offense(tens(dexBased?dex:str)*10)/10)**2);
  const base=main+atkStep+Math.floor(luck/5);
  // El refinado es fijo. DEX cierra parte de la dispersión aun con armas de poco ATQ.
  const precision=dex/(dex+6*(.8+.2*weaponLevel));
  const factor=(bonus.power??1)*(1+gear.damage/100);
  const power=(base+attack+(dexBased?.25*str:0))*factor;
  const powerLow=(base*(.80+.20*precision)+gear.refineAttack+
    (attack-gear.refineAttack)*precision)*factor;
  // La maestría conserva los niveles ganados en las etapas anteriores.
  const focus=(rod?1+attack/65:1)*(bonus.magic??1);
  const magic=(intellect+Math.floor(intellect/5)**2)*focus;
  const magicLow=Math.min(magic,.9*(intellect+Math.floor(intellect/7)**2)*focus+.0025*mastery*magic);
  // El aprendizaje se completa en Base 15 o al cambiar de oficio.
  const learning = hero.job==='novice' ? Math.max(0,(15-hero.level)/14) : 0;
  const meleeProfile=meleeProfiles[weaponType];
  const delay = (job.delay+.23*learning) * (meleeProfile?.delay||{rifle:1.18,shotgun:1.25,gatling:.8,grenadeLauncher:1.35}[weaponType]||1);
  const buffs=fieldModifiers(hero,gear.affixes);
  const rawDelay=delay/rate('haste')*(1-.004*agi)*(bonus.interval??1)/(1+soulBonus(profile,'haste',hero.job));
  const interval=Math.max(.2,rawDelay*buffs.interval),beforePotion=Math.max(.2,rawDelay*buffs.base);
  // El componente de nivel de combate se comprime para BL 99.
  const growth = Math.min(24,(hero.level-1)*.30);
  const hp = Math.floor(rate('hp')*((job.hp-12*learning+growth*(job.family==='sword'?4.25:3.8))*(1+vit/100)+gear.hp)*(bonus.hp ?? 1)*(gear.cards.has('eddga')?.8:1));
  const sp = Math.floor(rate('sp')*(gear.sp+(job.sp+growth*(rod?2.4:1.55))*(1+int/100)*(bonus.sp ?? 1)));
  const melee=!ranged&&!rod;
  const reachBonus=2*Math.min(10,tens(agi));
  // El arco prestado conserva distancia de tiro incluso en una familia de cuerpo a cuerpo.
  const baseReach=weaponType==='bow'&&job.family==='thief'?jobs.archer.range:job.range;
  const angle=melee?(weaponType==='dagger'?118:weaponType==='whip'?126:154)+5*Math.min(10,tens(str)):0;
  const agiCDR=Math.min(.20,agi*.002);
  const physicalCDR=cdr(agiCDR+(1-agiCDR)*bonus.bragi,'physicalCdr');
  const dexCDR=Math.min(.32,dex*.0025+tens(dex)*.01);
  const magicCDR=cdr(dexCDR+(1-dexCDR)*bonus.bragi,'magicCdr');
  return {
    traits:t,physicalCDR,magicCDR,reachBonus,angle,atkStep,spDiscount:bonus.spDiscount+(1-bonus.spDiscount)*(t.efficiency||0)/100,auraGuard:bonus.auraGuard,
    weaponElement:hero.buffs?.pr_aspersio>run?.time?'holy':hero.buffs?.as_enchantpoison>run?.time?'poison':gear.weaponElement,
    armorElement:gear.armorElement,
    stats,affixes:gear.affixes,cards:gear.cards,magicGuard:gear.magicGuard,insectGuard:gear.insectGuard,
    bossDamage:gear.bossDamage,treasure:gear.treasure,weaponType,hp,sp,power,powerLow:powerLow+(power-powerLow)*.15*(hero.skills?.bs_maximize||0),magic,magicLow,interval,beforePotion,mastery,
    dodge:Math.min(.2,(gear.dodge+(t.dodge||0)+tens(luck))/100),
    perfectCrit:Math.min(.08,Math.floor(luck/12)/100),
    strikeBonus:1+soulBonus(profile,'force',hero.job)+.004*mastery,
    criticalFactor:1.4*rate('critPower')*(1+soulBonus(profile,'critical',hero.job)),ward:soulBonus(profile,'ward',hero.job),
    pickup:8*(hero.skills?.mc_scavenge||0)+(gear.affixes.walk||0)+rate('pickup')*(63+gear.pickup)*(1+soulBonus(profile,'reach',hero.job)),
    aspd:Math.floor(200-50*interval),hit:1+Math.floor(growth)+Math.floor(mastery/3)+dex+(bonus.hit||0)+soulBonus(profile,'hit',hero.job),flee:1+Math.floor(growth)+agi+gear.flee+(bonus.flee||0),
    range:rate('range')*(ranged?rate('shotRange'):weaponType==='spear'?rate('line'):1)*(reachBonus+(ranged||rod ? baseReach+(bonus.range||0)-(ranged?24*learning:0) :
      weaponType==='whip'?84+Math.floor((bonus.range||0)/5):
      (meleeProfile?.reach??40)+(twoHanded({type:weaponType})?(bonus.range||0):0))),
    crit:Math.min(.75,((1+Math.min(25,gear.crit+(t.crit||0))+Math.floor(luck*.3))/100+(bonus.crit||0))*(weaponType==='katar'?2:1)),
    ...defenseFor(job.family,gear,bonus,vit,int),
    speed:123*rate('speed')*buffs.speed*(bonus.speed ?? 1)*(1+soulBonus(profile,'stride',hero.job)), cast:Math.max(.2,(1-dex/150)*(1-bonus.bragi)),
    regen:rate('mana')*((rod?3.4:job.family==='archer'?2.65:2.15)+Math.floor(int/6)*.42+sp/100+(bonus.regen||0)),
    recovery:Math.ceil(rate('regen')*rate('healing')*(Math.max(1,1+Math.floor(hp/100)+Math.floor(vit/7)-Math.round(2*learning))+Math.ceil(hp*bonus.idun)))
  };
}
// Costes incrementales a partir de las curvas acumuladas de la propuesta.
const baseXP=n=>Math.round(10*(n-1)**2.2);
const jobXP=(n,stage)=>Math.round(40*[1,1.25,1.5][stage]*(n-1)**1.6);
const legacyCharacterXP=n=>Math.round(100*(n-1)**1.8);
const characterXP=n=>n<=18?legacyCharacterXP(n):legacyCharacterXP(18)+Math.round(.45*(legacyCharacterXP(n)-legacyCharacterXP(18)));
function baseCost(n){return n>=limits.base?Infinity:baseXP(n+1)-baseXP(n)}
function jobCost(job,n){
  const stage=jobs[job].stage;
  return n>=jobLimit(job)?Infinity:jobXP(n+1,stage)-jobXP(n,stage);
}
function career(p,job){
  return p.characters[jobs[job].family];
}
function characterLevel(p,job){
  let n=1;
  const xp=career(p,job).xp;
  while(n<limits.character && xp>=characterXP(n+1))n++;
  return n;
}
function careerText(p,job){
  const n=characterLevel(p,job);
  return 'CL '+n+' · '+(n===limits.character?'Máx.':(career(p,job).xp-characterXP(n))+' / '+(characterXP(n+1)-characterXP(n))+' EXP');
}
function gainCharacterXP(amount){
  const c=career(profile,hero.job);
  const before=c.xp;
  const gain=Math.round(amount*(run.catchUp??1));
  if(!Number.isSafeInteger(before)||!Number.isSafeInteger(gain)||gain<0||before>=characterXP(limits.character))return;
  c.xp=Math.min(characterXP(limits.character),before+gain);
  run.clEarned+=c.xp-before;
  unsavedLoot=true;
  const level=characterLevel(profile,hero.job);
  if(level!==run.clLevel){
    run.clLevel=level;
    notify(jobs[profile.selected].name+' · Nivel de personaje '+level);
    updateCharacter();
  }
}

const pickups = {
  potion:{name:'Poción roja',hpPercent:5},
  honey:{name:'Miel',hpPercent:5,spPercent:12},
  greenHerb:{name:'Hierba verde'},
  flywing:{name:'Ala de mosca'},
  badge:{name:'Medallón de autoridad',duration:20,bonus:'Movimiento +10–25 %'},
  concentration:{name:'Poción de concentración',duration:30,bonus:'Intervalo de ataque −5–12 %'}
};
const supplies = {
  largejelly:{name:'Jellopy grande',price:20},
  shell:{name:'Caparazón endurecido',price:22},
  antenna:{name:'Antena afilada',price:24},
  wingDust:{name:'Polvo de mariposa',price:26},
  webfoot:{name:'Pata palmeada',price:28},
  hide:{name:'Piel de lobo',price:30},
  leaf:{name:'Hoja de mapache',price:32},
  fang:{name:'Diente de muerto',price:34},
  fungus:{name:'Hongo silvestre',price:36},
  needle:{name:'Espina de cactus',price:38},
  tail:{name:'Cola de escorpión',price:40},
  plume:{name:'Pluma de Peco Peco',price:42},
  sand:{name:'Arena seca',price:44},
  wormhide:{name:'Piel de Hode',price:46},
  orcFang:{name:'Colmillo de orco',price:48},
  orcMark:{name:'Insignia orca',price:50},
  hammer:{name:'Martillo kobold',price:52},
  orcNail:{name:'Garra de orco',price:54},
  iron:   {name:'Hierro',price:30},
  ore:    {name:'Oridecon',price:100},
  jelly:  {name:'Jellopy',price:3},
  fluff:  {name:'Pelusa',price:6},
  clover: {name:'Trébol',price:5},
  feather:{name:'Pluma',price:12},
  sting:  {name:'Aguijón',price:9},
  root:   {name:'Raíz de árbol',price:11},
  spores: {name:'Esporas',price:12},
  mucus:  {name:'Mucosidad',price:13},
  claw:   {name:'Garra de lobo',price:22}
};
// Un contador por cuenta conserva el orden aun al sincronizar entre dispositivos.
function markObtained(p,kind,key){
  const recent=p.obtained??={seq:0};
  const seq=++recent.seq;
  if(kind==='gear')p.gear[key].obtained=seq;
  else recent[kind+'_'+key]=seq;
}
function receive(p,key,count,fresh=true) {
  if(fresh&&count>0)markObtained(p,'supply',key);
  if(count>0&&p.journal?.materials&&journalMaterials.has(key))p.journal.materials[key]=true;
  p[key]=(p[key]||0)+count;
  return count;
}
function loadProfile(saved) {
  const fresh = emptyProfile();
  const p = {...fresh,...saved,storage:{...saved.storage},gear:{...fresh.gear,...saved.gear}};
  if(!Array.isArray(saved.unlocked)){
    p.unlocked=['novice'];
    p.selected ||= 'novice';
  }
  p.bestiary=Object.fromEntries(Object.keys(monsters).filter(id=>saved.bestiary?.[id]===true).map(id=>[id,true]));
  // Liquida el stock anterior al precio de venta de la antigua tienda.
  for (const stock of [p,p.storage]) {
    for (const [id,price] of Object.entries({potion:12,apple:5,carrot:7,honey:25})) {
      if (stock[id]>0) p.zeny+=stock[id]*price;
      delete stock[id];
    }
  }
  // Los minerales de las partidas antiguas podían superar cualquier límite.
  if (!saved.storage) {
    p.iron = p.ore = 0;
    for (const key of ['iron','ore']) receive(p,key,saved[key] || 0);
  }
  return p;
}
function manageSupply(p,key,operation,count,inTown) {
  if (!Object.hasOwn(supplies,key) || !Number.isSafeInteger(count) || count<1) return false;
  const item = supplies[key];
  const store = operation==='withdraw' ? p.storage : p;
  if (!(store[key] >= count)) return false;
  if (!inTown) return false;
  else if (operation==='sell'){
    if(!(item.price>0)||!Number.isSafeInteger(item.price)||!Number.isSafeInteger(p.zeny+item.price*count))return false;
    p.zeny += item.price*count;
  }
  else if (operation==='deposit') p.storage[key] = (p.storage[key]||0)+count;
  else if (operation!=='withdraw') return false;
  store[key] -= count;
  if (operation==='withdraw') return receive(p,key,count,false)>0;
  return true;
}

// El factor de tramo reduce la renta por baja cuando las oleadas crecen.
const sectorLoot=[1,.9,.79,.7];
function equipmentLoot(){
  return 1+Math.min(25,(hero?.stats?.traits?.loot||0)+2*(hero?.skills?.mc_appraisal||0)+2*(hero?.skills?.rg_snatch||0))/100;
}
function lootFactor(mob){
  return equipmentLoot()*sectorLoot[mob.sector??0]*(1+soulBonus(profile,'fortune'));
}
function cardChance(mob,scale=lootFactor(mob)){
  // El gremio reparte la oportunidad de una carta de MVP entre sus tres duelos.
  if(mob.king&&mob.stage===4)return equipmentLoot()*dropRates.mvpCard*(run?.format==='guild'?1/3:1)*(1+soulBonus(profile,'fortune'));
  const rare=mob.king||mob.huntLeader||mob.kind==='mimic';
  return (rare?dropRates.rareCard:dropRates.card)*scale;
}
function rollLoot(mob,random=Math.random,third=false,luck=1) {
  const recoveryBonus=(1+.5*luckCurve(luck))*challenge().potions;
  const pool=rewards[mob.kind],r=dropRates,scale=lootFactor(mob);
  const earned={soul:0,iron:0,ore:0,gear:null,card:null,items:[]};
  const bonus=regions[mob.route||'campo'].loot*scale;
  if(random()<r.soul*sectorLoot[mob.sector??0])earned.soul++;
  if(random()<r.iron*bonus)earned.iron++;
  if(random()<r.ore*bonus||mob.stage===4&&(run?.format!=='guild'||run.sector===2))earned.ore++;
  rollEquipment(mob,earned,random,bonus*(run?.receipts?farmBonus(mob.route,true):1));
  if(mob.king&&random()<(mob.stage===4?.18:.06))earned.items.push('protection');
  if(random()<cardChance(mob,scale))earned.card=mob.kind;
  if(random()<(mob.king?r.bossMisc:scale*(mob.elite?.12:r.misc)))earned.items.push(pool.misc);
  if(pool.special && random()<(mob.king?r.bossSpecial:scale*(mob.elite?.09:r.special)))earned.items.push(pool.special);
  if(mob.huntLeader||random()<r.boost*scale)earned.items.push('badge');
  if(mob.huntLeader||random()<r.boost*scale)earned.items.push('concentration');
  if(pool.food==='honey'&&random()<r.honey*scale*recoveryBonus)earned.items.push('honey');
  if(random()<r.greenHerb*scale)earned.items.push('greenHerb');
  if(random()<r.flywing*scale*(objectiveMode()?.5:1))earned.items.push('flywing');
  earned.zeny=mob.king?(run?.format==='guild'?40:120)*mob.stage:(mob.elite?10:1)+Math.ceil(pool.base/5);
  if(run?.receipts){
    const z=earned.zeny*farmBonus(mob.route,false)*challenge().reward+(run.fractionZ||0);
    earned.zeny=Math.floor(z);run.fractionZ=z-earned.zeny;
  }
  if(hero?.skills?.mc_over){
    const bonus=(run.tradeFraction||0)+earned.zeny*.04*hero.skills.mc_over;
    earned.zeny+=Math.floor(bonus);run.tradeFraction=bonus%1;
  }
  const potion=healDrop(mob,pool.food,third,random,recoveryBonus);
  if(potion)earned.items.push('potion');
  if(potion==='red')earned.redOnly=true;
  return earned;
}
