'use strict';

// Las afinidades existentes conservan sus posiciones. Los dos accesorios comparten catálogo.
const cardPlaces={
  weapon:['hunter_fly','orc_skeleton','drops','andre','side_winder','mummy',...weaponCards,'wolf','scorpion','phreeoni','high_orc','orc_lady','orc_lord','king','vagabond_wolf'],
  shield:['argiope','deniro','ant_egg','ancient_mummy','maya','bigfoot','golem','ork_warrior','orc_zombie'],
  head:['nightmare','ghoul','metaller','wilow','orc_archer','desert_wolf_b','ork_hero','vocal'],
  body:['steel_chonchon','piere','savage',...armorCards,'picky','pecopeco','rocker'],
  cloak:['poison_toad','argos','frilldora','toad','deviling','hode','orc_baby','mastering','eclipse'],
  feet:['kobold_archer','verit','dragon_fly','eddga','muka','spore','poporing'],
  ring:['kobold_2','kobold_3','vitata','scorpion_king','choco','cat_o_nine_tail','kobold_1','smokie','yoyo','lunatic','mimic']
};
cardPlaces.shield.push('vadon');
cardPlaces.weapon.push('hydra');
cardPlaces.ring.push('kukre');
cardPlaces.weapon.push('marina');
cardPlaces.weapon.push('plankton');
cardPlaces.body.push('cornutus');
cardPlaces.ring.push('obeaune');
cardPlaces.cloak.push('marse');
cardPlaces.feet.push('merman');
cardPlaces.weapon.push('farmiliar');
cardPlaces.weapon.push('skeleton');
cardPlaces.weapon.push('skel_archer');
cardPlaces.weapon.push('skel_soldier');
cardPlaces.weapon.push('drainliar');
cardPlaces.feet.push('eggyra');
cardPlaces.shield.push('munak');
cardPlaces.ring.push('bon_gun');
cardPlaces.cloak.push('nine_tail');
cardPlaces.weapon.push('skeleton_general');
cardPlaces.feet.push('am_mut');
cardPlaces.feet.push('gajomart');
function cardFits(id,place){
  return cardPlaces[place==='ring2'?'ring':headPlaces.includes(place)?'head':place]?.includes(id)===true;
}
function cardPosition(id){
  return Object.keys(cardPlaces).filter(k=>cardFits(id,k)).map(k=>k==='ring'?'Accesorio':k==='head'?'Cabeza':gearSlots[k]).join(' o ');
}
// Una especie ocupa una entrada. 1 representa desbloqueada, 101 da el bono máximo.
const maxCardRank=100;
function cardRank(p,id){
  return Math.min(maxCardRank,Math.max(0,(p.cards[id]||0)-1));
}
function collectCard(p,id){
  if(!Object.hasOwn(cardTable,id))return;
  markObtained(p,'card',id);
  p.cards[id]=Math.min(maxCardRank+1,(p.cards[id]||0)+1);
  return cardRank(p,id);
}
function cardValue(n,rank){
  return Math.round(n*(100+rank))/100;
}
function cardPowers(p,id){
  const data=cardTable[id],rank=cardRank(p,id),scale=n=>cardValue(n||0,rank);
  const steps=Math.floor(rank/10);
  const stats=Object.fromEntries(Object.entries(data.stats||{}).map(([k,v])=>[k,scale(v)]));
  const hp=data.skill==='detox'?steps*2:id==='eddga'?steps:0;
  const damage=['tf_invenom','sm_magnum'].includes(data.skill)?steps/5:0;
  return {stats,hp:scale(data.hp)+hp,sp:scale(data.sp),damage:scale(data.attack)+damage,crit:scale(data.crit),
    dodge:data.skill==='tf_hiding'?steps/10:scale(data.dodge),flee:data.pair?scale(18):0,magicGuard:id==='angeling'?scale(25):0,
    insectGuard:id==='bigfoot'?scale(30):0,bossDamage:id==='king'?scale(12):0,
    treasure:id==='mimic'?0.004*(1+rank/100):0};
}

