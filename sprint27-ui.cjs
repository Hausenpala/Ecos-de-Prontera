'use strict';
module.exports=async({js,call,visit,assert})=>{
  await js('persistent=false;muted=true');
  const click=selector=>js(`document.querySelector('${selector}').click()`);
  for(const [width,height] of [[1366,768],[390,844],[844,390],[320,568]]){
    await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<900});
    await js(`resize();profile=initRoster({...emptyProfile(),unlocked:Object.keys(jobs),selected:'merchant'});
      profile.characters.merchant.xp=characterXP(30);
      start('town');for(const id of ['stiletto','saber','battleaxe','crossshield','katar'])storeEquipment(profile,id);
      usableOnly=false;openBag('gear')`);
    await click('#bagUsable');
    assert(await js(`inventorySlots('gear').length===3&&!document.querySelector('.slots [data-uid=katar]')`));
    for(const [id,reach] of [['stiletto',47],['saber',60],['battleaxe',76]]){
      await click('.slots [data-uid='+id+']');
      assert(await js(`(()=>{
        const info=document.querySelector('.itemInfo');
        return info.innerText.includes('Merchant')&&!info.innerText.includes('Blacksmith')&&
          info.innerText.includes('${reach} px')&&info.scrollWidth<=info.clientWidth+1;
      })()`),id+' · '+width);
      await click('.itemInfo [data-gear-action=equip]');
      assert(await js("activeGear(profile,'merchant').weapon==='"+id+"'"));
    }
    await js("closeDialog();profile.selected='acolyte';start('town');storeEquipment(profile,'knuckle');inspectPiece('knuckle')");
    await click('.itemInfo [data-tier=priest]');
    assert(await js(`profile.loadouts.priest.weapon==='knuckle'&&!profile.loadouts.monk.weapon`));
    await click('.itemInfo [data-gear-action=remove]');
    await click('.itemInfo [data-tier=monk]');
    assert(await js(`profile.loadouts.monk.weapon==='knuckle'&&!profile.loadouts.priest.weapon`));
    await js("closeDialog();profile.selected='archer';start('town');openBag('gear');document.querySelector('.otherSets summary').click()");
    await click('.otherSets [data-uid=knife]');
    await click('.itemInfo [data-gear-action=share]');
    assert(await js(`activeGear(profile,'archer').weapon==='knife'&&activeGear(profile,'thief').weapon==='thiefSpare'`));
    await js("closeDialog()");
  }
  await visit('hats');
  for(const id of ['pupcap','leafhelm','plumecap','wizardhat','snakehat','royalcap']){
    await click('[data-pattern='+id+']');
    assert(await js(`workshopPick==='${id}'&&document.querySelector('.recipe').innerText.includes(equipment.${id}.name)`));
  }
  console.log('OK · cuatro tamaños, Usable, cambios de arma, préstamo, dos ramas y seis vistas previas');
};
