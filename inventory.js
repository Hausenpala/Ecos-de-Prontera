'use strict';

const bagTabs = {
  all:'Todo', gear:'Equipo', misc:'Varios', cards:'Cartas'
};
const storageTabs={storage:'Todo',weapons:'Armas',armor:'Armadura',wear:'Accesorios',metals:'Minerales',materials:'Varios'};
const inStorage=tab=>Object.hasOwn(storageTabs,tab);
function storageType(slot,p=profile){
  if(slot.kind==='supply')return ['iron','ore','elunium','phracon','emveretarcon'].includes(slot.id)?'metals':'materials';
  const place=equipment[p.gear[slot.id].id].place;
  return place==='weapon'?'weapons':['ring',...headPlaces,'cloak'].includes(place)?'wear':'armor';
}
const bagOutfit=()=>zone==='field'?activeGear(profile,hero.job):outfit(profile,hero.job);
let bagTab = 'all';
let selectedSlot = 0;
const lootLevel=item=>item.itemLevel||Math.max(1,equipment[item.id].min);
let maxItemLevel=0;
let bagOrder='smart',bagQuery='',usableOnly=false;
const filterEquipment=tab=>tab==='all'||tab==='gear';
const usableView=tab=>usableOnly&&filterEquipment(tab);
const blockedBatch=tab=>!!bagQuery||usableView(tab);
const bagOrders={smart:'Inteligente',recent:'Obtenido ↓',level:'Nivel de objeto ↓',name:'Nombre',count:'Cantidad',type:'Tipo'};
const bagNames=new Intl.Collator('es',{numeric:true,sensitivity:'base'});
const bagText=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
function materialUses(p){
  const uses={};
  const add=(cost,label)=>{
    for(const key of Object.keys(cost))if(key!=='zeny')(uses[key]??=[]).push(label);
  };
  for(const [id,quest] of Object.entries(guildQuests))
    if(!p.unlocked.includes(id)&&p.unlocked.includes(jobs[id].from))add(quest.items,jobs[id].name);
  for(const [id,cost] of Object.entries(hatRecipes))if(!hasModel(p,id))add(cost,equipment[id].name);
  return uses;
}
// Solo reordena la vista. Los UID, los conjuntos y el almacén se mantienen.
function sortItems(slots,p,job,order,query=''){
  const needle=bagText(query),level=gearLevel(p,job),places=Object.keys(gearSlots);
  const uses=(order==='smart'||needle)&&slots.some(s=>s.kind==='supply')?materialUses(p):{};
  const rows=slots.map(slot=>{
    const item=slot.kind==='gear'||slot.kind==='storedGear'?p.gear[slot.id]:null;
    const info=item&&equipment[item.id];
    const name=info?.name||slot.name;
    const group=info?places.indexOf(info.place):slot.kind==='card'?20:30;
    let priority;
    if(info){
      const now=slot.compatible&&fitsJob(info,job)&&info.min<=level;
      priority=slot.active?0:now?1:slot.compatible?2:7;
    }else if(slot.kind==='card')priority=3;
    else priority=uses[slot.id]?4:['iron','ore','elunium','phracon','emveretarcon'].includes(slot.id)?5:6;
    const recent=(item?item.obtained:p.obtained?.[slot.kind+'_'+slot.id])||0;
    return {slot,name,group,priority,recent,level:item?lootLevel(item):0,qty:item?1:slot.count,rare:Number(!!info?.rare),
      grade:item?.quality||0,plus:item?.plus||0,socket:Number(!!item?.slot),
      tags:!needle?'':info?modelText(item)+' '+gearSlots[info.place]+' '+gearJobs(info.id)+' '+pieceLabel(item):(uses[slot.id]||[]).join(' ')};
  }).filter(row=>!needle||bagText(row.name+' '+row.tags).includes(needle));
  return rows.sort((a,b)=>{
    if(order==='level'&&a.level!==b.level)return b.level-a.level;
    if(order==='recent'&&a.recent!==b.recent)return b.recent-a.recent;
    if(order==='refine'&&a.plus!==b.plus)return b.plus-a.plus;
    if(order==='count'&&a.qty!==b.qty)return b.qty-a.qty;
    if(order==='smart'&&a.priority!==b.priority)return a.priority-b.priority;
    if(order==='type'||order==='smart'){
      if(a.group!==b.group)return a.group-b.group;
      if(a.rare!==b.rare)return b.rare-a.rare;
    }
    return bagNames.compare(a.name,b.name)||b.grade-a.grade||b.plus-a.plus||b.socket-a.socket;
  }).map(row=>row.slot);
}
let smithUid = '',smithOrder='smart',smithUsable=false;
const smithOrders={smart:'Inteligente',recent:'Obtenido ↓',level:'Nivel de objeto ↓',type:'Tipo',refine:'Refinado',name:'Nombre'};
const zenyLabel = amount => amount.toLocaleString('es-CL')+' z';

