'use strict';
// Laboratorio local. Lee el motor actual con almacenamiento y DOM simulados.
// No se carga desde el HTML. No abre ni modifica perfiles del navegador.
const vm=require('node:vm'),assert=require('node:assert/strict');
const env=require('./tests.cjs');
const baseXP=n=>Math.round(10*(n-1)**2.2);
const characterXP=n=>Math.round(100*(n-1)**1.8);
const jobXP=(n,stage)=>Math.round(40*[1,1.25,1.5][stage]*(n-1)**1.6);
const chance=(p,n)=>1-(1-p)**n;
const levels=[13,...vm.runInContext('baseMilestones',env)];
const minutes=[2,5,10,15,20];
const levelAt=xp=>Array.from({length:99},(_,i)=>i+1).filter(l=>baseXP(l)<=xp).pop();
function trial(job,mapid,mode,gear=true,move=true,seed=2177) {
  let rng=seed;
  Math.random=()=>((rng=Math.imul(rng,1664525)+1013904223>>>0)/4294967296);
  ready=muted=true;
  zone='town';
  keys.clear();
  for(const name of [...Object.keys(regions),'prontera'])images[name]={width:3168,height:2484};
  let base=0,jl=0;
  const gain=earnExperience;
  earnExperience=mob=>{
    const before=hero.xp,prior=hero.jobXp;
    gain(mob);
    base+=hero.xp-before;
    jl+=hero.jobXp-prior;
  };
  mapId=mapid;modeId=mode;
  profile=emptyProfile(); profile.unlocked=gear?Object.keys(jobs):[job];profile.selected=job;initRoster(profile);
  if (gear) {profile.characters[job].xp=characterXP(20);profile.gear[starterWeapon(job)].plus=4;profile.gear[profile.starters[job]].plus=3;}
  const p=profile;
  // Mantener el estilo de la referencia 26 aunque se amplíe el catálogo.
  // La Daga del asesino requiere el ascenso desde 27. Thief parte con Damascus.
  const sampleWeapons={novice:'training',sword:'claymore',thief:'damascus',archer:'gakkung',
    mage:'skullstaff',acolyte:'morningstar',merchant:'battleaxe'};
  if(gear)for(const id of [sampleWeapons[job],job==='novice'?'angelguard':'formal','tidal','muffler','execution','majestic']){
    const info=equipment[id];
    if(!p.gear[id])p.gear[id]=newGear(id,1);
    p.gear[id].plus=4;
    if(!equipGear(p,job,1,id,info.place,true))throw Error(job+' sin '+id);
  }
  if(gear&&job==='thief')equipGear(p,'assassin',1,storeEquipment(p,'katar'),'weapon',true);
  start('field');
  const family=jobs[job].family;
  const main=family==='mage'?'int':['sword','thief'].includes(family)?'str':'dex';
  const checkpoints=[],changes=[];
  for(let frame=0;frame<(gear?(run.duration+140)*20:3600);frame++) {
    if(run.portal&&!dialog)useWarp();
    if(run.completedAt!=null&&!dialog)useWarp();
    if(dialog==='tally'||dialog==='end'||run.time>run.duration+140)break;
    if(dialog==='promotion'){changes.push((run.time/60).toFixed(2));promote(promotionOptions(hero.job).find(s=>s.ready).to);}
    if(dialog==='draw')back();
    while(dialog==='level') {
      const opts=hero.draftOptions;
      let choice=opts[0];
      if(opts.length>1 && Object.keys(hero.skills).length>1) {
        choice=opts.find(k=>['tf_invenom','sm_magnum','ac_shower','mg_fireball','kn_bowlingbash','tf_double','nv_basic','ac_makingarrow','ht_blitzbeat','ht_falcon','wz_stormgust','sm_recovery','mg_srecovery'].includes(k))||opts[0];
      }
      handleSkillMenu({learn:choice});
    }
    if(dialog)continue;
    if(hero.points>=2){
      const a=hero.job==='super' && hero.powers.int<8?'int':hero.powers[main]>21&&hero.powers.vit<14?'vit':main;
      for(const k of new Set([a,main,'vit','dex','agi','luck'])){
        while(hero.powers[k]<99&&hero.points>=statCost(hero.powers[k]))hero.points-=statCost(hero.powers[k]++);
        if(hero.powers[k]<99)break;
      }
      recalculate()
    }
    if(dialog==='draw')back();
    if(move && frame%5===0){
      const a=run.time/4.4;
      const x=arrival[0]+Math.cos(a)*430,y=arrival[1]+Math.sin(a)*430;
      keys.clear();
      if(Math.abs(x-hero.x)>45)keys.add(x>hero.x?'KeyD':'KeyA');
      if(Math.abs(y-hero.y)>45)keys.add(y>hero.y?'KeyS':'KeyW');
    }
    update(.05);
    if(!Number.isFinite(hero.hp+hero.sp+run.time) || enemies.some(m=>!Number.isFinite(m.x+m.hp))) throw new Error('NaN '+hero.job);
    if([2400,6000,12000,18000,24000].includes(frame+1))checkpoints.push({
      min:(frame+1)/1200,bajas:run.kills,BL:hero.level,JL:hero.jobLevel,expBase:base,expJob:jl,fichas:run.loot.soul
    });
  }

  earnExperience=gain;
  return {job,seed,move,changes,bosses:run.cleared,skills:hero.skills,duration:Math.round(run.time),kills:run.kills,checkpoints};
}
function simulate(job,gear=true,move=true,seed=2177){
  const result=vm.runInContext('('+trial.toString()+')('+JSON.stringify(job)+',"campo","normal",'+[gear,move,seed].join(',')+')',env);
  for(const row of result.checkpoints){
    row.BLproyectado=levelAt(row.expBase);
    row.objetivo=levels[minutes.indexOf(row.min)];
  }
  return result;
}
function report(){
  const cases=[[10,1257],[20,6505],[40,31648],[60,78682],[75,129512],[85,171165],[99,240269]];
  for(const [n,xp] of cases)assert.equal(baseXP(n),xp);
  console.log('EXP para CL100',characterXP(100));
  console.table(['novice','sword','knight','lord'].map(id=>{
    const {step,max,next}=vm.runInContext('({step:lineage("'+id+'").length-1,max:jobLimit("'+id+'"),next:gates[heirs("'+id+'")[0]]?.job})',env);
    return {id,ascenso:next||'—',expAscenso:next?jobXP(next,step):'—',max,expMax:jobXP(max,step),puntos:max-1};
  }));
  console.table(minutes.map((min,i)=>({min,BL:levels[i],total:baseXP(levels[i]),tramo:baseXP(levels[i])-(i?baseXP(levels[i-1]):0)})));
  const price=vm.runInContext('draws.price',env);
  const {soul,card}=vm.runInContext('dropRates',env);
  const mean=vm.runInContext('sectorLoot.reduce((a,b)=>a+b,0)/sectorLoot.length',env);
  console.table([1000,1500,2000,2500].map(n=>({bajas:n,fichas:n*soul*mean,cajas:n*soul*mean/price})));
  console.log('P de carta en 500 bajas',chance(card*mean,500));
  console.log('Puntos de atributo con BL99',vm.runInContext('creationPoints+earnedPoints(limits.base)',env));
}
if(require.main===module){
  report();
  if(process.argv.includes('--partidas')){
    for(const job of vm.runInContext('baseJobs',env)){
      const out=simulate(job);
      console.log(out.job,out.seed,out.duration,'s',out.kills,'bajas',out.changes,out.bosses,'jefes',out.skills);
      console.table(out.checkpoints);
    }
  }
  if(process.argv.includes('--inicio')){
    for(const move of [true,false])console.table([2177,14,370,651,4,52].map(seed=>{
      const {duration,kills}=simulate('novice',false,move,seed);
      return {move,seed,duration,kills};
    }));
  }
}
module.exports={baseXP,characterXP,jobXP,simulate};
