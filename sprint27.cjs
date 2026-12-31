'use strict';
const vm=require('node:vm'),env=require('./tests.cjs');
function verify(){
  const all=Object.keys(jobs),models=Object.values(equipment);
  const fresh=(selected='sword')=>initRoster({...emptyProfile(),unlocked:all,selected});
  const reload=p=>restoreProfile(JSON.parse(JSON.stringify(p)));
  const {book,paths,weaponNeeded}=lab;
  let seed=2701;
  Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  ready=muted=true;images.terrain={};
  for(const k of ['campo','payon','prontera','morroc','geffen'])images[k]={width:3168,height:2484};
  profile=fresh();start('town');start('field');
  run.startCL=99;
  const target=(gap=24)=>({kind:'poring',x:hero.x+gap+12,y:hero.y,radius:12,hp:1e7,maxHp:1e7,def:12,mdef:12,flee:1,vx:0,vy:0});
  const stats=()=>hero.stats=statsFor(hero,profile);
  const select=job=>{
    profile=fresh(jobs[job].family);
    profile.characters[jobs[job].family].xp=characterXP(99);
    hero.job=job;hero.skills={};hero.traits={};hero.buffs={};hero.powers={str:20,agi:1,vit:10,int:20,dex:30,luck:1};
    hero.level=40;hero.jobLevel=10;hero.pastJob=0;
    initSkills();stats();hero.hp=hero.maxHp=hero.stats.hp;hero.sp=hero.maxSp=hero.stats.sp;
  };
  const equip=id=>{
    const uid=storeEquipment(profile,id);
    assert(changeFieldGear(profile,hero.job,uid,equipment[id].place),hero.job+' '+id);
    assert.equal(activeGear(profile,hero.job)[equipment[id].place],uid);
    return stats();
  };
  // Expectativas externas a la tabla. Cada rama hereda y solo se anuncia su raíz.
  for(const [id,roots] of Object.entries({
    stiletto:'novice sword thief archer mage merchant',saber:'sword thief merchant',claymore:'sword',
    grimoire:'priest sage',bible:'priest sage',knuckle:'monk priest',katar:'assassin',assassindagger:'assassin',
    fireblend:'sword thief merchant',lance:'sword',crossshield:'crusader',fullplate:'sword',
    orcbow:'hunter',elvenbow:'hunter',gakkung:'archer thief',violin:'bard',whip:'dancer',
    wand:'mage acolyte super',battleaxe:'sword merchant',huuma:'ninja',revolver:'gunslinger'
  })){
    const keys=roots.split(' ');
    assert.equal(gearJobs(id),keys.map(k=>jobs[k].name).join(' · '));
    for(const j of all)assert.equal(fitsJob(equipment[id],j),lineage(j).some(k=>keys.includes(k)),j+' '+id);
  }
  let combinations=0,hits=0,checked=0;
  for(const job of all){
    select(job);
    const skills=new Set(lineage(job).flatMap(k=>paths[k]));
    const supported=new Set(),types=new Set();
    for(const m of models){
      const uid=storeEquipment(profile,m.id);
      const ok=fitsJob(m,job),msg=job+' '+m.id;
      if(m.place==='shield'&&ok&&twoHanded(gearInfo(profile,activeGear(profile,job).weapon))){
        const one=models.find(e=>e.weapon&&!twoHanded(e)&&fitsJob(e,job));
        if(one)equip(one.id);
      }
      const expected=ok&&!(m.place==='shield'&&twoHanded(gearInfo(profile,activeGear(profile,job).weapon)));
      assert.equal(usableNow(uid),expected,'Usable '+msg);
      assert.equal(changeFieldGear(profile,job,uid,m.place),expected,'Equipar '+msg);
      combinations++;
      if(!expected)continue;
      const set=activeGear(profile,job);
      assert.equal(set[m.place],uid,msg);
      const s=stats();
      for(const k of ['range','interval','hp','power','magic'])assert(Number.isFinite(s[k])&&s[k]>0,msg+' '+k);
      if(m.place!=='weapon')continue;
      assert.equal(s.weaponType,m.type,msg);
      if(twoHanded(m))assert(!set.shield,msg);
      types.add(m.type);
      const mob=target();
      enemies=[mob];effects=[];numbers=[];s.hit=999;
      assert.equal(nearestMonster(),mob,msg);
      basicStrike(mob);
      assert(mob.hp<1e7&&mob.hp>0,msg+' básico');
      hits++;
      for(const id of skills){
        const reason=weaponNeeded(book[id]);
        assert(!String(reason).includes('undefined'),msg+' '+id);
        if(!reason)supported.add(id);
        checked++;
      }
    }
    assert.equal(types.size,jobs[job].masteries.length,job);
    assert(types.size>=2,job);
    // Las técnicas con escudo se verifican también con una mano libre.
    const one=models.find(m=>m.weapon&&!twoHanded(m)&&fitsJob(m,job));
    if(one){
      equip(one.id);equip('guard');
      for(const id of skills)if(!weaponNeeded(book[id]))supported.add(id);
    }
    assert.deepEqual([...skills].filter(id=>!supported.has(id)),[],job+' sin arma para una técnica');
    const restored=reload(profile);
    assert.deepEqual(activeGear(restored,job),activeGear(profile,job),job+' tras cargar');
  }
  console.log('OK · '+all.length+' oficios × '+models.length+' modelos, '+combinations+' cruces, '+hits+' básicos, '+checked+' requisitos de técnicas');
  select('sword');
  const d=equip('stiletto'),s=equip('saber'),b=equip('claymore'),a=equip('battleaxe');
  assert.deepEqual([d.range,s.range,b.range,a.range],[47,60,76,76]);
  assert(d.interval<s.interval&&s.interval<b.interval&&b.interval===a.interval);
  for(const [id,gap] of [['stiletto',47],['saber',60],['claymore',76]]){
    equip(id);enemies=[target(gap-1)];assert(nearestMonster());
    enemies=[target(gap+1)];assert(!nearestMonster());
  }
  select('thief');assert(equip('crossbow').range>=jobs.archer.range);
  select('acolyte');assert(equip('staff').range===jobs.acolyte.range);
  select('super');hero.skills={ac_vulture:5,sm_twohand:2};assert.equal(equip('katana').range,82);
  select('sniper');equip('damascus');assert(weaponNeeded(book.sn_sharpshooting));
  equip('elvenbow');assert(!weaponNeeded(book.sn_sharpshooting));
  select('cross');equip('saber');assert(weaponNeeded(book.as_sonicblow));
  equip('jur');assert(!weaponNeeded(book.as_sonicblow));
  select('gunslinger');hero.skills.gs_eyes=3;assert.equal(equip('stiletto').range,47);
  assert.equal(equip('revolver').range,jobs.gunslinger.range+36);
  select('merchant');equip('guard');equip('battleaxe');assert(!activeGear(profile,'merchant').shield);
  for(const [from,to] of [['thief','mage'],['sword','merchant'],['mage','acolyte'],['acolyte','novice'],['merchant','sword'],['archer','thief']]){
    const p=fresh(from),id=starterWeapon(from);
    p.gear[id].plus=7;
    assert(shareWeapon(p,id,to,from));
    const r=reload(p),spare=activeGear(r,from).weapon;
    assert.equal(spare,from+'Spare');
    assert.equal(activeGear(r,to).weapon,id);
    assert(!shareWeapon(r,spare,to,from)&&!sellGear(r,spare));
    assert(shareWeapon(r,id,from,to));
    assert.equal(reload(r).gear[id].plus,7);
  }
  const old=fresh('thief'),blade=storeEquipment(old,'assassindagger');
  old.gear[blade].plus=8;old.loadouts.thief.weapon=blade;
  let p=reload(old);
  assert.equal(p.loadouts.thief.weapon,'knife');assert.equal(p.loadouts.assassin.weapon,blade);
  old.loadouts.assassin.weapon=storeEquipment(old,'jur');
  p=reload(old);
  assert(!p.gear[blade].owner&&p.gear[blade].plus===8&&p.loadouts.assassin.weapon==='jur');
  select('acolyte');zone='town';
  const uid=storeEquipment(profile,'knuckle');
  assert(pieceDetails(uid).includes('Reservar para Priest')&&pieceDetails(uid).includes('Reservar para Monk'));
  assert.equal(planJob(equipment.grimoire),'priest');
  console.log('OK · alcances, intervalos, escudo, préstamos, reservas y migración');
  for(const [slot,{rotation}] of Object.entries(orderSlots)){
    let now=Date.now();
    for(const id of rotation){
      const q=orderBook[id];
      assert(acceptOrder(p,slot,id,now));
      if(q.type==='item')receive(p,q.target,q.goal);
      else if(q.type==='area')for(const area of regions.campo.sectors)creditOrder(p,q.type,area.code);
      else for(let i=0;i<q.goal;i++)creditOrder(p,q.type,q.target);
      const before={...p};
      assert(settleOrder(p,slot,id,now),id);
      p=reload(p);
      for(const [k,n] of Object.entries(q.prize))assert.equal(p[k],(before[k]||0)+n);
      assert(!settleOrder(p,slot,id,now));assert(!acceptOrder(p,slot,p.journal.orders[slot].id,now+orderDelay-1));
      now+=orderDelay;
    }
  }
  for(const id of ['pupcap','leafhelm','plumecap','wizardhat','snakehat','royalcap']){
    for(const model of [id,id+'_f'])for(let i=0;i<8;i++)assert(workshopFrames.hats[model][i][0]);
    for(const [k,n] of Object.entries(hatRecipes[id]))p[k]=n;
    assert(craftHat(p,id)&&!craftHat(p,id));
    p=reload(p);assert(p.gear[id]);
  }
  for(const a of newAffixes){
    const id=models.find(m=>a.slots.includes('*')||a.slots.includes(m.place)).id;
    for(const q of [2,3,4]){
      const piece=imprintLoot(id,q,a.route.split(' ')[0],Math.random,a);
      const uid=storeEquipment(p,id,'campo',piece);
      assert.equal(reload(p).gear[uid].affix.value,a.values[q-2]);
    }
  }
  select('sword');hero.stats.traits={closeHit:10,edgeHit:12};
  const factor=(gap,skill=false)=>gearDamage(target(gap),false,skill,'neutral');
  assert.equal(factor(30),1.1);assert.equal(factor(40),1);assert.equal(factor(51),1.12);assert.equal(factor(51,true),1);
  console.log('OK · seis recetas, encargos, temporizadores, afijos y bonos por distancia');
}
vm.runInContext('('+verify.toString()+')()',env,{filename:'sprint27'});
