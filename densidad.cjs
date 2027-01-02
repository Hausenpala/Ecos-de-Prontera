'use strict';
// Comparación de exposición a enemigos en VM. Sin interfaz, cuenta ni recompensas reales.
const vm=require('node:vm'),env=require('./tests.cjs');
env.now=()=>performance.now();
env.builds=process.argv.includes('--combate');
function sample(){
  ready=muted=true;
  images.terrain={};images.campo={width:3168,height:2484};
  mapId='campo';
  console.log('modo tramo móvil cerca bajas/min Base Job ★ IA-p95-ms estilo daño SP');
  let damage=0;
  const hit=damageMob;
  damageMob=(mob,...args)=>{
    const hp=mob.hp;
    hit(mob,...args);
    damage+=Math.max(0,hp-Math.max(0,mob.hp));
  };
  if(builds){profile.unlocked.push('thief');profile.selected='thief';initRoster(profile)}
  for(const style of builds?['agi','active']:['control'])
  for(modeId of ['normal','rush'])for(let sector=0;sector<routeFloors.length;sector++)for(const moving of [0,1]){
    let seed=321+sector;
    Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    fallbackLandSeed=2177;
    start('field');
    for(let i=0;i<sector;i++){openPortal(i+1);crossMap()}
    hero.invincible=999;
    damage=0;
    let spent=0;
    if(builds){
      hero.level=45;
      hero.jobLevel=10;
      hero.powers={str:30,dex:20,agi:style==='agi'?32:10,int:style==='agi'?10:32,vit:9,luck:1};
      hero.skills=style==='agi'?{tf_double:5,tf_invenom:1}:{tf_double:1,tf_invenom:5};
      recalculate();
      hero.sp=hero.maxSp;
    }
    const times=[];
    let close=0,hunts=0;
    for(let i=0;i<600;i++){
      run.time+=.05;
      if(moving){
        const angle=i*.012;
        run.navigation.move(hero,10*Math.cos(angle),10*Math.sin(angle));
      }
      follow(.05);fieldWaves(.05);
      const t=now();
      moveEnemies(.05);
      times.push(now()-t);
      updateMarks(.05);
      // Mismo barrido de referencia en ambas versiones, máximo dos bajas por segundo.
      const targets=enemies.filter(m=>dist(m,hero)<=220);
      close+=targets.length;
      if(builds){
        hero.sp=Math.min(hero.maxSp,hero.sp+hero.stats.regen*.05);
        const sp=hero.sp;
        autoAttack(.05);
        spent+=sp-hero.sp;
        enemies=enemies.filter(m=>m.hp>0);
      }else if(i%10===0&&targets.length){
        const mob=targets[0];
        damageMob(mob,1e6,0,true);
        enemies=enemies.filter(m=>m.hp>0);
      }
      hunts=branchLeaders.reduce((n,k)=>n+(run.tally[k]||0),0);
      effects.length=numbers.length=0;
    }
    console.log(modeId,sector+1,moving,+(close/600).toFixed(2),run.kills*2,hero.xp,hero.jobXp,hunts,+times.sort((a,b)=>a-b)[569].toFixed(3),style,damage,Math.round(spent));
  }
}
vm.runInContext('('+sample.toString()+')()',env);
