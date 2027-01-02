'use strict';
// Perfiles invitados en carpeta temporal. No sincroniza el juego del usuario.
module.exports=async function({js,call,capture,visit,assert}){
  const samples=process.argv.includes('--muestras');
  async function measure(){
    if(!process.argv.includes('--rendimiento'))return;
    const result=await js(`(async()=>{
      pause();
      const area=currentSector(),saved={x:hero.x,y:hero.y};
      const [x,y]=arenaPoint(area.exit),path=run.navigation.trail(saved,{x,y});
      const times=[],work=[],routes=[],seen=new Set();
      let prev,peak=0;
      for(let i=0;i<150;i++){
        const t=await new Promise(requestAnimationFrame),start=performance.now();
        Object.assign(hero,path[Math.floor((path.length-1)*i/149)]);
        run.navigation.routeTo(hero);
        const routed=performance.now();
        follow(1);draw();
        const cpu=performance.now()-start;
        for(const k of run.tiles.cache.keys())seen.add(k);
        peak=Math.max(peak,run.tiles.cache.size);
        if(i>=30){work.push(cpu);routes.push(routed-start);times.push(t-prev)}
        prev=t;
      }
      Object.assign(hero,saved);run.navigation.routeTo(hero);follow(1);closeDialog();draw();
      const p95=values=>+values.sort((a,b)=>a-b)[Math.floor(values.length*.95)].toFixed(2);
      return {code:area.code,peak,sectors:seen.size,drawAndRoute:p95(work),path:p95(routes),frame:p95(times),over25:times.filter(t=>t>25).length};
    })()`);
    assert(result.peak<=9&&result.sectors>1);
    console.log('Recorrido de cámara · 120 cuadros',result);
  }
  async function sample(){
    if(!samples)return;
    const key=await js('currentSector().code');
    if(!['prt_fild08','iz_dun00','iz_dun01','iz_dun02','pay_dun00','gld_dun01'].includes(key))return;
    assert.equal(await js("dialog"),'');
    const {data}=await call('Page.captureScreenshot',{format:'jpeg',quality:86});
    require('node:fs').writeFileSync(require('node:path').join(__dirname,'docs',key+'.jpg'),Buffer.from(data,'base64'));
  }
  await js('profile.passport.wins=4;profile.passport.news=null;profile.zeny=45000');
  await visit('fair');
  assert(await js("!!document.querySelector('[data-book=oca]')&&!!document.querySelector('[data-action=summon]')"));
  await js("profile.passport.oca=1;bookMenu('oca');bookMenu('oca',true)");
  assert(await js("dialog==='book'&&profile.passport.oca===0&&!!document.querySelector('.cardFlip')"));
  await js("closeDialog();profile.soul=12");
  await visit('kafra');
  await js("upgradesMenu();buyTalent('force');resetTalents(false);resetTalents(true)");
  assert(await js("profile.soul===7&&freeCL(profile)===clBudget(profile)&&profile.resetDay===resetDay()"));
  await js("closeDialog()");
  for(const choice of ['guild','tower','cave','izlude','geffen','morroc','payon','campo']){
    const id=await js(`routes.includes('${choice}')`)?'field':choice;
    await js("if(profile.passport.choice.length){showGeffenChoice(0);chooseGeffenPrize(0);closeDialog()}");
    await visit(id==='tower'?'tower':'expedition');
    if(id==='field')await js(`document.querySelector('[data-map=${choice}]').click()`);
    else if(id!=='tower')await js(`document.querySelector('[data-journey="${id}"]').click()`);
    if(id==='guild'){
      await js("Promise.all([...document.querySelectorAll('.routeGallery img')].map(e=>e.decode()))");
      assert(await js("document.querySelectorAll('.routeGallery img').length===7&&!document.querySelector('[data-action=gate]')"));
      await capture();
    }
    await js("document.querySelector('[data-action=start]').click()");
    for(let n=0;n<125&&await js("zone!=='field'");n++)await new Promise(ok=>setTimeout(ok,60));
    assert.equal(await js('run.format'),id);
    await js(`closeDialog();hero.invincible=300;update(.016);draw();updateHUD()`);
    if(await js('!!run.tiles')){
      await js('(async()=>{draw();await Promise.all([...run.tiles.cache.values()].map(t=>t.decode()));draw()})()');
      assert(await js('run.tiles.cache.size>0&&run.tiles.cache.size<=9&&run.canopies.length>0'));
      await sample();await capture();
      if(id==='izlude'||choice==='campo')await measure();
    }
    if(id!=='field')assert(await js('Object.keys(adventureGrounds).filter(k=>journeys[run.format].maps.includes(k)).every(k=>images[k]?.naturalWidth>0)'));
    await js('showFieldMap()');assert(await js("dialog==='fieldMap'&&$('chart').width>0"));
    if(id==='cave'||id==='izlude')await capture();
    await js('closeDialog()');
    if(id==='guild'){
      assert(await js("profile.zeny===25000&&run.courts.length===3"));
      await js("hero.hp=0;finish(false);document.querySelector('[data-action=summary]').click();document.querySelector('[data-action=retryGuild]').click()");
      assert(await js("!$('retryPrice').hidden&&profile.zeny===25000&&dialog==='end'"));
      await js("document.querySelector('[data-action=payGuild]').click()");
      assert(await js("profile.zeny===5000&&run.format==='guild'&&!run.finished"));
      await js("closeDialog();hero.hp=0;finish(false);document.querySelector('[data-action=summary]').click()");
      assert(await js("!document.querySelector('[data-action=retryGuild]')&&profile.zeny===5000"));
    }
    if(id==='cave'){
      assert(await js("objectiveMode()&&run.duration===null"));
      for(let i=0;i<3;i++){
        await js(`(()=>{
          const g=run.goal;g.credited=g.quota;hero.x=g.x;hero.y=g.y;objectiveTick();
          const b=run.boss;
          if(!b)throw Error('Sello bloqueado '+currentSector().code);
          for(let n=0;n<4&&b.hp>0;n++){run.time+=2;damageMob(b,1e8,0,true)}
          progress();hero.offers=0;hero.delayPromotion=hero.jobLevel;closeDialog();updateHUD();if(run.portal)useWarp();draw();
        })()`);
        await js('(async()=>{await Promise.all([...run.tiles.cache.values()].map(t=>t.decode()));draw()})()');
      }
      assert(await js("run.completedAt!=null&&run.cleared===3&&$('nextCycle').hidden"));
    }
    if(id==='field'||id==='izlude'){
      if(choice==='campo'){
      assert(await js("run.originalGate&&run.tiles.code==='prt_fild08'&&run.sites.length>0"));
      await js("const vaultTest={};enterVault(vaultTest);draw();leaveVault(vaultTest);draw()");
      assert(await js("run.tiles.code==='prt_fild08'&&run.navigation.reachable(hero.x,hero.y)"));
      }else if(id==='izlude')assert(await js("!objectiveMode()&&sectorLength()===360&&run.sites.length>0"));
      for(let i=0;i<3;i++){
        if(id==='field'){
          assert(await js(`run.originalGate&&run.route==='${choice}'&&(run.tiles?.code??null)===fieldScenes[run.route][${i}]&&run.navigation.reachable(hero.x,hero.y)`),choice+' '+i);
          if(await js('!!run.tiles'))await js('(async()=>{draw();await Promise.all([...run.tiles.cache.values()].map(t=>t.decode()));draw()})()');
        }
        await js("hero.offers=0;closeDialog();run.time=run.sectorStart+sectorLength();tickAdventure(.02);updateHUD();draw()");
        assert.equal(await js("!!run.duel"),i===2);
        if(i===2){
          await js('(async()=>{if(run.tiles)await Promise.all([...run.tiles.cache.values()].map(t=>t.decode()));draw()})()');
          await capture();
        }
        await js(`(()=>{
          const b=run.boss;
          for(let n=0;n<4&&b.hp>0;n++){run.time+=2;damageMob(b,1e8,0,true)}
          progress();hero.offers=0;hero.delayPromotion=hero.jobLevel;closeDialog();updateHUD();if(run.portal)useWarp();
        })()`);
        if(id==='izlude'&&i<2){
          await js('(async()=>{draw();await Promise.all([...run.tiles.cache.values()].map(t=>t.decode()));draw()})()');
          await sample();await capture();
        }
      }
      assert(await js("!!run.cycleReady&&!$('nextCycle').hidden"));
      await js("$('nextCycle').click();document.querySelector('[data-action=continueField]').click()");
      assert(await js("run.cycle===2&&!resolved()&&run.sector===0"));
    }
    console.log('OK · selección, terreno, mapa y HUD · '+choice);
    await js("start('town')");
    assert(await js("!run.tiles&&Object.keys(adventureGrounds).every(k=>!images[k]&&!images[k+'-objetos'])"));
  }
  await js(`originalGate=false;mapId='payon';start('field');closeDialog();hero.invincible=300;enemies=[];
    run.bosses[0]='vagabond_wolf';spawn(1,0,120,'vagabond_wolf');run.boss.gearVenom={left:1,next:1e8};pause()`);
  const timing=await js(`(async()=>{
    const times=[],cpu=[],wolf=run.boss;
    let prev=0;
    for(let i=0;i<210;i++){
      const t=await new Promise(requestAnimationFrame),from=performance.now();
      wolf.step+=.25;wolf.face=i%8;wolf.hit=i%2;run.tintBuilt=false;draw();
      if(i>=30){times.push(t-prev);cpu.push(performance.now()-from)}
      prev=t;
    }
    const p95=a=>a.sort((a,b)=>a-b)[Math.floor(a.length*.95)];
    return {p95:p95(times),cpu:p95(cpu),long:times.filter(t=>t>25).length,cache:!!run.tints.get('vagabond_wolf')?.sheets.venom}
  })()`);
  assert(timing.cache);console.log('Lobo envenenado · 180 cuadros a 1366x768',timing);
};
