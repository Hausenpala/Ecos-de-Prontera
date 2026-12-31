'use strict';

// Por región, probabilidades de las calidades I..IV en inicio, profundidad, encuentro especial y MVP.
const qualityOdds={
  campo:[[100],[80,20],[0,100],[0,0,100]],
  payon:[[50,50],[0,80,20],[0,60,40],[0,0,100]],
  morroc:[[0,50,50],[0,0,90,10],[0,0,70,30],[0,0,0,100]],
  geffen:[[0,0,100],[0,0,65,35],[0,0,40,60],[0,0,0,100]]
};
const qualities=['','común','escogida','superior','magistral'];
const tierOdds=[[100],[65,35],[25,55,20],[0,40,50,10]];
function rollBand(odds,random){
  let roll=random()*100;
  return odds.findIndex(n=>(roll-=n)<0)+1;
}
function rollQuality(route,sector,source,random=Math.random){
  const band=source==='mvp'?3:source==='special'?2:Number(sector>=2);
  return rollBand(qualityOdds[route][band],random);
}
// Separar los efectos que ya existen en guardados de la oferta de nuevas piezas.
const effectText={
  walk:'radio de recogida',
  learn:'SP cada 15 bajas · espera 5 s',
  hare:'% movimiento al esquivar · 2 s · espera 6 s',
  fox:'FLEE al esquivar · 3 s · espera 6 s',
  willow:'SP al completar un casteo · espera 6 s',
  hawk:'HIT tras 3 s sin recibir golpes',
  sting:'% daño a envenenados',
  caravan:'% daño del siguiente básico al esquivar · 3 s · espera 5 s',
  mirage:'puntos de crítico del siguiente básico al esquivar · 3 s · espera 5 s',
  guard:'% resistencia a élites y jefes',
  duel:'% daño de una habilidad tras 3 básicos al mismo blanco · 4 s · espera 6 s',
  watch:'% menos intervalo al esquivar · 3 s · espera 8 s'
};
// ID, nombre, origen, posiciones, peso, efecto, valores de T4 a T1.
const affixCatalog=[
  ['walker','Del Caminante','campo','*',3,'walk',[6,9,12,15]],
  ['student','Del Aprendiz','campo','cloak ring',2,'learn',[1,2,3,4]],
  ['hare','De la Liebre','campo','feet',2,'hare',[4,6,8,10]],
  ['fox','Del Zorro','payon','*',3,'fox',[3,5,7,9]],
  ['willow','Del Sauce','payon','cloak ring',2,'willow',[1,2,3,4]],
  ['falcon','Del Halcón','payon','feet ring',2,'hawk',[2,4,6,8]],
  ['scorpion','Del Escorpión','morroc','*',3,'sting',[3,5,7,9]],
  ['caravan','De la Caravana','morroc','feet cloak',2,'caravan',[8,12,16,20]],
  ['mirage','Del Espejismo','morroc','ring',2,'mirage',[3,5,7,9]],
  ['sentinel','Del Centinela','geffen','*',3,'guard',[2,3,4,5]],
  ['duelist','Del Duelista','geffen','cloak ring',2,'duel',[3,5,7,9]],
  ['watch','Del Vigía','geffen','feet',2,'watch',[2,3,4,5]]
].map(([id,name,route,slots,weight,effect,values])=>({id,name,route,slots:slots.split(' '),weight,effect,values}));
// Los doce originales continúan siendo válidos para copias guardadas.
const newAffixes=[
  ['closeHit','Feroz','campo','weapon ring',5,10],
  ['edgeHit','Certero','morroc','weapon ring',6,12],
  ['efficiency','Austero','payon','head cloak',3,6],
  ['poisoned','Tóxico','morroc','cloak ring',6,12],
  ['heavyGuard','Robusto','campo','shield body',4,8],
  ['windup','Oportunista','geffen','head weapon',6,12],
  ['elite','Brutal','geffen','weapon ring',6,12],
  ['sustain','Voraz','campo','body feet ring',1,3],
  ['pierce','Penetrante','morroc','weapon ring',5,12],
  ['crit','Preciso','payon','weapon ring head',3,6],
  ['haste','Veloz','payon','weapon feet ring',4,8],
  ['area','Devastador','campo','weapon cloak ring',6,12],
  ['magicCdr','Canalizador','geffen','weapon cloak ring',3,6],
  ['physicalCdr','Marcial','geffen','weapon feet ring',3,6],
  ['shotGuard','Protector','morroc','shield body cloak',5,10],
  ['speed','Ligero','payon','*',3,6],
  ['elemental','Elemental','morroc geffen','*',6,12],
  ['loot','Afortunado','campo','*',5,10],
  ['reflect','Espinoso','morroc','shield body',30,60],
  ['chill','Glacial','payon','weapon cloak',10,20]
].map(([effect,name,route,slots,min,max])=>({effect,name,route,slots:slots.split(' '),weight:slots==='*'?1:2,
  values:[min,Math.round((min+max)/2),max],label:Array.from(name,c=>c.charCodeAt(0))}));
