'use strict';

// Ejecutar con node Survivors/tests.cjs. El perfil y el reloj son de prueba.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const read = name=>fs.readFileSync(path.join(__dirname,name),'utf8');
const noop=()=>{};
const canvas=new Proxy({canvas:{width:304}},{
  get:(obj,key)=>obj[key]|| (key==='createRadialGradient'?()=>({addColorStop:noop}):noop)
});
const node={dataset:{},children:[],getContext:()=>canvas,style:{},classList:{toggle:noop},firstElementChild:{style:{}},
  addEventListener:noop,setAttribute:noop,querySelectorAll:()=>[],focus:noop,replaceChildren:noop};
node.querySelector=()=>node;
const env=vm.createContext({
  assert,console,innerWidth:1200,innerHeight:800,window:node,
  document:{...node,getElementById:()=>node,createElement:()=>({...node})},localStorage:{setItem:noop,getItem:()=>null},
  exists:name=>fs.existsSync(path.join(__dirname,'assets',name+'.png'))
});
for (const [,file] of read('index.html').matchAll(/script defer src="(.+?)"/g)) {
  const code=read(file);
  vm.runInContext(file==='game.js'?code.slice(0,code.indexOf('init().catch')):code,env,{filename:file});
}

function checks() {
  ready=muted=true;
  let seed=31;
  Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  images.terrain={};
  for (const name of ['campo','payon','prontera']) images[name]={width:3168,height:2484};
  assert.deepEqual(profile.unlocked,['sword','knight']);
  assert.equal(profile.selected,'sword');
  assert.equal(profile.loadouts.sword.weapon,'blade');
  assert(!profile.gear.training);
  assert.equal(awardDraw(profile),null);
  assert.deepEqual(possibleJobs(profile).sort(),['archer','mage','novice','thief']);
  profile.soul=2300;
  const prizes=new Set();
  assert.equal(awardDraw(profile,true,()=>.9999).kind,'card');
  assert.equal(profile.soul,2300);
  for(const id of baseMissionIds){
    const options=possibleJobs(profile),initial=profile.soul;
    const draw=awardDraw(profile,false,()=>.998);
    assert.equal(draw.kind,'job');
    assert(options.includes(draw.id));
    assert(!prizes.has(draw.id));
    prizes.add(draw.id);
    assert.equal(profile.soul,initial-draws.price);
  }
  assert.deepEqual([...profile.unlocked].sort(),[...baseJobs,'knight'].sort());
  // Para las pruebas de combate de todas las etapas, otorgar los sellos explícitamente.
  profile.unlocked=Object.keys(jobs);
  ensureEquipment(profile);
  assert.equal(drawTable(profile).rare,draws.weights.rare+draws.weights.job);
  assert.equal(awardDraw(profile,false,()=>0).kind,'zeny');
  assert.equal(awardDraw(profile,false,()=>.83).kind,'normal');
  const old=loadProfile({selected:'wizard',unlocked:['novice','mage','wizard'],soul:30});
  initRoster(old);
  assert.equal(old.selected,'mage');
  assert(old.unlocked.includes('wizard'));

  const legacy=loadProfile({soul:82,zeny:4000,iron:600,ore:23,gear:{training:{plus:4,card:'poring'}}});
  initRoster(legacy);
  assert.equal(legacy.gear.training.plus,4);
  assert.equal(legacy.gear.training.slot,true);
  assert.equal(legacy.iron,600);
  assert.equal(legacy.soul,82);
  assert.equal(legacy.selected,'novice');
  const mixed=initRoster(loadProfile({selected:'hunter',unlocked:['novice','archer','hunter','hyper'],
    gear:{shirt:{plus:7,card:'wolf'}},loadouts:{novice:{body:'shirt'},archer:{body:'shirt'}},soul:99,misses:3}));
  assert.equal(mixed.gear.shirt.owner,'archer');
  assert.equal(mixed.gear.shirt.card,'wolf');
  assert.equal(mixed.gear.shirt.plus,7);
  assert.equal(mixed.transfers.length,1);
  assert.notEqual(mixed.loadouts.novice.body,'shirt');
  assert(mixed.unlocked.includes('hyper'));
  assert.deepEqual(initRoster(loadProfile(JSON.parse(JSON.stringify(mixed)))),mixed);
  assert(!('misses' in mixed));
  assert(!equipGear(mixed,'novice',1,'shirt','body'));
  const p=profile;
  p.gear.gakkung=newGear('gakkung');
  assert(!equipGear(p,'novice',20,'gakkung','weapon'));
  assert(!equipGear(p,'archer',1,'gakkung','weapon'));
  assert(equipGear(p,'archer',1,'gakkung','weapon',true));
  assert.equal(activeGear(p,'archer',1).weapon,'bow');
  assert.equal(activeGear(p,'archer',99).weapon,'bow');
  p.characters.archer.xp=characterXP(11);
  assert.equal(activeGear(p,'archer').weapon,'gakkung');
  assert.equal(activeGear(p,'hunter').weapon,'gakkung');
  p.iron=0;p.ore=0;p.phracon=0;
  const item=p.gear.training;
  assert(!forge(p,'training','upgrade'));
  Object.assign(p,{iron:6,ore:2,phracon:20,zeny:8000,cards:{poring:1}});
  assert(forge(p,'training','slot'));
  assert(forge(p,'training','insert','poring'));
  assert.equal(characterLevel(p,'novice'),1);
  assert.equal(smithCost(item).zeny,25);
  assert.equal(smithCost(p.gear.shirt).zeny,100);
  for(let i=0;i<7;i++) assert(forge(p,'training','upgrade',null,()=>.99));
  assert.equal(p.zeny,7825);
  assert.equal(item.plus,7);
  assert(forge(p,'training','upgrade',null,()=>.99));
  assert.equal(item.plus,6);
  assert.equal(item.card,'poring');
  assert(forge(p,'training','remove'));
  assert.equal(p.cards.poring,1);
  while(item.plus<10) assert(forge(p,'training','upgrade',null,()=>0));
  assert(!forge(p,'training','upgrade'));
  const testWeapon=storeEquipment(p,'blade');
  Object.assign(p.gear[testWeapon],{plus:7,slot:true,card:'poring'});
  const rolls=[.99,.01];
  assert.equal(forge(p,testWeapon,'upgrade',null,()=>rolls.shift()),'broken');
  assert(!p.gear[testWeapon]);
  assert.equal(p.cards.poring,2);
  assert(!craftHat(p,'bunny'));
  Object.assign(p,{feather:2,clover:8,fluff:12});
  p.hatKills.lunatic=hatHunts.bunny[1];
  assert(craftHat(p,'bunny'));
  assert(!craftHat(p,'bunny'));
  assert(equipGear(p,'novice',1,'bunny','head'));
  assert.equal(p.feather,0);
  for(const [id,info] of Object.entries(equipment)) assert(exists(info.icon||id),id);
  for(const id of [...Object.keys(supplies),...Object.keys(pickups)]) assert(exists(id),id);
  assert.deepEqual(jobChoices,[2,4,6,8,10,12,14,16,18,20,20]);
  assert.deepEqual([.001,.002,.042].map(rollSkillRanks),[3,2,1]);
  assert.equal([1,4,5,10,94].map(levelPoints).join(','),'3,3,3,3,7');
  assert.equal(Array.from({length:98},(_,i)=>statCost(i+1)).reduce((a,b)=>a+b),628);
  assert.deepEqual([1,4,5,6,9,10,95,98,99].map(earnedPoints),[0,0,15,15,15,30,469,469,490]);
  for(const base of baseJobs) {
    profile.selected=base;
    start('town');
    selectCharacter(heirs(base)[0]);
    assert.equal(profile.selected,base);
    start('field');
    const first=signatures[base];
    assert.equal(hero.job,base);
    assert.equal(hero.skills[first],1);
    assert.equal(hero.offers,0);
    assert(enemies.length>=25 && enemies.length<=mobLimit()+3 && enemies.some(m=>dist(m,hero)>1300));
    assert.equal(run.chests.length,4);
    if(base==='thief')for(const j of ['thief','assassin','cross'])for(let d=0;d<8;d++){
      for(const action of ['idle','walk','attack','cast',...(j==='thief'?[]:['katar'])]){
        assert(spriteAtlas(j).clips[j][action+d].length);
      }
    }
    const agile=statsFor({...hero,powers:{...hero.powers,agi:30}},p);
    assert(agile.interval<hero.stats.interval && agile.speed===hero.stats.speed);
    hero.jobXp=jobXP(2,0);
    hero.xp=baseXP(6);
    progress();
    assert.equal(dialog,'level');
    assert.equal(hero.draftOptions.length,base==='novice'?2:4);
    assert.equal(hero.points,15);
    assert.equal(hero.offers,1);
    const offered=hero.draftOptions.join(),ranks=JSON.stringify(hero.draftRanks);
    showSkills();
    assert.equal(handleSkillMenu({spend:first}),false);
    assert.equal(hero.skills[first],1);
    back();
    assert.equal(dialog,'level');
    assert.equal(hero.draftOptions.join(),offered);
    assert.equal(JSON.stringify(hero.draftRanks),ranks);
    const short=base==='novice';
    if(short)assert.deepEqual([...hero.draftOptions].sort(),['nv_basic','nv_firstaid']);
    handleSkillMenu({draft:'reroll'});
    assert.equal(hero.charges.reroll,short?2:1);
    if(!short){
      assert.notEqual(hero.draftOptions.join(),offered);
      assert.equal(new Set(hero.draftOptions).size,4);
      const banned=hero.draftOptions.find(id=>!hero.skills[id]);
      handleSkillMenu({banish:banned});
      assert(hero.banned.has(banned));
      assert(!hero.draftOptions.includes(banned));
      assert.equal(hero.charges.banish,0);
      handleSkillMenu({learn:banned});
      assert.equal(hero.offers,1);
    }
    handleSkillMenu({learn:hero.draftOptions.find(id=>!hero.skills[id])});
    assert.equal(hero.offers,0);
    showStats();editStats('dex',1);applyStats();
    assert.equal(hero.points,13);
    const [gate]=promotionOptions(base);
    assert(!promotionOptions(base)[0].ready);
    hero.jobLevel=gate.job;
    recalculate();
    const owned=p.unlocked;
    p.unlocked=owned.filter(k=>k!==gate.to);
    assert(!promotionOptions(base)[0].ready);
    p.unlocked=owned;
    progress();
    assert.equal(dialog,'promotion');
    promote(gate.to);
    assert.equal(hero.job,gate.to);
    assert.equal(hero.jobLevel,1);
    assert.equal(hero.jobXp,0);
    assert.equal(hero.level,6);
    assert.equal(hero.skills[first],1);
    assert.equal(hero.skills[signatures[hero.job]],1);
    assert.equal(hero.offers,0);
    assert.equal(hero.charges.reroll,short?2:1);
    const banned=[...hero.banned][0];
    assert.equal(!!banned,!short);
    {
      hero.jobLevel=14;
      assert(!promotionOptions(hero.job).some(s=>s.ready));
      hero.jobLevel=15;
      progress();
      assert.equal(dialog,'promotion');
      promote();
      const final={novice:'hyper',sword:'lord',archer:'sniper',mage:'high',thief:'cross'}[base];
      assert.equal(hero.job,final);
      assert.equal(hero.jobLevel,1);
      assert.equal(hero.skills[signatures[final]],1);
      if(base!=='novice')for(let d=0;d<8;d++)for(const clip of ['attack','idle','walk','cast']){
        assert(spriteAtlas(final).clips[final][clip+d].length);
      }
    }
    hero.jobXp=jobXP(20,lineage(hero.job).length-1);
    hero.hp=1;
    progress();
    assert.equal(hero.offers,jobChoices.length);
    handleSkillMenu({draft:'skip'});
    assert.equal(hero.charges.skip,0);
    assert(hero.hp>1);
    handleSkillMenu({draft:'skip'});
    assert.equal(hero.offers,jobChoices.length-1);
    let safety=18;
    while(dialog==='level' && --safety){
      assert(!hero.draftOptions.includes(banned));
      const id=hero.draftOptions.find(k=>!hero.skills[k])||hero.draftOptions[0];
      handleSkillMenu({learn:id});
    }
    assert(safety>0);
    assert.equal(hero.offers,0);
    assert.equal(hero.jobLevel,20);
    if(base==='mage')assert.equal(hero.stats.weaponType,'rod');
    const active=hero.autoSkills[0];
    showSkills();
    handleSkillMenu({toggleSkill:active});
    assert(hero.disabledSkills[active]);
    handleSkillMenu({toggleSkill:active});
    assert(!hero.disabledSkills[active]);
    closeDialog();
    const target=spawn(1,0,70);
    target.hp=target.maxHp=1e6;
    enemies=[target];
    hero.invincible=60;
    hero.hp=Math.ceil(hero.maxHp*.23);
    for(let n=0;n<660;n++) {
      run.time+=.05;
      hero.sp=hero.maxSp;
      autoAttack(.05);
      if(n%20===0)drawField();
    }
    assert(Number.isFinite(target.hp) && target.hp<target.maxHp);
    start('field');
    assert.equal(hero.job,base);
    assert.equal(hero.jobLevel,1);
    console.log(base,'· puntos, firmas, habilidades y reinicio de oficio');
  }
  start('town');
  radio.mapZoom(-1);
  assert.equal(radio.zoom,1);
  radio.mapZoom(1);
  assert.equal(radio.zoom,1.25);
  assert(cityRadar(304,radio.zoom).every(n=>n>=0&&n<=304));
  profile.selected='mage';
  p.gear.rod.card='poison_spore';
  start('field');
  assert.equal(radio.zoom,1);
  for(let i=0;i<5;i++)radio.mapZoom(-1);
  assert.equal(radio.zoom,.6);
  for(let i=0;i<8;i++)radio.mapZoom(1);
  assert.equal(radio.zoom,2);
  radio.mapZoom(0);
  assert.equal(radio.zoom,1);
  {
    const marks=[];
    map.fill=map.fillRect=()=>marks.push(map.fillStyle);
    run.drops=['iron','potion','honey','badge','concentration','gear','card','far'].map((id,i)=>({
      id,kind:i===5?'gear':i===6?'card':'supply',color:id,x:hero.x+(i<5?200:2200),y:hero.y
    }));
    radarDrops(152,152/1200);
    for(const d of run.drops)assert.equal(marks.includes(d.id),d.id!=='far');
    run.drops=[];
    marks.length=0;
    radarDrops(152,152/1200);
    assert.equal(marks.length,0);
    delete map.fill;
    delete map.fillRect;
  }
  console.log('OK · zoom por entorno, botín cercano y equipo y cartas distantes');
  assert(hero.autoSkills.includes('tf_invenom'));
  p.gear.rod.card='poporing';
  recalculate();
  assert(!hero.autoSkills.includes('tf_invenom') && hero.autoSkills.includes('detox'));
  p.gear.rod.card=null;
  assert.equal(baseCost(limits.base),Infinity);
  assert.equal(jobCost('mage',limits.job),Infinity);
  const chest=run.chests.find(c=>c.kind==='mimic');
  hero.x=chest.x;hero.y=chest.y;
  checkTreasure();
  assert(enemies.some(m=>m.kind==='mimic'));
  assert.equal(run.opened,1);
  // Componentes del campo continuo con lienzos simulados y coordenadas alejadas.
  {
    const land=run.land;
    assert(land&&run.route==='campo');
    const origin=land.trees(-3200,-1800,3100,2900);
    assert(origin.length);
    const same=openMeadow(images.terrain,currentSector(),run.sector,run.landSeed);
    assert.deepEqual(origin,same.trees(-3200,-1800,3100,2900));
    const boxes=run.chests.length;
    for(const offset of [-46081,0,768,58992,-46081]){
      land.draw(ctx,offset,-offset,1884,1124);
      land.draw(map,offset,-offset,4000,4000,true);
      const [large,small]=land.counts();
      assert(large>0&&large<=12&&small>0&&small<=49);
    }
    assert.deepEqual(origin,land.trees(-3200,-1800,3100,2900));
    assert.equal(run.chests.length,boxes);
    hero.x=-42180;hero.y=36401;
    moveHero(0);follow(1);
    assert(hero.x<-42000&&hero.y>36000&&view.x<-42000&&view.y>34000);
    const mob=spawn(0,0,360,'poring');
    assert.equal(Math.round(dist(hero,mob)),360);
    collectLoot(mob,{items:['jelly'],soul:0,zeny:0});
    assert(dist(run.drops.at(-1),mob)<40);
    const quarry=run.quarry,where=[quarry.x,quarry.y],count=enemies.length;
    run.recycleAt=0;recyclePatrols();
    assert.equal(count,enemies.length);
    assert.deepEqual(where,[quarry.x,quarry.y]);
    assert(enemies.some(m=>dist(m,hero)>1100&&dist(m,hero)<1600));
    addChest('random',true);
    assert(dist(hero,run.chests.at(-1))<1400);
    openPortal(1);
    assert(dist(hero,run.portal)<170);
    console.log('OK · Prontera continua, coordenadas negativas, caché, patrullas, cofres, botín y portal');
  }
  for(const id of Object.keys(regions)) {
    start('town');
    mapId=id;
    for(const mode of Object.keys(modes)) {
      modeId=mode;
      start('field');
      handleSkillMenu({learn:hero.draftOptions[0]});
      const regular=regions[id].mobs[0];
      const first=spawn(0,0,320,regular);
      const initial=first.hp;
      for(let stage=1;stage<=4;stage++) {
        run.time=run.sectorStart+sectorLength()-.01;
        hero.invincible=10;
        update(.02);
        while(dialog==='level') handleSkillMenu({learn:hero.draftOptions[0]});
        assert.equal(run.boss.kind,itinerary(id)[stage-1]);
        assert.equal(mapId,id);
        assert.equal(run.sector,stage-1);
        assert(currentSector().code.startsWith(regions[id].prefix+'_fild'));
        assert.equal(currentSector().boss,run.boss.kind);
        if(stage>1||regions[id].prefix==='moc'||regions[id].prefix==='gef'){
          if(regions[id].openFields)assert(run.land&&!run.background);
          else assert(run.background&&run.background.width===3168);
          const ground=terrainAtlas.grounds[currentSector().code];
          assert(ground.connected>=80);
          assert.equal(ground.grid.length,terrainAtlas.cols*terrainAtlas.rows);
          const surface={getContext:()=>ctx};
          assert.equal(paintSector(surface,{},currentSector()),surface);
          assert.equal(surface.width,3168);
        }
        const boss=run.boss;
        for(const skill of enemyCycles[boss.kind]){
          markGround(boss,skill);
          updateMarks(.02);
          drawThreats();
          updateMarks(2.1);
          assert(Number.isFinite(hero.hp));
        }
        damageMob(boss,1e6,0,true);
        assert.equal(run.cleared,stage);
        if(stage<4){
          assert(run.portal);
          drawPortal();
          assert(dist(hero,run.portal)>54);
          assert(!currentSector().trees.some(([x,y])=>Math.hypot(x-run.portal.x,y-run.portal.y)<100));
          const order=run.order;
          run.time+=45;
          fieldWaves(.04);
          assert.equal(run.order,order);
          assert.equal(run.sector,stage-1);
          assert.equal(sectorTime(),sectorLength());
          while(dialog==='level')handleSkillMenu({learn:hero.draftOptions[0]});
          if(dialog==='promotion')back();
          useWarp();
          assert.equal(sectorTime(),0);
          assert.equal(run.sector,stage);
          assert.equal(run.portal,null);
          assert.equal(mapId,id);
          assert.equal(run.chests.length,4);
          crossMap();
          assert.equal(run.sector,stage);
          while(dialog==='level')handleSkillMenu({learn:hero.draftOptions[0]});
          if(dialog==='promotion')back();
        }else{
          assert.equal(run.portal,null);
          assert(spawn(0,0,320,regular).hp>initial);
          update(.02);
          assert.equal(dialog,'tally');
          showSummary();
          assert.equal(dialog,'end');
        }
      }
    }
  }
  start('field');
  hero.invincible=10;
  run.time=run.duration*.25;
  update(.02);
  const waiting=run.boss;
  run.time=run.duration*.50;
  update(.02);
  assert.equal(run.stage,1);
  assert.equal(run.boss,waiting);
  assert.equal(run.sector,0);
  for (const id of Object.keys(monsters)) {
    for(let d=0;d<8;d++)assert(spriteAtlas(id).clips[id]['attack'+d]?.length);
    const loot=rollLoot({kind:id},()=>0);
    assert.equal(loot.card,id);
    assert.equal(loot.soul,1);
  }
  // La misma sesión de prueba permite comparar tiempos sin depender de la GPU.
  for(const [id,m] of Object.entries(enemyBook)){
    assert(m.speed>0 && m.windup>0 && m.recovery>0 && m.windup+m.recovery<m.delay,id);
  }
  assert(enemyBook.fabre.speed<enemyBook.poring.speed&&enemyBook.poring.speed<enemyBook.lunatic.speed);
  assert(enemyBook.hornet.speed>hero.stats.speed);
  // Las dos reservas de Archer se heredan por separado, sin sustituir el arco de Hunter.
  start('town');
  const oldBow=activeGear(profile,'hunter').weapon;
  for(const id of ['bard','dancer']){
    const weapon=guildQuests[id].weapon;
    assert(equipGear(profile,id,1,storeEquipment(profile,weapon),'weapon',true));
    assert(!fitsJob(equipment[weapon],'hunter'));
  }
  assert.equal(activeGear(profile,'hunter').weapon,oldBow);
  assert(!fitsJob(equipment.violin,'gypsy')&&!fitsJob(equipment.whip,'clown'));
  assert.deepEqual(heirs('archer'),['hunter','bard','dancer']);
  for(const [job,last,type] of [['bard','clown','instrument'],['dancer','gypsy','whip']]){
    profile.selected='archer';start('field');
    hero.jobLevel=15;progress();
    assert.equal(dialog,'promotion');
    assert.equal(promotionOptions('archer').filter(o=>o.ready).length,3);
    promote(job);
    assert.equal(hero.job,job);
    assert.equal(hero.stats.weaponType,type);
    assert.equal(hero.skills[signatures[job]],1);
    assert.equal(!!meleeArc(hero),type==='whip');
    const power=hero.stats.power;
    hero.powers.dex+=10;recalculate();
    assert(hero.stats.power>power);
    const song=jobs[job].aura,initial=hero.stats;
    assert.equal(hero.skills[song],1);
    assert(skillHUD().includes('data-auto="'+song+'"'));
    enemies=[];hero.sp=10;
    updateSkills(.01);
    assert.equal(hero.sp,7);
    assert.equal(hero.auras[song],1);
    if(job==='bard'){
      assert(hero.stats.cast<initial.cast);
      assert(hero.stats.physicalCDR>initial.physicalCDR&&hero.stats.magicCDR>initial.magicCDR);
    }else assert(hero.stats.crit>initial.crit);
    const partner={x:hero.x+auraRadius,y:hero.y,hp:50,skills:{[song]:3},performing:{[song]:run.time+3}};
    assert.equal(auraRanksFor(hero,[partner,hero],run.time)[song],3);
    partner.x++;
    assert.equal(auraRanksFor(hero,[hero,partner],run.time)[song],1);
    partner.x--;partner.hp=0;
    assert.deepEqual(auraRanksFor(hero,[partner],run.time),{});
    dialog='skills';handleSkillMenu({toggleSkill:song});
    assert(!hero.auras[song]);
    handleSkillMenu({toggleSkill:song});
    assert.equal(hero.auras[song],1);
    closeDialog();
    run.time+=2.99;updateSkills(.01);assert.equal(hero.sp,7);
    hero.sp=0;run.time+=.02;updateSkills(.01);
    assert(!hero.auras[song]);
    hero.sp=5;updateSkills(.01);
    assert.equal(hero.sp,2);
    assert.equal(hero.auras[song],1);
    hero.jobLevel=15;progress();promote(last);
    assert.equal(hero.job,last);
    assert.equal(hero.skills.cg_arrowvulcan,1);
    assert.equal(hero.stats.weaponType,type);
    assert.equal(hero.skills.ac_double,1);
    assert.equal(hero.auras[song],1);
    if(job==='bard')Object.assign(hero.skills,{ba_appleidun:2,ba_assassincross:2,bd_drumbattlefield:1});
    else Object.assign(hero.skills,{dc_serviceforyou:2,dc_humming:2,cg_hermode:1});
    recalculate();
    const beforeSongs=hero.stats;
    updateSkills(.01);
    assert.equal(Object.keys(hero.auras).length,4);
    assert(hero.stats.auraGuard<1);
    if(job==='bard'){
      assert(hero.stats.recovery>beforeSongs.recovery&&hero.stats.interval<beforeSongs.interval);
      assert(hero.stats.power>beforeSongs.power);
    }else{
      assert(hero.stats.hit>beforeSongs.hit&&hero.stats.regen>beforeSongs.regen);
      assert.equal(hero.stats.spDiscount,.2);
    }
    start('town');
  }
  console.log('OK · rutas de Archer, equipo, auras, SP, radio de grupo y prioridad por rango');
  // Una reserva de escudo no debe desarmar a Warrior ni activar técnicas sin escudo.
  const shield=storeEquipment(profile,'crossguard');
  assert(equipGear(profile,'crusader',1,shield,'shield',true));
  assert(!fitsJob(equipment.crossguard,'knight'));
  const knife=storeEquipment(profile,'damascus');
  assert(equipGear(profile,'rogue',1,knife,'weapon',true));
  assert(!fitsJob(equipment.damascus,'cross'));
  for(const [base,branch,last] of [['sword','crusader','paladin'],['thief','rogue','stalker']]){
    profile.selected=base;
    start('field');
    hero.jobLevel=15;progress();
    assert(promotionOptions(base).some(s=>s.ready&&s.to===branch));
    promote(branch);
    assert.equal(hero.job,branch);
    assert.equal(hero.skills[signatures[branch]],1);
    assert.equal(hero.stats.shield,base==='sword');
    hero.jobLevel=15;progress();promote(last);
    assert.equal(hero.job,last);
    assert.equal(hero.skills[signatures[last]],1);
    if(last==='paladin'){
      hero.skills.pa_sacrifice=1;recalculate();
      enemies=[];spawn(0,0,43,'poring');
      hero.hp=1;manualSkill();assert.equal(hero.hp,1);
      hero.hp=hero.maxHp;manualSkill();assert.equal(hero.hp,hero.maxHp-Math.ceil(hero.maxHp*.08));
      delete profile.loadouts.crusader.shield;
      delete hero.skills.pa_shieldchain;
      recalculate();grantSignature();
      assert(!hero.stats.shield&&hero.skills.pa_pressure&&!hero.skills.pa_shieldchain);
      profile.loadouts.crusader.shield=shield;
    }else{
      hero.skills.rg_plagiarism=2;hero.skills.st_preserve=1;recalculate();
      skillGuard(10,null,true,'water');skillGuard(10,null,true,'neutral');
      assert.equal(hero.imprint,'water');
      enemies=[];const victim=spawn(0,0,60,'poring');
      hero.skills.tf_double=0;
      for(let n=0;n<3;n++)skillOnBasic(victim);
      assert(hero.strikes.some(event=>event.element==='water'));
    }
    start('town');
  }
  console.log('OK · Crusader, Paladin, Rogue y Stalker, escudo, sacrificio y copia');
  for(const [job,id,r,hits] of [
    ['crusader','cr_holycross',1,2],['crusader','cr_grandcross',3,3],['paladin','pa_shieldchain',3,5],
    ['rogue','rg_backstap',1,1],['stalker','rg_backstap',5,1],
    ['bard','ba_musicalstrike',1,1],['bard','ba_dissonance',4,6],
    ['dancer','dc_throwarrow',1,1],['dancer','dc_uglydance',3,5],
    ['clown','cg_arrowvulcan',1,9],['gypsy','cg_arrowvulcan',5,9],
    ['assassin','as_sonicblow',1,8],['cross','asc_breaker',1,2],['cross','asc_meteorassault',1,3],
    ['lord','lk_spiralpierce',1,5],['sniper','sn_falconassault',1,5],['high','hw_napalmvulcan',1,3],
    ['archer','ac_double',1,2],['wizard','wz_jupitel',5,7],
    ['mage','mg_lightningbolt',4,5],['mage','mg_coldbolt',2,3],['mage','mg_firebolt',3,4],
    ['knight','kn_bowlingbash',1,2],['hunter','ht_blitzbeat',5,5],
    ['wizard','wz_meteorstorm',2,5],
    ...[1,2,3,4,5].map(n=>['wizard','wz_stormgust',n,n])
  ]){
    start('town');profile.selected=jobs[job].family;mapId='campo';start('field');
    closeDialog();hero.job=job;hero.skills={[id]:r};recalculate();
    hero.sp=hero.maxSp;
    enemies=[];
    const target=spawn(0,0,55,'poring');
    target.hp=target.maxHp=100000;
    target.flee=-100;
    const ticks=[];
    let previous=target.hp;
    for(let step=0;step<380;step++){
      run.time+=.01;
      updateSkills(.01);
      if(target.hp!==previous)ticks.push(step);
      previous=target.hp;
      if(hero.skillReady[id])hero.disabledSkills[id]=true;
    }
    assert.equal(ticks.length,hits,id+' '+r);
    assert(ticks.every((t,i)=>!i||t-ticks[i-1]>=12),id);
    assert.equal(hero.strikes.length,0);
    assert(hero.sp>=0 && hero.sp<hero.maxSp);
  }
  hero.attack=null;hero.skills={mg_lightningbolt:5};hero.sp=hero.maxSp;recalculate();
  for(let i=0;i<200&&!hero.strikes.length;i++){run.time+=.01;updateSkills(.01);}
  assert.equal(hero.strikes.length,5);
  const victim=enemies[0];
  victim.hp=1;
  hero.disabledSkills.mg_lightningbolt=true;
  for(let i=0;i<120;i++){run.time+=.01;updateSkills(.01);}
  assert.equal(run.kills,1);
  hero.strikes.push({at:run.time+1,perform:()=>assert.fail('Golpe fuera de mapa')});
  openPortal(1);crossMap();assert.equal(hero.strikes.length,0);
  assert.deepEqual(lineage('hyper'),['novice','super','hyper']);
  assert.deepEqual(descendants('novice'),['super','hyper']);
  assert(gates.wizard && !heirs('sword').includes('wizard'));
  // Las acciones manuales interrumpen el lanzamiento antes de cobrar SP.
  start('town');profile.selected='novice';start('field');
  hero.skills.nv_trickdead=1;recalculate();
  hero.cast={skill:{id:'nv_firstaid'},left:.6};
  const beforeF=hero.sp;
  manualSkill();
  assert.equal(hero.cast,null);
  assert.equal(hero.sp,beforeF-5);
  assert.equal(hero.invincible,1.5);
  manualSkill();assert.equal(hero.sp,beforeF-5);
  start('town');profile.selected='sword';start('field');
  hero.job='lord';hero.skills={lk_berserk:1,lk_aurablade:1};recalculate();
  hero.hp=37;
  const normal=hero.stats.interval;
  manualSkill();
  assert(berserk()&&hero.stats.interval<normal);
  takeDrop({kind:'supply',id:'potion'},true);
  assert.equal(hero.hp,37);
  for(let tick=1;tick<6;tick++){run.time=tick;updateSkills(1)}
  assert(!hero.skillReady.lk_aurablade);
  run.time=6;updateSkills(1);
  assert.equal(hero.hp,37-6*Math.ceil(hero.maxHp*.02));
  assert(!berserk());
  const injured=hero.hp;
  takeDrop({kind:'supply',id:'potion'},true);
  assert(hero.hp>injured);
  start('town');profile.selected='mage';start('field');
  hero.job='high';hero.skills={hw_magicpower:1,wz_stormgust:1};recalculate();
  enemies=[];spawn(0,0,61,'poring');
  updateSkills(.05);
  assert.equal(hero.amplify,1.25);
  hero.attack=null;updateSkills(.05);updateSkills(2);
  assert.equal(hero.amplify,0);
  assert.equal(hero.fields[0].magic,hero.stats.magic*1.25);
  for(const id of ['sword','archer','mage','thief']){
    const [second,third]=descendants(id);
    assert.equal(jobs[third].from,second);
    assert(exists(signatures[third]));
    assert(!possibleJobs({unlocked:['novice',id]}).includes(third));
    assert(!possibleJobs({unlocked:['novice',id,second]}).includes(third));
  }
  assert(exists('advanced'));
  // Ver un monstruo revela lo común. Los premios especiales se anotan al recoger.
  {
    const saved=profile;
    profile=initRoster(emptyProfile());
    const kind='sand_man',piece='weeder',material=rewards[kind].special;
    assert.equal(bestiaryLoot(profile,kind),'???');
    assert(!modelRevealed(profile,piece));
    assert(modelRevealed(profile,'bluewings'));
    assert.equal(encounterName('mimic'),'???');
    profile.bestiary[kind]=true;
    const hints=bestiaryLoot(profile,kind);
    assert(hints.includes(supplies[rewards[kind].misc].name));
    assert(hints.includes('???')&&!hints.includes(equipment[piece].name));
    assert(!hints.includes(supplies[material].name));
    storeEquipment(profile,piece,'kafra');
    assert(modelRevealed(profile,piece));
    const legacy=JSON.parse(JSON.stringify(profile));
    delete legacy.finds;
    delete legacy.collection;
    const migrated=loadProfile(legacy);
    assert(modelRevealed(migrated,piece)&&!identifiedDrop(migrated,kind,piece));
    assert(!identifiedDrop(profile,kind,piece));
    collectLoot({kind,x:500,y:500,route:'morroc'},{zeny:0,soul:0,items:[material],gear:piece});
    assert(!identifiedDrop(profile,kind,material));
    for(const drop of run.drops.filter(d=>d.source===kind))takeDrop(drop,true);
    const loaded=loadProfile(JSON.parse(JSON.stringify(profile)));
    assert(identifiedDrop(loaded,kind,piece)&&identifiedDrop(loaded,kind,material));
    assert(!identifiedDrop(loaded,'vagabond_wolf',piece));
    assert(bestiaryLoot(loaded,kind).includes(equipment[piece].name));
    profile=saved;
  }
  console.log('OK · Lord Knight, Sniper, High Wizard, sellos, acciones manuales y amplificación');
  // Cuenta nueva, misiones de clase y entregas del gremio.
  start('town');
  profile=initRoster(emptyProfile());
  assert(!possibleJobs(profile).includes('super'));
  start('field');
  run.time=300;
  const firstMvp=spawn(1,0,55);
  damageMob(firstMvp,1e6,0,true);
  assert(!('vouchers' in profile));
  assert.equal(characterLevel(profile,'sword'),2);
  assert.equal(characterLevel(profile,'archer'),1);
  assert.equal(gearLevel(profile,'sword'),1);
  start('town');
  assert.equal(gearLevel(profile,'sword'),2);
  guildMenu();
  completeQuest('archer');
  assert(!profile.unlocked.includes('archer'));
  for(const id of ['archer','mage','novice']){
    profile.baseProgress[id]=baseQuests[id].goal;
    completeQuest(id);
    completeQuest(id);
    assert.equal(profile.unlocked.filter(job=>job===id).length,1);
    assert(profile.loadouts[id].weapon);
  }
  assert(!profile.unlocked.includes('super'));
  profile.selected='novice';
  guildMenu();
  completeQuest('super');
  assert(!profile.unlocked.includes('super'));
  profile.jobPeak.novice=guildQuests.super.job;
  Object.assign(profile,guildQuests.super.items);
  profile.jelly=1;
  profile.storage.jelly=guildQuests.super.items.jelly-1;
  completeQuest('super');
  assert.equal(profile.storage.jelly,0);
  assert.equal(profile.jelly,0);
  assert(profile.unlocked.includes('super'));
  completeQuest('super');
  assert.equal(profile.unlocked.filter(id=>id==='super').length,1);
  const oldBag=loadProfile({potion:2,storage:{honey:1}});
  assert.equal(oldBag.zeny,49);
  assert.equal(loadProfile(oldBag).zeny,49);
  profile.iron=200;
  receive(profile,'iron',100000);
  assert.equal(inventorySlots('misc').find(s=>s.id==='iron').count,100200);
  profile.iron=0;
  start('field');
  hero.xp=baseXP(99);
  hero.jobXp=jobXP(20,0);
  progress();
  assert.equal(hero.level,99);
  assert.equal(hero.jobLevel,20);
  assert.equal(hero.points,490);
  assert.equal(remainingPoints(hero.powers,99),hero.points);
  assert.equal(hero.offers,11);
  for(let i=0;i<11;i++){
    assert.equal(dialog,'level');
    handleSkillMenu({learn:hero.draftOptions.find(id=>!hero.skills[id])||hero.draftOptions[0]});
  }
  assert.deepEqual(Object.keys(hero.skills).sort(),['nv_basic','nv_firstaid']);
  assert(hero.stats.stats.vit>=hero.powers.vit+2*hero.skills.nv_basic);
  assert.equal(dialog,'promotion');
  back();
  if(dialog==='level')back();
  showSkills();
  showPromotion();
  promote();
  assert.equal(hero.jobLevel,1);
  assert.equal(hero.offers,0);
  assert.equal(hero.level,99);
  assert(hero.skills.al_heal>=1);
  assert(hero.skills.nv_basic>=1);
  assert.equal(profile.jobPeak.novice,20);
  assert.equal(initRoster(loadProfile(JSON.parse(JSON.stringify(profile)))).jobPeak.novice,20);
  gainCharacterXP(characterXP(100));
  assert.equal(characterLevel(profile,'novice'),100);
  assert.equal(characterLevel(profile,'super'),100);
  assert.equal(characterLevel(profile,'sword'),2);
  assert.equal(hero.offers,0);
  start('town');
  profile=initRoster({...emptyProfile(),selected:'thief',unlocked:['thief','novice']});
  start('field');
  hero.powers.luck=luckyDraft;
  hero.jobXp=jobXP(2,0);
  progress();
  assert.equal(hero.draftOptions.length,5);
  handleSkillMenu({draft:'reroll'});
  assert.equal(new Set(hero.draftOptions).size,5);
  start('town');
  profile.soul=200;
  roster();
  buyTalent('reroll');
  assert.equal(profile.soul,200);
  kafraMenu();
  upgradesMenu();
  buyTalent('reroll');buyTalent('reroll');buyTalent('reroll');buyTalent('banish');
  assert.equal(profile.soul,20);
  profile=initRoster(loadProfile(JSON.parse(JSON.stringify(profile))));
  start('field');
  assert.deepEqual(hero.charges,{reroll:4,banish:1,skip:1});
  const enemy={kind:'poring',x:hero.x+360,y:hero.y,route:'payon'};
  const loot={card:'poring',gear:'bow',items:['potion'],zeny:30,soul:1,iron:1,ore:1};
  collectLoot(enemy,loot);
  assert.equal(profile.zeny,30);
  assert.equal(profile.soul,21);
  assert.equal(run.drops.length,5);
  assert.equal(profile.potion,undefined);
  assert.equal(profile.cards.poring,undefined);
  assert.equal(profile.gear.bow,undefined);
  run.time=1;updateDrops();
  assert.equal(run.drops.length,5);
  hero.hp=1;
  hero.x=enemy.x;updateDrops();updateDrops();
  assert.equal(profile.gear.bow.origin,'payon');
  assert.equal(profile.cards.poring,1);
  assert.equal(profile.potion,undefined);
  assert.equal(run.drops.length,0);
  assert.equal(profile.ore,1);
  assert.equal(hero.hp,1+Math.ceil(hero.maxHp*.2));
  hero.hp=1;hero.sp=0;
  takeDrop({kind:'supply',id:'honey'},true);
  assert.equal(hero.hp,26);
  assert.equal(hero.sp,16);
  assert.equal(profile.honey,undefined);
  collectLoot(enemy,loot);
  openPortal(1);crossMap();
  assert.equal(profile.cards.poring,2);
  assert.equal(run.loot.gear.length,2);
  assert.equal(profile.potion,undefined);
  collectLoot({...enemy,king:true},loot);
  finish(true);
  assert.equal(profile.potion,undefined);
  assert.equal(profile.cards.poring,3);
  start('field');collectLoot(enemy,loot);finish(false);
  assert.equal(profile.cards.poring,3);
  start('town');profile.selected='novice';start('field');
  hero.jobXp=jobXP(3,0);
  progress();
  assert.equal(hero.offers,1);
  const pick='nv_firstaid';
  hero.draftRanks[pick]=3;
  chooseSkill();
  assert($('dialog').innerHTML.includes('data-gain="3"'));
  handleSkillMenu({learn:pick});
  assert.equal(hero.skills[pick],3);
  // La rama se abre en ciudad y el katar solo entra al ascender.
  start('town');
  profile.jobPeak.thief=guildQuests.assassin.job;
  Object.assign(profile,guildQuests.assassin.items);
  guildMenu();completeQuest('assassin');
  const katarUid=profile.loadouts.assassin.weapon;
  assert.equal(profile.gear[katarUid].id,'katar');
  assert.equal(activeGear(profile,'thief').weapon,'knife');
  assert(!fitsJob(equipment.katar,'thief')&&twoHanded(equipment.katar));
  profile.jobPeak.assassin=guildQuests.cross.job;Object.assign(profile,guildQuests.cross.items);
  completeQuest('cross');
  profile=initRoster(loadProfile(JSON.parse(JSON.stringify(profile))));
  assert.equal(activeGear(profile,'cross').weapon,katarUid);
  assert.deepEqual(lineage('cross'),['thief','assassin','cross']);
  assert.equal(Object.keys(elements).length,10);
  for(const [id] of Object.entries(monsters)){
    assert(Object.keys(habitats(id)).length,id+' sin ubicación');
    assert(elements[mobElements[id]],id);
    assert(cardTable[id]&&rewards[id]&&enemyBook[id]);
    const atlas=spriteAtlas(id);
    const clips=atlas.clips[id];
    for(let face=0;face<8;face++){
      assert((clips['idle'+face]||clips.idle)?.length,id+' idle '+face);
      for(const act of ['walk','hit'])assert(clips[act+face]?.length,id+' '+act+' '+face);
    }
  }
  for(const id of Object.keys(elements))assert.equal(elementChart[id].length,10);
  assert.equal(elementRate('poison','undead'),0);
  assert.equal(elementRate('holy','undead'),1.5);
  assert.equal(elementRate('wind','water'),1.75);
  assert.equal(elementRate('fire','water'),.5);
  for(const card of armorCards){
    const element=pieceElement({id:'knife',card});
    for(const region of Object.values(regions))for(const sector of region.sectors){
      assert(elementRate(element,mobElements[sector.boss])>0,card+' contra '+sector.boss);
    }
  }
  for(const route of Object.keys(regions)){
    start('town');profile.selected='thief';mapId=route;
    start('field');
    assert(regions[route].mobs.length>=7);
    for(let sector=0;sector<4;sector++){
      const m=run.quarry;
      const startX=hero.x,startY=hero.y;
      for(const [x,y] of currentSector().trees){
        assert(Math.hypot(startX-x,startY-y)>45,currentSector().code+' llegada bloqueada');
        hero.x=x;hero.y=y;
        moveHero(0);
        assert(Math.hypot(hero.x-x,hero.y-y)>=44.99,currentSector().code+' obstáculo sin colisión');
      }
      hero.x=startX;hero.y=startY;
      assert.equal(m.kind,regions[route].hunt.leader);
      assert(!m.king&&!run.boss&&m.huntLeader);
      assert.equal(enemies.filter(e=>e.hunt===m.hunt&&dist(e,m)<90).length,5);
      // En Payon el primer lobo visible usaba idleN aunque solo tenía idle.
      hero.x=m.x+(m.x<1584?470:-470);hero.y=m.y;
      follow(1);
      for(const guard of enemies.filter(e=>e.hunt===m.hunt)){
        for(let face=0;face<8;face++){
          guard.face=face;
          drawEnemy(guard);
        }
      }
      const x=m.x,y=m.y;
      moveEnemies(.05);
      assert.equal(m.x,x);assert.equal(m.y,y);
      hero.x=x+175;hero.y=y;moveEnemies(.05);
      assert(m.hunt.awake);
      m.nextSkill=0;pickEnemySkill(m,dist(m,hero));assert(m.cast);
      damageMob(m,1e6,0,true);
      assert.equal(run.cleared,0);assert(!run.boss&&!run.portal);
      if(!run.drops.some(d=>d.kind==='gear'))collectLoot(m,rollLoot(m,()=>0));
      const piece=run.drops.find(d=>d.kind==='gear');
      assert.equal(piece.route,route);
      const before=new Set(Object.keys(profile.gear));
      takeDrop(piece,true);
      run.drops.splice(run.drops.indexOf(piece),1);
      const uid=Object.keys(profile.gear).find(id=>!before.has(id));
      assert.equal(profile.gear[uid].origin,route);
      assert.equal(profile.gear[uid].grade,route==='campo'?0:1);
      if(route!=='campo')assert(itemLabel(uid).includes(regions[route].origin));
      assert(run.drops.some(d=>d.id==='badge')&&run.drops.some(d=>d.id==='concentration'));
      if(sector<3){openPortal(sector+1);crossMap()}
    }
    const speed=hero.stats.speed,delay=hero.stats.interval;
    enemies=[];
    takeDrop({kind:'supply',id:'badge'});
    takeDrop({kind:'supply',id:'concentration'});
    assert.equal(hero.stats.speed,speed*1.25);
    assert.equal(hero.stats.interval,delay*.9);
    run.time+=10;takeDrop({kind:'supply',id:'badge'});
    assert.equal(hero.stats.speed,speed*1.25);
    run.time+=19;updateSkills(.05);assert(hero.stats.speed>speed);
    run.time+=1;updateSkills(.05);assert.equal(hero.stats.speed,speed);assert.equal(hero.stats.interval,delay);
  }
  // Las ráfagas y las zonas conservan la propiedad después de que termine el cast.
  start('town');profile.selected='mage';
  profile.unlocked.push('mage');ensureEquipment(profile);
  profile.gear.rod.card='hornet';
  profile.gear[profile.starters.mage].card='poring';
  start('field');
  assert.equal(hero.stats.armorElement,'water');assert.equal(hero.stats.weaponElement,'wind');
  enemies=[];
  const d=spawn(0,0,50,'poring');
  d.flee=-100;d.hp=d.maxHp=5000;d.def=d.mdef=0;
  hero.stats.magic=hero.stats.magicLow=hero.stats.power=hero.stats.powerLow=100;hero.stats.crit=0;
  damageMob(d,100,0,false,false);
  assert.equal(d.hp,4825);
  damageMob(d,100,0,true,true,false,'fire');
  assert.equal(d.hp,4775);
  hero.skills={mg_firebolt:1};syncSkills();
  for(let i=0;i<200;i++){run.time+=.01;updateSkills(.01)}
  assert.equal(d.hp,4775-2*Math.round(.5*105));
  hero.attack=null;hero.skills={mg_firewall:1};syncSkills();
  for(let i=0;i<320;i++){run.time+=.01;updateSkills(.01)}
  assert.equal(d.hp,4775-2*Math.round(.5*105)-4*Math.round(.5*65));
  const hp=hero.hp;
  hero.invincible=0;hero.stats.mdef=0;hero.stats.stats.int=0;
  hurt(20,d,true,true,'water');
  assert.equal(hero.hp,hp-5);
  hero.invincible=0;hurt(20,d,true,true,'wind');
  assert.equal(hero.hp,hp-40);
  console.log('OK · cacerías, escoltas, katar, potenciadores y daño elemental');
  const store=new Map([[legacyKey,'old'],['prontera-best','90'],['prontera-player','music'],['prontera-muted','1']]);
  localStorage.removeItem=k=>store.delete(k);
  localStorage.setItem=(k,v)=>store.set(k,v);
  resetProgress();
  assert.equal(profile.cards.poring,3);
  dialog='music';confirmReset();
  assert.equal(dialog,'reset');
  resetProgress();
  assert.equal(zone,'town');
  assert.deepEqual(profile.unlocked,['sword','knight']);
  assert.equal(profile.selected,'sword');
  assert.equal(profile.cards.poring,undefined);
  assert.equal(JSON.parse(store.get(saveKey)).zeny,0);
  assert(!store.has(legacyKey)&&!store.has('prontera-best'));
  assert.equal(store.get('prontera-player'),'music');
  assert.equal(store.get('prontera-muted'),'1');
  console.log('OK · bloques de Base, elecciones y exclusiones, mejoras, botín en suelo, pociones y recuperación');
  assert.equal(playlist.length,new Set(playlist.map(t=>t.file)).size);
  assert(playlist.some(t=>t.file==='08.mp3'&&t.title==='Theme of Prontera'));
  console.log('OK · v2, misiones de clase, CL 100, Base 99, Job 20 y lista musical');
  console.log('OK · impactos por rango, intervalos, baja única, cambio de mapa y linajes');
  console.log('OK · progreso, mochila, herrero, 5 líneas, '+Object.keys(monsters).length+' monstruos, '+Object.keys(regions).length+' mapas y 2 modos');
}
function checkBars(){
  let stored,clicked=-1;
  const bar=()=>({
    offsetWidth:100,offsetHeight:40,dataset:{},classList:{toggle:noop},
    style:{setProperty(k,v){this[k]=v},removeProperty(k){delete this[k]}},
    grip:{setPointerCapture:noop},querySelector(){return this.grip},
    getBoundingClientRect:()=>({left:0,top:0})
  });
  function setup(){
    const nodes={shortcuts:bar(),skillDock:bar(),barKeys:{},barSide:{},barReset:{},
      skills:{querySelectorAll:()=>Array.from({length:9},(_,i)=>({click:()=>clicked=i}))}};
    const ctx={$:id=>nodes[id],window:{addEventListener:noop},innerWidth:1200,innerHeight:800,
      zone:'field',dialog:'',localStorage:{getItem:()=>stored,setItem:(_,v)=>stored=v},
      skillHUD:()=>'',updateSkillHUD:noop};
    const bars=vm.runInNewContext(read('bars.js')+'\nhudBars',ctx);
    bars.mount();bars.options();
    return {nodes,bars,ctx};
  }
  const {nodes,bars,ctx}=setup();
  const press=(code,extra={})=>bars.shortcut({code,preventDefault:noop,...extra});
  assert(press('Digit1'));assert.equal(clicked,0);
  assert(press('Numpad9'));assert.equal(clicked,8);
  ctx.dialog='level';assert(!press('Digit2'));ctx.dialog='';
  assert(!press('Digit2',{ctrlKey:true}));
  nodes.barKeys.value='function';nodes.barKeys.onchange();
  assert(!press('Digit1'));assert(press('F5',{repeat:true}));assert.equal(clicked,8);
  assert(press('F5'));assert.equal(clicked,4);
  nodes.barSide.value='top';nodes.barSide.onchange();
  assert.equal(nodes.skillDock.dataset.dock,'top');
  for(const {grip} of [nodes.skillDock,nodes.shortcuts]){
    grip.onpointerdown({button:0,pointerId:1,clientX:0,clientY:0,preventDefault:noop});
    grip.onpointermove({pointerId:1,clientX:1600,clientY:1600});
    grip.onlostpointercapture({pointerId:1});
  }
  const again=setup();
  assert.equal(again.bars.label(4),'F5');
  assert.equal(again.nodes.barSide.value,'free');
  assert.equal(again.nodes.shortcuts.style['--bar-x'],'1096px');
  again.ctx.zone='town';again.ctx.innerWidth=640;again.bars.layout();
  assert.equal(again.nodes.shortcuts.style['--bar-x'],undefined);
  assert.equal(again.nodes.skillDock.style['--bar-x'],'536px');
  again.nodes.barReset.onclick();
  assert.deepEqual(JSON.parse(stored).positions,{});
  console.log('OK · atajos, menús, arrastre, recarga, cambio de tamaño y restauración de barras');
}
module.exports=env;
if(require.main===module){
  checkBars();
  vm.runInContext('('+checks.toString()+')()',env,{filename:'checks'});
}