function gearSlotsInBag(stored=false,includeWorn=false) {
  const selected = Object.values(bagOutfit());
  return Object.entries(profile.gear)
    .filter(([uid,item])=>item && !!item.stored===stored && Object.hasOwn(equipment,item.id) &&
      (stored||includeWorn||!item.owner&&!selected.includes(uid)))
    .map(([id,item])=>({
      id,kind:stored?'storedGear':'gear',count:'+'+item.plus,icon:gearIcon(item),name:itemLabel(id),active:selected.includes(id),
      compatible:reserveFits(id,jobs[hero.job].family)&&fitsJob(equipment[item.id],planJob(equipment[item.id]))&&(!item.owner||item.owner===jobs[hero.job].family)
    }))
    .sort((a,b)=>Number(b.compatible)-Number(a.compatible));
}
function inventorySlots(tab,query=bagQuery) {
  const slots = [],stored=inStorage(tab);
  if (tab==='all' || tab==='misc' || stored) {
    const stock = stored ? profile.storage : profile;
    for (const id of Object.keys(supplies)) {
      const count=stock[id]||0;
      if(count>0)slots.push({id,kind:'supply',name:supplies[id].name,icon:id,count});
    }
  }
  if (tab==='all' || tab==='gear' || stored) slots.push(...gearSlotsInBag(stored));
  if (tab==='all' || tab==='cards') {
    for (const [id,mob] of Object.entries(monsters)) {
      if(profile.cards[id])slots.push({id,kind:'card',icon:'card',name:'Carta de '+mob.name,count:'+'+cardRank(profile,id)});
    }
  }
  const visible=usableView(tab)?slots.filter(s=>s.kind==='gear'&&usableNow(s.id)):
    stored&&tab!=='storage'?slots.filter(s=>storageType(s)===tab):slots;
  const filtered=tab==='gear'&&zone==='town'&&maxItemLevel?visible.filter(s=>lootLevel(profile.gear[s.id])<=maxItemLevel):visible;
  return sortItems(filtered,profile,hero.job,bagOrder,query);
}
function gearButton(op,label,uid='',extra='',disabled=false) {
  return `<button data-gear-action="${op}" data-uid="${uid}" ${extra} ${disabled?'disabled':''}>${label}</button>`;
}
function supplyButton(op,label,quantity,disabled=false) {
  return `<button data-supply="${op}" data-count="${quantity}" ${disabled?'disabled':''}>${label}</button>`;
}
function bagGrid(slots,selected,smith=false) {
  const grid = Array.from({length:Math.max(24,slots.length)},(_,i)=>{
    const slot = slots[i];
    if (!slot) return '<span class="emptySlot"></span>';
    const gear = slot.kind==='gear';
    const piece=gear||slot.kind==='storedGear';
    const badge=piece?(profile.gear[slot.id].plus?'+'+profile.gear[slot.id].plus:''):slot.count;
    const drag = gear ? `draggable="true" data-uid="${slot.id}"` : '';
    const attrs = smith ? 'data-gear-action="smith"' : `data-slot="${i}"`;
    const active = slot.active ? '<i>E</i>' : '';
    const rare=piece&&equipment[profile.gear[slot.id].id].rare;
    const it=piece&&profile.gear[slot.id];
    const quality=it?`<span class="gearQuality" aria-hidden="true">${['','I','II','III','IV'][it.quality||1]}${it.affix?' ◆':''}</span>${(smith?smithOrder:bagOrder)==='level'?`<small class="itemLv">${lootLevel(it)}</small>`:''}`:'';
    const title = (rare?'Raro · ':'')+slot.name+(it?' · Nv. objeto '+lootLevel(it)+' · '+(regions[it.origin]?.origin||'Prontera')+' · '+modelText(it)+' · '+pieceLabel(it):'')+(slot.active?' · En tu conjunto':'')+(gear?' · '+gearJobs(profile.gear[slot.id].id):'');
    return `<button title="${title}" aria-label="${title}" ${attrs} ${drag} aria-pressed="${i===selected}"
      class="${rare?'rarePiece ':''}${slot.compatible===false && !smith?'otherJob':''}">${icon(slot.icon)}${active}${quality}<b>${badge}</b></button>`;
  }).join('');
  return `<div class="slots" data-drop="bag" aria-label="Objetos">${grid}</div>`;
}
function gearBonuses(bonus) {
  const values = {attack:'ATQ',hp:'HP',sp:'SP',def:'DEF',mdef:'MDEF',crit:'CRIT',flee:'FLEE',pickup:'radio de recogida'};
  const labels = [];
  for (const [key,name] of Object.entries(values)) if (bonus[key]) labels.push('+'+Number(bonus[key].toFixed(2))+' '+name);
  for (const [key,n] of Object.entries(bonus.stats)) if (n) labels.push('+'+Number(n.toFixed(2))+' '+attributes[key].name);
  return labels.join(' · ') || 'Sin atributos base';
}
function activeEffects(traits){
  const rows=Object.entries(traits).filter(([id,n])=>traitLabels[id]&&n>0)
    .map(([id,n])=>`<div>${describeEffects({[id]:n})}</div>`);
  return rows.length?`<details><summary>Efectos activos (${rows.length})</summary>${rows.join('')}</details>`:'';
}
function pieceType(info) {
  if (!info.weapon) return info.place==='ring' ? 'Accesorio' : occupies(info).map(k=>gearSlots[k]).join(' + ');
  const melee=meleeProfiles[info.type],hands=twoHanded(info)?'2 manos':'1 mano';
  const pace=melee?.delay<1?'rápido':melee?.delay>1?'lento':'normal';
  return (melee?.name||'Arma')+' Nv. '+info.weapon+' · '+hands+(melee?' · '+melee.reach+' px · Ritmo '+pace:'');
}
function placeFor(uid) {
  const info = gearInfo(profile,uid), set = bagOutfit();
  if (info.place==='ring' && set.ring && set.ring!==uid) return 'ring2';
  return info.place;
}
function plannedBranches(info){
  if(zone==='field'||fitsJob(info,hero.job))return [];
  return (info.requires?.lineages||[info.job]).filter(id=>jobs[id]?.family===hero.job);
}
function planJob(info,uid){
  if(zone==='field')return hero.job;
  // Una reserva antigua se puede retirar aunque hoy la pieza sirva a toda la familia.
  if(uid&&profile.gear[uid]?.owner===hero.job){
    const equipped=[hero.job,...descendants(hero.job)].find(id=>Object.values(profile.loadouts[id]||{}).includes(uid));
    if(equipped)return equipped;
  }
  const choices=plannedBranches(info);
  return choices.find(id=>profile.unlocked.includes(id))||choices[0]||hero.job;
}
function equipBlock(uid) {
  const info = gearInfo(profile,uid), set = bagOutfit();
  if(!info)return 'La pieza no está en tu mochila.';
  if(zone==='field'&&info.min>gearLevel(profile,hero.job))return 'Requiere CL '+info.min+' al iniciar la aventura.';
  if (!fitsJob(info,planJob(info))) return 'Tu oficio no puede usar esta pieza.';
  if(!reserveFits(uid,jobs[hero.job].family))return 'Reserva de '+jobs[reserveOwners[uid]].name+'.';
  const owner=profile.gear[uid].owner;
  if(owner && owner!==jobs[hero.job].family)return 'Para transferir, retírala primero con '+jobs[owner].name+'.';
  if(!profile.unlocked.includes(planJob(info)))return 'Falta el sello de '+jobs[planJob(info)].name+'.';
  if (info.place==='shield' && twoHanded(gearInfo(profile,set.weapon))) return 'Primero retira el arma de dos manos.';
  return '';
}
function usableNow(uid){
  const info=gearInfo(profile,uid);
  return !!info&&fitsJob(info,hero.job)&&info.min<=gearLevel(profile,hero.job)&&!equipBlock(uid);
}
function pieceDetails(uid,selling) {
  const item = profile.gear[uid], info = equipment[item.id];
  const set = bagOutfit();
  const selected = Object.values(zone==='field'?set:profile.loadouts[planJob(info,uid)]||{}).includes(uid);
  const owners = Object.keys(profile.loadouts).filter(job=>job!==hero.job && profile.unlocked.includes(job) &&
    Object.values(profile.loadouts[job]).includes(uid)).map(job=>jobs[job].name);
  const blocked = equipBlock(uid);
  const pending = info.min>gearLevel(profile,hero.job);
  const price = gearPrice(profile,uid);
  const place=Object.keys(gearSlots).find(k=>activeGear(profile,hero.job)[k]===uid);
  const card=place&&activeCard(profile,hero.job,place);
  const socket=card?'Carta de '+monsters[card].name+' · '+cardEffect(card):item.slot?'Ranura abierta':'Sin ranura';
  const controls = [];
  let note = '';
  if (selling && price) {
    note = '¿Vender esta pieza y sus mejoras por '+zenyLabel(price)+'?';
    controls.push(gearButton('sell','Confirmar venta',uid),gearButton('inspect','Cancelar',uid));
  } else {
    if(selected&&zone==='field'&&!lineage(hero.job).some(j=>Object.values(profile.loadouts[j]||{}).includes(uid))){
      note='Equipo inicial en uso por una reserva de CL superior. Puedes sustituirlo por otra pieza.';
    }else if (selected) {
      controls.push(gearButton('remove',pending?'Cancelar reserva':'Desequipar',uid));
      if (pending) note = 'Disponible desde CL '+info.min+' al comenzar una aventura.';
    } else if(zone==='town'&&item.owner&&item.owner!==hero.job&&!Object.hasOwn(reserveOwners,uid)&&
        info.place==='weapon'&&profile.loadouts[item.owner]?.weapon===uid&&fitsJob(info,hero.job)){
      note=jobs[item.owner].name+' volverá a usar su arma inicial.'+(pending?' Reserva para CL '+info.min+'.':'');
      controls.push(gearButton('share','Mover de '+jobs[item.owner].name+' a '+jobs[hero.job].name,uid,`data-from="${item.owner}"`));
    } else if (blocked) note = blocked;
    else {
      const label = planJob(info)!==hero.job?'Reservar para '+jobs[planJob(info)].name:pending ? 'Reservar para CL '+info.min : 'Equipar';
      const branches=plannedBranches(info).filter(id=>profile.unlocked.includes(id));
      if(branches.length>1){
        for(const id of branches)controls.push(gearButton('equip','Reservar para '+jobs[id].name,uid,`data-tier="${id}"`));
      }else if (info.place==='ring' && set.ring && set.ring2) {
        for (const place of ['ring','ring2']) controls.push(gearButton('equip',label+' '+(place==='ring'?'I':'II'),uid,`data-place="${place}"`));
      } else controls.push(gearButton('equip',label,uid));
      if (twoHanded(info) && set.shield) note = 'Al equiparla se retira el escudo.';
    }
    if (zone==='town') {
      if(withKafra&&price)controls.push(supplyButton('storePiece','Guardar en Kafra',1));
      if (protectedWeapon(uid))note ||= 'Arma inicial · No se vende.';
      if (price) controls.push(gearButton('askSale','Vender · '+zenyLabel(price),uid));
    }
    if (zone==='town'&&owners.length) note += ' En uso por '+owners.join(', ')+'.';
  }
  return `<p>${info.rare?'<strong class="rareLabel">★ Raro</strong> · ':''}${pieceType(info)}${['weapon','body'].includes(info.place)?' · '+elements[pieceElement(item,card)]:''} · <small title="Nivel de objeto">iLv ${lootLevel(item)}</small> · CL ${info.min} · ${gearJobs(item.id)}</p>
    <p class="gearBonus">${gearBonuses(pieceStats(item))}</p>
    ${equipmentComparison(item,place||placeFor(uid))}<p>${socket}</p>
    ${note?`<p class="gearNote">${note}</p>`:''}<div class="itemActions">${controls.join('')}</div>`;
}
function slotDetails(slot,selling=false) {
  const town = zone==='town';
  if (!slot) {
    if(inStorage(bagTab)&&!bagQuery)return '<p>No hay objetos guardados en esta categoría.</p>';
    if(bagQuery)return '<p>Sin coincidencias en esta pestaña.</p>';
    if(usableView(bagTab))return '<p>No hay equipo usable ahora. Desmarca Usable para ver todas las piezas.</p>';
    const messages = {
      cards:'Cada monstruo puede dejar su carta. Elige una posición en Cartas para asignarla.',
      misc:'Reúne minerales para el herrero o vende materiales en la plaza.'
    };
    return `<p>${messages[bagTab]||'Los objetos que recojas durante la aventura aparecerán aquí.'}</p>`;
  }
  const title = `<div class="slotTitle">${icon(slot.icon)}<b>${slot.name}</b></div>`;
  if(slot.kind==='storedGear'){
    const item=profile.gear[slot.id],info=equipment[item.id];
    return title+'<p>'+pieceType(info)+' · iLv '+lootLevel(item)+' · CL '+info.min+' · '+gearJobs(item.id)+'</p><p>'+
      gearBonuses(pieceStats(item))+'</p>'+equipmentComparison(item,info.place)+supplyButton('retrieve','Retirar de Kafra',1);
  }
  if (slot.kind==='gear') return title+pieceDetails(slot.id,selling);
  if (slot.kind==='card') {
    const owner=cardOwner(profile,slot.id);
    return title+'<p>'+cardPosition(slot.id)+' · '+cardEffect(slot.id)+'</p><p>'+
      (owner?'Asignada a '+jobs[owner.family].name+' · '+gearSlots[owner.place]:'Sin asignar')+'</p>'+
      '<button class="secondary" data-tab="cards" data-browse="'+slot.id+'">Ver posiciones</button>';
  }
  const {id,count} = slot;
  const item = supplies[id];
  const stored = inStorage(bagTab);
  let controls = '';
  if (town && stored) {
    if(count>1)controls+=supplyButton('withdraw','Retirar 1',1);
    controls+=supplyButton('withdraw','Retirar todo ×'+count,count);
  } else if (town) {
    controls = supplyButton('sell','Vender 1 · '+zenyLabel(item.price),1);
    if (count>1) controls += supplyButton('sell','Vender '+count+' · '+zenyLabel(item.price*count),count);
    if(withKafra && count>1)controls+=supplyButton('deposit','Guardar 1',1);
    if(withKafra)controls+=supplyButton('deposit','Guardar en Kafra ×'+count,count);
  }
  const uses=materialUses(profile)[id]||[];
  for(const {q} of activeOrders(profile))if(q.type==='item'&&q.target===id)uses.push(q.title);
  return title+`<p>${action('album','Bestiario')}</p>
    ${uses.length?'<p>Para '+uses.join(' · ')+'</p>':''}
    <p>${stored?'En el almacén':'En tu mochila'} · ${count}</p>
    <div class="itemActions">${controls||'Gestiona tus objetos en Prontera.'}</div>`;
}
const dollRows=['head','headMid','headBottom','body','weapon','shield','cloak','feet','ring','ring2'];
function mannequin(slot,inspected) {
  const set = bagOutfit();
  const selected = slot?.kind==='gear' && gearInfo(profile,slot.id);
  const cells = dollRows.map(place=>{
    const title=gearSlots[place],uid=set[place]||occupying(profile,set,place),item=profile.gear[uid];
    const pending=item&&equipment[item.id].min>gearLevel(profile,hero.job);
    const accepts=!uid&&selected&&matchesPlace(selected,place)&&!equipBlock(slot.id);
    const hint=item?itemLabel(uid)+' · '+pieceType(equipment[item.id])+' · '+modelText(item):'Vacío';
    const drag=item?`draggable="true" data-uid="${uid}"`:'';
    const label=item?(item.plus?'+'+item.plus+' ':'')+equipment[item.id].name+(item.affix?' ◆':'')+(pending?' · CL '+equipment[item.id].min:''):title;
    return `<button data-drop="${place}" data-gear-action="place" data-place="${place}" ${drag}
      title="${title} · ${hint}" aria-label="${title} · ${hint}" aria-pressed="${!!uid&&uid===inspected}" class="${accepts?'accepts':''} ${pending?'planned':''}">
      <span class="${item?'partName':'partLabel'}">${label}</span>${item?icon(gearIcon(item)):'<strong>+</strong>'}</button>`;
  }).join('');
  const worn=new Set(Object.values(set));
  const others=zone==='town'?Object.entries(profile.gear).filter(([uid,item])=>item?.owner&&!worn.has(uid)&&gearInfo(profile,uid))
    .map(([uid,item])=>gearButton('inspect',jobs[item.owner].name+' · '+itemLabel(uid),uid)).join(''):'';
  const bonus = gearModifiers(profile,hero.job,hero.level);
  const base = activeGear(profile,hero.job,hero.level);
  const fallback = Object.entries(base).filter(([place,id])=>set[place]!==id).map(([,id])=>itemLabel(id));
  return `<section class="equipWindow">
    <h2>Equipo · ${jobs[hero.job].name}<span>CL ${gearLevel(profile,hero.job)}</span></h2>
    <div class="paperDoll"><div class="gearAvatar" data-drop="auto"><canvas width="130" height="166"></canvas></div>${cells}</div>
    <div class="gearSummary"><b>Bonificación activa</b>
      <p>${gearBonuses(bonus)}</p>
      ${activeEffects(bonus.traits)}
      ${fallback.length?`<p>En uso hasta alcanzar el nivel requerido · ${fallback.join(', ')}</p>`:''}</div>
    ${others?`<details class="otherSets"><summary>Otros conjuntos y reservas</summary><div class="itemActions">${others}</div></details>`:''}
    <small class="gearHelp">iLv · nivel de objeto &nbsp; CL · nivel requerido &nbsp; ◆ afijo</small>
    </section>`;
}
function bagTitle(image,title) {
  return `<div class="bagTitle">${icon(image)}<h1 id="heading">${title}</h1>
    <button data-action="close" aria-label="Cerrar">×</button></div>
    <div class="capacity"><b>${image==='pack'&&inStorage(bagTab)?'Almacén sin límite':'Mochila sin límite'}</b><b>${zenyLabel(profile.zeny)} · Zeny</b></div>`;
}
function renderInventory(mode,html,selected) {
  const reuse = dialog===mode;
  const old = $('dialog');
  const scroll = reuse ? old.scrollTop : 0;
  const gridScroll = reuse ? old.querySelector('.slots')?.scrollTop : 0;
  showDialog(mode,`<div class="gearWindow">${html}</div>`,true);
  const grid = old.querySelector('.slots');
  grid.scrollTop = gridScroll || 0;
  old.scrollTop = scroll;
  const button = grid.querySelector('[aria-pressed=true]');
  if (button) {
    button.focus({preventScroll:true});
    if (selected===0) grid.scrollTop = 0;
    else {
      const rect = button.getBoundingClientRect(), bounds = grid.getBoundingClientRect();
      if (rect.top<bounds.top || rect.bottom>bounds.bottom) grid.scrollTop += rect.top-bounds.top-6;
    }
  }
  bindGearDrag(old.querySelector('.gearWindow'));
}
let withKafra=false;
function openBag(tab='all',index=0,message='',selling=false,inspected='') {
  const stored=inStorage(tab);
  if(!['bag','catalog','album'].includes(dialog))withKafra=dialog==='kafra'&&atService('kafra');
  if(stored?!withKafra||!atService('kafra'):!Object.hasOwn(bagTabs,tab))return;
  if(tab!==bagTab||!['bag','catalog','album'].includes(dialog))bagQuery='';
  bagTab = tab;
  if(tab==='cards')return cardDesk();
  const slots = inventorySlots(tab);
  const worn=inspected&&gearInfo(profile,inspected);
  selectedSlot = worn?-1:Math.max(0,Math.min(index,slots.length-1));
  const focus=worn?{kind:'gear',id:inspected,icon:gearIcon(profile.gear[inspected]),name:itemLabel(inspected)}:slots[selectedSlot];
  const buttons = Object.entries(stored?storageTabs:bagTabs).map(([id,label])=>
    `<button data-tab="${id}" aria-pressed="${id===tab}">${label}</button>`).join('');
  let quick='';
  if(withKafra){
    if(stored)quick=supplyButton('retrieveAll',tab==='storage'?'Retirar todo':'Retirar categoría',1,!slots.length||!!bagQuery);
    if(tab==='all'||tab==='misc')quick+=supplyButton('misc','Varios a Kafra',1,blockedBatch(tab));
    if(tab==='all'||tab==='gear')quick+=supplyButton('duplicates','Duplicados a Kafra',1,blockedBatch(tab));
  }
  const help=usableView(tab)&&withKafra?'Desmarca Usable para mover en lote.':stored?'Retira una pieza para equiparla.':'';
  renderInventory('bag',`
    ${bagTitle('pack',stored?'Almacén de Kafra':'Mochila y equipo')}
    <div class="inventoryPanes${stored?' warehouse':''}">
      <section class="gearBag">
        <div class="bagTools">
          <input id="bagSearch" type="search" aria-label="Buscar en esta pestaña" placeholder="Buscar objeto…">
          ${filterEquipment(tab)?`<label class="usableFilter" title="Mostrar solo el equipo que puedes usar ahora"><input id="bagUsable" type="checkbox" ${usableOnly?'checked':''}>Usable</label>`:''}
          ${tab==='gear'&&zone==='town'?`<label>iLv máx. <select id="itemLimit"><option value="0">Todos</option>${[...new Set(Object.values(profile.gear).map(lootLevel).concat(maxItemLevel))].filter(Boolean).sort((a,b)=>a-b).map(n=>`<option ${n===maxItemLevel?'selected':''}>${n}</option>`).join('')}</select></label>`:''}
          <label>Orden <select id="bagOrder">${Object.entries(bagOrders).map(([id,label])=>`<option value="${id}" ${id===bagOrder?'selected':''}>${label}</option>`).join('')}</select></label>
        </div>
        <div class="bagContents"><div class="bagTabs">${buttons}</div>${bagGrid(slots,selectedSlot)}</div>
        ${quick?'<div class="itemActions batchActions">'+quick+'</div>':''}
        <section class="itemInfo">${slotDetails(focus,selling)}</section>
      </section>
      ${stored?'':mannequin(slots[selectedSlot],inspected)}
    </div>
    <p class="record" role="status">${message||help}</p>
    ${!stored&&zone==='town'&&profile.transfers.length?`<details class="poolInfo"><summary>Piezas compartidas del guardado anterior</summary>
      <p>${profile.transfers.map(t=>jobs[t.from].name+' → '+jobs[t.to].name+' · '+(profile.gear[t.uid]?itemLabel(t.uid):'Pieza transferida')).join('<br>')}</p></details>`:''}
    <div class="actions">${stored?'':action('catalog','Catálogo de equipo')}
    ${action('close',withKafra?'Volver a Kafra':zone==='town'?'Volver':'Continuar',true)}</div>`,selectedSlot);
  if($('itemLimit'))$('itemLimit').onchange=e=>{maxItemLevel=Number(e.target.value);openBag(tab)};
  const search=$('bagSearch'),order=$('bagOrder');
  search.value=bagQuery;
  search.oninput=()=>{
    bagQuery=search.value;
    const matches=inventorySlots(tab);
    selectedSlot=0;
    const root=$('dialog');
    root.querySelector('.slots').outerHTML=bagGrid(matches,0);
    root.querySelector('.itemInfo').innerHTML=slotDetails(matches[0]);
    const first=matches[0],piece=first?.kind==='gear'&&gearInfo(profile,first.id);
    for(const cell of root.querySelectorAll('.paperDoll [data-place]')){
      cell.setAttribute('aria-pressed','false');
      cell.classList.toggle('accepts',!cell.dataset.uid&&!!piece&&matchesPlace(piece,cell.dataset.place)&&!equipBlock(first.id));
    }
    for(const button of root.querySelectorAll('.batchActions button'))button.disabled=blockedBatch(tab)||!matches.length;
    root.querySelector('[role="status"]').textContent=bagQuery?'Resultados · '+matches.length+(withKafra?' · Quita los filtros para mover en lote.':''):help;
  };
  if(filterEquipment(tab))$('bagUsable').onchange=event=>{
    const current=inventorySlots(tab)[selectedSlot];
    usableOnly=event.target.checked;
    const index=inventorySlots(tab).findIndex(s=>s.id===current?.id&&s.kind===current.kind);
    openBag(tab,index);
    $('bagUsable').focus({preventScroll:true});
  };
  order.onchange=()=>{
    const current=inventorySlots(tab)[selectedSlot];
    bagOrder=order.value;
    const next=inventorySlots(tab).findIndex(s=>s.kind===current?.kind&&s.id===current.id);
    openBag(tab,next,!stored&&bagOrder==='smart'?'Primero equipo compatible, cartas y materiales de encargos.':'');
    $('bagOrder').focus({preventScroll:true});
  };
  if(stored)return;
  const ctx = $('dialog').querySelector('.gearAvatar canvas').getContext('2d');
  const gear=activeGear(profile,hero.job);
  const cloak=profile.gear[gearInfo(profile,gear.headMid)?.wings?gear.headMid:gear.cloak]?.id;
  sprite(ctx,hero.job,'idle7',0,65,141,workshopFrames.cloaks[cloak]?1.1:1.48);
}
function moveKafraBatch(p,op,tab='storage') {
  let moved = 0;
  if (op==='duplicates') {
    const seen = new Set();
    // Conserva una copia por modelo y calidad. Cuenta primero las protegidas.
    const spare = [];
    for (const [uid,item] of Object.entries(p.gear)) {
      if (!item || item.stored) continue;
      const key = item.id+':'+item.quality;
      if (item.affix || item.owner || item.plus || item.slot || !gearPrice(p,uid)) seen.add(key);
      else spare.push([key,item]);
    }
    for (const [key,item] of spare) {
      if (seen.has(key)) { item.stored=true; moved++; }
      else seen.add(key);
    }
  } else if (op==='misc' || op==='retrieveAll') {
    const withdraw = op==='retrieveAll';
    const matches=(kind,id)=>tab==='storage'||storageType({kind,id},p)===tab;
    for (const id of Object.keys(supplies)) {
      if(withdraw&&!matches('supply',id))continue;
      const count = (withdraw?p.storage:p)[id];
      if (count>0 && manageSupply(p,id,withdraw?'withdraw':'deposit',count,true)) moved+=count;
    }
    if (withdraw) for (const [uid,item] of Object.entries(p.gear)) {
      if (item?.stored&&matches('storedGear',uid)) { delete item.stored; moved++; }
    }
  }
  return moved;
}
function inventoryAction(data) {
  if (data.tab) return inStorage(data.tab)===inStorage(bagTab)?openBag(data.tab):undefined;
  if (data.slot!==undefined) return openBag(bagTab,Number(data.slot));
  const slot = inventorySlots(bagTab)[selectedSlot];
  const op = data.supply;
  if(['storePiece','misc','duplicates','retrieveAll','retrieve','withdraw','deposit'].includes(op)&&(!withKafra||!atService('kafra')))return;
  if(zone==='town'&&op==='storePiece'){
    if(slot?.kind!=='gear'||!gearPrice(profile,slot.id))return;
    profile.gear[slot.id].stored=true;
    saveGear();
    return openBag(bagTab,selectedSlot,slot.name+' en Kafra.');
  }
  if(blockedBatch(bagTab)&&['misc','duplicates','retrieveAll'].includes(op))return;
  if (zone==='town' && ['misc','duplicates','retrieveAll','retrieve'].includes(op)) {
    let moved;
    if (op==='retrieve') {
      if (slot?.kind!=='storedGear') return;
      delete profile.gear[slot.id].stored;
      moved=1;
    }else{
      if((op==='retrieveAll')!==inStorage(bagTab))return;
      moved=moveKafraBatch(profile,op,bagTab);
    }
    if (moved) { saveInventory(); updateHUD(); }
    const label=op==='misc'||op==='duplicates'?'Enviado a Kafra':'Retirado de Kafra';
    const index=inventorySlots(bagTab).findIndex(s=>s.kind===slot?.kind&&s.id===slot.id);
    return openBag(bagTab,index<0?selectedSlot:index,moved?label+' ×'+moved:'Sin objetos para mover.');
  }
  if (slot?.kind!=='supply') return;
  const count = Number(data.count);
  const prior = profile[slot.id] || 0;
  if (!manageSupply(profile,slot.id,data.supply,count,zone==='town')) {
    openBag(bagTab,selectedSlot,'Comprueba la cantidad disponible.');
    return;
  }
  const messages = {
    sell:'Venta de '+count+' × '+slot.name+' · +'+zenyLabel(count*supplies[slot.id].price),
    deposit:'Kafra recibió '+count+' × '+slot.name,
    withdraw:'Retiraste '+(profile[slot.id]-prior)+' × '+slot.name,
  };
  saveInventory();
  updateHUD();
  const next=inventorySlots(bagTab).findIndex(s=>s.kind===slot.kind&&s.id===slot.id);
  openBag(bagTab,next<0?selectedSlot:next,messages[data.supply]);
}

