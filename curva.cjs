'use strict';
// Reproduce la cadencia de bajas de Archer sin atributos asignados, sin crear un perfil real.
const vm=require('node:vm'),env=require('./tests.cjs');
function measure(){
  modeId='normal';challengeId='hard';
  for(const route of routes)for(const pace of [1,.72]){
    const random=landscapeRandom(19);
    profile=initRoster(emptyProfile());
    hero={job:'archer',level:1,jobLevel:1,jobXp:0,xp:0};
    run={challenge:'hard',format:'field',route,landSeed:19,bosses:itinerary(route,19),time:0,duration:900,sectorStart:0,sector:0,kills:0,cycle:1};
    const steps=[],levels=[];
    for(let i=0;i<3;i++){
      run.sector=i;run.sectorStart=i*300;
      const count=Math.round([384,530,690][i]*pace);
      for(let n=1;n<=count;n++){
        run.time=run.sectorStart+300*n/count;run.kills++;
        refreshThreat();
        const m={kind:waveSpecies(run.threat,random()),elite:n%19===0||siegeElite(n,rhythm()),stage:0};
        const {base,job}=directedExperience(m);
        hero.jobXp+=Math.floor(job);hero.xp+=Math.floor(base);run.jobFraction=job%1;run.baseFraction=base%1;
        while(hero.xp>=baseCost(hero.level))hero.xp-=baseCost(hero.level++);
        while(hero.jobXp>=jobCost(hero.job,hero.jobLevel)){
          hero.jobXp-=jobCost(hero.job,hero.jobLevel++);
          if(hero.jobLevel===15&&hero.job!=='sniper'){
            steps.push(Math.round(run.time));run.stepAt=run.time;
            hero.job=hero.job==='archer'?'hunter':'sniper';hero.jobLevel=1;hero.jobXp=0;break;
          }
        }
      }
      levels.push(hero.level+'/'+hero.job+' '+hero.jobLevel);
    }
    assert(steps[0]>=(pace===1?240:300)&&steps[0]<=(pace===1?300:360),route+' Job 15');
    assert(steps[1]>450&&steps[1]<780,route+' ascenso avanzado');
    assert(levels.every(t=>Number(t.split(' ').at(-1))<=20));
    console.log(route,pace,steps.join('/'),levels.join(' '));
  }
}
vm.runInContext('('+measure.toString()+')()',env);
