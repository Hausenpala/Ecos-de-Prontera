'use strict';
module.exports=async({js,call,assert})=>{
  await js(`persistent=false;muted=true;profile=initRoster(loadProfile({selected:'novice',unlocked:['novice','super','ninja','gunslinger','hyper','sword','knight']}));
    start('field');hero.invincible=999;hero.xp=baseXP(8);progress();pause()`);
  for(const [width,height] of [[1366,768],[390,844],[844,390],[320,568],[1024,600]]){
    await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<900});
    const result=await js(`(()=>{
      resize();hudBars.layout();
      const b=$('statCorner'),a=b.getBoundingClientRect();
      const blocked=['loot','skillDock','menuFold','travelKeys'].filter(id=>{
        const r=$(id).getBoundingClientRect();
        return r.width&&r.height&&a.left<r.right&&a.right>r.left&&a.bottom>r.top&&a.top<r.bottom;
      });
      return [a.left>=0&&a.bottom<=innerHeight&&a.width>=38&&a.width===a.height,blocked]
    })()`);
    assert.deepEqual(result,[true,[]],width+' · '+JSON.stringify(result));
  }
  assert(await js(`back();$('statCorner').click();dialog==='stats'`));
  assert(await js(`back();hero.jobXp=jobXP(10,0);progress();back();
    dialog==='promotion'&&!document.querySelector('.skinClose,[data-action=later]')&&hero.skills.nv_basic===9&&hero.skills.nv_firstaid===1`));
  assert(await js(`document.querySelector('[data-to=super]').click();hero.jobXp=jobCost('super',1);progress();
    dialog==='level'&&document.querySelector('[data-draft=skip]').title.includes('HP y SP')`));
  assert(await js(`hero.hp=hero.sp=1;document.querySelector('[data-draft=skip]').click();
    !dialog&&!hero.offers&&hero.hp===hero.maxHp&&hero.sp===hero.maxSp`));
  assert(await js(`showSkills();$('dialog').querySelectorAll('[data-family-tree]').length===6&&$('dialog').textContent.includes('Job 2')`));
  await js(`back();for(const type of ['aid','angelus','coinHit','cartSweep','venomPulse','flameWave','bashHit','holyRay'])flash(type,hero.x,hero.y,65,.45);draw()`);
  // Una textura sobre negro debe sumar luz. Verificar también que se restaure el contexto.
  assert(await js(`(()=>{
    const paint=ctx.drawImage,blend=ctx.globalCompositeOperation,smoothing=ctx.imageSmoothingEnabled;
    let safe=true,halo=false,cross=false;
    ctx.drawImage=function(sheet,sx,sy,...rest){
      if(sheet===images.glow01||sheet===images.star01) safe&&=this.globalCompositeOperation==='lighter';
      if(sheet===images.conjuros){
        const cell=Math.floor(sy/128)*5+Math.floor(sx/128);
        halo||=cell===50;cross||=cell===37;
      }
      return paint.call(this,sheet,sx,sy,...rest);
    };
    try{
      for(const type of ['holyRay','holyStar','grandLight'])for(const life of [.9,.45,.19,.04]){
        drawEffect({type,x:hero.x,y:hero.y,radius:89,life,max:1});
      }
    }finally{ctx.drawImage=paint}
    return safe&&halo&&cross&&images.conjuros.height>=11*128&&
      ctx.globalCompositeOperation===blend&&ctx.imageSmoothingEnabled===smoothing;
  })()`),'Capas de Holy Light y mezcla de brillos');
  console.log('OK · Atributos en cinco tamaños, Novice, evolución obligatoria, Recuperar y efectos sagrados');
  // Recorrer el casteo real del Acolyte, incluido el inicio y el final del destello.
  await call('Emulation.setDeviceMetricsOverride',{width:1440,height:890,deviceScaleFactor:1,mobile:false});
  const phases=await js(`(()=>{
    start('town');
    profile=initRoster(loadProfile({selected:'acolyte',unlocked:['acolyte']}));
    profile.passport.completed=['campo'];profile.passport.wins=1;mapId='payon';
    start('field');resize();dialog='prueba';
    const x=hero.x-65,y=hero.y-138;
    enemies=[];effects=[];numbers=[];run.canopies=[];
    const enemy=spawn(0,0,0,'spore',{x,y});
    Object.assign(enemy,{x,y,hp:5000,maxHp:5000});
    view.x=x-720;view.y=y-387;view.scale=1;
    const paint=ctx.drawImage;
    let cast=0,hit=0,black=0;
    ctx.drawImage=function(sheet,...args){
      if(sheet===images.glow01&&this.globalCompositeOperation!=='lighter')black++;
      return paint.call(this,sheet,...args);
    };
    try{
      for(let i=0;i<85;i++){
        run.time+=1/60;tickVisuals(effects,1/60,false);tickVisuals(numbers,1/60,true);updateSkills(1/60);
        if(hero.cast?.skill.id==='al_holylight')cast++;
        if(effects.some(e=>e.type==='holyRay'))hit++;
        draw();
      }
    }finally{ctx.drawImage=paint}
    return {cast,hit,black,ended:!effects.some(e=>e.type==='holyRay')};
  })()`);
  console.log('Holy Light · Payon',phases);
  assert(phases.cast>0&&phases.hit>0&&phases.black===0&&phases.ended);
};
