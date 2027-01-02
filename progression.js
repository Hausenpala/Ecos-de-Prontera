'use strict';

const talents={
  reroll:{name:'Renovar',initial:2},
  banish:{name:'Excluir',initial:1},
  skip:{name:'Recuperar',initial:1}
};
const soulStats={
  hit:['Puntería',1,'HIT'],force:['Daño',.7],ward:['Resistencia elemental',.7],stride:['Movimiento',.5],
  haste:['Velocidad de ataque',.5],critical:['Daño crítico',1],fortune:['Botín',1.3],
  wisdom:['EXP Base y Job',1],reach:['Recogida',2.6]
};
const soulRank=(p,id,job=p.selected)=>p.clRanks?.[jobs[job]?.family]?.[id]||0;
const soulBonus=(p,id,job)=>soulRank(p,id,job)*soulStats[id][1]/(id==='hit'?1:100);
const talentLimit=id=>Object.hasOwn(soulStats,id)?10:4;
const talentIds=[...Object.keys(soulStats),...Object.keys(talents)];
function normalizeTalents(ranks,legacy=false){
  return Object.fromEntries(talentIds.map(id=>[id,clamp(Math.trunc(ranks?.[id])||0,0,legacy?(id==='hit'?10:soulStats[id]?20:3):talentLimit(id))]));
}
const clBudget=(p,job=p.selected)=>2*characterLevel(p,job);
function freeCL(p,job=p.selected){
  return clBudget(p,job)-talentIds.reduce((sum,id)=>sum+soulRank(p,id,job),0);
}
function buyTalent(id) {
  if(!atService('kafra')||dialog!=='upgrades'||!talentIds.includes(id))return;
  if(soulRank(profile,id)>=talentLimit(id)||freeCL(profile)<1)return;
  profile.clRanks[jobs[profile.selected].family][id]++;
  recalculate();
  saveInventory();
  updateCharacter();
  updateHUD();
  upgradesMenu(id);
}
function rankPrice(id,n){
  if(id==='hit')return 18+14*n;
  return Object.hasOwn(soulStats,id)?10+4*n:50*(n+1);
}
function talentPrice(p,id){return rankPrice(id,soulRank(p,id))}
// Unidades de décima de punto para redondear a favor del personaje sin errores binarios.
function migrateRanks(p,ranks,refund){
  const steps={hit:10,force:16,ward:16,stride:12,haste:12,critical:24,fortune:32,wisdom:24,reach:64};
  for(const [id,step] of Object.entries(steps)){
    const old=Math.min(8,ranks[id]);
    ranks[id]=Math.ceil(old*step/Math.round(10*soulStats[id][1]));
    let difference=15*old*(old+1);
    for(let n=0;n<ranks[id];n++)difference-=rankPrice(id,n);
    if(refund)p.soul+=Math.max(0,difference);
  }
}
function talentMenu(){
  const amount=n=>n.toLocaleString('es-CL',{maximumFractionDigits:2});
  return talentIds.map(id=>{
    const n=soulRank(profile,id),limit=talentLimit(id),max=n>=limit;
    const [name,step,unit='%']=soulStats[id]||[talents[id].name,1,''];
    const total=talents[id]?'×'+(talents[id].initial+n):'+'+amount(n*step)+' '+unit;
    const next=max?'Máximo':'+'+amount(step)+(unit?' '+unit:'')+' · 1 punto';
    return `<button class="secondary" data-talent="${id}" ${max||freeCL(profile)<1?'disabled':''}>
      <b>${name}</b><span>${total} · ${n}/${limit}</span><small>${next}</small></button>`;
  }).join('');
}
const resetDay=()=>new Date().toLocaleDateString('sv-SE');
function resetTalents(confirm){
  if(!atService('kafra')||dialog!=='upgrades'||profile.resetDay===resetDay()||profile.soul<5||clBudget(profile)===freeCL(profile))return;
  if(!confirm)return showDialog('upgrades',heading('Kafra','Redistribuir puntos')+'<p>Recuperas los puntos de esta familia. Una vez al día por cuenta.</p>'+action('resetCL','Pagar 5 fichas',true)+action('upgrades','Cancelar'));
  profile.clRanks[jobs[profile.selected].family]=normalizeTalents();
  profile.soul-=5;profile.resetDay=resetDay();recalculate();saveInventory();updateCharacter();updateHUD();upgradesMenu();
}
function upgradesMenu(focusId){
  if(!atService('kafra'))return;
  const scroll=focusId?$('dialog').scrollTop:0;
  showDialog('upgrades',`
    ${heading('Kafra · CL '+characterLevel(profile,profile.selected)+' / '+limits.character,'Mejoras de '+jobs[profile.selected].name)}
    <p class="record">Puntos disponibles · <b>${freeCL(profile)}</b> · 2 por nivel de personaje. Se comparten entre sus evoluciones.</p>
    <div class="talents"><div class="actions">${talentMenu()}</div></div>
    <button class="secondary" data-action="respec" ${profile.resetDay===resetDay()||profile.soul<5||freeCL(profile)===clBudget(profile)?'disabled':''}>${profile.resetDay===resetDay()?'Disponible mañana':'Redistribuir · 5 fichas · 1/día'}</button>
    <p class="record">HIT aumenta la precisión física. Botín mejora la caída de objetos y cartas. Las cargas de Renovar, Excluir y Recuperar se recuperan en cada aventura.</p>
    <div class="actions">${action('close','Volver a Kafra')}</div>`,true);
  if(focusId){
    $('dialog').scrollTop=scroll;
    $('dialog').querySelector('[data-talent="'+focusId+'"]')?.focus({preventScroll:true});
  }
}
function gachaMenu(){
  if(!atService('fair'))return;
  const pool=possibleJobs(profile);
  const paid=drawTable(profile),field=drawTable(profile,true);
  const percent=n=>n.toLocaleString('es-CL',{maximumFractionDigits:2})+' %';
  const labels={zeny:'Zeny',normal:'Equipo normal',rare:'Equipo raro',job:'Clase base',card:'Old Card Album'};
  showDialog('gacha',`
    ${heading('Lumi','Bazar de la Fortuna')}${albumButtons()}
    <p>Cada caja contiene un premio. Las piezas se guardan en la mochila y pueden repetirse.</p>
    <div class="summonLine"><div>${icon('kafraCoin')} <b>${profile.soul} fichas de Kafra</b></div>
      <button data-action="summon" class="primary" ${profile.soul<draws.price?'disabled':''}>Abrir · ${draws.price} fichas de Kafra</button>
    </div>
    <table class="gachaOdds"><thead><tr><th>Premio</th><th>Kafra</th><th>Campo</th></tr></thead><tbody>
      ${Object.entries(labels).map(([k,label])=>
        '<tr><td>'+label+'</td><td>'+percent(paid[k])+'</td><td>'+percent(field[k])+'</td></tr>').join('')}
    </tbody></table>
    <p class="record">${pool.length?'Clases posibles · '+pool.map(id=>jobs[id].name).join(', ')+'. Cada caja es independiente.':'Sin personajes pendientes en el sorteo. Su probabilidad pasa al equipo raro.'}</p>
    <details class="poolInfo"><summary>Ver todos los premios</summary>
      <p>Zeny en Kafra · ${draws.coins.map(zenyLabel).join(' / ')}<br>Zeny en campo · ${draws.fieldCoins.map(zenyLabel).join(' / ')}</p>
      ${Object.entries(drawGear).map(([k,list])=>'<p><b>'+labels[k]+'</b> · '+list.map(id=>equipment[id].name).join(' · ')+'</p>').join('')}
      <p>Novice requiere su misión. El álbum contiene una carta común global y se abre en Mochila → Cartas.</p>
    </details>
    <div class="actions">${action('close','Volver')}</div>`);
}
function initRoster(p) {
  // El guardado compartido otorgaba los mismos rangos a cada familia, incluso las pendientes.
  const legacyTalents=p.talents;
  delete p.talents;
  let sharedRefunded=false;
  const builds={};
  p.characters ||= {};
  for(const family of baseJobs){
    const xp=p.characters[family]?.xp,ownedRanks=p.characters[family]?.talents;
    p.characters[family]={xp:Number.isSafeInteger(xp)?clamp(xp,0,legacyCharacterXP(100)):0,
      look:normalizeLook(p.characters[family]?.look),
      talents:normalizeTalents(ownedRanks??legacyTalents,true)};
    // Mantener intactas las compras antiguas en characters[].talents hasta la devolución en producción.
    const ranks=normalizeTalents(p.clRanks?.[family]);
    builds[family]=Object.values(ranks).reduce((a,b)=>a+b,0)<=clBudget(p,family)?ranks:normalizeTalents();
    if(p.talentVersion!==2){
      const shared=!!legacyTalents&&!ownedRanks;
      migrateRanks(p,p.characters[family].talents,!shared||!sharedRefunded);
      if(shared)sharedRefunded=true;
    }
  }
  p.clRanks=builds;
  p.pointsPerCL=2;
  p.talentVersion=2;
  const peaks=p.jobPeak;
  p.jobPeak={};
  for(const id of Object.keys(jobs)){
    if(Number.isInteger(peaks?.[id]))p.jobPeak[id]=clamp(peaks[id],1,Math.max(35,jobLimit(id)));
  }
  // Migración única al antiguo valor de canje. Las cajas ya no acumulan garantía.
  if(Number.isSafeInteger(p.vouchers)&&p.vouchers>0)p.soul+=65*p.vouchers;
  delete p.vouchers;
  delete p.misses;
  // Conservar misiones ya ganadas en la versión anterior, incluso antes de reclamarlas.
  p.baseProgress=Object.fromEntries(Object.entries(baseQuests).map(([id,q])=>{
    const count=Math.trunc(p.baseProgress?.[id])||0;
    const completed=!p.questVersion&&count>=q.priorGoal;
    return [id,completed?q.goal:clamp(count,0,q.goal)];
  }));
  p.hatKills=Object.fromEntries(Object.entries(huntGoals).map(([kind,max])=>
    [kind,clamp(Math.trunc(p.hatKills?.[kind])||0,0,max)]));
  p.questVersion=2;
  const owned = new Set(['sword','knight']);
  for (const id of p.unlocked||[]) {
    if (!Object.hasOwn(jobs,id)) continue;
    for(let k=id;k;k=jobs[k].from) owned.add(k);
  }
  p.unlocked=[...owned];
  p.selected = owned.has(p.selected) ? jobs[p.selected].family : 'sword';
  p.initialStats ||= {};
  ensureEquipment(p);
  initCards(p);
  initJournal(p);
  initPassport(p);
  p.version=2;
  return p;
}
function possibleJobs(p) {
  // Una clase lista para reclamar en el Gremio ya está ganada.
  return baseMissionIds.filter(id=>id!=='novice'&&!p.unlocked.includes(id)&&(p.baseProgress?.[id]||0)<baseQuests[id].goal);
}
function drawTable(p,free=false) {
  const weights = {...(free?draws.field:draws.weights)};
  if (!possibleJobs(p).length) {
    weights.rare += weights.job;
    weights.job=0;
  }
  return weights;
}
function rollDraw(p,free,random=Math.random,route='campo') {
  const pick=list=>list[Math.floor(random()*list.length)];
  let roll=Math.floor(random()*10000);
  const pool=possibleJobs(p);
  // Los límites enteros en centésimas de porcentaje evitan errores en los premios raros.
  const table=drawTable(p,free);
  const kind=Object.keys(table).find(key=>(roll-=Math.round(table[key]*100))<0);
  if(kind==='zeny')return {kind,zeny:pick(free?draws.fieldCoins:draws.coins),icon:'zenybag'};
  if(kind==='job')return {kind,id:pick(pool),icon:'kafraCoin'};
  if(kind==='card')return {kind,icon:'oca'};
  const id=pick(drawGear[kind]);
  return {kind,id,icon:gearIcon({id}),quality:free?rollQuality(route,run?.sector??0,'chest',random):1};
}
function grantDraw(p,prize,origin){
  const {kind,id,zeny}=prize;
  if(kind==='zeny'){
    p.zeny+=zeny;
    return {kind,zeny,icon:'zenybag',label:zenyLabel(zeny),tag:'Zeny añadido a tu saldo'};
  }
  if (kind==='job') {
    p.unlocked.push(id);
    ensureEquipment(p);
    return {kind,id,label:jobs[id].name,tag:'Clase base desbloqueada'};
  }
  if (kind==='card') {
    p.passport.oca++;
    return {kind,icon:'oca',label:albumNames.oca,tag:'Ábrelo en Mochila → Cartas'};
  }
  const uid=storeEquipment(p,id,origin,{quality:prize.quality});
  const model=equipment[id];
  return {kind,id,uid,icon:gearIcon(p.gear[uid]),label:model.name,
    tag:(model.rare?'Equipo raro':'Equipo normal')+' · CL '+model.min+' · '+gearJobs(id)+
      '<br>Calidad '+qualities[p.gear[uid].quality]+' · '+gearBonuses(pieceStats(p.gear[uid]))};
}
function awardDraw(p,free=false,random=Math.random,route='campo'){
  if(!free&&p.soul<draws.price)return null;
  const prize=rollDraw(p,free,random,route);
  if(!free)p.soul-=draws.price;
  return grantDraw(p,prize,free?route:'kafra');
}
function revealDraw() {
  if(!atService('fair')||!['gacha','draw'].includes(dialog))return;
  const reward=awardDraw(profile);
  if(!reward)return;
  saveInventory();
  updateCharacter();
  play('warp',.14);
  const character=reward.kind==='job';
  const info=character?'Ya puedes elegir esta clase en Prontera.':'';
  showDialog('draw',`
    ${heading('Lumi','Bazar de la Fortuna')}${albumButtons()}
    <div class="reveal ${reward.kind}">
      <div class="burst"></div>
      <div class="lid">${icon('kafraCoin')}</div>
      <div class="prize">${character?'<canvas width="112" height="116"></canvas>':icon(reward.icon)}</div>
    </div>
    <div class="prizeText"><b>${reward.label}</b><p>${reward.tag}<br>${info}</p></div>
    <div class="results">Saldo · ${zenyLabel(profile.zeny)} · ${profile.soul} fichas de Kafra</div>
    <div class="actions">${action('gacha','Volver al bazar')+
      (profile.soul>=draws.price?action('summon','Otra caja · '+draws.price,true):'')}</div>`);
  if (character) sprite($('dialog').querySelector('canvas').getContext('2d'),reward.id,'idle7',0,56,105,1.06);
  const panel=$('dialog').querySelector('.prize');
  panel.addEventListener('animationstart',()=>play(character||reward.kind==='rare'||reward.kind==='card'?'st_job_level_up':'levelup',.18),{once:true});
}
function promotionOptions(job,unit=hero) {
  return heirs(job).map(to=>{
    const step=gates[to],owned=profile.unlocked.includes(to);
    const windows=jobs[job].windows;
    const atCap=unit.jobLevel===jobLimit(job);
    const available=windows.includes(unit.jobLevel)&&(unit.delayPromotion!==unit.jobLevel||atCap);
    const ready=owned&&available;
    const next=windows.find(n=>n>unit.jobLevel);
    const weapon=gearInfo(profile,activeGear(profile,to).weapon);
    const required=guildQuests[to]?.weapon||guildQuests[jobs[to].from]?.weapon;
    const hint=required&&['instrument','whip'].includes(equipment[required].type)&&weapon?.type!==equipment[required].type
      ?' · Falta '+(equipment[required].type==='whip'?'látigo':'instrumento')+' para la técnica de firma':'';
    const text='Job '+unit.jobLevel+'/'+(available?unit.jobLevel:next??step.job)+(owned&&weapon?' · '+weapon.name:'')+(owned?hint:'');
    return {...step,to,owned,ready,text};
  });
}
function deferPromotion(){
  if(dialog!=='promotion'||hero.job==='novice')return;
  hero.delayPromotion=hero.jobLevel;
  closeDialog();
  progress();
}
function showPromotion() {
  const choices=promotionOptions(hero.job).filter(step=>step.ready);
  if (zone!=='field' || hero.offers || !choices.length) return;
  const next=jobs[hero.job].windows.find(n=>n>hero.jobLevel),required=hero.job==='novice';
  showDialog('promotion',`
    ${heading(jobs[hero.job].name+' · Job '+hero.jobLevel,'Cambio de oficio')}
    ${choices.length>1?'<p>Elige una rama para esta aventura. En la próxima podrás probar otra.</p>':''}
    <div class="promotions">${choices.map(step=>`<section><div class="evolvePair"><canvas data-model="${hero.job}" width="106" height="120"></canvas>→<canvas data-model="${step.to}" width="106" height="120"></canvas></div>
      <div class="results">${jobs[step.to].style}<br>${step.text}</div>
      <div class="actions"><button class="primary" data-action="promote" data-to="${step.to}">Ser ${jobs[step.to].name}</button></div></section>`).join('')}</div>
    <p>Conservas Base, atributos y habilidades. Job vuelve a 1. Aprendes la técnica de firma sin gastar puntos.</p>
    ${choices.some(step=>jobs[step.to].aura)?'<p>♫ Las ramas musicales también reciben un aura. Te sigue y consume SP cada 3 s. Puedes apagarla en K o en la barra.</p>':''}
    ${required?'':`<div class="promotionHint">${next?'Si continúas, podrás cambiar en Job '+next+'.':'Job máximo · Puedes cambiar luego desde K.'}</div>
      <div class="actions">${action('later',next?'Seguir hasta Job '+next:'Más adelante')}</div>`}`,choices.length>1);
  $('dialog').querySelectorAll('canvas').forEach(el=>sprite(el.getContext('2d'),el.dataset.model,'idle7',0,53,108,1.09));
}
function promote(destination) {
  const choices=promotionOptions(hero.job).filter(step=>step.ready);
  const step=destination ? choices.find(choice=>choice.to===destination) : choices.length===1 && choices[0];
  if (zone!=='field'||dialog!=='promotion'||hero.offers||!step) return;
  hero.job=step.to;
  hero.delayPromotion=false;
  cancelCharge('change');hero.attack=hero.skillPose=null;
  run.stepAt=routeTime();
  hero.pastJob=(hero.pastJob||0)+hero.jobLevel-1;
  hero.jobLevel=1;
  hero.jobXp=0;
  run.jobFraction=0;
  grantSignature();
  hero.invincible=.85;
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
    const seal=to=>{
      const open=profile.unlocked.includes(to);
      return `<div class="seal ${open?'available':''}">
        <canvas data-model="${to}" width="50" height="74"></canvas>
        <span><b>${jobs[to].name}</b><small>${open?'Job '+gates[to].job:questState(profile,to).ready?'Entregar a Boya':'Job Changer'}</small></span></div>`;
    };
    const paths=heirs(id).map(branch=>
      `<div class="careerPath">${[branch,...descendants(branch)].map(seal).join('')}</div>`);
    return `<div class="career"><button data-character="${id}" aria-pressed="${id===profile.selected}" ${owned?'':'disabled'}>
      <canvas data-model="${id}" width="54" height="82"></canvas>
      <span><b>${job.name}</b><small>${id==='novice'?'Difícil · ':''}${owned?'CL '+characterLevel(profile,id):questState(profile,id).ready?'Reclamar con Boya':'Job Changer'}</small></span>
    </button><div class="branches">${paths.join('')}</div></div>`;
  }).join('');
  showDialog('roster',`
    ${heading(townMap.name+' · '+profile.unlocked.length+' / '+Object.keys(jobs).length,'Personajes')}
    <p class="record">${careerText(profile,profile.selected)} · Elige tu clase inicial. El nivel de personaje (CL) se conserva entre aventuras.</p>
    <div class="careers">${list}</div>
    <p class="record">Cambia tu aspecto con ${resident('stylist').name}. Consulta tus misiones con ${resident('guild').name} en Job Changer. Con el sello, Novice asciende en Job 10. Super Novice asciende en Job 40. Primera profesión en 15 o 20. Segunda en 15, 20 o 25.</p>
    <div class="actions">${action('close','Volver a Prontera',true)}</div>`,true);
  for(const el of $('dialog').querySelectorAll('[data-model]')) {
    sprite(el.getContext('2d'),el.dataset.model,'idle7',0,el.width/2,el.height-8,el.height/105);
  }
}
function selectCharacter(id) {
  if(zone!=='town'||!baseJobs.includes(id)||!profile.unlocked.includes(id)) return;
  const fromGuild=dialog==='guild';
  if(fromGuild&&!atService('guild'))return;
  profile.selected=id;
  saveInventory();
  start('town');
  if(fromGuild)return guildMenu('Personaje activo · '+jobs[id].name);
  roster();
}
