'use strict';
module.exports=async({assert,call,js})=>{
  if(process.argv.includes('--muestra')){
    await js("onlineConfig.publishableKey='sb_publishable_demo';accounts.welcome()");
    await new Promise(ok=>setTimeout(ok,500));
    assert(await js("!!$('accountForm')&&accounts.entering"));
    await js("onlineConfig.publishableKey='';$('guestStart').click();back();start('field')");
    await new Promise(ok=>setTimeout(ok,600));
    assert(await js("zone==='field'&&!accounts.entering"));
    await js("start('town')");
  }
  await js("muted=true;start('field');run.eventClock=null;hero.invincible=999;enemies=[];run.spawn=600;run.events=['aid','rescue','shop'].map((id,i)=>createOffer(id,{x:hero.x+130,y:hero.y-120+100*i}));window.actorEvents=run.events;run.events=[];draw()");
  assert(await js("encounterTiles.size===4"));
  if(process.argv.includes('--muestra')){
    console.log(await js(`(async()=>{
      const events=window.actorEvents;
      run.events=[];run.spawn=600;
      const sample=async count=>{
        const frames=[];
        let last=await new Promise(requestAnimationFrame);
        while(frames.length<count){
          const next=await new Promise(requestAnimationFrame);
          frames.push(next-last);last=next;
        }
        return {inicio:frames[0],largos:frames.filter(x=>x>25).length,p95:frames.sort((a,b)=>a-b)[Math.floor(count*.95)],max:frames.at(-1)};
      };
      const carga=await sample(60),base=await sample(120);
      run.events=events;
      const actores=await sample(180);
      return {carga,base,actores};
    })()`));
  }
  await js("run.events=window.actorEvents;draw();showFieldMap()");
  for(const [width,height] of [[1366,768],[390,844],[844,390],[320,568],[1024,600]]){
    await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<900});
    const info=await js(`new Promise(ok=>requestAnimationFrame(()=>{
      resize();hudBars.layout();
      const box=id=>$(id).getBoundingClientRect();
      const rect=box('chart');
      back();
      const saved=hero.autoSkills;
      hero.autoSkills=Array(24).fill('sm_bash');
      $('skills').innerHTML=skillHUD();hero.autoSkills=saved;
      hudBars.layout();
      const bar=box('skillDock'),menus=box('shortcuts'),fold=box('menuFold'),status=box('status');
      $('menuFold').click();
      const hidden=box('shortcuts').height===0;
      $('menuFold').click();
      window.dispatchEvent(new KeyboardEvent('keydown',{code:'Tab'}));
      ok([rect.width>0&&rect.right<=innerWidth,hidden,fold.top>=status.bottom,menus.top>=fold.bottom,bar.top>=menus.bottom,
        bar.left>=0&&bar.right<=innerWidth+.5,dialog==='fieldMap',Math.round(bar.width),Math.round(bar.height)]);
    }))`);
    console.log(width,height,info);
    assert(info.slice(0,7).every(Boolean));
  }
  await js("back();$('skills').innerHTML=skillHUD();run.events=[];const testTrip=createOffer('migration',hero);run.events=[testTrip];run.nearEvent=testTrip;eventMenu();acceptEvent();draw();miniMap();showFieldMap()");
  assert(await js("travelers().length===6&&document.querySelectorAll('.fieldChart>div i').length>=7"));
  await js("back();resolveEvent(testTrip,false);launchProjectile(hero,'spinningShield');flash('grandLight',hero.x,hero.y,132,.4);flash('holyStar',hero.x,hero.y,44,.3);draw()");
  const people=await js(`(async()=>{
    start('town');
    const append=document.head.append.bind(document.head);
    const messages=[];
    document.head.append=script=>{
      document.head.append=append;
      window.supabase={createClient:()=>({channel:()=>({
        on(type,config,cb){this.sync=cb;return this},
        subscribe(cb){setTimeout(()=>cb('SUBSCRIBED'),0)},
        async untrack(){},track(p){messages.push(p);this.sync()},
        presenceState(){return {guest:[messages.at(-1)],tabs:[{playing:true,alias:'Doble'},{playing:false,alias:'Doble'}],hidden:[{alias:'<img>'}]}}
      })})};
      script.onload();
    };
    onlineConfig.publishableKey='sb_publishable_demo';
    accounts.tick();
    await new Promise(ok=>setTimeout(ok,70));
    accounts.open();
    const status=$('guestPresence').textContent;
    back();start('field');
    return [status.includes('3 en línea · 1 en aventura'),status.includes('Doble'),!status.includes('<img>'),
      messages[0].alias.split(' ').length===4,!messages[0].playing,messages.at(-1).playing,Object.keys(messages[0]).length===2];
  })()`);
  assert(people.every(Boolean),JSON.stringify(people));
  assert(await js(`(async()=>{
    start('town');
    profile.zeny+=27;unsavedLoot=true;
    const stored=()=>JSON.parse(localStorage.getItem(saveKey)).zeny;
    for(let i=0;i<60&&unsavedLoot;i++)await new Promise(ok=>setTimeout(ok,100));
    const saved=stored()===profile.zeny&&!unsavedLoot;
    profile.zeny+=14;unsavedLoot=true;
    window.dispatchEvent(new Event('pagehide'));
    radio.open();document.querySelector('[data-action="exitGame"]').click();
    back();if(dialog!=='music')return false;
    document.querySelector('[data-action="exitGame"]').click();
    document.querySelector('[data-action="returnTitle"]').click();
    await new Promise(ok=>setTimeout(ok,30));
    return saved&&stored()===profile.zeny&&dialog==='title'&&accounts.entering;
  })()`));
  console.log('OK · autoguardado, ocultar, cancelar y salir a portada');
  console.log('OK · presencia simulada, dos pestañas y apodos');
  console.log('OK · mapa, menús, 24 técnicas, caché de actores, migración y técnicas sagradas');
};
