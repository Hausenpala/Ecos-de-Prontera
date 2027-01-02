'use strict';
// Banco aislado. Usa el registro real, un perfil nuevo por muestra y reloj sintético.
const env=require('./tests.cjs');
env.options=Object.fromEntries(process.argv.slice(2).map(x=>x.replace(/^--/,'').split('=')));
function check(){
  const {book,paths,rank,release,tickStrikes,tickFields,targetFor,castTime,weaponNeeded}=lab;
  ready=muted=true;zone='field';
  const original=damageMob;
  let hits,targets,damage,summons,procs;
  damageMob=function(m,...args){
    const hp=m.hp,result=original(m,...args),delta=hp-m.hp;
    if(delta>0){
      hits++;targets.add(m);damage+=delta;
      if(hero.damageCast?.summon)summons+=delta;
      else if(args[6])procs++;
    }
    return result;
  };
  const weapons={ac_double:'bow',ac_shower:'bow',ac_chargearrow:'bow',ht_phantasmic:'bow',kn_spearmastery:'spear',
    ba_musicalstrike:'instrument',dc_throwarrow:'whip',cg_arrowvulcan:'instrument',kn_twohandquicken:'twoHandSword'};
  function sample(job,s,r){
    const family=jobs[job].family,id=s.id;
    let seed=931;
    Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
    profile=initRoster({...emptyProfile(),unlocked:Object.keys(jobs),selected:family});
    run={time:10,marks:[],sector:1,startCL:99,route:'campo'};
    const weapon=options.weapon||starterWeapon(family);
    for(const k of [weapon,...(s.shield?['guard']:[])]){
      assert(equipment[k],k);
      const uid=storeEquipment(profile,k,'campo');
      assert(equipGear(profile,job,99,uid,equipment[k].place,true),k);
    }
    hero={x:500,y:500,vx:0,vy:0,traits:{},powers:{str:35,dex:35,int:35,vit:22,agi:25,luck:12},job,level:45,jobLevel:10};
    initSkills();
    hero.skills[id]=r;
    const stats=hero.stats=statsFor(hero,profile);
    hero.hp=(hero.maxHp=stats.hp)*.55;hero.maxSp=stats.sp;hero.sp=['ch_recovery','pf_exchange'].includes(id)?0:hero.maxSp;
    syncSkills();
    if(!options.weapon)stats.weaponType=weapons[id]||(s.weapon==='archery'?'bow':s.weapon)||stats.weaponType;
    stats.hit=999;effects=[];numbers=[];
    const boss=options.target==='king';
    enemies=Array.from({length:boss?1:5},(_,i)=>({kind:boss?'king':'poring',king:boss,
      x:540+10*i,y:500,radius:18,hp:1e7,maxHp:1e7,def:12,mdef:12,flee:1,vx:0,vy:0}));
    hits=damage=summons=procs=0;targets=new Set();
    const a=school.d();
    Object.assign(a,{cart:6,coins:3,focus:5,spheres:id==='ch_zen'?0:5,pulses:2,combo:s.combo,comboNext:0,comboUntil:12,decoy:id==='nj_jump'?{x:500,y:500,until:12}:null});
    if(id==='sn_detonate')hero.fields.push({x:540,y:500,r:65,trap:true,expiry:11,trigger(){},count:1});
    assert.equal(rank(id),r,id);
    const label=s.describe(r);
    if(s.use){
      const seconds=castTime(s,r),delay=cooldownFor(s,stats);
      assert(Number.isFinite(seconds)&&seconds>=0&&Number.isFinite(delay)&&delay>0,id+' tiempos');
      if(s.pattern)assert(Number.isInteger(s.hits)&&s.hits>0,id+' impactos');
    }
    assert(!String(label).includes('NaN'),id);
    const t=targetFor(s)||enemies[0];
    const sp=hero.sp,maxSp=hero.maxSp;
    if(s.use&&Number(s.cost)>0){
      hero.sp=0;release(s,t);assert(!hero.skillReady[id],id+' sin SP');hero.sp=sp;
    }
    if(s.use){
      assert(!weaponNeeded(s),id+' '+weaponNeeded(s));
      release(s,t);
      assert(hero.skillReady[id]>run.time,id+' no se ejecutó');
    }
    let control=0,uptime=0;
    for(let i=1;i<=80;i++){
      run.time=10+i/10;
      tickStrikes();tickFields();school.tick();
      if(id==='al_ruwach')tickOrbit((m,o)=>damageMob(m,o.damage,8,true,true,false,'holy'));
      if(enemies.some(m=>m.stunUntil>run.time||m.slowUntil>run.time))control++;
      if(hero.buffs[id]>run.time||hero.fields.length)uptime++;
    }
    assert(enemies.every(m=>Number.isFinite(m.hp))&&Number.isFinite(hero.sp+hero.hp+damage),id);
    // Turn Undead puede fallar una vez por lanzamiento. Exigir el aviso y el gasto.
    if(id==='pr_turn'&&!hits)assert(numbers.some(n=>n.text==='MISS'&&n.color==='#d8acff')&&hero.sp<sp);
    else if(!options.target&&!options.weapon&&s.use&&s.damage&&id!=='kn_autocounter')
      assert(hits>0&&damage>0,id+' consumió SP sin golpear');
    // Registro opcional de los efectos emitidos durante la muestra, sin renderizar.
    if(options.efectos==='1')console.log(JSON.stringify({job,id,r,hits,targets:targets.size,
      fx:[...new Set(effects.map(e=>e.type+(Number.isInteger(e.tile)?'#'+e.tile:'')))]}));
    if(options.skill||options.job)console.log(JSON.stringify({job,id,r,hits,targets:targets.size,damage,summons,procs,
      dps8s:damage/8,cast:s.use?castTime(s,r):0,sp:sp-hero.sp+(hero.maxSp-maxSp),control:control/10,uptime:uptime/10}));
  }
  let n=0;
  for(const [job,list] of Object.entries(paths)){
    assert(jobs[job]&&list.includes(signatures[job]),job);
    for(const id of jobs[job].openingSkills)assert(book[id],id);
    for(const id of list){
      const s=book[id];
      assert(s&&exists(s.icon),id);
      for(const [k,v] of Object.entries(s.need))assert(book[k]?.max>=v,id+' requiere '+k);
      if(options.job&&options.job!==job||options.skill&&options.skill!==id)continue;
      for(const r of new Set(options.rank?[Number(options.rank)]:[1,Math.min(3,s.max),s.max])){
        try{sample(job,s,r);n++}catch(e){console.error(job,id,r);throw e}
      }
    }
  }
  assert(n,'Sin coincidencias');
  console.log('OK · '+n+' muestras de técnicas');
}
require('node:vm').runInContext('('+check.toString()+')()',env);