function cardOwner(p,id){
  for(const [family,set] of Object.entries(p.cardSets)){
    for(const [place,key] of Object.entries(set))if(key===id)return {family,place};
  }
}
function initCards(p){
  p.cards=Object.fromEntries(Object.keys(cardTable).filter(id=>Number.isSafeInteger(p.cards[id])&&p.cards[id]>0)
    .map(id=>[id,Math.min(maxCardRank+1,p.cards[id])]));
  const saved=p.cardSets||{};
  p.cardSets={};
  const legacy=new Map(),seen=new Set();
  // Antes las copias engarzadas no se incluían en el saldo libre.
  for(const [uid,item] of Object.entries(p.gear)){
    if(item?.card && Object.hasOwn(cardTable,item.card)){
      legacy.set(uid,item.card);
      collectCard(p,item.card);
      item.slot=true;
    }
    if(item)delete item.card;
  }
  for(const family of new Set([p.selected,...baseJobs])){
    const set=p.cardSets[family]={};
    const remember=(place,id)=>{
      if(!set[place]&&p.cards[id]&&cardFits(id,place)&&!seen.has(id)){
        set[place]=id;seen.add(id);
      }
    };
    for(const place of Object.keys(gearSlots))remember(place,saved[family]?.[place]);
    if(legacy.size)for(const [job,outfit] of Object.entries(p.loadouts)){
      if(jobs[job]?.family===family)for(const [place,uid] of Object.entries(outfit))remember(place,legacy.get(uid));
    }
  }
}
function activeCard(p,job,place,set=activeGear(p,job)){
  const id=p.cardSets?.[jobs[job].family]?.[place];
  return p.gear[set[place]]?.slot && p.cards[id] && cardFits(id,place)?id:null;
}
function selectCard(p,job,place,id){
  const family=jobs[job]?.family;
  if(!family||!Object.hasOwn(gearSlots,place)||!p.unlocked.includes(family))return false;
  const set=p.cardSets[family];
  if(id===null){
    if(!set[place])return false;
    delete set[place];return true;
  }
  if(!cardFits(id,place)||!p.cards[id]||!p.gear[activeGear(p,job)[place]]?.slot)return false;
  const owner=cardOwner(p,id);
  if(owner)delete p.cardSets[owner.family][owner.place];
  set[place]=id;
  return true;
}

function cardEffect(id,p=profile){
  const c=cardPowers(p,id),data=cardTable[id],lines=[];
  if(data.skill||id==='eddga')lines.push(data.text);
  for(const [k,n] of Object.entries(c.stats))lines.push(attributes[k].name+' +'+n);
  for(const [k,label] of Object.entries({hp:'HP',sp:'SP',crit:'Crítico',damage:'Daño físico',dodge:'Esquiva perfecta',bossDamage:'Daño contra jefes'})){
    if(c[k])lines.push(label+' +'+c[k]+(['hp','sp'].includes(k)?'':' %'));
  }
  if(c.magicGuard)lines.push('Daño mágico recibido −'+c.magicGuard+' %');
  if(c.insectGuard)lines.push('Daño de insectos −'+c.insectGuard+' %');
  if(c.treasure)lines.push('Materiales extra · '+Number((100*c.treasure).toFixed(3))+' % base');
  if(data.pair)lines.push('Con '+monsters[data.pair].name+', FLEE +'+c.flee);
  if(armorCards.has(id))lines.push('Elemento '+elements[mobElements[id]]);
  if(data.effects)lines.push(describeEffects(data.effects));
  for(const [a,b,v] of cardLinks)if(a===id||b===id)lines.push('Con '+monsters[a===id?b:a].name+' · '+describeEffects(v));
  return lines.join(' · ');
}
function cardGrowth(id){
  const skill=cardTable[id].skill;
  if(id==='eddga')return '+1 HP cada 10 niveles';
  if(skill==='detox')return '+2 HP cada 10 niveles';
  if(skill==='tf_hiding')return '+0,1 % de esquiva cada 10 niveles';
  return skill?'+0,2 % de daño físico cada 10 niveles':'+1 % por nivel';
}

