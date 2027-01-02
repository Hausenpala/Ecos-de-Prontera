'use strict';
// Node 24. Perfil temporal independiente, sin instalar paquetes ni leer datos del jugador.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {spawn}=require('node:child_process');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
const {setTimeout:wait}=require('node:timers/promises');
const browser=[process.env.BROWSER_EXE,'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe','/usr/bin/chromium','/usr/bin/google-chrome'].find(s=>s&&fs.existsSync(s));
if(!browser)throw Error('Define BROWSER_EXE con la ruta a Edge o Chrome.');
async function check(){
  const started=Date.now();
  const folder=fs.mkdtempSync(path.join(os.tmpdir(),'ecos-prueba-'));
  const bench=process.argv.includes('--rendimiento');
  const gpu=bench&&!process.argv.includes('--software');
  const child=spawn(browser,['--headless=new',...(gpu?[]:['--disable-gpu']),'--no-first-run','--disable-sync','--disable-features=msEdgeFirstRunExperience,msEdgeStartupBoost,msEdgeSidebarV2','--disable-extensions','--disable-background-mode',
    '--no-default-browser-check','--disable-background-networking','--window-size=1366,768',
    '--user-data-dir='+folder,'--remote-debugging-port=0','about:blank'],{windowsHide:true,stdio:['ignore','ignore','pipe']});
  let log='',socket,call,error;
  child.stderr.on('data',data=>log=(log+data).slice(-1300));
  child.on('error',e=>error=e);
  try{
    const portFile=path.join(folder,'DevToolsActivePort');
    for(let i=0;i<120&&!fs.existsSync(portFile)&&!error;i++)await wait(100);
    if(error)throw error;
    if(!fs.existsSync(portFile))throw Error('No inició el navegador (código '+child.exitCode+'). '+log);
    const port=Number(fs.readFileSync(portFile,'utf8').split('\n')[0]);
    if(bench){
      const endpoint=fs.readFileSync(portFile,'utf8').trim().split(/\r?\n/)[1];
      if(endpoint)await require('./rendimiento.cjs').gpu('ws://127.0.0.1:'+port+endpoint);
    }
    const pages=await (await fetch('http://127.0.0.1:'+port+'/json/list')).json();
    const page=pages.find(p=>p.type==='page'&&p.url==='about:blank')||pages.find(p=>p.type==='page');
    socket=new WebSocket(page.webSocketDebuggerUrl);
    await new Promise((ok,fail)=>{socket.onopen=ok;socket.onerror=fail});
    const pending=new Map(),errors=[];
    let seq=0;
    socket.onclose=event=>{
      for(const {reject,timer} of pending.values()){
        clearTimeout(timer);
        reject(Error('Se cerró Edge tras '+Math.round((Date.now()-started)/1000)+' s · '+event.code+' '+event.reason+' '+child.exitCode+' '+errors.join('\n')+' '+log));
      }
      pending.clear();
    };
    socket.onmessage=({data})=>{
      const {id,method,result,params,error}=JSON.parse(data);
      if(method==='Inspector.targetCrashed'||method==='Inspector.detached')errors.push(method+JSON.stringify(params));
      if(method==='Runtime.exceptionThrown'){
        const d=params.exceptionDetails;
        errors.push((d.exception?.description||d.text)+' '+(d.stackTrace?.callFrames||[]).slice(0,5).map(f=>f.functionName+' '+f.url.split('/').pop()+':'+(f.lineNumber+1)).join(' ← '));
      }
      if(id&&pending.has(id)){
        const {resolve,reject,timer}=pending.get(id);
        clearTimeout(timer);pending.delete(id);
        if(error)reject(Error(error.message));else resolve(result);
      }
    };
    call=(method,params={})=>new Promise((resolve,reject)=>{
      const id=++seq;
      const timer=setTimeout(()=>{pending.delete(id);reject(Error('Sin respuesta de '+method+' '+(params.expression||'').slice(0,65)+' '+log))},30000);
      pending.set(id,{resolve,reject,timer});
      socket.send(JSON.stringify({id,method,params}));
    });
    async function js(expression){
      const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});
      if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);
      return r.result.value;
    }
    async function capture(clip){
      if(!process.argv.includes('--capturas'))return;
      await wait(190);
      const {data}=await call('Page.captureScreenshot',{format:'jpeg',quality:clip?90:55,clip});
      console.log('CAPTURA '+data);
    }
    await call('Inspector.enable');
    await call('Runtime.enable');
    await call('Page.enable');
    if(process.argv.includes('--atlas'))return await checkAtlas();
    await call('Page.navigate',{url:pathToFileURL(path.join(__dirname,'index.html')).href});
    for(let i=0;i<150;i++){
      if(await js("document.getElementById('loading')?.hidden"))break;
      if(errors.length)throw Error(errors.join('\n'));
      await wait(100);
    }
    assert(await js("document.getElementById('loading')?.hidden"),await js("document.body.innerText.slice(-240)"));
    assert(await js("accounts.entering&&dialog==='title'&&!!$('guestStart')"));
    await js("back();onlineConfig.url='https://ecos-test.supabase.co';onlineConfig.publishableKey='';$('guestStart').click()");
    assert(await js("dialog==='patchNotes'&&!accounts.entering&&!!$('patchStatus')"));
    await js("back()");
    assert(await js("!dialog"));
    if(process.argv.includes('--oficios26')){
      await require('./sprint26-ui.cjs')({js,call,assert});
      if(errors.length)throw Error(errors.join('\n'));
      return;
    }
    if(process.argv.includes('--encuentros')){
      await require('./sprint22-ui.cjs')({js,call,assert});
      if(errors.length)throw Error(errors.join('\n'));
      return;
    }
    if(process.argv.includes('--cuentas')){
      await require('./supabase/navegador.cjs')({js,call,capture});
      if(errors.length)throw Error(errors.join('\n'));
      return;
    }
    // Revisar la plaza sin iniciar una aventura. Solo usa el perfil temporal.
    const visit=async id=>{
      await js(`(()=>{
        const npc=townServices.find(n=>n.id==='${id}');
        const end=cityPath(hero,npc,true).at(-1);
        hero.x=end.x;hero.y=end.y;updateSquare(0);follow(1);
        document.getElementById('talk').click();
      })()`);
      assert.equal(await js('dialog'),({tower:'expedition',fair:'gacha'})[id]||id);
    };
    await js('muted=true;updateSound()');
    if(process.argv.includes('--aventuras')){
      await require('./aventuras-ui.cjs')({js,call,capture,visit,assert});
      if(errors.length)throw Error(errors.join('\n'));
      return;
    }
    if(process.argv.includes('--equipo27')){
      await require('./sprint27-ui.cjs')({js,call,visit,assert});
      if(errors.length)throw Error(errors.join('\n'));
      return;
    }
    if(bench){
      await call('Emulation.setDeviceMetricsOverride',{width:1920,height:1080,deviceScaleFactor:process.argv.includes('--4k')?2:1,mobile:false});
      if(process.argv.includes('--perfil25'))await require('./perfil25.cjs')({js,call,assert});
      else await require('./rendimiento.cjs')(js,capture);
      if(errors.length)throw Error(errors.join('\n'));
      return;
    }
    if(process.argv.includes('--plaza')){
      for(const [width,height] of [[1366,768],[390,844],[844,390]]){
        const touch=width<900;
        await call('Emulation.setTouchEmulationEnabled',{enabled:touch});
        await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:touch});
        await js("resize();follow(1)");
        assert(await js(`(()=>{
          const controls=[...document.querySelectorAll('#shortcuts button:not([hidden])')];
          return controls.length===6&&controls.every(b=>{
            const r=b.getBoundingClientRect();
            return b.dataset.tip && r.left>=0 && r.right<=innerWidth && r.height>0;
          });
        })()`),'Barra personal '+width);
        if(width===390){
          // Esperar a que la rotación de pantalla deje de emitir resize antes de pulsar.
          await js("new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(()=>ok(true))))");
          await js("$('accountButton').dispatchEvent(new PointerEvent('pointerdown',{pointerType:'touch'}))");
          await js("new Promise(ok=>setTimeout(ok,520))");
          assert(await js("!$('menuTip').hidden&&$('menuTip').textContent.includes('Cuenta')"));
          await js("$('accountButton').dispatchEvent(new PointerEvent('pointerup',{pointerType:'touch'}));$('accountButton').dispatchEvent(new MouseEvent('click',{detail:1,bubbles:true}))");
          assert.equal(await js('dialog'),'');
        }
        await capture({x:0,y:0,width,height,scale:1});
        assert(await js("!closestService() && !document.getElementById('start')"));
        await js("for(const n of townServices)n.open()");
        assert.equal(await js('dialog'),'');
      }
      await call('Emulation.setTouchEmulationEnabled',{enabled:false});
      await call('Emulation.clearDeviceMetricsOverride');
      await js("$('accountButton').click()");
      assert.equal(await js('dialog'),'account');
      await js("back();window.dispatchEvent(new KeyboardEvent('keydown',{code:'KeyU'}))");
      assert.equal(await js('dialog'),'account');
      await js('back()');
      // Los antiguos accesos no abren servicios ni permiten depositar a distancia.
      for(const code of ['KeyE','KeyJ','KeyL','KeyH','KeyT','Space','Enter']){
        await js("window.dispatchEvent(new KeyboardEvent('keydown',{code:'"+code+"'}))");
        assert.equal(await js('dialog'),'',code);
      }
      await js("document.getElementById('bagButton').click()");
      assert(await js("dialog==='bag'&&!withKafra&&!document.querySelector('[data-supply=deposit],[data-action=storage]')"));
      await js('closeDialog()');
      for(const id of ['kafra','smith','hats','stylist','guild','expedition']){
        await visit(id);
        if(id==='guild'){
          await js("profile.unlocked.push('thief');initRoster(profile);guildMenu();document.querySelector('.jobChoices [data-character=thief]').click()");
          assert(await js("dialog==='guild'&&profile.selected==='thief'&&hero.job==='thief'&&$('heading').textContent==='Job Changer'"));
          await js("document.querySelector('.jobChoices [data-character=sword]').click()");
        }
        if(id==='hats'){
          assert(await js("document.querySelectorAll('.recipe canvas').length===1&&!document.querySelector('[data-action=gacha]')"));
          await js("document.querySelector('[data-pattern=griffinhat]').click()");
          assert(await js("workshopPick==='griffinhat'&&document.querySelector('.recipe').innerText.includes('grifo')"));
          await js("document.querySelector('[data-workshop=headMid]').click()");
          assert(await js("!!document.querySelector('[data-pattern=trailgoggles]')"));
        }
        if(id==='expedition'){
          const time=await js('modeId');
          for(const level of ['easy','hard','medium']){
            await js(`document.querySelector('[data-challenge=${level}]').click()`);
            assert.equal(await js("document.querySelector('[data-challenge][aria-pressed=true]').dataset.challenge"),level);
          }
          assert.equal(await js('modeId'),time);
        }
        if(id==='kafra'){
          await capture();
          await js("document.querySelector('[data-action=deposit]').click()");
          assert(await js("dialog==='bag'&&withKafra"));
        }
        await js('closeDialog()');
      }
      await js('radio.open()');
      for(const mix of ['chill','action','all','area']){
        assert(await js(`(()=>{const s=$('byArea');s.value='${mix}';s.onchange({target:s});return s.value==='${mix}'&&$('tracks').children.length>2})()`));
      }
      await js("document.getElementById('skinPicker').value='compact';document.getElementById('skinPicker').dispatchEvent(new Event('change'))");
      assert(await js("document.getElementById('game').hasAttribute('data-compact') && !!document.getElementById('ambientVolume') && !document.getElementById('alertVolume') && document.querySelectorAll('.mix input').length===3"));
      await capture();await js("closeDialog()");
      await capture();
      // Solo el perfil temporal. La asignación puede viajar entre familias y quedar inactiva.
      await js(`(()=>{
        profile.unlocked.push('mage');ensureEquipment(profile);
        for(const id of ['wolf','hornet','poring','eddga','scorpion'])collectCard(profile,id);
        for(let i=0;i<37;i++)collectCard(profile,'wolf');
        profile.gear.rod.slot=true;profile.iron=6;profile.ore=2;
        selectCard(profile,'mage','weapon','wolf');
        if(!forge(profile,'blade','slot'))throw Error('Ranura inicial');
        openBag();
        document.querySelector('[data-tab=cards]').click();
      })()`);
      assert(await js("document.querySelector('[data-choose-card=wolf]').textContent.includes('Mage')"));
      await js("document.querySelector('[data-choose-card=wolf]').click()");
      assert(await js("!profile.cardSets.mage.weapon&&activeCard(profile,'sword','weapon')==='wolf'&&cardRank(profile,'wolf')===37"));
      if(process.argv.includes('--cartas'))await capture();
      await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
      if(process.argv.includes('--cartas'))await capture({x:0,y:0,width:390,height:844,scale:1});
      await js("document.querySelector('[data-card-place=feet]').click()");
      assert(await js("document.querySelector('[data-choose-card=eddga]').disabled"));
      await js("document.querySelector('[data-tab=gear]').click();closeDialog()");
      await call('Emulation.clearDeviceMetricsOverride');
      await visit('guild');
      await js("document.querySelector('[data-guild-tab=missions]').click()");
      assert(await js("document.querySelector('.need').textContent.includes('Kafra')"));
      if(process.argv.includes('--cartas'))await capture();
      await js("closeDialog()");
      if(process.argv.includes('--equipo')){
        await js("profile.soul=500;storeEquipment(profile,'shirt','campo',{itemLevel:18});storeEquipment(profile,'claymore');storeEquipment(profile,'guard')");
        await visit('kafra');
        assert.equal(await js("document.querySelector('.kafraServices button').dataset.action"),'upgrades');
        await js("document.querySelector('[data-action=upgrades]').click();document.querySelector('[data-talent=hit]').click()");
        assert(await js("dialog==='upgrades'&&profile.soul===500&&document.getElementById('soulCount').textContent==='500'&&soulRank(profile,'hit','knight')===1&&!soulRank(profile,'hit','mage')"));
        await capture();
        await js("document.querySelector('#dialog [data-action=close]').click();document.querySelector('[data-action=deposit]').click();document.getElementById('bagUsable').click()");
        assert(await js("document.querySelectorAll('.batchActions button:disabled').length===2"));
        assert(await js("inventorySlots('all').length>0&&inventorySlots('all').every(s=>s.kind==='gear'&&usableNow(s.id))&&!document.querySelector('.slots [data-uid=rod]')"));
        await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
        assert(await js("document.querySelector('.bagTools').scrollWidth<=document.querySelector('.bagTools').clientWidth+1"));
        await capture({x:0,y:0,width:390,height:844,scale:1});
        await js("document.getElementById('bagUsable').click();cardDesk()");
        assert(await js("Array.from(document.querySelectorAll('[data-card-place]'),b=>b.dataset.cardPlace).join()===dollRows.join()"));
        await js("closeDialog()");
        await call('Emulation.clearDeviceMetricsOverride');
        await visit('smith');
        await js("document.querySelector('.slots [data-uid=blade]').click();document.querySelector('[data-gear-action=sort]').click()");
        assert(await js("smithUid==='blade'&&smithOrder==='recent'&&document.querySelector('.slots [aria-pressed=true]').dataset.uid==='blade'"));
        await capture();
        for(const order of ['level','type','refine','name','smart']){
          await js("document.querySelector('[data-gear-action=sort]').click()");
          assert.equal(await js("smithUid==='blade'&&smithOrder"),order);
        }
        await js("profile.gear.blade.plus=9;profile.zeny+=500;profile.phracon=2;profile.storage.protection=1;smithMenu('blade')");
        assert(await js(`(()=>{
          const old=Math.random;
          try{
            Math.random=()=>.999;
            document.querySelector('[data-gear-action=protected]').click();
            return profile.gear.blade.plus===9&&profile.storage.protection===0&&profile.phracon===1;
          }finally{Math.random=old}
        })()`));
        await js("closeDialog();selectCharacter('mage');closeDialog()");
        await visit('kafra');
        await js("document.querySelector('[data-action=upgrades]').click();document.querySelector('[data-talent=reroll]').click()");
        assert(await js("hero.job==='mage'&&!soulRank(profile,'hit')&&soulRank(profile,'reroll')===1&&profile.soul===500"));
        await js("closeDialog();profile=initRoster(loadProfile(JSON.parse(localStorage.getItem(saveKey))));selectCharacter('sword');closeDialog()");
        assert(await js("soulRank(profile,'hit')===1&&!soulRank(profile,'reroll')&&soulRank(profile,'reroll','mage')===1&&profile.soul===500"));
      }
      // Componer fotogramas estáticos sin crear una partida, enemigos ni recompensas.
      await js("Promise.all(Object.values(routeSheets).map(loadRouteSheet))");
      const draws=await js(`(()=>{
        let frames=0;
        const image=ctx.drawImage;
        ctx.drawImage=function(source,...args){
          if([images.falls,images.desierto,images.geffen,run.fallAtlas?.sheet,eclipseFalls?.sheet].includes(source))frames++;
          return image.call(this,source,...args);
        };
        run.chests=[];
        for(const route of Object.keys(regions)){
          run.route=route;run.landSeed=2177;loadSector();
          const tree=run.canopies[0];
          if(tree){hero.x=tree.x;hero.y=tree.y-52}
          view.x=hero.x-view.w/2;view.y=hero.y-view.h/2;
          drawField();drawRadar(fieldImage(),208);
        }
        for(const seq of Object.values(falls.deaths)){
          drawEffect({type:'defeat',x:hero.x,y:hero.y,scale:1,life:.1,max:.21,poses:seq[0]});
        }
        ctx.drawImage=image;
        return [frames,Object.keys(monsters).length];
      })()`);
      assert.equal(draws[0],draws[1]);
      if(errors.length)throw Error(errors.join('\n'));
      console.log('Plaza OK · 6 servicios, 3 resoluciones, cartera, apariencia, mezcla y '+draws[0]+' caídas');
      return;
    }
    await js("profile.passport.wins=4;profile.passport.notice=false");
    await visit('expedition');
    if(errors.length)throw Error(errors.join('\n'));
    assert.equal(await js("document.querySelectorAll('[data-map]').length"),4);
    async function checkStart(){
      assert(await js(`(()=>{
        const d=document.getElementById('dialog').getBoundingClientRect();
        const b=document.querySelector('[data-action="start"]').getBoundingClientRect();
        return b.top>=d.top&&b.bottom<=d.bottom;
      })()`),'El botón de inicio queda fuera de pantalla');
    }
    await checkStart();
    await capture();
    await js(`document.querySelector('[data-map="payon"]').click();
      document.querySelector('[data-action="start"]').click();hero.invincible=90`);
    assert(await js("zone==='field'&&run.route==='payon'"));
    for(let i=0;i<130;i++){
      await wait(200);
      if(errors.length)throw Error(errors.join('\n'));
      const status=await js("({t:run.time,menu:dialog})");
      if(status.menu==='level')await js("document.querySelector('[data-learn]').click()");
      if(status.t>=12)break;
    }
    const time=await js('run.time');
    console.log('Reloj real de Payon',time.toFixed(2),'s');
    assert(time>=12,'El reloj dejó de avanzar');
    // Avanza el reloj a cada hito. Se mantienen el dibujo, el botín y los portales reales.
    for(const id of ['payon','morroc','geffen','campo']){
      await js("start('town')");
      await visit('expedition');
      await js(`
        document.querySelector('[data-map="${id}"]').click();
        document.querySelector('[data-action="start"]').click();
        hero.invincible=run.duration+90;`);
      for(let i=0;i<100&&await js("zone!=='field'");i++)await wait(50);
      assert.equal(await js("run.route"),id);
      await js("hero.invincible=run.duration+90;while(dialog==='level')document.querySelector('[data-learn]').click()");
      if(id==='geffen'||id==='morroc')await capture();
      const seen=[];
      for(let n=0;n<3;n++){
        const step=await js(`(()=>{
          if(dialog||run.sector!==${n})throw Error('Tramo inesperado '+run.sector+' '+dialog);
          const q=run.branch||hero;
          hero.x=q.x+(q.x<arrival[0]?430:-430);hero.y=q.y;follow(1);
          draw();
          [hero.x,hero.y]=arrival;follow(1);
          run.time=run.sectorStart+sectorLength();
          update(.01);draw();updateHUD();
          return [run.route,currentSector().code,run.boss.kind,currentSector().boss];
        })()`);
        assert.equal(step[0],id);
        assert.equal(step[2],step[3]);
        seen.push(step[1]);
        if(n===2&&(id==='geffen'||id==='morroc'))await capture();
        await js(`(()=>{
          damageMob(run.boss,1e6,0,true);
          for(let i=0;run.boss&&i<2;i++){
            run.time+=.9;
            damageMob(run.boss,1e6,0,true);
          }
          if(run.portal)useWarp();
          update(.02);
          for(let i=0;i<20&&dialog==='level';i++)document.querySelector('[data-learn]').click();
          if(resolved()){
            run.time+=35;update(.01);updateHUD();
            if(dialog||run.finished||$('warp').hidden||enemies.length)throw Error('Cierre prematuro o zona insegura');
            if(run.route==='campo'||run.route==='geffen')$('warp').click();
            else window.dispatchEvent(new KeyboardEvent('keydown',{code:'KeyR'}));
            if(dialog!=='tally')throw Error('Falta recuento');
            showSummary();
            if(dialog==='prize')chooseGeffenPrize(0);
          }
          draw();
        })()`);
      }
      assert.equal(await js("dialog"),'end');
      assert.equal(await js("run.cleared"),3);
      assert.equal(new Set(seen).size,3);
      console.log(id,seen.join(' → '),'OK');
    }
    await js("start('town');album()");
    assert.equal(await js("document.querySelectorAll('[data-monster]').length"),await js('Object.keys(monsters).length'));
    await js("closeDialog()");await visit('expedition');
    await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
    await wait(150);
    await checkStart();
    await capture();
    assert(await js("document.querySelector('#dialog').scrollWidth<=document.querySelector('#dialog').clientWidth+1"),'Desborde en móvil');
    await call('Emulation.clearDeviceMetricsOverride');
    await checkAtlas();
    async function checkAtlas(){
      await call('Page.navigate',{url:pathToFileURL(path.join(__dirname,'recursos','tramos.html')).href});
      for(let i=0;i<100;i++){
        if(await js("document.querySelectorAll('#areas button').length===4"))break;
        if(errors.length)throw Error(errors.join('\n'));
        await wait(100);
      }
      assert.match(await js("document.getElementById('detail').textContent"),/1 río · 1 puente/);
      const layout=()=>js("JSON.stringify(buildLandscape(regions[region.value].sectors[selected],Number(seed.value)).rivers)");
      const initial=await layout();
      if(process.argv.includes('--morroc')){
        const result=await js(`(()=>{
          const area=regions.morroc.sectors[0];
          const g=surface.getContext('2d'),draw=g.drawImage,edges=[];
          let masks=0;
          g.drawImage=function(...args){
            if(g.globalCompositeOperation==='destination-out')masks++;
            if(edges.length<44*36){
              const [x,y,w,h]=args.slice(5),m=g.getTransform();
              edges.push([x*m.a,y*m.d,(x+w)*m.a,(y+h)*m.d]);
            }
            draw.apply(this,args);
          };
          paintSector(surface,sources.terrain,area,7/6,null,sources);
          g.drawImage=draw;
          if(masks!==2)throw Error('Falta una capa de arena');
          if(edges.length!==44*36||edges.some(([l,t,r,b],i)=>
            ![l,t,r,b].every(Number.isInteger)||l!==(i%44?edges[i-1][2]:0)||t!==(i>=44?edges[i-44][3]:0)||
            i%44===43&&r!==surface.width||i>=44*35&&b!==surface.height))throw Error('Junta abierta');
          const {width,height}=surface;
          Object.assign(surface.style,{position:'fixed',top:'0',left:'0',width:'850px',maxHeight:'none',zIndex:9});
          return {width,height,tiles:edges.length,masks};
        })()`);
        await capture({x:0,y:0,width:850,height:666,scale:1});
        if(process.argv.includes('--capturas')){
          await js("Object.assign(surface.style,{width:surface.width+'px',left:'-848px',top:'-230px'})");
          await capture({x:0,y:0,width:965,height:642,scale:1});
        }
        console.log(JSON.stringify(result));
        return;
      }
      async function captureBridge(){
        await js(`(()=>{
          const area=buildLandscape(regions[region.value].sectors[selected],Number(seed.value));
          const {x,y}=area.bridge;
          paintSector(surface,sources.terrain,area,7/6,sources[region.value],sources);
          Object.assign(surface.style,{position:'fixed',width:surface.width+'px',height:surface.height+'px',
            maxHeight:'none',left:Math.round(475-x*7/6)+'px',top:Math.round(256-y*7/6)+'px'});
        })()`);
        await capture({x:0,y:0,width:950,height:586,scale:1});
        await js("surface.removeAttribute('style');show(selected)");
      }
      let clip;
      async function captureMap(){
        const rect=await js("document.getElementById('surface').getBoundingClientRect().toJSON()");
        await capture({x:rect.x,y:rect.y,width:rect.width,height:rect.height,scale:1});
      }
      if(process.argv.includes('--atlas') && process.argv.includes('--capturas')){
        await call('Emulation.setDeviceMetricsOverride',{width:1366,height:1520,deviceScaleFactor:1,mobile:false});
        clip=true;
        if(process.argv.includes('--puentes'))await captureBridge();
        else await captureMap();
      }
      await js("seed.value=42;pilot.requestSubmit()");
      assert.notEqual(await layout(),initial);
      if(clip && process.argv.includes('--puentes'))await captureBridge();
      else if(clip)await captureMap();
      await js("seed.value=2177;pilot.requestSubmit()");
      assert.equal(await layout(),initial);
      for(const [key,index,model] of [['payon',1,'piedra'],['geffen',2,'madera']]){
        await js(`region.value='${key}';show(${index});seed.value=42;pilot.requestSubmit()`);
        assert.equal(await js("selected"),index);
        assert.match(await js("document.getElementById('detail').textContent"),new RegExp('1 puente de '+model));
        const before=await layout();
        await js("seed.value=2177;pilot.requestSubmit()");
        assert.notEqual(await layout(),before);
        if(clip && process.argv.includes('--puentes'))await captureBridge();
        else if(clip)await captureMap();
        await js("document.getElementById('shuffle').click()");
        assert.equal(await js("selected"),index);
        await js("seed.value=2177;pilot.requestSubmit()");
      }
      if(clip && process.argv.includes('--terrenos')){
        for(const limits of [false,true]){
          await js(`(()=>{
            const board=document.createElement('canvas');
            board.id='preview';board.width=1360;board.height=1072;
            Object.assign(board.style,{position:'fixed',inset:'0',width:'1360px',maxHeight:'none',zIndex:9});
            const g=board.getContext('2d');
            g.imageSmoothingQuality='high';
            collision.checked=${limits};
            for(const [row,opt] of [...region.options].entries()){
              region.value=opt.value;
              for(let i=0;i<4;i++){
                show(i);g.drawImage(surface,340*i,268*row,340,268);
              }
            }
            document.body.append(board);
          })()`);
          await capture({x:0,y:0,width:1360,height:1072,scale:1});
          await js("document.getElementById('preview').remove();collision.checked=false");
        }
      }
      const atlas=await js(`(()=>{
        const ids=[],selector=document.getElementById('regions');
        document.getElementById('collisions').click();
        for(const opt of selector.options){
          selector.value=opt.value;
          selector.dispatchEvent(new Event('change'));
          for(let i=0;i<4;i++){
            document.querySelectorAll('#areas button')[i].click();
            ids.push(document.querySelector('#detail b').textContent.split(' ')[0]);
          }
        }
        return ids;
      })()`);
      assert.equal(new Set(atlas).size,16);
      if(errors.length)throw Error(errors.join('\n'));
      console.log('Atlas de colisiones OK · 16 tramos');
    }
  } finally{
    if(call&&socket.readyState===1){
      socket.send(JSON.stringify({id:999999,method:'Browser.close'}));
      for(let i=0;i<40&&socket.readyState===1;i++)await wait(100);
    }
    socket?.close();
    for(let i=0;i<40&&child.exitCode===null&&!error;i++)await wait(100);
    if(child.exitCode===null&&!error)child.kill();
    if(path.dirname(folder)===path.resolve(os.tmpdir())&&path.basename(folder).startsWith('ecos-prueba-')){
      try{fs.rmSync(folder,{recursive:true,force:true,maxRetries:5,retryDelay:250})}catch(e){console.warn(e.message)}
    }
  }
}
check().catch(e=>{console.error(e);process.exitCode=1});
