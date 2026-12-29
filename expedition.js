'use strict';


// Los recibos pertenecen a la aventura. La partida guardada contiene solo la parte asegurada.
function beginExpedition(){
  run.receipts=[];run.butterflies=0;
  run.startingSets=structuredClone(profile.loadouts);run.previousOffers=[];
}
function receipt(kind,id,n=1){
  if(!run.receipts||run.finished||!Number.isSafeInteger(n)||n<1)return;
  for(let i=0;i<n;i++){
    const a=run.receipts,j=Math.floor(Math.random()*(a.length+1)),ticket={kind,id};
    a.push(ticket);[a[j],a[a.length-1]]=[ticket,a[j]];
  }
}
function exposure(){
  return run.receipts.slice(Math.round(run.receipts.length*.30));
}
function subtractRisk(p,loot,extra){
  const loss={zeny:Math.ceil(loot.zeny/2),soul:Math.ceil(loot.soul/2),gear:0,materials:0};
  for(const k of ['zeny','soul'])p[k]-=loss[k];
  const removed=new Set();
  for(const {kind,id} of extra){
    if(kind==='gear'){
      if(!p.gear[id])continue;
      removed.add(id);delete p.gear[id];loss.gear++;
    }else if(p[id]>0){p[id]--;loss.materials++}
  }
  if(removed.size){
    for(const [job,set] of Object.entries(p.loadouts)){
      for(const [slot,uid] of Object.entries(set))if(removed.has(uid)){
        delete set[slot];
        const old=run.startingSets[job]?.[slot];
        if(old&&p.gear[old]&&!Object.values(p.loadouts).some(s=>Object.values(s).includes(old))&&
           (!['weapon','shield'].includes(slot)||!set.weapon&&!set.shield))set[slot]=old;
      }
    }
    refreshOwners(p);
  }
  return loss;
}
function bankedProfile(){
  if(zone!=='field'||!run?.receipts||run.finished||run.completedAt!=null)return profile;
  const p={...profile,gear:structuredClone(profile.gear),loadouts:structuredClone(profile.loadouts)};
  subtractRisk(p,run.loot,exposure());
  return p;
}
function settleRun(keep){
  if(!run.receipts||run.settled)return;
  run.settled=true;
  if(keep)return;
  const loot=run.loot,extra=exposure();
  const lost=run.lost=subtractRisk(profile,loot,extra);
  loot.zeny-=lost.zeny;loot.soul-=lost.soul;
  loot.items-=lost.materials;
  for(const {kind,id} of extra)if(kind==='supply'&&!--loot.materials[id])delete loot.materials[id];
  const kept=new Set(Object.values(profile.gear));
  loot.gear=loot.gear.filter(item=>kept.has(item));
}
function riskReport(){
  const l=run.lost;
  if(l)return `<p>Perdiste ${l.gear} piezas, ${l.materials} materiales, ${l.zeny} Zeny y ${l.soul} fichas. El resumen muestra lo conservado.</p>`;
  if(run.extracted||run.completedAt!=null)return '<p>Botín recogido asegurado.</p>';
  if(!run.receipts)return '';
  return `<p>Si caes o abandonas, conservas al azar el 30 % del equipo y los materiales nuevos y la mitad de Zeny y fichas nuevos. Cartas y álbumes a salvo. En riesgo ahora · ${exposure().length} objetos, ${Math.ceil(run.loot.zeny/2)} Zeny y ${Math.ceil(run.loot.soul/2)} fichas.</p>`;
}
function askExit(){
  if(zone!=='field'||dialog||run.finished||run.completedAt!=null||hero.hp<=0)return;
  if(!run.portal&&!run.butterflies)return notify('Necesitas un portal o una Butterfly Wing');
  showDialog('extract',heading('Retirada segura',run.portal?'Portal de extracción':'Usar Butterfly Wing')+
    '<p>Conservas todo lo recogido. El botín del suelo queda atrás y la ruta no contará como victoria.</p><div class="actions">'+
    action('close','Continuar')+action('extract','Extraer',true)+'</div>');
}
function extractRun(){
  if(dialog!=='extract'||zone!=='field'||run.finished||run.completedAt!=null||hero.hp<=0)return;
  if(!run.portal){if(!run.butterflies)return;run.butterflies--}
  run.extracted=true;finish(false);
}
function butterfly(point){
  run.drops.push({kind:'butterfly',name:'Butterfly Wing',icon:'butterfly',color:'#ffe090',x:point.x,y:point.y,at:run.time,n:1});
}


