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
  console.log('OK · Atributos en cinco tamaños, Novice, evolución obligatoria, Recuperar y efectos');
};
