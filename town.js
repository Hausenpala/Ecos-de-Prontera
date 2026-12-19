'use strict';

// La posición representa los pies del NPC, igual que la del protagonista.
const townServices = [
  {name:'Kafra',sprite:'kafra',x:605,y:500,key:'E',open:kafraMenu},
  {name:'Herrero',sprite:'smith',x:1027,y:500,key:'H',open:smithMenu,icon:'anvil'},
  {name:'Sombrerería',sprite:'vendor',x:1082,y:683,key:'T',open:hatMenu,icon:'poringhat'},
  {name:'Estilista',sprite:'stylist',x:329,y:516,key:'L',open:stylistMenu,icon:'comb'},
  {name:'Gremio',sprite:'knight',clip:'idle7',x:550,y:683,key:'J',open:guildMenu,icon:'skills'},
];
function drawServices() {
  for(const npc of townServices) {
    const {x,y,name,icon}=npc;
    shadow(x,y,26);
    sprite(ctx,npc.sprite,npc.clip||'idle',elapsed*9,x,y,1.27,npc.mirror,false);
    label(name+' · '+npc.key,x,y+32,17,'#fff4ca');
    const badgeY=y-130+Math.sin(elapsed*3)*3;
    const ready=npc.key==='J'&&guildReady;
    ellipse(x,badgeY,18,18,'#433932');
    ellipse(x,badgeY-1,16,16,ready?'#7bffbc':'#ffe698');
    if(icon&&!ready)ctx.drawImage(images[icon],x-13,badgeY-14,26,26);
    else label(ready?'✓':'!',x,badgeY+6,20,'#ffffff');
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
  const needs=Object.entries(items).map(([key,n])=>({key,n,have:(p[key]||0)+(p.storage[key]||0)}));
  return {owned,allowed,from,peak,needs,ready:!owned&&allowed&&peak>=job&&needs.every(t=>t.have>=t.n)};
}
function completeQuest(id) {
  if(zone!=='town'||dialog!=='guild'||!missionIds.includes(id))return;
  const state=questState(profile,id);
  if(!state.ready)return;
  for(const {key,n} of state.needs){
    const carried=Math.min(profile[key]||0,n);
    profile[key]=(profile[key]||0)-carried;
    if(carried<n)profile.storage[key]-=n-carried;
  }
  profile.unlocked.push(id);
  ensureEquipment(profile);
  const weapon=guildQuests[id]?.weapon;
  if(weapon) equipGear(profile,id,1,storeEquipment(profile,weapon),'weapon',true);
  saveInventory();
  play('st_job_level_up',.22);
  updateCharacter();
  if(!state.from)return guildMenu(jobs[id].name+' disponible. Elige tu nueva clase en Personajes (P).');
  guildMenu('Sello de '+jobs[id].name+' obtenido. Evoluciona desde '+jobs[state.from].name+' en Job '+gates[id].job+'.'+(weapon?' Recibes un '+equipment[weapon].name+' equipado para el ascenso.':''));
}
function guildMenu(message=''){
  if(zone!=='town')return;
  const bases=baseMissionIds.map(id=>{
    const q=baseQuests[id],{owned,count,goal,ready}=questState(profile,id);
    return `<article class="quest ${owned?'finished':ready?'ready':''}">
      <div class="questTitle"><canvas data-job="${id}" width="50" height="68"></canvas>
        <div><b>${jobs[id].name}</b><small>${q.title}</small>
        ${owned?'<strong>Clase disponible</strong>':`<strong>${count} / ${goal}</strong>`}</div></div>
      ${q.objective}
      ${owned?'':`<button class="secondary" data-quest="${id}" ${ready?'':'disabled'}>${ready?'Desbloquear '+jobs[id].name:'En curso'}</button>`}
    </article>`;
  }).join('');
  const ids=Object.keys(guildQuests);
  const lines=ids.map(id=>{
    const q=guildQuests[id],{owned,allowed,from,peak,needs,ready}=questState(profile,id);
    const items=needs.map(({key,n,have})=>{
      const sources=materialSources(key);
      const origin=key==='ore'?'Jefes finales y otros enemigos':key==='iron'?'Monstruos y cofres':
        sources.map(k=>monsters[k].name+' ('+Object.keys(habitats(k,false)).map(r=>regions[r].origin).join(', ')+')').join(' / ')||'Enemigos y cofres';
      return `<div class="need ${have>=n?'met':''}">${icon(key)} <span>${supplies[key].name} · ${have}/${n}<small>${origin}</small></span></div>`;
    }).join('');
    return `<article class="quest ${owned?'finished':ready?'ready':''}">
      <div class="questTitle"><canvas data-job="${id}" width="50" height="68"></canvas>
        <div><b>${jobs[id].name}</b><small>${q.title}${q.weapon?' · Incluye '+equipment[q.weapon].name:''}</small>
        ${owned?'<strong>Sello obtenido</strong>':
        allowed?`<span class="${peak>=q.job?'met':''}">${jobs[from].name} · Mejor Job ${peak}/${q.job}</span>`:
        `<span>Primero consigue ${jobs[from].name}</span>`}</div></div>
      ${owned?`<small>Evoluciona desde ${jobs[from].name} en Job ${gates[id].job}.</small>`:
      `${items}<button class="secondary" data-quest="${id}" ${ready?'':'disabled'}>${ready?'Entregar y obtener sello':'Faltan requisitos'}</button>`}
    </article>`;
  }).join('');
  showDialog('guild',`
    ${heading('Prontera · Gremio de aventureros','Misiones de oficio')}
    ${message?`<p class="townNotice" role="status">${message}</p>`:''}
    <h2>Clases base</h2>
    <p class="record">Las misiones empiezan solas. Tus bajas se suman entre aventuras en Clásico y Rush. Vuelve aquí a reclamar tu clase.</p>
    <div class="questGrid">${bases}</div>
    <h2>Profesiones avanzadas</h2>
    <p class="record">Busca los materiales y alcanza el Job indicado con la profesión anterior. Se guarda tu récord. La entrega usa primero la mochila y luego Kafra. Con el sello ya puedes ascender desde Job 15 en cada aventura.</p>
    <div class="questGrid">${lines}</div>
    <div class="actions">${action('album','Bestiario')}${action('roster','Personajes')}${action('close','Volver',true)}</div>`,true);
  for(const el of $('dialog').querySelectorAll('[data-job]')){
    sprite(el.getContext('2d'),el.dataset.job,'idle7',0,25,64,.65);
  }
}
