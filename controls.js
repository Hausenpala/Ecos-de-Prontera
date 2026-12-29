'use strict';
const settings=(()=>{
  const actions={KeyW:'Arriba',KeyS:'Abajo',KeyA:'Izquierda',KeyD:'Derecha',KeyF:'Ala de mosca',KeyQ:'Manual',KeyR:'Avanzar / resumen',KeyX:'Extraer',KeyT:'Evento',KeyI:'Equipo',KeyC:'Atributos',KeyK:'Habilidades',KeyU:'Cuenta',KeyP:'Personajes',KeyV:'Álbum',KeyO:'Opciones',KeyM:'Sonido',KeyB:'Música',KeyN:'Siguiente pista',Space:'Conversar'};
  const storage='prontera-controls',defaults=Object.keys(actions);
  const valid=k=>/^(Key[A-Z]|Space|Digit0|BracketLeft|BracketRight|Comma|Period|Minus|Equal)$/.test(k);
  let keys=defaults.slice(),fps=0,listen=-1;
  try{
    const p=JSON.parse(localStorage.getItem(storage));
    if(p.keys.length===defaults.length&&p.keys.every(valid)&&new Set(p.keys).size===keys.length)keys=p.keys;
    if([30,60].includes(p.fps))fps=p.fps;
  }catch{}
  const save=()=>{try{localStorage.setItem(storage,JSON.stringify({keys,fps}))}catch{notify('Preferencias solo para esta sesión')}};
  const label=k=>keys[defaults.indexOf(k)]?.replace(/^(Key|Digit)/,'')||k;
  const map=k=>defaults[keys.indexOf(k)]||(defaults.includes(k)?'Unbound':k);
  function refresh(){
    $('bindings').innerHTML=defaults.map((k,i)=>`<button type="button" data-bind="${i}">${actions[k]} · ${listen===i?'…':label(k)}</button>`).join('');
    $('frameLimit').value=String(fps);
  }
  function open(){
    listen=-1;refresh();
    $('bindings').onclick=e=>{if(e.target.dataset.bind!=null){listen=Number(e.target.dataset.bind);refresh()}};
    $('resetKeys').onclick=()=>{keys=defaults.slice();listen=-1;refresh();save()};
    $('frameLimit').onchange=e=>{fps=Number(e.target.value);save()};
  }
  function capture(e){
    if(listen>=0&&e.repeat){e.preventDefault();return true}
    if(listen<0||!$('bindings')?.isConnected){listen=-1;return false}
    e.preventDefault();
    if(e.code!=='Escape'){
      if(!valid(e.code)||e.altKey||e.shiftKey||keys.some((k,i)=>k===e.code&&i!==listen)){
        $('keyHint').textContent='Tecla reservada u ocupada. Elige otra o pulsa Esc.';return true;
      }
      keys[listen]=e.code;save();
    }
    $('keyHint').textContent='';listen=-1;refresh();return true;
  }
  return {map,label,open,capture,get fps(){return fps}};
})();
function gameClock(){
  let previous=null,next=0,remainder=0,limit;
  return (now,paused,step,fps)=>{
    if(limit!==fps){next=now;limit=fps}
    const delta=previous===null?0:clamp((now-previous)/1000,0,.5);
    previous=now;
    remainder=paused?0:remainder+delta;
    while(remainder+1e-9>=1/60){
      remainder-=1/60;
      if(step(1/60)===false){remainder=0;break}
    }
    if(fps&&now+.15<next)return false;
    if(fps)next+=(1+Math.max(0,Math.floor((now-next)*fps/1000)))*1000/fps;
    return true;
  };
}
