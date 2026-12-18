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
  for(const id of Object.keys(jobs)){
    if(jobs[id].from&&!p.unlocked.includes(id))assert(guildQuests[id],id);
  }
  for(const free of [false,true])for(const misses of [0,draws.guarantee-1]){
    const table=drawTable({...p,misses},free);
    assert(Math.abs(Object.values(table).reduce((a,b)=>a+b,0)-100)<1e-8);
    if(free)assert.equal(table.job,draws.field.job);
    else if(misses)assert.equal(table.job,100);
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
    assert(hatRecipes[id]&&equipment[id]&&exists(id));
    for(let d=0;d<8;d++)assert(actions[d]?.[0],id+' '+d);
    for(const frame of actions.flat())if(frame)assert(workshopFrames.boxes[frame[0]]);
  }
  for(const id of Object.keys(soulStats)){
    assert.equal(soulBonus(p,id),0);
    assert.equal(talentPrice(p,id),35);
    const capped=initRoster({...p,talents:{[id]:100}});
    assert.equal(soulRank(capped,id),5);
  }
  for(const [id,r] of Object.entries(rewards)){
    assert(gearSources(id).length>0,id);
    assert(supplies[r.misc]&&(!r.food||pickups[r.food]),id);
    assert(rollLoot({kind:id,sector:3,stage:4,king:true},()=>.9999).gear,id);
    assert(!rollLoot({kind:id,sector:0},()=>.9999).gear,id);
  }
  assert.equal(pickups.potion.hpPercent,20);
  assert.equal(dropRates.potion,.012);
  console.log('Contratos OK · perfil, sellos, botín, '+materials.length+' exclusivos, '+Object.keys(hatRecipes).length+' recetas y '+Object.keys(soulStats).length+' mejoras.');
}
vm.runInContext('('+audit.toString()+')()',env);
const png=fs.readFileSync(path.join(__dirname,'assets','workshop.png'));
for(const [x,y,w,h] of vm.runInContext('workshopFrames.boxes',env)){
  if(x<0||y<0||w<=0||h<=0||x+w>png.readUInt32BE(16)||y+h>png.readUInt32BE(20))throw Error('Caja fuera del atlas');
}
