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
  assert.deepEqual(possibleJobs(p),['acolyte','merchant','mage']);
  assert(!advanceArchive(p.passport));
  assert(!recordVictory(p,'payon'));
  // Comprobar las fuentes de materiales sin introducir un requisito de ruta para cobrar.
  const suppliesBy=['super crusader priest','assassin hunter bard dancer wizard sage ninja rogue blacksmith alchemist monk gunslinger','lord cross sniper high hyper paladin highpriest champion','clown gypsy professor stalker whitesmith creator'];
  for(const [id,q] of Object.entries(guildQuests)){
    const limit=suppliesBy.findIndex(group=>group.split(' ').includes(id));
    assert(limit>=0,id);
    const sources=routes.slice(0,limit+1).flatMap(route=>{
      const r=regions[route];
      return [...r.mobs,r.hunt.leader,r.hunt.guard,...r.sectors.flatMap(s=>[s.boss,s.alternate].filter(Boolean))];
    });
    for(const key of Object.keys(q.items)){
      assert(['iron','ore'].includes(key)||materialSources(key).some(k=>sources.includes(k)),id+' · '+key);
    }
  }
  assert.equal(eventClock(150,Math.random).step,eventClock(300,Math.random).step*4);
  for(const [i,route] of routes.entries()){
    const state={route,sector:2,cleared:3,bosses:itinerary(route)};
    assert(!victoryEligible(state,false));
    assert(!victoryEligible({...state,cleared:2},true));
    assert(!victoryEligible({...state,bosses:[...state.bosses.slice(0,2),'mimic']},true));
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
  assert.deepEqual(albumGroups.oca.map(g=>g.ids.length),[7,7,16,16]);
  assert.deepEqual(albumGroups.mystic.map(g=>g.ids.length),[21,4]);
  assert.deepEqual(albumGroups.oca.map(g=>g.ids.reduce((n,id)=>n+albumWeight(id),0)),[33,21,36,20]);
  assert.deepEqual([...common,...special,...branchLeaders,'mimic',...Object.keys(monsters).filter(k=>monsters[k].native)].sort(),Object.keys(monsters).sort());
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
  console.log('OK · 46 comunes, 21 especiales y 4 MVP, topes y redistribución');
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
  const marked=makePrize('blade',{},state,()=>0);
  assert.equal(marked.quality,2);assert(marked.affix&&!state.dexMark);
  const feet=makePrize('boots',{king:true},state,()=>0);
  assert.equal(feet.affix.tier,3);
  assert(!makePrize('boots',{},state,()=>0).affix);
  for(const id of Object.keys(equipment))for(const route of routes){
    const it=makePrize(id,{king:true,stage:4,route},state,()=>.85);
    assert(it.quality>=3&&it.affix);
    assert.deepEqual(normalizeLoot(it),it);
  }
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
  console.log('OK · calidades, marca, afijos regionales, armas compartidas y elección persistente');
}
function itemChecks(){
  const p=initRoster(emptyProfile());
  assert(!('provisions' in p));
  const old={...p,provisions:{white:3,green:0,blue:1}};
  const clean=restoreProfile(JSON.parse(JSON.stringify(old)));
  assert(!('provisions' in clean));
  assert.equal(clean.zeny,p.zeny+80);
  assert.equal(restoreProfile(JSON.parse(JSON.stringify(clean))).zeny,clean.zeny);
  assert.equal(potionHeal(200,5,5),13);
  assert.equal(draftSize(1,()=>0),4);
  assert.equal(draftSize(15,()=>.01),5);
  assert.equal(draftSize(15,()=>.03),4);
  assert.equal(draftSize(99,()=>.44),5);
  assert.equal(draftSize(99,()=>.47),4);
  assert.equal(draftSize(110,()=>.47),5);
  for(let n=2;n<=130;n++)assert(luckCurve(n)>luckCurve(n-1)&&luckCurve(n)<1);
  const food=(kind,luck)=>rollLoot({kind,sector:0},()=>.009,false,luck).items;
  assert(!food('creamy',1).includes('potion')&&food('creamy',99).includes('potion'));
  assert(!food('hornet',1).includes('honey')&&food('hornet',99).includes('honey'));
  assert.equal(potionHeal(200,15,5),38);
  assert(!healDrop({king:true},'potion',true,()=>0));
  assert(healDrop({},null,true,()=>.9999));
  for(const [mob,food,rate] of [[{},null,.008],[{},'potion',.012],[{elite:true},null,.05],[{huntLeader:true},null,.05]]){
    assert(healDrop(mob,food,false,()=>rate-.00001));
    assert.equal(healDrop(mob,food,false,()=>rate),'red');
    assert(!healDrop(mob,food,false,()=>rate*1.101));
  }
  assert.equal(rollGrade({sector:3},'potion',()=>.999,true),1);
  assert.equal(rollGrade({sector:0,huntLeader:true},'badge',()=>0),2);
  for(const id of ['flywing','oca','mystic','greenHerb','honey','zenybag','kafraCoin',...Object.values(fieldItems).flatMap(f=>f.icons)])assert(exists(id));
  console.log('OK · provisiones, curación, grados e iconos');
}
function componentChecks(){
  // Objetos mínimos. No se ejecuta el bucle, no se generan enemigos ni se abre un navegador.
  persistent=false;
  profile=initRoster(emptyProfile());
  run={time:8,sector:0,marks:[],loot:{zeny:0},cleanDodges:0,wings:0};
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
  assert.equal(profile.zeny,20);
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
  hero.hp=30;hero.buffs.lk_berserk=12;
  assert(!takeFieldItem({id:'potion',grade:4},true));
  run.time=13;takeFieldItem({id:'potion',grade:4},true);assert.equal(hero.hp,45);
  hero.ailments.silence=22;
  assert(!takeFieldItem({id:'greenHerb'},true));
  hero.poison=4;assert(takeFieldItem({id:'greenHerb'},true));
  assert.equal(hero.poison,0);assert.equal(hero.ailments.silence,22);
  travelHUD();assert($('travelKeys').innerHTML.includes('data-use="fly"'));
  assert(!$('travelKeys').innerHTML.includes('data-use="item"'));
  for(let i=0;i<2;i++)takeFieldItem({id:'flywing'},true);
  hero.ailments.stagger=15;flyWing();assert.equal(run.wings,2);
  run.victory={first:true,next:'payon'};run.route='campo';
  assert(travelReport().includes('newRoute'));
  assert(!archiveReport(profile.passport));
  assert(archiveCard({...profile.passport,wins:4}).includes('data-action="archive"'));
  assert(albumButtons().includes('Old Card Album'));
  console.log('OK · condiciones de esquiva, marcas, límites y controles aislados');
}
function floorChecks(){
  profile=initRoster(emptyProfile());
  zone='field';dialog='';
  hero={x:600,y:600,job:'sword',fields:[],skills:{},stats:{pickup:63},hp:50,maxHp:100,sp:0,maxSp:50,
    buffs:{},ailments:{},invincible:0,autoSkills:[]};
  run={route:'campo',time:12,marks:[],chests:[],wings:0,trees:[],sector:1,drops:[],
    loot:{gear:[],books:[],zeny:0,materials:{},stored:0,items:0}};
  const chest={kind:'supply',x:600,y:600};
  const before=JSON.stringify(profile);
  scatterChest(chest,()=>0);
  assert.equal(run.drops.length,5);
  assert(run.drops.every(d=>dist(d,hero)>63));
  assert.equal(JSON.stringify(profile),before);
  assert.equal(hero.hp,50);assert.equal(hero.sp,0);
  const wing=run.drops.find(d=>d.id==='flywing');
  hero.x=wing.x;hero.y=wing.y;updateDrops();assert.equal(run.wings,0);
  run.time++;updateDrops();updateDrops();assert.equal(run.wings,1);
  assert(!run.drops.includes(wing));
  recoverDrops();assert.equal(run.drops.length,0);
  const draw={...chest,kind:'draw'};
  for(const [roll,kind] of [[0,'zeny'],[.61,'normal'],[.98,'rare'],[.9999,'card'],[.9993,'job']]){
    const prev=JSON.stringify(profile);
    scatterChest(draw,()=>roll);
    const d=run.drops[0];
    assert.equal(d.prize.kind,kind);
    assert.equal(JSON.stringify(profile),prev);
    hero.x=d.x;hero.y=d.y;run.time++;
    updateDrops();assert.notEqual(JSON.stringify(profile),prev);
    assert.equal(run.drops.length,0);
    const after=JSON.stringify(profile);updateDrops();assert.equal(JSON.stringify(profile),after);
  }
  const funds=profile.zeny;
  scatterChest(draw,()=>0);recoverDrops();assert.equal(profile.zeny,funds);
  console.log('OK · cofres al suelo, cinco premios distintos, sin cobro remoto ni doble');
  view.w=900;view.h=600;
  run.navigation={walkable:()=>false,dry:()=>true,safePoint:(x,y)=>({x,y}),straight:()=>true};
  hero.x=hero.y=420;run.wings=2;
  const unit={x:640,y:580,radius:15,hp:7,stunUntil:0,slowUntil:0,nextHit:0};
  const locked=[{king:true},{hunt:{}},{elite:true},{summoned:true},{kind:'mimic'},{cast:{}},{hit:1}].map(p=>({...unit,...p}));
  const movable=Array.from({length:10},()=>({...unit}));
  enemies=[...locked,...movable];
  flyWing();assert.equal(run.wings,2);
  run.navigation.walkable=()=>true;
  for(const route of routes){
    run.route=route;
    for(const m of movable)Object.assign(m,unit);
    const spot=wingLanding(()=>.65);
    assert(spot&&movable.filter(m=>dist(spot,m)<420).length>=3);
    assert(locked.every(m=>m.x===640&&m.y===580));
    assert(enemies.every(m=>m.hp===7&&dist(spot,m)>150));
    assert.equal(enemies.length,17);
  }
  flyWing();assert.equal(run.wings,1);
  assert.equal(hero.invincible,.4);
  assert(!('wings' in profile));
  console.log('OK · ala sin destino, consumo unitario y presión en cuatro regiones con datos ficticios');
}
for(const fn of [passChecks,albumChecks,gearChecks,itemChecks,componentChecks,floorChecks])vm.runInContext('('+fn.toString()+')()',env,{filename:fn.name});
