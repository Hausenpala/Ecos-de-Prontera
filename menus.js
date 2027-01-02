'use strict';

// Ayuda de los controles fijos, incluidos los que solo muestran un icono en móvil.
function mountMenuTips(){
  const tip=$('menuTip');
  let timer,hideTimer,held=null;
  function hide(){
    clearTimeout(timer);
    clearTimeout(hideTimer);
    tip.hidden=true;
  }
  function show(button){
    if(dialog||!button.getClientRects().length)return;
    hide();
    tip.textContent=button.dataset.tip;
    tip.hidden=false;
    const r=button.getBoundingClientRect(),gap=7;
    tip.style.left=clamp((r.left+r.right-tip.offsetWidth)/2,gap,innerWidth-tip.offsetWidth-gap)+'px';
    const below=r.top<innerHeight/2&&r.bottom+gap+tip.offsetHeight<innerHeight;
    tip.style.top=(below?r.bottom+gap:Math.max(gap,r.top-tip.offsetHeight-gap))+'px';
  }
  for(const button of document.querySelectorAll('#shortcuts button,#deck button,.tools button')){
    button.dataset.tip ||= button.title||button.getAttribute('aria-label');
    button.removeAttribute('title');
    button.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')show(button)});
    button.addEventListener('focus',()=>{if(button.matches(':focus-visible'))show(button)});
    button.addEventListener('blur',hide);
    button.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')hide()});
    button.addEventListener('contextmenu',e=>e.preventDefault());
    button.addEventListener('pointerdown',e=>{
      hide();
      held=null;
      if(e.pointerType!=='mouse')timer=setTimeout(()=>{held=button;show(button)},420);
    });
    button.addEventListener('pointerup',()=>{
      clearTimeout(timer);
      if(held===button)hideTimer=setTimeout(hide,1500);
    });
    button.addEventListener('pointercancel',()=>{held=null;hide()});
    button.addEventListener('click',e=>{
      if(held===button&&e.detail){
        held=null;
        e.preventDefault();
        e.stopImmediatePropagation();
      }else hide();
    },true);
  }
  window.addEventListener('resize',hide);
  window.addEventListener('blur',hide);
}

