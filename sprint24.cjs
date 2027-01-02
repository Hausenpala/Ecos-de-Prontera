'use strict';
const vm=require('node:vm'),env=require('./tests.cjs');
function verify(){
  ready=muted=true;images.terrain={};
  for(const k of ['campo','payon','prontera','morroc','geffen'])images[k]={width:3168,height:2484};
  let seed=4117;
  Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  start('town');
  const p=initRoster(loadProfile({unlocked:['novice','sword','mage']}));
  for(const [family,uid] of Object.entries(p.starters)){
    assert(!sellGear(p,uid));
    delete p.loadouts[family].body;
    delete p.loadouts[family].weapon;
    refreshOwners(p);
    assert(!sellGear(p,starterWeapon(family)));
    prepareWeapon(p,family);
    assert(sellGear(p,uid)&&!sellGear(p,uid));
  }
  const q=restoreProfile(JSON.parse(JSON.stringify(p)));
  for(const [family,uid] of Object.entries(q.starters)){
    assert(!q.gear[uid]&&!activeGear(q,family).body);
    assert(activeGear(q,family).weapon);
  }
  const items=[15,81,4].map(itemLevel=>({kind:'gear',id:storeEquipment(q,'shirt','campo',{itemLevel,quality:1})}));
  assert(!q.gear.shirt);
  assert.deepEqual(sortItems(items,q,'sword','level').map(s=>lootLevel(q.gear[s.id])),[81,15,4]);
  assert.equal(recordKey('campo','normal','medium'),'campo-normal');
  assert.equal(new Set(Object.keys(challenges).map(k=>recordKey('campo','rush',k))).size,3);
  assert.equal(new Set(Object.values(lab.book).map(s=>s.icon)).size,321);
  console.log('OK · venta, recarga, armas, orden, iconos y récords');
  for(const mode of Object.keys(modes)){
    modeId=mode;start('field');
    for(const route of routes)for(let sector=0;sector<routeFloors.length;sector++){
      run.route=route;run.sector=sector;run.sectorStart=run.time;run.landSeed=2177;loadSector();
      [hero.x,hero.y]=arrival;
      const values=Object.keys(challenges).map(id=>{
        run.challenge=id;run.boss=null;enemies=[];run.order=0;run.director=attackDirector(route);
        const mob=spawn(0,0,15,'poring'),boss=spawn(sector+1,0,100,run.bosses[sector]);
        const event=createOffer('swarm',hero);
        assert(event.sizes[2]<=100&&event.limit<=24);
        return [mob.maxHp,mob.speed,boss.totalHp||boss.maxHp,boss.speed,mobLimit(),waveRate(),run.director.budget];
      });
      for(let i=0;i<values[0].length;i++)assert(values[0][i]<values[1][i]&&values[1][i]<values[2][i],[route,sector,i,values.map(v=>v[i])].join(' '));
    }
    start('town');
  }
  console.log('OK · 96 combinaciones de región, tramo, reloj y dificultad');
  challengeId='hard';start('field');challengeId='easy';assert.equal(challenge().name,'Difícil');
  for(const level of ['easy','medium','hard']){
    run.challenge=level;
    const mob=spawn(0,0,55,'poring');
    let z=0,pots=0,gear=0;seed=102;
    for(let i=0;i<100000;i++){
      const drop=rollLoot(mob);
      z+=drop.zeny;pots+=Number(drop.items.includes('potion'));gear+=Number(!!drop.gear);
    }
    console.log(level,z,pots,gear);
    verify[level]={z,pots,gear};
  }
  assert(verify.easy.pots>verify.medium.pots&&verify.medium.pots>verify.hard.pots);
  assert(verify.hard.z>verify.medium.z*1.2&&verify.hard.gear>verify.medium.gear);
  run.challenge='medium';enemies=[];hero.autoSkills=[];run.marks=[];
  for(const id of ['mo_asura','pa_chain','gs_track','gs_buster','gs_suppress','gs_pierce','gs_volley','gs_dust','gs_spread','gs_desperado']){
    const m=spawn(0,0,53,'poring');m.x=hero.x+42;m.y=hero.y;m.flee=-200;m.hp=m.maxHp=1e6;
    effects=[];hero.strikes=[];
    lab.book[id].use(m,1);
    for(let i=0;i<21;i++){run.time+=.05;updateSkills(.05)}
    assert(m.hp<m.maxHp&&Number.isFinite(m.hp),id);
    assert(effects.length,id);
    for(const e of effects)drawEffect(e);
    enemies=[];
  }
  console.log('OK · impactos y dibujo de Monk, Paladin y Gunslinger');
}
vm.runInContext('('+verify.toString()+')()',env,{filename:'sprint24'});
