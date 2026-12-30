'use strict';

// La partida invitada conserva siempre su clave. Una cuenta usa su propia cola local.
const accounts=(()=>{
  const configured=()=>{
    const {url,publishableKey}=onlineConfig;
    return /^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url)&&publishableKey.startsWith('sb_publishable_');
  };
  const backupKey='prontera-backup-v2';
  const maxBytes=900*1024;
  const nickPattern=/^[a-zA-Z0-9ÁÉÍÓÚÜÑáéíóúüñ_-]{3,20}$/;
  let current=null,preview=null,busy=false,sdk;
  let entering=false,joined=false,guest='',channel,roster,sessionKey,connecting=false,subscribed=false;
  function guestAlias(){
    const pick=a=>a[Math.floor(Math.random()*a.length)];
    return [pick(['Poring','Fabre','Lunatic','Yoyo','Kobold','Spore','Mimic']),
      pick(['Glotón','Bailarín','Pícaro','Dormilón','Patudo','Chasquilla']),
      pick(['Azul','Verde','Rosa','Dorado','Rojo','Lila']),10+Math.floor(Math.random()*90)].join(' ');
  }
  function welcome(){
    entering=true;
    guest=guestAlias();
    $('overlay').classList.add('entry');
    $('overlay').style.setProperty('--art',Math.random()<.5?'url("assets/loading03.jpg")':'url("assets/loading05.jpg")');
    radio.environment('title',true);
    panel();
  }
  function enter(){
    entering=false;joined=true;
    $('overlay').classList.remove('entry');
    if(!current){closeDialog();radio.environment('town');tick()}
  }
  function readLobby(state){
    const info={online:0,playing:0,names:[]};
    for(const tabs of Object.values(state)){
      if(!Array.isArray(tabs)||!tabs.length)continue;
      info.online++;
      if(tabs.some(t=>t?.playing===true))info.playing++;
      const name=tabs.find(t=>t?.alias)?.alias;
      if(typeof name==='string'&&/^[a-zA-Z0-9ÁÉÍÓÚÜÑáéíóúüñ_ -]{3,40}$/.test(name)&&info.names.length<50)info.names.push(name);
    }
    return info;
  }
  // Sala pública sin credenciales del jugador. Una clave aleatoria por navegador y día.
  async function lobby(){
    if(!joined||!configured()||(!channel&&connecting))return;
    try{
      if(channel){
        if(!subscribed)return;
        if(document.hidden)await channel.untrack();
        else await channel.track({alias:current?current.nickname:guest,playing:zone==='field'});
        return;
      }
      if(document.hidden)return;
      connecting=true;
      const api=await library();
      sessionKey=crypto.randomUUID();
      try{
        const date=new Date().toISOString().slice(0,10),key='prontera-room';
        const [day,uid]=(localStorage.getItem(key)||'').split('/');
        if(day===date&&/^[a-f0-9-]{36}$/.test(uid))sessionKey=uid;
        else localStorage.setItem(key,date+'/'+sessionKey);
      }catch{}
      const client=api.createClient(onlineConfig.url,onlineConfig.publishableKey,{
        auth:{storageKey:'ecos-lobby',persistSession:false,detectSessionInUrl:false,autoRefreshToken:false}
      });
      channel=client.channel('ecos-plaza-v1',{config:{presence:{key:sessionKey}}});
      channel.on('presence',{event:'sync'},()=>{
        roster=readLobby(channel.presenceState());refresh();
      });
      channel.subscribe(state=>{
        subscribed=state==='SUBSCRIBED';
        if(subscribed)lobby();
        else{roster=null;refresh()}
      });
    }catch{roster=null}
    finally{connecting=false}
  }
  function library(){
    if(!sdk)sdk=new Promise((ok,fail)=>{
      const script=document.createElement('script');
      script.src='vendor/supabase-2.121.0.js';
      script.onload=()=>ok(window.supabase);
      script.onerror=()=>{sdk=null;fail(Error('SDK'))};
      document.head.append(script);
    });
    return sdk;
  }
  async function rpc(s,name,params={}){
    const {data,error}=await s.client.rpc('ecos_'+name,params).abortSignal(AbortSignal.timeout(12000));
    if(error)throw error;
    return data;
  }
  function summary(p){
    return jobs[p.selected].name+' · CL '+characterLevel(p,p.selected)+' · '+p.zeny+' Zeny · '+
      Object.keys(p.gear).length+' piezas · '+Object.keys(p.cards).length+' cartas';
  }
  function status(){
    const s=current;
    if(!s)return '';
    if(s.conflict)return 'Hay dos versiones. Elige una en Cuenta.';
    if(s.error)return s.error;
    if(s.pending)return 'Hay cambios pendientes de subir.';
    return 'Sincronizado · versión '+s.rev;
  }
  function refresh(){
    const s=current,info=roster||s?.online;
    const activity=info?info.online+' en línea · '+info.playing+' en aventura':'Sin conexión con la plaza';
    const indicator=$('onlineStatus');
    const warning=!!(s?.conflict||s?.error);
    const label='Cuenta y progreso (U)'+(s||info?' · '+(warning?'Revisar progreso':activity):'');
    $('accountButton').dataset.tip=label;
    $('accountButton').setAttribute('aria-label',label);
    indicator.hidden=!s&&!info;
    indicator.textContent=warning?'!':info?.online??'–';
    indicator.classList.toggle('warning',warning);
    if(dialog!=='account')return;
    if(!s){
      const publicInfo=$('guestPresence');
      if(publicInfo)publicInfo.textContent=[guest,activity,...(info?.names||[]).filter(n=>n!==guest)].join(' · ');
      return;
    }
    $('syncState').textContent=status();
    $('presenceCount').textContent=activity;
    $('onlineNames').textContent=info?.names.length?info.names.join(' · '):'Sin apodos visibles';
    $('resolve').hidden=!s.conflict;
    if(s.conflict)$('compare').textContent='En la nube · '+summary(s.conflict.profile);
  }
  // Guardar primero en el dispositivo. Los cambios durante una petición esperan al siguiente envío.
  function cache(s){
    if(s.pending)localStorage.setItem(s.key,'{"rev":'+s.rev+',"profile":'+s.pending+'}');
    else localStorage.removeItem(s.key);
  }
  function save(data=profile){
    const s=current;
    if(!s)return false;
    s.pending=JSON.stringify(data);
    if(!s.timer&&!s.conflict)s.timer=setTimeout(()=>flush(s),zone==='town'?1500:12000);
    cache(s);
    refresh();
    return true;
  }
  async function read(s){
    const row=await rpc(s,'read');
    if(!row)return null;
    if(!Number.isSafeInteger(row.revision)||row.revision<1)throw Error('Revisión');
    return {rev:row.revision,profile:restoreProfile(row.profile)};
  }
  async function flush(s){
    if(s!==current)return;
    clearTimeout(s.timer);s.timer=null;
    if(s.sending)return s.sending;
    if(!s.pending||s.conflict)return;
    s.sending=(async()=>{
      try{
        const body=s.pending;
        if(body.length>maxBytes){
          s.error='Perfil demasiado grande. Descarga una copia.';
          return;
        }
        const rev=await rpc(s,'write',{expected:s.rev,snapshot:JSON.parse(body)});
        if(s!==current)return;
        if(rev===0){
          s.conflict=await read(s);
          if(!s.conflict)throw Error('Revisión');
        }else{
          if(rev!==s.rev+1)throw Error('Revisión');
          s.rev=rev;
          if(s.pending===body)s.pending=null;
          cache(s);
        }
        s.error='';
      }catch{
        s.error='Sin sincronizar. Conserva esta sesión o vuelve a entrar desde este navegador.';
      }finally{
        s.sending=null;
        if(s.pending&&!s.conflict&&!s.error&&!s.timer)s.timer=setTimeout(()=>flush(s),1500);
        refresh();
      }
    })();
    return s.sending;
  }
  // No iniciar solicitudes desde el bucle gráfico. No enviar ni el correo ni el perfil como presencia.
  async function presence(s,leaving=false){
    if(!s||s!==current)return;
    if(s.pulse)await s.pulse;
    if(s!==current||(!leaving&&(s.closing||document.hidden)))return;
    s.pulse=(async()=>{
      try{
        s.online=await rpc(s,'online',{activity:leaving?'leave':zone,alias_name:s.nickname||null});
      }catch{s.online=null}
      finally{s.pulse=null;refresh()}
    })();
    return s.pulse;
  }
  function tick(){
    lobby();
    const s=current;
    if(!s||s.closing||document.hidden)return;
    if(unsavedLoot)saveInventory();
    presence(s);
    flush(s);
  }
  document.addEventListener('visibilitychange',tick);
  window.addEventListener('online',tick);
  function install(p){
    profile=p;
    smithUid='';
    unsavedLoot=false;
    start('town');
  }
  async function disconnect(s){
    clearTimeout(s.timer);
    clearInterval(s.heartbeat);
    try{await s.client.auth.signOut({scope:'local'})}catch{}
    await s.client.auth.stopAutoRefresh();
    s.release?.();
  }
  async function logout(){
    const s=current;
    s.closing=true;
    if(s.sending)await s.sending;
    await flush(s);
    await presence(s,true);
    current=null;
    refresh();
    install(s.guest);
    await disconnect(s);
    panel(s.pending?'Cambios pendientes en este navegador. Vuelve a entrar aquí para sincronizarlos.':'Sesión cerrada. Volviste al perfil local.');
  }
  async function ownTab(s){
    if(!navigator.locks)return true;
    return new Promise((ok,fail)=>{
      navigator.locks.request(s.key,{ifAvailable:true},lock=>{
        ok(!!lock);
        if(lock)return new Promise(release=>{s.release=release});
      }).catch(fail);
    });
  }
  async function login(register){
    if(!configured()||!persistent)return message('Comprueba que este navegador permite guardar el progreso.');
    const {url,publishableKey}=onlineConfig;
    const username=$('accountEmail').value.normalize('NFKC').trim().toLowerCase(),password=$('accountPassword').value;
    if(username.length<3)return message('Usa al menos 3 caracteres como usuario o correo.');
    const encoder=new TextEncoder();
    if(encoder.encode(password).length>72)return message('La contraseña es demasiado larga. Usa hasta 72 bytes.');
    const bytes=await crypto.subtle.digest('SHA-256',encoder.encode(username));
    const id=Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('');
    const email=id+'@players.ecos.invalid';
    $('accountPassword').value='';
    const api=await library();
    const client=api.createClient(url,publishableKey,{
      auth:{persistSession:false,detectSessionInUrl:false,autoRefreshToken:true},
      global:{fetch:(input,options)=>fetch(input,{...options,signal:options?.signal||AbortSignal.timeout(15000)})}
    });
    const s={client,guest:profile,nickname:'',rev:0};
    try{
      if(register){
        const response=await fetch(url+'/functions/v1/crear-cuenta',{
          method:'POST',headers:{apikey:publishableKey,'Content-Type':'application/json'},
          body:JSON.stringify({id,password}),signal:AbortSignal.timeout(15000)
        });
        if(response.status===409)return message('Ese usuario ya existe. Pulsa Entrar o elige otro.');
        if(response.status===429)return message('Demasiados registros. Inténtalo más tarde.');
        if(response.status!==201)return message(response.status===400?'Elige una contraseña más segura.':'No se pudo crear la cuenta. Inténtalo más tarde.');
        message('Cuenta creada. Guardando tu progreso…','success');
      }
      const result=await client.auth.signInWithPassword({email,password});
      if(result.error||!result.data.session)return message(register?'Cuenta creada. Pulsa Entrar para guardar el progreso.':'Revisa tu usuario o correo y contraseña.');
      s.key='prontera-pending-'+url.split('/')[2]+'-'+result.data.user.id;
      if(!await ownTab(s))return message('La cuenta ya está abierta en otra pestaña de este navegador.');
      const remote=await read(s);
      const cacheData=JSON.parse(localStorage.getItem(s.key)||'null');
      let selected;
      if(cacheData){
        selected=restoreProfile(cacheData.profile);
        s.pending=JSON.stringify(selected);
        s.rev=cacheData.rev;
        if(remote&&remote.rev!==s.rev)s.conflict=remote;
      }else if(remote){
        selected=remote.profile;
        s.rev=remote.rev;
      }else{
        selected=restoreProfile(profile);
        s.pending=JSON.stringify(selected);
        cache(s);
      }
      current=s;
      enter();install(selected);
      s.heartbeat=setInterval(tick,30000);
      panel(register?'Cuenta creada. Guardando tu progreso…':'Sesión iniciada.');
      await flush(s);
      if(register)message(s.pending?'Cuenta creada. Tu progreso sigue pendiente de subir.':'¡Cuenta creada! Tu progreso se guardó en la nube.',s.pending?'warning':'success');
    }finally{
      if(s!==current)await disconnect(s);
    }
  }
  function download(){
    const data=JSON.stringify({game:'ecos-prontera',format:1,profile});
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([data],{type:'application/json'}));
    a.download='Prontera-'+new Date().toISOString().slice(0,10)+'.json';
    a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  }
  function message(text,tone=''){
    if(dialog!=='account')return;
    const box=$('accountMessage');
    box.textContent=text;
    box.dataset.tone=tone;
    if(text)$('dialog').scrollTop=0;
  }
  async function previewFile(file){
    if(!file||current)return;
    if(file.size>maxBytes)return message('El archivo supera los 900 KB.');
    const data=JSON.parse(await file.text());
    if(data.game!=='ecos-prontera'||data.format!==1)throw Error('Formato');
    preview=restoreProfile(data.profile);
    panel();
  }
  function applyFile(){
    if(!preview||current)return;
    localStorage.setItem(backupKey,JSON.stringify(profile));
    localStorage.setItem(saveKey,JSON.stringify(preview));
    install(preview);
    preview=null;
    panel('Perfil guardado en este dispositivo. Puedes restaurar la copia anterior.');
  }
  async function sync(s){
    await flush(s);
    if(s.pending)return;
    const remote=await read(s);
    if(!remote)throw Error('Sin perfil');
    if(remote.rev!==s.rev){
      s.rev=remote.rev;
      install(remote.profile);
      panel('Se cargó el progreso más reciente.');
    }else message('Esta copia está al día.');
  }
  async function resolve(s,useRemote){
    const remote=s.conflict;
    if(!remote)return;
    if(useRemote){
      localStorage.removeItem(s.key);
      s.pending=null;
      install(remote.profile);
    }
    s.rev=remote.rev;
    s.conflict=null;
    s.error='';
    if(!useRemote){
      save();
      await flush(s);
    }
    panel();
  }
  async function handle(id){
    const s=current;
    if(id==='download')download();
    if(id==='cancel'){preview=null;panel()}
    if(id==='restore'&&!s){preview=restoreProfile(JSON.parse(localStorage.getItem(backupKey)));panel()}
    if(id==='applyFile')applyFile();
    if(!s)return;
    if(id==='sync')await sync(s);
    if(id==='logout')await logout();
    if(id==='alias'){
      const name=$('publicAlias').checked?$('nickname').value.trim():'';
      if($('publicAlias').checked&&!nickPattern.test(name))return message('Usa de 3 a 20 letras, números, guiones o guiones bajos.');
      s.nickname=name;lobby();
      await presence(s);
      message(!s.online?'Sin conexión. Se reintentará al actualizar la presencia.':name?'Apodo visible durante esta sesión.':'Tu nombre está oculto.');
    }
    if(id==='cloud'||id==='local'){
      const question=id==='cloud'?'¿Reemplazar los cambios pendientes de este dispositivo por la copia de la nube?':'¿Reemplazar la versión de la nube por los cambios de este dispositivo?';
      if(window.confirm(question))await resolve(s,id==='cloud');
    }
  }
  async function task(fn){
    if(busy||zone!=='town'||dialog!=='account')return;
    busy=true;
    const body=$('dialog').querySelector('.skinBody');
    body.inert=true;
    message('Un momento…');
    try{
      await fn();
      if($('accountMessage')?.textContent==='Un momento…')message('');
    }catch{
      message('No se pudo completar. Revisa la conexión, el espacio disponible y la versión del perfil.');
    }finally{
      body.inert=false;
      busy=false;
      refresh();
    }
  }
  function panel(note=''){
    if(zone!=='town')return;
    const s=current;
    const button=(id,text,primary=false)=>`<button type="button" class="${primary?'primary':'secondary'}" data-account="${id}">${text}</button>`;
    let content='';
    if(preview&&!s){
      content=`<h2>Revisar antes de importar</h2><p>Perfil entrante · ${summary(preview)}</p>
        <p>Se guardará una copia del perfil local anterior en este navegador.</p>
        <div class="actions">${button('cancel','Cancelar')}${button('applyFile','Usar este perfil',true)}</div>`;
    }else if(!s){
      content=configured()?`<form id="accountForm">
        <label>Usuario o correo<input type="text" id="accountEmail" required autocomplete="username" autocapitalize="none" spellcheck="false" minlength="3" maxlength="254"></label>
        <label>Contraseña (mínimo 8 caracteres)<input type="password" id="accountPassword" required autocomplete="current-password" minlength="8" maxlength="128"></label>
        <div class="actions"><button type="submit" class="primary">Entrar</button><button type="submit" value="new" class="secondary">Crear cuenta</button></div>
        <small>Al crear tu cuenta se guarda el progreso de este dispositivo. Guarda tus datos de acceso. No enviamos correos de confirmación ni recuperación.</small>
      </form>`:`<p>El servicio de cuentas aún no está conectado en esta edición. Para cambiar de dispositivo, descarga tu perfil y ábrelo desde el otro equipo.</p>`;
    }else{
      content=`<div class="accountBlock"><b id="syncState" role="status"></b>
        <div id="resolve" hidden><p id="compare"></p><p>Las partidas avanzaron por separado. Puedes descargar tu copia antes de elegir.</p>
        <div class="actions">${button('cloud','Usar la nube')}${button('local','Conservar este dispositivo')}</div></div>
        <div class="actions">${button('sync','Sincronizar',true)}${button('logout','Cerrar sesión')}</div></div>
        <div class="accountBlock"><b id="presenceCount"></b><p id="onlineNames"></p>
        <label><input id="publicAlias" type="checkbox"> Mostrar mi apodo en esta sesión</label>
        <div class="aliasRow"><input id="nickname" aria-label="Apodo" maxlength="20" placeholder="Apodo opcional" autocomplete="off">${button('alias','Aplicar')}</div>
        <small>Los demás jugadores ven los totales y hasta 50 apodos. Tu correo se mantiene privado.</small></div>`;
    }
    let hasBackup=false;
    try{hasBackup=!!localStorage.getItem(backupKey)}catch{}
    if(entering){
      showDialog('account',`<div class="accountPanel arrival">${heading('Midgard','Ecos de Prontera')}
        <strong class="welcomeTitle">Ecos de Prontera</strong>
        <p id="accountMessage" role="status" aria-live="polite"></p>${content}
        <button class="secondary" id="guestStart">Entrar como invitado</button>
        <small>${persistent?'Tu progreso queda solo en este navegador.':'Sin almacenamiento. Perderás el progreso al cerrar esta pestaña.'} Aparecerás en línea como <b>${guest}</b>.</small></div>`);
      $('guestStart').onclick=()=>{if(!busy)enter()};
    }else showDialog('account',`<div class="accountPanel">${heading('Prontera','Cuenta y progreso')}
      <p id="accountMessage" role="status" aria-live="polite"></p>
      <p><b>${s?'Cuenta':'En este dispositivo'}</b> · ${summary(profile)}</p>
      ${!s?'<small id="guestPresence"></small>':''}
      ${content}
      <details class="accountBlock"><summary>Trasladar progreso</summary>
      <small>Incluye personajes, objetos, cartas y récords. La aventura en curso, el sonido y la pantalla se quedan en este dispositivo.</small>
      <div class="actions">${button('download','Descargar copia')}
      ${!s&&!preview?`<button class="secondary" type="button" id="chooseFile">Abrir archivo</button>
        <input id="profileFile" hidden type="file" accept=".json,application/json">${hasBackup?button('restore','Copia anterior'):''}`:''}</div></details>
      <div class="actions">${action('close','Listo',true)}</div></div>`);
    if(s){
      $('nickname').value=s.nickname;
      $('publicAlias').checked=!!s.nickname;
    }else if(!preview){
      if(!entering)$('chooseFile').onclick=()=>$('profileFile').click();
      if(!entering)$('profileFile').onchange=e=>task(()=>previewFile(e.target.files[0]));
      if(configured())$('accountForm').onsubmit=e=>{
        e.preventDefault();
        task(()=>login(e.submitter?.value==='new'));
      };
    }
    message(note);
    refresh();
  }
  function open(){
    if(zone!=='town'||busy)return;
    preview=null;
    panel();
  }
  return {open,welcome,get entering(){return entering},tick,save,handle:id=>task(()=>handle(id)),get busy(){return busy},get active(){return !!current}};
})();
