'use strict';
const vm=require('node:vm'),env=require('./tests.cjs');
function check(){
  const {paths,book,targetFor,release}=lab;
  ready=muted=true;images.terrain={};
  for(const k of ['campo','payon','prontera','morroc','geffen'])images[k]={width:3168,height:2484};
  let seed=2177;
  Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  start('town');
  const fresh=(job,unlocked=[job])=>{
    if(zone==='field')start('town');
    profile=initRoster(loadProfile({selected:job,unlocked}));
    start('field');
    enemies=[];hero.invincible=999;
  };
  const first=new Set(baseJobs.filter(j=>j!=='novice').flatMap(j=>paths[j]));
  assert.equal(first.size,57);
  assert.equal(new Set(paths.super).size,paths.super.length);
  for(const id of first)assert(paths.super.includes(id),id);
  assert(fitsJob(equipment.katana,'super')&&fitsJob(equipment.katana,'hyper')&&!fitsJob(equipment.katana,'novice'));
  for(const [id,j] of Object.entries(jobs)){
    if(!heirs(id).length)continue;
    const expected=id==='novice'?[10]:id==='super'?[20]:[15,20];
    profile=initRoster(loadProfile({unlocked:Object.keys(jobs)}));
    for(let jobLevel=1;jobLevel<=jobLimit(id);jobLevel++){
      for(const o of promotionOptions(id,{jobLevel}))assert.equal(o.ready,expected.includes(jobLevel),id+' '+jobLevel);
    }
  }
  fresh('novice');
  hero.jobXp=1e6;progress();
  assert(!dialog&&hero.jobLevel===10&&hero.skills.nv_basic===9&&hero.skills.nv_firstaid===1&&!hero.offers);
  for(const to of ['super','ninja','gunslinger']){
    fresh('novice',[to]);hero.jobXp=1e6;progress();
    assert.equal(dialog,'promotion');back();assert.equal(dialog,'promotion');
    promote(to);assert.equal(hero.job,to);
  }
  fresh('sword',['knight']);
  hero.jobXp=jobXP(20,0);progress();
  for(const level of [15,20]){
    assert.equal(hero.jobLevel,level);
    while(dialog==='level')handleSkillMenu({learn:hero.draftOptions[0]});
    assert.equal(dialog,'promotion');
    back();if(level<20)assert(!promotionOptions('sword',{jobLevel:level,delayPromotion:level}).some(o=>o.ready));
  }
  showPromotion();promote('knight');assert.equal(hero.pastJob,19);
  let cases=0;
  for(const [id,row] of Object.entries(roMonsters))for(const [k,i] of Object.entries(elementIndex)){
    const raw=id==='king'?elementRate(k,'water'):row.affinity[i]/100;
    assert.equal(mobAffinity(id,k),raw>0?raw:.1,id+' '+k);
    assert.equal(mobAffinity(id,k,true),raw>0?raw:.2);
    cases++;
  }
  assert.equal(cases,Object.keys(monsters).length*10);assert.equal(propertyName('king'),'Agua I');
  assert.equal(propertyName('angeling'),'Sagrado IV');
  assert.equal(elementRate('holy','holy'),0);
  fresh('mage');hero.skills={mg_firebolt:1,mg_fireball:1};recalculate();
  const near=spawn(3,0,40,'angeling'),far=spawn(2,0,86,'maya');
  assert(Number.isFinite(near.radius+far.radius));
  Object.assign(near,{x:hero.x+42,y:hero.y,hp:5000});
  Object.assign(far,{x:hero.x+111,y:hero.y,hp:5000});
  enemies=[near,far];
  for(const id of ['mg_firebolt','mg_fireball']){
    assert.equal(targetFor(book[id]),far);
    far.hp=0;assert.equal(targetFor(book[id]),near);far.hp=5000;
  }
  enemies=[near];hero.sp=100;release(book.mg_firebolt,near);
  assert(hero.sp<100&&hero.skillReady.mg_firebolt>run.time);
  near.guardUntil=run.time+1;
  damageMob(near,100,0,true,true,false,'fire');assert.equal(near.hp,5000);
  near.guardUntil=0;damageMob(near,100,0,true,true,false,'fire');assert(near.hp<5000);
  for(const [id,type] of Object.entries({nv_firstaid:'aid',sm_bash:'bashHit',sm_magnum:'flameWave',al_holylight:'holyRay',
    al_angelus:'angelus',tf_invenom:'venomPulse',mc_mammonite:'coinHit',mc_revolution:'cartSweep'})){
    hero.skills[id]=1;syncSkills();hero.hp=1;hero.sp=500;near.hp=5000;effects=[];
    release(book[id],near);lab.tickFields();
    assert(effects.some(e=>e.type===type),id+' '+type);
    for(const e of effects)drawEffect(e);
  }
  for(const [id,key,next,pause] of [['phreeoni','burrow','longTongue',.85],['orc_lord','shieldBreak','sideVolley',.8]]){
    const m=spawn(4,0,100,id);m.chain=[next];markGround(m,key);releaseSpell(m.cast);
    assert.equal(m.restUntil,run.time+pause);
    assert.equal(m.nextSkill,m.restUntil);
    assert.deepEqual(m.chain,[next]);
    m.chain=[];markGround(m,key);releaseSpell(m.cast);
    assert.equal(m.restUntil,run.time+2*(id==='phreeoni'?.96:1.03));
  }
  console.log('OK · 57 técnicas, ventanas de 30 ascensos, cruces elementales, objetivo resistente y efectos');
}
vm.runInContext('('+check.toString()+')()',env,{filename:'sprint26'});
