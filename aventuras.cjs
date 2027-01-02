'use strict';
// Sin cuentas ni red. Ejecuta el motor del index y guarda solo en el perfil de la VM.
const vm=require('node:vm'),env=require('./tests.cjs');
function verify(){
  ready=muted=true;images.terrain={};let seed=832;
  Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  for(const key of [...routes,'prontera',...Object.keys(adventureGrounds)])images[key]={width:3168,height:2484};
  for(const family of baseJobs){
    const p=initRoster(emptyProfile());
    p.characters[family].xp=null;
    p.clRanks={[family]:{force:6}};
    assert.equal(characterLevel(restoreProfile(p),family),3);
    delete p.pointsPerCL;
    const fixed=restoreProfile(p);
    assert.equal(characterLevel(fixed,family),6);
    assert.equal(p.characters[family].xp,null);
    assert.equal(restoreProfile(fixed).characters[family].xp,characterXP(6));
    p.characters[family].xp=-1;assert.throws(()=>restoreProfile(p));
  }
  function fresh(format,mode='normal',route='campo'){
    profile=initRoster(emptyProfile());profile.passport.wins=4;profile.zeny=20000;
    start('town');modeId=mode;adventureId=format;mapId=journeys[format]?.route||route;
    start('field');assert.equal(run.format,format);closeDialog();
    hero.invincible=1e6;hero.autoSkills=[];hero.offers=0;
  }
  function kill(m){
    assert(m?.hp>0);
    for(let i=0;i<4&&m.hp>0;i++){run.time+=1;damageMob(m,1e8,0,true)}
    assert(m.hp<=0,m.kind);const k=run.kills;
    damageMob(m,1e8,0,true);assert.equal(run.kills,k);
    enemies=enemies.filter(m=>m.hp>0);
  }
  function clearFloor(n){
    const g=run.goal;assert(g);
    assert(run.navigation.reachable(hero.x,hero.y));
    if(!run.courts)assert(run.navigation.reachable(g.x,g.y),currentSector().code+' salida');
    run.time+=1200;objectiveTick();assert(!run.boss&&!run.portal);
    for(let i=0;i<130&&g.credited<g.quota;i++){
      const mob=enemies.find(m=>m.objective);
      if(mob)kill(mob);
      run.time+=2;objectiveTick();
    }
    assert(g.credited>=g.quota);
    const p=run.courts?.[[2,0,1][n]]||g;
    Object.assign(hero,{x:p.x,y:p.y});objectiveTick();updateHUD();drawPortal();showFieldMap();closeDialog();
    assert(run.boss);assert.equal(enemies.filter(m=>m.king).length,1);
    assert(Number.isFinite(run.boss.hp)&&Number.isFinite(pressureLevel()));
    if(run.courts){assert.equal(run.boss.kind,p.kind);assert.equal(run.boss.stage,4)}
    if(run.format==='tower')assert.equal(run.boss.stage===4,run.floor%5===0);
    const boss=run.boss;kill(boss);resolveBoss(boss);assert.equal(run.cleared,run.sector+(run.courts&&!resolved()?0:1));
    if(run.portal){assert.equal(run.portal.deadline,undefined);run.time+=50;assert(!resolved())}
    assert.equal(profile.passport.wins,4);assert(!run.victory);
  }
  for(const mode of ['normal','rush'])for(const id of ['field','izlude']){
    fresh(id,mode);profile.passport.wins=id==='field'?0:4;
    const duration=(mode==='rush'?180:300)+(id==='izlude'?60:0);
    for(let j=1;j<=2;j++){
      assert.equal(run.cycle,j);assert.equal(sectorLength(),duration);
      for(let i=0;i<3;i++){
        assert.equal(run.sector,i);
        if(id==='izlude'){
          assert.equal(currentSector().code,'iz_dun0'+i);
          assert(run.passage.length>=4&&run.passage.length<=6&&run.passage.length%2===0);
          for(const p of run.passage)assert(run.navigation.reachable(p.x,p.y));
          const start={x:hero.x,y:hero.y};
          Object.assign(hero,run.passage[0]);eventMenu();assert(dist(hero,run.passage[1])<1);
          Object.assign(hero,start);run.navigation.routeTo(hero);
          assert(run.branch&&run.sites.length&&run.eventClock&&!run.goal);
          assert(enemies.filter(m=>run.navigation.distanceTo(m)<1100).length>=3);
        }
        assert(!resolved()&&!run.boss&&!run.portal);
        run.time=run.sectorStart+duration;tickAdventure(.02);
        assert.equal(run.boss.stage,i===2?4:i+1);
        assert.equal(!!run.duel,i===2);
        if(i===2){
          assert(dist(hero,run.boss)>200&&run.navigation.straight(hero,run.boss));
          run.wings=1;flyWing();assert.equal(run.wings,1);
          run.navigation.move(hero,1400,0);assert(dist(hero,run.duel)<=run.duel.r+.001);
          assert(run.navigation.walkable(hero.x,hero.y,-.01));
        }
        kill(run.boss);assert(!run.duel);
        if(i<2){assert(run.portal);useWarp()}
      }
      assert.equal(run.cycleReady,run.time);assert.equal(run.completedAt,undefined);
      assert.equal(run.cyclesWon,j);assert.equal(profile.passport.wins,id==='field'?1:4);
      const powers=hero.skills,old=run.landSeed;
      advanceCycle();advanceCycle();assert.notEqual(run.landSeed,old);
      assert.equal(hero.skills,powers);assert.equal(run.receipts.length,0);
      assert(!resolved()&&!run.fieldCleared&&!run.settled);assert(run.director.samples.length===0);
    }
    const old=profile.zeny;
    profile.zeny+=401;run.loot.zeny+=401;
    assert.equal(bankedProfile().zeny,old+200);finish(false);finish(false);
    assert.equal(profile.zeny,old+200);assert.equal(run.lost.zeny,201);
    restoreProfile(structuredClone(profile));
  }
  console.log('OK · 8 ciclos de campo y Byalan, dos ritmos, arena de MVP, botín por ciclo, victoria y muerte');
  originalGate=true;
  for(const route of routes){
    fresh('field','normal',route);
    for(let i=0;i<3;i++){
      if(i){run.sector=i;enterSector(false)}
      const code=fieldScenes[route][i];
      if(code)assert.equal(currentSector().code,code);
      assert(run.navigation.reachable(hero.x,hero.y));
      if(i===2)assert.equal(run.bosses[i],regions[route].sectors.at(-1).boss);
    }
  }
  originalGate=false;
  fresh('field','normal','payon');
  // Tras gastar 5000 se pierde solo la mitad del ingreso posterior a la compra.
  profile.zeny=6100;run.loot.zeny=6100;run.secured={zeny:5400,soul:0};
  run.sector=1;
  const berry=createOffer('shop',{...hero});run.nearEvent=berry;run.events=[berry];eventMenu();acceptEvent();
  assert.equal(profile.zeny,1100);assert.equal(run.secured.zeny,1100);
  run.loot.zeny+=200;profile.zeny+=200;
  assert.equal(restoreProfile(bankedProfile()).zeny,1200);finish(false);assert.equal(profile.zeny,1200);
  const old=initRoster(emptyProfile());old.characters.sword.xp=legacyCharacterXP(100);
  old.characters.sword.talents.wisdom=12;old.jobPeak.knight=25;old.jobPeak.lord=35;old.soul=280;
  old.clRanks.sword.haste=14;
  const saved=restoreProfile(old);
  assert.equal(characterLevel(saved,'lord'),50);assert.equal(freeCL(saved,'knight'),90);
  assert.equal(saved.characters.sword.xp,legacyCharacterXP(100));assert.equal(saved.characters.sword.talents.wisdom,12);
  assert.equal(saved.jobPeak.knight,25);assert.equal(saved.jobPeak.lord,35);assert.equal(saved.soul,280);
  assert.equal(restoreProfile(saved).soul,280);
  console.log('OK · compra entre ciclos, perfil histórico y presupuesto CL');
  fresh('field');const hp0=hero.hp,sp0=hero.sp,xp0=hero.xp;
  const events=[];run.observe=sample=>events.push(sample);
  for(let t=0;t<75;t++){
    run.time=t;enemies=Array.from({length:t<60?15:0},()=>({x:hero.x+130,y:hero.y,hp:10}));
    sampleDirector(t);
    if(t===38)assert.equal(rhythm(),rhythms.siege);
    if(t===58)assert.equal(rhythm(),rhythms.release);
    if(t===65)assert.equal(rhythm(),rhythms.rest);
    assert(Math.abs(directorPace()-1)<=.151);
  }
  assert.equal(hero.hp,hp0);assert.equal(hero.sp,sp0);assert.equal(hero.xp,xp0);
  assert.equal(events.length,75);assert(run.director.samples.length<=21);
  run.activeEvent={outside:true};sampleDirector(76);assert(!run.director.samples.length);
  run.activeEvent=null;run.time=270;run.events=[];run.aidAt=270;
  expeditionTick(.01);assert(!run.events.length);
  console.log('OK · disipación real, 75 muestras, sin EXP por espera, última ventana sin anuncios');
  fresh('izlude');
  assert.equal(recordRoute(),'byalan');
  const oldKills=run.kills,oldOrder=run.order;
  const reserve=spawn(0,0,0,'poring',run.navigation.safePoint(hero.x+1700,hero.y,true));
  const a=spawn(0,0,0,'poring',{x:hero.x+500,y:hero.y});
  const hp=a.hp;
  const c={a:reserve,b:a,until:100,next:0};reserve.camp=a.camp=c;
  run.time=1;atCamp(reserve,530);
  assert(a.hp<hp&&a.hp>0&&run.kills===oldKills&&run.order===oldOrder+2);
  atCamp(a,20);assert(c.awake&&!a.camp);
  console.log('OK · escaramuza sin bajas gratuitas');
  fresh('cave');
  assert.equal(enemies.filter(m=>!m.camp).length,2);const initial=enemies.length;run.time+=3;objectiveTick();assert.equal(enemies.length,initial);
  assert(objectiveBudget().cap<6);run.time+=22;assert(objectiveBudget().cap>=10);
  assert.equal(run.duration,null);assert(hasTimeFor(15));assert(classicPermit('bash'));
  for(let i=0;i<3;i++){clearFloor(i);if(i<2)useWarp()}
  assert(resolved());useWarp();assert(run.won&&run.settled);
  console.log('OK · Payon, tres salidas alcanzables, sin victoria por tiempo');
  fresh('tower');
  for(let n=1;n<=16;n++){
    assert.equal(run.floor,n);assert.equal(currentSector().code,'1@tower');
    for(let wave=1;wave<=3;wave++){
      assert.equal(run.goal.wave,wave);
      for(const m of enemies.slice())if(m.objective)kill(m);
      objectiveTick();run.time+=2;objectiveTick();
    }
    if(n%5===0){assert.equal(run.boss.stage,4);kill(run.boss)}
    assert(run.portal&&!run.boss);assert.equal(run.highestFloor,n);
    assert.equal(canExtractFree(),n%5===0);
    if(n<16)useWarp();
  }
  run.wings=0;run.butterflies=1;askExit();assert.notEqual(dialog,'extract');
  run.wings=1;askExit();assert.equal(dialog,'extract');extractRun();
  assert(run.extracted&&run.settled);assert.equal(run.outcomes.floor,16);
  assert.equal(run.outcomes.boss,3);
  fresh('guild');assert.equal(profile.zeny,0);
  for(let n=0;n<4;n++){
    const c=run.courts[[2,0,1,0][n]];
    assert(run.navigation.reachable(c.x,c.y));
    run.time+=11;Object.assign(hero,{x:c.x,y:c.y});
    const target=run.goal.quota;
    for(let i=0;i<target;i++){
      const m=sendObjectiveMob(run.goal.sent,{x:c.x+100,y:c.y},c);
      kill(m);objectiveTick();
    }
    assert(run.duel&&run.boss?.kind===c.kind&&c.r===450);
    kill(run.boss);assert.equal(run.guildKills,n+1);assert(!run.duel&&canExtractFree());
    assert(!resolved());
    objectiveTick();assert.equal(enemies.length,0,'Descanso completo antes de rearmar');
  }
  askExit();extractRun();assert(run.settled&&run.extracted);
  console.log('OK · Torre 16 pisos, tres MVP. Gremio, tarifa, cuarto dominio y extracción.');
  fresh('field');enemies=[];
  const chest=createOffer('chest',{x:hero.x,y:hero.y});
  run.events=[chest];run.nearEvent=null;eventMenu();assert.equal(dialog,'encounter');acceptEvent();
  eventMenu();assert(!dialog);chest.next=Infinity;tickOffer(chest,10);assert.equal(chest.state,'won');
  run.time=40;hero.hp=hero.maxHp*.29;
  enemies=Array.from({length:8},(_,i)=>spawn(0,0,0,'poring',{x:hero.x+80+i*5,y:hero.y}));
  sampleDirector(40);assert(!run.drops.some(d=>d.kind==='fear'));
  const fallen=enemies[0];fallen.hp=0;dropFear(fallen,()=>1);assert(!run.drops.some(d=>d.kind==='fear'));
  dropFear(fallen,()=>0);const fear=run.drops.find(d=>d.kind==='fear');
  assert(fear&&fear.x===fallen.x&&fear.y===fallen.y);
  Object.assign(hero,{x:fear.x,y:fear.y});run.time+=.4;updateDrops();
  assert(run.fearUntil>run.time&&fear.taken);hero.hp=hero.maxHp;enemies=[];
  function ritual(){
    const e=createOffer('sacrifice',{x:hero.x,y:hero.y});
    run.nearEvent=e;run.events=[e];eventMenu();acceptEvent();tickOffer(e,.01);return e;
  }
  let e=ritual();const before=hero.sp,exp=hero.xp;
  assert.equal(e.units.length,0);assert(e.quota>=20);
  sacrificeKill({x:e.x+350,y:e.y,hp:0});assert.equal(e.progress,0);
  for(let i=0;i<e.quota;i++)sacrificeKill({x:e.x,y:e.y,hp:0});
  assert.equal(e.state,'won');
  assert.equal(run.sacrifice,5);
  console.log('OK · Sacrificio, salida, objetivo ajeno, plazo inclusivo, bono y fallo');
  originalGate=true;
  for(const route of routes){
    fresh('field','normal',route);
    for(let i=0;i<3;i++){
      if(i){run.sector=i;enterSector(false)}
      const code=fieldScenes[route][i];
      if(code)assert.equal(currentSector().code,code);
      assert(run.navigation.reachable(hero.x,hero.y));
      if(i===2)assert.equal(run.bosses[i],regions[route].sectors.at(-1).boss);
    }
  }
  originalGate=false;
  fresh('field','normal','payon');const wolf=spawn(1,0,310,'vagabond_wolf');
  wolf.gearVenom=true;run.tintBuilt=false;drawEnemy(wolf);
  const bytes=run.tintBytes;assert(bytes>0&&bytes<=48*1024*1024);
  for(let i=0;i<5000;i++){run.tintBuilt=false;wolf.hit=i%2;wolf.face=i%8;drawEnemy(wolf)}
  assert.equal(run.tintBytes,bytes);assert(!run.tintBuilt);
  fresh('field');enemies=[];hero.job='rogue';initSkills();grantSignature();syncSkills();recalculate();
  assert.equal(hero.lastSignature,'rg_intimidate');
  hero.sp=hero.maxSp=90;hero.stats.hit=1000;run.wings=2;
  manualSkill();assert.equal(hero.sp,90);
  const prey=spawn(0,0,0,'poring',{x:hero.x+40,y:hero.y});
  prey.hp=prey.maxHp=10000;
  assert.equal(intimidateLanding({...prey,king:true}),false);
  const pickLanding=wingLanding;wingLanding=()=>null;manualSkill();wingLanding=pickLanding;
  assert.equal(hero.sp,90);assert(!hero.skillReady.rg_intimidate);
  const origin={x:hero.x,y:hero.y};
  manualSkill();assert(hero.sp<90&&hero.skillReady.rg_intimidate>run.time);
  assert(dist(origin,hero)>100&&dist(hero,prey)<110);assert.equal(run.wings,2);
  applyStrip(prey,'st_strip',3,.65);assert(!strippedTarget(prey));
  applyStrip(prey,'st_strip',3,.64);assert(strippedTarget(prey)&&prey.magicOff===run.time+4);
  run.time+=2;applyStrip(prey,'rg_armor',3,0);run.time+=2;
  assert(prey.armorOff>run.time&&prey.weaponOff<=run.time&&prey.magicOff<=run.time);
  run.time+=2;assert(!strippedTarget(prey));
  for(const [format,floors] of Object.entries(habitatWaves)){
    fresh(format);
    for(let i=0;i<floors.length;i++){
      if(i){run.sector=i;enterSector(false)}
      for(const t of [0,.6,.95]){
        run.time=run.sectorStart+sectorLength()*t;refreshThreat();
        assert.deepEqual(run.threat.active,Object.keys(floors[i]));
      }
      for(const m of enemies)if(!m.domain&&!m.event&&!m.hunt)assert(m.kind in floors[i],format+' '+m.kind);
      if(run.goal){
        run.goal.sent=20;const first=objectiveXP({}),king=objectiveXP({king:true});
        run.goal.sent=120;const late=objectiveXP({});
        run.goal.sent=320;assert(first>late&&late>objectiveXP({})&&objectiveXP({})>0);
        assert.equal(king,objectiveXP({king:true}));
        assert(Array.from({length:40},()=>careerAward({},1)).some(n=>n>0));
      }
    }
  }
  for(const [k,m] of Object.entries(monsters))if(m.native){
    assert(cardArt[k]&&cardPosition(k)&&fieldRoles[k],k);
    assert(spriteAtlas(k).clips[k].attack0.length&&visitorFrames.clips[k].death0.length,k);
    if(bossStyles[k])for(const action of enemyCycles[k])assert(bossArts[action],k+' '+action);
  }
  console.log('OK · Lobo, 5000 dibujos, una hoja de veneno de '+bytes+' bytes');
}
vm.runInContext('('+verify.toString()+')()',env,{filename:'aventuras',timeout:90000});
