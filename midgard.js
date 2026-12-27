'use strict';

// La frontera representa victorias consecutivas. Nunca se infiere de los récords de bajas.
const routes=['campo','payon','morroc','geffen'];
const professionRegion={
  sword:0,knight:0,archer:0,thief:0,
  novice:1,super:1,mage:1,assassin:1,hunter:1,bard:1,dancer:1,wizard:1,sage:1,
  lord:2,cross:2,sniper:2,high:2,hyper:2,clown:3,gypsy:3,professor:3
};
const routeOpen=(p,id)=>routes.includes(id)&&routes.indexOf(id)<=(p.passport?.wins||0);
const professionOpen=(p,id)=>routeOpen(p,routes[professionRegion[id]]);
const regionNeed=(p,id)=>professionOpen(p,id)?'✓ '+regions[routes[professionRegion[id]]].origin:
  'Falta abrir '+regions[routes[professionRegion[id]]].origin;
function initPassport(p){
  const old=p.passport||{},a=old.archive||{};
  const count=(n,max=999999)=>Number.isSafeInteger(n)?clamp(n,0,max):0;
  const wins=count(old.wins,4);
  const state=wins===4?count(a.state,2):0;
  p.passport={wins,notice:p.passport?old.notice===true:p.version===2,
    news:routes.slice(1,wins+1).includes(old.news)?old.news:null,
    archive:{state,leaders:state?count(a.leaders,6):0,
      stamps:routes.filter(id=>state&&Array.isArray(a.stamps)&&a.stamps.includes(id))},
    oca:count(old.oca),mystic:count(old.mystic),
    choice:wins===4&&Array.isArray(old.choice)&&old.choice.length===2&&old.choice[0]?.id!==old.choice[1]?.id&&
      old.choice.every(it=>it&&Object.hasOwn(equipment,it.id)&&it.quality===4)?
      old.choice.map(it=>normalizeLoot(it)):[]};
  // El prototipo regalaba la primera unidad de cada tipo. Reintegrar solo compras comprobables.
  if(p.provisions){
    for(const [id,cost] of Object.entries({white:40,blue:50,green:25})){
      const n=p.provisions[id];
      if(Number.isSafeInteger(n)&&n>1&&n<=999)p.zeny+=(n-1)*cost;
    }
    delete p.provisions;
  }
}
function weighted(list,weight,random=Math.random){
  if(!list.length)return;
  let roll=random()*list.reduce((sum,k)=>sum+weight(k),0);
  return list.find(k=>(roll-=weight(k))<0)??list.at(-1);
}
const albumNames={oca:'Old Card Album',mystic:'Mystical Card Album'};
const miniSpecies=routes.flatMap(id=>regions[id].sectors.slice(0,3).flatMap(s=>[s.boss,s.alternate].filter(Boolean)));
const albumGroups={
  oca:routes.map((id,i)=>({label:regions[id].origin,weight:[50,30,15,5][i],
    ids:regions[id].mobs.filter(k=>!miniSpecies.includes(k))})),
  mystic:[{label:'Minijefe',weight:90,ids:miniSpecies},
          {label:'MVP',weight:10,ids:routes.map(id=>regions[id].sectors.at(-1).boss)}]
};
function albumPool(p,key){
  return albumGroups[key].map(g=>({...g,ids:g.ids.filter(id=>cardRank(p,id)<maxCardRank)})).filter(g=>g.ids.length);
}
function albumWeight(id){
  const level=enemyBook[id].level;
  return level<=10?5:level<=20?3:level<=30?2:1;
}
function consumeAlbum(p,key,random=Math.random){
  if(!Object.hasOwn(albumNames,key)||!p.passport[key])return;
  const group=weighted(albumPool(p,key),g=>g.weight,random);
  if(!group)return;
  const id=weighted(group.ids,key==='oca'?albumWeight:()=>1,random);
  p.passport[key]--;
  return {id,rank:collectCard(p,id),label:group.label};
}
function albumButtons(){
  return '<div class="albumButtons">'+Object.entries(albumNames).map(([id,name])=>
    `<button class="secondary ${id}" data-book="${id}">${icon(id)}${name} ×${profile.passport[id]}</button>`).join('')+'</div>';
}
function bookMenu(key,open=false){
  if(!Object.hasOwn(albumNames,key)||!(dialog==='book'||dialog==='bag'&&bagTab==='cards'))return;
  const pool=albumPool(profile,key),total=pool.reduce((n,g)=>n+g.weight,0);
  const odds=pool.map(g=>g.label+' '+Number((100*g.weight/total).toFixed(2))+' %').join(' · ');
  const hit=open&&dialog==='book'?consumeAlbum(profile,key):null;
  let body;
  if(hit){
    saveInventory();
    if(hero.stats.cards.has(hit.id))recalculate();
    body=`<h2>${hit.label}</h2><section class="bookReveal">${icon('card')}<h2>${monsters[hit.id].name} · ${hit.rank?'+'+hit.rank:'Nueva'}</h2>
      <p>${cardPosition(hit.id)} · ${cardEffect(hit.id)}</p></section>
      <button class="secondary" data-action="skipBook">Omitir animación</button>`;
  }else body=`<p>${key==='oca'?'Una carta común global. Las especies de menor nivel son más frecuentes.':'Una carta especial global. Cada especie del grupo tiene la misma probabilidad.'}</p>
    <p>${odds||'Todas las cartas están al máximo. Conservas el álbum.'}</p>
    ${total&&profile.passport[key]?`<button class="primary" data-open-book="${key}">Abrir uno</button>`:''}`;
  showDialog('book',`${heading('Mochila · Cartas',albumNames[key])}<div class="bookCover ${key}">${icon(key)} ×${profile.passport[key]}</div>
    ${body}<div class="actions">${action('close','Volver a cartas')}</div>`);
}
const albumOdds={campo:.02,payon:.04,morroc:.06,geffen:.08};
const mysticalChance=.005;
function victoryEligible(state,won){
  const final=regions[state.route]?.sectors.at(-1);
  return !!(won&&final&&state.cleared===4&&state.sector===3&&state.bosses[3]===final.boss);
}
function recordVictory(p,route,random=Math.random){
  const pass=p.passport,i=routes.indexOf(route);
  if(!routeOpen(p,route))return;
  const first=i===pass.wins;
  if(first){
    pass.wins++;
    pass.news=routes[i+1]||null;
  }
  const a=pass.archive;
  if(a.state===1&&!a.stamps.includes(route))a.stamps.push(route);
  const roll=first&&i===3?0:random();
  const book=roll<albumOdds[route]?'oca':i===3&&roll<albumOdds[route]+mysticalChance?'mystic':'';
  if(book)pass[book]++;
  return {first,next:first?routes[i+1]:'',book};
}
function travelReport(){
  const win=run.victory;
  if(!win)return '';
  const next=win.next;
  return `<div class="passportReport">
    <div class="stampedRoute"><canvas id="wonRoute" width="200" height="130"></canvas><b class="inkStamp">✓ ${regions[run.route].origin}</b></div>
    ${next?`<canvas id="newRoute" width="200" height="130"></canvas><b>Ruta abierta · ${regions[next].name}</b><small>Todos tus personajes pueden viajar allí.</small>`:
      win.first?'✦ Viajero de Midgard · Pasaporte completo':''}</div>`;
}
const archiveReady=a=>a.state===1&&a.stamps.length===4&&a.leaders===6;
function archiveCard(pass){
  if(pass.wins<4)return '';
  const a=pass.archive;
  return `<article class="archiveCard"><b>El archivo de Boya · ${icon('mystic')} Mystical Card Album</b>
    ${a.state===2?'✓ Cobrado':`<p>Vence al MVP de cada región y derrota a 6 líderes ★ tras aceptar.</p>
      <p>${routes.map(id=>(a.stamps.includes(id)?'✓ ':'◇ ')+regions[id].origin).join(' · ')} · ★ ${a.leaders}/6</p>
      <button data-action="archive" ${a.state&&!archiveReady(a)?'disabled':''}>${a.state?'Cobrar':'Aceptar'}</button>`}</article>`;
}
function archiveReport(pass){
  const a=pass.archive;
  if(pass.wins<4||a.state===2)return '';
  const text=!a.state?'Nueva comisión en Boya':archiveReady(a)?'✓ Cobra el álbum místico en Boya':
    'Regiones '+a.stamps.length+'/4 · Líderes ★ '+a.leaders+'/6';
  return '<p class="record">El archivo de Boya · '+text+'</p>';
}
function advanceArchive(pass){
  const a=pass.archive;
  if(pass.wins!==4)return false;
  if(!a.state)a.state=1;
  else if(archiveReady(a)){a.state=2;pass.mystic++}
  else return false;
  return true;
}
function handleArchive(){
  if(dialog!=='guild'||!atService('guild')||!advanceArchive(profile.passport))return;
  const a=profile.passport.archive;
  saveInventory();updateCharacter();guildMenu(a.state===2?'Mystical Card Album · Mochila → Cartas':'Comisión aceptada',true);
}
function journeyNotice(){
  const p=profile.passport;
  if(!p.news&&!p.notice)return '';
  const text=(p.notice?'Las rutas vuelven a abrirse desde Prontera. Conservas tus personajes y pertenencias. ':'')+
    (p.news?'Nueva ruta · '+regions[p.news].name:'');
  p.news=null;p.notice=false;saveInventory();
  return '<p class="townNotice">'+text+'</p>';
}
function missionAccess(p,id,complete=false){
  return (complete&&!professionOpen(p,id)?'Pedido completo · ':'')+regionNeed(p,id);
}
