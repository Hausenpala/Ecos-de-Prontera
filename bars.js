'use strict';

// Coordenadas relativas al espacio libre. La barra puede crecer al aprender técnicas.
const hudBars=(()=>{
  const key='prontera-bars',ids=['skills'];
  let saved={};
  try{saved=JSON.parse(localStorage.getItem(key))||{}}catch{}
  let mode=['numbers','function','off'].includes(saved.mode)?saved.mode:'numbers';
  let dock=saved.dock==='top'?'top':'bottom',drag=null,mounted=false;
  const positions={};
  const fraction=n=>Math.max(0,Math.min(1,n));
  for(const id of ids){
    const p=saved.positions?.[id];
    if(Number.isFinite(p?.x)&&Number.isFinite(p?.y))positions[id]={x:fraction(p.x),y:fraction(p.y)};
  }
  function persist(){
    try{localStorage.setItem(key,JSON.stringify({mode,dock,positions}))}catch{}
  }
  function label(i){
    if(mode==='off')return '';
    if(i<9)return (mode==='function'?'F':'')+(i+1);
    return i<18?'Alt+'+(i-8):i<27?'⇧'+(i-17):'';
  }
  function keyIndex(code,alt=false,shift=false){
    if(mode==='off')return -1;
    if(alt||shift){
      const digit=/^Digit([1-9])$/.exec(code);
      return digit&&!(alt&&shift)?(alt?8:17)+Number(digit[1]):-1;
    }
    const match=code.match(mode==='function'?/^F([1-9])$/:/^(?:Digit|Numpad)([1-9])$/);
    return match?Number(match[1])-1:-1;
  }
  function shortcut(event){
    if(dialog||zone!=='field'||event.ctrlKey||event.metaKey)return false;
    const i=keyIndex(event.code,event.altKey,event.shiftKey);
    if(i<0)return false;
    if((event.altKey||event.shiftKey)&&!$('skills').querySelectorAll('button[data-auto]')[i])return false;
    event.preventDefault();
    if(!event.repeat)$('skills').querySelectorAll('button[data-auto]')[i]?.click();
    return true;
  }
  function space(bar){
    return {w:Math.max(0,innerWidth-bar.offsetWidth-8),h:Math.max(0,innerHeight-bar.offsetHeight-8)};
  }
  function position(bar,p){
    bar.classList.toggle('placed',!!p);
    if(!p){bar.style.removeProperty('--bar-x');bar.style.removeProperty('--bar-y');return;}
    const {w,h}=space(bar);
    bar.style.setProperty('--bar-x',Math.round(4+w*p.x)+'px');
    bar.style.setProperty('--bar-y',Math.round(4+h*p.y)+'px');
  }
  // Rectángulos en píxeles de pantalla. Una lectura compartida por todas las flechas.
  let blocks=[],measuredAt=-1;
  function eventBlocks(){
    if(!mounted)return [];
    if(measuredAt>=0&&run.time>=measuredAt&&run.time-measuredAt<.4)return blocks;
    measuredAt=run.time;
    blocks=['status','menuFold','shortcuts','clock','map','travelKeys','skillDock','loot','statCorner']
      .map(id=>$(id).getBoundingClientRect()).filter(r=>r.width&&r.height);
    return blocks;
  }
  function layout(){
    measuredAt=-1;
    if(!mounted||drag)return;
    const status=$('status').getBoundingClientRect();
    $('game').style.setProperty('--menuTop',Math.ceil(status.bottom)+3+'px');
    $('game').style.setProperty('--menuLeft',Math.max(4,Math.floor(status.left))+'px');
    $('skillDock').dataset.dock=dock;
    const bar=$('skillDock');
    $('game').style.setProperty('--dockHeight',bar.offsetHeight+'px');
    position(bar,positions.skills);
    if(positions.skills){
      const b=bar.getBoundingClientRect(),m=$('shortcuts').getBoundingClientRect();
      if(m.width&&b.left<m.right&&b.top<m.bottom&&b.bottom>m.top)
        bar.style.setProperty('--bar-y',Math.min(innerHeight-b.height-4,m.bottom+4)+'px');
    }
  }
  function bind(bar,id){
    const grip=bar.querySelector('.barGrip');
    grip.onpointerdown=e=>{
      if(dialog||drag||e.button!==0)return;
      e.preventDefault();
      const r=bar.getBoundingClientRect();
      drag={bar,id:id||zone,pointer:e.pointerId,dx:e.clientX-r.left,dy:e.clientY-r.top};
      grip.setPointerCapture(e.pointerId);
    };
    grip.onpointermove=e=>{
      if(drag?.bar!==bar||e.pointerId!==drag.pointer)return;
      const {w,h}=space(bar);
      drag.pos={x:fraction((e.clientX-drag.dx-4)/(w||1)),y:fraction((e.clientY-drag.dy-4)/(h||1))};
      position(bar,drag.pos);
    };
    grip.onlostpointercapture=e=>{
      if(drag?.bar!==bar||e.pointerId!==drag.pointer)return;
      if(drag.pos){positions[drag.id]=drag.pos;persist()}
      drag=null;
      layout();
    };
  }
  function mount(){
    mounted=true;
    const fold=$('menuFold');
    function collapse(hidden){
      $('shortcuts').hidden=hidden;
      fold.setAttribute('aria-expanded',String(!hidden));
      fold.textContent=hidden?'Menús ▸':'Menús ▾';
    }
    try{collapse(localStorage.getItem('prontera-fold')==='1')}catch{}
    fold.onclick=()=>{
      collapse(!$('shortcuts').hidden);layout();
      try{localStorage.setItem('prontera-fold',Number($('shortcuts').hidden))}catch{}
    };
    bind($('skillDock'),'skills');
    if(typeof ResizeObserver!=='undefined'){
      const observer=new ResizeObserver(layout);
      observer.observe($('skillDock'));observer.observe($('status'));
    }
    window.addEventListener('resize',layout);
    layout();
  }
  function options(){
    const keys=$('barKeys'),side=$('barSide');
    keys.value=mode;
    side.value=positions.skills?'free':dock;
    keys.onchange=()=>{
      mode=keys.value;
      $('skills').innerHTML=skillHUD();
      updateSkillHUD();persist();
    };
    side.onchange=()=>{
      dock=side.value;delete positions.skills;layout();persist();
    };
    $('barReset').onclick=()=>{
      for(const id of ids)delete positions[id];
      side.value=dock='bottom';layout();persist();
      $('barReset').textContent='Posición restaurada';
    };
  }
  return {label,keyIndex,shortcut,mount,layout,options,eventBlocks};
})();
