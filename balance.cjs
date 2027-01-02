'use strict';
// Contratos de datos y cuentas. Importar la VM no ejecuta checks ni inicia una aventura.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const env=require('./tests.cjs');
function audit(){
  // Conectividad geométrica en una cuadrícula de 10 px. No inicia el juego.
  const city=townMap,open=(x,y)=>cityWalkable(city,x,y,townServices);
  assert(open(...city.spawn)&&!open(...city.fountain)&&!open(500,455));
  const queue=[city.spawn],seen=new Set();
  for(let i=0;i<queue.length;i++){
    const [x,y]=queue[i];
    for(const next of [[x-10,y],[x+10,y],[x,y+10],[x,y-10]]){
      const key=next.join();
      if(!seen.has(key)&&open(...next)){seen.add(key);queue.push(next)}
    }
  }
  for(const [cx,cy] of city.landmarks)assert(queue.some(([x,y])=>Math.hypot(cx-x,cy-y)<12),[cx,cy].join());
  const spawn={x:city.spawn[0],y:city.spawn[1]};
  for(const npc of townServices){
    assert(queue.some(([x,y])=>Math.hypot(npc.x-x,npc.y-y)<50),npc.name);
    assert(!canTalk(npc,spawn),npc.name);
    const path=cityPath(spawn,npc,true);
    assert(path.length && canTalk(npc,path.at(-1)),npc.name);
    for(const [i,p] of path.entries())assert(streetLine(i?path[i-1]:spawn,p),npc.name);
  }
  for(const n of neighbors)for(const [i,[x,y]] of n.path.entries()){
    const [a,b]=n.path[(i+1)%n.path.length];
    assert(streetLine({x,y},{x:a,y:b}),n.sprite+' '+[x,y,a,b]);
  }
  for(const id of Object.keys(monsters)){
    if(monsters[id].native){
      for(let i=0;i<8;i++)assert(visitorFrames.clips[id]['death'+i].length);
      continue;
    }
    assert.equal(falls.deaths[id].length,8);
    assert(falls.deaths[id].every(poses=>poses.length && poses.every(([i])=>falls.boxes[i])));
  }
  assert(enemyCycles.king.includes('jellyFan')&&bossStyles.king.third.length===3&&enemySpells.jellyFan[1]<1&&enemyElements.jellyFan==='water');
  const p=initRoster(emptyProfile());
  assert.deepEqual(p.unlocked,['sword','knight']);
  assert.equal(p.selected,'sword');
  assert.equal(p.loadouts.sword.weapon,'blade');
  assert(!p.gear.training);
  assert.deepEqual(possibleJobs(p).sort(),['acolyte','archer','mage','merchant','thief']);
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
    {xp:159,look:{sex:'f',hair:salonFrames.cuts.at(-1)},talents:normalizeTalents()});
  assert.equal(guildQuests.sage.weapon,'grimoire');
  const grimoire=storeEquipment(alt,'grimoire');
  assert(equipGear(alt,'sage',1,grimoire,'weapon',true));
  assert.equal(activeGear(alt,'professor').weapon,grimoire);
  for(const job of ['mage','wizard','high'])assert(!fitsJob(equipment.grimoire,job));
  for(const job of ['mage','professor','acolyte','highpriest'])assert(fitsJob(equipment.survivalrod,job));
  assert(!fitsJob(equipment.survivalrod,'knight'));
  for(const id of Object.keys(jobs)){
    if(jobs[id].from&&!p.unlocked.includes(id))assert(guildQuests[id],id);
  }
  // Las cuatro bases pendientes tienen una vía determinista. Knight es el sello inicial.
  assert.deepEqual([...baseMissionIds].sort(),baseJobs.filter(id=>id!=='sword').sort());
  const migrated=initRoster(loadProfile({unlocked:['sword'],soul:17,vouchers:2,misses:6,
    baseProgress:{archer:119,thief:-8,mage:300,invalid:1}}));
  assert.equal(migrated.soul,147);
  assert(!('misses' in migrated||'vouchers' in migrated));
  assert.deepEqual(migrated.baseProgress,{acolyte:0,merchant:0,archer:119,thief:0,mage:900,novice:0});
  assert.deepEqual(initRoster(loadProfile(JSON.parse(JSON.stringify(migrated)))),migrated);
  creditBaseQuests(migrated,{route:'campo',mob:{kind:'creamy',summoned:true}});
  creditBaseQuests(migrated,{route:'payon',won:false});
  assert(!questState(migrated,'archer').ready&&!questState(migrated,'novice').ready);
  migrated.baseProgress.archer=349;
  creditBaseQuests(migrated,{route:'campo',mob:{kind:'hornet'}});
  creditBaseQuests(migrated,{route:'campo',mob:{kind:'creamy'}});
  creditBaseQuests(migrated,{route:'campo',won:true});
  assert.equal(migrated.baseProgress.archer,350);
  assert.equal(migrated.baseProgress.novice,1);
  assert(!questState(initRoster(loadProfile(JSON.parse(JSON.stringify(migrated)))),'novice').ready);
  creditBaseQuests(migrated,{route:'payon',won:true});
  assert.deepEqual(possibleJobs(migrated),['acolyte','merchant','thief']);
  for(let i=0;i<150;i++)creditBaseQuests(migrated,{route:'campo',mob:{kind:'poring'}});
  const progress=initRoster(emptyProfile());
  creditBaseQuests(progress,{route:'payon',mob:{kind:'wolf',hunt:{}}});
  creditBaseQuests(progress,{route:'payon',mob:{kind:'wolf',summoned:true}});
  creditBaseQuests(progress,{route:'campo',mob:{kind:'poring'}});
  assert.equal(progress.baseProgress.mage,2);
  assert.equal(progress.baseProgress.thief,0);
  for(let i=0;i<7;i++)creditBaseQuests(migrated,{route:'campo',mob:{huntLeader:true}});
  assert.equal(migrated.passport.wins,0);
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
        assert.equal(copy.quality,free&&i>=5000?2:1);assert.equal(!!copy.affix,copy.quality>1);
        assert.equal(copy.origin,free?'payon':'kafra');
      }
      if(reward.kind==='card'){assert.equal(account.passport.oca,1);assert(!Object.keys(account.cards).length)}
    }
    assert.deepEqual(counts,free?{zeny:6000,normal:3690,rare:300,job:6,card:4}:
      {zeny:5000,normal:4170,rare:800,job:20,card:10});
  }
  for(const [id,q] of Object.entries(guildQuests)){
    const from=jobs[id].from;
    assert(q.job<=jobLimit(from)&&q.job===(from==='novice'?10:jobs[from].from?20:newCareers.some(t=>t[0]===id)?15:17),id);
    const account=initRoster({...emptyProfile(),unlocked:[from],jobPeak:{[from]:q.job-1},...q.items});
    assert(!questState(account,id).ready,id);
    account.jobPeak[from]++;
    assert.equal(account.passport.wins,0);
    assert(questState(account,id).ready,id);
    moveKafraBatch(account,'misc');
    assert(questState(account,id).ready,id);
    assert(spendMaterials(account,q.items));
    for(const key of Object.keys(q.items))assert.equal(materialBalance(account,key).total,0);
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
    assert(id==='shirt'||Object.values(starterWeapons).includes(id)||hatRecipes[id]||drawGear.rare.includes(id)||
      Object.keys(monsters).some(k=>gearSources(k).includes(id)),id);
  }
  for(const [id,price] of Object.entries(hatRecipes)){
    const artisan=initRoster({...emptyProfile(),...price});
    if(hatHunts[id]){
      const [kind,goal]=hatHunts[id];
      assert(monsters[kind]&&goal>0&&!craftHat(artisan,id));
      creditBaseQuests(artisan,{mob:{kind,summoned:true}});
      assert.equal(huntProgress(artisan,id),0);
      for(let i=0;i<goal;i++)creditBaseQuests(artisan,{mob:{kind}});
      assert.equal(huntProgress(initRoster(loadProfile(JSON.parse(JSON.stringify(artisan)))),id),goal);
    }
    moveKafraBatch(artisan,'misc');
    assert(craftHat(artisan,id),id);
    for(const key of Object.keys(price))assert.equal(materialBalance(artisan,key).total,0);
    Object.assign(artisan,price);
    assert(!craftHat(artisan,id));
    assert.equal(artisan.zeny,price.zeny);
  }
  const bank=initRoster({...emptyProfile(),iron:2,ore:1,storage:{iron:7,ore:3}});
  const before=JSON.stringify(bank);
  assert(!spendMaterials(bank,{iron:9,ore:5}));
  assert.equal(JSON.stringify(bank),before);
  assert(forge(bank,'blade','slot'));
  assert.deepEqual(materialBalance(bank,'iron'),{bag:0,stored:3,total:3});
  assert.deepEqual(materialBalance(bank,'ore'),{bag:0,stored:2,total:2});
  bank.storage.phracon=1;
  bank.zeny=smithCost(bank.gear.blade).zeny;
  assert(forge(bank,'blade','upgrade'));
  assert.equal(bank.storage.phracon,0);
  assert.equal(bank.zeny,0);
  const testItems=['guard','guard','guard','guard','guard','guard'].map(()=>storeEquipment(bank,'guard'));
  bank.gear[testItems[0]].plus=2;
  bank.gear[testItems[1]].slot=true;
  bank.gear[testItems[2]].quality=2;
  assert.equal(moveKafraBatch(bank,'duplicates'),3);
  assert(testItems.slice(0,3).every(uid=>!bank.gear[uid].stored));
  assert(testItems.slice(3).every(uid=>bank.gear[uid].stored));
  const items=[{id:'ore',kind:'supply',name:'Oridecon',count:8},
    {id:bank.starters.sword,kind:'gear',compatible:true,active:true},
    {id:'iron',kind:'supply',name:'Hierro',count:12},
    {id:'blade',kind:'gear',compatible:true,active:true},
    {id:'apple',kind:'card',name:'Carta de Ángel',count:1}];
  const ordered=(order,q)=>sortItems(items,bank,'sword',order,q).map(i=>i.id);
  assert.deepEqual(ordered('smart').slice(0,2),['blade',bank.starters.sword]);
  assert.deepEqual(ordered('count').slice(0,2),['iron','ore']);
  assert.deepEqual(ordered('name','ANGEL'),['apple']);
  assert.equal(items[0].id,'ore');
  assert(exists('comb')&&exists('salon')&&salonFrames.cuts.length>=4);
  const checkTile=tile=>assert(tile&&salonFrames.boxes[tile[0]]&&tile.slice(0,3).every(Number.isFinite));
  salonFrames.stylist.forEach(checkTile);
  for(const job of ['bard','dancer','clown','gypsy']){
    const m=spriteAtlas(job,{sex:'m'}),f=spriteAtlas(job,{sex:'f'});
    assert.deepEqual(m.clips[job],f.clips[job]);
    assert.notEqual(m.heads,f.heads);
    for(const poses of Object.values(workshopFrames.cloaks))assert.deepEqual(poses[job],poses[job+'_f']);
  }
  for(const sex of ['m','f']){
    const {clips}=spriteAtlas('archer',{sex});
    assert.notEqual(clips.bard.idle0[0][0],clips.dancer.idle0[0][0]);
    assert.notEqual(clips.clown.idle0[0][0],clips.gypsy.idle0[0][0]);
    for(const job of Object.keys(jobs)){
      const atlas=spriteAtlas(job,{sex}),clips=atlas.clips[job];
      for(const clip of ['idle','walk','cast','attack',...(['sage','professor'].includes(job)?['book']:[]),
        ...(['bard','clown','dancer','gypsy'].includes(job)?['bow']:[])])
        for(let d=0;d<8;d++)assert(clips[clip+d]?.length,job+' '+clip+d);
      if(['bard','clown','dancer','gypsy'].includes(job))for(let d=0;d<8;d++)
        assert(clips['attack'+d].every(f=>f[6]),job+' arma '+sex+d);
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
    for(const [id,e] of Object.entries(equipment))if(headPlaces.includes(e.place)&&!e.wings){
      const model=e.icon||id;
      assert(sex==='f'?workshopFrames.hats[model+'_f']:workshopFrames.hats[model]||atlasFrames.headgear[model],id);
    }
  }
  for(const [id,models] of Object.entries(workshopFrames.cloaks)){
    assert(equipment[id].place===(equipment[id].wings?'headMid':'cloak')&&exists(id));
    if(id.endsWith('wings'))assert(!hatRecipes[id]&&drawGear.rare.includes(id)&&!craftHat(p,id));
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
  assert(chestInRange(900,0)&&!chestInRange(0,-1151));
  for(const mode of Object.values(modes))for(const route of Object.keys(regions)){
    for(const [sector,[from,to]] of [[1,3],[3,5],[5,6]].entries()){
      run={route,sector,sectorStart:30,time:30,duration:mode.seconds,bosses:itinerary(route)};
      assert.equal(pressureLevel(),from);
      let prevRate=0,prevSight=0,prevLimit=0;
      for(let i=0;i<=100;i++){
        run.time=30+sectorLength()*i/100;
        assert(waveRate()>prevRate&&patrolSight()>prevSight&&mobLimit()>=prevLimit);
        prevRate=waveRate();prevSight=patrolSight();prevLimit=mobLimit();
      }
      assert.equal(pressureLevel(),to);
      assert.equal(mobLimit(),[55,80,120,175,270,400][to-1]);
      assert.equal(waveRate(),[.6,1,1.6,2.4,3.6,5][to-1]*regions[route].density);
    }
  }
  console.log('OK · curva de densidad y alcance en 3 tramos × 4 regiones × 2 modos');
  for(const mode of Object.values(modes)){
    run={sector:1,sectorStart:451,time:451,duration:mode.seconds,bosses:itinerary('campo')};
    assert.equal(sectorTime(),0);
    assert.equal(routeTime(),mode.seconds/3);
    run.time+=mode.seconds;
    assert.equal(sectorTime(),mode.seconds/3);
    assert.equal(mapProgress(),2/3);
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
  assert.equal(base.range,60);
  const addStat=(key,n)=>statsFor({...unit,powers:{...unit.powers,[key]:n}},p);
  const dex=addStat('dex',40),agi=addStat('agi',40);
  const cd=(id,s)=>cooldownFor({id,delay:10},s);
  assert.equal(dex.interval,base.interval);
  assert(agi.interval<base.interval&&agi.range===base.range+8);
  assert(cd('mg_firebolt',dex)<cd('mg_firebolt',base)&&cd('mg_firebolt',agi)===cd('mg_firebolt',base));
  assert(cd('sm_bash',agi)<cd('sm_bash',base)&&cd('sm_bash',dex)===cd('sm_bash',base));
  assert.equal(cd('lk_berserk',agi),10);
  assert.equal(addStat('str',10).angle-addStat('str',9).angle,5);
  assert.equal(addStat('luck',10).dodge,.01);
  for(const {family} of Object.values(jobs)){
    const bare=defenseFor(family,{def:0,mdef:0},{},70,70);
    const armored=defenseFor(family,{def:12,mdef:8},{},70,70);
    assert(bare.def===7&&bare.mdef<=14&&armored.def===19&&armored.mdef>bare.mdef,family);
  }
  for(const [id,item] of Object.entries(equipment))if(headPlaces.includes(item.place))
    assert(!!hatRecipes[id]!==drawGear.rare.includes(id)&&!drawGear.normal.includes(id),id);
  for(const roll of [.019,.05,.061]){
    const items=rollLoot({kind:'pecopeco',king:true,stage:1},()=>roll).items;
    assert.equal(items.includes('plume'),roll<.02);
    assert.equal(items.includes('feather'),roll<.06);
  }
  assert.equal(earned.strikeBonus,inherited.strikeBonus);
  assert(earned.strikeBonus>base.strikeBonus && earned.hit>base.hit);
  const improved=structuredCopy(p);
  function structuredCopy(o){return JSON.parse(JSON.stringify(o))}
  improved.clRanks.sword=normalizeTalents(Object.fromEntries(Object.keys(soulStats).map(id=>[id,5])));
  const boosted=statsFor(unit,improved);
  assert.equal(boosted.hit,base.hit+5);
  assert.equal(soulRank(improved,'hit','knight'),5);
  assert.equal(soulRank(improved,'hit','mage'),0);
  const legacyUpgrades=initRoster(loadProfile({unlocked:['mage','sword'],talents:{force:3,skip:2}}));
  assert(!Object.hasOwn(legacyUpgrades,'talents'));
  assert.equal(legacyUpgrades.characters.mage.talents.force,7);
  legacyUpgrades.characters.sword.talents.force++;
  assert.equal(legacyUpgrades.characters.mage.talents.force,7);
  assert.equal(legacyUpgrades.characters.sword.talents.skip,2);
  assert.deepEqual(initRoster(loadProfile(structuredCopy(legacyUpgrades))),legacyUpgrades);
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
    assert(headPlaces.includes(equipment[model]?.place)&&exists(model)&&(hatRecipes[model]||drawGear.rare.includes(model)));
    for(let d=0;d<8;d++)assert(actions[d]?.[0],id+' '+d);
    for(const frame of actions.flat())if(frame)assert(workshopFrames.boxes[frame[0]]);
  }
  for(const id of Object.keys(soulStats)){
    assert.equal(soulBonus(p,id),0);
    assert.equal(talentPrice(p,id),id==='hit'?18:10);
    assert.equal(Array.from({length:talentLimit(id)},(_,n)=>rankPrice(id,n)).reduce((a,b)=>a+b),id==='hit'?810:280);
    const capped=initRoster(loadProfile({selected:'sword',talents:{[id]:100}}));
    assert(soulRank(capped,id)<=talentLimit(id));
    const old={hit:1,force:1.6,ward:1.6,stride:1.2,haste:1.2,critical:2.4,fortune:3.2,wisdom:2.4,reach:6.4};
    for(let n=0;n<=8;n++){
      const prior=initRoster(loadProfile({characters:{sword:{talents:{[id]:n}}}}));
      assert(prior.characters.sword.talents[id]*soulStats[id][1]+1e-8>=n*old[id]);
      assert.deepEqual(initRoster(structuredCopy(prior)),prior);
    }
  }
  const shared=initRoster(loadProfile({talents:{wisdom:8}}));
  assert.equal(shared.soul,120);
  assert.equal(soulBonus(shared,'wisdom','knight'),0);assert.equal(shared.characters.sword.talents.wisdom,20);
  assert.equal(restoreProfile(structuredCopy(shared)).soul,120);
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
    assert(pool.every(key=>(equipment[key].place!=='head'||key==='mortsash'&&monsters[id].native)&&!key.endsWith('wings')),id);
    assert.equal(pool.length,1+(extraDrops[id]?.length||0),id);
    assert(supplies[r.misc]&&(!r.food||pickups[r.food]),id);
    assert(rollLoot({kind:id,sector:3,stage:4,king:true},()=>.9999).gear,id);
    assert(!rollLoot({kind:id,sector:0},()=>.9999).gear,id);
  }
  assert(playlist.some(t=>t.file==='08.mp3'&&t.title==='Theme of Prontera'));
  assert.equal(pickups.potion.hpPercent,5);
  assert.equal(dropRates.potion,.008);
  console.log('Contratos OK · perfil, misiones, 20.000 intervalos de gacha, '+Object.keys(equipment).length+' equipos, '+Object.keys(workshopFrames.cloaks).length+' accesorios de espalda, '+materials.length+' exclusivos, '+Object.keys(hatRecipes).length+' recetas y '+Object.keys(soulStats).length+' mejoras.');
}
vm.runInContext('('+audit.toString()+')()',env);
// Solo datos y componentes aislados. Sin inicializar el juego ni avanzar el reloj.
function arenaChecks(){
  profile=initRoster(emptyProfile());
  zone='town';
  hero={job:'sword',level:1,jobLevel:1,powers:startingStats('sword'),hp:30,maxHp:100,sp:10,maxSp:30};
  const add=id=>storeEquipment(profile,id);
  for(const id of ['guard','brooch','saber'])profile.gear[add(id)].stored=true;
  Object.assign(profile.storage,{iron:2,jelly:3});
  assert(!Object.hasOwn(bagTabs,'storage'));
  assert.equal(inventorySlots('storage').length,5);
  for(const [tab,id] of Object.entries({weapons:'saber',wear:'brooch',armor:'guard',metals:'iron',materials:'jelly'})){
    assert.deepEqual(inventorySlots(tab).map(s=>s.id),[id]);
    assert(!inventorySlots('all').some(s=>s.id===id));
  }
  assert.equal(moveKafraBatch(profile,'retrieveAll','metals'),2);
  assert.equal(profile.storage.jelly,3);
  assert.equal(moveKafraBatch(profile,'retrieveAll','weapons'),1);
  assert.equal(inventorySlots('storage').length,3);
  $('dialog').getBoundingClientRect=()=>({top:0,bottom:45});
  openBag('storage');
  assert.notEqual(dialog,'bag');
  Object.assign(hero,cityPath({x:townMap.spawn[0],y:townMap.spawn[1]},townServices.find(n=>n.id==='kafra'),true).at(-1));
  kafraMenu();openBag('storage');
  assert($('dialog').innerHTML.includes('data-tab="metals"')&&!$('dialog').innerHTML.includes('class="paperDoll"'));
  closeDialog();
  zone='field';
  run={startCL:4,time:0,route:'campo',sector:0,sectorStart:0,duration:1200,bosses:itinerary('campo'),
    stage:0,kills:0,chests:[],loot:{soul:0,iron:0,ore:0}};
  initSkills();
  for(const mode of Object.values(modes)){
    run.duration=mode.seconds;
    for(const [floor,level] of baseMilestones.entries()){
      run.sector=floor;
      run.time=sectorLength();
      hero.level=level;
      assert.equal(baseWaveFactor({}),1);
      hero.level=level+14;
      assert.equal(baseWaveFactor({}),floor===0?1:.35);
      assert.equal(baseWaveFactor({king:true}),1);
      assert.equal(baseWaveFactor({huntLeader:true}),1);
    }
    run.sector=2;
    run.time=sectorLength()/2;
    hero.level=71.5;
    assert.equal(baseWaveFactor({}),1);
    hero.level=78.5;
    assert.equal(baseWaveFactor({}),.675);
  }
  Object.assign(run,{time:0,sector:0,duration:1200});
  hero.level=1;
  const wear=(id,place='weapon',remove=false)=>changeFieldGear(profile,hero.job,id,place,remove);
  assert(!wear('guard','shield')&&!wear(add('rod'))&&!wear(add('claymore')));
  assert(!wear(add('excalibur')));
  usableOnly=true;
  assert(blockedBatch('all')&&blockedBatch('gear')&&!blockedBatch('misc'));
  assert(inventorySlots('all').every(s=>s.kind==='gear'&&usableNow(s.id)));
  assert(usableNow('saber')&&!usableNow('rod')&&!usableNow('excalibur')&&!usableNow('claymore'));
  const owner=profile.gear.saber.owner;
  profile.gear.saber.owner='mage';
  assert(!usableNow('saber'));
  profile.gear.saber.owner=owner;
  usableOnly=false;
  profile.gear.saber.slot=true;
  collectCard(profile,'hornet');
  profile.cardSets.sword.weapon='hornet';
  openBag('gear');
  assert(!$('dialog').innerHTML.includes('data-tab="storage"'));
  onGearClick({gearAction:'equip',uid:'saber'});
  assert.equal(bagOutfit().weapon,'saber');
  assert.equal(hero.stats.weaponElement,'wind');
  assert(hero.stats.cards.has('hornet'));
  hero.job='knight';
  run.startCL=18;
  assert(wear('excalibur'));
  assert.equal(bagOutfit().weapon,'excalibur');
  assert(wear('claymore'));
  assert.equal(bagOutfit().weapon,'claymore');
  assert(!wear(add('buckler'),'shield'));
  assert(!usableNow('buckler'));
  onGearClick({gearAction:'remove',uid:'claymore'});
  assert.equal(bagOutfit().weapon,undefined);
  assert(usableNow('buckler'));
  assert(wear('blade'));
  recalculate();
  assert(!hero.stats.cards.has('hornet'));
  assert.equal(profile.cardSets.sword.weapon,'hornet');
  profile.gear.blade.slot=true;
  assert.equal(activeCard(profile,'knight','weapon'),'hornet');
  assert.equal(profile.loadouts.sword.weapon,'blade');
  assert.equal(profile.gear.excalibur.owner,null);
  closeDialog();
  for(const icon of ['card',...Object.keys(pickups),...Object.keys(supplies),...Object.keys(equipment).map(id=>gearIcon({id}))])assert(exists(icon),icon);
  console.log('OK · filtrado y retiros de Kafra, equipo de campo, cartas e iconos');
}
vm.runInContext('('+arenaChecks.toString()+')()',env);
function performanceChecks(){
  const old=run;
  const covered=new Set();
  for(const [route,region] of Object.entries(regions)){
    run={};
    const atlas=prepareFalls(route);
    assert(atlas);
    const ids=[...region.mobs,...region.sectors.map(s=>s.boss),...region.sectors.map(s=>s.alternate).filter(Boolean),...branchLeaders,region.hunt.guard,'mimic'];
    if(route==='campo')ids.push('poporing');
    for(const kind of ids){
      for(const seq of falls.deaths[kind])for(const [id] of seq){
        const [x,y]=atlas.boxes.get(id),[,,w,h]=falls.boxes[id];
        assert(x>=0&&y>=0&&x+w<=atlas.sheet.width&&y+h<=atlas.sheet.height,kind);
        covered.add(id);
      }
    }
    for(const kind of new Set([...region.mobs,region.hunt.guard,'mimic'])){
      const atlas=spriteAtlas(kind);
      for(const hue of [52,129,263]){
        run.tintBuilt=false;
        const e=tintedFrames(kind,atlas,hue),bytes=run.tintBytes;
        assert(e,kind);
        assert(bytes<=48*1024*1024);
        assert.equal(tintedFrames(kind,atlas,hue).sheets[hue],e.sheets[hue]);
        assert.equal(run.tintBytes,bytes);
        for(const clip of Object.values(atlas.clips[kind]))for(const [id] of clip){
          const [,,w,h]=atlas.boxes[id], [x,y]=e.boxes.get(id);
          assert(x>=0&&y>=0&&x+w<=e.width&&y+h<=e.height,kind);
        }
      }
    }
  }
  assert.equal(covered.size,falls.boxes.length);
  run={};
  assert(tintedFrames('poring',spriteAtlas('poring'),52));
  assert.equal(tintedFrames('poring',spriteAtlas('poring'),129),null);
  run={tintBytes:48*1024*1024};
  assert.equal(tintedFrames('poring',spriteAtlas('poring'),52),null);
  run=old;
  console.log('OK · límites de recortes y memoria de variantes');
}
vm.runInContext('('+performanceChecks.toString()+')()',env);
function cardChecks(){
  const p=initRoster(loadProfile({unlocked:['sword','mage'],cards:{poring:2},gear:{blade:{card:'poring'},shirt:{card:'wolf'}}}));
  assert.equal(p.cards.poring,3);
  assert.equal(p.cards.wolf,1);
  assert.equal(p.cardSets.sword.weapon,'poring');
  assert(!p.cardSets.sword.body);
  assert.equal(cardRank(p,'poring'),2);
  assert.equal(dropRates.card,.001);
  assert.equal(cardChance({kind:'poring',sector:3}),.0007);
  assert.equal(cardChance({kind:'mimic'}),.0008);
  assert.equal(cardChance({king:true,stage:1}),.0008);
  assert.equal(cardChance({huntLeader:true}),.0008);
  assert.equal(cardChance({king:true,stage:4,sector:3}),.005);
  const selected=career(profile,profile.selected);
  profile.clRanks[profile.selected].fortune=20;
  assert(Math.abs(cardChance({king:true,stage:4,sector:3})-.0063)<1e-12);
  assert(Math.abs(cardChance({kind:'mimic',sector:3})-.0007056)<1e-12);
  profile.clRanks[profile.selected].fortune=0;
  assert.equal(rollLoot({kind:'poring',sector:0},()=>.00099).card,'poring');
  assert.equal(rollLoot({kind:'poring',sector:0},()=>.001).card,null);
  assert.equal(cardRank(p,'wolf'),0);
  assert.equal(collectCard(p,'wolf'),1);
  assert.equal(cardPowers(p,'wolf').damage,8.08);
  for(const [id,prop,amount] of [['scorpion','damage',.2],['smokie','dodge',.1],['poporing','hp',2],['eddga','hp',1]]){
    for(let i=0;i<10;i++)collectCard(p,id);
    assert.equal(cardPowers(p,id)[prop],0);
    collectCard(p,id);
    assert.equal(cardPowers(p,id)[prop],amount);
  }
  assert.deepEqual(initRoster(loadProfile(JSON.parse(JSON.stringify(p)))),p);
  for(const id of Object.keys(cardTable)){
    assert(cardPosition(id),id);
    assert.equal(typeof cardEffect(id,p),'string');
    for(let i=0;i<110;i++)collectCard(p,id);
    assert.equal(cardRank(p,id),100);
  }
  assert.equal(cardPowers(p,'wolf').damage,16);
  assert.equal(cardPowers(p,'eddga').hp,10);
  assert.equal(cardPowers(p,'angeling').magicGuard,50);
  assert.equal(cardPowers(p,'mimic').treasure,.008);
  assert(!selectCard(p,'sword','feet','eddga'));
  assert(!selectCard(p,'mage','weapon','poring'));
  assert.equal(cardOwner(p,'poring').family,'sword');
  p.gear.rod.slot=true;
  assert(!selectCard(p,'mage','weapon','eddga'));
  assert(selectCard(p,'mage','weapon','poring'));
  assert(!p.cardSets.sword.weapon);
  assert.equal(activeCard(p,'mage','weapon'),'poring');
  assert.equal(gearModifiers(p,'mage').stats.luck,4);
  p.gear.rod.slot=false;
  assert(!activeCard(p,'mage','weapon'));
  assert.equal(p.cardSets.mage.weapon,'poring');
  assert(!gearModifiers(p,'mage').cards.has('poring'));
  p.gear.rod.slot=true;
  assert.equal(activeCard(p,'mage','weapon'),'poring');
  assert(selectCard(p,'mage','weapon',null));
  assert(!cardOwner(p,'poring'));
  assert.equal(p.cards.poring,101);
  const feet=storeEquipment(p,'sandals');
  assert(equipGear(p,'mage',1,feet,'feet'));
  assert(!selectCard(p,'mage','feet','eddga'));
  Object.assign(p,{iron:6,ore:2});
  assert(forge(p,feet,'slot'));
  assert(!forge(p,feet,'slot'));
  assert(selectCard(p,'mage','feet','eddga'));
  assert(gearModifiers(p,'mage').cards.has('eddga'));
  for(const look of Object.values(townMap.looks))assert.deepEqual(normalizeLook(look),look);
  console.log('OK · colección, rangos, posiciones, intercambio y migración de cartas');
}
vm.runInContext('('+cardChecks.toString()+')()',env);
function skillOfferChecks(){
  profile=initRoster({...emptyProfile(),selected:'mage',unlocked:['mage']});
  zone='field';run={time:0,route:'campo',sector:0,startCL:1};
  hero={job:'mage',level:1,jobLevel:2,powers:{...startingStats('mage'),luck:15},hp:100,maxHp:100,sp:50,maxSp:50};
  initSkills();grantSignature();recalculate();
  const original=Math.random;
  try{
    for(const [roll,count] of [[.01,5],[.9,4]]){
      Math.random=()=>roll;
      hero.offers=1;hero.draftOptions=[];hero.draftRanks={};
      assert(chooseSkill());
      assert.equal(hero.draftOptions.length,count);
      const before=JSON.stringify([hero.draftOptions,hero.draftRanks]);
      Math.random=()=>1-roll;
      showSkills();
      const panel=$('dialog').innerHTML;
      assert(panel.includes('<details class="skillHelp">')&&!panel.includes('LUK 15'));
      chooseSkill();
      assert.equal(before,JSON.stringify([hero.draftOptions,hero.draftRanks]));
      assert(!$('dialog').innerHTML.includes('LUK 15'));
      handleSkillMenu({draft:'reroll'});
      assert.equal(new Set(hero.draftOptions).size,count);
    }
  }finally{Math.random=original;closeDialog()}
  console.log('OK · LUK 15 con cuatro o cinco opciones, sin volver a sortear el cupo en K o Renovar');
}
vm.runInContext('('+skillOfferChecks.toString()+')()',env);
function wizardDelivery(){
  profile=initRoster({...emptyProfile(),unlocked:['mage'],selected:'mage',jobPeak:{mage:20},
    root:78,spores:82,fungus:36,wingDust:16,storage:{root:24,spores:40}});
  zone='town';muted=true;
  const [x,y]=townMap.spawn;
  hero={...hero,x,y};
  Object.assign(hero,cityPath(hero,resident('guild'),true).at(-1));
  dialog='guild';
  assert(!routeOpen(profile,'payon'));
  assert(questState(profile,'wizard').ready);
  assert.match(missionContent(),/data-quest="wizard"\s*>Entregar y obtener sello/);
  completeQuest('wizard');completeQuest('wizard');
  assert(questState(profile,'wizard').owned);
  assert.equal(profile.unlocked.filter(id=>id==='wizard').length,1);
  assert.deepEqual([profile.root,profile.spores,profile.fungus,profile.wingDust],[72,73,32,13]);
  assert.equal(profile.storage.root,24);assert.equal(profile.storage.spores,40);
  assert(!routeOpen(profile,'payon'));
  closeDialog();muted=false;
  console.log('OK · Wizard con Payon cerrado y cobro único desde mochila y Kafra');
}
vm.runInContext('('+wizardDelivery.toString()+')()',env);
function musicalChecks(){
  profile=initRoster(loadProfile({selected:'archer',unlocked:['archer','hunter']}));
  assert(!routeOpen(profile,'payon'));
  const bow=activeGear(profile,'hunter').weapon;
  assert.deepEqual(heirs('archer'),['hunter','bard','dancer']);
  zone='town';
  muted=true;
  const [x,y]=townMap.spawn;
  hero={...hero,x,y};
  Object.assign(hero,cityPath(hero,resident('guild'),true).at(-1));
  for(const id of ['bard','dancer','clown','gypsy']){
    const q=guildQuests[id];
    profile.jobPeak[jobs[id].from]=q.job;
    Object.assign(profile.storage,q.items);
    dialog='guild';
    assert(questState(profile,id).ready);
    completeQuest(id);
    assert(questState(profile,id).owned);
  }
  closeDialog();
  muted=false;
  profile=initRoster(loadProfile(JSON.parse(JSON.stringify(profile))));
  assert.equal(activeGear(profile,'hunter').weapon,bow);
  zone='field';run={time:0,startCL:characterLevel(profile,'archer'),route:'campo',sector:0};
  for(const [job,last,type] of [['bard','clown','instrument'],['dancer','gypsy','whip']]){
    hero={job,level:1,jobLevel:1,powers:startingStats('archer'),x:0,y:0,hp:50,maxHp:100,sp:0,maxSp:30};
    initSkills();grantSignature();recalculate();
    const id=jobs[job].aura,initial=hero.stats;
    assert.equal(hero.stats.weaponType,type);
    assert(hero.autoSkills.includes(signatures[job])&&hero.auraSkills.includes(id));
    assert(skillHUD().includes('data-auto="'+id+'"'));
    hero.sp=10;
    updateSkills(0);
    assert.equal(hero.sp,7);
    assert.equal(hero.auras[id],1);
    assert(job==='bard'?hero.stats.magicCDR>initial.magicCDR:hero.stats.crit>initial.crit);
    const weapon=activeGear(profile,job).weapon;
    hero.cast={skill:{id:signatures[job]},left:2};
    assert(changeFieldGear(profile,job,bow,'weapon'));
    recalculate();
    assert.equal(hero.stats.weaponType,'bow');
    assert.equal(hero.cast,null);
    assert.equal(hero.auras[id],1);
    assert(changeFieldGear(profile,job,weapon,'weapon'));
    recalculate();
    assert.equal(hero.stats.weaponType,type);
    assert.equal(hero.auras[id],1);
    assert.equal(activeGear(profile,'hunter').weapon,bow);
    hero.job=last;
    grantSignature();recalculate();
    assert.equal(hero.skills.cg_arrowvulcan,1);
    assert.equal(hero.stats.weaponType,type);
    assert.equal(hero.auras[id],1);
    assert(!changeFieldGear(profile,last,job==='bard'?'whip':'violin','weapon'));
  }
  console.log('OK · sellos, reservas de Archer, auras y ascensos musicales');
}
vm.runInContext('('+musicalChecks.toString()+')()',env);
function audioChecks(){
  let bgm;
  globalThis.Audio=class {
    constructor(src){if(!src)bgm=this;this.src=src;this.paused=true}
    play(){this.paused=false;return Promise.resolve()}
    pause(){this.paused=true}
  };
  $('game').toggleAttribute=()=>{};
  $('map').parentElement={};
  $('song').style.setProperty=()=>{};
  radio.mount();
  for(const scene of ['campo','boss']){
    radio.environment(scene);
    radio.step(1);
    assert.notEqual(bgm.src,'BGM/08.mp3');
    if(scene==='boss')radio.toggle();
    radio.environment('town');
    assert.equal(bgm.src,'BGM/08.mp3');
    assert.equal(bgm.paused,scene==='boss');
    assert.equal(bgm.volume,.16);
  }
  console.log('OK · regreso a Prontera con el reproductor en marcha y en pausa');
}
vm.runInContext('('+audioChecks.toString()+')()',env);
for(const name of ['warp','teleport','guitar','attack_whip']){
  if(!fs.statSync(path.join(__dirname,'assets',name+'.wav')).size)throw Error('Falta el sonido '+name);
}
if(!fs.statSync(path.join(__dirname,'BGM','08.mp3')).size)throw Error('Falta Theme of Prontera');
for(const name of ['salon','workshop']){
  const sheets=(name==='salon'?['salon','salon2']:[name]).map(page=>fs.readFileSync(path.join(__dirname,'assets',page+'.png')));
  for(const [x,y,w,h,page=0] of vm.runInContext(name+'Frames.boxes',env)){
    const png=sheets[name==='salon'?page:0];
    if(!png||png.readUInt32BE(16)>4096||png.readUInt32BE(20)>4096)throw Error('Hoja inválida en '+name);
    if(x<0||y<0||w<=0||h<=0||x+w>png.readUInt32BE(16)||y+h>png.readUInt32BE(20))throw Error('Caja fuera de '+name);
  }
}
