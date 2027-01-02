'use strict';

// Ejecutar con node Survivors/tests.cjs. El perfil y el reloj son de prueba.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const read = name=>fs.readFileSync(path.join(__dirname,name),'utf8');
const noop=()=>{};
const canvas=new Proxy({canvas:{width:208}},{
  get:(obj,key)=>obj[key]|| (key==='createRadialGradient'?()=>({addColorStop:noop}):noop)
});
const node={dataset:{},children:[],getContext:()=>canvas,style:{},classList:{toggle:noop},firstElementChild:{style:{}},
  addEventListener:noop,setAttribute:noop,querySelectorAll:()=>[],focus:noop,replaceChildren:noop};
node.querySelector=()=>node;
const env=vm.createContext({
  assert,console,structuredClone,innerWidth:1200,innerHeight:800,window:node,
  document:{...node,getElementById:()=>node,createElement:()=>({...node})},localStorage:{setItem:noop,getItem:()=>null},
  exists:name=>fs.existsSync(path.join(__dirname,'assets',name+'.png'))
});
for (const [,file] of read('index.html').matchAll(/script defer src="(.+?)"/g)) {
  const code=read(file);
  vm.runInContext(file==='game.js'?code.slice(0,code.indexOf('init().catch')):file==='skills.js'?
    code.replace('function grantSignature(){','globalThis.lab={book,paths,rank,release,tickFields,tickStrikes,castTime,weaponNeeded,targetFor,canLearn:id=>canLearn(id)};function grantSignature(){'):code,env,{filename:file});
}