const rhythms=[
  {name:'Exploración',duration:19,rate:.56,speed:.92},
  {name:'Avance',duration:28,rate:1.04,speed:1},
  {name:'Asedio',duration:16,rate:1.46,speed:1.08}
];
const siegeElite=(order,phase)=>phase.rate>1.2&&order%7===0;
function rhythm(){
  let t=sectorTime()%rhythms.reduce((n,p)=>n+p.duration,0);
  return rhythms.find(p=>(t-=p.duration)<0)||rhythms[0];
}
function farmBonus(route,gear){
  const rate=(gear?{geffen:.16,payon:.06}:{morroc:.14,geffen:.05})[route]||0;
  return 1+rate+Math.min(.18,Math.floor((run?.time||0)/60)*.018);
}
// Nombre, riesgo, duración, condiciones, premio. Se elige una oferta por ronda.
const offers={
  aid:['Acolytes',1,0,'Recupera 35 % de HP y SP y recibe protección durante 20 s.','Bendición'],
  shop:['Merchant',1,0,'Compra una Butterfly Wing con 80 Zeny recogidos en esta aventura.','Salida portátil'],
  race:['Carrera',1,24,'Llega al banderín antes del tiempo límite. Sin usar alas.','Butterfly Wing'],
  migration:['Migración',2,26,'Intercepta a tres viajeros antes de que salgan del mapa.','Zeny'],
  swarm:['Infestación',2,31,'Elimina las tres nidadas del foco.','Materiales'],
  chest:['Treasure Chest',2,25,'Mantente junto al cofre durante 10 s. Los intrusos detienen la apertura.','Cofre'],
  rescue:['Rescate',2,28,'Protege al Novice durante 16 s. Tolera 5 s de contacto enemigo.','Materiales y ala'],
  duel:['Desafío',3,19,'Derrota a dos élites antes de que expire el reloj.','Equipo o materiales'],
  curse:['Maldición',3,22,'Recibe 30 % más daño y derrota a siete enemigos en 22 s.','Dos premios'],
  wake:['Despertar',3,36,'Despierta al visitante y véncelo antes de que vuelva a dormir.','Premio de MVP'],
  tower:['Endless Tower',3,44,'Supera tres pisos de dificultad creciente. Sal del círculo para retirarte con lo ganado.','Un premio por piso'],
  warp:['Warp Portal',2,32,'Entra al refugio oculto y derrota a sus cuatro guardias. Volverás al portal.','Cofre secreto']
};
const eventColors=['','#92f5db','#ffda86','#ff9896'];
function siteForEvent(avoid=[],range=490){
  let best,score=-1;
  for(let i=0;i<32;i++){
    const x=fieldX(Math.random()*arena.width,240),y=fieldY(Math.random()*arena.height,230,255);
    if(!clearSite(x,y,64))continue;
    const pos={x,y},d=Math.min(...avoid.map(a=>dist(a,pos)));
    if(d>score){score=d;best=pos}
    if(d>range&&dist(hero,pos)<1250)return pos;
  }
  return best||run.navigation.safePoint(hero.x+500,hero.y,true);
}
function createOffer(type,pos){
  const [name,risk,duration,goal,reward]=offers[type];
  return {...pos,id:++run.eventSerial,type,name,risk,duration,goal,reward,state:'open',units:[],wave:0,progress:0};
}
function seedEvents(){
  run.eventSerial??=0;run.events=[];run.round=0;run.eventAt=9;
  run.activeEvent=run.nearEvent=null;run.blessUntil=0;
}
function dealEvents(){
  const list=[],avoid=[hero];if(run.branch)avoid.push(run.branch);
  for(const level of [1,2,3]){
    const pool=Object.keys(offers).filter(k=>offers[k][1]===level&&!run.previousOffers?.includes(k));
    const type=pool[Math.floor(Math.random()*pool.length)];
    const e=createOffer(type,siteForEvent(avoid));
    list.push(e);avoid.push(e);
  }
  for(const e of run.events)e.state='closed';
  run.events=list;run.previousOffers=list.map(o=>o.type);run.round++;
  run.eventAt=sectorTime()+Math.max(55,sectorLength()*.45); // Próxima ronda.
  notify('Elige un evento · '+list.map(o=>o.name).join(' / '),4);
}
function eventMenu(){
  const e=run?.nearEvent;
  if(zone==='field'&&!dialog&&!e)return eventGuide();
  if(zone!=='field'||dialog||!e||e.state!=='open'||dist(hero,e)>102)return;
  showDialog('encounter',heading('Riesgo '+e.risk+'/3 · '+e.reward,e.name)+
    `<p>${e.goal} ${e.duration?e.duration+' s.':''}</p><p>Al elegir, las otras ofertas se retiran. La rama sigue disponible.</p>
    <div class="actions">${action('close','Seguir explorando')}${action('joinEvent','Aceptar',true)}</div>`);
}
function acceptEvent(){
  const e=run.nearEvent;
  if(dialog!=='encounter'||!e||dist(hero,e)>102||e.state!=='open'||run.activeEvent||run.finished)return;
  closeDialog();
  if(e.type==='shop'&&run.loot.zeny<80)return notify('Necesitas 80 Zeny de esta aventura');
  for(const o of run.events)if(o!==e)o.state='closed';
  run.events=[e];run.nearEvent=null;run.activeEvent=e;e.state='active';e.start=e.next=run.time;
  e.end=e.start+e.duration;e.kills=run.kills;e.safe=5;
  if(e.type==='shop'){
    profile.zeny-=80;run.loot.zeny-=80;run.butterflies++;saveInventory();return resolveEvent(e,true);
  }
  if(e.type==='aid'){
    hero.hp=Math.min(hero.maxHp,hero.hp+Math.ceil(.35*hero.maxHp));
    hero.sp=Math.min(hero.maxSp,hero.sp+Math.ceil(.35*hero.maxSp));
    run.blessUntil=run.time+20;return resolveEvent(e,true);
  }
  if(e.type==='race'||e.type==='migration')e.goalPoint=siteForEvent([hero],760);
  if(e.type==='warp')enterVault(e);
  if(e.type==='wake')notify('¡MVP despierto! · '+(run.bosses[3]==='king'?'Eddga':'King Poring'),3);
}
function eventJump(pos){
  cancelCharge('change');hero.attack=hero.skillPose=null;
  Object.assign(hero,run.navigation.safePoint(pos.x,pos.y,true));
  hero.invincible=Math.max(hero.invincible,.85);follow(1);
}
function eventPrize(e,type){
  const p=run.navigation.safePoint(e.x,e.y);
  const loot=type==='coin'?{kind:'coin',n:220+80*run.sector,name:'Zeny',icon:'zenybag'}:branchPrize(run.route,Math.random,type);
  run.drops.push({...loot,...p,route:run.route,at:run.time,color:'#ffdc87',chest:p});
}
function resolveEvent(e,win){
  if(e!==run.activeEvent||e.state!=='active')return;
  e.state=win?'won':'failed';run.activeEvent=null;run.events=[];run.nearEvent=null;
  for(const m of e.units){if(m.intent)endRoleAttack(m,true);m.hp=0}
  run.marks=run.marks.filter(m=>m.mob?.event!==e);
  if(e.outside)leaveVault(e);
  if(!win)return notify(e.name+' · Encuentro terminado',2);
  switch(e.type){
    case 'aid':case 'shop':case 'tower':break;
    case 'race':butterfly(hero);break;
    case 'rescue':butterfly(e);eventPrize(e,'horde');break;
    case 'swarm':eventPrize(e,'horde');break;
    case 'chest':case 'warp':scatterChest({...e,kind:'random'});break;
    case 'migration':eventPrize(hero,'coin');break;
    case 'curse':eventPrize(e,'horde');eventPrize(e,'double');break;
    default:eventPrize(e,e.type==='wake'?'bloody':'elite');
  }
  notify(e.name+' · '+e.reward,3);
}
function eventWave(e,count){
  const wake=e.type==='wake',dir=Math.random()*TAU;
  let added=0;
  for(let i=0;i<count;i++){
    if(enemies.length>=mobLimit()){
      const j=enemies.findIndex(m=>distantCommon(m)&&beyondView(m.x,m.y));
      if(j<0)break;
      enemies.splice(j,1);
    }
    const a=dir+i*TAU/count,r=e.type==='migration'?72:206;
    const pos=run.navigation.safePoint(e.x+r*Math.cos(a),e.y+r*Math.sin(a),true);
    const kind=wake?(run.bosses[3]==='king'?'eddga':'king'):branchPools[run.route].wave;
    const m=spawn(0,0,0,kind,pos,'event');
    m.event=e;m.summoned=true;m.nextHit=run.time+.9;
    if(wake){
      m.huntLeader=true;m.visitor=true;m.scale=monsters[kind].size;m.radius=35;
      m.hp=m.maxHp=Math.round((460+290*run.sector)*regions[run.route].hp);
    }else{
      if(fieldRoles[kind])setupRole(m,run.time);
      if(e.type==='duel'||e.type==='tower'&&i<=e.wave)promoteElite(m);
    }
    e.units.push(m);added++;
  }
  if(added)e.wave++;
  return added;
}
function tickOffer(e,dt){
  const age=run.time-e.start,d=dist(hero,e),type=e.type;
  if(run.time>=e.end)return resolveEvent(e,false);
  if(type==='race'){if(dist(hero,e.goalPoint)<88)resolveEvent(e,true);return}
  if(type==='curse'){if(run.kills-e.kills>=7)resolveEvent(e,true);else if(age>=22)resolveEvent(e,false);return}
  if(type==='chest'||type==='rescue'){
    if(run.time>=e.next&&eventWave(e,3))e.next=run.time+5;
    const contested=enemies.some(m=>m.hp>0&&dist(m,e)<62);
    if(type==='chest'){if(d<108&&!contested)e.progress+=dt;if(e.progress>=10)resolveEvent(e,true)}
    else{
      if(contested||d>310)e.safe-=dt;
      if(e.safe<=0)resolveEvent(e,false);else if(age>=16)resolveEvent(e,true);
    }
    return;
  }
  if(type==='tower'&&d>370)return resolveEvent(e,false);
  if(type==='migration'&&e.wave){
    if(e.units.filter(m=>m.hp<=0&&!m.escaped).length>=3)resolveEvent(e,true);
    else if(e.units.every(m=>m.hp<=0))resolveEvent(e,false);
    return;
  }
  if(e.units.some(m=>m.hp>0)||run.time<e.next)return;
  if(e.wave&&type==='tower')eventPrize(e,'elite');
  if(e.wave>=(['tower','swarm'].includes(type)?3:1))return resolveEvent(e,true);
  const count={duel:2,wake:1,migration:6,warp:4}[type]||3+e.wave;
  e.next=run.time+(eventWave(e,count)?1:.4);
}
function expeditionTick(dt){
  if(!run.events)return;
  run.nearEvent=null;
  if(run.portal||run.boss||sectorTime()>=sectorLength()-1){
    if(run.activeEvent)resolveEvent(run.activeEvent,false);
    run.events=[];return;
  }
  if(run.activeEvent)return tickOffer(run.activeEvent,dt);
  const t=sectorTime();
  if(t>=run.eventAt&&run.round<2&&sectorLength()-t>49)dealEvents();
  for(const e of run.events){
    if(t+e.duration>=sectorLength()-1)e.state='closed';
    if(e.state==='open'&&dist(hero,e)<100)run.nearEvent=e;
  }
}
function eventSignal(point,text,color,slot,active=false){
  const x=point.x,y=point.y,s=1/(view.scale||1);
  const left=view.x+Math.min(view.w*.28,82*s),right=view.x+view.w-Math.min(view.w*.28,82*s);
  const top=view.y+Math.min(view.h*.35,100*s),bottom=view.y+view.h-Math.min(view.h*.33,95*s);
  if(x>=view.x&&x<=view.x+view.w&&y>=view.y&&y<=view.y+view.h){
    if(!active)castCircle(x,y,49,.72+.15*Math.sin(run.time*3));
    label(text,x,y-53,14*s,color);return;
  }
  const cx=(left+right)/2,cy=(top+bottom)/2,dx=x-cx,dy=y-cy;
  const scale=Math.min((right-left)/2/Math.abs(dx||.01),(bottom-top)/2/Math.abs(dy||.01));
  const px=cx+dx*scale,py=cy+dy*scale;
  let ty=py;
  for(const p of run.arrowSlots)if(Math.abs(p.x-px)<120*s&&Math.abs(p.y-ty)<22*s)ty+=py>cy?-24*s:24*s;
  run.arrowSlots.push({x:px,y:ty});
  ctx.save();ctx.translate(px,ty);ctx.scale(s,s);ctx.rotate(Math.atan2(dy,dx));ctx.translate(9+Math.sin(run.time*4+slot)*4,0);
  ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(10,0);ctx.lineTo(-6,-6);ctx.lineTo(-3,0);ctx.lineTo(-6,6);ctx.fill();ctx.restore();
  label(text,px,ty-13*s,12*s,color);
}
function drawEvents(){
  if(!run.events||run.completedAt!=null)return;
  if(run.activeEvent?.outside){
    const e=run.activeEvent;
    ctx.save();ctx.lineWidth=5;ctx.strokeStyle='#bcb4eead';ctx.beginPath();ctx.arc(e.x,e.y,410,0,TAU);ctx.stroke();ctx.restore();
  }
  run.arrowSlots=[];
  for(const e of run.events){
    if(e.state==='closed')continue;
    const active=e.state==='active',target=e.type==='race'&&active?e.goalPoint:e;
    if(!active||e.type==='rescue'){
      const actor={aid:'acolyte',rescue:'novice',shop:'merchant'}[e.type];
      if(actor&&Math.abs(e.x-hero.x)<900)sprite(ctx,actor,'idle0',0,e.x,e.y,.92,false,false);
    }
    if(e.type==='chest')sprite(ctx,'chest','idle',elapsed*10,e.x,e.y,1);
    const n=Math.ceil(e.end-run.time);
    const progress=e.type==='chest'?Math.floor(e.progress)+'/10':e.type==='rescue'?Math.ceil(e.safe)+' ♥':e.type==='curse'?Math.min(7,run.kills-e.kills)+'/7':e.type==='tower'?'P'+e.wave:'';
    eventSignal(target,e.name+(active?' '+progress+' '+n+' s':' · '+e.risk+'/3'),eventColors[e.risk],e.id,active);
  }
  const b=run.branch;
  if(b?.announced&&!b.awake&&!(b.x>=view.x&&b.x<=view.x+view.w&&b.y>=view.y&&b.y<=view.y+view.h))eventSignal(b,b.name,'#e6baff',0);
}