const affixable=place=>Object.hasOwn(gearSlots,place);
function optionsFor(route,place){
  return newAffixes.filter(a=>a.route.split(' ').includes(route)&&(a.slots.includes('*')||a.slots.includes(place)));
}
function imprintLoot(id,quality,origin,random,forced){
  const piece={id,quality,imprint:true};
  if(quality===1)return piece;
  const place=equipment[id].place;
  const local=optionsFor(origin,place);
  const pool=local.length&&random()<.7?local:newAffixes.filter(a=>!local.includes(a)&&(a.slots.includes('*')||a.slots.includes(place)));
  const a=forced||weighted(pool,k=>k.weight,random);
  piece.affix={effect:a.effect,tier:5-quality,value:a.values[quality-2],label:a.label};
  return piece;
}
function newLootCopy(id,origin,prize){
  const clean=normalizeLoot({...prize,id});
  if(clean.affix||prize.legacy)return clean;
  return imprintLoot(id,clean.quality,origin,Math.random);
}
function gearName(item){
  return equipment[item.id].name+' '+qualities[item.quality||1]+(item.affix?' · ◆ '+String.fromCharCode(...item.affix.label).replace(/[^a-zA-ZÀ-ÿ -]/g,''):'');
}
// El perfil solo admite identificadores ASCII. Conservar el nombre original incluso si se retira su fila.
function normalizeLoot(it){
  const quality=Number.isInteger(it.quality)?clamp(it.quality,1,4):1;
  const result={id:it.id,quality};
  if(Number.isSafeInteger(it.itemLevel)&&it.itemLevel>0)result.itemLevel=it.itemLevel;
  const a=it.affix;
  if(it.imprint===true){
    const def=newAffixes.find(k=>k.effect===a?.effect&&(k.slots.includes('*')||k.slots.includes(equipment[it.id].place)||equipment[it.id].wings&&k.slots.includes('cloak')));
    return {...result,...imprintLoot(it.id,quality,it.origin||'campo',()=>0,def)};
  }
  if(a&&Object.hasOwn(effectText,a.effect)&&affixable(equipment[it.id].place)&&
    Number.isInteger(a.tier)&&a.tier>=1&&a.tier<=4&&Number.isInteger(a.value)&&a.value>0&&a.value<=25&&
    Array.isArray(a.label)&&a.label.length<=48&&a.label.every(n=>Number.isInteger(n)&&n>=32&&n<256)){
    result.affix={effect:a.effect,tier:a.tier,value:a.value,label:a.label};
  }
  return result;
}
function makePrize(id,mob,state,random=Math.random){
  const route=mob.route||state.route,sector=mob.sector??state.sector;
  const source=mob.stage===4?'mvp':mob.king||mob.huntLeader?'special':mob.elite?'elite':'normal';
  let quality=rollQuality(route,sector,source,random);
  if(state.dexMark&&source!=='mvp'){
    quality=Math.min(4,quality+1);
    state.dexMark=false;
  }
  const piece=imprintLoot(id,quality,route,random);
  piece.itemLevel=Math.max(1,equipment[id].min,Math.floor(mob.level||roMonsters[mob.kind]?.level||1));
  return piece;
}
function affixLabel(item){
  const a=item?.affix;
  if(!a)return '';
  if(item.imprint)return String.fromCharCode(...a.label)+' · '+describeEffects({[a.effect]:a.value});
  const name=String.fromCharCode(...a.label).replace(/[^a-zA-ZÀ-ÿ -]/g,'');
  return name+' · T'+a.tier+' · '+['','máximo','excepcional','mejorado','inicial'][a.tier]+' · +'+a.value+' '+effectText[a.effect];
}
function pieceLabel(item,full=true){
  const title='Calidad '+qualities[item.quality];
  if(!item.affix)return title;
  const text=affixLabel(item);
  return title+' · '+(full?text:text.split(' · ').slice(0,2).join(' · '));
}
function equipmentComparison(item,place){
  const set=activeGear(profile,hero.job);
  const info=equipment[item.id];
  const effects=intrinsicValues(item);
  if(info.place==='feet'&&item.plus)effects.speed=(effects.speed||0)+item.plus*.3;
  const list=[describeEffects(effects),item.affix?'◆ '+affixLabel(item):''];
  for(const k of occupies(info,place)){
    const uid=occupying(profile,set,k);
    if(uid&&uid!==set[place]&&profile.gear[uid]!==item)list.push('Retira '+itemLabel(uid));
  }
  const both=equipment[item.id].place==='ring'&&set.ring&&set.ring2&&![set.ring,set.ring2].some(uid=>profile.gear[uid]===item);
  for(const slot of both?['ring','ring2']:[place]){
    const old=profile.gear[set[slot]];
    if(!old||old===item)continue;
    const lost=!item.slot&&activeCard(profile,hero.job,slot,set);
    list.push('Reemplaza '+equipment[old.id].name+' · '+gearBonuses(pieceStats(old)));
    const trait=describeEffects(intrinsicValues(old));
    if(trait)list.push(trait);
    if(old.affix)list.push('◆ '+affixLabel(old));
    if(lost)list.push('La carta de '+monsters[lost].name+' quedará inactiva.');
  }
  if(twoHanded(equipment[item.id])&&activeCard(profile,hero.job,'shield',set))list.push('Se desactiva la carta del escudo.');
  const [trait,affix,...diff]=list;
  return (trait||affix?'<p class="qualityLine">'+[trait,affix].filter(Boolean).join('<br>')+'</p>':'')+
    (diff.length?'<details class="qualityLine"><summary>Comparar</summary>'+diff.join('<br>')+'</details>':'');
}
function geffenOptions(id,mob,random=Math.random,job=hero.job,state=run){
  const pool=gearSources(mob.kind).filter(k=>k!==id);
  const family=jobs[job].family;
  const usable=k=>!equipment[k].job||jobs[equipment[k].job].family===family||fitsJob(equipment[k],job);
  let choices=pool.filter(k=>usable(id)||usable(k));
  if(!choices.length)choices=Object.keys(equipment).filter(k=>k!==id&&usable(k)&&equipment[k].place==='feet');
  return [id,choices[Math.floor(random()*choices.length)]].map(k=>makePrize(k,mob,state,random));
}
function showGeffenChoice(selected=-1){
  const options=profile.passport.choice.map((item,i)=>{
    const info=equipment[item.id];
    return `<article class="archiveCard">${icon(gearIcon(item))}<h2>${gearName(item)}</h2>CL ${info.min} · ${gearJobs(item.id)}
      <p>${gearBonuses(pieceStats({...item,plus:0}))}</p>${equipmentComparison(item,info.place)}
      ${i===selected?`<button data-prize="${i}" class="primary">Confirmar ${info.name}</button>`:
        `<button data-select-prize="${i}" class="secondary">Elegir ${info.name}</button>`}</article>`;
  });
  showDialog('prize',heading('Geffen · Victoria','Elige una pieza')+'<p>Recibirás solo la pieza que confirmes.</p>'+'<div class="prizeGrid">'+options.join('')+'</div>',true);
}
function claimGeffen(p,i){
  const item=p.passport.choice[i];
  if(!item||![0,1].includes(i))return;
  const uid=storeEquipment(p,item.id,'geffen',item);
  p.passport.choice=[];
  return p.gear[uid];
}
function chooseGeffenPrize(i){
  if(dialog!=='prize')return;
  const item=claimGeffen(profile,i);
  if(!item)return;
  saveInventory();
  if(zone==='town')return expedition('Recibiste '+equipment[item.id].name);
  run.loot.gear.push(item);
  dialog='tally';showSummary();
}

