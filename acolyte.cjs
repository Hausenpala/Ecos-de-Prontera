'use strict';
// Comprobaciones de reglas con reloj y perfil aislados, sin abrir el juego.
const env=require('./tests.cjs');
function check(){
  ready=muted=true;zone='field';
  const {book,release,tickFields,tickStrikes,targetFor}=lab;
  function reset(job,skills={}){
    Math.random=()=>.4;
    profile=initRoster({...emptyProfile(),selected:'acolyte',unlocked:Object.keys(jobs)});
    run={time:1,marks:[],sector:0,startCL:99,route:'campo'};
    hero={x:500,y:500,job,level:45,jobLevel:10,traits:{},powers:{str:35,dex:35,int:35,vit:22,agi:25,luck:12}};
    initSkills();
    hero.skills=skills;
    hero.stats=statsFor(hero,profile);
    hero.hp=hero.maxHp=1000;hero.sp=hero.maxSp=300;
    hero.stats.hit=999;effects=[];numbers=[];enemies=[];
    syncSkills();
    return school.d();
  }
  function dummy(dx=70,dy=0,kind='poring'){
    const m={x:500+dx,y:500+dy,radius:13,kind,hp:50000,maxHp:100000,def:1,mdef:1,flee:1};
    enemies.push(m);return m;
  }
  function step(n){
    for(let i=0;i<n;i++){run.time+=.01;tickStrikes();tickFields()}
  }
  for(const [hp,poison,urgent] of [[90,0,true],[100,0,false],[110,0,false],[140,1,true],[150,1,false],[160,1,false]]){
    reset('acolyte',{al_holylight:1,al_heal:1});dummy();
    run.party=[{x:501,y:500,hp:1,maxHp:100}];
    hero.hp=hp;hero.poison=poison;updateSkills(.01);
    assert.equal(hero.cast?.skill.id,urgent?'al_heal':'al_holylight');
    if(urgent)assert.equal(hero.cast.target,hero);
  }
  reset('acolyte',{al_heal:1});
  hero.hp=50;hero.sp=0;updateSkills(.01);assert(!hero.cast);
  hero.sp=30;hero.disabledSkills.al_heal=true;updateSkills(.01);assert(!hero.cast);
  reset('acolyte',{al_holylight:1,al_heal:1});
  const focus=dummy();hero.hp=60;hero.sp=12;hero.spReservations=['al_holylight'];
  updateSkills(.01);assert.equal(hero.cast?.skill.id,'al_holylight');
  hero.sp=60;updateSkills(.01);assert.equal(hero.cast?.target,focus);
  reset('monk');grantSignature();
  assert.equal(hero.lastSignature,'mo_triple');assert.equal(hero.skills.mo_spheres,1);
  const a=school.d(),m=dummy();
  for(let i=0;i<3;i++)school.basic(m);
  assert.equal(a.spheres,1);assert.equal(a.combo,0);
  for(let i=0;i<1000;i++)school.tick(.01);
  assert.equal(a.spheres,2);
  a.spheres=5;school.tick(20);a.spheres--;school.tick(.1);assert.equal(a.spheres,4);
  Object.assign(hero.skills,{mo_chain:1,mo_finish:1,ch_tiger:1,ch_crush:1});hero.job='champion';syncSkills();
  Math.random=()=>0;school.basic(m);Math.random=()=>.4;
  assert(!school.affordable(book.mo_chain));
  for(const id of ['mo_chain','mo_finish','ch_tiger','ch_crush']){
    step(36);assert.equal(school.comboSkill(),id);
    updateSkills(.36);assert(hero.skillReady[id]>run.time,id);
  }
  assert.equal(a.combo,0);
  for(const king of [true,false]){
    const b=reset('monk',{mo_finger:1,mo_spheres:1});
    b.spheres=3;
    const goal=dummy(200),p=spherePosition(2),block=dummy(100,(p.y+24-500)*(100/(700-p.x)));
    block.king=king;
    release(book.mo_finger,goal);
    const orb=effects.find(e=>e.type==='spiritSphere');
    assert(orb&&orb.x===p.x&&orb.y===p.y);assert.equal(b.spheres,2);
    assert(!effects.some(e=>e.tile===9));
    const drawn=[],tile=spellTile;
    spellTile=id=>drawn.push(id);
    drawMonkOrbs(false);drawMonkOrbs(true);drawSpell(orb,.5);
    spellTile=tile;
    assert.deepEqual(drawn,[54,54,54]);
    goal.y+=140;step(22);
    assert(block.hp<50000&&goal.hp===50000);assert.equal(!!block.stunUntil,!king);
    const remaining=block.hp;step(45);assert.equal(block.hp,remaining);
  }
  for(const [kind,chance,scale] of [['zombie',.75,1],['poring',.50,.5],['nightmare',.50,.5]]){
    for(const roll of [chance-.001,chance]){
      reset('priest',{pr_turn:3});const u=dummy(50,0,kind);
      const original=damageMob;
      let received=0;
      damageMob=(_,n)=>{received=n.high};
      Math.random=()=>roll;
      release(book.pr_turn,u);damageMob=original;
      assert.equal(received,roll<chance?book.pr_turn.damage(3).high*scale:0);
      assert.equal(numbers.some(n=>n.text==='MISS'),roll>=chance);
      assert(hero.sp<300);
    }
  }
  reset('priest',{pr_lex:2});
  const common=dummy(),elite=dummy(80),boss=dummy(100);
  elite.elite=boss.king=true;boss.hp=10000;
  assert.equal(targetFor(book.pr_lex),boss);
  release(book.pr_lex,boss);
  const hit=src=>{const before=boss.hp;damageMob(boss,{low:20,high:20},0,true,true,false,'neutral',src);return before-boss.hp};
  hit({periodic:true,canTriggerProc:false});assert.equal(boss.lexHits,2);
  const first=hit(),second=hit();assert.equal(first,2*hit());assert.equal(first,second);
  for(const rank of [1,3,5]){
    reset('priest',{pr_magnus:rank});
    const u=dummy(50),corner=dummy(150,100);
    release(book.pr_magnus,u);
    const f=hero.fields[0];
    let tiles=0;
    for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)tiles+=Number(sacredCell(i,j,false));
    assert.equal(tiles,33);assert(!sacredInside(f,corner));
    step(385);assert.equal(hero.fields.length,0);assert.equal(corner.hp,50000);
    assert.equal(numbers.filter(n=>typeof n.text==='number').length,5*rank);
  }
  reset('priest',{pr_magnus:1});
  const entering=dummy(240);release(book.pr_magnus,{x:500,y:500});step(20);
  entering.x=500;step(6);const after=entering.hp;assert(after<50000);
  entering.x=740;step(10);entering.x=500;step(10);assert.equal(entering.hp,after);
  for(const job of ['acolyte','priest','highpriest']){
    reset(job);const m=dummy();
    assert.equal(school.factor(m,false,'neutral',false),1);
    assert.equal(school.factor(m,true,'holy',true),job==='acolyte'?1:.85);
    hero.hp=0;school.restore(hero,100);
    assert.equal(hero.hp,job==='acolyte'?100:90);
    hero.damageCast={id:'sanctuary'};
    assert.equal(school.factor(m,true,'holy',true),1.1);
    hero.hp=0;school.restore(hero,100);assert.equal(hero.hp,110);
  }
  reset('priest',{sanctuary:3});hero.hp=700;
  const z=dummy(40,0,'zombie'),live=dummy(),ghost=dummy(-45,0,'nightmare');
  const ally={x:501,y:501,hp:5,maxHp:80};run.party=[ally];
  release(book.sanctuary,hero);step(310);
  assert(hero.hp>700&&ally.hp>5&&z.hp<50000&&live.hp>50000&&ghost.hp>50000);
  assert.equal(hero.fields.length,0);
  reset('acolyte',{al_heal:1,al_blessing:1,al_holylight:1,al_incagi:1});
  function rightClick(id){
    let blocked=false;
    $('skills').oncontextmenu({target:{closest:()=>({dataset:{auto:id}})},preventDefault(){blocked=true}});
    assert(blocked);
  }
  const order=['al_incagi','al_holylight','al_blessing'];
  order.forEach(rightClick);rightClick('al_heal');
  assert.deepEqual(hero.spReservations,order);
  assert.equal((skillHUD().match(/class="spOrder"/g)||[]).length,3);
  rightClick('al_holylight');assert.deepEqual(hero.spReservations,['al_incagi','al_blessing']);
  rightClick('al_holylight');hero.hp=50;hero.stats.spDiscount=0;
  dummy();hero.sp=23;
  hero.skillReady.al_incagi=run.time+2;
  updateSkills(.01);
  assert.equal(hero.cast?.skill.id,'al_blessing');
  assert.equal(hero.sp,13);
  hero.cast=null;hero.skillReady.al_blessing=run.time+1;
  updateSkills(.01);assert(!hero.cast);
  hero.disabledSkills.al_blessing=hero.disabledSkills.al_incagi=true;
  enemies=[];updateSkills(.01);assert.equal(hero.cast?.skill.id,'al_heal');
  reset('monk',{mo_asura:1,mo_spheres:1});
  assert.deepEqual(hero.spReservations,[]);
  const draws=[],original=spellTile;
  Object.assign(view,{x:0,y:0,w:800,h:600});
  spellTile=(id,x,y,size)=>{if(id>=20&&id<=25)draws.push([id,x,y,size])};
  for(let i=1;i<=6;i++){
    draws.length=0;
    drawSpell({type:'asura',x:400,y:300,life:.92-.085*(i-1)-.01,max:.92},0);
    assert.equal(draws.length,i);
    assert(draws.every(([id,x,y,size],j)=>id===20+j&&size>=80));
  }
  spellTile=original;
  console.log('OK · Clic derecho, límite, orden, SP en recarga, desactivación y seis caracteres de Asura');
  console.log('OK · Heal, generación, combo, esfera, Turn Undead, Lex, Magnus y Sanctuary');
}
require('node:vm').runInContext('('+check.toString()+')()',env);
