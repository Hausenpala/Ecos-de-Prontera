'use strict';
const vm=require('node:vm');
const env=require('./tests.cjs');
function check(){
  let seed=997;
  Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  ready=muted=true;images.terrain={};for (const name of ['campo','payon','prontera','morroc','geffen']) images[name]={width:3168,height:2484};start('town');start('field');
  const {book}=lab;
  function reset(){
    start('field');enemies=[];hero.sp=hero.maxSp=100;hero.hp=hero.maxHp=1000;
    run.time=1;hero.skills={};syncSkills();run.marks=[];hero.invincible=0;
  }
  function dummy(kind='poring'){
    const m=spawn(0,0,80,kind);
    m.x=hero.x+78;m.y=hero.y;m.flee=-100;m.hp=m.maxHp=50000;return m;
  }
  reset();
  for(const s of Object.values(book)){
    if(!s.use)continue;
    assert.equal(typeof s.requiresTarget,'boolean',s.id);
    for(let n=1;n<=s.max;n++)assert((typeof s.cost==='function'?s.cost(n):s.cost)>=0,s.id);
  }
  const a=dummy(),bolt=book.mg_firebolt;
  hero.skills={mg_firebolt:2,sm_endure:1};syncSkills();
  assert(chargeSkill(bolt,a,2,20));assert.equal(hero.sp,80);
  assert(!chargeSkill(bolt,a,2,20));
  updateSkills(1);assert.equal(hero.cast.p,.5);
  receiveImpact();receiveImpact();assert.equal(hero.cast.p,0);receiveImpact();
  assert(!hero.cast);assert.equal(hero.sp,90);cancelCharge();assert.equal(hero.sp,90);
  assert(!hero.strikes.length);
  hero.buffs.sm_endure=99;hero.stumbleUntil=0;
  chargeSkill(bolt,a,2,20);updateSkills(.38);receiveImpact();
  assert(hero.cast.p<0);assert.equal(hero.stumbleUntil,0);
  hero.skills.sm_moving=3;hero.moving=true;hero.cast.p=.6;
  receiveImpact();assert(Math.abs(hero.cast.p-.485)<1e-7);
  const active=hero.cast;
  reorderSkills('sm_endure','mg_firebolt');assert.equal(hero.cast,active);
  assert.equal(hero.autoSkills[0],'sm_endure');
  updateSkills(1.04);assert(!hero.cast);assert.equal(hero.sp,70);
  assert(hero.skillReady.mg_firebolt>run.time);
  reset();hero.skills={sm_endure:1,sm_bash:1};syncSkills();
  reorderSkills('sm_bash','sm_endure');
  updateSkills(.01);assert(hero.buffs.sm_endure>run.time);
  const m=dummy();hero.skillMinimum.sm_bash=3;const sp=hero.sp;updateSkills(.1);assert.equal(hero.sp,sp);
  assert.equal(restoreProfile(bankedProfile()).skillMinimum.sword.sm_bash,3);
  assert(!hero.skillReady.sm_bash);
  hero.skills.kn_twohandquicken=2;hero.buffs.kn_twohandquicken=30;
  hero.stats.weaponType='sword';syncSkills();
  assert(!hero.buffs.kn_twohandquicken);assert.equal(hero.skills.kn_twohandquicken,2);
  assert(lab.weaponNeeded(book.kn_twohandquicken));
  hero.stats.weaponType='twoHandSword';assert(!lab.weaponNeeded(book.kn_twohandquicken));
  hero.invincible=0;hurt(8,m,true,true);const hp=hero.hp;
  hurt(8,m,true,true);assert.equal(hero.hp,hp);
  run.time+=1;hero.buffs={};startOrbit({id:'al_ruwach'},10);
  let contacts=0;tickOrbit(()=>contacts++);tickOrbit(()=>contacts++);assert.equal(contacts,1);
  hero.x+=60;tickOrbit(()=>contacts++);assert.equal(hero.orbit.x,hero.x+80);
  function fieldReplay(hz){
    seed=133;fallbackLandSeed=2177;
    zone='town';profile=initRoster(emptyProfile());start('field');
    const clock=gameClock();
    hero.hp=hero.maxHp=5000;hero.stats.power=hero.stats.powerLow=1;
    hero.skills={tf_invenom:2,sm_bash:2,sm_endure:1};syncSkills();
    enemies=[];const target=dummy();target.x=hero.x+25;
    gearPoison(target,100);keys.clear();keys.add('KeyD');
    for(let i=0;i<=hz*10;i++)clock(i*1000/hz,false,dt=>{
      if(run.time>1)keys.clear();
      update(dt);
    },hz===144?0:hz);
    assert(!dialog&&run.time>9.99&&run.eventClock.second===10);
    return {x:hero.x,y:hero.y,sp:hero.sp,hp:hero.hp,ready:hero.skillReady,kills:run.kills,
      waves:enemies.map(m=>[m.x,m.y,m.hp,m.kind]),offers:run.events.map(e=>e.type)};
  }
  const replayed=fieldReplay(30);
  assert.deepEqual(replayed,fieldReplay(60));assert.deepEqual(replayed,fieldReplay(144));
  console.log('OK · SP, interrupción, controles defensivos, prioridades, equipo y órbita');
  function replay(fps){
    reset();hero.skills={mg_firebolt:1};syncSkills();
    const b=dummy();hero.sp=100;
    gearPoison(b,80);gearPoison(b,90);
    chargeSkill(bolt,b,2,20);poisonHero(5);
    const step=gameClock();let frames=0,n=0,x=0;
    for(let i=0;i<=3*fps;i++){
      if(step(i*1000/fps,false,dt=>{
        run.time+=dt;n++;x+=dt*162;tickGearVenom(b);tickPoisonHero(dt);
        if(hero.cast)updateSkills(dt);
      },fps===144?0:fps))frames++;
    }
    assert.equal(n,180);assert(!hero.cast&&!b.gearVenom);
    assert.equal(hero.hp,994);assert.equal(frames,fps*3+1);
    return [n,x,hero.sp,hero.hp,b.hp,hero.skillReady.mg_firebolt];
  }
  const baseline=replay(30);assert.deepEqual(baseline,replay(60));assert.deepEqual(baseline,replay(144));
  const c=gameClock();let n=0;
  c(0,false,()=>n++,0);c(400,false,()=>n++,0);assert.equal(n,24);
  c(2900,true,()=>n++,0);assert.equal(n,24);
  reset();const victim=dummy();
  for(let i=0;i<9;i++)gearPoison(victim,60);
  assert.equal(victim.gearVenom.stacks.length,5);
  run.time+=4;victim.hp=1;tickGearVenom(victim);tickGearVenom(victim);assert.equal(run.kills,1);
  console.log('OK · 30/60/144 Hz, cuadro largo, pausa, daño periódico y muerte única');
  reset();
  const oldGear=Object.keys(profile.gear),oldZ=profile.zeny,oldS=profile.soul,oldN=profile.iron;
  const newGear=[];
  for(let i=0;i<10;i++){
    const id=storeEquipment(profile,'blade','campo',{quality:1});newGear.push(id);receipt('gear',id);run.loot.gear.push(profile.gear[id]);
  }
  const d={kind:'supply',id:'iron',name:'Hierro',n:10};
  takeDrop(d,true);takeDrop(d,true);assert.equal(profile.iron-oldN,10);
  profile.zeny+=100;run.loot.zeny=100;profile.soul+=6;run.loot.soul=6;
  const lost=exposure().find(t=>t.kind==='gear').id;
  profile.loadouts.sword.weapon=lost;refreshOwners(profile);
  const saved=bankedProfile();restoreProfile(saved);
  assert.equal(saved.zeny-oldZ,50);assert.equal(saved.soul-oldS,3);
  assert(!saved.gear[lost]);assert(profile.gear[lost]);assert.equal(saved.loadouts.sword.weapon,'blade');
  finish(false);finish(false);
  assert.equal(profile.zeny,saved.zeny);assert.equal(profile.soul,saved.soul);
  assert.equal(newGear.filter(id=>profile.gear[id]).length+profile.iron-oldN,6);
  for(const id of oldGear)assert(profile.gear[id]);
  restoreProfile(profile);
  for(const portal of [false,true]){
    reset();const z=profile.zeny;
    takeDrop({kind:'coin',n:127},true);assert.equal(profile.zeny,z+127);
    if(portal)openPortal(1);else{butterfly(hero);takeDrop(run.drops.pop(),true)}
    askExit();assert.equal(dialog,'extract');extractRun();extractRun();
    assert(run.extracted&&!run.won);assert.equal(profile.zeny,z+127);
    assert.equal(bankedProfile().zeny,z+127);
  }
  console.log('OK · perfil protegido, sorteo, doble cobro, muerte y ambas salidas');
  reset();run.eventClock.random=()=>0;run.time=6;expeditionTick(.1);
  assert(run.events.length>=5&&run.branch.announced);
  const old=run.events.slice();run.time++;expeditionTick(.1);
  assert(old.every(e=>run.events.includes(e))&&run.events.length>old.length);
  const types=Object.keys(offers);
  for(const k of types){
    reset();run.time=13;run.eventClock=null;hero.invincible=30;
    const e=createOffer(k,{x:hero.x,y:hero.y});
    run.events=[e];run.nearEvent=e;run.loot.zeny=100;profile.zeny+=100;
    if(k==='shop'){
      assert(!berryAvailable());run.sector=1;assert(berryAvailable());
      profile.zeny=4999;eventMenu();acceptEvent();assert.equal(e.state,'open');assert.equal(profile.zeny,4999);
      run.sector=2;profile.zeny=5050;hero.sp=0;hero.hp=1;
    }
    const original={enemies,drops:run.drops,nav:run.navigation};
    eventMenu();assert.equal(dialog,'encounter');acceptEvent();
    if(k==='warp'){assert.notEqual(enemies,original.enemies);assert.notEqual(run.navigation,original.nav)}
    const participants=new Set();
    for(let i=0;i<480&&e.state==='active';i++){
      run.time+=.1;expeditionTick(.1);
      if(k==='race')Object.assign(hero,e.goalPoint);
      if(k==='curse'&&i===1){run.kills=999;assert.equal(e.state,'active')}
      if(k==='warp'||k==='curse')for(const u of e.units)participants.add(u);
      for(const u of e.units)u.hp=0;
      if(k==='sacrifice'){assert.equal(e.units.length,0);for(let n=0;n<e.quota;n++)sacrificeKill({x:e.x,y:e.y,hp:0})}
      for(let j=enemies.length-1;j>=0;j--)if(enemies[j].hp<=0)enemies.splice(j,1);
    }
    assert.equal(e.state,'won',k);
    if(k==='shop'){
      assert.equal(profile.zeny,50);assert.equal(run.loot.zeny,0);
      assert.equal(hero.hp,hero.maxHp);assert.equal(hero.sp,hero.maxSp);
    }
    if(k==='warp'||k==='curse'){
      assert.equal(e.wave,2);assert.equal(participants.size,k==='warp'?30:17);
      assert.equal([...participants].filter(m=>m.elite).length,k==='warp'?3:2);
      assert.equal(new Set([...participants].map(m=>m.kind)).size,2);
      assert([...participants].every(m=>m.summoned&&m.hp<=0));
    }
    if(k==='warp'){
      assert.equal(enemies,original.enemies);assert.equal(run.navigation,original.nav);assert.equal(run.drops,original.drops);
    }
    const drops=run.drops.length;resolveEvent(e,true);assert.equal(drops,run.drops.length);
    assert(!run.activeEvent&&!run.nearEvent);
  }
  reset();const o=createOffer('duel',hero);run.events=[o];run.nearEvent=o;eventMenu();acceptEvent();
  tickOffer(o,.1);assert.equal(o.units.length,2);run.time+=20;tickOffer(o,.1);
  assert.equal(o.state,'failed');assert(o.units.every(u=>u.hp===0));assert(!run.drops.length);
  const p=dummy(),drop={kind:'supply',id:'iron',n:1,x:p.x,y:p.y,at:0};
  run.drops.push(drop);ecology(p,78);assert.equal(drop.carrier,p);releaseCarried(p);assert(!drop.carrier);
  const f=dummy('fabre');ecology(f,90);run.time+=31;assert(ecology(f,90));run.time+=7;ecology(f,90);assert.equal(f.kind,'creamy');
  reset();
  for(const v of Object.values(wildlife)){
    const u=dummy(v.kind);u.route=Object.keys(wildlife).find(k=>wildlife[k]===v);
    regionalForm(u);assert.equal(u.model,v.model);
    for(const clip of ['attack','walk','death','hit'])assert(visitorFrames.clips[u.model][clip+0].length);
  }
  const b=dummy('king');b.stage=4;b.style=bossStyles.king;run.boss=b;
  const escort=Array.from({length:4},()=>addEscort(b,b));
  assert.equal(escort.filter(m=>m.elite).length,1);
  assert(court(escort[0]).pace>1);b.hp=0;assert(!court(escort[0]));
  for(const [level,n] of [['easy',5],['medium',7],['hard',8]]){
    run.challenge=level;run.boss=b;b.hp=1000;
    b.escortPending=0;b.cast=null;
    run.navigation=createNavigation({},[]);b.x=hero.x=arena.width/2;b.y=hero.y=arena.height/2;
    clearEscorts(b);
    for(let i=0;i<5;i++){
      const before=escortGroup(b).length;
      b.callAt=run.time;updateEscorts();
      assert(escortGroup(b).length<=before+2);
    }
    assert.equal(escortGroup(b).length,n);
    assert(escortGroup(b).every(u=>u.summoned&&dist(u,hero)>150));
  }
  start('town');
  const priceProfile=profile,prior=profile.zeny;
  const uid=storeEquipment(profile,'blade','campo',{itemLevel:81,quality:2});
  maxItemLevel=35;assert(!inventorySlots('gear').some(s=>s.id===uid));
  maxItemLevel=81;assert(inventorySlots('gear').some(s=>s.id===uid));
  const value=gearPrice(profile,uid);
  assert(sellGear(priceProfile,uid));assert(!sellGear(priceProfile,uid));assert.equal(profile.zeny,prior+value);
  console.log('OK · '+types.length+' ofertas, cierre, expiración, Poring y metamorfosis');
}
vm.runInContext('('+check.toString()+')()',env,{filename:'sprint21'});
