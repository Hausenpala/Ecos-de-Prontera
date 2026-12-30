'use strict';
const vm=require('node:vm'),env=require('./tests.cjs');
function check(){
  ready=muted=true;images.terrain={};
  for(const name of ['campo','payon','prontera','morroc','geffen'])images[name]={width:3168,height:2484};
  let seed=5421;
  Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  start('town');start('field');
  function clear(){
    run.time=1;run.eventClock=null;run.events=[];run.marks=[];enemies=[];effects=[];
    hero.hp=hero.maxHp=1000;hero.strikes=[];hero.autoSkills=[];
  }
  function join(id){
    const e=createOffer(id,{x:hero.x,y:hero.y});
    run.nearEvent=e;run.events=[e];eventMenu();acceptEvent();return e;
  }
  for(const seconds of [150,300]){
    let total=0,max=0;
    for(let i=0;i<10000;i++){
      const c=eventClock(seconds,Math.random);
      for(let t=1;t<seconds;t++)if(rollEvent(c))assert.equal(c.misses,0);
      total+=c.count;max=Math.max(max,c.count);
    }
    assert(total>33000&&total<37000&&max>5);
    console.log('OK · '+seconds+' s · '+total/1e4+' encuentros de media');
  }
  for(const route of routes){
    for(const type of ['swarm','tower']){
      clear();run.route=route;
      const e=join(type),totals=[],mobs=new Set();
      let max=0;
      for(let i=0;i<1500&&run.activeEvent;i++){
        run.time+=.1;tickOffer(e,.1);
        max=Math.max(max,enemies.length);
        for(const m of enemies){
          assert(Number.isFinite(m.hp)&&m.summoned);
          if(!mobs.has(m)){
            mobs.add(m);totals[e.wave-1]=(totals[e.wave-1]||0)+1;
            if(m.towerLeader){m.nextSkill=0;pickEnemySkill(m,50);assert(m.cast)}
          }
          if(i%9===0)m.hp=0;
        }
        enemies=enemies.filter(m=>m.hp>0);
      }
      assert.equal(e.state,'won');
      assert.deepEqual(totals,type==='swarm'?[50,100,150]:[4,7,10,13,16]);
      assert(max<=32);
      if(type==='tower'){
        assert.equal(e.leader.kind,towerGuard[route][0]);
        assert([...mobs].filter(m=>m.kind===towerGuard[route][1]).length>=7);
        assert.equal(run.boss,null);
      }
    }
  }
  console.log('OK · 4 regiones, 300 de enjambre, 50 de torre, minijefe independiente');
  clear();run.route='campo';
  const e=join('migration');
  assert.equal(travelers().length,6);
  const origins=e.units.map(m=>({x:m.x,y:m.y}));
  for(let i=0;i<90;i++){run.time+=1/60;moveEnemies(1/60)}
  assert(e.units.every((m,i)=>dist(m,origins[i])>20));
  for(const m of e.units.slice(0,3))m.hp=0;
  tickOffer(e,.1);assert.equal(e.state,'won');
  for(const [roll,count] of [[.01,3],[.07,2],[.5,1]]){
    run.agiUntil=run.blessUntil=run.powerUntil=0;
    visitAcolyte(createOffer('aid',hero),()=>roll);
    assert.equal([run.agiUntil,run.blessUntil,run.powerUntil].filter(t=>t>run.time).length,count);
  }
  console.log('OK · viajeros en movimiento, tres intercepciones, beneficios del Acolyte');
  clear();
  const f=spawn(0,0,40,'fabre'),before=f.maxHp;
  f.hp=before/2;ecology(f,80);run.time+=31;ecology(f,80);
  assert(f.maxHp===3*before&&f.flee===0&&f.def===42);
  run.time+=7;ecology(f,80);
  assert(f.kind==='creamy'&&f.flee>55&&f.hp<=f.maxHp*.55);
  clear();
  const {book}=lab;
  const target=(x,y)=>{
    const m=spawn(0,0,40,'poring');m.hp=m.maxHp=1e5;m.flee=-100;m.x=hero.x+x;m.y=hero.y+y;return m;
  };
  const far=target(85,85),m=target(45,0);
  assert.equal(book.cr_grandcross.cast,3);
  book.cr_grandcross.use(m,4);
  assert(hero.hp<=800&&hero.hp>=780&&hero.rootUntil===run.time+1);
  const x=hero.x;hero.vx=200;moveHero(.1);assert.equal(x,hero.x);
  let last=1e5;
  for(let n=0;n<3;n++){
    if(n){run.time+=.33;updateSkills(.33)}
    assert(m.hp<last);last=m.hp;
    assert.equal(far.hp,1e5);
  }
  assert(hero.hp>=740);
  book.cr_charge.use(m,2);assert.equal(m.hp,last);
  assert(effects.some(e=>e.type==='spinningShield'));
  run.time+=.6;updateSkills(.6);assert(m.hp<last);
  console.log('OK · defensas por forma, cruz, tres pulsos, retroceso, bloqueo y escudo en vuelo');
}
vm.runInContext('('+check.toString()+')()',env,{filename:'sprint22'});