function earnMark(){
  if(run.sector>=3||run.markEarned)return;
  run.markEarned=true;
  if(run.dexMark)run.spareMarks=(run.spareMarks||0)+1;
  run.dexMark=true;
  notify('Destreza · Mejora la calidad del siguiente hallazgo',2);
}
function cashMarks(){
  const coins=40*((run.spareMarks||0)+Number(!!run.dexMark));
  profile.zeny+=coins;run.loot.zeny+=coins;
  run.markCoins=coins;run.dexMark=false;run.spareMarks=0;
}
// Un ataque entero comparte una observación. Solo un cruce hecho en moveHero puede activarla.
function trackSteps(x,y){
  for(const mark of run.marks){
    if(mark.pattern&&(!mark.pattern.threatCost||mark.pattern.support||mark.detached||!roleLive(mark)))continue;
    if(!mark.shown||mark.resolved||mark.age>=mark.arming||!mark.max||mark.mob.hp<=0||hero.deadUntil>run.time)continue;
    if(['summon','fan','wave'].includes(mark.art?.shape)||['fire','spray','magnum','jellyFan'].includes(mark.key))continue;
    if(mark.zones.some(z=>insideThreat(z)))mark.walkedOut=false;
    else if(mark.zones.some(z=>insideThreat(z,x,y)))mark.walkedOut=true;
  }
}
function resolveStep(mark,inside){
  if(mark.resolved)return;
  mark.resolved=true;
  if(inside||!mark.walkedOut||mark.mob.hp<=0||hero.deadUntil>run.time)return;
  if(++run.cleanDodges>=2)earnMark();
  ring(hero.x,hero.y,24,'#a2ffee',.24);
  for(const [id,time,delay] of [['hare',2,6],['fox',3,6],['caravan',3,5],['mirage',3,5],['watch',3,8]]){
    if(activateTrait(id,delay))hero.traits[id]=run.time+time;
  }
  if(hero.traits.hare>run.time||hero.traits.watch>run.time)refreshMovementTraits();
}
function refreshMovementTraits(){
  const t=hero.traits;
  t.refreshAt=Math.min(...[t.hare,t.watch].filter(at=>at>run.time));
  recalculate();
}
function resetChangedTraits(before,after){
  const t=hero.traits;
  for(const id of ['hare','watch','fox','caravan','mirage','duel']){
    if(before[id]!==after[id])t[id]=0;
  }
  if(before.duel!==after.duel){t.chain=0;t.duelTarget=t.previous=null}
}
function effectiveHit(s){
  return s.hit+(run.time-(hero.traits?.lastHit||0)>=3?s.affixes.hawk||0:0);
}
function effectiveFlee(s){
  return s.flee+(hero.traits?.fox>run.time?s.affixes.fox||0:0);
}
function activateTrait(id,delay){
  if(!hero.stats.affixes[id]||hero.traits[id+'Ready']>run.time)return false;
  hero.traits[id+'Ready']=run.time+delay;
  return true;
}
function recoverTrait(id,delay){
  if(activateTrait(id,delay))hero.sp=Math.min(hero.maxSp,hero.sp+hero.stats.affixes[id]);
}
function basicTraits(target){
  const t=hero.traits;
  t.basic=t.caravan>run.time?hero.stats.affixes.caravan||0:0;
  t.critical=t.mirage>run.time?hero.stats.affixes.mirage||0:0;
  t.caravan=t.mirage=0;
  t.hitTarget=null;t.target=target;
}
function afterBasic(){
  const t=hero.traits;
  t.basic=t.critical=0;
  if(!hero.stats.affixes.duel||!t.hitTarget){t.chain=0;return}
  t.chain=t.previous===t.hitTarget?t.chain+1:1;t.previous=t.hitTarget;
  if(t.chain>=3&&activateTrait('duel',6)){
    t.duel=run.time+4;t.duelTarget=t.hitTarget;t.chain=0;
  }
}
function traitDamage(mob,skill){
  const t=hero.traits,a=hero.stats.affixes;
  let amount=mob.poisonedUntil>run.time?a.sting||0:0;
  if(skill){
    // Todos los impactos de un lanzamiento comparten el bono solo contra su blanco.
    const cast=hero.damageCast;
    if(cast?.duelTarget===mob)amount+=cast.bonus;
    else if(t.duel>run.time&&t.duelTarget===mob){
      t.duel=0;
      amount+=a.duel||0;
      if(cast){cast.duelTarget=mob;cast.bonus=a.duel||0}
    }
  }else{
    if(mob===t.target)t.hitTarget=mob;
    amount+=t.basic||0;
  }
  return 1+Math.min(skill?12:25,amount)/100;
}
