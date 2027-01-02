'use strict';
// Caminar a velocidad constante sin matar. Medir un corredor, no la población global.
const vm=require('node:vm'),env=require('./tests.cjs');
function bench(clear){
  ready=muted=true;images.terrain={};
  for(const key of [...routes,'prontera',...Object.keys(adventureGrounds)])images[key]={width:3168,height:2484};
  for(const id of ['guild','cave','izlude','geffen']){
    let samples=0,empty=0,front=0,near=0,out=0,longest=0,seen=0,camps=0;
    for(let i=0;i<3;i++){
      let seed=397+i;
      Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
      profile=initRoster(emptyProfile());profile.passport.wins=4;profile.zeny=20000;
      start('town');modeId='normal';challengeId='medium';originalGate=true;
      adventureId=id==='geffen'?'field':id;mapId=journeys[id]?.route||id;
      start('field');closeDialog();hero.invincible=1e6;hero.autoSkills=[];hero.offers=0;
      Object.assign(view,{w:1152,h:648});follow(1);
      const nav=run.navigation,goal=run.courts?.[i]||run.goal;
      const [x,y]=arenaPoint(currentSector().exit);
      const line=nav.trail(hero,goal||{x,y});
      nav.routeTo(hero);
      let hole=0,index=1;
      const encountered=new Set(),groups=new Set();
      for(let step=1;step<=450&&index<line.length;step++){
        const dt=.1;
        let left=180*dt;
        while(left>0&&index<line.length){
          const p=line[index],d=dist(hero,p);
          if(d<=left){hero.x=p.x;hero.y=p.y;left-=d;index++;continue}
          hero.vx=180*(p.x-hero.x)/d;hero.vy=180*(p.y-hero.y)/d;hero.moving=true;
          hero.x+=hero.vx*left/180;hero.y+=hero.vy*left/180;left=0;
        }
        run.time+=dt;follow(dt);
        if(objectiveMode())objectiveTick();
        else {sampleDirector(Math.floor(run.time));fieldWaves(dt)}
        moveEnemies(dt);updateMarks(dt);
        // Retirar bajas controladas sin simular una profesión ni generar botín.
        if(clear&&step%6===0){
          const k=enemies.findIndex(m=>!m.domain&&nav.distanceTo(m)<440);
          if(k>=0){enemies.splice(k,1);run.paidKills++}
        }
        if(step%5)continue;
        const aim=line[Math.min(line.length-1,index+10)];
        let ahead=0;
        for(const m of enemies){
          if(m.hp<=0)continue;
          const d=nav.distanceTo(m);
          if(d<350)near++;
          if(d<740){encountered.add(m);if(m.camp)groups.add(m.camp)}
          if((m.x-hero.x)*(aim.x-hero.x)+(m.y-hero.y)*(aim.y-hero.y)<=0)continue;
          if(d<740)ahead++;
          else if(d<1250)out++;
        }
        samples++;front+=ahead;
        if(!ahead){empty++;hole+=.5;longest=Math.max(longest,hole)}else hole=0;
      }
      seen+=encountered.size;camps+=groups.size;
    }
    assert(samples>0);
    console.log(id,clear?'limpieza':'carrera','seg',samples/2,'sin frente %',Math.round(100*empty/samples),'hueco s',longest,
      'delante',(front/samples).toFixed(1),'reserva',(out/samples).toFixed(1),'cerca',(near/samples).toFixed(1),'vistos',seen,'grupos',camps);
  }
}
for(const c of [false,true])vm.runInContext('('+bench.toString()+')('+c+')',env,{filename:'patrullas',timeout:90000});