// El refugio usa un fondo ya cargado. No genera otra textura del tamaño del sector.
function enterVault(e){
  e.returnPoint={x:hero.x,y:hero.y};
  const state={};
  for(const k of ['navigation','trees','canopies','background','chests','drops','marks','branch','quarry','director'])state[k]=run[k];
  e.outside={state,enemies,effects,numbers};
  Object.assign(run,{navigation:createNavigation({},[]),trees:[],canopies:[],background:images.payon,
    chests:[],drops:[],marks:[],branch:null,quarry:null,director:attackDirector(run.route)});
  enemies=[];effects=[];numbers=[];hero.fields=[];hero.strikes=[];hero.wall=null;
  e.x=arena.width/2;e.y=arena.height/2;eventJump(e);
}
function leaveVault(e){
  const saved=e.outside;
  if(!saved)return;
  Object.assign(run,saved.state);enemies=saved.enemies;effects=saved.effects;numbers=saved.numbers;
  delete e.outside;
  hero.fields=[];hero.strikes=[];hero.wall=null;
  eventJump(e.returnPoint);Object.assign(e,e.returnPoint);
}
function limitVault(){
  const e=run.activeEvent;
  if(!e?.outside)return;
  const r=dist(hero,e);
  if(r>410){hero.x=e.x+(hero.x-e.x)*410/r;hero.y=e.y+(hero.y-e.y)*410/r}
}