function checks() {
  ready=muted=true;
  function visitNpc(id){
    closeDialog();
    const npc=townServices.find(n=>n.id===id);
    const {x,y}=cityPath(hero,npc,true).at(-1);
    hero.x=x;hero.y=y;
    speak(npc);
    assert.equal(dialog,id);
  }
  let seed=31;
  Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  images.terrain={};
  for (const name of ['campo','payon','prontera']) images[name]={width:3168,height:2484};
  assert.deepEqual(profile.unlocked,['sword','knight']);
  assert.equal(profile.selected,'sword');
  assert.equal(profile.loadouts.sword.weapon,'blade');
  assert(!profile.gear.training);
  assert.equal(awardDraw(profile),null);
  assert.deepEqual(possibleJobs(profile).sort(),['acolyte','archer','mage','merchant','thief']);
  profile.passport.wins=3;
  profile.soul=2300;
  const prizes=new Set();
  assert.equal(awardDraw(profile,true,()=>.9999).kind,'card');
  assert.equal(profile.soul,2300);
  for(const id of possibleJobs(profile)){
    const options=possibleJobs(profile),initial=profile.soul;
    const draw=awardDraw(profile,false,()=>.998);
    assert.equal(draw.kind,'job');
    assert(options.includes(draw.id));
    assert(!prizes.has(draw.id));
    prizes.add(draw.id);
    assert.equal(profile.soul,initial-draws.price);
  }
  assert.deepEqual([...profile.unlocked].sort(),[...baseJobs.filter(id=>id!=='novice'),'knight'].sort());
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
  assert.equal(mixed.cards.wolf,1);
  assert.equal(mixed.gear.shirt.plus,7);
  assert.equal(mixed.transfers.length,1);
  assert.notEqual(mixed.loadouts.novice.body,'shirt');
  assert(mixed.unlocked.includes('hyper'));
  assert.deepEqual(initRoster(loadProfile(JSON.parse(JSON.stringify(mixed)))),mixed);
  assert(!('misses' in mixed));
  const portable=JSON.parse(JSON.stringify(mixed));
  portable.characters.archer.xp=characterXP(27);
  portable.records['payon-normal']=521;
  portable.storage.ore=82;
  portable.initialStats.archer=startingStats('archer');
  const roundTrip=restoreProfile(portable);
  assert.equal(roundTrip.gear.shirt.plus,7);
  assert.equal(roundTrip.cards.wolf,1);
  assert.equal(roundTrip.storage.ore,82);
  assert.equal(characterLevel(roundTrip,'archer'),27);
  assert.equal(roundTrip.records['payon-normal'],521);
  assert.equal(JSON.stringify(restoreProfile(roundTrip)),JSON.stringify(roundTrip));
  assert.throws(()=>restoreProfile({...portable,version:3}));
  assert.throws(()=>restoreProfile({...portable,zeny:-1}));
  assert.throws(()=>restoreProfile({...portable,selected:'<b>'}));
  assert.throws(()=>restoreProfile({...portable,initialStats:{archer:{str:99}}}));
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
  assert(selectCard(p,'novice','weapon','poring'));
  assert.equal(characterLevel(p,'novice'),1);
  assert.equal(smithCost(item).zeny,25);
  assert.equal(smithCost(p.gear.shirt).zeny,100);
  for(let i=0;i<7;i++) assert(forge(p,'training','upgrade',()=>.99));
  assert.equal(p.zeny,7825);
  assert.equal(item.plus,7);
  assert(forge(p,'training','upgrade',()=>.99));
  assert.equal(item.plus,6);
  assert.equal(activeCard(p,'novice','weapon'),'poring');
  assert(selectCard(p,'novice','weapon',null));
  assert.equal(p.cards.poring,1);
  while(item.plus<10) assert(forge(p,'training','upgrade',()=>0));
  assert(!forge(p,'training','upgrade'));
  const testWeapon=storeEquipment(p,'blade');
  Object.assign(p.gear[testWeapon],{plus:7,slot:true});
  const rolls=[.99,.01];
  assert.equal(forge(p,testWeapon,'upgrade',()=>rolls.shift()),'broken');
  assert(!p.gear[testWeapon]);
  assert.equal(p.cards.poring,1);
  assert(!craftHat(p,'bunny'));
  Object.assign(p,{feather:2,clover:8,fluff:12});
  p.hatKills.lunatic=hatHunts.bunny[1];
  assert(craftHat(p,'bunny'));
  assert(!craftHat(p,'bunny'));
  assert(equipGear(p,'novice',1,'bunny','head'));
  assert.equal(p.feather,0);
  for(const [id,info] of Object.entries(equipment)) assert(exists(info.icon||id),id);
  for(const id of [...Object.keys(supplies),...Object.keys(pickups)]) assert(exists(id),id);
  assert.deepEqual(['novice','super','hyper'].map(jobLimit),[10,20,20]);
  assert.deepEqual([.003,.01,.09].map(n=>rollSkillRanks(n)),[3,2,1]);
  assert.equal([1,4,5,10,94].map(levelPoints).join(','),'3,3,4,5,21');
  assert.equal(Array.from({length:98},(_,i)=>statCost(i+1)).reduce((a,b)=>a+b),628);
  assert.deepEqual([1,4,5,6,9,10,95,98,99].map(earnedPoints),[0,9,12,16,28,32,1137,1203,1225]);
  for(let n=1;n<99;n++)assert.equal(earnedPoints(n+1)-earnedPoints(n),3+Math.floor(n/5));
  const maxPair={str:99,agi:99,vit:1,dex:1,int:1,luck:1};
  assert.equal(remainingPoints(maxPair,99),17);
  assert.equal(remainingPoints({...maxPair,str:100},99),-1);
  assert.equal(remainingPoints({...maxPair,vit:10},99),-1);
  assert.equal(nextGrant(98),'Base 99 · +22 pts');
  assert.equal(nextGrant(99),'Base máxima');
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
    assert.equal(run.chests.length,0);
    if(base==='thief')for(const j of ['thief','assassin','cross'])for(let d=0;d<8;d++){
      for(const action of ['idle','walk','attack','cast',...(j==='thief'?[]:['katar'])]){
        assert(spriteAtlas(j).clips[j][action+d].length);
      }
    }
    const agile=statsFor({...hero,powers:{...hero.powers,agi:30}},p);
    assert(agile.interval<hero.stats.interval && agile.speed===hero.stats.speed);
    if(base==='novice'){
      hero.jobXp=jobXP(10,0);
      progress();
      assert.equal(hero.skills.nv_basic,9);
      assert.equal(hero.skills.nv_firstaid,1);
      assert.equal(dialog,'promotion');
      back();assert.equal(dialog,'promotion');
      promote('super');
      assert.equal(hero.job,'super');
      hero.jobXp=jobXP(20,1);progress();
      for(let i=19;i>0;i--){
        assert.equal(hero.offers,i);
        handleSkillMenu({learn:hero.draftOptions[0]});
      }
      assert.equal(dialog,'promotion');promote('hyper');
      assert.equal(hero.job,'hyper');assert.equal(hero.skills.nv_limit,1);
      continue;
    }
    hero.jobXp=jobXP(2,0);
    hero.xp=baseXP(6);
    progress();
    assert.equal(dialog,'level');
    assert.equal(hero.draftOptions.length,4);
    assert.equal(hero.points,16);
    assert.equal(hero.offers,1);
    const offered=hero.draftOptions.join(),ranks=JSON.stringify(hero.draftRanks);
    showSkills();
    assert.equal(handleSkillMenu({spend:first}),false);
    assert.equal(hero.skills[first],1);
    back();
    assert.equal(dialog,'level');
    assert.equal(hero.draftOptions.join(),offered);
    assert.equal(JSON.stringify(hero.draftRanks),ranks);
    if(base==='novice')assert(hero.draftOptions.some(id=>jobs.novice.openingSkills.includes(id)));
    handleSkillMenu({draft:'reroll'});
    assert.equal(hero.charges.reroll,1);
    {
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
    assert.equal(hero.points,14);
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
    assert.equal(hero.charges.reroll,1);
    const banned=[...hero.banned][0];
    assert(banned);
    {
      hero.jobLevel=14;
      assert(!promotionOptions(hero.job).some(s=>s.ready));
      hero.jobLevel=15;
      progress();
      assert.equal(dialog,'promotion');
      promote();
      const final={novice:'hyper',sword:'lord',archer:'sniper',mage:'high',thief:'cross',merchant:'whitesmith',acolyte:'highpriest'}[base];
      assert.equal(hero.job,final);
      assert.equal(hero.jobLevel,1);
      assert.equal(hero.skills[signatures[final]],1);
      if(base!=='novice')for(let d=0;d<8;d++)for(const clip of ['attack','idle','walk','cast']){
        assert(spriteAtlas(final).clips[final][clip+d].length);
      }
    }
    hero.jobXp=jobXP(jobLimit(hero.job),lineage(hero.job).length-1);
    hero.hp=1;
    progress();
    assert.equal(hero.offers,jobLimit(hero.job)-1);
    handleSkillMenu({draft:'skip'});
    assert.equal(hero.charges.skip,0);
    assert.equal(hero.hp,hero.maxHp);
    assert.equal(hero.sp,hero.maxSp);
    handleSkillMenu({draft:'skip'});
    assert.equal(hero.offers,jobLimit(hero.job)-2);
    let safety=35;
    while(dialog==='level' && --safety){
      assert(!hero.draftOptions.includes(banned));
      const id=hero.draftOptions.find(k=>!hero.skills[k])||hero.draftOptions[0];
      handleSkillMenu({learn:id});
    }
    assert(safety>0);
    assert.equal(hero.offers,0);
    assert.equal(hero.jobLevel,jobLimit(hero.job));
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
  profile.selected='mage';
  p.gear[p.starters.mage].slot=true;
  collectCard(p,'poison_spore');
  assert(selectCard(p,'mage','body','poison_spore'));
  start('field');
  assert(hero.autoSkills.includes('tf_invenom'));
  selectCard(p,'mage','body',null);
  const boots=storeEquipment(p,'sandals');
  p.gear[boots].slot=true;
  collectCard(p,'poporing');
  assert(equipGear(p,'mage',1,boots,'feet'));
  assert(selectCard(p,'mage','feet','poporing'));
  recalculate();
  assert(!hero.autoSkills.includes('tf_invenom') && hero.autoSkills.includes('detox'));
  selectCard(p,'mage','feet',null);
  assert.equal(baseCost(limits.base),Infinity);
  assert.equal(jobCost('mage',limits.job),Infinity);
  addChest('mimic');
  const chest=run.chests.find(c=>c.kind==='mimic');
  hero.x=chest.x;hero.y=chest.y;
  checkTreasure();
  assert(enemies.some(m=>m.kind==='mimic'));
  assert.equal(run.opened,1);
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
      for(let stage=1;stage<=run.bosses.length;stage++) {
        run.time=run.sectorStart+sectorLength()-.01;
        hero.invincible=10;
        update(.02);
        while(dialog==='level') handleSkillMenu({learn:hero.draftOptions[0]});
        assert.equal(run.boss.kind,itinerary(id,run.landSeed)[stage-1]);
        assert.equal(mapId,id);
        assert.equal(run.sector,stage-1);
        assert(currentSector().code.startsWith(regions[id].prefix+'_fild'));
        assert.equal(currentSector().boss,run.boss.kind);
        assert.equal(run.background.width,3696);
        assert.equal(run.background.height,2898);
        if(stage>1||regions[id].prefix==='moc'||regions[id].prefix==='gef'){
          const ground=terrainAtlas.grounds[currentSector().code];
          assert(ground.connected>=80);
          assert.equal(ground.grid.length,terrainAtlas.cols*terrainAtlas.rows);
          const surface={getContext:()=>ctx};
          assert.equal(paintSector(surface,{},currentSector()),surface);
          assert.equal(surface.width,3168);
        }
        const boss=run.boss;
        if(stage===run.bosses.length){
          assert(run.duel&&boss.guardUntil>run.time);
          damageMob(boss,1e6,0,true);assert.equal(boss.hp,boss.maxHp);
          run.time+=1;
        }else assert(!run.duel);
        for(const skill of enemyCycles[boss.kind]){
          markGround(boss,skill);
          updateMarks(.02);
          drawThreats();
          updateMarks(2.1);
          assert(Number.isFinite(hero.hp));
        }
        const kills=run.kills,firstBar=boss.hp;
        damageMob(boss,1e6,0,true);
        if(boss.style){
          assert.equal(boss.phase,2);
          if(boss.style.phases)assert.equal(boss.hp,Math.round(firstBar*.65));
          else assert.equal(firstBar+boss.hp,boss.totalHp);
          assert.equal(run.kills,kills);
          assert.equal(run.cleared,stage-1);
          assert(!run.portal&&!run.marks.some(m=>m.mob===boss));
          damageMob(boss,1e6,0,true);
          assert.equal(run.boss,boss);
          run.time+=.9;
          damageMob(boss,1e6,0,true);
          if(boss.style.phases){
            assert.equal(boss.phase,3);
            assert.equal(boss.hp,Math.round(firstBar*.30));
            assert.equal(run.kills,kills);
            run.time+=.51;
            damageMob(boss,1e6,0,true);
          }
        }
        assert.equal(run.kills,kills+1);
        assert.equal(run.cleared,stage);
        if(stage<run.bosses.length){
          assert(run.portal);
          drawPortal();
          assert(dist(hero,run.portal)>54);
          assert(!run.trees.some(([x,y])=>Math.hypot(x-run.portal.x,y-run.portal.y)<100));
          const order=run.order;
          assert.equal(run.portal.deadline,run.time+30);
          run.time+=29.98;
          fieldWaves(.04);
          assert.equal(run.order,order);
          assert.equal(run.sector,stage-1);
          assert.equal(sectorTime(),sectorLength());
          while(dialog==='level')handleSkillMenu({learn:hero.draftOptions[0]});
          if(dialog==='promotion')back();
          if(mode==='rush'){
            update(.01);
            assert.equal(run.sector,stage-1);
            while(dialog==='level')handleSkillMenu({learn:hero.draftOptions[0]});
            if(dialog==='promotion')back();
            assert(!dialog);
            update(.02);
          }else useWarp();
          assert.equal(sectorTime(),0);
          assert.equal(run.sector,stage);
          assert.equal(run.portal,null);
          assert.equal(mapId,id);
          assert.equal(run.chests.length,0);
          crossMap();
          assert.equal(run.sector,stage);
          while(dialog==='level')handleSkillMenu({learn:hero.draftOptions[0]});
          if(dialog==='promotion')back();
        }else{
          assert.equal(run.portal,null);
          assert(spawn(0,0,320,regular).hp>initial);
          const wonAt=run.cycleReady,stamps=profile.passport.wins;
          assert.equal(wonAt,run.time);
          update(.02);
          run.time+=35;
          update(.02);
          updateHUD();
          assert(!dialog&&!run.finished&&!enemies.length&&!run.marks.length);
          assert.equal(run.cycleReady,wonAt);assert.equal(run.completedAt,undefined);
          useWarp();
          assert.equal(profile.passport.wins,stamps);
          assert.equal(dialog,'tally');
          showSummary();
          if(id==='geffen'){
            assert.equal(dialog,'prize');
            chooseGeffenPrize(0);
          }
          assert.equal(dialog,'end');
        }
      }
    }
  }
  start('field');
  hero.invincible=10;
  run.time=sectorLength();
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
    assert((fieldRoles[id]?.movement==='stationary'?m.speed===0:m.speed>0) && m.windup>0 && m.recovery>0 && m.windup+m.recovery<m.delay,id);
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
    assert.equal(Object.keys(hero.auras).length,2);
    assert.equal(hero.auraSkills.filter(k=>hero.disabledSkills[k]).length,2);
    if(job==='bard')assert(hero.stats.recovery>beforeSongs.recovery);
    else assert.equal(hero.stats.spDiscount,.2);
    handleSkillMenu({toggleSkill:song});
    start('town');
  }
  console.log('OK · rutas de Archer, equipo, auras, SP, radio de grupo y prioridad por rango');
  for(const [job,id,r,hits] of [
    ['bard','ba_musicalstrike',1,1],['bard','ba_dissonance',4,6],
    ['dancer','dc_throwarrow',1,1],['dancer','dc_uglydance',3,5],
    ['clown','cg_arrowvulcan',1,9],['gypsy','cg_arrowvulcan',5,9],
    ['assassin','as_sonicblow',1,8],['cross','asc_breaker',1,2],['cross','asc_meteorassault',1,3],
    ['lord','lk_spiralpierce',1,5],['sniper','sn_falconassault',1,5],['high','hw_napalmvulcan',1,3],
    ['archer','ac_double',1,2],['wizard','wz_jupitel',5,7],
    ['mage','mg_lightningbolt',4,5],['mage','mg_coldbolt',2,3],['mage','mg_firebolt',3,5],
    ['knight','kn_bowlingbash',1,2],['hunter','ht_blitzbeat',5,5],
    ['wizard','wz_meteorstorm',2,5],
    ...[1,2,3,4,5].map(n=>['wizard','wz_stormgust',n,10])
  ]){
    start('town');profile.selected=jobs[job].family;mapId='campo';start('field');
    closeDialog();hero.job=job;hero.skills={[id]:r};
    if(job==='lord'){
      run.startCL=99;
      assert(changeFieldGear(profile,'lord',storeEquipment(profile,'lance'),'weapon'));
    }
    recalculate();
    hero.sp=hero.maxSp;
    enemies=[];
    const target=spawn(0,0,55,'poring');
    target.hp=target.maxHp=100000;
    target.flee=-100;
    const ticks=[];
    let previous=target.hp;
    for(let step=0;step<620;step++){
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
  hero.attack=hero.skillPose=null;hero.skills={mg_lightningbolt:5};hero.sp=hero.maxSp;recalculate();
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
  assert.deepEqual(descendants('novice'),['super','hyper','ninja','gunslinger']);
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
  assert.equal(hero.amplify,1.2);
  hero.attack=hero.skillPose=null;updateSkills(.05);updateSkills(2);
  assert.equal(hero.amplify,0);
  assert.equal(hero.fields[0].magic,hero.stats.magic*1.2);
  for(const id of ['sword','archer','mage','thief']){
    const [second,third]=descendants(id);
    assert.equal(jobs[third].from,second);
    assert(exists(signatures[third]));
    assert(!possibleJobs({unlocked:['novice',id]}).includes(third));
    assert(!possibleJobs({unlocked:['novice',id,second]}).includes(third));
  }
  assert(exists('advanced'));
  console.log('OK · Lord Knight, Sniper, High Wizard, sellos, acciones manuales y amplificación');
  // Cuenta nueva, misiones de clase y entregas del gremio.
  start('town');
  profile=initRoster(emptyProfile());
  assert(!possibleJobs(profile).includes('super'));
  start('field');
  run.time=300;
  const firstMvp=spawn(1,0,55);
  damageMob(firstMvp,1e6,0,true);
  if(firstMvp.phase===2){run.time+=.9;damageMob(firstMvp,1e6,0,true)}
  assert(!('vouchers' in profile));
  assert.equal(characterLevel(profile,'sword'),2);
  assert.equal(characterLevel(profile,'archer'),1);
  assert.equal(gearLevel(profile,'sword'),1);
  start('town');
  assert.equal(gearLevel(profile,'sword'),2);
  visitNpc('guild');
  completeQuest('archer');
  assert(!profile.unlocked.includes('archer'));
  profile.passport.wins=1;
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
  assert.equal(hero.jobLevel,10);
  assert.equal(hero.points,1225);
  assert.equal(remainingPoints(hero.powers,99),hero.points);
  assert.equal(hero.offers,0);
  assert.equal(hero.skills.nv_basic,9);
  assert.equal(hero.skills.nv_firstaid,1);
  assert(hero.stats.stats.vit>=hero.powers.vit+9);
  assert.equal(dialog,'promotion');
  back();
  assert.equal(dialog,'promotion');
  promote('super');
  assert.equal(hero.jobLevel,1);
  assert.equal(hero.offers,0);
  assert.equal(hero.level,99);
  assert(hero.skills.nv_plus>=1);
  assert(hero.skills.nv_basic>=1);
  assert.equal(profile.jobPeak.novice,10);
  assert.equal(initRoster(loadProfile(JSON.parse(JSON.stringify(profile)))).jobPeak.novice,10);
  gainCharacterXP(characterXP(50));
  assert.equal(characterLevel(profile,'novice'),50);
  assert.equal(characterLevel(profile,'super'),50);
  assert.equal(characterLevel(profile,'sword'),2);
  assert.equal(hero.offers,0);
  start('town');
  profile=initRoster({...emptyProfile(),selected:'thief',unlocked:['thief','novice']});
  start('field');
  hero.powers.luck=99;
  hero.jobXp=jobXP(2,0);
  const seeded=Math.random;
  Math.random=()=>.1;
  try{progress()}finally{Math.random=seeded}
  assert.equal(hero.draftOptions.length,5);
  handleSkillMenu({draft:'reroll'});
  assert.equal(new Set(hero.draftOptions).size,5);
  start('town');
  profile.characters.thief.xp=characterXP(3);
  profile.soul=200;
  roster();
  buyTalent('reroll');
  assert.equal(profile.soul,200);
  visitNpc('kafra');
  upgradesMenu();
  buyTalent('reroll');buyTalent('reroll');buyTalent('reroll');buyTalent('banish');
  assert.equal(profile.soul,200);assert.equal(freeCL(profile),2);
  profile=initRoster(loadProfile(JSON.parse(JSON.stringify(profile))));
  start('field');
  assert.deepEqual(hero.charges,{reroll:5,banish:2,skip:1});
  const enemy={kind:'poring',x:hero.x+360,y:hero.y,route:'payon'};
  const loot={card:'poring',gear:'bow',items:['potion'],zeny:30,soul:1,iron:1,ore:1};
  collectLoot(enemy,loot);
  assert.equal(profile.zeny,30);
  assert.equal(profile.soul,201);
  assert.equal(run.drops.length,5);
  assert.equal(profile.potion,undefined);
  assert.equal(profile.cards.poring,undefined);
  assert.equal(profile.gear.bow,undefined);
  run.time=1;updateDrops();
  assert.equal(run.drops.length,5);
  hero.hp=1;
  const red=fieldItem('potion',run.drops.find(d=>d.id==='potion').grade);
  hero.x=enemy.x;updateDrops();updateDrops();
  assert.equal(profile.gear.bow.origin,'payon');
  assert.equal(profile.cards.poring,1);
  assert.equal(profile.potion,undefined);
  assert.equal(run.drops.length,0);
  assert.equal(profile.ore,1);
  assert.equal(hero.hp,1+potionHeal(hero.maxHp,red.value,hero.skills.tf_pickstone||0));
  hero.hp=1;hero.sp=0;
  takeDrop({kind:'supply',id:'honey'},true);
  assert.equal(hero.hp,1+Math.round(hero.maxHp*.05));
  assert.equal(hero.sp,Math.round(hero.maxSp*.12));
  assert.equal(profile.honey,undefined);
  collectLoot(enemy,loot);
  openPortal(1);crossMap();
  assert.equal(profile.cards.poring,2);
  assert.equal(run.loot.gear.length,2);
  assert.equal(profile.potion,undefined);
  collectLoot({...enemy,king:true},loot);
  run.sector=2;run.cleared=3;
  finish(true);
  assert.equal(profile.potion,undefined);
  assert.equal(profile.cards.poring,3);
  start('field');collectLoot(enemy,loot);finish(false);
  assert.equal(profile.cards.poring,3);
  start('town');profile.selected='thief';start('field');
  hero.jobXp=jobXP(2,0);
  progress();
  assert.equal(hero.offers,1);
  const pick=hero.draftOptions.find(id=>['tf_invenom','tf_throwstone'].includes(id));
  hero.draftRanks[pick]=3;
  chooseSkill();
  assert($('dialog').innerHTML.includes('data-gain="3"'));
  handleSkillMenu({learn:pick});
  assert.equal(hero.skills[pick],3);
  // La rama se abre en ciudad y el katar solo entra al ascender.
  start('town');
  profile.passport.wins=3;
  profile.jobPeak.thief=guildQuests.assassin.job;
  Object.assign(profile,guildQuests.assassin.items);
  visitNpc('guild');completeQuest('assassin');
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
    const element=pieceElement({id:'knife'},card);
    for(const region of Object.values(regions))for(const sector of region.sectors){
      assert(elementRate(element,mobElements[sector.boss])>0,card+' contra '+sector.boss);
    }
  }
  for(const route of Object.keys(regions)){
    start('town');profile.selected='thief';mapId=route;
    start('field');
    assert(regions[route].mobs.length>=7);
    for(let sector=0;sector<routeFloors.length;sector++){
      const branch=run.branch;
      const startX=hero.x,startY=hero.y;
      const patrols=enemies.filter(e=>e.patrol);
      assert(patrols.length>=35);
      assert(enemies.length<=mobLimit());
      assert.equal(startX,arena.width/2);
      assert.equal(startY,arena.height/2);
      assert(run.chests.every(c=>clearOfTrees(c.x,c.y,100)&&fieldX(c.x)===c.x&&fieldY(c.y)===c.y));
      for(const point of [0,Infinity]){
        hero.x=fieldX(point);hero.y=fieldY(point);follow(1);
        const reinforcement=reinforcementPoint(point===0?Math.PI:0);
        assert(reinforcement&&clearOfTrees(reinforcement.x,reinforcement.y,65));
        const {x,y}=reinforcement;
        assert(x<view.x||y<view.y||x>view.x+view.w||y>view.y+view.h);
      }
      hero.x=startX;hero.y=startY;follow(1);
      for(const mob of patrols){
        assert(dist(mob,hero)>patrolSight());
        assert(clearOfTrees(mob.x,mob.y,85));
        assert(enemies.every(m=>m===mob||dist(mob,m)>=145-sector*10));
      }
      for(const [x,y] of run.trees){
        assert(Math.hypot(startX-x,startY-y)>45,currentSector().code+' llegada bloqueada');
        hero.x=x;hero.y=y;
        moveHero(0);
        assert(Math.hypot(hero.x-x,hero.y-y)>=45*arenaScale-.01,currentSector().code+' obstáculo sin colisión');
      }
      hero.x=startX;hero.y=startY;
      assert(branch&&!branch.awake&&!run.quarry);
      startBranch(branch,'elite');
      const m=branch.targets[0];
      assert(!m.king&&!run.boss&&m.huntLeader);
      for(const guard of branch.units)for(let face=0;face<8;face++){
        guard.face=face;drawEnemy(guard);
      }
      damageMob(m,1e6,0,true);
      assert.equal(run.cleared,0);assert(!run.boss&&!run.portal&&!run.branch);
      assert.equal(run.drops.filter(d=>d.kind!=='butterfly').length,1);
      assert(run.drops.filter(d=>d.kind==='butterfly').length<=1);
      const piece={...branchPrize(route,()=>.1),route,x:m.x,y:m.y};
      run.drops=[piece];
      const before=new Set(Object.keys(profile.gear));
      takeDrop(piece,true);
      run.drops.splice(run.drops.indexOf(piece),1);
      const uid=Object.keys(profile.gear).find(id=>!before.has(id));
      assert.equal(profile.gear[uid].origin,route);
      assert(qualityOdds[route][2][profile.gear[uid].quality-1]>0);
      assert(itemLabel(uid).includes(qualities[profile.gear[uid].quality]));
      assert(piece.piece.quality>=2);
      if(sector<2){openPortal(sector+1);crossMap()}
    }
    const speed=hero.stats.speed,delay=hero.stats.interval;
    enemies=[];
    takeDrop({kind:'supply',id:'badge',grade:4});
    takeDrop({kind:'supply',id:'concentration',grade:3});
    assert.equal(hero.stats.speed,speed*1.25);
    assert.equal(hero.stats.interval,delay*.9);
    run.time+=10;takeDrop({kind:'supply',id:'badge',grade:4});
    assert.equal(hero.stats.speed,speed*1.25);
    run.time+=19;updateSkills(.05);assert(hero.stats.speed>speed);
    run.time+=1;updateSkills(.05);assert.equal(hero.stats.speed,speed);assert.equal(hero.stats.interval,delay);
  }
  // Las ráfagas y las zonas conservan la propiedad después de que termine el cast.
  start('town');profile.selected='mage';
  profile.unlocked.push('mage');ensureEquipment(profile);
  profile.gear.rod.slot=profile.gear[profile.starters.mage].slot=true;
  collectCard(profile,'hornet');
  assert(selectCard(profile,'mage','weapon','hornet'));
  assert(selectCard(profile,'mage','body','poring'));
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
  assert.equal(d.hp,4775-2*Math.round(.5*105)-Math.round(.5*22));
  hero.attack=hero.skillPose=null;hero.skills={mg_firewall:1};syncSkills();
  for(let i=0;i<320;i++){run.time+=.01;updateSkills(.01)}
  assert.equal(d.hp,4775-2*Math.round(.5*105)-Math.round(.5*22)-4*Math.round(.5*65));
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
  console.log('OK · atributos de RO clásico, elecciones y exclusiones, mejoras, botín en suelo, pociones y recuperación');
  assert.equal(playlist.length,new Set(playlist.map(t=>t.file)).size);
  assert(playlist.some(t=>t.file==='08.mp3'&&t.title==='Theme of Prontera'));
  console.log('OK · v2, misiones de clase, CL 50, Base 99, Job 10/20 y lista musical');
  console.log('OK · impactos por rango, intervalos, baja única, cambio de mapa y linajes');
  console.log('OK · progreso, mochila, herrero, 5 líneas, '+Object.keys(monsters).length+' monstruos, '+Object.keys(regions).length+' mapas y 2 modos');
}
function professionChecks(){
  ready=muted=true;
  profile=initRoster(loadProfile({selected:'thief',unlocked:Object.keys(jobs),jobPeak:{novice:20,cross:29}}));
  profile.passport.wins=3;
  assert.equal(profile.jobPeak.novice,20);
  assert.equal(profile.jobPeak.cross,29);
  assert.equal(gates.super.job,10);
  assert.equal(guildQuests.super.job,10);
  for(const [id,job] of Object.entries(jobs)){
    const limit=jobLimit(id),stage=job.stage;
    assert.equal(limit,id==='novice'?10:20);
    if(job.from)assert(gates[id].job<=jobLimit(job.from));
    let total=0;
    for(let i=1;i<limit;i++)total+=jobCost(id,i);
    assert.equal(total,jobXP(limit,stage));
    assert.equal(jobCost(id,limit),Infinity);
  }
  start('town');
  mapId='payon';
  start('field');
  function spend(n){
    while(n--){
      assert.equal(dialog,'level');
      handleSkillMenu({learn:hero.draftOptions[0]});
    }
  }
  hero.jobXp=jobXP(15,0);
  progress();
  assert.equal(hero.offers,14);
  spend(14);
  assert.equal(dialog,'promotion');
  back();
  assert(hero.delayPromotion);
  hero.jobXp=jobXP(20,0)-jobXP(15,0)+1;
  progress();
  for(const threshold of [20]){
    assert.equal(hero.offers,5);spend(5);
    assert.equal(hero.jobLevel,threshold);
    assert.equal(dialog,'promotion');back();
  }
  assert.equal(hero.jobXp,0);
  assert(!dialog);
  showPromotion();promote('assassin');
  assert.equal(hero.pastJob,19);
  assert.equal(hero.jobLevel,1);
  assert.equal(hero.offers,0);
  const stats=(job,powers={},jobLevel=1)=>statsFor({job,level:1,jobLevel,powers:{...startingStats(job),...powers}},profile);
  const melee=stats('sword'),archer=stats('archer'),mage=stats('mage');
  assert(stats('sword',{dex:50}).powerLow>melee.powerLow);
  assert.equal(stats('sword',{dex:50}).power,melee.power);
  assert(stats('sword',{str:50}).power>melee.power);
  assert(stats('archer',{str:50}).power>archer.power);
  assert(stats('archer',{dex:50}).powerLow>archer.powerLow);
  assert(stats('mage',{int:50}).magic>mage.magic);
  assert(stats('mage',{},15).magicLow>mage.magicLow);
  assert.equal(stats('mage',{},15).magic,mage.magic);
  enemies=[];
  const m=spawn(0,0,44,'poring');
  Object.assign(m,{hp:10000,def:50,flee:-100,attack:{},cast:{}});
  freezeMob(m,2);
  assert.equal(m.frozenUntil,run.time+2);
  assert(!m.attack&&!m.cast);
  const x=m.x;
  shiftEnemy(m,5,0);
  assert.equal(m.x,x);
  const random=Math.random;
  try{
    Math.random=()=>.999;
    m.flee=999;
    damageMob(m,20);
    assert(m.frozenUntil>run.time);
    m.flee=-100;
    Math.random=()=>0;
    damageMob(m,{low:40,high:120},0,false,true,false,'neutral');
    assert.equal(m.hp,10000-Math.round(20*hero.stats.strikeBonus));
    assert.equal(m.frozenUntil,0);
    assert(effects.some(e=>e.type==='iceBreak'));
    const before=m.hp;
    hero.stats.crit=1;hero.stats.perfectCrit=0;
    damageMob(m,{low:40,high:120},0,false,false,false,'neutral');
    assert.equal(before-m.hp,Math.round(120*hero.stats.strikeBonus*hero.stats.criticalFactor));
  }finally{Math.random=random}
  for(const immune of [{stage:4},{kind:'zombie'},{endureUntil:run.time+1}]){
    const test={...m,...immune};
    freezeMob(test,2);
    assert(!test.frozenUntil);
  }
  for(const [type,factor] of [['king',.18],['elite',.67]]){
    const test={...m,[type]:true};
    freezeMob(test,2);
    assert.equal(test.frozenUntil,run.time+2*factor);
  }
  freezeMob(m,1);
  run.time+=1;
  moveEnemies(.01);
  assert.equal(m.frozenUntil,0);
  console.log('OK · Job, aplazamiento, maestría, extremos de daño y hielo');
}
function journalChecks(){
  const t=1800000000000,later=t+12*60000;
  const reload=p=>restoreProfile(JSON.parse(JSON.stringify(p)));
  const ids=Object.values(orderSlots).flatMap(s=>s.rotation);
  assert.deepEqual([...ids].sort(),Object.keys(orderBook).sort());
  for(const id of ids){
    const q=orderBook[id];
    assert(q.goal>0&&orderText[q.type](q)&&orderReward(q));
    for(const key in q.prize)assert(q.prize[key]>0&&exists(orderPrizes[key].icon));
  }
  for(const id of journalMaterials)assert(supplies[id]&&exists(id));
  let p=initRoster(emptyProfile());
  const hit=mob=>creditBaseQuests(p,{route:'campo',mob});
  hit({kind:'hornet'});
  assert.equal(p.baseProgress.archer,1);
  receive(p,'jelly',8);
  assert(manageSupply(p,'jelly','deposit',5,true));
  assert(!settleOrder(p,'gather','samples',t));
  for(const slot in orderSlots)assert(acceptOrder(p,slot,p.journal.orders[slot].id,t));
  assert.equal(activeOrders(p).length,3);
  assert.equal(orderState(p,'hunt').total,0);
  assert(orderState(p,'gather').ready);
  assert(spendMaterials(p,{jelly:5}));
  assert(!settleOrder(p,'gather','samples',t));
  receive(p,'jelly',3);
  assert(settleOrder(p,'gather','samples',t));
  assert.equal(p.jelly,0);
  assert.equal(p.storage.jelly,1);
  assert(!settleOrder(p,'gather','samples',t));
  assert.equal(p.zeny,orderBook.samples.prize.zeny);
  hit({kind:'hornet',summoned:true});
  hit({kind:'hornet',elite:true});
  assert.equal(orderState(p,'hunt').total,1);
  for(let i=0;i<22;i++)hit({kind:'hornet'});
  const zones=regions.campo.sectors.map(s=>s.code);
  assert(creditOrder(p,'area',zones[0]));
  assert(!creditOrder(p,'area',zones[0]));
  assert(!creditOrder(p,'area','unknown'));
  p=reload(p);
  assert.equal(orderState(p,'hunt').total,20);
  assert(settleOrder(p,'hunt','wings',later));
  assert(!acceptOrder(p,'gather','lining',t+orderDelay-1));
  assert(!acceptOrder(p,'gather','samples',t+orderDelay));
  assert(acceptOrder(p,'gather','lining',t+orderDelay));
  assert(!acceptOrder(p,'hunt','garden',t+orderDelay));
  receive(p,'fluff',4);
  assert(settleOrder(p,'gather','lining',t+orderDelay));
  assert(acceptOrder(p,'hunt','garden',later+orderDelay));
  assert.equal(orderState(p,'hunt').total,0);
  for(let i=0;i<25;i++)hit({kind:'lunatic'});
  assert(settleOrder(p,'hunt','garden',later+orderDelay));
  const day=t+86400000;
  assert.equal(orderState(p,'travel',day).total,1);
  for(const code of zones.slice(1,3))creditOrder(p,'area',code);
  assert(settleOrder(p,'travel','letters',day));
  assert(acceptOrder(p,'travel','provisions',day+orderDelay));
  creditOrder(p,'supply');
  assert(!settleOrder(p,'travel','provisions',day+orderDelay));
  creditOrder(p,'supply');
  assert(settleOrder(p,'travel','provisions',day+orderDelay));
  assert.equal(p.zeny,ids.reduce((sum,id)=>sum+(orderBook[id].prize.zeny||0),0));
  assert.equal(activeOrders(reload(p)).length,0);

  // Perfil antiguo con un material en Kafra y otro que ya se gastó.
  delete p.journal;
  p.bestiary.poring=true;
  p=reload(p);
  assert(p.journal.notice&&p.journal.materials.jelly&&!p.journal.materials.fluff);
  assert(materialSlots(p,'poring').includes(supplies.jelly.name));
  assert(!materialSlots(p,'poring').includes(supplies.largejelly.name));
  assert.equal(materialSlots(p,'mastering'),'');
  const before=journalSnapshot(p);
  assert(spendMaterials(p,{jelly:1}));
  p=reload(p);
  p.bestiary.mastering=true;
  assert(materialSlots(p,'mastering').includes(supplies.jelly.name));
  receive(p,'largejelly',1);
  assert(materialSlots(p,'poring').includes(supplies.largejelly.name));
  assert(journalSummary(p,before).includes(supplies.largejelly.name));
  assert(journalSummary(p,before).includes('Materiales · 1'));
  console.log('OK · Búsquedas, cobro, relojes independientes, guardado y descubrimientos');
}

