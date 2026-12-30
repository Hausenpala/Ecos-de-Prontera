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
    let changed=false;
    for(const [job,set] of Object.entries(p.loadouts)){
      for(const [slot,uid] of Object.entries(set))if(removed.has(uid)){
        changed=true;
        delete set[slot];
        const old=run.startingSets[job]?.[slot];
        if(old&&p.gear[old]&&!Object.values(p.loadouts).some(s=>Object.values(s).includes(old))&&
           (!['weapon','shield'].includes(slot)||!set.weapon&&!set.shield))set[slot]=old;
      }
    }
    if(changed){
      // Solo el cálculo de reservas escribe en los objetos supervivientes.
      if(p!==profile)for(const id in p.gear)p.gear[id]={...p.gear[id]};
      refreshOwners(p);
    }
  }
  return loss;
}
function bankedProfile(){
  if(zone!=='field'||!run?.receipts||run.finished||run.completedAt!=null)return profile;
  // Se serializa inmediatamente. No copiar todo el equipo por cada lote de monedas.
  const p={...profile},risk=exposure();
  if(risk.some(t=>t.kind==='gear')){
    p.gear={...profile.gear};
    p.loadouts=structuredClone(profile.loadouts);
  }
  subtractRisk(p,run.loot,risk);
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
// Nombre, riesgo, duración, condiciones, premio. Cada encuentro es independiente.
const offers={
  aid:['Acolyte',1,0,'Acércate para recibir una o más bendiciones.','Auxilio'],
  shop:['Merchant',1,0,'Compra una cura completa con 80 Zeny de esta aventura.','HP y SP'],
  race:['Carrera',1,24,'Llega al banderín antes del tiempo límite. Sin usar alas.','Zeny'],
  migration:['Migración',2,26,'Intercepta a tres viajeros antes de que salgan del mapa.','Zeny'],
  swarm:['Infestación',2,135,'Elimina las tres nidadas.','Materiales'],
  chest:['Treasure Chest',2,25,'Mantente junto al cofre durante 10 s. Los intrusos detienen la apertura.','Cofre'],
  rescue:['Rescate',2,28,'Protege al Novice durante 16 s. Tolera 5 s de contacto enemigo.','Materiales'],
  duel:['Desafío',3,19,'Derrota a dos élites antes de que expire el reloj.','Equipo o materiales'],
  curse:['Maldición',3,22,'Recibe 30 % más daño y derrota a siete enemigos en 22 s.','Dos premios'],
  wake:['Despertar',3,36,'Despierta al visitante y véncelo antes de que vuelva a dormir.','Premio de MVP'],
  tower:['Endless Tower',3,150,'Resiste cinco oleadas y vence al líder con su escolta. Sal del círculo para retirarte con lo ganado.','Un premio por oleada'],
  warp:['Warp Portal',2,32,'Entra al refugio oculto y derrota a sus cuatro guardias. Volverás al portal.','Cofre secreto']
};
const eventColors=['','#92f5db','#ffda86','#ff9896'];
function siteForEvent(avoid=[],range=490,random=Math.random){
  let best,score=-1;
  for(let i=0;i<32;i++){
    const x=fieldX(random()*arena.width,240),y=fieldY(random()*arena.height,230,255);
    if(!clearSite(x,y,64))continue;
    const pos={x,y},d=Math.min(...avoid.map(a=>dist(a,pos)));
    if(d>score){score=d;best=pos}
    if(d>range&&dist(hero,pos)<1250)return pos;
  }
  return best||run.navigation.safePoint(hero.x+500,hero.y,true);
}
// Primera nidada por región y tramo. Las siguientes duplican la anterior.
const swarmSize={
  campo: [6, 9,13,17],
  payon: [7,10,14,19],
  morroc:[8,11,16,22],
  geffen:[9,13,18,25]
};
function createOffer(type,pos){
  const [name,risk,duration,goal,reward]=offers[type];
  const e={...pos,id:++run.eventSerial,type,name,risk,duration,goal,reward,state:'open',units:[],wave:0,progress:0};
  if(type==='swarm'){
    const n=Math.min(25,Math.round(swarmSize[run.route][run.sector]*challenge().swarm));
    e.sizes=[n,2*n,4*n];
    e.limit=Math.min(24,n+3);
    e.batch=Math.ceil(n/7);
    e.goal=`Elimina tres nidadas de ${n}, ${2*n} y ${4*n} criaturas.`;
  }
  return e;
}
// Una tirada por segundo de simulación. La probabilidad es privada y no depende del render.
function eventClock(seconds,random){
  return {random,step:.00026*(300/seconds)**2,misses:0,second:0,count:0,branchAt:random()<.5?1:2};
}
function rollEvent(clock){
  const chance=Math.min(1,(clock.misses+1)*clock.step);
  if(clock.random()>=chance){clock.misses++;return false}
  clock.misses=0;clock.count++;return true;
}
function seedEvents(){
  run.eventSerial??=0;run.events=[];
  run.eventClock=eventClock(sectorLength(),landscapeRandom(run.landSeed^Math.imul(run.sector+1,0x38103)));
  run.activeEvent=run.nearEvent=null;run.blessUntil=run.agiUntil=run.powerUntil=0;
  run.aidAt=sectorLength()*(.18+.25*run.eventClock.random());
  run.previousOffers??=[];
}
function addEncounter(clock){
  const random=clock.random;
  if(clock.count===clock.branchAt&&run.branch&&!run.branch.awake&&!run.branch.announced){
    announceBranch(run.branch,random);return;
  }
  const poolTypes=Object.keys(offers).filter(k=>k!=='aid');
  const idle=poolTypes.filter(k=>!run.events.some(e=>e.type===k));
  const fresh=idle.filter(k=>!run.previousOffers.includes(k));
  const pool=fresh.length?fresh:idle.length?idle:poolTypes;
  const type=pool[Math.floor(random()*pool.length)];
  const avoid=[hero,...run.events,...run.chests];
  if(run.branch)avoid.push(run.branch);
  const e=createOffer(type,siteForEvent(avoid,530,random));
  run.events.push(e);
  run.previousOffers=[type,...run.previousOffers.slice(0,2)];
  notify(e.name+' · Riesgo '+e.risk+'/3 · Tab para ver el mapa',3);
}
function eventTarget(e){
  return e.type==='race'&&e.state==='active'?e.goalPoint:e;
}
function visibleEvents(){
  return run.activeEvent?.outside?[run.activeEvent]:run.events||[];
}
function eventMenu(){
  const e=run?.nearEvent;
  if(zone==='field'&&!dialog&&!e)return eventGuide();
  if(zone!=='field'||dialog||!e||e.state!=='open'||dist(hero,e)>102)return;
  showDialog('encounter',heading('Riesgo '+e.risk+'/3 · '+e.reward,e.name)+
    `<p>${e.goal} ${e.duration?e.duration+' s.':''}</p><p>Los demás encuentros siguen disponibles hasta que llegue el jefe.${e.duration>sectorLength()-sectorTime()?' Quedan solo '+Math.ceil(sectorLength()-sectorTime())+' s.':''}</p>
    <div class="actions">${action('close','Seguir explorando')}${action('joinEvent','Aceptar',true)}</div>`);
}
function acceptEvent(){
  const e=run.nearEvent;
  if(dialog!=='encounter'||!e||dist(hero,e)>102||e.state!=='open'||run.activeEvent||run.finished)return;
  closeDialog();
  if(e.type==='shop'&&run.loot.zeny<80)return notify('Necesitas 80 Zeny de esta aventura');
  run.nearEvent=null;run.activeEvent=e;e.state='active';e.start=e.next=run.time;
  e.end=e.start+Math.min(e.duration,sectorLength()-sectorTime());e.kills=run.kills;e.safe=5;
  if(e.type==='shop'){
    profile.zeny-=80;run.loot.zeny-=80;hero.hp=hero.maxHp;hero.sp=hero.maxSp;saveInventory();return resolveEvent(e,true);
  }
  if(e.type==='aid')return visitAcolyte(e);
  if(e.type==='race')e.goalPoint=siteForEvent([hero],760);
  if(e.type==='migration'){
    const x=fieldX(e.x<arena.width/2?0:arena.width),y=fieldY(e.y<arena.height/2?0:arena.height);
    const exits=[{x,y:e.y},{x:e.x,y},{x:arena.width-x,y:e.y},{x:e.x,y:arena.height-y}];
    e.goalPoint=exits.sort((a,b)=>Math.abs(dist(a,e)-1300)-Math.abs(dist(b,e)-1300))[0];
    eventWave(e,6);
    notify('Intercepta a tres viajeros · puntos turquesa en el radar',3);
  }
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
  e.state=win?'won':'failed';run.activeEvent=null;run.events=run.events.filter(o=>o!==e);run.nearEvent=null;
  for(const m of e.units){if(m.intent)endRoleAttack(m,true);m.hp=0}
  run.marks=run.marks.filter(m=>m.mob?.event!==e);
  if(e.outside)leaveVault(e);
  if(!win)return notify(e.name+' · Encuentro terminado',2);
  switch(e.type){
    case 'aid':case 'shop':case 'tower':break;
    case 'race':eventPrize(hero,'coin');break;
    case 'rescue':eventPrize(e,'horde');break;
    case 'swarm':eventPrize(e,'horde');break;
    case 'chest':case 'warp':scatterChest({...e,kind:'random'});break;
    case 'migration':eventPrize(hero,'coin');break;
    case 'curse':eventPrize(e,'horde');eventPrize(e,'double');break;
    default:eventPrize(e,e.type==='wake'?'bloody':'elite');
  }
  if(!['shop','aid','chest','warp'].includes(e.type)&&Math.random()<.045)butterfly(hero);
  notify(e.name+' · '+e.reward,3);
}
function swarmPoint(e,angle){
  // Evitar que un borde, un obstáculo o el movimiento acerquen el refuerzo al jugador.
  for(let i=0;i<16;i++){
    const a=angle+i*2.4,r=420+Math.random()*120;
    const x=e.x+Math.cos(a)*r,y=e.y+Math.sin(a)*r;
    if(fieldX(x)!==x||fieldY(y)!==y||Math.hypot(x-hero.x,y-hero.y)<380)continue;
    if(!clearSite(x,y,18))continue;
    const p=run.navigation.safePoint(x,y,true),radius=dist(p,e);
    if(radius<420||radius>540||dist(p,hero)<380)continue;
    if(!e.units.some(m=>dist(m,p)<34))return p;
  }
  // Reintentar en la próxima tanda, sin descontar esa unidad.
}
function eventWave(e,count){
  const wake=e.type==='wake',dir=Math.random()*TAU;
  const tower=e.type==='tower',swarm=e.type==='swarm',march=e.type==='migration';
  const roster=regions[run.route].mobs;
  let added=0;
  for(let i=0;i<count;i++){
    const a=dir+i*TAU/count,r=march?119:tower?269:206;
    const pos=swarm?swarmPoint(e,a):{x:e.x+r*Math.cos(a),y:e.y+r*Math.sin(a)};
    if(!pos)continue;
    if(enemies.length>=mobLimit()){
      const j=enemies.findIndex(m=>distantCommon(m)&&beyondView(m.x,m.y));
      if(j<0)break;
      enemies.splice(j,1);
    }
    const leader=tower&&e.wave===5&&!e.leader;
    let kind=wake?(run.bosses[3]==='king'?'eddga':'king'):branchPools[run.route].wave;
    if(tower)kind=e.wave===5?towerGuard[run.route][leader?0:1]:roster[(e.wave-1+i%Math.min(e.wave,2))%roster.length];
    const m=spawn(0,0,0,kind,pos,'event');
    m.event=e;m.summoned=true;m.nextHit=run.time+.9;
    if(leader){
      e.leader=m;m.huntLeader=m.towerLeader=true;m.scale=monsters[kind].size;m.radius=32;
      m.hp=m.maxHp=Math.round((1050+540*run.sector)*regions[run.route].hp*challenge().boss*(kind==='vagabond_wolf'?1.5:1));
    }else if(wake){
      m.huntLeader=true;m.visitor=true;m.scale=monsters[kind].size;m.radius=35;
      m.hp=m.maxHp=Math.round((460+290*run.sector)*regions[run.route].hp*challenge().boss);
    }else if(swarm){
      m.hp=m.maxHp=Math.max(6,Math.ceil(m.hp*.32));m.scale*=.83;m.nextSkill=Infinity;
    }else if(march){
      const p=e.goalPoint;
      m.exit={x:p.x===e.x?fieldX(p.x+(i-2.5)*84):p.x,y:p.y===e.y?fieldY(p.y+(i-2.5)*84):p.y};
      m.trail=run.navigation.trail(m,m.exit);
      m.flight=Math.max(52,m.trail.reduce((len,p,i,a)=>len+dist(p,a[i-1]||m),0)/21);
    }else{
      if(fieldRoles[kind])setupRole(m,run.time);
      if(e.type==='duel'||tower&&e.wave>=3&&i===0&&e.wave<5)promoteElite(m);
    }
    e.units.push(m);added++;
  }
  if(added&&!tower&&!swarm)e.wave++;
  if(march)run.navigation.routeTo(hero);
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
  if(type==='tower'&&d>440)return resolveEvent(e,false);
  if(type==='swarm'||type==='tower')return defendWaves(e);
  if(type==='migration'&&e.wave){
    if(e.units.filter(m=>m.hp<=0&&!m.escaped).length>=3)resolveEvent(e,true);
    else if(e.units.every(m=>m.hp<=0))resolveEvent(e,false);
    return;
  }
  if(e.units.some(m=>m.hp>0)||run.time<e.next)return;
  if(e.wave)return resolveEvent(e,true);
  const count={duel:2,wake:1,migration:6,warp:4}[type]||3+e.wave;
  e.next=run.time+(eventWave(e,count)?1:.4);
}
function closeEncounters(){
  // Al salir de un refugio hay que restaurar el mapa antes de colocar al jefe.
  if(run.activeEvent)resolveEvent(run.activeEvent,false);
  if(run.branch)endBranch(run.branch,false);
  run.events=[];run.nearEvent=null;run.eventClock=null;
}
function expeditionTick(dt){
  if(!run.events)return;
  run.nearEvent=null;
  const t=sectorTime(),clock=run.eventClock;
  if(run.portal||run.boss||t>=sectorLength()){
    if(clock||run.activeEvent||run.events.length||run.branch)closeEncounters();
    return;
  }
  if(run.activeEvent)tickOffer(run.activeEvent,dt);
  if(clock){
    const now=Math.floor(t+1e-7);
    if(t>=run.aidAt&&!run.activeEvent?.outside){
      run.aidAt=Infinity;
      run.events.push(createOffer('aid',siteForEvent([hero,...run.events],450,clock.random)));
      notify('Acolyte · Acércate para recibir ayuda',3);
    }
    while(clock.second<now){
      clock.second++;
      if(run.activeEvent?.outside)continue;
      if(rollEvent(clock))addEncounter(clock);
    }
  }
  if(!run.activeEvent?.outside){
    const aid=run.events.find(o=>o.type==='aid');
    if(aid&&dist(hero,aid)<96)visitAcolyte(aid);
  }
  if(run.activeEvent)return;
  let nearest=100;
  for(const e of run.events){
    const d=dist(hero,e);
    if(e.state==='open'&&d<nearest){nearest=d;run.nearEvent=e}
  }
}
function eventSignal(point,text,color,slot,active=false){
  const x=point.x,y=point.y,s=1/(view.scale||1);
  const left=view.x+Math.min(view.w*.28,82*s),right=view.x+view.w-Math.min(view.w*.28,82*s);
  const top=view.y+Math.min(view.h*.35,100*s),bottom=view.y+view.h-Math.min(view.h*.33,95*s);
  if(x>=view.x&&x<=view.x+view.w&&y>=view.y&&y<=view.y+view.h){
    if(!active)eventTile('ring',x,y);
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
  if(run.activeEvent?.outside||run.activeEvent?.type==='tower'){
    const e=run.activeEvent;
    ctx.save();ctx.lineWidth=5;ctx.strokeStyle='#bcb4eead';ctx.beginPath();ctx.arc(e.x,e.y,e.outside?410:440,0,TAU);ctx.stroke();ctx.restore();
  }
  run.arrowSlots=[];
  for(const e of visibleEvents()){
    const active=e.state==='active',target=eventTarget(e);
    if(!active||e.type==='rescue'){
      const actor={aid:'acolyte',rescue:'novice',shop:'merchant'}[e.type];
      if(actor)eventTile(actor,e.x,e.y);
    }
    if(e.type==='chest')sprite(ctx,'chest','idle',elapsed*10,e.x,e.y,1);
    const n=Math.ceil(e.end-run.time);
    if(active&&e.type==='migration'){
      const done=e.units.filter(m=>m.hp<=0&&!m.escaped).length;
      for(const m of travelers())eventSignal(m,`◆ ${done}/3 · ${n} s`,'#74ffff',e.id,true);
      continue;
    }
    const progress=e.type==='chest'?Math.floor(e.progress)+'/10':e.type==='rescue'?Math.ceil(e.safe)+' ♥':e.type==='curse'?Math.min(7,run.kills-e.kills)+'/7':e.type==='tower'?'Oleada '+Math.max(1,e.wave)+'/5':e.type==='swarm'?`${e.wave}/3 · ${(e.pending||0)+e.units.length} restantes`:'';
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
  const list=visibleEvents();
  if(!list.length)return '';
  const row=e=>{
    const p=eventTarget(e);
    const dir=Math.round(Math.atan2(p.y-hero.y,p.x-hero.x)*4/Math.PI);
    const icon='→↘↓↙←↖↑↗'[(dir+8)%8];
    const remaining=e.state==='active'?e.end-run.time:sectorLength()-sectorTime();
    return `<article><strong>${icon} ${e.name} · ${e.risk}/3</strong><b>${e.reward}</b><span>${e.goal}</span><small>${e.state==='active'?'Tiempo restante':'Disponible durante'} ${Math.max(0,Math.ceil(remaining))} s</small></article>`;
  };
  return `<section class="offerList">${list.map(row).join('')}</section>`;
}
function eventGuide(){
  const list=offerList();
  if(!list)return;
  showDialog('eventGuide',heading(currentSector().name,run.activeEvent?'Evento activo':'Encuentros cercanos')+
    list+'<p>Acércate al que prefieras y pulsa '+settings.label('KeyT')+' para participar. Puedes completar varios, uno a la vez, hasta que aparezca el jefe.</p>'+
    action('close','Continuar',true));
}

function visitAcolyte(e,random=Math.random){
  const buffs=[['Angelus','blessUntil'],['Increase AGI','agiUntil'],['Blessing','powerUntil']];
  const roll=random(),count=roll<.03?3:roll<.18?2:1,names=[];
  for(let i=0;i<count;i++){
    const [name,key]=buffs.splice(Math.floor(random()*buffs.length),1)[0];
    run[key]=run.time+25;names.push(name);
  }
  e.reward=names.join(' + ')+' · 25 s';
  if(e===run.activeEvent)return resolveEvent(e,true);
  run.events=run.events.filter(o=>o!==e);
  notify(e.reward,3);
}
const towerGuard={
  campo:['mastering','poring'],payon:['vagabond_wolf','wolf'],
  morroc:['ancient_mummy','mummy'],geffen:['kobold_leader','kobold_1']
};
function defendWaves(e){
  if(run.time<e.next)return;
  const tower=e.type==='tower',sizes=tower?[4,7,10,13,16]:e.sizes;
  e.units=e.units.filter(m=>m.hp>0);
  if(!e.pending&&!e.units.length){
    if(e.wave&&tower)eventPrize(e,'elite');
    if(e.wave===sizes.length)return resolveEvent(e,true);
    e.pending=sizes[e.wave++];
    e.next=run.time+(e.wave===1?0:1.25);
    return;
  }
  if(e.pending){
    const batch=tower?e.pending:Math.min(e.pending,e.batch,e.limit-e.units.length);
    if(batch>0)e.pending-=eventWave(e,batch);
    e.next=run.time+(tower?.15:.45);
  }
}
const encounterTiles=new Map();
function encounterTile(id){
  let c=encounterTiles.get(id);
  if(!c){
    c=document.createElement('canvas');c.width=140;c.height=150;
    const g=c.getContext('2d');
    if(id==='ring'){
      if(!images.cast)return;
      g.globalAlpha=.72;g.drawImage(images.cast,20,90,100,60);
    }else sprite(g,id,'idle0',0,70,120,.92,false,false);
    encounterTiles.set(id,c);
  }
  return c;
}
function eventTile(id,x,y){
  if(x<view.x-80||x>view.x+view.w+80||y<view.y-80||y>view.y+view.h+130)return;
  const c=encounterTile(id);
  if(c)ctx.drawImage(c,Math.round(x)-70,Math.round(y)-120);
}