let cardPlace='weapon';
function cardDeskFor(id){
  const equipped=activeGear(profile,hero.job);
  const places=Object.keys(gearSlots).filter(k=>cardFits(id,k));
  cardDesk(places.find(k=>profile.gear[equipped[k]]?.slot)||places[0]);
}
function cardPicture(id,rank){
  const art=typeof cardArt!=='undefined'&&cardArt[id];
  return `<figure class="cardFlip"><figcaption>${monsters[id].name} · +${rank}</figcaption><span>${art?'<img src="assets/cartas/'+art+'.bmp" alt="'+monsters[id].name+'">':icon('card')}</span></figure>`;
}
function foundCard(id,rank){
  if(typeof Image==='undefined')return;
  const node=$('foundCard');if(!node)return;
  node.innerHTML=cardPicture(id,rank);clearTimeout(foundCard.timer);
  foundCard.timer=setTimeout(()=>node.replaceChildren(),3200);
}
function cardDesk(place,message=''){
  const family=jobs[hero.job].family,choices=profile.cardSets[family],set=activeGear(profile,hero.job);
  const open=k=>!!profile.gear[set[k]]?.slot;
  bagTab='cards';bagQuery='';
  cardPlace=place||Object.keys(gearSlots).find(open)||'weapon';
  const current=choices[cardPlace],item=profile.gear[set[cardPlace]],available=open(cardPlace);
  const positions=dollRows.map(k=>{
    const label=gearSlots[k];
    const id=choices[k],gear=profile.gear[set[k]];
    const occupied=!gear&&occupying(profile,set,k);
    const state=occupied?'Ocupado por '+equipment[profile.gear[occupied].id].name:!gear?'Sin equipo':!gear.slot?'Sin ranura':id?'Activa':'Libre';
    return `<button data-card-place="${k}" aria-pressed="${cardPlace===k}">
      <b>${label}</b><span>${id?monsters[id].name+' +'+cardRank(profile,id):gear?equipment[gear.id].name:'—'}</span>
      <small class="${id&&open(k)?'met':''}">${id&&!open(k)?'Inactiva · ':''}${state}</small></button>`;
  }).join('');
  const compatible=Object.keys(profile.cards).filter(id=>cardFits(id,cardPlace));
  const options=compatible.map(id=>{
    const owner=cardOwner(profile,id),rank=cardRank(profile,id);
    const verb=id===current?'Retirar':owner?'Mover de '+(owner.family===family?gearSlots[owner.place]:jobs[owner.family].name):'Equipar';
    return `<article>${typeof cardArt!=='undefined'&&cardArt[id]?'<img width="50" height="65" alt="" src="assets/cartas/'+cardArt[id]+'.bmp">':'<canvas data-species="'+id+'" width="58" height="58"></canvas>'}
      <div><b>${monsters[id].name} · +${rank}</b><p>${cardEffect(id)}</p>
      <small>${rank===maxCardRank?'Nivel máximo':cardGrowth(id)}</small></div>
      <button class="secondary" data-choose-card="${id===current?'':id}" ${!available&&id!==current?'disabled':''}>${verb}</button></article>`;
  }).join('');
  const guidance=!item?'Equipa primero una pieza en esta posición.':
    !available?'Pide a '+resident('smith').name+' que abra una ranura en la forja.':
    current?'Al cambiar de carta, la anterior queda disponible.':'Elige una carta para esta posición.';
  const tabs=Object.entries(bagTabs).map(([id,label])=>`<button class="secondary" data-tab="${id}" aria-pressed="${id==='cards'}">${label}</button>`).join('');
  showDialog('bag',`<div class="gearWindow cardDesk">
    ${bagTitle('card','Cartas de '+jobs[hero.job].name)}
    <nav>${tabs}<b>${Object.keys(profile.cards).length} / ${Object.keys(cardTable).length} especies</b></nav>
    <div class="cardPanes">
      <section>${albumButtons()}<h2>Posiciones · ${jobs[family].name}</h2>
        <div class="cardBody"><canvas width="120" height="178"></canvas>${positions}</div>
      </section>
      <section><h2>${gearSlots[cardPlace]} · ${item?itemLabel(set[cardPlace]):'Sin equipo'}</h2>
        <p class="record" role="status">${message||guidance}</p>
        <div class="cardOptions">${options||'<p>Aún no tienes cartas compatibles. Consulta el bestiario para ver las posiciones de las especies descubiertas.</p>'}</div>
      </section>
    </div>
    <p class="record">Duplicadas +1 hasta +100 · Sin ranura, la carta queda inactiva.</p>
    <div class="actions">${action('close',withKafra?'Volver a Kafra':zone==='town'?'Volver':'Continuar',true)}</div>
    </div>`,true);
  const root=$('dialog');
  sprite(root.querySelector('.cardBody canvas').getContext('2d'),hero.job,'idle7',0,60,140,1.14);
  for(const c of root.querySelectorAll('[data-species]'))drawPortrait(c.getContext('2d'),c.dataset.species,c.width,c.height);
  root.querySelector('[data-card-place="'+cardPlace+'"]').focus({preventScroll:true});
}
function changeCard(id){
  if(!selectCard(profile,hero.job,cardPlace,id||null))return;
  saveGear();
  cardDesk(cardPlace,id?monsters[id].name+' equipada en '+gearSlots[cardPlace]+'.':'Carta retirada.');
  return true;
}
