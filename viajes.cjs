'use strict';
// Contratos del sprint 18. Datos y componentes aislados, sin iniciar una partida ni usar cuentas reales.
const vm=require('node:vm');
const env=require('./tests.cjs');
function passChecks(){
  const reload=p=>restoreProfile(JSON.parse(JSON.stringify(p)));
  const fixed=n=>()=>n;
  const old=initRoster({...emptyProfile(),unlocked:['archer','assassin'],storage:{jelly:9},
    gear:{boots:{grade:1,plus:6,slot:true},brooch:{grade:1,plus:2}},records:{'geffen-normal':9000}});
  delete old.passport;delete old.provisions;
  for(const it of Object.values(old.gear)){delete it.quality;delete it.legacyRing}
  const p=reload(old);
  assert.equal(p.passport.wins,0);
  assert.deepEqual(routes.filter(id=>routeOpen(p,id)),['campo']);
  assert(p.passport.notice&&p.unlocked.includes('assassin'));
  assert.equal(p.storage.jelly,9);
  assert.equal(p.records['geffen-normal'],9000);
  assert.equal(pieceStats(p.gear.brooch).sp,equipment.brooch.sp||0);
  assert.equal(pieceStats(p.gear.boots).hp,(equipment.boots.hp||0)+18);
  assert(p.gear.boots.slot&&!p.gear.boots.affix);
  assert.deepEqual(reload(p),p);
  assert(p.unlocked.includes('thief'));
  assert.deepEqual(possibleJobs(p),[]);
  assert(!advanceArchive(p.passport));
  assert(!recordVictory(p,'payon'));
  for(const id of Object.keys(jobs))assert(Number.isInteger(professionRegion[id]));
  for(const [id,q] of Object.entries(guildQuests)){
    const sources=routes.slice(0,professionRegion[id]+1).flatMap(route=>{
      const r=regions[route];
      return [...r.mobs,r.hunt.leader,r.hunt.guard,...r.sectors.flatMap(s=>[s.boss,s.alternate].filter(Boolean))];
    });
    for(const key of Object.keys(q.items)){
      assert(['iron','ore'].includes(key)||materialSources(key).some(k=>sources.includes(k)),id+' · '+key);
    }
  }
  assert.deepEqual(huntDeck(p),Array(3).fill(regions.campo.hunt.leader));
  for(const [i,route] of routes.entries()){
    const state={route,sector:3,cleared:4,bosses:itinerary(route)};
    assert(!victoryEligible(state,false));
    assert(!victoryEligible({...state,cleared:3},true));
    assert(!victoryEligible({...state,bosses:[...state.bosses.slice(0,3),'mimic']},true));
    for(const mode of Object.keys(modes))assert(victoryEligible({...state,mode},true));
    assert.equal(p.passport.wins,i);
    const result=recordVictory(p,route,fixed(.084));
    assert.equal(result.next,routes[i+1]);
    assert.equal(result.book,i===3?'oca':'');
    assert(!recordVictory(p,route,fixed(.99)).first);
    assert.equal(reload(p).passport.wins,i+1);
    if(!i)assert(possibleJobs(p).includes('mage')&&!possibleJobs(p).includes('novice'));
  }
  assert.equal(p.passport.oca,1);
  assert.equal(p.passport.mystic,0);
  assert(advanceArchive(p.passport));
  assert.deepEqual(p.passport.archive.stamps,[]);
  for(const route of routes){
    assert.equal(recordVictory(p,route,fixed(.001)).book,'oca');
    assert.equal(recordVictory(p,route,fixed(.09)).book,'');
  }
  assert.equal(p.passport.archive.stamps.length,4);
  assert(!advanceArchive(p.passport));
  creditBaseQuests(p,{mob:{summoned:true,huntLeader:true}});
  assert.equal(p.passport.archive.leaders,0);
  for(let i=0;i<7;i++)creditBaseQuests(p,{mob:{kind:'vocal',huntLeader:true}});
  assert(advanceArchive(p.passport));
  assert(!advanceArchive(p.passport));
  assert.equal(p.passport.mystic,1);
  assert.equal(recordVictory(p,'geffen',fixed(.083)).book,'mystic');
  assert.equal(p.passport.mystic,2);
  assert.deepEqual(reload(p),p);
  console.log('OK · migración, rutas, premios excluyentes y archivo único');
}
function albumChecks(){
  const p=initRoster(emptyProfile());
  const common=albumGroups.oca.flatMap(g=>g.ids),special=albumGroups.mystic.flatMap(g=>g.ids);
  assert.deepEqual(albumGroups.oca.map(g=>g.ids.length),[7,7,5,5]);
  assert.deepEqual(albumGroups.mystic.map(g=>g.ids.length),[18,4]);
  assert.deepEqual(albumGroups.oca.map(g=>g.ids.reduce((n,id)=>n+albumWeight(id),0)),[33,21,17,9]);
  assert.deepEqual([...common,...special,...branchLeaders,'mimic'].sort(),Object.keys(monsters).sort());
  p.passport.oca=3;p.passport.mystic=2;
  const first=consumeAlbum(p,'oca',()=>.999);
  assert(regions.geffen.mobs.includes(first.id));
  assert(!p.bestiary[first.id]&&!routeOpen(p,'geffen')&&cardPosition(first.id));
  for(const id of common)p.cards[id]=101;
  p.cards.poring=100;
  assert.equal(consumeAlbum(p,'oca',()=>.99).rank,100);
  assert(!consumeAlbum(p,'oca'));
  assert.equal(p.passport.oca,1);
  for(const id of miniSpecies)p.cards[id]=101;
  assert.equal(consumeAlbum(p,'mystic',()=>0).label,'MVP');
  for(const id of special)p.cards[id]=101;
  assert(!consumeAlbum(p,'mystic'));
  assert.equal(p.passport.mystic,1);
  console.log('OK · 24 comunes, 18 minijefes y 4 MVP, topes y redistribución');
}
function gearChecks(){
  const p=initRoster({...emptyProfile(),unlocked:['novice','archer','thief']});
  const reload=()=>restoreProfile(JSON.parse(JSON.stringify(p)));
  assert(shareWeapon(p,'bow','novice','archer'));
  assert.equal(activeGear(p,'novice').weapon,'bow');
  assert.equal(activeGear(reload(),'archer').weapon,'archerSpare');
  assert(!shareWeapon(p,'archerSpare','novice','archer'));
  assert(shareWeapon(p,'bow','archer','novice'));
  assert.equal(activeGear(p,'novice').weapon,'training');
  const dagger=storeEquipment(p,'stiletto');
  assert(equipGear(p,'thief',1,dagger,'weapon',true));
  assert(shareWeapon(p,dagger,'novice','thief'));
  assert.equal(reload().loadouts.thief.weapon,'knife');
  assert(!fitsJob(equipment.katar,'novice'));
  for(const odds of [...Object.values(qualityOdds).flat(),...tierOdds,...fieldOdds])
    assert.equal(odds.reduce((a,b)=>a+b,0),100);
  for(const route of routes){
    for(const slot of ['feet','cloak','ring'])assert(optionsFor(route,slot).length);
    for(const [i,row] of qualityOdds[route].entries()){
      const samples=Array(row.length).fill(0);
      for(let n=0;n<100;n++)samples[rollQuality(route,i===1?2:0,['normal','normal','special','mvp'][i],()=>(n+.5)/100)-1]++;
      assert.deepEqual(samples,row);
    }
  }
  assert.equal(affixCatalog.length,12);
  for(const entry of affixCatalog){
    assert(effectText[entry.effect]&&entry.values.length===4);
    assert(entry.weight>0);
  }
  const state={route:'campo',sector:0,dexMark:true};
  assert(!makePrize('blade',{},state).affix&&state.dexMark);
  const feet=makePrize('boots',{},state,()=>0);
  assert(feet.affix.tier===4&&!state.dexMark);
  assert(!makePrize('boots',{},state,()=>0).affix);
  const elite=makePrize('boots',{elite:true},state,()=>.09);
  assert(elite.affix);
  assert(!makePrize('boots',{elite:true},state,()=>.10).affix);
  const uid=storeEquipment(p,'boots','campo',feet);
  assert.deepEqual(JSON.parse(JSON.stringify(reload().gear[uid])),p.gear[uid]);
  const final={kind:'orc_lord',route:'geffen',stage:4,king:true};
  state.dexMark=true;
  p.passport.wins=4;
  for(const job of baseJobs)for(const id of gearSources(final.kind)){
    const options=geffenOptions(id,final,()=>.99,job,state);
    assert(options[0].id!==options[1].id);
    assert(options.some(it=>!equipment[it.id].job||jobs[equipment[it.id].job].family===job||fitsJob(equipment[it.id],job)));
    assert(options.every(it=>it.quality===4&&(!affixable(equipment[it.id].place)||it.affix.tier===1)));
    assert(state.dexMark);
    p.passport.choice=options;
  }
  const saved=reload();
  assert.deepEqual(JSON.parse(JSON.stringify(saved.passport.choice)),p.passport.choice);
  assert(!claimGeffen(saved,2));
  assert.equal(claimGeffen(saved,0).id,p.passport.choice[0].id);
  assert(!claimGeffen(saved,1));
  assert.deepEqual(restoreProfile(JSON.parse(JSON.stringify(saved))).passport.choice,[]);
  console.log('OK · calidades, marca, 12 afijos, armas compartidas y elección persistente');
}
function itemChecks(){
  const p=initRoster(emptyProfile());
  assert.deepEqual(p.provisions,{white:1,blue:1,green:1,auto:false,selected:'white'});
  p.provisions.white=5;p.provisions.green=0;
  assert.equal(prepareRun(p).left,2);
  assert.equal(restoreProfile(JSON.parse(JSON.stringify(p))).provisions.green,0);
  assert.equal(potionHeal(200,5,5),13);
  assert.equal(potionHeal(200,15,5),38);
  assert(!healDrop({king:true},'potion',true,()=>0));
  assert(healDrop({},null,true,()=>.9999));
  for(const [mob,food,rate] of [[{},null,.008],[{},'potion',.012],[{elite:true},null,.05],[{huntLeader:true},null,.05]]){
    assert(healDrop(mob,food,false,()=>rate-.00001));
    assert(!healDrop(mob,food,false,()=>rate));
  }
  assert.equal(rollGrade({sector:3},'potion',()=>.999,true),1);
  assert.equal(rollGrade({sector:0,huntLeader:true},'badge',()=>0),2);
  for(const id of ['flywing','oca','mystic','bluePot','greenPot',...Object.values(fieldItems).flatMap(f=>f.icons)])assert(exists(id));
  console.log('OK · provisiones, curación, grados e iconos');
}
function componentChecks(){
  // Objetos mínimos. No se ejecuta el bucle, no se generan enemigos ni se abre un navegador.
  persistent=false;
  profile=initRoster(emptyProfile());
  run={time:8,sector:0,marks:[],loot:{zeny:0},cleanDodges:0,pack:prepareRun(profile)};
  hero={x:120,y:0,job:'sword',buffs:{},boosts:{},traits:{},ailments:{},skills:{},autoSkills:[],
    hp:100,maxHp:100,sp:50,maxSp:50,stats:{affixes:{}}};
  const hit={shown:true,zones:[{x:0,y:0,r:100,inner:0}],mob:{hp:1},age:-.1,arming:0,max:1};
  const unseen={...hit,shown:false},dead={...hit,mob:{hp:0}};
  run.marks=[hit,unseen,dead];
  trackSteps(110,0);assert(!hit.walkedOut);
  trackSteps(90,0);assert(hit.walkedOut&&!unseen.walkedOut&&!dead.walkedOut);
  resolveStep(hit,false);resolveStep(hit,false);
  resolveStep({...hit,resolved:false},true);
  assert.equal(run.cleanDodges,1);
  hero.deadUntil=9;resolveStep({...hit,resolved:false},false);
  assert.equal(run.cleanDodges,1);
  hero.deadUntil=0;
  resolveStep({...hit,resolved:false},false);
  assert(run.dexMark);
  earnMark();assert(!run.spareMarks);
  run.markEarned=false;run.sector=1;earnMark();
  cashMarks();cashMarks();
  assert.equal(profile.zeny,80);
  const a=hero.stats.affixes={sting:9,duel:9,caravan:20,watch:5,hare:10};
  const target={poisonedUntil:10};
  hero.traits={caravan:10,watch:10,hare:10};
  for(let n=0;n<3;n++){
    basicTraits(target);
    assert.equal(traitDamage(target,false),n?1.09:1.25);
    afterBasic();
  }
  hero.damageCast={};
  assert.equal(traitDamage({},true),1);
  assert.equal(traitDamage(target,true),1.12);
  assert.equal(traitDamage(target,true),1.12);
  hero.damageCast={};
  assert.equal(traitDamage(target,true),1.09);
  hero.boosts={badge:fieldItem('badge',4),concentration:fieldItem('concentration',4)};
  hero.buffs={badge:9,concentration:9};
  assert.equal(fieldModifiers(hero,a).speed,1.25);
  assert.equal(fieldModifiers(hero,a).interval,.85);
  assert.equal(takeFieldItem({id:'badge',grade:2},true),false);
  assert.equal(takeFieldItem({id:'potion',grade:4},true),false);
  assert.equal(takeFieldItem({id:'honey'},true),false);
  hero.sp=10;takeFieldItem({id:'honey'},true);assert.equal(hero.sp,16);
  run.time=11;
  assert.equal(fieldModifiers(hero,a).speed,1);
  assert.equal(fieldModifiers(hero,a).interval,1);
  zone='field';dialog='';
  usePack();assert.equal(run.pack.left,1);
  hero.hp=30;hero.buffs.lk_berserk=12;usePack();assert.equal(hero.hp,30);
  run.time=13;usePack(true);assert.equal(hero.hp,45);assert.equal(profile.provisions.white,0);
  assert.equal(run.pack.ready,43);
  packHUD();assert($('travelKeys').innerHTML.includes('data-use="fly"'));
  hero.ailments.stagger=15;flyWing();assert.equal(run.pack.wing,1);
  run.victory={first:true,next:'payon'};run.route='campo';
  assert(travelReport().includes('newRoute'));
  assert(!archiveReport(profile.passport));
  assert(archiveCard({...profile.passport,wins:4}).includes('data-action="archive"'));
  assert(albumButtons().includes('Old Card Album'));
  console.log('OK · condiciones de esquiva, marcas, límites y controles aislados');
}
for(const fn of [passChecks,albumChecks,gearChecks,itemChecks,componentChecks])vm.runInContext('('+fn.toString()+')()',env,{filename:fn.name});
