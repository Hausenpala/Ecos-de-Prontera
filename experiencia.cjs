'use strict';
// Reproduce bajas, sin simular el daño ni escribir perfiles. node experiencia.cjs
const vm=require('node:vm'),env=require('./tests.cjs');
function study(){
  gainCharacterXP=()=>{}; // Aislar el CL permanente de esta muestra de Base y Job.
  function route(seed,mode,bonus,pace,gate,stars){
    const random=landscapeRandom(seed+43);
    modeId=mode;
    profile=initRoster(emptyProfile());
    profile.characters.sword.talents.wisdom=bonus;
    hero={job:'sword',level:1,jobLevel:1,jobXp:0,xp:0};
    run={route:'campo',landSeed:seed,bosses:itinerary('campo',seed),time:0,duration:modes[mode].seconds,
      sectorStart:0,sector:0,kills:0,lastActive:0,catchUp:1,clEarned:0,clLevel:1};
    const levels=[],sources=[0,0,0,0];
    let promotion,cap;
    function kill(kind,type){
      run.kills++;
      const before=hero.jobXp;
      earnExperience({kind,elite:type===1,huntLeader:type===2,king:type===3,stage:type===3?run.sector+1:0});
      sources[type]+=hero.jobXp-before;
      while(hero.xp>=baseCost(hero.level))hero.xp-=baseCost(hero.level++);
      while(hero.jobXp>=jobCost(hero.job,hero.jobLevel))hero.jobXp-=jobCost(hero.job,hero.jobLevel++);
      if(hero.job==='sword'&&hero.jobLevel>=gate){
        promotion=run.stepAt=run.time;
        hero.job='knight';hero.jobLevel=1;hero.jobXp=0;run.jobFraction=0;
      }
      if(hero.job==='knight'&&hero.jobLevel===20)cap??=run.time;
    }
    for(let i=0;i<4;i++){
      run.sector=i;run.sectorStart=i*sectorLength();
      const count=Math.round([190,290,430,590][i]*pace/modes[mode].xp);
      for(let n=0;n<count;n++){
        run.time=run.sectorStart+sectorLength()*(n+.5)/count;
        refreshThreat();
        // La muestra aproxima el orden de aparición por el orden de bajas.
        kill(waveSpecies(run.threat,random()),n%19===18||siegeElite(run.kills,rhythm())?1:0);
        if(stars&&i%2===0&&n===Math.floor(count/2))kill(branchLeaders[Math.floor(random()*4)],2);
      }
      run.time=(i+1)*sectorLength();
      kill(run.bosses[i],3);
      levels.push(hero.level+'/'+(promotion?'K':'W')+hero.jobLevel);
    }
    return {promotion,cap,levels,sources};
  }
  const median=xs=>xs.sort((a,b)=>a-b)[Math.floor(xs.length/2)];
  assert.equal(jobs.novice.changeAt,10);
  assert.equal(jobCost('novice',10),Infinity);
  assert.equal(jobCost('knight',25),Infinity);
  assert.equal(jobCost('lord',35),Infinity);
  console.log('modo rango ritmo cambio cacerías ascenso_s knight20_s restante_s completan Base/Job por tramo Job generado (común/élite/★/jefe)');
  const previous={};
  for(const mode of ['normal','rush'])for(const [rank,pace,gate,stars] of [[0,1,15,0],[10,1,15,0],[20,1,15,0],[0,1.4,15,1],[0,1,20,0],[0,1,15,1]]){
    const sample=Array.from({length:25},(_,seed)=>route(seed+2177,mode,rank,pace,gate,stars));
    const mid=key=>Math.round(median(sample.map(s=>s[key]??Infinity)));
    assert(sample.every(s=>Number.isFinite(s.cap)&&s.promotion<s.cap));
    const row=sample.find(s=>Math.round(s.cap??Infinity)===mid('cap'));
    if(gate===15&&!stars){
      if(!rank)assert(Math.abs(mid('cap')*modes[mode].xp-1050)<=30);
      else assert(mid('cap')<previous[mode]);
      previous[mode]=mid('cap');
    }
    if(pace>1)assert(Math.abs(mid('cap')*modes[mode].xp-900)<=60);
    console.log(mode,rank,pace,gate,stars,mid('promotion'),mid('cap'),modes[mode].seconds-mid('cap'),sample.filter(s=>s.cap).length,row.levels.join(' '),row.sources.join('/'));
  }
}
vm.runInContext('('+study.toString()+')()',env);