function offerList(){
  const list=(run.events||[]).filter(e=>e.state!=='closed');
  if(!list.length)return '';
  const row=e=>{
    const p=e.type==='race'&&e.state==='active'?e.goalPoint:e;
    const dir=Math.round(Math.atan2(p.y-hero.y,p.x-hero.x)*4/Math.PI);
    const icon='→↘↓↙←↖↑↗'[(dir+8)%8];
    const until=run.round===1&&sectorLength()-run.eventAt>49?run.eventAt-sectorTime():Infinity;
    const remaining=e.state==='active'?e.end-run.time:Math.min(until,sectorLength()-sectorTime()-1-e.duration);
    return `<article><strong>${icon} ${e.name} · ${e.risk}/3</strong><b>${e.reward}</b><span>${e.goal}</span><small>${e.state==='active'?'Tiempo restante':'Disponible durante'} ${Math.max(0,Math.ceil(remaining))} s</small></article>`;
  };
  return `<section class="offerList">${list.map(row).join('')}</section>`;
}
function eventGuide(){
  const list=offerList();
  if(!list)return;
  showDialog('eventGuide',heading(currentSector().name,run.activeEvent?'Evento activo':'Encuentros cercanos')+
    list+'<p>Acércate al que prefieras y pulsa '+settings.label('KeyT')+' para participar. Solo puedes aceptar uno de cada grupo.</p>'+
    action('close','Continuar',true));
}