function walkChecks(){
  zone='field';
  run={trees:[],marks:[]};
  hero={vx:180,vy:0,x:1000,y:1000,stats:{speed:180},step:0};
  keys.add('KeyD');
  let distance=0;
  for(const ms of [16.6,16.7,16.8,17,33.4,8.33,50]){
    for(let t=ms/1000;t>1e-9;){
      const dt=Math.min(t,1/60);
      moveHero(dt);
      t-=dt;
    }
    distance+=ms*.18;
    assert(hero.moving,'Paso interrumpido a '+ms+' ms');
    assert(Math.abs(hero.step*12-distance)<1e-8);
  }
  keys.clear();
  hero.vx=0;
  moveHero(1/60);
  assert(!hero.moving);
  console.log('OK · Marcha continua y reposo');
}
function easyChecks(){
  start('town');mapId='campo';start('field');
  const random=Math.random;
  try{
    Math.random=()=>.5;
    for(const [floor,i] of [0,1,3].entries()){
      run.sector=floor;
      const mob=spawn(0,0,100,'poring');
      const boss=spawn(floor+1,0,120,regions.campo.sectors[i].boss);
      const p=mapProgress(),t=Math.max(0,2*p-1);
      const hp=monsters.poring.hp+46*p**1.34+35*t*t;
      assert.equal(mob.hp,Math.round(hp*(1+i*.045)*[1.10,1.15,1.22,1.28][i]));
      assert.equal(boss.totalHp,Math.round([410,1220,1630,4140*1.12][i]*(1+i*.045)*[1.20,1.25,1.30,1.35][i])*(i===3?1:boss.kind==='vagabond_wolf'?4.5:3));
      assert.equal(enemyHitChance(mob,300),[15,15,18,20][i]);
      assert.equal(enemyHitChance(boss,0),Math.min(98,80+boss.hitRate+[0,0,3,5][i]));
      assert.equal(enemyDamage(boss,10),Math.round((13+3*i)*10*[1+.1*Math.log2(21/50),.87,1+.1*Math.log2(157.5/160),.87][i]*(i===3?1.1:1)*[1.03,1.04,1.06,1.08][i]));
    }
  }finally{Math.random=random}
  console.log('OK · Fácil, vida, daño y acierto por tramo');
}
function contactChecks(){
  start('town');mapId='campo';start('field');
  const random=Math.random;
  try{
    Math.random=()=>.5;
    hero.stats.dodge=hero.stats.flee=0;
    run.sector=1;refreshThreat();
    for(const kind of ['poring','fabre','zombie','wilow','hornet'])for(const speed of [123,260]){
      enemies=[];run.marks=[];run.time=10;
      [hero.x,hero.y]=arrival;hero.hp=1000;hero.invincible=0;
      const mob=spawn(0,0,0,kind,{x:hero.x+94,y:hero.y},'summon');
      // El contacto clásico se mantiene para invocaciones. Las oleadas se verifican en piloto.cjs.
      mob.patrol=true;mob.wake=999;mob.nextSkill=999;
      for(let step=0;step<Math.ceil(190/speed*60)&&hero.hp===1000;step++){
        run.time+=1/60;hero.x+=speed/60;
        moveEnemies(1/60);
      }
      assert(hero.hp<1000&&hero.x<mob.x+mob.radius,kind+' '+speed);
    }
    enemies=[];[hero.x,hero.y]=arrival;hero.hp=1000;hero.invincible=0;
    const mob=spawn(0,0,0,'zombie',{x:hero.x+10,y:hero.y},'summon');
    mob.opening='water';mob.nextSkill=0;
    moveEnemies(.01);
    assert(mob.attack.windup<=.07&&!mob.cast);
    hero.x-=130;
    moveEnemies(.08);
    assert.equal(hero.hp,1000);
    assert(!mob.attack.melee);
  }finally{Math.random=random}
  console.log('OK · contacto al cruzar a 123 y 260 u/s y evasión por retirada');
}
function cadenceChecks(){
  const strike=basicStrike;
  try{
    for(const job of ['thief','archer','mage']){
      const counts=[];
      for(const mode of ['basic','skills','empty']){
        start('town');mapId='campo';profile.selected=job;start('field');
        enemies=[];
        const target=spawn(0,0,40,'poring');
        target.hp=target.maxHp=1e9;
        if(job==='thief'){hero.skills.tf_invenom=1;syncSkills()}
        hero.stats.interval=.25;
        if(mode==='basic')hero.autoSkills=[];
        let hits=0,overlap=false,spent=0;
        basicStrike=(...args)=>{
          hits++;
          if(hero.cast||hero.skillPose)overlap=true;
          strike(...args);
        };
        for(let frame=0;frame<3600;frame++){
          run.time+=1/60;
          const sp=hero.sp=mode==='empty'?0:hero.maxSp;
          autoAttack(1/60);
          spent+=sp-hero.sp;
          effects.length=numbers.length=0;
        }
        counts.push(hits);
        assert.equal(spent>0,mode==='skills',job);
        assert.equal(overlap,mode==='skills',job);
        assert(target.hp<target.maxHp);
        assert(Math.abs(hits-240)<=1,job+' '+hits);
      }
      assert.equal(new Set(counts).size,1);
    }
  }finally{basicStrike=strike}
  console.log('OK · 60 s de básicos con y sin habilidades o SP, daga, arco y magia');
}
function arenaChecks14(){
  start('town');mapId='campo';start('field');
  assert.deepEqual([arena.width,arena.height],[4990,3912]);
  assert.deepEqual([run.background.width,run.background.height],[3696,2898]);
  assert.deepEqual([hero.x,hero.y],arrival);
  run.sector=2;loadSector();
  [hero.x,hero.y]=arrival;follow(1);
  run.lastFieldX=hero.x-5;run.lastFieldY=hero.y;
  run.time=10;run.relayAt=0;
  enemies=[];
  const mob=spawn(0,0,0,'poring',{x:hero.x-1820,y:hero.y});
  mob.hp--;
  const hp=mob.hp;
  mob.nextHit=run.time+.5;
  assert(!distantCommon(mob));
  run.time=mob.nextHit;
  assert(distantCommon(mob));
  for(const key of ['king','elite','hunt','summoned','cast','attack','frozenUntil','hit']){
    const old=mob[key];mob[key]=true;assert(!distantCommon(mob),key);mob[key]=old;
  }
  hero.fields.push({x:mob.x,y:mob.y,r:10});
  assert(!distantCommon(mob));
  hero.fields=[];
  run.marks.push({mob});assert(!distantCommon(mob));run.marks=[];
  moveEnemies(.03);
  assert(mob.x>hero.x&&beyondView(mob.x,mob.y)&&run.navigation.reachable(mob.x,mob.y));
  assert.equal(mob.hp,hp);
  assert.equal(enemies.length,1);
  assert.equal(run.kills,0);
  for(const route of ['payon','morroc','geffen']){
    start('town');mapId=route;start('field');
    assert.deepEqual([arena.width,arena.height],[3696,2898]);
    assert.deepEqual([hero.x,hero.y],arrival);
  }
  console.log('OK · escala de Prontera, transiciones y retorno fuera de vista');
}
function threatChecks(){
  assert.deepEqual(Object.keys(roMonsters).sort(),Object.keys(enemyBook).sort());
  assert.equal(new Set(Object.values(roMonsters).map(r=>r.id)).size,96);
  for(const [id,r] of Object.entries(roMonsters)){
    const b=enemyBook[id];
    assert.equal(b.hitRate,b.level+b.dex);
    assert.equal(b.flee,b.level+b.agi);
    assert.equal(r.affinity.length,10);
    assert(r.grade>=1&&r.grade<=4&&r.hp>0&&r.max>=r.min&&r.drops.length);
    for(const elem of Object.keys(elements))assert(mobAffinity(id,elem)>=0);
    assert(monsterDetails(id).includes('#'+r.id));
  }
  assert.equal(mobAffinity('orc_lord','fire'),2);
  assert.equal(mobAffinity('king','wind'),1.75);
  for(const route of Object.keys(regions))for(const mode of Object.values(modes)){
    start('town');mapId=route;start('field');
    run.duration=mode.seconds;
    const kind=run.threat.local[0];
    const m=spawn(0,0,100,kind),hit=m.hitRate;
    const speed=fieldRoles[kind].speed*fieldPace*rhythm().speed;
    assert(Math.abs(m.speed-speed*(m.variant==='swift'?1.12:1))<1e-8);
    for(const [i,minute] of [0,2,5,8,12,16].entries()){
      run.time=minute*run.duration/20;
      run.sector=Math.floor(minute*3/20);
      run.sectorStart=run.sector*sectorLength();
      refreshThreat();
      assert.equal(run.threat.tier,i+1);
      const expected=fieldComposition(route,[0,0,0,1,2,3][i],Math.floor(sectorTime()/30));
      assert.deepEqual(run.threat.pool,expected.pool);
      assert(expected.pool.includes(spawn().kind));
      assert.equal(m.hitRate,hit+i);
      assert.equal(m.hp,Math.round(m.initialHp*(1+.03*i)));
    }
    run.time=run.duration;
    assert.equal(mobLimit(),400);
  }
  start('town');mapId='campo';start('field');
  enemies=[];
  assert(run.branch&&!run.quarry);
  assert.equal(run.chests.length,0);
  run.time=run.supplyAt;
  fieldWaves(.01);
  const chest=run.chests[0];
  assert(chest&&dist(chest,hero)>450);
  const b=run.branch;
  announceBranch(b);hero.x=b.x;hero.y=b.y;
  branchTick(.9);assert(!b.awake);
  branchTick(.11);assert(b.awake);
  endBranch(b,false);
  assert(!run.quarry&&!run.branch&&run.chests.includes(chest));
  openPortal(1);crossMap();
  assert.equal(run.chests.length,0);
  assert.equal(run.quarry,null);
  hero.invincible=0;
  hero.hp=hero.maxHp=1000;
  hero.stats.dodge=0;
  hero.stats.flee=0;
  enemies=[];
  const mob=spawn(0,0,0,'poring',{x:hero.x+10,y:hero.y},'summon');
  mob.elite=true;mob.nextSkill=Infinity;
  const random=Math.random;
  try{
    Math.random=()=>.5;
    moveEnemies(.01);
    assert(mob.attack.double);
    moveEnemies(mob.attack.windup+.001);
    assert(hero.hp<1000&&hero.invincible===.16);
    const hp=hero.hp;
    hurt(10,mob,true);
    assert.equal(hero.hp,hp);
    hero.invincible=0;
    moveEnemies(.19);
    assert(hero.hp<hp);
    inflictAilment('stagger');
    assert(afflicted('stagger'));
    run.time+=.5;inflictAilment('stagger');
    assert(!afflicted('stagger'));
    run.time+=2;inflictAilment('stagger');
    assert(afflicted('stagger'));
  }finally{Math.random=random}
  console.log('OK · 76 fichas, amenaza, densidad, cofres, Dead Branch, golpe doble y protección');
}
function pilotChecks(){
  const seen=new Set();
  for(const route of ['campo','payon','morroc','geffen']){
    const r=regions[route],routes=new Set();
    for(let seed=0;seed<4096;seed++){
      const picks=itinerary(route,seed);
      assert.deepEqual(picks,itinerary(route,seed));
      assert.equal(new Set(picks).size,3);
      assert.equal(picks[2],r.sectors.at(-1).boss);assert(bossStyles[picks[2]]?.phases);assert(picks.slice(0,2).every(id=>miniPool(r).includes(id)));
      routes.add(picks.join());
    }
    assert.equal(routes.size,miniPool(r).length*(miniPool(r).length-1));
    start('town');mapId=route;start('field');
    for(const [i,sector] of r.sectors.entries()){
      run.sector=routeFloors.findIndex(set=>set.includes(i));run.stage=run.sector+1;
      while(terrainIndex(run.sector,run.landSeed)!==i)run.landSeed++;
      loadSector();
      for(const kind of sector.alternate?(route==='campo'?[sector.boss,sector.alternate]:miniPool(r)):[sector.boss]){
        for(const card of weaponCards)assert(mobAffinity(kind,pieceElement({id:'knife'},card))>0);
        assert(cardPosition(kind)&&cardTable[kind]&&rewards[kind]);
        enemies=[];run.marks=[];hero.invincible=300;
        const boss=spawn(run.stage,0,120,kind);
        assert.equal(boss.phase,1);
        assert(boss.radius<=64);
        for(const key of enemyCycles[kind]){
          assert(enemySpells[key],key);
          run.marks=[];
          markGround(boss,key);
          const mark=boss.cast;
          drawThreats();
          updateMarks(mark.max+.001);
          assert(mark.released,key);
          drawThreats();
          if(mark.destination)assert(run.navigation.walkable(boss.x,boss.y),key);
          if(mark.art)seen.add(key);
        }
        run.marks=[];
        if(kind==='angeling'){
          markGround(boss,'wall');
          updateMarks(boss.cast.max+.001);
          assert(boss.wallUntil>run.time);
          // Simular el impacto de Auto Counter mientras se recorren las marcas.
          const hit=enemyHit;
          try{
            enemyHit=()=>damageMob(boss,1e6,0,true);
            markGround(boss,'holy');
            updateMarks(boss.cast.max+.001);
          }finally{enemyHit=hit}
          assert.equal(boss.def,enemyBook[kind].def);
          assert.equal(boss.wallUntil,0);
          assert.equal(run.marks.length,0);
        }else damageMob(boss,1e6,0,true);
        assert.equal(boss.phase,2);
        freezeMob(boss,2);
        assert(!boss.frozenUntil);
        run.time+=1;
        pickEnemySkill(boss,10);
        assert(boss.cast);
        assert.equal(boss.cast.key,[boss.style.second[0]].flat()[0]);
      }
    }
  }
  const active=new Set(Object.keys(bossStyles).flatMap(k=>enemyCycles[k]).filter(key=>bossArts[key]));
  assert.deepEqual(seen,active);
  const arc={x:0,y:0,r:120,inner:0,a:0,half:Math.PI/4};
  Object.assign(hero,{x:100,y:0});
  assert(insideThreat(arc));
  hero.x=-100;
  assert(!insideThreat(arc));
  const m=run.boss;
  hero.invincible=1;
  enemyHit(m,1,true,0,0,'neutral','silence');
  assert(!afflicted('silence'));
  hero.invincible=0;
  enemyHit(m,1,true,0,0,'neutral','silence');
  assert(afflicted('silence'));
  for(const id of Object.keys(bossAilments)){
    inflictAilment(id);
    assert(afflicted(id));
    run.time+=5;
    assert(!afflicted(id));
  }
  console.log('OK · 12 itinerarios, 20 jefes, '+seen.size+' ataques nuevos y estados');
}
function spellChecks(){
  ready=muted=true;
  profile=initRoster({...emptyProfile(),unlocked:Object.keys(jobs),selected:'mage'});
  mapId='campo';start('field');closeDialog();
  assert.equal(hero.skills[signatures.mage],1);
  const {book,release,tickStrikes,tickFields}=lab;
  const dummy=id=>{
    enemies=[];effects=[];hero.strikes=[];hero.fields=[];
    const m=spawn(0,0,90,'poring');m.hp=m.maxHp=1e6;
    hero.skills={[id]:3};recalculate();hero.sp=hero.maxSp;
    release(book[id],m);return m;
  };
  const stone=dummy('mg_stone');
  assert(stone.stoneUntil>run.time&&stone.hp===stone.maxHp);
  assert(!book.mg_stone.damage);
  const fire=dummy('mg_fireball');
  assert(fire.hp===fire.maxHp&&effects.some(e=>e.type==='fireball'));
  run.time+=1;tickStrikes();assert(fire.hp<fire.maxHp);
  const earth=dummy('mg_earth');
  for(let i=0;i<2;i++){
    const before=earth.hp;
    run.time+=.25;tickStrikes();assert(earth.hp<before);
  }
  assert.equal(effects.filter(e=>e.type==='spike').length,3);
  dummy('wz_stormgust');const startTime=run.time;
  for(let i=0;i<45;i++){run.time=startTime+i/10;tickFields();assert(hero.fields[0]?.blizzard)}
  run.time=startTime+4.51;tickFields();assert(!hero.fields.length);
  const p=profile;
  receive(p,'iron',3);receive(p,'ore',2);
  const items=['iron','ore'].map(id=>({id,name:id,kind:'supply',count:p[id]}));
  const first=q=>sortItems(items,q,'mage','recent')[0].id;
  assert.equal(first(p),'ore');receive(p,'iron',1);assert.equal(first(restoreProfile(p)),'iron');
  const old=storeEquipment(p,'knife'),fresh=storeEquipment(p,'knife');
  const gear=[old,fresh].map(id=>({id,kind:'gear'}));
  assert.equal(sortItems(gear,restoreProfile(p),'mage','recent')[0].id,fresh);
  for(const atlas of Object.values(avatarAtlases))for(const job of Object.keys(jobs))
    for(let face=0;face<8;face++)assert.equal(atlas.clips[job]['hurt'+face].length,1,job);
  console.log('OK · Control sin daño, impactos, ventisca, adquisición y 592 poses de daño');
}
module.exports=env;
if(require.main===module)for(const check of [checks,professionChecks,easyChecks,threatChecks,pilotChecks,arenaChecks14,contactChecks,cadenceChecks,journalChecks,walkChecks,spellChecks])
  vm.runInContext('('+check.toString()+')()',env,{filename:check.name});
