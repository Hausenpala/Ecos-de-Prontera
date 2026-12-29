'use strict';
// Pruebas aisladas. No inicia una partida ni modifica perfiles del jugador.
const vm=require('node:vm'),env=require('./tests.cjs');
function contracts(){
  zone='field';run={time:10,startCL:99};
  const p=profile=initRoster({...emptyProfile(),unlocked:Object.keys(jobs),selected:'sword'});
  assert.equal(Object.keys(gearSlots).length,10);
  for(const [id,m] of Object.entries(equipment)){
    assert(m.effects.length&&m.budget&&m.roles.length&&m.effects.every(e=>traitLabels[e.id]),id);
    assert(exists(gearIcon({id})),id);
    for(const q of [1,2,3,4]){
      const piece=imprintLoot(id,q,'morroc',()=>.44);
      assert.equal(!!piece.affix,q>1);
      assert.deepEqual(normalizeLoot(piece),piece);
    }
  }
  for(const id of ['bunny','flower','sunglasses','majestic','gasmask','herohelm','claymore','guard','thiefscarf']){
    p.gear[id]={...newGear(id),slot:true};
  }
  const wear=id=>assert(changeFieldGear(p,'knight',id,equipment[id].place),id);
  wear('bunny');wear('flower');wear('sunglasses');wear('majestic');
  assert.equal(activeGear(p,'knight').head,'majestic');
  assert(!activeGear(p,'knight').headMid&&!activeGear(p,'knight').headBottom);
  collectCard(p,'orc_archer');
  assert(selectCard(p,'sword','head','orc_archer'));
  assert(!selectCard(p,'sword','headMid','orc_archer'));
  assert.equal(gearModifiers(p,'knight').traits.guardAll,12);
  wear('flower');wear('herohelm');assert.equal(activeGear(p,'knight').headBottom,'flower');
  wear('gasmask');assert(!activeGear(p,'knight').head);
  wear('guard');wear('claymore');
  assert(!changeFieldGear(p,'knight','guard','shield'));
  assert(!activeGear(p,'knight').shield);
  assert(!smithCost(p.gear.gasmask)&&!smithCost(p.gear.flower)&&smithCost(p.gear.majestic));
  delete p.loadouts.sword.headMid;
  p.loadouts.sword.head='thiefscarf';p.gear.thiefscarf.plus=6;
  const restored=restoreProfile(JSON.parse(JSON.stringify(p)));
  assert.equal(restored.loadouts.sword.headBottom,'thiefscarf');
  assert.equal(restored.cardSets.sword.headBottom,'orc_archer');
  assert.equal(restored.gear.thiefscarf.plus,6);
  assert.deepEqual(restoreProfile(JSON.parse(JSON.stringify(restored))).loadouts,restored.loadouts);
  // Una pieza de varias posiciones se muestra en todas, se cuenta una vez y sale del bolso.
  hero={job:'knight',level:45};
  for(const id of ['fallenwings','bluewings','poringpack'])p.gear[id]=newGear(id);
  wear('poringpack');wear('flower');wear('bluewings');
  assert.equal(bagOutfit().headBottom,'flower');
  wear('fallenwings');
  assert.equal(bagOutfit().cloak,'poringpack');
  assert.equal(occupying(p,bagOutfit(),'headBottom'),'fallenwings');
  assert.equal(buildTraits(p,bagOutfit(),new Set()).physical,5);
  assert(!inventorySlots('gear').some(s=>p.gear[s.id].owner));
  assert(inventorySlots('gear').some(s=>s.id==='bluewings'));
  assert(gearSlotsInBag(false,true).some(s=>s.id==='fallenwings'));
  const panel=mannequin();
  assert.equal(panel.split('data-uid="fallenwings"').length,3);
  assert.deepEqual(Array.from(panel.matchAll(/data-place="(\w+)"/g),m=>m[1]),
    ['head','headMid','headBottom','body','weapon','shield','cloak','feet','ring','ring2']);
  const prior=JSON.parse(JSON.stringify(p));
  prior.loadouts.sword.cloak='fallenwings';delete prior.loadouts.sword.headMid;
  prior.gear.fallenwings.plus=7;
  assert.equal(restoreProfile(structuredClone(prior)).loadouts.sword.headMid,'fallenwings');
  prior.loadouts.sword.headBottom='flower';
  const migrated=restoreProfile(prior);
  assert(!migrated.gear.fallenwings.owner&&migrated.gear.fallenwings.plus===7);
  assert.equal(migrated.loadouts.sword.headBottom,'flower');
  const blade=p.gear.blade;
  assert.deepEqual([0,4,7,9,10].map(plus=>Math.round(intrinsicValues({...blade,plus}).cleave)),[40,42,44,46,48]);
  blade.plus=9;p.zeny=500;p.phracon=3;p.storage.protection=1;
  assert.equal(forge(p,'blade','protected',()=>.999),'protected');
  assert.equal(blade.plus,9);assert.equal(p.storage.protection,0);assert.equal(p.phracon,2);
  assert(!forge(p,'blade','protected'));assert.equal(p.phracon,2);
  assert.equal(gearPrice(p,'majestic'),100+Math.round((100+400)*1.3));
  const a=storeEquipment(p,'blade'),b=storeEquipment(p,'blade');
  hero={stats:{traits:buildTraits(p,{weapon:a},new Set())},gearStates:new Map()};
  for(let i=0;i<4;i++)assert(!gearReady('cleave',5,1));
  hero.stats.traits=buildTraits(p,{weapon:b},new Set());
  assert(!gearReady('cleave',5,1));
  hero.stats.traits=buildTraits(p,{weapon:a},new Set());
  assert(gearReady('cleave',5,1));
  assert.equal(gearState('cleave').count,0);
  const combo=buildTraits(p,{},new Set(['andre','vitata','ork_warrior','orc_archer','poporing','argiope']));
  assert.equal(combo.normal,13);assert.equal(combo.healing,15);assert.equal(combo.poisoned,8);
  assert.equal(combo.physicalGuard,13);assert.equal(combo.projectile,13);
  assert.equal(buildTraits(p,{},new Set(['poring','fabre'])).pickup,15);
  hero.gearQueue=[];
  hero.stats.traits={echo:60,source:{echo:'loop'}};
  enemies=Array.from({length:7},(_,i)=>({hp:100,x:i*10,y:0,radius:5}));
  for(let i=0;i<4;i++)gearCast(enemies[0]);
  assert.equal(hero.gearQueue.length,0);
  gearCast(enemies[0]);
  assert.equal(new Set(hero.gearQueue.map(hit=>hit.m)).size,4);
  assert.equal(hero.gearQueue.length,4);
  jobs.probe={family:'sword',from:'sword',capabilities:['weapon:probe']};
  assert(fitsJob({requires:{allTags:['weapon:probe','weapon:sword']}},'probe'));
  assert(!fitsJob({requires:{anyTags:['weapon:probe']}},'knight'));
  delete jobs.probe;
  for(const route of routes){
    run.route=route;run.sector=2;
    assert.equal(branchKind(.979),'treasure');assert.equal(branchKind(.98),'bloody');
    const prize=branchPrize(route,()=>.15,'bloody');
    assert(equipment[prize.id]?.rare&&gearSources(regions[route].sectors[3].boss).includes(prize.id),route);
    assert.equal(branchPrize(route,()=>.71,'bloody').id,'protection');
    assert.equal(branchPrize(route,()=>.81,'bloody').kind,'album');
    assert.equal(equipment[branchPrize(route,()=>.15,'double').id].place,'ring');
    assert.equal(branchPrize(route,()=>.15,'gates').piece.affix.effect,'elemental');
    assert.equal(branchPrize(route,()=>.15,'horde').kind,'supply');
    assert.equal(branchPrize(route,()=>.15,'treasure').kind,'coin');
  }
  console.error('OK · posiciones, herencia, cartas, recetas, protección, guardados y ramas');
}
// Mismo blanco y mismo reloj para todos. Una habilidad de referencia de 150 % cada 2 s.
function sample(job,build,tier,boss){
  const family=jobs[job].family;
  profile=initRoster({...emptyProfile(),unlocked:Object.keys(jobs),selected:family});
  const p=profile;
  run={time:0,marks:[],sector:1,startCL:99,route:'campo'};
  const ids=[['huntersmark','wolfcap','execution'],['arcaneloop','bunny','criticalring'],['necklace','herohelm','safety']][build];
  const specials={merchant:['battleaxe','axe','axe'],acolyte:['morningstar','mace','mace'],sword:['saber','blade','icefalchion'],archer:['gakkung','crossbow','composite'],
    mage:['wand','arcwand','rod'],thief:['damascus','stiletto','knife'],novice:['gladius','training','angeldagger']};
  const pieces=[tier?specials[family][build]:starterWeapon(family),...ids.slice(0,tier+1),tier?'leather':'shirt',tier===2?'boots':'sandals'];
  for(const id of pieces){
    if(!fitsJob(equipment[id],job))continue;
    const uid=storeEquipment(p,id,'campo',imprintLoot(id,[1,2,4][tier],'campo',()=>.31));
    p.gear[uid].plus=equipment[id].refineProfile?[0,4,9][tier]:0;
    const place=equipment[id].place;
    if(tier&&place==='weapon'){
      const card=['andre','hornet','fabre'][build];
      p.gear[uid].slot=true;collectCard(p,card);
      p.cardSets[family].weapon=card;
    }
    assert(equipGear(p,family,99,uid,place==='ring'&&p.loadouts[family].ring?'ring2':place,true),id);
  }
  hero={x:500,y:500,traits:{},skills:{},buffs:{},powers:{str:35,dex:35,int:35,vit:22,agi:25,luck:12},job,level:45,jobLevel:10};
  const s=hero.stats=statsFor(hero,p);
  hero.maxHp=hero.hp=s.hp;hero.maxSp=hero.sp=s.sp;
  s.hit=999;effects=[];numbers=[];
  const targets=enemies=Array.from({length:boss?1:4},(_,i)=>({kind:boss?'king':'poring',king:boss,
    x:540+10*i,y:500,radius:18,hp:1e7,maxHp:1e7,def:12,mdef:12,flee:1}));
  let proc=0,next=0,cast=0,taken=0;
  const health=()=>targets.reduce((v,m)=>v+m.hp,0);
  for(let i=0;i<300;i++){
    run.time=i/10;
    if(next<=run.time){
      hero.basicConfirmed=false;
      const melee=!['rod','bow','book','instrument'].includes(s.weaponType);
      for(const m of melee?targets.slice(0,2):[targets[0]])damageMob(m,s.power,0,false,false);
      next+=s.interval;
    }
    const magic=family==='mage',cost=Math.round(12*(1-s.spDiscount));
    if(cast<=run.time&&hero.sp>=cost){
      hero.sp-=cost;cast+=2*(1-(magic?s.magicCDR:s.physicalCDR));
      damageMob(targets[0],1.5*(magic?s.magic:s.power),0,magic);
      gearCast(targets[0]);
    }
    if(i%20===0)taken+=40*defenseFactor(s,false)*gearDefense(targets[0],false,40>=s.hp*.15,'shot');
    hero.sp=Math.min(s.sp,hero.sp+s.regen*.1);
    const before=health();tickGear(.1);
    for(const m of enemies)if(m.gearVenom)tickGearVenom(m);
    proc+=before-health();
  }
  const damage=targets.length*1e7-health();
  assert(damage>0&&proc>=0&&proc<=damage&&Number.isFinite(taken+hero.sp+s.hp));
  return {dps:Math.round(damage/30),ttk:+(30000/damage).toFixed(2),procs:+(100*proc/damage).toFixed(1),
    sp:Math.floor(hero.sp),taken:Math.round(taken),survival:+(s.hp*30/taken).toFixed(1)};
}
function measurements(){
  let rows=[],seed=401;
  Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  for(const job of Object.keys(jobs))for(let build=0;build<3;build++)for(let tier=0;tier<3;tier++){
    seed=123;const wave=sample(job,build,tier,false);
    seed=123;const boss=sample(job,build,tier,true);
    rows.push([job,['Slayer','Reaper','Defensa'][build],tier+1,wave.dps,boss.ttk,wave.procs,boss.procs,boss.taken,boss.sp,boss.survival]);
  }
  return rows;
}
const rows=vm.runInContext([contracts,sample,measurements].map(fn=>fn.toString()).join('\n')+'\ncontracts();measurements()',env);
if(process.argv.includes('--csv')){
  console.log('Job,Build,Tier,DPS4,TTK1000,Proc4,ProcBoss,Damage30,SP,Survival');
  for(const r of rows)console.log(r.join(','));
}
console.error('OK · '+rows.length+' perfiles × 2 escenarios. Mayor aporte secundario en grupo '+Math.max(...rows.map(r=>r[5]))+' %');
