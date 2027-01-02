'use strict';
// Reproducción del libro de bajas. No mide supervivencia, tiempo de animación ni daño.
const vm=require('node:vm'),env=require('./tests.cjs');
function panel(){
  gainCharacterXP=()=>{};
  function ledger(route,family,mode,rank,rate,seed){
    const random=landscapeRandom(seed);
    modeId=mode;
    profile=initRoster(emptyProfile());profile.selected=family;
    profile.characters[family].xp=characterXP(Math.max(1,rank));
    profile.clRanks[family].wisdom=rank;
    hero={job:family,level:1,jobLevel:1,jobXp:0,xp:0};
    run={format:'field',route,sector:0,sectorStart:0,landSeed:seed,time:0,bosses:itinerary(route,seed),duration:modes[mode].seconds,kills:0,lastActive:0};
    const milestones=[],levels=[];
    function pay(kind,stage){
      const elite=!stage&&(run.kills%19===18||siegeElite(run.kills,rhythm()));
      run.kills++;earnExperience({kind,stage,king:!!stage,elite});
      while(hero.xp>=baseCost(hero.level))hero.xp-=baseCost(hero.level++);
      while(hero.jobXp>=jobCost(hero.job,hero.jobLevel)){
        hero.jobXp-=jobCost(hero.job,hero.jobLevel++);
        if(jobs[hero.job].changeAt===hero.jobLevel){
          const next=Object.keys(jobs).find(id=>jobs[id].from===hero.job);
          if(!next)continue;
          milestones.push(Math.round(run.time));run.stepAt=run.time;
          hero.job=next;hero.jobXp=run.jobFraction=0;hero.jobLevel=1;
          break;
        }
      }
    }
    for(let i=0;i<3;i++){
      run.sector=i;run.sectorStart=sectorLength()*i;
      const n=Math.round([190,360,590][i]*rate*run.duration/900);
      for(let j=0;j<n;j++){
        run.time=run.sectorStart+(j+.5)/n*sectorLength();
        refreshThreat();pay(waveSpecies(run.threat,random()),0);
      }
      run.time=run.sectorStart+sectorLength();pay(run.bosses[i],i===2?4:i+1);
      levels.push(hero.level);
    }
    return {first:milestones[0],second:milestones[1],levels};
  }
  const quant=(a,q=.5)=>a.sort((x,y)=>x-y)[Math.floor(a.length*q)];
  let n=0,missing=0,novice=0;
  for(const mode of ['normal','rush'])for(const route of routes){
    const line=[];
    for(const wisdom of [0,10,20]){
      const byRate=[];
      for(const rate of [.75,1,1.25]){
        const a=[];
        for(const family of baseJobs)for(const seed of [2177,551,1113]){
          const r=ledger(route,family,mode,wisdom,rate,seed);
          n++;assert(r.first);
          if(family==='novice'){novice++;continue}
          if(!r.second)missing++;
          a.push(r);
        }
        const q=(k,p)=>quant(a.map(e=>e[k]??9999),p);
        byRate.push(q('first')+'/'+q('second')+(rate===1?' ['+q('second',.1)+'–'+q('second',.9)+']':''));
      }
      line.push(byRate.join('  '));
    }
    console.log(mode,route,line.join(' | '));
  }
  console.log('casos',n,'sin segundo ascenso',missing,'Novice aparte',novice);
  for(modeId of ['normal','rush']){
    run={format:'field',duration:modes[modeId].seconds,sector:0,sectorStart:0,bosses:itinerary('campo'),director:attackDirector('campo')};
    const beatList=[];
    for(run.time=1;run.time<sectorLength()*pressure.eventCutoff;run.time++){
      updateBreath(run.director,run.time,1);
      beatList.push([rhythm(),directedEventPace()]);
    }
    let offers=0;
    for(let i=0;i<10000;i++){
      const clock=eventClock(sectorLength(),landscapeRandom(i+7126));
      for(const [phase,pace] of beatList){
        clock.pace=pace;
        if(directedOffer(clock,phase)){assert(phase!==rhythms.siege);offers++}
      }
    }
    console.log('Ofertas sin refugio ni auxilio, 10.000 semillas',modeId,offers/1e4);
    assert(offers>=30000&&offers<=42000);
  }
}
env.upgraded=process.argv.includes('--equipado');
const test=process.argv.includes('--combate')?play:panel;
vm.runInContext('('+test.toString()+')()',env,{timeout:120000});

function play(){
  ready=muted=true;
  images.terrain={};
  for(const name of [...routes,'prontera'])images[name]={width:3168,height:2484};
  const result={};
  for(const region of routes)for(const family of baseJobs)for(const moving of [0,1]){
    const k=region+' '+(moving?'móvil':'quieto');
    const totals=result[k]??={bajas:0,muertes:0,jugado:0,descanso:0,bajoSP:0,fallos:0,conPico:0,zeny:0};
    fallbackLandSeed=2177;Math.random=landscapeRandom(551);
    start('town');keys.clear();
    profile=emptyProfile();profile.selected=family;profile.unlocked=Object.keys(jobs);initRoster(profile);
    if(upgraded){
      profile.characters[family].xp=characterXP(25);
      profile.clRanks[family].wisdom=20;profile.clRanks[family].hit=5;
      const weapon={novice:'training',sword:'claymore',thief:'damascus',archer:'gakkung',mage:'skullstaff',acolyte:'morningstar',merchant:'battleaxe'};
      for(const id of [weapon[family],family==='novice'?'angelguard':'formal','tidal','muffler','execution','majestic']){
        const uid=storeEquipment(profile,id);
        profile.gear[uid].plus=4;
        assert(equipGear(profile,family,1,uid,equipment[id].place,true),id);
      }
    }
    profile.passport.wins=4;mapId=region;modeId='normal';start('field');
    run.observe=s=>{
      if(s.phase==='Recuperación'&&s.near<=3&&!s.marks)totals.descanso++;
      if(s.exhausted)totals.bajoSP++;
    };
    for(let step=0;step<1800&&!run.finished;step++){
      for(let i=0;dialog&&i<45;i++){
        if(dialog==='promotion')promote(promotionOptions(hero.job).find(o=>o.ready).to);
        else if(dialog==='level')handleSkillMenu({learn:hero.draftOptions[0]});
        else back();
      }
      assert(!dialog,dialog);
      const main=['mage','acolyte'].includes(family)?'int':family==='archer'?'dex':'str';
      if(hero.points>=2){
        const key=hero.powers[main]>=15&&hero.powers.vit<10?'vit':main;
        if(hero.points>=statCost(hero.powers[key])){hero.points-=statCost(hero.powers[key]++);recalculate()}
      }
      if(moving&&step%6===0){
        keys.clear();
        const x=arrival[0]+Math.cos(run.time/3)*290-hero.x,y=arrival[1]+Math.sin(run.time/3)*290-hero.y;
        if(Math.abs(x)>40)keys.add(x>0?'KeyD':'KeyA');
        if(Math.abs(y)>40)keys.add(y>0?'KeyS':'KeyW');
      }
      update(.05);
      assert(Number.isFinite(hero.hp+hero.sp+run.time));
    }
    if(hero.hp<=0)totals.muertes++;
    totals.jugado+=Math.floor(run.time);totals.bajas+=run.kills;totals.zeny+=run.loot.zeny;
    if(run.time>=71){totals.conPico++;totals.fallos+=run.director.failed||0}
  }
  console.table(result);
}
