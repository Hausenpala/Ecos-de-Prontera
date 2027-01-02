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
  for(const seconds of [180,300]){
    let total=0,max=0;
    for(let i=0;i<10000;i++){
      const c=eventClock(seconds,Math.random);
      for(let t=1;t<seconds;t++)if(rollEvent(c)){
        assert.equal(c.misses,0);assert(t<=seconds*.90);
      }
      total+=c.count;max=Math.max(max,c.count);
    }
    assert(total>35500&&total<38000&&max>5);
    console.log('OK · '+seconds+' s · '+total/1e4+' encuentros de media');
  }
  for(const route of routes)for(let sector=0;sector<routeFloors.length;sector++){
    run.route=route;run.sector=sector;run.landSeed=2177;loadSector();
    [hero.x,hero.y]=arrival;
    for(const origin of [hero,run.navigation.safePoint(fieldX(0),fieldY(0),true),run.navigation.safePoint(arena.width-320,hero.y,true)]){
      const lanes=migrationLanes(origin);
      assert.equal(lanes.length,6);
      for(const [i,l] of lanes.entries()){
        assert(dist(origin,l.start)>325&&dist(origin,l.start)<1250,route+' distancia '+dist(origin,l.start));
        assert(dist(l.start,l.exit)>900,route+' cruce');
        assert(lanes.slice(0,i).every(p=>dist(p.start,l.start)>60),route+' separación');
      }
    }
    clear();
    const crossing=join('migration');
    for(let i=0;i<780;i++){run.time+=1/30;moveEnemies(1/30)}
    assert.equal(crossing.units.filter(m=>m.escaped).length,6);
    tickOffer(crossing,.1);assert.equal(crossing.state,'failed');
    for(const type of ['swarm']){
      clear();
      const e=join(type),totals=[],mobs=new Set();
      let max=0;
      for(let i=0;i<1500&&run.activeEvent;i++){
        if(type==='swarm'&&i===2)Object.assign(hero,run.navigation.safePoint(e.x+460,e.y,true));
        run.time+=.1;tickOffer(e,.1);
        max=Math.max(max,enemies.length);
        for(const m of enemies){
          assert(Number.isFinite(m.hp)&&m.summoned);
          if(!mobs.has(m)){
            if(type==='swarm'){
              assert(dist(m,e)>=419.99&&dist(m,e)<=540.01&&dist(hero,m)>=380);
              assert(run.navigation.reachable(m.x,m.y));
            }
            mobs.add(m);totals[e.wave-1]=(totals[e.wave-1]||0)+1;

          }
          if(i%65===0)m.hp=0;
        }
        enemies=enemies.filter(m=>m.hp>0);
      }
      assert.equal(e.state,'won');
      const n=swarmSize[route][combatBand()];
      assert.deepEqual(totals,[n,2*n,4*n]);
      if(type==='swarm'){
        assert(n<=25&&max<=Math.min(24,n+3));
        if(sector)assert(n>swarmSize[route][sector-1]);
        assert(e.goal.includes(n+', '+2*n+' y '+4*n));
        if(route==='geffen'&&sector===2)assert.equal(n,25);
      }

    }
  }
  console.log('OK · 12 tramos, nidadas, distancias, cupos, terreno');
  for(const [w,h] of [[390,844],[844,390],[1440,900]]){
    const radar={left:w-153,right:w,top:0,bottom:182};
    const first=eventPosition(w-78,49,71,w,h,[radar],[]);
    assert(first.y-29>=radar.bottom||first.x+75<=radar.left);
    const next=eventPosition(w-78,49,71,w,h,[radar],[first]);
    assert(Math.abs(next.y-first.y)>=42||Math.abs(next.x-first.x)>=142);
  }
  clear();run.route='morroc';run.sector=2;loadSector();[hero.x,hero.y]=arrival;
  const ph=spawn(4,0,200,'phreeoni');
  ph.phase=3;ph.cycle=0;ph.guardUntil=0;
  markGround(ph,'gravityWell');
  const well=ph.cast,center=well.zones[0];
  const savedHurt=hurt,hits=[];
  hurt=(...args)=>hits.push(args[6]);
  for(let i=0;i<460;i++){
    hero.x=center.x;hero.y=center.y;
    run.time+=.01;updateMarks(.01);
  }
  hurt=savedHurt;
  assert.equal(well.pulses,4);assert.equal(hits.length,4);
  assert.equal(hits.filter(Boolean).length,1);assert.equal(hits[0],.08);
  assert(!run.marks.includes(well));
  const oldX=ph.x;gravityPull(ph,{x:oldX+50,y:ph.y,r:100},20);assert.equal(ph.x,oldX);
  run.boss=null;
  assert.equal(jobs.high.expFactor,.92);assert.equal(jobs.wizard.expFactor,1);assert.equal(jobs.ninja.expFactor,.75);
  console.log('OK · Flechas y radar, gravedad de Phreeoni, cuatro pulsos y un núcleo, EXP trascendida');
  clear();run.route='campo';run.sector=0;loadSector();[hero.x,hero.y]=arrival;
  run.director=attackDirector(run.route);run.paidKills=0;
  sampleDirector(0);run.paidKills=1000;sampleDirector(10);
  assert(directorPace()>1&&directorPace()<1+pressure.adaptation);
  assert(waveRate()>baseWaveRate());
  run.director=attackDirector(run.route);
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
