'use strict';

const talents={
  reroll:{name:'Renovar',initial:2},
  banish:{name:'Excluir',initial:1},
  skip:{name:'Saltar',initial:1}
};
const soulStats={
  force:['Daño',2],ward:['Resistencia elemental',2],stride:['Movimiento',1.5],
  haste:['Velocidad de ataque',1.5],critical:['Daño crítico',3],fortune:['Botín',4],
  wisdom:['EXP Base y Job',3],reach:['Recogida',8]
};
const soulRank=(p,id)=>p.talents?.[id]||0;
const soulBonus=(p,id)=>soulRank(p,id)*soulStats[id][1]/100;
const talentLimit=id=>Object.hasOwn(soulStats,id)?5:2;
function buyTalent(id) {
  if(zone!=='town'||dialog!=='upgrades'||!(Object.hasOwn(talents,id)||Object.hasOwn(soulStats,id)))return;
  const price=talentPrice(profile,id);
  if(profile.talents[id]>=talentLimit(id)||profile.soul<price)return;
  profile.soul-=price;
  profile.talents[id]++;
  recalculate();
  saveInventory();
  updateCharacter();
  upgradesMenu(id);
}
function talentPrice(p,id){return (Object.hasOwn(soulStats,id)?35:60)*(soulRank(p,id)+1)}
function talentMenu(){
  return Object.entries(talents).map(([id,t])=>{
    const n=profile.talents[id],price=talentPrice(profile,id);
    return `<button class="secondary" data-talent="${id}" ${n>=2||profile.soul<price?'disabled':''}>${t.name} ×${t.initial+n} · ${n>=2?'Máx.':'+1 por '+price+' almas'}</button>`;
  }).join('')+Object.entries(soulStats).map(([id,[name,step]])=>{
    const n=soulRank(profile,id),price=talentPrice(profile,id),max=n>=talentLimit(id);
    return `<button class="secondary" data-talent="${id}" ${max||profile.soul<price?'disabled':''}>
      ${name} +${n*step} % · ${n}/5<br><small>${max?'Máximo':'+'+step+' % por '+price+' almas'}</small></button>`;
  }).join('');
}
function upgradesMenu(focusId){
  if(zone!=='town')return;
  const scroll=focusId?$('dialog').scrollTop:0;
  showDialog('upgrades',`
    ${heading('Kafra · '+profile.soul+' almas','Mejoras permanentes')}
    <p class="record">Se aplican a todos tus personajes. Las cargas de Renovar, Excluir y Saltar se recuperan al iniciar cada aventura.</p>
    <div class="talents"><div class="actions">${talentMenu()}</div></div>
    <p class="record">Botín aumenta la probabilidad de objetos y cartas. La resistencia elemental reduce el daño de los ataques con elemento distinto de Neutral.</p>
    <div class="actions">${action('close','Volver a Kafra')}</div>`,true);
  if(focusId){
    $('dialog').scrollTop=scroll;
    $('dialog').querySelector('[data-talent="'+focusId+'"]')?.focus({preventScroll:true});
  }
}
function gachaMenu(){
  if(zone!=='town')return;
  const pool=possibleJobs(profile);
  const weights=drawTable(profile);
  const percent=n=>n.toLocaleString('es-CL')+' %';
  showDialog('gacha',`
    ${heading('Kafra · Gacha','Caja de almas')}
    <p>Recibes un premio al azar y ${draws.zeny} Zeny por caja.</p>
    <div class="summonLine"><div>${icon('soul')} <b>${profile.soul} almas</b></div>
      <button data-action="summon" class="primary" ${profile.soul<draws.price?'disabled':''}>Abrir · ${draws.price} almas</button>
    </div>
    <div class="gachaOdds">
      ${Object.entries({material:'Materiales',refine:'Refinamiento',job:'Clase base',card:'Carta'}).map(([k,label])=>
        '<div>'+label+'<strong>'+percent(weights[k])+'</strong></div>').join('')}
    </div>
    <p class="record">${pool.length?'Clases posibles · '+pool.map(id=>jobs[id].name).join(', ')+'. Todas tienen la misma probabilidad. Cada caja es independiente.':'Ya tienes todas las clases o puedes reclamarlas en el Gremio. Su probabilidad pasa a refinamiento.'}</p>
    <details class="poolInfo"><summary>Ver premios y cajas de campo</summary>
      ${Object.entries(drawPools).map(([k,entries])=>'<p><b>'+(k==='material'?'Materiales':'Refinamiento')+'</b> · '+entries.map(([id,n])=>supplies[id].name+' ×'+n).join(' · ')+'</p>').join('')}
      <p>Las cartas se sortean entre todas las especies por igual. Probabilidad de clase base en una caja de campo · ${percent(drawTable(profile,true).job)}.</p>
    </details>
    <div class="actions">${action('close','Volver a Kafra')}</div>`);
}
function initRoster(p) {
  p.talents=Object.fromEntries(Object.keys({...talents,...soulStats}).map(id=>[id,clamp(Math.trunc(p.talents?.[id])||0,0,talentLimit(id))]));
  p.characters ||= {};
  for(const family of baseJobs){
    const xp=p.characters[family]?.xp;
    p.characters[family]={xp:Number.isSafeInteger(xp)?clamp(xp,0,characterXP(100)):0};
  }
  const peaks=p.jobPeak;
  p.jobPeak={};
  for(const id of Object.keys(jobs)){
    if(Number.isInteger(peaks?.[id]))p.jobPeak[id]=clamp(peaks[id],1,limits.job);
  }
  // Migración única al antiguo valor de canje. Las cajas ya no acumulan garantía.
  if(Number.isSafeInteger(p.vouchers)&&p.vouchers>0)p.soul+=65*p.vouchers;
  delete p.vouchers;
  delete p.misses;
  p.baseProgress=Object.fromEntries(Object.entries(baseQuests).map(([id,q])=>
    [id,clamp(Math.trunc(p.baseProgress?.[id])||0,0,q.goal)]));
  const owned = new Set(['sword','knight']);
  for (const id of p.unlocked||[]) {
    if (!Object.hasOwn(jobs,id)) continue;
    for(let k=id;k;k=jobs[k].from) owned.add(k);
  }
  p.unlocked=[...owned];
  p.selected = owned.has(p.selected) ? jobs[p.selected].family : 'sword';
  p.initialStats ||= {};
  ensureEquipment(p);
  p.version=2;
  return p;
}
function possibleJobs(p) {
  // Una clase lista para reclamar en el Gremio ya está ganada.
  return baseMissionIds.filter(id=>!p.unlocked.includes(id)&&(p.baseProgress?.[id]||0)<baseQuests[id].goal);
}
function drawTable(p,free=false) {
  const weights = {...(free?draws.field:draws.weights)};
  if (!possibleJobs(p).length) {
    weights.refine += weights.job;
    weights.job=0;
  }
  return weights;
}
function awardDraw(p,free=false,random=Math.random) {
  if (!free && p.soul<draws.price) return null;
  const pick=list=>list[Math.floor(random()*list.length)];
  let roll=Math.floor(random()*10000);
  const pool=possibleJobs(p);
  // Los límites enteros en centésimas de porcentaje evitan errores en los premios raros.
  const table=drawTable(p,free);
  const kind=Object.keys(table).find(key=>(roll-=Math.round(table[key]*100))<0);
  if (!free) p.soul-=draws.price;
  p.zeny+=draws.zeny;
  if (kind==='job') {
    const id=pick(pool);
    p.unlocked.push(id);
    ensureEquipment(p);
    return {kind,id,label:jobs[id].name,tag:'Clase base desbloqueada'};
  }
  if (kind==='card') {
    const id=pick(Object.keys(monsters));
    p.cards[id]=(p.cards[id]||0)+1;
    return {kind,id,icon:'card',label:'Carta de '+monsters[id].name,tag:cardTable[id].text};
  }
  const [id,count]=pick(drawPools[kind]);
  const stored=count-receive(p,id,count);
  return {kind,id,count,stored,icon:id,label:supplies[id].name+' ×'+count,
    tag:(kind==='refine'?'Mineral de refinamiento':'Material')+(stored?' · Kafra guardó '+stored:'')};
}
function revealDraw(free=false) {
  if (free ? zone!=='field' : zone!=='town'||!['gacha','draw'].includes(dialog)) return;
  const reward=awardDraw(profile,free);
  if (!reward) return;
  saveInventory();
  if (free) {
    run.loot.zeny+=draws.zeny;
    if (reward.kind==='card') run.loot.cards.push(reward.id);
    if (reward.count) {
      run.loot.items+=reward.count;
      run.loot.stored+=reward.stored;
    }
  }
  updateCharacter();
  play('warp',.14);
  const character=reward.kind==='job';
  const info=character?'Ya puedes elegir esta clase en Prontera.':'';
  showDialog('draw',`
    ${heading(free?'Tesoro encontrado':'Kafra · Gacha','Caja de almas')}
    <div class="reveal ${reward.kind}">
      <div class="burst"></div>
      <div class="lid">${icon('soul')}</div>
      <div class="prize">${character?'<canvas width="112" height="116"></canvas>':icon(reward.icon)}</div>
    </div>
    <div class="prizeText"><b>${reward.label}</b><p>${reward.tag}<br>${info}</p></div>
    <div class="results">+${draws.zeny} Zeny · Saldo de ${profile.soul} almas</div>
    <div class="actions">${free ? action('close','Continuar',true) : action('gacha','Volver al gacha')+
      (profile.soul>=draws.price?action('summon','Otra caja · '+draws.price,true):'')}</div>`);
  if (character) sprite($('dialog').querySelector('canvas').getContext('2d'),reward.id,'idle7',0,56,105,1.06);
  const panel=$('dialog').querySelector('.prize');
  panel.addEventListener('animationstart',()=>play(character?'st_job_level_up':'levelup',.18),{once:true});
}
function promotionOptions(job,unit=hero) {
  return heirs(job).map(to=>{
    const step=gates[to],owned=profile.unlocked.includes(to);
    const ready=owned && unit.jobLevel>=step.job;
    const text='Job '+unit.jobLevel+'/'+step.job;
    return {...step,to,owned,ready,text};
  });
}
function showPromotion() {
  const choices=promotionOptions(hero.job).filter(step=>step.ready);
  if (zone!=='field' || hero.offers || !choices.length) return;
  showDialog('promotion',`
    ${heading(jobs[hero.job].name+' · Job '+hero.jobLevel,'Cambio de oficio')}
    ${choices.map(step=>`<div class="evolvePair"><canvas data-model="${hero.job}" width="106" height="120"></canvas>→<canvas data-model="${step.to}" width="106" height="120"></canvas></div>
      <div class="results">${jobs[step.to].style}<br>${step.text}</div>
      <div class="actions"><button class="primary" data-action="promote" data-to="${step.to}">Ser ${jobs[step.to].name}</button></div>`).join('')}
    <p>Conservas Base, atributos y habilidades. Job vuelve a 1. Aprendes la habilidad gratuita del nuevo oficio.</p>
    <div class="promotionHint">${hero.jobLevel===limits.job?'Job 20 · Ya recibiste todos los puntos de este oficio.':'Si asciendes ahora, renuncias a '+jobChoices.filter(n=>n>hero.jobLevel).length+' puntos de este oficio. Job 20 otorga dos. Puedes retomar el ascenso desde K.'}</div>
    <div class="actions">${action('later','Más adelante')}</div>`);
  $('dialog').querySelectorAll('canvas').forEach(el=>sprite(el.getContext('2d'),el.dataset.model,'idle7',0,53,108,1.09));
}
function promote(destination) {
  const choices=promotionOptions(hero.job).filter(step=>step.ready);
  const step=destination ? choices.find(choice=>choice.to===destination) : choices.length===1 && choices[0];
  if (zone!=='field'||dialog!=='promotion'||hero.offers||!step) return;
  hero.job=step.to;
  hero.delayPromotion=false;
  hero.cast=hero.attack=null;
  run.stepAt=routeTime();
  hero.pastJob=(hero.pastJob||0)+hero.jobLevel-1;
  hero.jobLevel=1;
  hero.jobXp=0;
  grantSignature();
  hero.invincible=1.6;
  recalculate();
  hero.sp=hero.maxSp;
  saveInventory();
  play('st_job_level_up',.26);
  effects.push({type:'level',x:hero.x,y:hero.y,life:.82,max:.82});
  updateCharacter();
  closeDialog();
  progress();
}
function roster() {
  if (zone!=='town') return;
  const list=['sword',...baseJobs.filter(id=>id!=='sword')].map(id=>{
    const job=jobs[id],owned=profile.unlocked.includes(id);
    const paths=[];
    for(const to of descendants(id)) {
      const step={...gates[to],to};
      const open=profile.unlocked.includes(step.to);
      paths.push(`<div class="seal ${open?'available':''}">
        <canvas data-model="${step.to}" width="50" height="74"></canvas>
        <span><b>${jobs[step.to].name}</b><small>${open?'Job '+step.job:questState(profile,to).ready?'Entregar en J':'Misión del gremio'}</small></span></div>`);
    }
    return `<div class="career"><button data-character="${id}" aria-pressed="${id===profile.selected}" ${owned?'':'disabled'}>
      <canvas data-model="${id}" width="54" height="82"></canvas>
      <span><b>${job.name}</b><small>${id==='novice'?'Difícil · ':''}${owned?'CL '+characterLevel(profile,id):questState(profile,id).ready?'Reclamar en J':'Misión en J'}</small></span>
    </button><div class="careerPath">${paths.join('')}</div></div>`;
  }).join('');
  showDialog('roster',`
    ${heading('Prontera · '+profile.unlocked.length+' / '+Object.keys(jobs).length,'Personajes')}
    <p class="record">${careerText(profile,profile.selected)} · Elige tu clase inicial. El nivel de personaje (CL) se conserva entre aventuras.</p>
    <div class="careers">${list}</div>
    <p class="record">Consulta tus misiones en el Gremio (J). Con el sello de una profesión puedes ascender desde Job 15 durante la aventura.</p>
    <div class="actions">${action('close','Volver a Prontera',true)}</div>`,true);
  for(const el of $('dialog').querySelectorAll('[data-model]')) {
    sprite(el.getContext('2d'),el.dataset.model,'idle7',0,el.width/2,el.height-8,el.height/105);
  }
}
function selectCharacter(id) {
  if(zone!=='town'||!baseJobs.includes(id)||!profile.unlocked.includes(id)) return;
  profile.selected=id;
  saveInventory();
  start('town');
  roster();
}
