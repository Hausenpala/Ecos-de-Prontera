'use strict';

// Los nombres y las posiciones pertenecen a la ciudad. Las acciones se comparten.
const serviceDialogs={kafra:kafraMenu,smith:smithMenu,hats:hatMenu,stylist:stylistMenu,guild:guildMenu,expedition};
const townServices=townMap.services.map(([id,name,role,sprite,x,y,icon,greeting])=>
  ({id,name,role,sprite,x,y,icon,greeting,open:serviceDialogs[id]}));
const resident=id=>townServices.find(n=>n.id===id);
function serviceLabel(n){
  // Si el héroe queda detrás del puesto, bajar el nombre para que se vea su cara.
  const above=n.y-(n.sprite==='stylist'?130:112);
  return Math.abs(hero.x-n.x)<80 && hero.y<n.y && hero.y>n.y-155 ? n.y+24 : above;
}
const neighbors=townMap.walkers.map(([sprite,speed,path])=>({
  sprite,speed,path,x:path[0][0],y:path[0][1],next:1,tick:0,face:0,wait:0
}));
function canTalk(npc,p=hero){
  return !!p && dist(npc,p)<=townMap.reach && streetLine(p,npc,30);
}
function atService(id){
  return zone==='town' && townServices.some(n=>n.id===id && canTalk(n));
}
function closestService(){
  return townServices.find(n=>canTalk(n));
}
function speak(npc){
  if(!npc||dialog||!atService(npc.id))return;
  hero.face=direction(npc.x-hero.x,npc.y-hero.y);
  hero.moving=false;hero.vx=hero.vy=0;
  if(npc.id==='guild'){guildTab='orders';confirmOrder=''}
  npc.open();
}
function updateSquare(dt){
  for(const n of neighbors){
    n.moving=false;
    if(dist(n,hero)<68){
      n.face=direction(hero.x-n.x,hero.y-n.y);
      continue;
    }
    if(n.wait>0){n.wait-=dt;continue}
    const [x,y]=n.path[n.next],dx=x-n.x,dy=y-n.y,d=Math.hypot(dx,dy);
    if(d<=n.speed*dt){
      n.x=x;n.y=y;n.next=(n.next+1)%n.path.length;n.wait=1.4+n.next*.4;
    }else{
      n.face=direction(dx,dy);n.moving=true;
      n.x+=dx*n.speed*dt/d;n.y+=dy*n.speed*dt/d;n.tick+=n.speed*dt/10;
    }
  }
  const near=closestService();
  if(near===townFocus)townFocus=null;
  $('game').classList.toggle('nearNorth',hero.y<270);
  $('talk').hidden=!near;
  const goal=townFocus||resident('expedition');
  const visible=goal && Math.abs(goal.x-view.x-view.w/2)<view.w/2-42 && goal.y>view.y+140 && goal.y<view.y+view.h-35;
  $('townHint').hidden=!!near||!goal||visible;
  if(near)setText('talk','Hablar con '+near.name+' · '+near.role);
  else if(goal && !visible){
    const arrow=['↓','↙','←','↖','↑','↗','→','↘'][direction(goal.x-hero.x,goal.y-hero.y)];
    setText('townHint',arrow+' '+goal.role+' · '+goal.name+' · '+districtAt(townMap,goal.x,goal.y));
  }
}
function drawResidents(){
  const locals=townMap.locals.map(([sprite,x,y,scale,fps])=>({sprite,x,y,scale,fps}));
  const people=[...locals,...neighbors,...townServices,hero].sort((a,b)=>a.y-b.y);
  for(const n of people){
    if(n===hero){drawHero();continue}
    const {x,y}=n;
    shadow(x,y,n.path?17:20);
    const actor=jobs[n.sprite],scale=n.scale||townMap.scale*1.27;
    const face=n.path?n.face:dist(n,hero)<115?direction(hero.x-x,hero.y-y):7;
    const clip=n.moving?'walk'+face:actor?'idle'+face:'idle';
    const preview=actor?{look:townMap.looks?.[n.id||n.sprite]||defaultLook,hideGear:true}:false;
    sprite(ctx,n.sprite,clip,n.moving?n.tick:elapsed*(n.fps||9),x,y,scale,false,preview);
  }
  const dest=walking.at(-1);
  if(dest)ctx.drawImage(images.ico_location,dest.x-10,dest.y-10,20,20);
  for(const n of townServices){
    const near=canTalk(n),ready=n.id==='guild'&&guildReady;
    if(n.x<view.x || n.x>view.x+view.w)continue;
    const y=serviceLabel(n);
    const marker=n===townFocus||ready?'ico_destination':n.id==='expedition'?'bow':'icon_list_npc';
    const name=n.name+(ready?' ✓':'');
    label(name,n.x,y,16,near?'#fff3a7':'#fff');
    const left=n.x-ctx.measureText(name).width/2-23;
    ctx.drawImage(images[marker],left,y-16+Math.sin(elapsed*3)*2,20,marker==='ico_destination'?27:20);
    label(n.role,n.x,y+17,14,'#ffe5a1');
  }
}

