'use strict';
// Contratos del piloto sobre datos ficticios. Sin start(), bucle de juego, cuenta ni navegador.
const vm=require('node:vm');
const env=require('./tests.cjs');

function paletteChecks(){
  const original=spriteAtlas('lunatic');
  prepareEclipse();
  const sky=spriteAtlas('eclipse');
  assert(sky.sheet&&sky!==original);
  assert.equal(spriteAtlas('lunatic'),original);
  for(const seq of Object.values(sky.clips.eclipse))for(const [id] of seq){
    const [x,y,w,h]=sky.boxes[id];
    assert.deepEqual([w,h],atlasFrames.boxes[id].slice(2,4));
    assert(x>=0&&y>=0&&x+w<=sky.sheet.width&&y+h<=sky.sheet.height);
  }
  prepareFalls('campo');
  for(const seq of falls.deaths.eclipse)for(const [id] of seq){
    const [x,y]=eclipseFalls.boxes.get(id),[,,w,h]=falls.boxes[id];
    assert(x>=0&&y>=0&&x+w<=eclipseFalls.sheet.width&&y+h<=eclipseFalls.sheet.height);
  }
  console.log('OK · atlas exclusivo de Eclipse y encuadre de sus poses y caídas');
}

function roleChecks(){
  const counts={poring:0,fabre:0,lunatic:0};
  for(let i=0;i<100;i++)counts[waveSpecies(fieldComposition('campo',0,0),(i+.5)/100)]++;
  assert.deepEqual(counts,{poring:55,fabre:25,lunatic:20});
  for(const route of routes)for(let sector=0;sector<4;sector++){
    const mix=fieldComposition(route,sector,0);
    assert(Math.abs(mix.total-100)<1e-6);
    assert(mix.local.length>=3);
    for(let cycle=0;cycle<10;cycle++){
      const w=fieldComposition(route,sector,cycle);
      assert(Math.abs(w.total-100)<1e-6);
      for(const kind of w.pool){
        assert(fieldRoles[kind]&&monsters[kind].hp&&falls.deaths[kind]&&rewards[kind]);
        assert(fieldWavesByRoute[route].slice(0,sector+1).some(g=>kind in g));
      }
    }
    if(sector===3)for(const kind of regions[route].mobs)assert(mix.pool.includes(kind));
  }
  assert.deepEqual(routes.map(route=>attackDirector(route).budget),[3,4,5,6]);
  for(const kind of Object.keys(fieldRoles)){
    const clips=spriteAtlas(kind).clips[kind];
    for(let i=0;i<8;i++)assert(clips['walk'+i]?.length&&clips['attack'+i]?.length);
    const mob={kind};
    setupRole(mob,42,()=>.3);
    assert.equal(mob.nextHit,42.3);
    assert.equal(mob.canLeap,kind==='lunatic'||kind==='desert_wolf');
    if(kind==='lunatic'){
      assert(hopSpeed(mob,.02)>0&&mob.hopHeight>0);
      assert.equal(hopSpeed(mob,.20),0);
      assert.equal(mob.hopHeight,0);
    }
    assert.equal(mob.combat.basic.maxHits,1);
    assert.equal(mob.combat.basic.threatCost,0);
  }
  const jump=fieldRoles.lunatic.special;
  assert.equal(tellTime(jump),.71);
  assert(tellTime({...jump,radius:fieldPace})>1.25);
  const from={x:510,y:600},unit={x:600,y:600,vx:0,vy:100};
  assert.deepEqual(leapTarget(from,unit,jump),{x:600,y:640});
  assert(dist(from,leapTarget(from,{...unit,x:660},jump))<=jump.range+.001);
  const clear={walkable:()=>true,straight:()=>true};
  const zone={x:600,y:600,r:jump.radius+footRadius,inner:0};
  assert(jumpExit(unit,zone,clear,[],.75));
  assert(!jumpExit(unit,zone,{...clear,straight:()=>false},[],.75));
  assert(!jumpExit(unit,zone,{...clear,walkable:()=>false},[],.75));
  const full=[{mob:{hp:1},zones:[{x:600,y:600,r:110,inner:0}]}];
  assert(!jumpExit(unit,zone,clear,full,.75));
  assert(jumpExit(unit,zone,{...clear,walkable:(x,y)=>x<548},[],.75));
  console.log('OK · 56 perfiles, 16 tramos, clips, predicción, límites y salidas');
}
function timerChecks(){
  const clear={walkable:()=>true,straight:()=>true};
  const jump=fieldRoles.lunatic.special;
  const dummy=(kind,x=510)=>{const m={x,y:600,hp:1,radius:16,kind,nextSkill:0};setupRole(m,0,()=>0);return m};
  const fresh=()=>{
    run={route:'campo',sector:0,duration:1200,bosses:Array(4),sectorStart:0,time:1,
      marks:[],navigation:clear,director:attackDirector('campo'),cleanDodges:0};
    hero={x:600,y:600,hp:100,vx:0,vy:0,traits:{},stats:{cards:new Set(),affixes:{}}};
    effects=[];
  };
  const saved=enemyHit,impacts=[];
  enemyHit=(m,power)=>{hero.hp--;impacts.push(power)};
  try{
    for(const kind of ['poring','fabre','lunatic']){
      fresh();
      const mob=dummy(kind,565),p=mob.combat.basic;
      stepRole(mob,35,mob.radius+p.range,0);
      const mark=mob.intent;
      assert(mark&&mob.phaseAI==='windup');
      drawRoleMark(mark,false);drawRoleMark(mark,true);
      assert(!mark.shown);
      assert.equal(mob.nextHit,run.time+p.cooldown);
      assert.equal(insideThreat(mark.zones[0],540,600),kind!=='fabre');
      const before=impacts.length;
      tickRoleAttack(mob,p.windup-.01);
      assert.equal(impacts.length,before);
      tickRoleAttack(mob,.01);
      assert.equal(impacts.length,before+1);
      assert.equal(impacts.at(-1),p.damageFactor);
      assert.equal(mark.hits,1);
      assert.equal(mob.phaseAI,'recovery');
      assert.equal(mob.restUntil,run.time+p.recovery);
      stepRole(mob,35,mob.radius+p.range,.01);
      assert(!mob.intent);
      assert.equal(run.cleanDodges,0);
    }
    for(const dt of [1/120,1/60,.037]){
      fresh();
      const mob=dummy('lunatic');
      stepRole(mob,90,52,0);
      const mark=mob.intent;
      assert.equal(mark.pattern,jump);
      assert.equal(threatLoad(run.marks),2);
      assert(!jumpWindow(run.director,10,run.marks,jump));
      assert(!classicPermit('charge')&&classicPermit('water'));
      const before=impacts.length;
      for(let i=0;i<Math.ceil(1.2/dt);i++){
        run.time+=dt;
        if(mob.intent)tickRoleAttack(mob,dt);
        if(i*dt<jump.windup-dt)assert.equal(mob.x,510);
      }
      assert.equal(mob.x,600);
      assert.equal(impacts.length,before+1);
      assert.equal(impacts.at(-1),1.4);
      assert.equal(mark.hits,1);
      assert.equal(threatLoad(run.marks),0);
      assert(!mob.cast&&!mob.attack&&!mob.intent);
    }
    fresh();
    const evaded=dummy('lunatic');
    stepRole(evaded,90,52,0);
    const locked=evaded.intent;
    locked.shown=true;
    hero.y=710;trackSteps(600,600);
    tickRoleAttack(evaded,.91);
    assert.equal(evaded.phaseAI,'execute');
    assert(evaded.x>510&&evaded.x<600);
    tickRoleAttack(evaded,.2);
    assert.equal(evaded.y,600);
    assert.equal(locked.hits,0);
    assert.equal(run.cleanDodges,1);
    for(const reason of ['freeze','spellbreaker','death']){
      fresh();
      const mob=dummy('lunatic');
      stepRole(mob,90,52,0);
      const mark=mob.intent;
      if(reason==='freeze')freezeMob(mob,1);
      if(reason==='spellbreaker')mob.cast=null;
      if(reason==='death')mob.hp=0;
      if(mob.intent)tickRoleAttack(mob,2);
      assert.equal(mark.hits,0);
      assert.equal(threatLoad(run.marks),0);
      assert(!mob.intent);
    }
    // Ataques individuales con blancos fijos y sin bucle de partida.
    Object.assign(view,{x:200,y:300,w:800,h:600});
    for(const [kind,role] of Object.entries(fieldRoles)){
      for(const p of [role.special,role.alternate]){
        if(!p||p.shape==='jump'||p.shape==='hatch')continue;
        fresh();
        const mob=dummy(kind,480),ally=dummy('poring',510);
        ally.hp=5;ally.maxHp=10;
        enemies=[mob,ally];
        mob.alternate=p===role.alternate;
        stepRole(mob,Math.min(120,p.range),52,0);
        const m=mob.intent;
        assert(m,kind+' '+p.shape);
        if(isArcher(mob)&&p.shape==='shot')assert.equal(m.pattern.active,m.zones[0].w/330);
        else assert.equal(m.pattern,p);
        const z=m.zones[0],target={x:z.x,y:z.y};
        assert.equal(threatLoad(run.marks),p.threatCost);
        const before=impacts.length;
        tickRoleAttack(mob,tellTime(p)-.02);
        assert.equal(impacts.length,before);
        tickRoleAttack(mob,.02);
        if(p.shape==='aura')assert(inAura(ally));
        if(m.pattern.active)tickRoleAttack(mob,m.pattern.active);
        assert.equal(m.hits,p.maxHits,kind);
        assert.equal(impacts.length,before+p.maxHits);
        assert.equal(threatLoad(run.marks),0);
        assert.equal(mob.phaseAI,'recovery');
        assert.equal(z.x,target.x);
        if(p.shape==='heal')assert.equal(ally.hp,7);
        if(p.shape==='aura')assert(!inAura(ally));
        if(p.shape==='dash')assert(mob.x>hero.x);
        if(p.teleport)assert(m.moved);
      }
    }
    fresh();
    const charger=dummy('hornet',470);
    stepRole(charger,130,52,0);
    const rush=charger.intent;
    hero.y+=100;
    tickRoleAttack(charger,2);
    assert.equal(rush.hits,0);
    assert(charger.x>hero.x&&charger.y===600);
    fresh();
    const f=dummy('fabre',420);
    f.kx=f.ky=0;
    run.navigation={...clear,move:(mob,x,y)=>{mob.x+=x;mob.y+=y}};
    steerField(f,180,52,1,0,f.speed,.1);
    assert(f.x>420&&f.y<600);
    const floor=()=>({mob:{hp:0,kind:'poporing'},pattern:venomPool,detached:true,
      age:-.83,hits:0,zones:[{x:600,y:600,r:57}]});
    const a=floor(),b=floor();
    const first=impacts.length;
    poolTick(a,.8);
    assert.equal(impacts.length,first);
    poolTick(a,.04);poolTick(b,.84);
    assert.equal(impacts.length,first+1);
    assert.equal(threatLoad([a,b]),2);
    assert(!poolTick(a,3));
    assert.equal(threatLoad([a,b]),1);
    console.log('OK · rodeo, cargas, teletransporte, áreas, disparos, auras, curación y veneno compartido');
    fresh();
    run.boss={};
    assert(!planLeap(dummy('lunatic'),jump));
    run.boss=null;run.time=299;
    assert(!planLeap(dummy('lunatic'),jump));
    console.log('OK · impactos únicos, recuperación, Destreza, permisos, interrupciones y reserva del jefe');
  }finally{enemyHit=saved}
}
function guardianChecks(){
  const paths=new Set();
  for(let i=0;i<4096;i++){
    const path=itinerary('campo',i);
    paths.add(path.join());
    assert(path.slice(0,2).every(k=>miniPool(regions.campo).includes(k)));
    assert.equal(path[2],'king');
  }
  assert.equal(paths.size,30);
  const nav={walkable:()=>true,straight:()=>true,safePoint:(x,y)=>({x,y})};
  run={route:'campo',sector:3,marks:[],time:1,order:0,kills:0,cleared:3,duration:1200,
    bosses:itinerary('campo'),sectorStart:0,navigation:nav,director:attackDirector('campo')};
  hero={x:900,y:900,vx:90,vy:0,hp:100,traits:{},stats:{affixes:{},range:75,hit:100,magicLow:1,magic:1,strikeBonus:1}};
  effects=[];numbers=[];enemies=[];
  const dummy=kind=>({kind,route:'campo',hp:1000,maxHp:1000,king:true,mdef:0,flee:0,
    stage:kind==='king'?4:1,x:800,y:900,cycle:0,nextHit:0});
  for(const kind of [...miniPool(regions.campo),'king']){
    const b=dummy(kind);
    prepareBoss(b);
    for(const key of enemyCycles[kind]){
      run.marks=[];
      markGround(b,key);
      assert(b.cast.max>0,key);
      for(const z of b.cast.zones){
        assert(Number.isFinite(z.x+z.y),key);
        if(z.spin)assert(Number.isFinite(spiralPoint(z,1).x));
      }
      if(b.cast.destination){
        assert(nav.walkable(b.cast.destination.x,b.cast.destination.y));
        if(b.cast.art.predict)assert(b.cast.destination.x>hero.x);
      }
    }
  }
  const boss=dummy('king');
  prepareBoss(boss);
  run.marks=[];run.boss=boss;enemies=[boss];
  assert.equal(boss.maxHp,1000);
  const hit=()=>damageMob(boss,100000,0,true);
  for(const [phase,hp] of [[2,650],[3,300]]){
    markGround(boss,'bounce');
    hit();
    assert.equal(boss.phase,phase);
    assert.equal(boss.hp,hp);
    assert.equal(boss.maxHp,1000);
    assert(!boss.cast&&!run.marks.length&&!run.kills&&!run.portal&&run.cleared===3);
    hit();assert.equal(boss.hp,hp);
    run.time+=.5;
  }
  const points=Array.from({length:6},(_,i)=>({x:940+i*18,y:900}));
  summonCourt(boss,points);
  assert.equal(escortGroup(boss).length,3);
  summonCourt(boss,points);summonCourt(boss,points);
  assert.equal(escortGroup(boss).length,8);
  markGround(boss,'feast');
  const targets=boss.cast.targets;
  assert.equal(targets.length,3);
  assert(nearestMonster()===targets[0]);
  targets[0].hp=0;
  assert(nearestMonster()===targets[1]);
  finishFeast(boss.cast);
  assert.equal(boss.feastPower,2);
  markGround(boss,'feastJump');
  assert.equal(boss.cast.power,1.4+.24);
  assert(!run.kills&&run.cleared===3);
  clearEscorts(boss);
  assert(!escortGroup(boss).length&&!run.marks.length);
  console.log('OK · ocho itinerarios, seis guardianes, escoltas, absorción y transiciones al 65 y 30 %');
}
function branchChecks(){
  const credit=creditBaseQuests,save=saveInventory;
  let credits=0;
  try{
    creditBaseQuests=()=>credits++;
    saveInventory=()=>{};
    for(const route of routes)for(const type of Object.keys(branchNames)){
      run={route,sector:0,marks:[],time:46,order:0,kills:0,cleared:0,duration:1200,sectorStart:0,
        bosses:itinerary(route),sites:[[900,900]],trees:[],drops:[],director:attackDirector(route),
        navigation:{safePoint:(x,y)=>({x,y}),dry:()=>true}};
      hero={x:900,y:900,fields:[],stats:{range:200}};
      effects=[];enemies=[];
      seedBranch();
      const b=run.branch;
      startBranch(b,type);
      assert.equal(run.branch,b);
      assert(b.units.every(m=>Number.isFinite(m.hp+m.radius+m.speed)&&m.summoned&&!m.king));
      if(type==='bloody'){
        const guest=b.targets[0];
        assert(guest.huntLeader&&!guest.king&&guest.kind!==run.bosses.at(-1));
        assert(branchVisitors[guest.kind].every(key=>enemySpells[key]));
        assert(falls.deaths[guest.kind].every(seq=>seq.every(([id])=>falls.boxes[id][4]!==4&&falls.boxes[id][4]!==5)));
      }
      const before=credits;
      if(type==='horde'){
        for(const t of [0,7,14]){run.time=46+t;branchTick(.02)}
        assert.equal(b.round,3);
        for(const m of b.targets)m.hp=0;
        run.time=66;branchTick(.01);
      }else{
        if(type==='gates'){
          assert.equal(branchTarget(200).branchRole,'gate');
          for(const t of [5,10,15,20]){run.time=46+t;branchTick(.01)}
          for(const gate of b.targets)assert.equal(b.units.filter(m=>m.gate===gate).length,6);
        }
        for(const m of b.targets){
          assert(!run.drops.length);
          m.hp=0;branchDeath(m);
        }
      }
      endBranch(b,true);
      assert(!run.branch&&!run.portal&&!run.cleared&&b.units.every(m=>m.hp===0));
      assert.equal(run.drops.length,1);
      assert.equal(credits-before,Number(['elite','double','bloody'].includes(type)));
      for(const r of [.1,.45,.73,.84,.94])assert(branchPrize(route,()=>r).name);
      const rolls=[.81,.97];
      assert.equal(branchPrize(route,()=>rolls.shift()).id,'mystic');
    }
    console.log('OK · cinco eventos en cuatro regiones, portales, crédito por líderes y premio único');
  }finally{creditBaseQuests=credit;saveInventory=save}
}
function payonChecks(){
  const ids=['vagabond_wolf','choco','cat_o_nine_tail','eddga'];
  for(const seed of [0,1,134,2188])assert(itinerary('payon',seed).slice(0,2).every(k=>ids.slice(0,3).includes(k)));
  assert.deepEqual(albumGroups.oca[1].ids,['spore','wilow','poporing','wolf','smokie','yoyo','zombie']);
  for(const id of ['elder_wilow','bigfoot','savage','poison_spore']){
    assert(miniSpecies.includes(id)&&rewards[id].job<=9&&monsters[id].hp>0);
  }
  const nav={walkable:()=>true,straight:()=>true,safePoint:(x,y)=>({x,y})};
  hero={x:900,y:900,vx:0,vy:0,traits:{},stats:{affixes:{},hit:100,magicLow:1,magic:1,strikeBonus:1}};
  run={time:1,route:'payon',sector:3,marks:[],kills:0,cleared:3,navigation:nav};
  enemies=[];effects=[];numbers=[];
  for(const [i,kind] of ids.entries()){
    const b={kind,stage:i+1,route:'payon',king:true,x:800,y:900,mdef:0,hp:1000,maxHp:1000,cycle:0};
    prepareBoss(b);
    for(const key of enemyCycles[kind]){
      run.marks=[];markGround(b,key);
      assert(b.cast.max>0,key);
      if(key==='fireBanks'){
        assert.equal(b.cast.zones.length,2);
        for(const z of b.cast.zones)assert(!insideThreat({...z,r:z.r+footRadius}));
      }
    }
    if(kind!=='eddga')continue;
    for(const hp of [650,300]){
      damageMob(b,1e5,0,true);
      assert.equal(b.hp,hp);
      assert.equal(b.guardUntil,run.time+.5);
      assert.equal(run.cleared,3);
      assert(!run.portal&&!run.kills&&!run.marks.length);
      run.time+=.51;
    }
  }
  console.log('OK · Payon, cuatro tramos, álbumes, corredor de fuego y transiciones de Eddga');
}
function morrocChecks(){
  const paths=new Set();
  for(let s=0;s<512;s++){
    const ids=itinerary('morroc',s);
    assert(miniPool(regions.morroc).includes(ids[0])&&bossStyles[ids[2]].phases);
    paths.add(ids[1]);
  }
  assert.deepEqual([...paths].sort(),['ancient_mummy','desert_wolf','maya','scorpion_king']);
  const nav={walkable:()=>true,straight:()=>true,safePoint:(x,y)=>({x,y})};
  hero={x:900,y:900,vx:0,vy:0,traits:{},stats:{affixes:{},hit:100,magicLow:1,magic:1,strikeBonus:1}};
  run={time:10,route:'morroc',sector:1,sectorStart:0,bosses:itinerary('morroc'),director:attackDirector('morroc'),duration:1200,marks:[],kills:0,cleared:1,order:0,navigation:nav};
  enemies=[];effects=[];numbers=[];
  const egg=spawn(0,0,0,'ant_egg',{x:800,y:900});
  egg.nextSkill=0;stepRole(egg,100,45,0);
  assert.equal(egg.intent.pattern.shape,'hatch');tickRoleAttack(egg,2);
  assert.equal(egg.hp,0);assert.equal(enemies.at(-1).kind,'andre');assert.equal(run.kills,0);
  for(const k of regions.morroc.mobs)assert(cardPosition(k)&&gearSources(k).length);
  const b={kind:'phreeoni',stage:4,route:'morroc',king:true,x:800,y:900,mdef:0,hp:1000,maxHp:1000,cycle:0};
  prepareBoss(b);run.boss=b;
  const hit=n=>damageMob(b,n,0,true);
  hit(10000);assert.equal(b.hp,650);run.time+=.51;hit(10000);assert.equal(b.hp,300);run.time+=.51;
  markGround(b,'desertHeal');hit(21);assert(b.cast);hit(1);assert(!b.cast);assert.equal(b.hp,278);
  markGround(b,'desertHeal');releaseSpell(b.cast);assert.equal(b.hp,318);assert.equal(b.phase,3);assert(!run.kills&&!run.portal);
  console.log('OK · Morroc, guardianes, eclosión y curación interrumpible de Phreeoni');
}
function geffenChecks(){
  const ids=['kobold_leader','high_orc','ork_hero','orc_lord'];
  assert(itinerary('geffen',365).slice(0,2).every(k=>miniPool(regions.geffen).includes(k)));
  const nav={walkable:()=>true,straight:()=>true,safePoint:(x,y)=>({x,y})};
  hero={x:900,y:900,vx:0,vy:0,traits:{},stats:{affixes:{},hit:100,magicLow:1,magic:1,strikeBonus:1}};
  run={time:10,route:'geffen',sector:0,sectorStart:0,bosses:ids,director:attackDirector('geffen'),duration:1200,marks:[],kills:0,cleared:0,order:0,navigation:nav};
  enemies=[];effects=[];numbers=[];
  for(const k of regions.geffen.mobs)assert(cardPosition(k)&&gearSources(k).length);
  for(const [i,kind] of ids.entries()){
    run.sector=i;
    const b={kind,stage:i+1,route:'geffen',king:true,x:770,y:900,mdef:0,hp:1000,maxHp:1000,cycle:0};
    prepareBoss(b);run.boss=b;
    assert(b.style);
    for(const key of enemyCycles[kind]){
      run.marks=[];markGround(b,key);
      assert(b.cast.max>0&&guardianExit(b.cast),key);
      if(key==='coldVolley')assert.equal(b.cast.zones.length,1);
    }
    if(kind==='ork_hero')assert(!b.style.escort);
    const hit=()=>damageMob(b,1e5,0,true);
    if(i===3){hit();assert.equal(b.hp,650);run.time+=.51}
    if(b.style.formation){
      for(let j=0;j<2;j++){
        markGround(b,i?'battalion':'ranks');releaseSpell(b.cast);
      }
      const units=escortGroup(b);
      assert.equal(units.length,4);
      assert(units.every(u=>u.summoned&&Math.abs(u.y-b.y)>=83));
      if(i){
        assert.equal(units.filter(u=>u.kind==='orc_archer').length,2);
        markGround(b,'coldVolley');assert.equal(b.cast.zones.length,3);
        units.find(u=>u.kind==='orc_archer').hp=0;
        assert.equal(b.cast.zones.length,3);
        markGround(b,'coldVolley');assert.equal(b.cast.zones.length,2);
        hit();assert.equal(b.hp,300);assert.equal(b.phase,3);
        assert.equal(escortGroup(b).length,0);
      }else clearEscorts(b);
    }
  }
  run.boss=null;run.marks=[];run.sector=1;
  const archer=spawn(0,0,0,'kobold_archer',{x:750,y:900},'branch');
  archer.huntLeader=true;archer.nextSkill=0;
  archer.hunt={type:'double',turn:1,targets:[{hp:1},archer]};
  for(const key of ['bowShot','bowShot','bowRain']){
    pickEnemySkill(archer,150);
    assert.equal(archer.cast?.key,key);
    run.time+=archer.cast.max;releaseSpell(archer.cast);
  }
  assert.equal(archer.hunt.turn,0);assert.equal(archer.restUntil,run.time+1.5);
  console.log('OK · Geffen, duelo, filas con corredor, transiciones y dupla de arquería');
}
for(const fn of [roleChecks,timerChecks,paletteChecks,guardianChecks,branchChecks,payonChecks,morrocChecks,geffenChecks])vm.runInContext('('+fn.toString()+')()',env,{filename:fn.name});
