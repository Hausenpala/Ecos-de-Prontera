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
// Orientar por zona. Los nombres de fuentes se revelan al descubrir la especie.
function sourceHint(key){
  if(key==='ore')return 'Jefes finales, enemigos y cofres.';
  if(key==='iron')return 'Enemigos y cofres de cualquier región.';
  const sources=materialSources(key);
  if(!sources.length)return 'Busca en cofres de provisiones.';
  const tips=new Set();
  for(const id of sources){
    const known=profile.bestiary[id];
    for(const route of Object.keys(habitats(id,false))){
      const r=regions[route],featured=r.sectors.find(s=>s.featured.includes(id));
      const area=featured?featured.name:branchLeaders.includes(id)?'★ Dead Branch':miniPool(r).includes(id)?'Tramos 1–3':r.sectors.find(s=>s.boss===id)?.name;
      const tip=r.origin+(area?' · '+area:'');
      tips.add(known?monsters[id].name+' · '+tip:tip);
    }
  }
  return [...tips].slice(0,3).join(' / ');
}
function missingLabel(n){
  return n===0?'Completo':n===1?'Falta 1':'Faltan '+n;
}
const baseMissionIds=Object.keys(baseQuests);
const missionIds=[...baseMissionIds,...Object.keys(guildQuests)];
function creditBaseQuests(p,event){
  if(event.mob?.summoned)return;
  const kind=event.mob?.kind;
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
    return {owned,count,goal,ready:!owned&&count>=goal,needs:[]};
  }
  const {job,items}=guildQuests[id],from=jobs[id].from;
  const allowed=p.unlocked.includes(from);
  const peak=Math.max(allowed?1:0,p.jobPeak[from]||0);
  const needs=Object.entries(items).map(([key,n])=>{
    const {bag,stored,total}=materialBalance(p,key);
    return {key,n,bag,stored,have:total,missing:Math.max(0,n-total)};
  });
  return {owned,allowed,from,peak,needs,ready:!owned&&allowed&&peak>=job&&needs.every(t=>t.have>=t.n)};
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
function guildMenu(message=''){
  if(!atService('guild'))return;
  const choices=baseJobs.filter(id=>profile.unlocked.includes(id)).map(id=>
    `<button class="secondary" data-character="${id}" aria-pressed="${id===profile.selected}">
      <canvas data-job="${id}" width="50" height="68"></canvas>
      <span><b>${jobs[id].name}</b> · CL ${characterLevel(profile,id)}<small>${id===profile.selected?'En uso':'Elegir'}</small></span>
    </button>`).join('');
  const bases=baseMissionIds.map(id=>{
    const q=baseQuests[id],{owned,count,goal,ready}=questState(profile,id);
    return `<article class="quest ${owned?'finished':ready?'ready':''}">
      <div class="questTitle"><canvas data-job="${id}" width="50" height="68"></canvas>
        <div><b>${jobs[id].name}</b><small>${q.title}</small>
        ${owned?'<strong>Clase disponible</strong>':`<strong>${count} / ${goal}</strong>`}</div></div>
      ${q.objective}
      ${owned?'':`<button class="secondary" data-quest="${id}" ${ready?'':'disabled'}>${ready?'Desbloquear '+jobs[id].name:missingLabel(goal-count)}</button>`}
    </article>`;
  }).join('');
  const priority=id=>{
    const q=questState(profile,id);
    return q.ready?0:q.owned?3:q.allowed?1:2;
  };
  const ids=Object.keys(guildQuests).sort((a,b)=>priority(a)-priority(b));
  const lines=ids.map(id=>{
    const q=guildQuests[id],{owned,allowed,from,peak,needs,ready}=questState(profile,id);
    const items=needs.map(({key,n,have,bag,stored,missing})=>
      `<div class="need ${missing?'':'met'}">${icon(key)}<span><b>${supplies[key].name} · ${have}/${n}</b>
        <small>Mochila ${bag} · Kafra ${stored}</small>
        ${missing?'<b>'+missingLabel(missing)+'</b><small>'+sourceHint(key)+'</small>':'✓ Completo'}
      </span></div>`).join('');
    return `<article class="quest ${owned?'finished':ready?'ready':''}">
      <div class="questTitle"><canvas data-job="${id}" width="50" height="68"></canvas>
        <div><b>${jobs[id].name}</b><small>${q.title}${q.weapon?' · Incluye '+equipment[q.weapon].name:''}</small>
        ${owned?'<strong>Sello obtenido</strong>':
        allowed?`<span class="${peak>=q.job?'met':''}">${jobs[from].name} · Mejor Job ${peak}/${q.job}${peak<q.job?' · '+missingLabel(q.job-peak):' ✓'}</span>`:
        `<span>Primero consigue ${jobs[from].name}</span>`}</div></div>
      ${owned?`<small>Evoluciona desde ${jobs[from].name} en Job ${gates[id].job}.</small>`:
      `${items}<button class="secondary" data-quest="${id}" ${ready?'':'disabled'}>${ready?'Entregar y obtener sello':'Faltan requisitos'}</button>`}
    </article>`;
  }).join('');
  showDialog('guild',`
    ${heading(townMap.name+' · '+resident('guild').name,'Job Changer')}
    ${message?`<p class="townNotice" role="status">${message}</p>`:''}
    <h2>Cambiar personaje</h2>
    <div class="jobChoices">${choices}</div>
    <h2>Misiones de clase</h2>
    <p class="record">Las misiones empiezan solas. Tus bajas se suman entre aventuras en Clásico y Rush. Vuelve aquí a reclamar tu clase.</p>
    <div class="questGrid baseGoals">${bases}</div>
    <h2>Profesiones avanzadas</h2>
    <p class="record">Busca los materiales y alcanza el Job indicado con la profesión anterior. Se guarda tu récord. La entrega usa primero la mochila y luego Kafra. Con el sello puedes ascender desde Job 15. Novice asciende en Job 10.</p>
    <div class="questGrid">${lines}</div>
    <div class="actions">${action('album','Bestiario')}${action('roster','Ver profesiones')}${action('close','Volver',true)}</div>`,true);
  for(const el of $('dialog').querySelectorAll('[data-job]')){
    sprite(el.getContext('2d'),el.dataset.job,'idle7',0,25,64,.65);
  }
}