let guildReady=false;
function recordJobPeak(){
  if((profile.jobPeak[hero.job]||0)>=hero.jobLevel)return;
  profile.jobPeak[hero.job]=hero.jobLevel;
  unsavedLoot=true;
}
// Las misiones se registran sin aceptarlas antes de salir. Kafra aporta el excedente.
function materialSources(key){
  return Object.keys(rewards).filter(k=>rewards[k].misc===key||rewards[k].special===key);
}
function missingLabel(n){
  return n===0?'Completo':n===1?'Falta 1':'Faltan '+n;
}
const baseMissionIds=Object.keys(baseQuests);
const missionIds=[...baseMissionIds,...Object.keys(guildQuests)];
function creditBaseQuests(p,event){
  if(event.mob?.summoned)return;
  const archive=p.passport.archive;
  if(event.mob?.huntLeader&&archive.state===1)archive.leaders=Math.min(6,archive.leaders+1);
  const kind=event.mob?.kind;
  if(kind&&!event.mob.king&&!event.mob.huntLeader)creditOrder(p,'kill',kind);
  if(huntGoals[kind])p.hatKills[kind]=Math.min(huntGoals[kind],(p.hatKills[kind]||0)+1);
  for(const id of baseMissionIds){
    const q=baseQuests[id];
    if(p.baseProgress[id]<q.goal&&!p.unlocked.includes(id)&&q.matches(event))p.baseProgress[id]++;
  }
}
function questState(p,id) {
  const owned=p.unlocked.includes(id);
  if(Object.hasOwn(baseQuests,id)){
    const count=p.baseProgress[id],goal=baseQuests[id].goal;
    return {owned,count,goal,ready:!owned&&professionOpen(p,id)&&count>=goal,needs:[]};
  }
  const {job,items}=guildQuests[id],from=jobs[id].from;
  const allowed=p.unlocked.includes(from);
  const peak=Math.max(allowed?1:0,p.jobPeak[from]||0);
  const needs=Object.entries(items).map(([key,n])=>{
    const {bag,stored,total}=materialBalance(p,key);
    return {key,n,bag,stored,have:total,missing:Math.max(0,n-total)};
  });
  return {owned,allowed,from,peak,needs,ready:!owned&&professionOpen(p,id)&&allowed&&peak>=job&&needs.every(t=>t.have>=t.n)};
}
function completeQuest(id) {
  if(!atService('guild')||dialog!=='guild'||!missionIds.includes(id))return;
  const state=questState(profile,id);
  if(!state.ready)return;
  if(state.from&&!spendMaterials(profile,guildQuests[id].items))return;
  profile.unlocked.push(id);
  ensureEquipment(profile);
  const weapon=guildQuests[id]?.weapon;
  if(weapon) equipGear(profile,id,1,storeEquipment(profile,weapon),'weapon',true);
  saveInventory();
  play('st_job_level_up',.22);
  updateCharacter();
  if(!state.from)return guildMenu(jobs[id].name+' disponible. Ya puedes elegirlo aquí.');
  guildMenu('Sello de '+jobs[id].name+' obtenido. Evoluciona desde '+jobs[state.from].name+' en Job '+gates[id].job+'.'+(weapon?' Recibes un '+equipment[weapon].name+' equipado para el ascenso.':''));
}
let guildTab='orders',confirmOrder='',boardSecond=-1,guildBackTop=0;
function orderCard(slot){
  const {entry,q,stock,total,wait,ready}=orderState(profile,slot);
  const {name,rotation}=orderSlots[slot];
  const tag='data-order="'+slot+'" data-offer="'+entry.id+'"';
  const button=(op,label,primary=true)=>`<button class="${primary?'primary':'secondary'}" ${tag} data-op="${op}">${label}</button>`;
  if(wait){
    const paid=orderBook[rotation[(rotation.indexOf(entry.id)+rotation.length-1)%rotation.length]];
    return `<article class="orderCard waiting"><header>${name}<b>En espera</b></header>
      <h3>${paid.title}</h3><div>✓ Recibiste ${orderReward(paid)}</div>
      <div class="orderWait">Nuevo pedido en <b data-clock="${entry.until}">${formatTime(Math.ceil(wait/1000))}</b></div></article>`;
  }
  const state=ready?'✓ Lista':entry.active?'En curso':'Disponible';
  const goal=orderText[q.type](q),reward=orderReward(q);
  const visual=q.type==='kill'?`<canvas width="56" height="56" data-monster="${q.target}"></canvas>`:
    icon(stock?q.target:q.type==='area'?'ico_destination':'pack');
  const details=stock?`<small>Mochila ${stock.bag} · Kafra ${stock.stored} · ${missingLabel(Math.max(0,q.goal-total))}</small>`:'';
  const meter=entry.active?`<div class="orderMeter"><progress value="${Math.min(total,q.goal)}" max="${q.goal}"></progress>${total}/${q.goal}</div>`:'';
  let controls=entry.active?(ready?button('claim',stock?'Entregar ×'+q.goal:'Cobrar '+reward):stock?'':'<small>'+missingLabel(q.goal-total)+'</small>'):button('accept','Aceptar');
  if(stock&&ready&&confirmOrder===entry.id){
    const uses=materialUses(profile)[q.target]||[];
    controls=`<div class="orderWarning">Quedarán ${total-q.goal} × ${supplies[q.target].name}.
      ${uses.length?'También para '+uses.join(', ')+'.':''}</div>
      <div class="orderConfirm">${button('cancel','Cancelar',false)}${button('confirm','Entregar')}</div>`;
  }
  return `<article class="orderCard ${ready?'ready':''}">
    <header>${name}<b>${state}</b></header>
    <div class="orderName">${visual}<h3>${q.title}</h3></div>
    <div>${goal}</div>${details}${meter}
    <div class="orderPrize">${Object.keys(q.prize).map(key=>icon(orderPrizes[key].icon)).join('')}${reward}</div>${controls}
  </article>`;
}
function boardContent(){
  const accepted=activeOrders(profile).length;
  return `<p class="record">Aceptadas ${accepted}/${Object.keys(orderSlots).length} · Sin vencimiento · Cada puesto se renueva ${orderDelay/60000} min después del cobro.</p>
    ${archiveCard(profile.passport)}<div class="orderBoard">${Object.keys(orderSlots).map(orderCard).join('')}</div>`;
}
function tickBoard(){
  const second=Math.floor(Date.now()/1000);
  if(second===boardSecond)return;
  boardSecond=second;
  for(const el of $('dialog').querySelectorAll('[data-clock]')){
    const left=Math.ceil((Number(el.dataset.clock)-Date.now())/1000);
    if(left<=0)return guildMenu('',true);
    el.textContent=formatTime(left);
  }
}
function handleBoard(data){
  if(dialog!=='guild'||!atService('guild'))return;
  if(['orders','missions'].includes(data.guildTab)){
    guildTab=data.guildTab;
    confirmOrder='';
    return guildMenu();
  }
  const {order:slot,offer:id,op}=data;
  if(guildTab!=='orders'||!Object.hasOwn(orderSlots,slot))return;
  const {entry,q,ready,stock}=orderState(profile,slot);
  if(entry.id!==id)return;
  let message='';
  if(op==='accept'){
    if(!acceptOrder(profile,slot,id))return;
  }else if(op==='cancel'){
    confirmOrder='';
    return guildMenu('',true);
  }else if(ready&&(op==='claim'||op==='confirm')){
    if(stock&&materialUses(profile)[q.target]?.length){
      if(op==='claim'){confirmOrder=id;return guildMenu('',true)}
      if(confirmOrder!==id)return;
    }
    if(!settleOrder(profile,slot,id))return;
    message=q.title+' · +'+orderReward(q);
    play('st_job_level_up',.15);
  }else return;
  confirmOrder='';
  saveInventory();
  updateCharacter();
  guildMenu(message,true);
}
function guildMenu(message='',keep=false){
  if(!atService('guild'))return;
  const top=keep?$('dialog').scrollTop:0;
  const choices=baseJobs.filter(id=>profile.unlocked.includes(id)).map(id=>
    `<button class="secondary" data-character="${id}" aria-pressed="${id===profile.selected}">
      <canvas data-job="${id}" width="50" height="68"></canvas>
      <span><b>${jobs[id].name}</b> · CL ${characterLevel(profile,id)}<small>${id===profile.selected?'En uso':'Elegir'}</small></span>
    </button>`).join('');
  const ready=activeOrders(profile).filter(o=>o.ready).length+Number(archiveReady(profile.passport.archive));
  const claims=missionIds.filter(id=>questState(profile,id).ready).length;
  const tab=(key,label,n)=>`<button class="secondary" data-guild-tab="${key}" aria-pressed="${guildTab===key}">${label}${n?' · ✓ '+n:''}</button>`;
  showDialog('guild',`
    ${heading(townMap.name+' · '+resident('guild').name,'Job Changer')}
    ${message?`<p class="townNotice" role="status">${message}</p>`:''}
    <div class="jobChoices" aria-label="Cambiar personaje">${choices}</div>
    <div class="guildTabs">${tab('orders','Búsquedas',ready)}${tab('missions','Misiones de personajes',claims)}${action('album','Bestiario')}</div>
    ${guildTab==='orders'?boardContent():missionContent()}
    <div class="actions">${action('roster','Ver profesiones')}${action('close','Volver',true)}</div>`,true);
  for(const el of $('dialog').querySelectorAll('[data-job]')){
    sprite(el.getContext('2d'),el.dataset.job,'idle7',0,25,64,.65);
  }
  for(const el of $('dialog').querySelectorAll('[data-monster]'))drawPortrait(el.getContext('2d'),el.dataset.monster,56,56);
  if(keep)$('dialog').scrollTop=top;
}
function missionContent(){
  const priority=id=>{
    const q=questState(profile,id);
    return q.ready?0:q.owned?3:q.allowed===false?2:1;
  };
  const bases=[...baseMissionIds].sort((a,b)=>priority(a)-priority(b)).map(id=>{
    const q=baseQuests[id],{owned,count,goal,ready}=questState(profile,id);
    return `<article class="quest ${owned?'finished':ready?'ready':''}">
      <div class="questTitle"><canvas data-job="${id}" width="50" height="68"></canvas>
        <div><b>${jobs[id].name}</b><small>${q.title}</small>
        ${owned?'<strong>Clase disponible</strong>':`<strong>${count} / ${goal}</strong><small>${regionNeed(profile,id)}</small>`}</div></div>
      ${q.objective}
      ${owned?'':`<button class="secondary" data-quest="${id}" ${ready?'':'disabled'}>${ready?'Desbloquear '+jobs[id].name:!professionOpen(profile,id)?'Ruta cerrada':missingLabel(goal-count)}</button>`}
    </article>`;
  }).join('');
  const ids=Object.keys(guildQuests).sort((a,b)=>priority(a)-priority(b));
  const lines=ids.map(id=>{
    const q=guildQuests[id],{owned,allowed,from,peak,needs,ready}=questState(profile,id);
    const items=needs.map(({key,n,have,bag,stored,missing})=>
      `<div class="need ${missing?'':'met'}">${icon(key)}<span><b>${supplies[key].name} · ${have}/${n}</b>
        <small>Mochila ${bag} · Kafra ${stored}</small>
        ${missing?'<b>'+missingLabel(missing)+'</b>':'✓ Completo'}
      </span></div>`).join('');
    return `<article class="quest ${owned?'finished':ready?'ready':''}">
      <div class="questTitle"><canvas data-job="${id}" width="50" height="68"></canvas>
        <div><b>${jobs[id].name}</b><small>${q.title}${q.weapon?' · Incluye '+equipment[q.weapon].name:''}</small>
        ${owned?'<strong>Sello obtenido</strong>':
        allowed?`<span class="${peak>=q.job?'met':''}">${jobs[from].name} · Mejor Job ${peak}/${q.job}${peak<q.job?' · '+missingLabel(q.job-peak):' ✓'}</span>`:
        `<span>Primero consigue ${jobs[from].name}</span>`}</div></div>
      ${owned?'':`<strong>${missionAccess(profile,id,needs.every(t=>!t.missing))}</strong>`}
      ${id==='lord'&&!owned?'<small>La orden reconoce tu victoria en Payon al abrir Morroc.</small>':''}
      <small>Ascenso en aventura · ${jobs[from].name} Job ${gates[id].job}</small>
      ${owned?'':`${items}<button class="secondary" data-quest="${id}" ${ready?'':'disabled'}>${ready?'Entregar y obtener sello':'Faltan requisitos'}</button>`}
    </article>`;
  }).join('');
  return `<h2>Desbloquear personajes</h2>
    <p class="record">El progreso es automático en Clásico y Rush.</p>
    <div class="questGrid baseGoals">${bases}</div>
    <h2>Conseguir sellos</h2>
    <p class="record">Entrega desde la mochila y después desde Kafra. Consulta tus hallazgos en el bestiario.</p>
    <div class="questGrid">${lines}</div>`;
}