function saveGear() {
  saveInventory();
  const sp=hero.sp;
  recalculate();
  if(zone==='field')hero.sp=Math.min(sp,hero.maxSp);
  updateCharacter();
  updateHUD();
}
function inspectPiece(uid,message='',selling=false) {
  const tab = ['all','gear'].includes(bagTab)?bagTab:'gear';
  bagQuery='';
  if(usableOnly&&!usableNow(uid))usableOnly=false;
  const i = inventorySlots(tab).findIndex(slot=>slot.kind==='gear' && slot.id===uid);
  openBag(tab,Math.max(0,i),message,selling,i<0?uid:'');
}
function modifyEquipment(uid,place,remove=false,tier) {
  if (dialog!=='bag'||inStorage(bagTab)||!gearInfo(profile,uid))return;
  if(zone==='field'){
    const blocked=equipBlock(uid);
    if(!remove&&blocked)return inspectPiece(uid,blocked);
    const before=activeGear(profile,hero.job);
    if(!changeFieldGear(profile,hero.job,uid,place||placeFor(uid),remove))return inspectPiece(uid,'No puedes hacer ese cambio.');
    if(activeGear(profile,hero.job).weapon!==before.weapon)hero.attack=hero.skillPose=null;
    saveGear();
    return inspectPiece(uid,remove?'Pieza retirada.':'Equipo actualizado.');
  }
  const info=gearInfo(profile,uid);
  if(tier&&(!plannedBranches(info).includes(tier)||!profile.unlocked.includes(tier)))return;
  const job=tier||planJob(info,uid),set=profile.loadouts[job];
  if(!set)return;
  if (remove) {
    const current = Object.keys(set).find(k=>set[k]===uid);
    if (!current) return;
    delete set[current];
    if(current==='weapon'&&!jobs[job].from&&uid!==starterWeapon(job)){
      set.weapon=spareWeapon(profile,job,uid);
    }
    refreshOwners(profile);
  } else {
    const blocked = equipBlock(uid);
    if (blocked) return inspectPiece(uid,blocked);
    if (!equipGear(profile,job,gearLevel(profile,job),uid,place||placeFor(uid),zone==='town'))
      return inspectPiece(uid,'Esta pieza va en otra casilla.');
  }
  saveGear();
  inspectPiece(uid,remove?'Pieza retirada.':gearInfo(profile,uid).min>gearLevel(profile,job)||job!==hero.job?
    'Reserva guardada para las próximas aventuras.':'Equipo actualizado.');
}
function bindGearDrag(root) {
  let dragging = '';
  root.addEventListener('dragstart',event=>{
    const source = event.target.closest('button[draggable]');
    if (!source) return event.preventDefault();
    dragging = source.dataset.uid;
    event.dataTransfer.setData('text/plain',dragging);
    event.dataTransfer.effectAllowed='move';
  });
  root.addEventListener('dragover',event=>{
    if (dragging && event.target.closest('[data-drop]')) event.preventDefault();
  });
  root.addEventListener('drop',event=>{
    if (!dragging) return;
    event.preventDefault();
    const uid = dragging, place = event.target.closest('[data-drop]')?.dataset.drop;
    dragging = '';
    if (!place) return;
    if (dialog==='smith') return smithMenu(place==='anvil'?uid:'');
    modifyEquipment(uid,place==='auto'?null:place,place==='bag');
  });
  root.addEventListener('dragend',()=>{dragging='';});
}
function stockLabel(key){
  const {bag,stored}=materialBalance(profile,key);
  return 'Mochila '+bag+' · Kafra '+stored;
}
function forgePrice(cost) {
  return Object.entries(cost).map(([key,n])=>{
    const {total}=materialBalance(profile,key);
    const missing=Math.max(0,n-total);
    const text=key==='zeny'?zenyLabel(n)+(missing?'<small>Faltan '+zenyLabel(missing)+'</small>':''):
      icon(key)+supplies[key].name+' '+total+'/'+n+
      '<small>'+stockLabel(key)+' · '+missingLabel(missing)+'</small>';
    return `<span class="${total>=n?'':'shortfall'}">${text}</span>`;
  }).join(' + ');
}
function forgeDetails(uid) {
  if (!uid) return `<div class="forgeTarget empty" data-drop="anvil">${icon('anvil')}
    <b>Coloca una pieza aquí</b><small>Arrástrala o selecciónala en la mochila.</small></div>`;
  const item=profile.gear[uid], info=equipment[item.id];
  const cost=smithCost(item), slot=smithCost(item,'slot'), chance=refineChance(item);
  const rule=refineRules[info.weapon||0];
  return `<div class="forgeTarget" data-drop="anvil">${icon(gearIcon(item))}
    <b>${itemLabel(uid)}</b><small>${pieceType(info)} · iLv ${lootLevel(item)} · CL ${info.min}</small>
    <small>${gearBonuses(pieceStats(item))}</small><small>${describeEffects(intrinsicValues(item))}${item.affix?' · ◆ '+affixLabel(item):''}</small></div>
    ${cost?`<div class="quote">
      <b>Refinar a +${item.plus+1} · Éxito ${chance} %</b>
      <p>${gearBonuses(pieceStats({...item,plus:item.plus+1}))} · ${modelText({...item,plus:item.plus+1})}</p>
      <div class="price">${forgePrice(cost)}</div>
      <p>${chance===100?'Refinado seguro hasta +'+rule.safe+'.':'Si falla, baja a +'+(item.plus-1)+'.'+(info.weapon?' En el '+weaponBreakRate*100+' % de los fallos el arma se rompe ('+Number(((100-chance)*weaponBreakRate).toFixed(2))+' % por intento). Conservas la carta en tu colección.'+(protectedWeapon(uid)?' Se repone el arma inicial sin mejoras.':''):' Conservas la pieza y la ranura.')}</p>
      <div class="itemActions">${gearButton('upgrade',chance===100?'Refinar':'Intentar refinado · '+chance+' %',uid,'',!canPay(profile,cost))}${chance<100?gearButton('protected','Proteger · 1 sello ('+materialBalance(profile,'protection').total+')',uid,'',!canPay(profile,smithCost(item,'protected'))):''}</div>${chance<100?'<small>Con protección se consume un sello y conservas pieza y nivel si falla.</small>':''}</div>`
      :'<p>'+(!info.refineProfile?'Esta posición no admite refinado.':'Refinado máximo +10.')+'</p>'}
    <div class="quote">
    ${slot?`<b>Abrir una ranura</b><div class="price">${forgePrice(slot)}</div><div class="itemActions">${gearButton('slot','Crear ranura',uid,'',!canPay(profile,slot))}</div>`:
      '<b>Ranura abierta</b><p>Elige la carta en Mochila → Cartas.</p>'}
    </div>`;
}
// El catálogo muestra rutas de obtención sin revelar el botín de especies desconocidas.
function catalogMenu(filter='all'){
  if(dialog!=='bag'&&dialog!=='catalog')return;
  const tabs={all:'Todo',missing:'Por conseguir',rare:'Raros',weapon:'Armas',armor:'Protección',
    ring:'Accesorios',head:'Gorros',cloak:'Capas y alas',gacha:'Gacha'};
  const owned=new Set(Object.values(profile.gear).map(piece=>piece.id));
  const gacha=new Set([...drawGear.normal,...drawGear.rare]);
  const sources={};
  for(const kind of Object.keys(monsters)){
    if(!profile.bestiary[kind])continue;
    for(const id of gearSources(kind))(sources[id]??=[]).push(monsters[kind].name);
  }
  const models=Object.entries(equipment);
  const rows=models.filter(([id,m])=>{
    if(filter==='missing')return !owned.has(id);
    if(filter==='gacha')return gacha.has(id);
    if(filter==='rare')return m.rare;
    if(filter==='armor')return ['body','feet','shield'].includes(m.place);
    return filter==='all'||m.place===filter||filter==='head'&&headPlaces.includes(m.place);
  }).sort((a,b)=>a[1].min-b[1].min||a[1].name.localeCompare(b[1].name,'es'));
  const tiles=rows.map(([id,m])=>{
    const where=[(Object.values(starterWeapons).includes(id)||id==='shirt')&&'Inicial',hatHunts[id]?'Encargo · Sombrerería':hatRecipes[id]&&'Sombrerería',
      gacha.has(id)&&'Gacha',Object.values(guildQuests).some(q=>q.weapon===id)&&'Job Changer',...(sources[id]||[])].filter(Boolean);
    return `<article class="${m.rare?'rarePiece':''}">
      ${icon(gearIcon({id}))}<div><b>${m.rare?'★ ':''}${m.name}</b>
      <small>${pieceType(m)} · CL ${m.min} · ${gearJobs(id)}</small>
      <small>${gearBonuses(pieceStats(newGear(id)))} · ${describeEffects(intrinsicValues(newGear(id)))}</small>
      <small class="catalogSource">${where.join(' · ')||'???'}</small></div>
      ${owned.has(id)?'<strong title="En tu colección" aria-label="En tu colección">✓</strong>':''}</article>`;
  }).join('');
  showDialog('catalog',`
    <div class="bookHead"><h1 id="heading">Catálogo de equipo</h1><strong>${models.filter(([id])=>owned.has(id)).length} / ${models.length} en tu colección</strong>${action('close','Volver a la mochila',true)}</div>
    <div class="bookTabs">${Object.entries(tabs).map(([key,t])=>`<button data-catalog="${key}" aria-pressed="${filter===key}">${t}</button>`).join('')}</div>
    <p class="record">✓ En tu colección · ★ Raro</p>
    <div class="catalogGrid">${tiles||'<p>Ya tienes todos los modelos.</p>'}</div>`,true);
}
let workshopTab='head',workshopPick='';
const workshopCategories={head:'Sombreros',headMid:'Rostro',headBottom:'Boca',cloak:'Espalda',ready:'Fabricables',owned:'Colección'};
function hatMenu(tab='head',pick=workshopPick){
  if(!atService('hats'))return;
  workshopTab=Object.hasOwn(workshopCategories,tab)?tab:'head';
  const rows=[];
  for(const [id,m] of Object.entries(equipment)){
    const back=!!workshopFrames.cloaks[id];
    if(!back&&!headPlaces.includes(m.place))continue;
    const cost=hatRecipes[id],owned=hasModel(profile,id),[kind,goal]=hatHunts[id]||[];
    const count=huntProgress(profile,id);
    const ready=!!cost&&!owned&&(!kind||count>=goal)&&canPay(profile,cost);
    if(workshopTab==='ready'?!ready:workshopTab==='owned'?!owned:(back?'cloak':m.place)!==workshopTab)continue;
    rows.push({id,m,back,owned,cost,kind,goal,count,ready});
  }
  rows.sort((a,b)=>Number(b.ready)-Number(a.ready)||a.m.min-b.m.min||bagNames.compare(a.m.name,b.m.name));
  const chosen=rows.find(row=>row.id===pick)||rows[0];
  workshopPick=chosen?.id||'';
  const tiles=rows.map(({id,m,owned,ready})=>`<button data-pattern="${id}" aria-pressed="${id===workshopPick}">
    ${icon(gearIcon({id}))}<span>${m.name}</span><small>${owned?'✓':ready?'Listo':'CL '+m.min}</small></button>`).join('');
  let recipe='';
  if(chosen){
    const {id,m,cost,kind,count,goal,ready,owned}=chosen;
    const item=newGear(id),stats=gearBonuses(pieceStats(item));
    recipe=`<article class="recipe"><b>${m.name}</b><canvas width="124" height="116" aria-label="Vista previa"></canvas>
      <small>${pieceType(m)} · CL ${m.min}${m.job?' · '+gearJobs(id):''}</small>
      <strong>${[stats==='Sin atributos base'?'':stats,describeEffects(intrinsicValues(item))].filter(Boolean).join(' · ')}</strong>
      ${owned?'<b>✓ En tu colección</b>':!cost?'<b>Gacha · Kafra</b>':`
        ${kind?`<b>${monsters[kind].name} · ${count}/${goal}</b>`:''}
        <div class="price">${forgePrice(cost)}</div>
        ${gearButton('craft','Fabricar',id,'',!ready)}`}</article>`;
  }
  showDialog('hats',`
    ${heading('Prontera · '+zenyLabel(profile.zeny),'Sombrerería')}
    <div class="bookTabs">${Object.entries(workshopCategories).map(([key,name])=>`<button data-workshop="${key}" aria-pressed="${workshopTab===key}">${name}</button>`).join('')}</div>
    ${chosen?`<div class="workshop patternShop"><div class="patternList">${tiles}</div>${recipe}</div>`:'<p class="record">Sin piezas en esta categoría.</p>'}
    <div class="actions">${action('album','Bestiario')}${action('close','Volver',true)}</div>`,true);
  if(!chosen)return;
  const root=$('dialog'),slot=chosen.back?'cloak':'head';
  sprite(root.querySelector('.recipe canvas').getContext('2d'),hero.job,chosen.back?'idle4':'idle7',0,62,101,.98,false,{[slot]:chosen.id});
  const list=root.querySelector('.patternList'),selected=list.querySelector('[aria-pressed=true]');
  list.scrollTop=selected.offsetTop-(list.clientHeight-selected.offsetHeight)/2;
}
function smithMenu(uid='',message='') {
  if(!atService('smith'))return;
  const gear=gearSlotsInBag(false,true);
  const slots=sortItems(smithUsable?gear.filter(s=>usableNow(s.id)):gear,profile,hero.job,smithOrder);
  const selected=slots.findIndex(s=>s.id===uid);
  smithUid=selected<0?'':uid;
  const shop = Object.entries(mineralPrices).map(([key,n])=>gearButton('buy',
    icon(key)+supplies[key].name+' · '+zenyLabel(n),'','data-ore="'+key+'"',profile.zeny<n)).join('');
  renderInventory('smith',`
    ${bagTitle('anvil','Herrero de Prontera')}
    <div class="inventoryPanes">
      <section class="gearBag"><h2 class="smithHeader">Equipo
        <label class="usableFilter"><input type="checkbox" id="smithUsable" ${smithUsable?'checked':''}>Usable</label>
        ${gearButton('sort','Ordenar · '+smithOrders[smithOrder])}</h2>${bagGrid(slots,selected,true)}
      ${smithUsable&&!slots.length?'<p>Desmarca Usable para ver todo el equipo.</p>':''}
      <h2>Comprar minerales</h2><div class="itemActions">${shop}</div>
      </section>
      <section class="forgeWindow">${forgeDetails(smithUid)}</section>
    </div>
    <p class="record" role="status">${message||'La forja usa primero los materiales de tu mochila y luego los de Kafra.'}</p>
    <div class="actions">${action('inventory','Mochila')}${action('album','Bestiario')}${action('close','Volver',true)}</div>`,selected);
  $('smithUsable').onchange=event=>{
    smithUsable=event.target.checked;
    smithMenu(smithUid);
    $('smithUsable').focus({preventScroll:true});
  };
}
function onGearClick(data) {
  const {gearAction:op,uid,place} = data;
  if (dialog==='bag') {
    if(inStorage(bagTab))return;
    if (op==='place') {
      if(uid)return inspectPiece(uid);
      const slot = inventorySlots(bagTab)[selectedSlot];
      if (slot?.kind==='gear' && matchesPlace(gearInfo(profile,slot.id),place) && !equipBlock(slot.id)) {
        return modifyEquipment(slot.id,place);
      }
      return openBag('gear',0,'Elige una pieza para '+gearSlots[place]+'.');
    }
    if(op==='share'&&zone==='town'&&shareWeapon(profile,uid,hero.job,data.from)){
      saveGear();
      return inspectPiece(uid,'Equipo transferido.');
    }
    if (op==='equip'||op==='remove') return modifyEquipment(uid,place,op==='remove',data.tier);
    if (op==='inspect'||op==='askSale') return inspectPiece(uid,'',op==='askSale');
    if (op==='sell' && zone==='town' && sellGear(profile,uid)) {
      saveGear();
      return openBag(bagTab,selectedSlot,'Pieza vendida.');
    }
    return;
  }
  if(zone!=='town')return;
  if(dialog==='hats' && op==='craft' && atService('hats') && craftHat(profile,uid)) {
    saveGear();
    play('_hit_dagger',.15);
    return inspectPiece(uid,equipment[uid].name+' en la mochila. Se equipa desde CL '+equipment[uid].min+'.');
  }
  if(dialog!=='smith'||!atService('smith'))return;
  if(op==='smith'&&gearInfo(profile,uid)&&!profile.gear[uid].stored)return smithMenu(uid);
  if(op==='sort'){
    const orders=Object.keys(smithOrders);
    smithOrder=orders[(orders.indexOf(smithOrder)+1)%orders.length];
    smithMenu(smithUid);
    $('dialog').querySelector('[data-gear-action="sort"]').focus({preventScroll:true});
    return;
  }
  if (op==='buy') {
    const bought = buyMineral(profile,data.ore);
    if (bought) saveInventory();
    return smithMenu(smithUid,bought?'Mineral en la mochila.':'Revisa tu saldo de Zeny.');
  }
  if (!uid || uid!==smithUid) return;
  const before = profile.gear[uid].plus;
  const name=itemLabel(uid);
  const result=forge(profile,uid,op);
  if(!result)return;
  if(result==='protected'){
    saveGear();
    return smithMenu(uid,'Falló el refinado. Protección consumida. Conservas '+name+'.');
  }
  if(result==='broken'){
    saveGear();
    play('king_poring_die',.16);
    return smithMenu('',name+' se rompió.'+(profile.gear[uid]?' Recibiste un arma inicial sin mejoras.':''));
  }
  const success = profile.gear[uid].plus>=before;
  saveGear();
  play(success?'_hit_dagger':'king_poring_die',.16);
  smithMenu(uid,(success?'Listo · ':'Falló el refinado · ')+itemLabel(uid));
}

