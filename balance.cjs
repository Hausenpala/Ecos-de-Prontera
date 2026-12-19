'use strict';
// Contratos de datos y cuentas. Importar la VM no ejecuta checks ni inicia una aventura.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const env=require('./tests.cjs');
function audit(){
  const p=initRoster(emptyProfile());
  assert.deepEqual(p.unlocked,['sword','knight']);
  assert.equal(p.selected,'sword');
  assert.equal(p.loadouts.sword.weapon,'blade');
  assert(!p.gear.training);
  assert(possibleJobs(p).includes('novice'));
  const old=initRoster(loadProfile({unlocked:['novice','super'],selected:'super',soul:87,gear:{training:{plus:5}}}));
  assert.equal(old.selected,'novice');
  assert.equal(old.gear.training.plus,5);
  assert.equal(old.soul,87);
  assert.deepEqual(initRoster(loadProfile(JSON.parse(JSON.stringify(old)))),old);
  assert.deepEqual(heirs('mage'),['wizard','sage']);
  assert.deepEqual(lineage('professor'),['mage','sage','professor']);
  const alt=initRoster(loadProfile({unlocked:['professor'],characters:{
    mage:{xp:159,look:{sex:'f',hair:salonFrames.cuts.at(-1)}},archer:{look:{sex:'x',hair:999}}}}));
  assert.deepEqual(career(alt,'high').look,career(alt,'professor').look);
  assert.deepEqual(career(alt,'archer').look,defaultLook);
  assert.deepEqual(career(old,'novice').look,defaultLook);
  assert.deepEqual(career(initRoster(loadProfile(JSON.parse(JSON.stringify(alt)))),'sage'),
    {xp:159,look:{sex:'f',hair:salonFrames.cuts.at(-1)}});
  assert.equal(guildQuests.sage.weapon,'grimoire');
  const grimoire=storeEquipment(alt,'grimoire');
  assert(equipGear(alt,'sage',1,grimoire,'weapon',true));
  assert.equal(activeGear(alt,'professor').weapon,grimoire);
  for(const job of ['mage','wizard','high'])assert(!fitsJob(equipment.grimoire,job));
  assert(!fitsJob(equipment.survivalrod,'professor'));
  for(const id of Object.keys(jobs)){
    if(jobs[id].from&&!p.unlocked.includes(id))assert(guildQuests[id],id);
  }
  // Las cuatro bases pendientes tienen una vía determinista. Knight es el sello inicial.
  assert.deepEqual([...baseMissionIds].sort(),baseJobs.filter(id=>id!=='sword').sort());
  const migrated=initRoster(loadProfile({unlocked:['sword'],soul:17,vouchers:2,misses:6,
    baseProgress:{archer:119,thief:-8,mage:300,invalid:1}}));
  assert.equal(migrated.soul,147);
  assert(!('misses' in migrated||'vouchers' in migrated));
  assert.deepEqual(migrated.baseProgress,{archer:119,thief:0,mage:900,novice:0});
  assert.deepEqual(initRoster(loadProfile(JSON.parse(JSON.stringify(migrated)))),migrated);
  creditBaseQuests(migrated,{route:'campo',mob:{kind:'creamy',summoned:true}});
  creditBaseQuests(migrated,{route:'payon',won:true});
  assert(!questState(migrated,'archer').ready&&!questState(migrated,'novice').ready);
  migrated.baseProgress.archer=349;
  creditBaseQuests(migrated,{route:'campo',mob:{kind:'hornet'}});
  creditBaseQuests(migrated,{route:'campo',mob:{kind:'creamy'}});
  creditBaseQuests(migrated,{route:'campo',won:true});
  assert.equal(migrated.baseProgress.archer,350);
  assert.equal(migrated.baseProgress.novice,1);
  assert(!questState(initRoster(loadProfile(JSON.parse(JSON.stringify(migrated)))),'novice').ready);
  creditBaseQuests(migrated,{route:'campo',won:true});
  assert.deepEqual(possibleJobs(migrated),['thief']);
  const progress=initRoster(emptyProfile());
  creditBaseQuests(progress,{route:'payon',mob:{kind:'wolf',hunt:{}}});
  creditBaseQuests(progress,{route:'payon',mob:{kind:'wolf',summoned:true}});
  assert.equal(progress.baseProgress.mage,1);
  assert.equal(progress.baseProgress.thief,0);
  for(let i=0;i<7;i++)creditBaseQuests(migrated,{route:'campo',mob:{huntLeader:true}});
  for(const id of baseMissionIds)assert(questState(migrated,id).ready);
  for(const free of [false,true]){
    const table=drawTable({...p,misses:6},free);
    assert.equal(Object.values(table).reduce((n,w)=>n+Math.round(w*100),0),10000);
    assert.equal(table.job,free ? .06 : .2);
    const full=drawTable(migrated,free);
    assert.equal(full.job,0);
    assert.equal(full.rare,table.rare+table.job);
    const roll=initRoster({...emptyProfile(),soul:650});
    for(let i=0;i<7;i++)assert.equal(awardDraw(roll,free,()=>.2).kind,'zeny');
    const prize=awardDraw(roll,free,()=>free ? .9993 : .998);
    assert.equal(prize.kind,'job');
    assert(baseMissionIds.includes(prize.id)&&!possibleJobs(roll).includes(prize.id));
    assert(roll.loadouts[prize.id].weapon);
    assert.equal(roll.soul,free?650:130);
    const counts={zeny:0,normal:0,rare:0,job:0,card:0};
    for(let i=0;i<10000;i++){
      const account=initRoster({...emptyProfile(),soul:65});
      const reward=awardDraw(account,free,()=>(i+.5)/10000,'payon');
      counts[reward.kind]++;
      assert.equal(account.soul,free?65:0);
      assert.equal(account.zeny,reward.zeny||0);
      if(reward.kind==='normal'||reward.kind==='rare'){
        const copy=account.gear[reward.uid];
        assert.equal(!!equipment[copy.id].rare,reward.kind==='rare');
        assert.equal(copy.grade,free?1:0);
        assert.equal(copy.origin,free?'payon':'kafra');
      }
      if(reward.kind==='card')assert.equal(account.cards[reward.id],1);
    }
    assert.deepEqual(counts,free?{zeny:6000,normal:3690,rare:300,job:6,card:4}:
      {zeny:5000,normal:4170,rare:800,job:20,card:10});
  }
  for(const [id,q] of Object.entries(guildQuests)){
    assert(q.job<=limits.job&&q.job>=17);
    const from=jobs[id].from;
    const account=initRoster({...emptyProfile(),unlocked:[from],jobPeak:{[from]:q.job-1},...q.items});
    assert(!questState(account,id).ready,id);
    account.jobPeak[from]++;
    assert(questState(account,id).ready,id);
  }
  for(const [tier,pool] of Object.entries(drawGear)){
    assert.equal(new Set(pool).size,pool.length);
    for(const id of pool)assert.equal(!!equipment[id].rare,tier==='rare',id);
  }
  for(const [id,m] of Object.entries(equipment)){
    assert(exists(gearIcon({id})),id);
    assert(gearSlots[m.place]&&(!m.job||jobs[m.job]),id);
    const stats=pieceStats(newGear(id));
    assert(Object.keys(stats.stats).every(k=>attributes[k]),id);
    assert(id==='shirt'||Object.values(starterWeapons).includes(id)||hatRecipes[id]||
      Object.keys(monsters).some(k=>gearSources(k).includes(id)),id);
  }
  for(const [id,price] of Object.entries(hatRecipes)){
    const artisan=initRoster({...emptyProfile(),...price});
    assert(craftHat(artisan,id),id);
    for(const key of Object.keys(price))assert.equal(artisan[key],0);
    Object.assign(artisan,price);
    assert(!craftHat(artisan,id));
    assert.equal(artisan.zeny,price.zeny);
  }
  assert(exists('comb')&&exists('salon')&&salonFrames.cuts.length>=4);
  const checkTile=tile=>assert(tile&&salonFrames.boxes[tile[0]]&&tile.slice(0,3).every(Number.isFinite));
  salonFrames.stylist.forEach(checkTile);
  for(const sex of ['m','f']){
    for(const job of Object.keys(jobs)){
      const atlas=spriteAtlas(job,{sex}),clips=atlas.clips[job];
      for(const clip of ['idle','walk','cast','attack',...(['sage','professor'].includes(job)?['book']:[])])
        for(let d=0;d<8;d++)assert(clips[clip+d]?.length,job+' '+clip+d);
      for(const frames of Object.values(clips))frames.forEach((frame,t)=>{
        checkTile(frame);
        assert(frame.slice(3,6).every(Number.isFinite));
        if(frame[6])checkTile(frame[6]);
        for(const cut of salonFrames.cuts){
          const heads=atlas.heads[cut][frame[3]];
          checkTile(heads[t]||heads[0]);
        }
      });
    }
    for(const [id,e] of Object.entries(equipment))if(e.place==='head')
      assert(sex==='f'?workshopFrames.hats[id+'_f']:workshopFrames.hats[id]||atlasFrames.headgear[id],id);
  }
  for(const [id,models] of Object.entries(workshopFrames.cloaks)){
    assert(hatRecipes[id]&&equipment[id].place==='cloak'&&exists(id));
    for(const sex of ['m','f'])for(const job of Object.keys(jobs)){
      const animations=models[(job==='hyper'?'super':job)+(sex==='f'?'_f':'')];
      for(const frames of Object.values(spriteAtlas(job,{sex}).clips[job])){
        frames.forEach((frame,i)=>{
          const sequence=animations[frame[3]];
          const pose=workshopFrames.poses[sequence?.[i]??sequence?.[0]];
          assert(pose&&workshopFrames.boxes[pose[0]]&&pose.every(Number.isFinite),id+' '+job+' '+frame[3]);
        });
      }
    }
  }
  // Límites aritméticos del reloj, sin ejecutar update, IA ni renderizado.
  const savedRun=run;
  for(const mode of Object.values(modes)){
    run={sector:1,sectorStart:451,time:451,duration:mode.seconds,bosses:itinerary('campo')};
    assert.equal(sectorTime(),0);
    assert.equal(routeTime(),mode.seconds/4);
    run.time+=mode.seconds;
    assert.equal(sectorTime(),mode.seconds/4);
    assert.equal(mapProgress(),.5);
  }
  run={time:0};
  const unit={job:'sword',level:1,jobLevel:1,powers:startingStats('sword')};
  const base=statsFor(unit,p);
  const traveler=initRoster(emptyProfile());
  for(const [id,place] of [['poringpack','cloak'],['lunacap','head']]){
    const uid=storeEquipment(traveler,id);
    assert(equipGear(traveler,'sword',1,uid,place));
  }
  const loaded=initRoster(loadProfile(JSON.parse(JSON.stringify(traveler))));
  assert.equal(statsFor(unit,loaded).pickup,base.pickup+12);
  assert.equal(activeGear(loaded,'knight').head,'lunacap');
  assert.equal(activeGear(loaded,'knight').cloak,'poringpack');
  const earned=statsFor({...unit,jobLevel:15},p);
  const inherited=statsFor({...unit,job:'knight',pastJob:14},p);
  assert.equal(base.range,55);
  assert.equal(earned.strikeBonus,inherited.strikeBonus);
  assert(earned.strikeBonus>base.strikeBonus && earned.hit>base.hit);
  const boosted=statsFor(unit,{...p,talents:Object.fromEntries(Object.keys(soulStats).map(id=>[id,5]))});
  assert(boosted.speed>base.speed&&boosted.interval<base.interval&&boosted.pickup>base.pickup);
  assert(boosted.ward>base.ward&&boosted.criticalFactor>base.criticalFactor);
  run=savedRun;
  const materials=Object.values(rewards).map(r=>r.special).filter(Boolean);
  assert.equal(new Set(materials).size,materials.length);
  for(const id of materials)assert(supplies[id]&&exists(id),id);
  for(const cost of [...Object.values(hatRecipes),...Object.values(guildQuests).map(q=>q.items)]){
    for(const id of Object.keys(cost)){
      if(id==='zeny')continue;
      assert(supplies[id]&&materialSources(id).length,id);
    }
  }
  for(const [id,actions] of Object.entries(workshopFrames.hats)){
    const model=id.replace(/_f$/,'');
    assert(equipment[model]?.place==='head'&&exists(model)&&(id.endsWith('_f')||hatRecipes[id]));
    for(let d=0;d<8;d++)assert(actions[d]?.[0],id+' '+d);
    for(const frame of actions.flat())if(frame)assert(workshopFrames.boxes[frame[0]]);
  }
  for(const id of Object.keys(soulStats)){
    assert.equal(soulBonus(p,id),0);
    assert.equal(talentPrice(p,id),35);
    const capped=initRoster({...p,talents:{[id]:100}});
    assert.equal(soulRank(capped,id),5);
  }
  // Dar a la tirada de equipo y a la de rareza sus valores límite por separado.
  const drawAt=(mob,gear,rarity)=>{
    const values=[1,1,1,gear,rarity,0],earned={items:[]};
    rollEquipment({kind:'creamy',...mob},earned,()=>values.shift(),1);
    return earned.gear;
  };
  for(const [mob,rate,rare] of [[{},.0011,.06],[{elite:true},.009,.22],[{huntLeader:true},.40,.33],
    [{king:true,stage:2},.45,.33],[{king:true,stage:4},1,.60]]){
    assert(!drawAt(mob,rate,0));
    assert(equipment[drawAt(mob,rate-.00001,rare-.00001)].rare);
    assert(!equipment[drawAt(mob,rate-.00001,rare)].rare);
  }
  for(const [id,r] of Object.entries(rewards)){
    const pool=gearSources(id);
    assert(pool.length&&new Set(pool).size===pool.length,id);
    assert.equal(pool.length,1+(extraDrops[id]?.length||0),id);
    assert(supplies[r.misc]&&(!r.food||pickups[r.food]),id);
    assert(rollLoot({kind:id,sector:3,stage:4,king:true},()=>.9999).gear,id);
    assert(!rollLoot({kind:id,sector:0},()=>.9999).gear,id);
  }
  assert(playlist.some(t=>t.file==='08.mp3'&&t.title==='Theme of Prontera'));
  assert.equal(pickups.potion.hpPercent,20);
  assert.equal(dropRates.potion,.012);
  console.log('Contratos OK · perfil, misiones, 20.000 intervalos de gacha, '+Object.keys(equipment).length+' equipos, '+Object.keys(workshopFrames.cloaks).length+' accesorios de espalda, '+materials.length+' exclusivos, '+Object.keys(hatRecipes).length+' recetas y '+Object.keys(soulStats).length+' mejoras.');
}
vm.runInContext('('+audit.toString()+')()',env);
if(!fs.statSync(path.join(__dirname,'BGM','08.mp3')).size)throw Error('Falta Theme of Prontera');
for(const name of ['salon','workshop']){
  const png=fs.readFileSync(path.join(__dirname,'assets',name+'.png'));
  for(const [x,y,w,h] of vm.runInContext(name+'Frames.boxes',env)){
    if(x<0||y<0||w<=0||h<=0||x+w>png.readUInt32BE(16)||y+h>png.readUInt32BE(20))throw Error('Caja fuera de '+name);
  }
}
