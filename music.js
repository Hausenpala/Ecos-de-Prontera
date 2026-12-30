'use strict';

// Una sola fuente de audio, sin servidor. Las listas ambientales solo incluyen pistas instaladas.
const radio=(()=>{
  let saved={};
  try { saved=JSON.parse(localStorage.getItem('prontera-player'))||{}; }catch{}
  const scores={
    title:['Title',[1]],town:[townMap.name,townMap.songs],menu:['Preparación',[1,83]],
    chill:['Tranquila',[12,3,5,15,101,84,154,128,58,83]],
    action:['Acción',[38,85,105,159,164,125,106,89,147,47,86,7]],
    rush:['Combate intenso',[89,164,86]],loss:['Derrota',[61]],
    ...Object.fromEntries(Object.entries(regions).map(([id,r])=>[id,[r.name,r.music]])),
    boss:['Jefes',[7,159,85,66]]
  };
  const scoreIds=Object.fromEntries(Object.entries(scores).map(([id,[,nums]])=>[id,nums.map(n=>
    playlist.findIndex(t=>t.file===String(n).padStart(2,'0')+'.mp3')).filter(i=>i>=0)]));
  const all=playlist.map((_,i)=>i);
  // La clave anterior «auto» se guardaba incluso sin haber elegido música por zona.
  let sceneId='town',auto=saved.musicByArea!==false,brightness=Number.isFinite(saved.brightness)?Math.min(140,Math.max(60,saved.brightness)):100;
  let mix=!auto&&['chill','action'].includes(saved.mix)?saved.mix:'all';
  let skin=['basic','ecos','night','compact'].includes(saved.skin)?saved.skin:'basic';
  let map=saved.map!==false,numbers=saved.numbers!==false,shake=saved.shake!==false;
  const prontera=playlist.findIndex(t=>t.file===String(townMap.returnSong).padStart(2,'0')+'.mp3');
  const level=(v,base)=>Number.isFinite(v)?Math.max(0,Math.min(1,v)):base;
  let ambience=level(saved.ambience,.38);
  let transition=0,gain=1;
  let index=Math.max(0,prontera);
  let volume=level(saved.volume,.16);
  let fx=Number.isFinite(saved.fx)?Math.max(0,Math.min(1,saved.fx)):1;
  let shuffle=!!saved.shuffle,paused=!!saved.paused,player,started=true,playing=false,lastSecond=-1;
  const history=[],failed=new Set(),lastTrack={};
  function persist(){
    try {localStorage.setItem('prontera-player',JSON.stringify({volume,paused,mix,fx,ambience,shuffle,musicByArea:auto,map,numbers,shake,brightness,skin}));}catch{}
  }
  function resizeTitle(){
    const song=$('song');
    const diff=song.clientWidth-(song.firstElementChild?.offsetWidth||0);
    song.style.setProperty('--scroll-end',Math.min(0,diff)+'px');
    song.classList.toggle('long',diff<0);
  }
  function paint(){
    const item=playlist[index], label=item?item.file.slice(0,-4)+' · '+item.title:'Sin pistas';
    if($('song').textContent!==label){
      const text=document.createElement('span');
      text.textContent=label;
      $('song').replaceChildren(text);
      resizeTitle();
    }
    $('options').dataset.tip='Opciones y apariencia (O) · '+label;
    $('playSong').setAttribute('aria-label',playing?'Pausar música':'Reproducir música');
    $('playSong').textContent=playing?'Ⅱ':'▶';
    $('deck').classList.toggle('playing',playing);
    if(dialog==='music'){
      $('radioTitle').textContent=label;
      $('byArea').value=auto?'area':mix;
      $('areaHelp').hidden=!auto&&mix==='all';
      $('areaMusic').textContent=auto?scores[sceneId][0]:mix==='all'?'':scoreIds[mix].length+' pistas';
      $('radioPlay').textContent=playing?'Pausar':'Reproducir';
      $('radioShuffle').setAttribute('aria-pressed',String(shuffle));
      $('radioShuffle').textContent=shuffle?'Aleatorio ✓':'Aleatorio';
      $('radioMute').textContent=muted?'Activar sonido':'Silenciar todo';
      for(const el of $('tracks').children) el.setAttribute('aria-pressed',String(Number(el.dataset.track)===index));
    }
  }
  function seekDisplay(){
    const seconds=Math.floor(player.currentTime);
    if(lastSecond!==seconds){
      setText('position',formatTime(seconds));lastSecond=seconds;
    }
    if(dialog==='music'){
      $('seekSong').value=player.duration ? player.currentTime/player.duration*1000:0;
      setText('radioTime',formatTime(seconds)+' / '+formatTime(player.duration||0));
    }
  }
  function sync(){
    if(!player)return;
    player.volume=volume*gain;
    if(!started||paused||muted||document.hidden||!playlist.length||failed.size>=playlist.length){
      player.pause();
    }else if(player.paused){
      player.play().catch(err=>{
        if(err.name==='NotAllowedError'&&player.paused)started=false;
      });
    }
    paint();
  }
  function queue(){
    return (auto||sceneId==='title'?scoreIds[sceneId]:scoreIds[mix]||all).filter(i=>!failed.has(i));
  }
  function changeScene(next){
    if(next===undefined)return;
    const id=++transition;
    if(player.paused||muted||document.hidden||typeof requestAnimationFrame!=='function')return choose(next,false);
    const begin=performance.now(),startGain=gain;
    let changed=false;
    function fade(now){
      if(id!==transition)return;
      const dt=Math.max(0,now-begin);
      gain=dt<300?startGain*(1-dt/300):Math.min(1,(dt-300)/500);
      if(!changed && dt>=300){
        changed=true;
        choose(next,false,true);
      }
      player.volume=volume*gain;
      if(dt<800)requestAnimationFrame(fade);
    }
    requestAnimationFrame(fade);
  }
  function choose(next,user=true,fading=false){
    if(!player||next===undefined)return;
    if(!fading){transition++;gain=1}
    index=next;
    if(auto)lastTrack[sceneId]=index;
    player.src='BGM/'+encodeURIComponent(playlist[index].file);
    lastSecond=-1;
    if(user){started=true;paused=false}
    persist();sync();
  }
  function environment(id,force=false){
    if(!player||(!force&&sceneId===id))return;
    const fromTitle=sceneId==='title';
    const returning=id==='town'&&sceneId!=='town'&&auto;
    sceneId=id;
    if(!auto&&id!=='title'){
      if(mix!=='all'&&(force||fromTitle))changeScene(queue()[0]);
      return;
    }
    if(returning&&prontera>=0&&!failed.has(prontera)){
      history.length=0;
      return changeScene(prontera);
    }

    history.length=0;
    const list=queue();
    // Volver al mismo mapa o llegar a otro jefe avanza la selección de esa zona.
    const last=force||id==='town'?-1:list.indexOf(lastTrack[id]);
    if(list.length)changeScene(list[(last+1)%list.length]);
    else player.pause();
  }
  function step(dir,user=true){
    const list=queue();
    if(!list.length)return;
    const at=list.indexOf(index);
    let next=list[(at+dir+list.length)%list.length];
    if(dir<0 && history.length)next=history.pop();
    else if(dir>0){
      if(at>=0)history.push(index);
      if(history.length>200)history.shift();
      if(shuffle&&list.length>1)next=list[(at+1+Math.floor(Math.random()*(list.length-1)))%list.length];
    }
    choose(next,user);
  }
  function display(){
    const game=$('game');
    game.dataset.skin=['compact','night'].includes(skin)?'basic':skin;
    game.toggleAttribute('data-compact',skin==='compact');
    game.toggleAttribute('data-night',skin==='night');
    scene.style.filter=brightness===100?'':'brightness('+brightness+'%)';
    $('map').parentElement.hidden=!map;
  }
  function toggle(){
    if(!player)return;
    if(muted) {paused=false;started=true;toggleSound();}
    else {paused=started&&!paused;started=true;}
    persist();sync();
  }
  function mount(){
    display();
    player=new Audio();
    player.preload='metadata';
    if(playlist[index])player.src='BGM/'+encodeURIComponent(playlist[index].file);
    player.onplaying=()=>{playing=true;paint()};
    player.onpause=()=>{playing=false;paint()};
    player.onended=()=>step(1,false);
    player.ontimeupdate=seekDisplay;
    player.onerror=()=>{
      failed.add(index);
      if(queue().length)step(1,false);
      else {playing=false;paint();$('song').textContent='BGM no disponible';}
    };
    $('options').onclick=open;
    $('music').onclick=open;
    $('prevSong').onclick=()=>step(-1);
    $('nextSong').onclick=()=>step(1);
    $('playSong').onclick=toggle;
    const wake=event=>{
      if((started&&!player.paused) || paused || muted || event.target.closest?.('#playSong,#prevSong,#nextSong,#radioPlay') || ['KeyB','KeyN'].includes(event.code))return;
      started=true;sync();
    };
    window.addEventListener('resize',resizeTitle);
    window.addEventListener('pointerdown',wake);
    window.addEventListener('pointerup',wake);
    window.addEventListener('keydown',wake);
    document.addEventListener('visibilitychange',sync);
    sync();
  }
  function open(){
    if(dialog&&dialog!=='pause')return;
    const fromPause=dialog==='pause';
    showDialog('music',`
      <div class="radioMenu">
      <div class="radioHead"><h1 id="heading">Opciones</h1>${zone==='town'?action('account','Cuenta y progreso')+action('news','Novedades'):''}${action('exitGame','Salir del juego')}${action('close',fromPause?'Volver a la pausa':'Listo',true)}</div>
      <section class="viewSettings">
        <label class="brightness">Brillo del mapa <input id="brightness" type="range" min="60" max="140" step="5" value="${brightness}"><output id="percent">${brightness} %</output></label>
        <label class="skinPicker">Apariencia <select id="skinPicker">
          <option value="basic">Basic Skin</option>
          <option value="ecos">Ecos de Prontera (antigua)</option>
          <option value="compact">Clásica compacta</option>
          <option value="night">Noche</option>
        </select></label>
        <div class="barPrefs">
          <label class="skinPicker">Atajos <select id="barKeys">
            <option value="numbers">1–9 · Alt · Mayús</option><option value="function">F1–F9 · Alt · Mayús</option><option value="off">Sin teclas</option>
          </select></label>
          <label class="skinPicker">Habilidades <select id="barSide">
            <option value="bottom">Abajo</option><option value="top">Arriba</option><option value="free" disabled>Movida</option>
          </select></label>
          <button type="button" class="secondary" id="barReset">Restaurar posición</button>
        </div>
        <small>Arrastra el borde punteado de la barra. Si el navegador reserva alguna tecla F, usa 1–9.</small>
        <div class="toggles">
          <label><input type="checkbox" id="showMap" ${map?'checked':''}> Minimapa</label>
          <label><input type="checkbox" id="showDamage" ${numbers?'checked':''}> Daño en pantalla</label>
          <label><input type="checkbox" id="shake" ${shake?'checked':''}> Vibración de cámara</label>
        </div>
      </section>
      <div class="musicMode"><label>Música <select id="byArea"><option value="area">Por zona</option><option value="chill">Tranquila</option><option value="action">Acción</option><option value="all">Biblioteca</option></select></label><b id="areaMusic"></b></div>
      <div class="radioDisplay"><b id="radioTitle"></b><span id="radioTime"></span>
      <input id="seekSong" type="range" min="0" max="1000" aria-label="Posición de la canción"></div>
      <div class="radioButtons"><button id="radioPrev" aria-label="Anterior">◀◀</button><button id="radioPlay"></button><button id="radioNext" aria-label="Siguiente canción">▶▶</button><button id="radioShuffle"></button></div>
      <div class="mix"><label>Música <input id="musicVolume" type="range" min="0" max="100" value="${Math.round(volume*100)}"></label>
      <label>Efectos <input id="fxVolume" type="range" min="0" max="100" value="${Math.round(fx*100)}"></label>
      <label>Ambiente <input id="ambientVolume" type="range" min="0" max="100" value="${Math.round(ambience*100)}"></label>
      <button id="radioMute"></button></div>
      <details><summary>Controles y rendimiento</summary>
      <label>Fotogramas <select id="frameLimit"><option value="0">Sin límite</option><option value="60">60 FPS</option><option value="30">30 FPS</option></select></label>
      <p>Elige una acción y pulsa una letra libre. Esc cancela.</p><div id="bindings"></div>
      <small id="keyHint" role="status"></small><button id="resetKeys">Restablecer teclas</button></details>
      <input type="search" id="searchSong" placeholder="Buscar en las ${playlist.length} pistas por título o número" aria-label="Buscar canción">
      <div id="tracks"></div><small id="areaHelp">Elegir otra pista fuera de la lista abre la biblioteca.</small>
      ${accounts.active?'':action('askReset','Borrar progreso')}</div>`,true);
    $('dialog').dataset.fromPause=fromPause?'1':'0';
    $('skinPicker').value=skin;
    hudBars.options();settings.open();
    $('skinPicker').onchange=e=>{skin=e.target.value;display();persist()};
    $('brightness').oninput=e=>{
      brightness=Number(e.target.value);
      $('percent').textContent=brightness+' %';
      display();persist();
    };
    $('showMap').onchange=e=>{map=e.target.checked;display();persist()};
    $('showDamage').onchange=e=>{numbers=e.target.checked;persist()};
    $('shake').onchange=e=>{shake=e.target.checked;persist()};
    $('byArea').onchange=e=>{
      auto=e.target.value==='area';mix=auto?'all':e.target.value;history.length=0;
      if(!auto){transition++;gain=1;sync()}
      $('searchSong').value='';
      environment(sceneId,true);persist();filter();
    };
    const filter=()=>{
      const query=$('searchSong').value.trim().toLowerCase();
      const list=$('tracks');list.replaceChildren();
      const scope=query?all:auto?scoreIds[sceneId]:scoreIds[mix]||all;
      scope.forEach(i=>{
        const {title,file}=playlist[i];
        if(!(title+' '+file+' '+file.slice(0,-4).padStart(3,'0')).toLowerCase().includes(query))return;
        const b=document.createElement('button');
        b.textContent=file.slice(0,-4).padStart(3,'0')+'   '+title;
        b.dataset.track=i;b.onclick=()=>{
          if(!queue().includes(i)){auto=false;mix='all';history.length=0}
          else history.push(index);
          failed.delete(i);choose(i);
        };
        list.append(b);
      });
      if(!list.children.length)list.textContent='Sin coincidencias';
      paint();
    };
    $('searchSong').oninput=filter;
    $('musicVolume').oninput=e=>{volume=e.target.value/100;player.volume=volume*gain;persist()};
    $('ambientVolume').oninput=e=>{ambience=e.target.value/100;persist();soundscape.sync()};
    $('ambientVolume').onchange=()=>play('se_prtbird_01',.26,'ambience');
    $('fxVolume').oninput=e=>{fx=e.target.value/100;persist()};
    $('fxVolume').onchange=()=>play('poring_attack');
    $('seekSong').oninput=e=>{if(player.duration)player.currentTime=e.target.value*player.duration/1000};
    $('radioMute').onclick=toggleSound;
    $('radioShuffle').onclick=()=>{shuffle=!shuffle;persist();paint()};
    $('radioNext').onclick=()=>step(1);
    $('radioPrev').onclick=()=>step(-1);
    $('radioPlay').onclick=toggle;
    filter();seekDisplay();
    $('tracks').querySelector('[aria-pressed=true]')?.scrollIntoView({block:'nearest'});
  }
  return {mount,sync,toggle,open,step,environment,get ambience(){return ambience},get fx(){return fx},get numbers(){return numbers},get shake(){return shake},get map(){return map}};
})();