function icon(id) {
  return `<img src="assets/${id}.png" alt="">`;
}
function action(id,label,primary=false) {
  return `<button class="${primary?'primary':'secondary'}" data-action="${id}">${label}</button>`;
}
function heading(tag,title) {
  return `<span class="tag">${tag}</span><h1 id="heading">${title}</h1>`;
}
function bag(items){
  const rows=Object.entries(items.materials||{}).map(([id,n])=>icon(id)+supplies[id].name+' ×'+n);
  const gear=items.gear.map(item=>icon(gearIcon(item))+equipment[item.id].name+' · '+pieceLabel(item));
  const cards=items.cards.map(id=>icon('card')+'Carta de '+monsters[id].name);
  const all=[...rows,...gear,...cards,...(items.books||[]).map(k=>icon(k)+albumNames[k])];
  return `<div class="materials"><span>${icon('zenybag')}${zenyLabel(items.zeny)}</span>
    <span>${icon('kafraCoin')}${items.soul} fichas de Kafra</span></div>
    ${all.length?'<details class="lootList"><summary>Botín recogido · Materiales ×'+items.items+' · Equipo ×'+gear.length+' · Cartas ×'+cards.length+'</summary><div>'+all.map(s=>'<span>'+s+'</span>').join('')+'</div></details>':''}`;
}
// Conserva solo miniaturas. Cada tramo jugable usa un único lienzo grande.
const routePreviews=new Map();
function routePreview(id,region){
  const first=region.sectors[0],base=terrainAtlas.grounds[first.code]?null:images[id];
  if(base&&!first.river)return base;
  if(!routePreviews.has(id)){
    const sample=first.river?buildLandscape(first,2177):first;
    const canvas=paintSector(document.createElement('canvas'),images.terrain,sample,.25,base,images);
    routePreviews.set(id,canvas);
  }
  return routePreviews.get(id);
}
function towerMenu(){
  if(!atService('tower'))return;
  const j=journeys.tower;
  if(!adventureOpen('tower'))return showDialog('tower',heading('Capitán Janssen','Torre infinita')+'<p>Completa Morroc para embarcar.</p>'+action('close','Volver'));
  adventureId='tower';mapId=j.route;modeId='normal';expedition();
}
function destinationCard(id,code,mob){
  const j=journeys[id],open=j?adventureOpen(id):routeOpen(profile,id);
  const selected=j?adventureId===id:adventureId==='field'&&mapId===id;
  const title=j?.title||regions[id].name;
  return `<button data-${j?'journey':'map'}="${id}" aria-pressed="${selected}" class="destination ${open?'':'locked'}">
    <img loading="lazy" alt="" src="assets/${code}.png"><canvas width="86" height="80" data-face="${mob}"></canvas>
    <b>${open?'':'🔒 '}${title}</b></button>`;
}
function expedition(message=''){
  if(!atService('expedition')&&!atService('tower'))return;
  if(atService('expedition')&&adventureId==='tower'){adventureId='field';mapId='campo'}
  radio.environment('menu');
  if(profile.passport.choice.length)return showGeffenChoice();
  const option=journeys[adventureId],tower=adventureId==='tower';
  const maps=tower?destinationCard('tower','1@tower','nightmare'):
    '<h3>Campos</h3><div class="destinations">'+routes.map((id,i)=>destinationCard(id,fieldScenes[id][0],['poring','wolf','hode','ork_warrior'][i])).join('')+destinationCard('izlude','iz_dun00','roda_frog')+
    '</div><div class="sideTrips"><section><h3>Mazmorras</h3>'+destinationCard('cave','pay_dun00','zombie')+'</section><section><h3>Gremios</h3>'+destinationCard('guild','gld_dun01','high_orc')+'</section></div>';
  const buttons = Object.entries(modes).map(([id,mode])=>`
    <button class="secondary" data-mode="${id}" aria-pressed="${modeId===id}">${mode.name} · ${journeySeconds(adventureId,id)/60} min</button>`).join('');
  const region = regions[mapId];
  const milestones=routeFloors.map((indices,i)=>`
    <div><b>${['I','II','III'][i]}</b> ${indices.map(k=>region.sectors[k].postcard||region.sectors[k].name).join(" / ")}</div>`).join('');
  const record = profile.records[recordKey(option?(option.record||adventureId):gateSelected()?sceneKey(mapId):mapId,modeId,challengeId)];
  showDialog('expedition',`
    ${heading(townMap.name+' · '+jobs[hero.job].name,tower?'Torre infinita':'Teletransporte')}
    ${message?`<p class="townNotice" role="status">${message}</p>`:journeyNotice()}
    ${profile.passport.wins===4?'<b class="inkStamp">✦ Viajero de Midgard</b>':''}
    <div class="routeGallery">${maps}</div>
    <p class="mapAdvice"><b>${option?option.title:region.name+' · 3 tramos'}</b><br>${option?.fee?'Entrada '+guildPrice()+' · ':''}${option?.hint||region.description}</p>
    ${option?'':'<div class="milestones">'+milestones+'</div>'}
    ${option?.objective?'':'<div class="actions modeChoice">'+buttons+'</div>'}
    <div class="actions challengeChoice" role="group" aria-label="Dificultad">${Object.entries(challenges).map(([id,c])=>
      `<button class="secondary" data-challenge="${id}" aria-pressed="${challengeId===id}">${c.name}</button>`).join('')}</div>
    <p class="record">${challenges[challengeId].hint}</p>
    <p class="record">${option?.objective?'Sin reloj · Tab para ver objetivos':formatTime(journeySeconds(adventureId,modeId)/routeFloors.length)+' por tramo · EXP Base y Job ×'+modes[modeId].xp}${record?' · Récord de '+record+' bajas':''}</p>
    <div class="actions">${action('close','Volver')}${action('start',option?.fee?'Entrar por '+guildPrice():'Comenzar aventura',true)}</div>`,true);
  for(const c of $('dialog').querySelectorAll('[data-face]'))drawPortrait(c.getContext('2d'),c.dataset.face,c.width,c.height);
}
function kafraMenu(){
  if(!atService('kafra'))return;
  showDialog('kafra',`
    ${heading(townMap.name+' · '+districtAt(townMap,hero.x,hero.y),'Kafra')}
    <div class="kafraServices">
      ${icon('kafra')}
      <div>
        <div class="summonLine">${icon('kafraCoin')} <b>${profile.soul} fichas de Kafra</b></div>
        ${action('upgrades',icon('stats')+'Mejoras permanentes',true)}
        ${action('deposit',icon('pack')+'Guardar desde la mochila')}
        ${action('storage',icon('pack')+'Almacén de Kafra')}
        ${action('guide',icon('guide')+'Introducción')}

      </div>
    </div>
    <div class="actions">${action('close','Volver a Prontera')}</div>`);
}
function guide() {
  if(!atService('kafra'))return;
  showDialog('guide',`
    ${heading('Prontera · Kafra','Antes de salir')}
    <div class="guideBody">${icon('kafra')}<div>
      <p><b>Tu primera aventura.</b> Habla con ${resident('expedition').name} para elegir Campos de Prontera. Muévete con WASD, las flechas o arrastrando. Atacas automáticamente. Derrota a dos guardianes y al MVP para ganar. Cada minijefe abre un portal al siguiente tramo de la misma región. Viaja con R o Warp listo, o espera 30 s. El tiempo de combate con el jefe no se descuenta del tramo siguiente.</p>
      <p><b>Elige cómo crecer.</b> Cada nivel Base ganado da puntos para Atributos (C). Cada nivel ganado de Job da un punto. Novice asciende en 10. Los demás pueden ascender en 15 o seguir hasta 20 para ganar cinco puntos más. La última etapa llega a 30. En K puedes desactivar las automáticas para ahorrar SP. Usa Play Dead o Berserk con Q o su icono. F usa un ala de mosca recogida durante la aventura.</p>
      <p><b>Busca los rombos dorados.</b> Son cofres y algunos esconden un Mimic. Pasa sobre el botín que cae al suelo. La ★ violeta marca una cacería opcional. Las pociones de color restauran HP. La miel recupera HP y SP. La hierba verde cura el veneno. El medallón aumenta el movimiento y la poción de concentración acelera tus ataques.</p>
      <p><b>Elementos.</b> El daño verde indica ventaja y el gris, resistencia. Revisa tus elementos en Atributos (C) y las debilidades en el Bestiario (V).</p>
      <p><b>Lee los avisos.</b> Los enemigos verdes corren más, los violetas resisten más y las estrellas indican élites. Sal de las zonas marcadas antes de que termine el lanzamiento.</p>
      <p><b>De vuelta en Prontera.</b> Habla con ${resident('guild').name} en Job Changer para aceptar búsquedas, cambiar de personaje y reclamar clases o sellos. Selecciona tu clase en Personajes (P) y cambia su aspecto gratis con ${resident('stylist').name}. En Kafra con ${resident('kafra').name} puedes gastar fichas de Kafra en mejoras permanentes o en el gacha. En Mochila (I) abre el catálogo para ver dónde encontrar equipo. Haz encargos en la Sombrerería de ${resident('hats').name} y busca las alas en el gacha de Kafra.</p>
      <p><b>Opciones (O).</b> Ajusta brillo, minimapa, vibración y sonido. Pulsa N para cambiar de canción.</p>
    </div></div>
    <div class="actions">${action('close','Volver a Kafra')}</div>`,true);
}
let editingStats;
function showStats(keep=false) {
  const town = zone==='town';
  if (!keep) editingStats={...hero.powers};
  const batch=keep&&$('dialog').querySelector('[data-stat-batch]')?.checked;
  const points = remainingPoints(editingStats,hero.level);
  const stats = statsFor({...hero,powers:editingStats},profile);
  const rows = Object.entries(attributes).map(([k,a])=>{
    const value=editingStats[k], plus=Number((stats.stats[k]-value).toFixed(2));
    const cost = statCost(value);
    const min = town ? 1 : hero.powers[k];
    return `<div class="statEdit">${icon(k)}<span><b>${a.name}</b><small>${a.text}</small></span>
      <button data-stat="${k}" data-add="-1" aria-label="Bajar ${a.name}" ${value<=min?'disabled':''}>−</button>
      <b>${value}${plus?'<em>+'+plus+'</em>':''}</b>
      <button data-stat="${k}" data-add="1" aria-label="Subir ${a.name}" ${points<cost||value>=99?'disabled':''}>+</button>
      <small>${value===99?'Máx.':cost+' pt'}</small></div>`;
  }).join('');
  const range = (a,b)=>Math.round(a)===Math.round(b)?Math.round(a):Math.round(a)+'–'+Math.round(b);
  const hit=effectiveHit(stats),flee=effectiveFlee(stats);
  const metrics = {ATQ:range(stats.powerLow,stats.power),MATK:range(stats.magicLow,stats.magic),
    ASPD:stats.aspd,'Golpe':(hero.buffs.concentration>run.time?stats.beforePotion.toFixed(2)+' → ':'')+stats.interval.toFixed(2)+' s',HIT:Number(hit.toFixed(2)),FLEE:Number(flee.toFixed(2)),
    DEF:stats.def+' %',MDEF:stats.mdef+' %',HP:stats.hp,SP:stats.sp,
    CRIT:Math.round(stats.crit*100)+' %','SP/s':stats.regen.toFixed(1)};
  const expanded=keep&&$('dialog').querySelector('.bookInfo')?.open;
  const rate=n=>Number((n*100).toFixed(2))+' %';
  const [phys,magic]=defenseProfiles[jobs[hero.job].family];
  const scroll = keep ? $('dialog').scrollTop : 0;
  showDialog('stats',`
    ${heading(jobs[hero.job].name+' · Base '+hero.level+' · Job '+hero.jobLevel,'Atributos')}
    <p class="record">Nivel de personaje · ${careerText(profile,hero.job)} · Permanente</p>
    <div class="results"><b>${points} puntos disponibles</b><span>${town?creationPoints+' de creación':nextGrant(hero.level)}</span></div>
    ${promotionOptions(hero.job,{...hero,stats}).map(s=>'<p class="record">'+jobs[s.to].name+' · '+s.text+(s.owned?' · Sello obtenido':' · Falta sello')+'</p>').join('')}
    <p class="record">Ataque · ${elements[stats.weaponElement]} &nbsp; | &nbsp; Armadura · ${elementSummary(stats.armorElement)}</p>
    <label class="statBatch"><input type="checkbox" data-stat-batch ${batch?'checked':''}> Hasta 10 niveles por clic · El coste indicado es del siguiente nivel</label>
    <div class="statsPanes"><section>${rows}</section>
      <div class="statsPreview">${Object.entries(metrics).map(([k,v])=>`<span>${k}<b>${v}</b></span>`).join('')}</div></div>
    <p class="record">Básico ${damageRange(stats.powerLow,stats.power,stats.strikeBonus*basicFactor())} · Crítico ${Math.round(stats.power*stats.strikeBonus*basicFactor()*stats.criticalFactor)} · Antes de elemento y defensa</p>
    <details class="bookInfo" ${expanded?'open':''}><summary>Bonos por decena y recargas</summary>
      <p>Recarga física −${rate(stats.physicalCDR)} · Recarga mágica −${rate(stats.magicCDR)} · Casteo −${rate(1-stats.cast)}<br>
      ${stats.angle?'Barrido '+stats.angle+'°':'Golpe individual'} · Alcance por AGI +${stats.reachBonus} · ATQ por decenas de ${dexWeapon(stats.weaponType)?'DEX':'STR'} +${stats.atkStep}</p>
      <p>Cada 10 puntos efectivos, incluido el equipo, STR amplía 5° el barrido y AGI suma 2 de alcance, hasta 10 tramos. VIT aporta ${phys} % de DEF, INT ${magic} % de MDEF y LUK 1 % de Perfect Dodge.</p>
      <p>DEX eleva el mínimo físico y STR el máximo. Arcos, instrumentos y látigos escalan principalmente con DEX. INT eleva el máximo mágico. Cada nivel de Job ganado suma un 0,25 % del máximo al mínimo mágico.</p>
      <p>AGI acelera los básicos y reduce 0,2 % por punto la recarga de ataques físicos (máx. 20 %). DEX reduce 0,25 % por punto la recarga mágica y otro 1 % cada 10 (máx. 32 %).</p>
      <p>Alcance ${Math.round(stats.range)} · Perfect Dodge ${Math.round(stats.dodge*100)} % · Perfect Crit ${Math.round(stats.perfectCrit*100)} %<br>
      Daño +${((stats.strikeBonus-1)*100).toFixed(1)} % · Crítico ×${stats.criticalFactor.toFixed(2)} · Resistencia elemental ${Math.round(stats.ward*100)} %</p>
      <p>Cada nivel ganado de Job añade 0,4 % de daño y cada tres niveles, 1 HIT. Conservas estos bonos al ascender. Perfect Dodge evita golpes físicos y Perfect Crit potencia los críticos del ataque básico.</p>
    </details>
    <p class="record">${town?'Redistribuye los puntos de creación de este personaje. Se guardan para las próximas aventuras.':`Presupuesto de esta aventura · ${creationPoints} de creación + ${earnedPoints(hero.level)} de Base. Máximo 99 por atributo antes de bonos. Una vez aplicados no se pueden retirar.`}</p>
    <div class="actions">${action('close','Cancelar')}${town?action('defaultStats','Recomendados'):''}${action('saveStats','Aplicar',true)}</div>`,true);
  $('dialog').scrollTop=scroll;
}
function editStats(key,delta) {
  if (dialog!=='stats'||!Object.hasOwn(attributes,key)||Math.abs(delta)!==1) return;
  const count=$('dialog').querySelector('[data-stat-batch]')?.checked?10:1;
  const min=zone==='town'?1:hero.powers[key];
  let value=editingStats[key],points=remainingPoints(editingStats,hero.level);
  for(let i=0;i<count;i++){
    if(delta>0){
      if(value>=99||statCost(value)>points)break;
      points-=statCost(value);
    }else if(value<=min)break;
    value+=delta;
  }
  if(value===editingStats[key])return;
  editingStats[key]=value;
  showStats(true);
  $('dialog').querySelector(`[data-stat="${key}"][data-add="${delta}"]`)?.focus({preventScroll:true});
}
function applyStats() {
  if (dialog!=='stats') return;
  hero.powers = {...editingStats};
  hero.points = remainingPoints(hero.powers,hero.level);
  if (zone==='town') {
    profile.initialStats[hero.job] = hero.powers;
    saveInventory();
  }
  recalculate();
  updateCharacter();
  updateHUD();
  closeDialog();
}
function drawPortrait(context,id,w,h){
  const sheet=geffenFrames.clips[id]?'geffen':desertFrames.clips[id]?'desierto':null;
  if(sheet&&!images[sheet]&&typeof Image!=='undefined'){
    loadRouteSheet(sheet).then(()=>{if(context.canvas.isConnected)drawPortrait(context,id,w,h)}).catch(()=>{});
    return;
  }
  const atlas=spriteAtlas(id),pose=atlas.clips[id].idle?'idle':'idle0';
  const [index,dx,dy]=atlas.clips[id][pose][0];
  const [,,width,height]=atlas.boxes[index];
  const scale=Math.min(1.4,(w-4)/width,(h-4)/height);
  sprite(context,id,pose,0,w/2-(dx+width/2)*scale,h/2-(dy+height/2)*scale,scale);
}
function habitats(id,includeSummons=true){
  const found={};
  for(const [key,r] of Object.entries(regions)){
    const clues=[];
    if(id==='mimic')clues.push('Dentro de cofres');
    if(r.mobs.includes(id)||fieldWavesByRoute[key].some(group=>Object.hasOwn(group,id)))clues.push('Nv. base '+enemyBook[id].level);
    if(miniPool(r).includes(id))clues.push(key==='campo'?
      'Guardián · tramo '+(1+routeFloors.findIndex(indices=>indices.some(k=>[r.sectors[k].boss,r.sectors[k].alternate].includes(id)))):'Minijefe · tramos 1–2');
    if(branchPools[key].elite.includes(id)||branchPools[key].pair.includes(id))clues.push('★ Dead Branch');
    if(id===r.hunt.guard)clues.push('★ Escolta');
    r.sectors.forEach((s,i)=>{
      const area=(routeFloors.findIndex(g=>g.includes(i))+1)+' · '+s.name;
      if(!s.alternate&&s.boss===id)clues.push('Jefe '+area);
      if(s.featured.includes(id))clues.push('Al desbloquearse · '+area);
      if(includeSummons&&id==='poporing'&&enemyCycles[s.boss]?.includes('angels'))clues.push('Invocado por '+monsters[s.boss].name);
    });
    for(const [format,floors] of Object.entries(habitatWaves)){
      if(journeys[format].route!==key)continue;
      const hits=floors.flatMap((f,i)=>id in f?[i+1]:[]);
      if(hits.length)clues.push(format==='guild'?'Greenwood Lake':journeys[format].title+' · '+hits.join(', '));
    }
    if(key==='payon'&&['merman','nine_tail'].includes(id))clues.push(id==='merman'?'Cavernas de Izlude · MVP':'Cueva de Payon · MVP');
    if(clues.length)found[key]=clues;
  }
  return found;
}
function monsterDetails(id){
  const b=enemyBook[id],r=roMonsters[id];
  const race={Brute:'Bestia',Plant:'Planta',Insect:'Insecto',Formless:'Amorfo','Demi-Human':'Semihumano',Undead:'Muerto viviente',Fish:'Pez',Demon:'Demonio',Angel:'Ángel'}[r.race];
  const size={Small:'Pequeño',Medium:'Mediano',Large:'Grande'}[r.size];
  return `<details><summary>Nv. ${b.level} · ${race} · ${size}</summary>
    <small>Base · ATQ ${b.min}–${b.max} · DEF ${b.def} · MDEF ${b.mdef} · HIT ${b.hitRate} · FLEE ${b.flee}</small>
    <small>${r.variant?'Variante local · referencia ':''}RO #${r.id} · Nv. ${r.level} · ${elements[r.element]} ${r.grade} · STR ${r.str} · AGI ${r.agi} · VIT ${r.vit} · INT ${r.int} · DEX ${r.dex} · LUK ${r.luk}</small></details>`;
}
function materialSlots(p,id){
  if(!p.bestiary[id])return '';
  const keys=speciesMaterials[id];
  const found=keys.filter(k=>p.journal.materials[k]).length;
  const slots=keys.map(k=>p.journal.materials[k]?
    `<span class="found">${icon(k)}${supplies[k].name}</span>`:
    '<span class="unseen">◇ Sin descubrir</span>').join('');
  return `<small class="materialSlots"><b>Materiales · ${found}/${keys.length}</b>${slots}</small>`;
}
let albumFrom='';
function album(filter='all'){
  if(dialog==='guild'){guildBackTop=$('dialog').scrollTop;confirmOrder=''}
  if(dialog!=='album')albumFrom=dialog;
  const notice=profile.journal.notice;
  if(notice)profile.journal.notice=false;
  if(notice||unsavedLoot)saveInventory();
  const list=Object.entries(monsters).filter(([id])=>filter==='all'||habitats(id)[filter]);
  const seen=list.filter(([id])=>profile.bestiary[id]).length;
  const tabs=Object.entries({all:'Todas',...Object.fromEntries(Object.entries(regions).map(([id,r])=>[id,r.origin]))})
    .map(([id,title])=>'<button data-region="'+id+'" aria-pressed="'+(id===filter)+'">'+title+'</button>').join('');
  const entries=list.map(([id,mob])=>{
    const known=profile.bestiary[id],reward=rewards[id];
    const owner=cardOwner(profile,id),owned=!!profile.cards[id];
    const place=Object.entries(habitats(id)).filter(([key])=>filter==='all'||key===filter)
      .map(([key,tips])=>regions[key].origin+' · '+tips.join(' · ')).join('<br>');
    const loot=known?[reward.food&&pickups[reward.food]?.name,
      ...gearSources(id).map(k=>(equipment[k].rare?'★ ':'')+equipment[k].name),id==='mimic'&&'Materiales extra'].filter(Boolean).join(', '):'???';
    return `<div class="dataRow collectible ${known?'':'missing'}">
      <canvas width="56" height="56" data-monster="${id}" aria-hidden="true"></canvas>
      <span><b>${mob.name}</b><small class="habitat">${place}</small>
      ${materialSlots(profile,id)}
      ${loot?'<small><strong>Botín</strong> · '+loot+'</small>':''}
      ${known?`<small>${reward.base} Base · ${reward.job} Job · ${elementSummary(mobElements[id],id)}</small>${monsterDetails(id)}`:''}
      ${known||owned?`<small><strong>Carta ${owned?'+'+cardRank(profile,id):'sin obtener'}</strong>${owner?' · '+jobs[owner.family].name:''} · ${cardPosition(id)} · ${cardEffect(id)}</small>`:''}</span>
    </div>`;
  });
  const percent=rate=>(rate*100).toLocaleString('es-CL',{minimumFractionDigits:2})+' %';
  const label=albumFrom==='bag'?(withKafra?'Volver a Kafra':'Volver a la mochila'):albumFrom==='guild'?'Volver a Job Changer':albumFrom==='hats'?'Volver al taller':albumFrom==='smith'?'Volver a la forja':albumFrom==='pause'?'Volver a pausa':zone==='field'?'Continuar':'Cerrar';
  showDialog('album',`
    <div class="bookHead"><h1 id="heading">Bestiario</h1><strong>${seen} / ${list.length} vistos</strong>${action('close',label,true)}</div>
    <div class="bookTabs">${tabs}</div>
    <p class="record">Al obtener un material, lo verás en todas las especies conocidas que pueden soltarlo.</p>
    ${notice?'<p class="townNotice">Registramos la mochila y Kafra. Si ya gastaste un material, vuelve a recogerlo para descubrirlo.</p>':''}
    <details class="bookInfo"><summary>Cartas y botín común</summary>
    <p class="record">Cartas · comunes y élites ${percent(dropRates.card)}, Mimic, líderes de cacería y minijefes ${percent(dropRates.rareCard)}, MVP final ${percent(dropRates.mvpCard)}. El tramo reduce las tasas salvo la del MVP. Botín mejora todas. Las invocaciones de los jefes no dan botín ni EXP.</p>
      <p>Las pociones curan del 5 al 15 % de HP. Los jefes restauran HP y SP directamente. El jefe final garantiza equipo y Oridecon. Las cacerías dan ambos potenciadores y pueden dejar una pieza. El equipo empieza en 0,11 % por baja normal y 0,9 % por élite. Las cacerías dan equipo el 40 % de las veces y los minijefes el 45 %. ★ indica una pieza rara. La probabilidad por baja ordinaria disminuye en cada tramo. El equipo y los minerales son más frecuentes en Payon (+50 %), Morroc (+70 %) y Geffen (+90 %).</p>
    </details>
    <div class="statGrid album">${entries.join('')}</div>
    <div class="actions">${action('close',label,true)}</div>`,true);
  for(const c of $('dialog').querySelectorAll('[data-monster]'))drawPortrait(c.getContext('2d'),c.dataset.monster,c.width,c.height);
}
function pause() {
  if (dialog || zone!=='field') return;
  showDialog('pause',`
    ${heading(routeLabel(),'Pausa')}
    ${run.landSeed!=null?'<p>'+currentSector().name+' · Semilla '+run.landSeed+'</p>':''}
    <p>${jobs[hero.job].name} · Base ${hero.level} · Job ${hero.jobLevel} · ${formatTime((run.completedAt??run.cycleReady??run.time)-(run.waited||0))}</p>
    <p class="record">${careerText(profile,hero.job)} · +${run.clEarned} EXP</p>
    <p>${settings.label('KeyF')} · Ala de mosca ×${run.wings} · ${settings.label('KeyQ')} · Habilidad · ${settings.label('KeyR')} · Warp · ${settings.label('KeyX')} · Extraer</p>
    ${offerList()}
    ${riskReport()}${bag(run.loot)}
    <div class="actions">${action('close','Continuar',true)}${action('fieldMap','Mapa · Tab')}${action('album','Bestiario')}${action('settings','Opciones')}${action('retreat',resolved()?'Ver resumen':'Volver a Prontera')}${action('exitGame','Salir del juego')}</div>`);
}
function finish(won,returnToTitle=false) {
  if(run.finished)return;
  run.finished=true;
  run.wings=0;
  won=victoryEligible(run,won);
  if(won){
    secureVictory();
    run.completedAt??=run.cycleReady;
    recoverDrops();
  }else cashMarks();
  adventureResult(won?'complete':run.extracted?'extract':hero.hp<=0?'death':'abandon',run.route);
  settleRun(won||run.extracted);
  logAdventure(won);
  saveInventory();
  $('toast').hidden = true;
  if(returnToTitle)return;
  play(won||run.extracted?'st_job_level_up':'king_poring_die',.27);
  run.won=won;
  if(!won&&!run.extracted)radio.environment('loss');
  const bosses=run.bosses.slice(0,run.cleared);
  const rows=Object.entries(run.tally).sort(([a,n],[b,m])=>Number(bosses.includes(b))-Number(bosses.includes(a))||m-n);
  const tiles=rows.map(([id,n],i)=>`<div class="${bosses.includes(id)?'bossTile':''}" style="--order:${Math.min(i,12)}">
    <canvas data-species="${id}" width="80" height="70" aria-hidden="true"></canvas>
    <strong>×${n}</strong><small>${bosses.includes(id)?'★ ':''}${monsters[id].name}</small></div>`).join('');
  showDialog('tally',`
    ${heading(activeName()+' · '+formatTime((run.completedAt??run.cycleReady??run.time)-(run.waited||0)),won?'¡Ruta completada!':run.extracted?'Extracción segura':'Fin de la aventura')}
    <div class="results">${run.kills} bajas · ${rows.length} especies · ${runScore()}</div>
    <div class="huntTally">${tiles||'<p>Sin bajas en esta aventura.</p>'}</div>
    <div class="actions">${action('summary','Ver resumen',true)}</div>`,true);
  for(const c of $('dialog').querySelectorAll('[data-species]'))drawPortrait(c.getContext('2d'),c.dataset.species,c.width,c.height);
}
function newFinds(label,names){
  if(!names.length)return '';
  const line='<b>'+label+' · '+names.length+'</b> '+names.slice(0,3).join(', ');
  if(names.length<=3)return '<div>'+line+'</div>';
  return '<details><summary>'+line+' · Ver más</summary>'+names.slice(3).join(', ')+'</details>';
}
function journalSummary(p,initial){
  if(!initial)return '';
  const species=Object.keys(p.bestiary).filter(id=>!initial.species.has(id)).map(id=>monsters[id].name);
  const materials=Object.keys(p.journal.materials).filter(id=>!initial.materials.has(id)).map(id=>supplies[id].name);
  const orders=activeOrders(p).sort((a,b)=>Number(b.ready)-Number(a.ready)).map(({entry,q,ready,total,stock})=>{
    const delta=total-(initial.counts[entry.id]??total);
    const progress=total+'/'+q.goal+(delta?' ('+(delta>0?'+':'')+delta+')':'');
    const task=stock?'Entregar '+q.goal+' × '+supplies[q.target].name:'Cobrar '+orderReward(q);
    return `<div class="recapLine ${ready?'met':''}"><span>${ready?'✓ ':''}${q.title}</span><b>${ready?task:progress}</b></div>`;
  }).join('');
  const claims=missionIds.filter(id=>questState(p,id).ready).map(id=>
    '<div class="recapLine met">✓ '+(baseQuests[id]?'Reclamar '+jobs[id].name:'Entregar materiales para '+jobs[id].name)+'</div>').join('');
  const unlocked=p.unlocked.filter(id=>!initial.unlocked.has(id)).map(id=>jobs[id].name);
  const finds=newFinds('Clases desbloqueadas',unlocked)+newFinds('Especies',species)+newFinds('Materiales',materials);
  if(!finds&&!orders&&!claims)return '';
  return `<div class="journalRecap">
    ${orders||claims?'<section><h3>En Boya</h3>'+orders+claims+'</section>':''}
    ${finds?'<section><h3>Descubrimientos de esta salida</h3>'+finds+'</section>':''}
  </div>`;
}
function showSummary(){
  if(dialog!=='tally')return;
  if(profile.passport.choice.length)return showGeffenChoice();
  const won=run.won,record=recordKey(recordRoute(),modeId,run.challenge);
  showDialog('end',`
    ${heading(routeLabel(),won?'¡Aventura completada!':run.extracted?'Extracción segura':'Fin de la aventura')}
    <p>${jobs[hero.job].name} · Base ${hero.level} · Job ${hero.jobLevel}</p>
    <p class="careerGain">${careerText(profile,hero.job)} · +${run.clEarned} EXP</p>
    ${travelReport()}
    ${archiveReport(profile.passport)}
    ${journalSummary(profile,run.journalStart)}
    <div class="results"><span>${formatTime((run.completedAt??run.cycleReady??run.time)-(run.waited||0))}</span><span>${run.kills} bajas</span><span>${runScore()}</span></div>
    ${riskReport()}${bag(run.loot)}<p>Cofres abiertos · ${run.opened}</p>
    <p class="record">${recordText(record)}</p>
    ${run.courts?`<p class="record">El gremio cobra ${guildPrice()} por cada entrada. Tienes ${profile.zeny.toLocaleString('es-CL')} Z.</p>
      <p id="retryPrice" role="alert" hidden>Se descontarán otros ${guildPrice()} al entrar. ¿Continuar?</p>`:''}
    <div class="actions">${run.courts?(profile.zeny>=journeys.guild.fee?action('retryGuild','Reintentar · '+guildPrice(),true):'<span>Zeny insuficiente</span>'):action('start','Reintentar',true)}${action('town','Volver a Prontera')}</div>`);
  if(run.victory)$('wonRoute').getContext('2d').drawImage(routePreview(run.route,regions[run.route]),0,0,200,130);
  const next=run.victory?.next;
  if(next)$('newRoute').getContext('2d').drawImage(routePreview(next,regions[next]),0,0,200,130);
}
function confirmReset(){
  if(dialog!=='music')return;
  showDialog('reset',`
    ${heading('Opciones','¿Borrar todo el progreso?')}
    <p>Volverás a Prontera como Warrior con el sello de Knight. Perderás personajes desbloqueados, niveles, objetos, almacén de Kafra, monedas y récords de este navegador.</p>
    <p><b>No podrás deshacerlo.</b> Conservarás los ajustes de sonido y pantalla.</p>
    <p role="alert" id="resetError"></p>
    <div class="actions">${action('close','Cancelar',true)}${action('reset','Sí, borrar progreso')}</div>`);
}
function back() {
  if(dialog==='title')return;
  if(dialog==='exitGame'){
    if(accounts.busy)return;
    closeDialog();
    return zone==='field'?pause():radio.open();
  }
  if(dialog==='book')return atService('fair')?gachaMenu():cardDesk(cardPlace);
  if(dialog==='prize')return;
  if(dialog==='account'){
    if(!accounts.busy&&!accounts.entering)closeDialog();
    return;
  }
  if(dialog==='tally')return showSummary();
  if(dialog==='reset'){
    const paused=$('dialog').dataset.fromPause==='1';
    closeDialog();
    if(paused)pause();
    return radio.open();
  }
  if(dialog==='music'&&$('dialog').dataset.fromPause==='1'){closeDialog();return pause()}
  if (dialog==='level') return;
  if (dialog==='skills' && hero.offers) return chooseSkill();
  if (dialog==='draw'&&zone==='town') return gachaMenu();
  if (['guide','upgrades'].includes(dialog)) return kafraMenu();
  if (dialog==='promotion')return deferPromotion();
  if(dialog==='bag'&&withKafra)return kafraMenu();
  if(dialog==='catalog')return openBag(bagTab,selectedSlot);
  if(dialog==='album'){
    if(albumFrom==='guild'){
      guildMenu();
      $('dialog').scrollTop=guildBackTop;
      return;
    }
    if(albumFrom==='bag')return openBag(bagTab,selectedSlot);
    if(albumFrom==='hats')return hatMenu(workshopTab);
    if(albumFrom==='smith')return smithMenu(smithUid);
    closeDialog();
    if(albumFrom==='pause')pause();
    return;
  }
  if(dialog==='fieldMap'&&$('dialog').dataset.fromMapPause==='1'){closeDialog();return pause()}
  if (dialog==='retreat') { closeDialog(); return pause(); }
  closeDialog();
}
function onMenuClick(event) {
  const button = event.target.closest('button');
  if (!button) return;
  const data = button.dataset;
  if(dialog==='account'&&data.account)return accounts.handle(data.account);
  if(dialog==='bag'&&data.browse)return cardDeskFor(data.browse);
  if(dialog==='bag'&&bagTab==='cards'&&data.cardPlace)return cardDesk(data.cardPlace);
  if(dialog==='bag'&&bagTab==='cards'&&data.chooseCard!==undefined)return changeCard(data.chooseCard);
  if (dialog==='bag' && (data.tab || data.slot!==undefined || data.supply)) return inventoryAction(data);
  if(dialog==='catalog'&&data.catalog)return catalogMenu(data.catalog);
  if(dialog==='hats'&&data.pattern)return hatMenu(workshopTab,data.pattern);
  if(dialog==='hats'&&data.workshop)return hatMenu(data.workshop);
  if(data.talent)return buyTalent(data.talent);
  if(data.book)return bookMenu(data.book);
  if(data.openBook)return bookMenu(data.openBook,true);
  if(dialog==='prize'&&data.selectPrize!==undefined)return showGeffenChoice(Number(data.selectPrize));
  if(data.prize!==undefined)return chooseGeffenPrize(Number(data.prize));
  if(data.guildTab||data.order)return handleBoard(data);
  if(data.quest)return completeQuest(data.quest);
  if (handleSkillMenu(data)) return;
  if (data.gearAction) return onGearClick(data);
  if (data.character) return selectCharacter(data.character);
  if (data.stat) return editStats(data.stat,Number(data.add));
  if(dialog==='album'&&data.region)return album(data.region);
  if(data.map&&Object.hasOwn(regions,data.map)){
    if(!routeOpen(profile,data.map))return expedition(regions[data.map].name+' · '+regions[data.map].description+'<br>Completa '+regions[routes[routes.indexOf(data.map)-1]].name+' para abrir esta ruta.');
    adventureId='field';mapId=data.map;originalGate=true;return expedition();
  }
  if(dialog==='expedition'&&atService('expedition')&&data.journey!=='tower'&&Object.hasOwn(journeys,data.journey)){
    const j=journeys[data.journey];
    if(!adventureOpen(data.journey))return expedition('Completa '+regions[routes[j.need-1]].name+' para abrir '+j.title+'.');
    mapId=j.route;adventureId=data.journey;
    if(j.objective)modeId='normal';
    return expedition();
  }
  if(dialog==='expedition'&&Object.hasOwn(challenges,data.challenge)){challengeId=data.challenge;return expedition()}
  if (data.mode) { modeId=data.mode; return expedition(); }
  switch (data.action) {
    case 'archive':return handleArchive();
    case 'skipBook':return $('dialog').querySelector('.bookReveal')?.classList.add('instant');
    case 'summary':showSummary();break;
    case 'deposit': if(dialog==='kafra')openBag();break;
    case 'settings': radio.open();break;
    case 'account': accounts.open();break;
    case 'news': accounts.notes();break;
    case 'exitGame': accounts.askExit();break;
    case 'returnTitle': accounts.quit();break;
    case 'askReset': confirmReset();break;
    case 'reset': resetProgress();break;
    case 'storage': if(zone==='town')openBag('storage');break;
    case 'guide': guide(); break;
    case 'respec':return resetTalents(false);
    case 'resetCL':return resetTalents(true);
    case 'gacha': gachaMenu(); break;
    case 'upgrades': upgradesMenu(); break;
    case 'summon': revealDraw(); break;
    case 'promote': promote(data.to); break;
    case 'skills': showSkills();break;
    case 'later': deferPromotion();break;
    case 'promotion': showPromotion(); break;
    case 'equipment': openBag('gear'); break;
    case 'defaultStats': editingStats=startingStats(hero.job); showStats(true); break;
    case 'saveStats': applyStats(); break;
    case 'roster': roster(); break;
    case 'continueField':if(dialog==='continueField'){closeDialog();advanceCycle()}break;
    case 'retryGuild':
      if(dialog==='end'&&run.courts&&profile.zeny>=journeys.guild.fee){
        $('retryPrice').hidden=false;
        const button=$('dialog').querySelector('[data-action="retryGuild"]');
        button.textContent='Pagar '+guildPrice()+' y entrar';button.dataset.action='payGuild';
      }
      break;
    case 'payGuild':
      if(dialog==='end'&&run.courts&&adventureId==='guild'&&$('retryPrice')?.hidden===false&&profile.zeny>=journeys.guild.fee)start('field');
      break;
    case 'start': if(dialog==='end'&&!run.courts||dialog==='expedition'&&atService(adventureId==='tower'?'tower':'expedition'))start('field');break;
    case 'town': saveInventory(); start('town'); break;
    case 'close': back(); break;
    case 'catalog': catalogMenu();break;
    case 'inventory': openBag(); break;
    case 'album': album(); break;
    case 'extract':extractRun();break;
    case 'joinEvent':acceptEvent();break;
    case 'fieldMap':showFieldMap();break;
    case 'retreat':
      if(resolved())return finish(true);
      showDialog('retreat',`<h1 id="heading">¿Volver a Prontera?</h1>
        ${riskReport()}<p>Abandonar no usa un portal ni una Butterfly Wing.</p>
        <div class="actions">${action('close','Cancelar',true)}${action('town','Terminar aventura')}</div>`);
      break;
  }
}
