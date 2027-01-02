'use strict';

// La partida invitada conserva siempre su clave. Una cuenta usa su propia cola local.
const accounts=(()=>{
  const configured=()=>{
    const {url,publishableKey}=onlineConfig;
    return /^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url)&&publishableKey.startsWith('sb_publishable_');
  };
  const backupKey='prontera-backup-v2';
  const maxBytes=900*1024;
  let current=null,preview=null,busy=false,sdk;
  let entering=false,joined=false,guest='',channel,roster,sessionKey,connecting=false,subscribed=false;
  function guestAlias(){
    const pick=a=>a[Math.floor(Math.random()*a.length)];
    return [pick(['Poring','Fabre','Lunatic','Yoyo','Kobold','Spore','Mimic']),
      pick(['Glotón','Bailarín','Pícaro','Dormilón','Patudo','Chasquilla']),
      pick(['Azul','Verde','Rosa','Dorado','Rojo','Lila']),10+Math.floor(Math.random()*90)].join(' ');
  }
  function welcome(note=''){
    joined=false;preview=null;roster=null;
    if(subscribed&&channel)channel.untrack().catch(()=>{});
    entering=true;
    guest=guestAlias();
    $('overlay').classList.add('entry');
    $('overlay').style.setProperty('--art',Math.random()<.5?'url("assets/loading03.jpg")':'url("assets/loading05.jpg")');
    radio.environment('title',true);
    panel(note);
  }
  function notes(created=false){
    showDialog('patchNotes',heading('Midgard · Aventuras','Novedades')+`
      <section class="patchNotes">
        <p id="patchStatus" data-created="${created?1:0}" role="status"></p>
        <h2>Fauna de las mazmorras</h2>
        <p>21 especies, 7 piezas de equipo y nuevos guardianes. Busca pasadizos en Byalan. En la cueva y el gremio, las bajas repetidas dan cada vez menos EXP. Los jefes mantienen su recompensa.</p>
        ${profile.seasonReset===1?'<p><b>Reinicio de temporada</b> · CL 1 y mapas desde Prontera. Tu cuenta recibió 2.000 fichas Kafra, 30 Oridecon y 30 Elunium. Conservas clases, equipo y cartas.</p>':''}
        <h2>Más allá del MVP</h2>
        <p>Vuelve con tu botín o arriesga un nuevo ciclo. Cada victoria de campo asegura lo que llevas.</p>
        <p>Ur ofrece Campos, Izlude, la cueva de Payon y la sala de gremio. El Capitán Janssen lleva a la torre. Usa Tab para encontrar los objetivos.</p>
        <p><b>Job 20</b> · Novice llega a 10. Kafra ofrece 2 puntos por CL, hasta 100 por familia.</p>
        <h2>Armas para más oficios</h2>
        <p>La clase indicada incluye sus evoluciones. Prueba una daga rápida, una espada con más alcance o un espadón más lento. En la mochila puedes mover armas desde <b>Otros conjuntos y reservas</b>.</p>
        <p><b>Versión 26</b> · Novice y cambios de oficio</p>
        <p>Novice recibe First Aid gratis y Basic Skill sube automáticamente. En Job 10 elige una rama desbloqueada. Super Novice reúne las seis primeras clases y puede ascender en Job 20.</p>
        <p><b>Recuperar</b> cambia un punto de habilidad por HP y SP completos.</p>
        <details><summary>Combate · Elementos y dificultad</summary><ul>
          <li>El Bestiario muestra grados I–IV. Las técnicas prefieren blancos menos resistentes. Los básicos siempre pueden dañar a un enemigo resistente si aciertan.</li>
          <li>Nuevos efectos y sonidos. Más tiempo para responder a Phreeoni y Orc Lord.</li>
          <li>Media conserva el balance anterior. Versión 25 · Menos tirones al juntar objetos y ordenar la mochila.</li>
          <li><b>Fácil</b> · Velocidad −10 %, daño −16 %, HP de jefes −20 % y pociones +55 %.</li>
          <li><b>Difícil</b> · Más veloces, HP de jefes +38 %, pociones −28 %, Zeny y probabilidad de equipo +25 %.</li>
          <li>Bonos de botín por bajas. Cada dificultad tiene sus propios récords.</li>
        </ul></details>
        <details><summary>Equipo · 6 recetas y 6 afijos nuevos</summary><ul>
          <li>Feroz premia golpear de cerca y Certero, desde el límite del alcance. Cross Shield es exclusivo de Crusader y sus evoluciones.</li>
          <li>Los encargos de Boya dan materiales además de Zeny. Busca el Turbante de serpiente o el Sombrero de mago en Sombrerería.</li>
          <li>Ordena por nivel de objeto en mochila, Kafra y forja. I–IV indica calidad y ◆ marca afijos.</li>
          <li>Puedes vender camisas iniciales al desequiparlas. Las cartas siguen el orden del equipo.</li>
          <li>Busca las orejas de gato o el yelmo de grifo en Sombrerería → Fabricables cuando tengas los materiales.</li>
        </ul></details>
        <details><summary>Habilidades y música</summary><ul>
          <li>321 iconos distintos. Nuevos efectos para Asura Strike, Shield Chain y Gunslinger.</li>
          <li>En Opciones elige música por zona, Tranquila, Acción o Biblioteca. Se recuerdan la pausa y el volumen.</li>
        </ul></details>
        <details><summary>Versiones 18.6–22.2</summary>
        <p><b>Extrae con X para conservar todo el botín recogido.</b> Usa una Butterfly Wing o el portal que se abre durante 30 s tras derrotar al guardián.</p>
        <details><summary>Oficios · 7 familias y 37 etapas</summary><ul>
          <li><b>Acolyte</b> puede seguir Priest → High Priest o Monk → Champion.</li>
          <li><b>Merchant</b> puede seguir Blacksmith → Whitesmith o Alchemist → Creator.</li>
          <li>Swordsman suma Crusader → Paladin y Thief suma Rogue → Stalker. Novice puede elegir Super Novice, Ninja o Gunslinger.</li>
          <li>Reclama sellos en el Job Changer. Al ascender conservas las técnicas aprendidas y recibes una habilidad de firma gratis.</li>
        </ul></details>
        <details><summary>Expediciones · qué conservas al morir</summary><ul>
          <li>Al morir o abandonar conservas al azar el 30 % del equipo y materiales nuevos y el 50 % del Zeny y las fichas Kafra de esa salida. Las cartas, los álbumes, los encargos y todo tu inventario anterior quedan a salvo.</li>
          <li>Butterfly Wing dura una aventura. Puede caer de cofres (3,5 %), eventos de combate y carreras (4,5 %) o jefes de tramo (35 %). <b>F</b> usa Fly Wing dentro del mapa. <b>R</b> avanza o abre el resumen tras el MVP.</li>
        </ul></details>
        <details><summary>Encuentros · Infestación y Endless Tower</summary><ul>
          <li><b>Tab</b> o el radar abre el mapa. Pulsa <b>T</b> para comparar eventos. Aparecen unos 3 o 4 por tramo y caducan al llegar el jefe.</li>
          <li>Infestación pasa de 6 / 12 / 24 enemigos en Prontera I a 25 / 50 / 100 en Geffen III. Los refuerzos aparecen a 380 unidades o más de tu personaje. El límite simultáneo sube de 9 a 24 según el tramo.</li>
          <li>Endless Tower tiene cinco oleadas de 4, 7, 10, 13 y 16 enemigos. La última incluye un minijefe. En Migración debes interceptar a 3 de 6 viajeros.</li>
          <li>El Acolyte concede de una a tres bendiciones durante 25 s. La probabilidad de poción roja al derrotar monstruos comunes sube un 10 % relativo.</li>
        </ul></details>
        <details><summary>Combate · guardianes y 321 técnicas</summary><ul>
          <li>Los guardianes y líderes de rama triplican sus HP. Wolf recibe ×4 y Vagabond Wolf ×4,5. King Poring encadena saltos. La Pupa gana DEF y pierde toda su evasión.</li>
          <li>Grand Cross tarda 3 s de base en lanzarse. Inmoviliza 1 s al descargar tres pulsos, consume el 20 % de tus HP actuales y devuelve parte del daño. Faith reduce el retroceso.</li>
          <li>Con <b>K</b> ordena técnicas, fija el mínimo de objetivos y administra dos auras. Usa <b>1–9</b> y combina con Alt o Mayús para las otras filas.</li>
        </ul></details>
        <details><summary>Equipo · afijos, cartas y forja</summary><ul>
          <li>Hay rasgos de equipo, afijos regionales, combinaciones de cartas y refinado protegido. Las piezas equipadas salen de la mochila. Pulsa una pieza en el personaje para retirarla.</li>
          <li>Ordena por <b>Obtenido ↓</b> en mochila, Kafra y forja para ver primero lo más reciente.</li>
        </ul></details>
        <details><summary>Cuenta · guardado y controles</summary><ul>
          <li>Tu apodo es público. Cámbialo en Opciones → Cuenta y progreso. Como invitado tu avance queda en este navegador.</li>
          <li>El perfil guarda cambios cada 5 s. Cerrar el juego durante una aventura equivale a abandonarla. Con <b>O</b> puedes reasignar teclas y limitar los FPS.</li>
        </ul></details>
        </details>
        <div class="actions">${action('close','Entrar en Prontera',true)}<span id="reviewSync" hidden>${action('account','Revisar progreso')}</span></div>
      </section>`);
    refresh();
  }
  function enter(){
    entering=false;joined=true;
    $('overlay').classList.remove('entry');
    if(!current){closeDialog();radio.environment('town');tick();notes()}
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
    if(dialog==='patchNotes'){
      $('patchStatus').textContent=s?($('patchStatus').dataset.created==='1'?'Cuenta creada · ':'')+s.nickname+' · '+status():
        guest+(persistent?' · Progreso local en este navegador':' · Sin guardado local');
      $('reviewSync').hidden=!warning;
      return;
    }
    if(dialog!=='account'||entering)return;
    if(!s){
      const publicInfo=$('guestPresence');
      if(publicInfo)publicInfo.textContent=[guest,activity,...(info?.names||[]).filter(n=>n!==guest)].join(' · ');
      return;
    }
    $('syncState').textContent=status();
    $('presenceCount').textContent=activity;
    $('onlineNames').textContent=info?.names.length?info.names.join(' · '):'Sin apodos visibles';
    $('resolve').hidden=!s.conflict;
    $('nickname').disabled=!!s.conflict;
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
        const snapshot=JSON.parse(body);
        if(Object.values(snapshot.characters||{}).some(c=>!Number.isSafeInteger(c?.xp)||c.xp<0)){
          s.error='EXP de personaje inválida. Se conserva la versión de la nube.';return;
        }
        snapshot.syncRelease=1;
        const rev=await rpc(s,'write',{expected:s.rev,snapshot});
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
        s.online=await rpc(s,'online',{activity:leaving?'leave':zone,alias_name:s.nickname});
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
  function checkpoint(){
    autosave();
    if(current&&!current.closing)flush(current);
  }
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden)checkpoint();
    tick();
  });
  window.addEventListener('pagehide',checkpoint);
  window.addEventListener('online',tick);
  function install(p){
    if(current)current.nickname=p.publicName||current.defaultName;
    profile=p;
    smithUid='';
    unsavedLoot=false;
    start('town');
  }
  async function disconnect(s){
    clearTimeout(s.timer);
    clearInterval(s.heartbeat);
    try{await s.client.auth.signOut({scope:'local'})}catch{}
    try{await s.client.auth.stopAutoRefresh()}catch{}
    s.release?.();
  }
  async function logout(){
    const s=current;
    joined=false;
    if(s)s.closing=true;
    if(zone==='field'&&!run.finished)finish(resolved(),true);
    if(unsavedLoot)saveInventory();
    if(s){
      if(s.sending)await s.sending;
      await flush(s);
      await presence(s,true);
      await disconnect(s);
      current=null;
      install(s.guest);
    }else start('town');
    welcome(s?.pending?'Cambios pendientes en este navegador. Vuelve a entrar aquí para sincronizarlos.':'');
  }
  function askExit(){
    if(busy||!['pause','music'].includes(dialog))return;
    const inField=zone==='field';
    const notice=!persistent?'No hay guardado local disponible. Si sales, puedes perder los cambios.':current?'Se guardará el progreso y se cerrará la sesión.':'Se guardará el progreso en este navegador.';
    showDialog('exitGame',heading('Ecos de Prontera','¿Volver al título?')+
      (inField&&!resolved()?'<p>Abandonarás esta aventura. Para conservar todo lo recogido, vuelve al juego y extrae primero.</p>'+riskReport():'')+
      '<p>'+notice+'</p>'+
      '<div class="actions">'+action('close','Cancelar')+action('returnTitle','Volver al título',true)+'</div>');
  }
  async function quit(){
    if(dialog!=='exitGame'||busy)return;
    busy=true;
    try{await logout()}finally{busy=false}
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
    const accountName=$('accountEmail').value.normalize('NFKC').trim();
    const username=accountName.toLowerCase(),password=$('accountPassword').value;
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
    const defaultName=validNickname(accountName)?accountName:'Poring'+Math.floor(10000+Math.random()*90000);
    const s={client,guest:profile,defaultName,nickname:defaultName,rev:0};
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
      if(remote?.profile.seasonReset===1&&cacheData&&cacheData.profile?.seasonReset!==1){
        localStorage.setItem(s.key+'-preseason',JSON.stringify(cacheData));
        localStorage.removeItem(s.key);
        selected=remote.profile;s.rev=remote.rev;
      }else if(cacheData){
        selected=restoreProfile(cacheData.profile);
        s.pending=JSON.stringify(selected);
        s.rev=cacheData.rev;
        if(remote&&remote.rev!==s.rev)s.conflict=remote;
      }else if(remote){
        selected=remote.profile;
        s.rev=remote.rev;
      }else{
        selected=restoreProfile(profile);
        delete selected.publicName;
      }
      if(!selected.publicName){
        selected.publicName=defaultName;
        s.pending=JSON.stringify(selected);
        cache(s);
      }
      current=s;
      enter();install(selected);
      s.heartbeat=setInterval(tick,30000);
      notes(register);
      await flush(s);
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
    if(!['title','account'].includes(dialog))return;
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
    if(remote.profile.seasonReset===1&&profile.seasonReset!==1){
      localStorage.setItem(s.key+'-preseason',JSON.stringify({profile,rev:s.rev}));
      useRemote=true;
    }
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
      const name=$('nickname').value.normalize('NFKC').trim();
      if(!validNickname(name))return message('Usa de 3 a 20 letras, números, guiones o guiones bajos.');
      if(s.conflict)return message('Resuelve antes el conflicto de progreso.');
      if(name!==s.nickname){
        profile.publicName=s.nickname=name;
        saveInventory();
        lobby();
      }
      await Promise.all([presence(s),flush(s)]);
      message(s.pending||!persistent?'Apodo pendiente de sincronización.':!s.online?'Se actualizará al reconectar.':'Apodo actualizado.');
    }
    if(id==='cloud'||id==='local'){
      const question=id==='cloud'?'¿Reemplazar los cambios pendientes de este dispositivo por la copia de la nube?':'¿Reemplazar la versión de la nube por los cambios de este dispositivo?';
      if(window.confirm(question))await resolve(s,id==='cloud');
    }
  }
  async function task(fn){
    if(busy||zone!=='town'||!['title','account'].includes(dialog))return;
    busy=true;
    const body=$('dialog').querySelector('.skinBody');
    body.inert=true;
    message('Un momento…');
    try{
      await fn();
      if($('accountMessage')?.textContent==='Un momento…')message('');
    }catch(error){
      const problem=error?.message;
      message(problem==='Perfil inválido o de otra versión.'?'No se pudo abrir el perfil. Comprueba la versión del juego. Tu guardado se conserva.':
        error?.name==='QuotaExceededError'?'Falta espacio de almacenamiento en este navegador.':
        problem==='SDK'?'No se pudo cargar el módulo de cuentas. Recarga la página.':
        'No se pudo completar la sincronización. Comprueba la conexión y vuelve a intentarlo.');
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
        <label>Usuario público o correo privado<input type="text" id="accountEmail" required autocomplete="username" autocapitalize="none" spellcheck="false" minlength="3" maxlength="254"></label>
        <label>Contraseña (mínimo 8 caracteres)<input type="password" id="accountPassword" required autocomplete="current-password" minlength="8" maxlength="128"></label>
        <div class="actions"><button type="submit" class="primary">Entrar</button><button type="submit" value="new" class="secondary">Crear cuenta</button></div>
        <small>No necesitas confirmar tu correo.</small>
      </form>`:`<p>El servicio de cuentas aún no está conectado en esta edición. Para cambiar de dispositivo, descarga tu perfil y ábrelo desde el otro equipo.</p>`;
    }else{
      content=`<div class="accountBlock"><b id="syncState" role="status"></b>
        <div id="resolve" hidden><p id="compare"></p><p>Las partidas avanzaron por separado. Puedes descargar tu copia antes de elegir.</p>
        <div class="actions">${button('cloud','Usar la nube')}${button('local','Conservar este dispositivo')}</div></div>
        <div class="actions">${button('sync','Sincronizar',true)}${button('logout','Cerrar sesión')}</div></div>
        <div class="accountBlock"><b id="presenceCount"></b><p id="onlineNames"></p>
        <label for="nickname">Apodo público</label>
        <div class="aliasRow"><input id="nickname" aria-label="Apodo" maxlength="20" required minlength="3" placeholder="Apodo público" autocomplete="off">${button('alias','Aplicar')}</div>
        <small>Los demás jugadores ven los totales y hasta 50 apodos. Tu correo se mantiene privado.</small></div>`;
    }
    let hasBackup=false;
    try{hasBackup=!!localStorage.getItem(backupKey)}catch{}
    if(entering){
      showDialog('title',`<div class="accountPanel arrival">${heading('Midgard','Ecos de Prontera')}
        <strong class="welcomeTitle">Ecos de Prontera</strong>
        <p id="accountMessage" role="status" aria-live="polite"></p>${content}
        <button class="secondary" id="guestStart">Entrar como invitado</button>
        <small>Si entras como invitado, ${persistent?'tu progreso se guarda solo en este navegador.':'perderás tu progreso al cerrar esta pestaña porque el guardado está bloqueado.'} Aparecerás como <b>${guest}</b>.</small></div>`);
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
  return {open,welcome,notes,askExit,quit,get entering(){return entering},tick,save,handle:id=>task(()=>handle(id)),get busy(){return busy},get active(){return !!current}};
})();
