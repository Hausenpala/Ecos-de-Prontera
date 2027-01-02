'use strict';


// Los recibos pertenecen a la aventura. La partida guardada contiene solo la parte asegurada.
const visitorMVP=()=>run.route==='geffen'?'phreeoni':run.bosses.at(-1)==='king'?'eddga':'king';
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
const cashRisk=(loot,key)=>Math.ceil(Math.max(0,loot[key]-(run.secured?.[key]||0))/2);
function subtractRisk(p,loot,extra){
  const loss={zeny:cashRisk(loot,'zeny'),soul:cashRisk(loot,'soul'),gear:0,materials:0};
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
  if(zone!=='field'||!run?.receipts||run.finished||resolved())return profile;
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
  if(run.extracted||resolved())return '<p>Botín recogido asegurado.</p>';
  if(!run.receipts)return '';
  return `<p>Si caes o abandonas, conservas al azar el 30 % del equipo y los materiales nuevos y la mitad de Zeny y fichas nuevos. Cartas y álbumes a salvo. En riesgo ahora · ${exposure().length} objetos, ${cashRisk(run.loot,'zeny')} Zeny y ${cashRisk(run.loot,'soul')} fichas.</p>`;
}
function askExit(){
  if(zone!=='field'||dialog||run.finished||resolved()||hero.hp<=0)return;
  if(!canExtractFree()&&!exitWings())return notify(run.format==='tower'?'Necesitas un Ala de Mosca o vencer al MVP del quinto piso de la serie':'Necesitas un portal o una Butterfly Wing');
  showDialog('extract',heading('Retirada segura',canExtractFree()?'Portal de extracción':run.format==='tower'?'Usar 1 Ala de Mosca':'Usar Butterfly Wing')+
    '<p>Conservas todo lo recogido. El botín del suelo queda atrás y la ruta no contará como victoria.</p><div class="actions">'+
    action('close','Continuar')+action('extract','Extraer',true)+'</div>');
}
function extractRun(){
  if(dialog!=='extract'||zone!=='field'||run.finished||resolved()||hero.hp<=0)return;
  if(!canExtractFree()){
    if(!exitWings())return;
    if(run.format==='tower')run.wings--;else run.butterflies--;
  }
  run.extracted=true;finish(false);
}
function butterfly(point){
  if(run.format==='tower')return;
  run.drops.push({kind:'butterfly',name:'Butterfly Wing',icon:'butterfly',color:'#ffe090',x:point.x,y:point.y,at:run.time,n:1});
}


function farmBonus(route,gear){
  const rate=(gear?{geffen:.16,payon:.06}:{morroc:.14,geffen:.05})[route]||0;
  return 1+rate+Math.min(.18,Math.floor((run?.time||0)/60)*.018);
}
// Nombre, riesgo, duración, condiciones, premio. Cada encuentro es independiente.
const offers={
  aid:['Acolyte',1,0,'Acércate para recibir una o más bendiciones.','Auxilio'],
  shop:['Merchant',1,0,'Yggdrasil Berry · recupera todo el HP y SP por 5.000 Zeny.','HP y SP'],
  race:['Carrera',1,24,'Llega al banderín antes del tiempo límite. Sin usar alas.','Zeny'],
  migration:['Migración',2,26,'Intercepta a tres viajeros antes de que salgan del mapa.','Zeny'],
  swarm:['Infestación',2,135,'Elimina las tres nidadas.','Materiales'],
  chest:['Treasure Chest',2,25,'Mantente junto al cofre durante 10 s. Los intrusos detienen la apertura.','Cofre'],
  rescue:['Rescate',2,28,'Protege al Novice durante 16 s. Tolera 5 s de contacto enemigo.','Materiales'],
  duel:['Desafío',3,19,'Derrota a dos élites antes de que expire el reloj.','Equipo o materiales'],
  curse:['Maldición',3,35,'Vence a dos grupos de 7 y 10. Derrota al portador marcado para recuperar tu velocidad.','Dos premios'],
  wake:['Despertar',3,36,'Despierta al visitante y véncelo antes de que vuelva a dormir.','Premio de MVP'],
  sacrifice:['Sacrificio',3,45,'Derrota monstruos dentro del círculo.','SP máx. +5 % por expedición · tope 15 %'],
  warp:['Warp Portal',2,65,'Derrota a 10 y luego 20 guardias, con uno y dos élites. Regresas al portal.','Cofre secreto']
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
  if(type==='sacrifice'){
    e.kind={campo:'poring',payon:'wolf',morroc:'scorpion',geffen:'ork_warrior'}[run.route];
    e.quota=Math.max(20,Math.round((20+run.sector*7+routes.indexOf(run.route)*2)*challenge().swarm));
    e.goal=`Atrae y derrota ${e.quota} monstruos dentro del círculo.`;
  }
  if(type==='swarm'){
    const n=Math.min(25,Math.round(swarmSize[run.route][combatBand()]*challenge().swarm));
    e.sizes=[n,2*n,4*n];
    e.limit=Math.min(24,n+3);
    e.batch=Math.ceil(n/7);
    e.goal=`Elimina tres nidadas de ${n}, ${2*n} y ${4*n} criaturas.`;
  }
  return e;
}
// Una tirada por segundo de simulación. La probabilidad es privada y no depende del render.
function eventClock(seconds,random){
  const until=seconds*pressure.eventCutoff;
  return {random,until,step:pressure.eventStep*(300/until)**2,misses:0,second:0,count:0,branchAt:random()<.5?1:2};
}
function rollEvent(clock){
  const t=++clock.second;
  if(t>clock.until)return false;
  const chance=Math.min(1,(clock.misses+1)*clock.step*(1+.20*(t/clock.until)**2)*(clock.pace??1));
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
  const remaining=sectorLength()-sectorTime();
  const minimum={migration:32,sacrifice:52,swarm:46,warp:35,curse:28,rescue:21,chest:16};
  const poolTypes=Object.keys(offers).filter(k=>(k!=='sacrifice'||!(run.sacrifice>=15))&&k!=='aid'&&(k!=='shop'||berryAvailable())&&remaining>=(minimum[k]||12));
  if(!poolTypes.length)return;
  const idle=poolTypes.filter(k=>!run.events.some(e=>e.type===k));
  const fresh=idle.filter(k=>!run.previousOffers.includes(k));
  const pool=fresh.length?fresh:idle.length?idle:poolTypes;
  const type=pool[Math.floor(random()*pool.length)];
  const avoid=[hero,...run.events,...run.chests];
  if(run.branch)avoid.push(run.branch);
  const e=createOffer(type,siteForEvent(avoid,530,random));
  run.events.push(e);
  run.previousOffers=[type,...run.previousOffers.slice(0,2)];
  e.revealed=run.time;
}
function eventTarget(e){
  if(e.type==='curse'&&e.carrier?.hp>0)return e.carrier;
  if(e.type==='migration'&&e.state==='active'){
    let closest=null;
    for(const m of e.units)if(m.hp>0&&(!closest||dist(hero,m)<dist(hero,closest)))closest=m;
    if(closest)return closest;
  }
  return e.type==='race'&&e.state==='active'?e.goalPoint:e;
}
const eventGuards={
  campo:['rocker','roda_frog'],payon:['wolf','elder_wilow'],
  morroc:['desert_wolf','mummy'],geffen:['ork_warrior','orc_archer']
};
function eventRounds(e){
  e.sizes=e.type==='warp'?[10,20]:[7,10];
  e.pace=directorPace();
  e.batch=clamp(run.director?.budget||3,2,5);
  e.limit=Math.min(14,e.batch*2+run.sector+2);
}
function visibleEvents(){
  return run.activeEvent?.outside?[run.activeEvent]:run.events||[];
}
const berryAvailable=()=>run.sector===1||run.sector===2;
function eventMenu(){
  if(zone!=='field'||dialog)return;
  if(run.activeEvent?.type==='chest'){
    const chest=run.activeEvent;
    return notify(dist(hero,chest)>125?'Acércate al cofre':enemies.some(m=>m.hp>0&&dist(m,chest)<62)?'Despeja el cofre':'Abriendo · '+Math.floor(chest.progress)+'/10 s');
  }
  const e=run.nearEvent=!run.activeEvent&&(run.events||[]).filter(o=>o.state==='open'&&dist(hero,o)<=125).sort((a,b)=>dist(hero,a)-dist(hero,b))[0]||null;
  if(!e){
    if(run.chests.some(c=>dist(hero,c)<100&&run.navigation.straight(hero,c,0)))return checkTreasure(100);
    const p=nearPassage();if(p)return crossPassage(p);
    return eventGuide();
  }
  showDialog('encounter',heading('Riesgo '+e.risk+'/3 · '+e.reward,e.name)+
    `<p>${e.goal} ${e.duration?e.duration+' s.':''}</p><p>Los demás encuentros siguen disponibles hasta que llegue el jefe.${e.duration>sectorLength()-sectorTime()?' Quedan solo '+Math.ceil(sectorLength()-sectorTime())+' s.':''}</p>
    <div class="actions">${action('close','Seguir explorando')}${action('joinEvent',e.type==='shop'?'Comprar y consumir':'Aceptar',true)}</div>`);
}
function acceptEvent(){
  const e=run.nearEvent;
  if(dialog!=='encounter'||!e||dist(hero,e)>125||e.state!=='open'||run.activeEvent||run.finished)return;
  closeDialog();
  if(e.type==='sacrifice'&&sectorLength()-sectorTime()<=e.duration)return notify('Falta tiempo para el ritual');
  if(e.type==='shop'&&(!berryAvailable()||profile.zeny<5000))return notify('Necesitas 5.000 Zeny');
  run.nearEvent=null;run.activeEvent=e;e.state='active';e.start=e.next=run.time;
  e.end=e.start+Math.min(e.duration,sectorLength()-sectorTime());e.kills=run.kills;e.safe=5;
  if(e.type==='shop'){
    profile.zeny-=5000;run.loot.zeny=Math.max(0,run.loot.zeny-5000);
    if(run.secured)run.secured.zeny=Math.min(run.secured.zeny,run.loot.zeny);
    hero.hp=hero.maxHp;hero.sp=hero.maxSp;saveInventory();return resolveEvent(e,true);
  }
  if(e.type==='aid')return visitAcolyte(e);
  if(e.type==='race')e.goalPoint=siteForEvent([hero],760);
  if(e.type==='migration'){
    e.lanes=migrationLanes(hero);
    eventWave(e,6);
    notify('Intercepta a tres viajeros · puntos turquesa en el radar',3);
  }
  if(e.type==='warp'||e.type==='curse')eventRounds(e);
  if(e.type==='warp')enterVault(e);
  if(e.type==='wake')notify('¡MVP despierto! · '+monsters[visitorMVP()].name,3);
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
    case 'aid':case 'shop':break;
    case 'sacrifice':{
      const before=hero.sp;
      adventureResult('sacrifice',e.kind);
      run.sacrifice=Math.min(15,(run.sacrifice||0)+5);
      recalculate();hero.sp=before;
      break;
    }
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
// La banda entra desde el lado más cercano. En el centro ya ha avanzado parte del recorrido.
function migrationLanes(origin){
  const horizontal=Math.min(origin.x,arena.width-origin.x)<Math.min(origin.y,arena.height-origin.y);
  const along=horizontal?origin.x:origin.y,across=horizontal?origin.y:origin.x;
  const length=horizontal?arena.width:arena.height,width=horizontal?arena.height:arena.width;
  const forward=along<length/2?1:-1,side=across<width/2?1:-1;
  const point=(a,b)=>run.navigation.safePoint(fieldX(horizontal?a:b),fieldY(horizontal?b:a),true);
  const lanes=[],edge=horizontal?fieldX:fieldY;
  const near=Math.abs(along-edge(forward>0?0:length))<490;
  for(let i=0;i<6;i++){
    const lane=across+side*((near?710:135)+(i-2.5)*104);
    let start,best=-Infinity;
    // Si un río o un risco junta dos posiciones, buscar tierra libre en la misma banda.
    for(let n=0;n<18;n++){
      const a=near?edge(forward>0?0:length)+forward*((i%2)*82+(n%3)*115):along-forward*(610+(i%3)*80-(n%3)*105);
      const p=point(a,lane+side*(n%2?1:-1)*Math.floor(n/2)*65);
      const distance=dist(origin,p);
      const gap=lanes.reduce((min,l)=>Math.min(min,dist(l.start,p)),140);
      const score=Math.min(gap-85,distance-390,1100-distance);
      if(score>best){start=p;best=score}
      if(best>=0)break;
    }
    const exit=point(forward>0?length:0,lane-side*180);
    lanes.push({start,exit});
  }
  return lanes;
}
function eventWave(e,count){
  const wake=e.type==='wake',dir=Math.random()*TAU;
  const guards=e.type==='warp'||e.type==='curse';
  const swarm=e.type==='swarm',march=e.type==='migration';
  let added=0;
  for(let i=0;i<count;i++){
    const a=dir+i*TAU/count,r=guards?285:206;
    const pos=march?e.lanes[i].start:swarm?swarmPoint(e,a):{x:e.x+r*Math.cos(a),y:e.y+r*Math.sin(a)};
    if(!pos)continue;
    if(enemies.length>=mobLimit()){
      const j=enemies.findIndex(m=>distantCommon(m)&&beyondView(m.x,m.y));
      if(j>=0)enemies.splice(j,1);
      else if(!march)break; // La banda debe tener seis viajeros incluso sin patrullas reciclables.
    }
    let kind=wake?visitorMVP():branchPools[run.route].wave;
    const index=guards?e.sizes[e.wave-1]-e.pending+added:0;
    if(guards)kind=eventGuards[run.route][index%2];
    const m=spawn(0,0,0,kind,pos,'event');
    m.event=e;m.summoned=true;m.nextHit=run.time+.9;
    if(wake){
      m.huntLeader=true;m.visitor=true;m.scale=monsters[kind].size;m.radius=35;
      m.hp=m.maxHp=Math.round((460+290*run.sector)*regions[run.route].hp*challenge().boss);
    }else if(swarm){
      m.hp=m.maxHp=Math.max(6,Math.ceil(m.hp*.32));m.scale*=.83;m.nextSkill=Infinity;
    }else if(march){
      m.exit=e.lanes[i].exit;
      m.trail=run.navigation.trail(m,m.exit);
      m.flight=Math.max(52,m.trail.reduce((len,p,i,a)=>len+dist(p,a[i-1]||m),0)/21);
    }else{
      if(fieldRoles[kind])setupRole(m,run.time);
      if(e.type==='duel'||
        guards&&(index===0||e.type==='warp'&&index===10))promoteElite(m);
      if(e.type==='curse'&&index===0)e.carrier=m;
    }
    e.units.push(m);added++;
  }
  if(added&&!swarm&&!guards)e.wave++;
  if(march)run.navigation.routeTo(hero);
  return added;
}
function tickOffer(e,dt){
  const age=run.time-e.start,d=dist(hero,e),type=e.type;
  if(type==='sacrifice'){
    if(run.time>e.end)resolveEvent(e,false);
    return;
  }
  if(run.time>=e.end)return resolveEvent(e,false);
  if(type==='race'){if(dist(hero,e.goalPoint)<88)resolveEvent(e,true);return}
  if(type==='curse'||type==='warp')return defendWaves(e);
  if(type==='chest'||type==='rescue'){
    if(run.time>=e.next&&eventWave(e,3))e.next=run.time+5;
    const contested=enemies.some(m=>m.hp>0&&dist(m,e)<62);
    if(type==='chest'){if(d<=125&&!contested)e.progress+=dt;if(e.progress>=10)resolveEvent(e,true)}
    else{
      if(contested||d>310)e.safe-=dt;
      if(e.safe<=0)resolveEvent(e,false);else if(age>=16)resolveEvent(e,true);
    }
    return;
  }
  if(type==='swarm')return defendWaves(e);
  if(type==='migration'&&e.wave){
    if(e.units.filter(m=>m.hp<=0&&!m.escaped).length>=3)resolveEvent(e,true);
    else if(e.units.every(m=>m.hp<=0))resolveEvent(e,false);
    return;
  }
  if(e.units.some(m=>m.hp>0)||run.time<e.next)return;
  if(e.wave)return resolveEvent(e,true);
  const count={duel:2,wake:1,migration:6}[type]||3+e.wave;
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
    sampleDirector(now);
    clock.pace=directedEventPace();
    if(!preparing()&&t>=run.aidAt&&!run.activeEvent?.outside){
      run.aidAt=Infinity;
      const aid=createOffer('aid',siteForEvent([hero,...run.events],450,clock.random));
      aid.revealed=run.time;run.events.push(aid);
    }
    while(clock.second<now){
      if(preparing()||run.activeEvent?.outside){clock.second++;continue}
      if(directedOffer(clock))addEncounter(clock);
    }
  }
  if(!run.activeEvent?.outside){
    const aid=run.events.find(o=>o.type==='aid');
    if(aid&&dist(hero,aid)<96)visitAcolyte(aid);
  }
  if(run.activeEvent)return;
  let nearest=125;
  for(const e of run.events){
    const d=dist(hero,e);
    if(e.state==='open'&&d<nearest){nearest=d;run.nearEvent=e}
  }
}
function eventPosition(x,y,pad,w,h,blocks,slots){
  const left=pad+6,right=w-left,top=32,bottom=h-28;
  const px=clamp(x,left,right),py=clamp(y,top,bottom);
  function free(a,b){
    if(a<left||a>right||b<top||b>bottom)return false;
    for(const r of blocks)if(a+pad>r.left-4&&a-pad<r.right+4&&b+25>r.top&&b-29<r.bottom)return false;
    for(const r of slots)if(Math.abs(a-r.x)<pad+r.pad&&Math.abs(b-r.y)<42)return false;
    return true;
  }
  if(free(px,py))return {x:px,y:py,pad};
  for(let i=1;i<=14;i++){
    for(const sign of [-1,1]){
      const b=py+sign*i*24,a=px+sign*i*32;
      if(free(px,b))return {x:px,y:b,pad};
      if(free(a,py))return {x:a,y:py,pad};
    }
  }
  return {x:px,y:py,pad};
}
function eventSignal(point,text,color,slot,active=false){
  const s=1/(view.scale||1),w=view.w/s,h=view.h/s;
  const x=(point.x-view.x)/s,y=(point.y-view.y)/s;
  const visible=x>=0&&x<=w&&y>=0&&y<=h;
  if(visible&&!active)eventTile('ring',point.x,point.y);
  const dx=x-w/2,dy=y-h/2,pad=Math.min(w*.44,Math.max(32,text.length*3.7+9));
  const k=Math.min((w/2-pad-7)/Math.max(.01,Math.abs(dx)),(h/2-36)/Math.max(.01,Math.abs(dy)));
  const pos=eventPosition(visible?x:w/2+dx*k,visible?y-48/s:h/2+dy*k,pad,w,h,hudBars.eventBlocks(),run.arrowSlots);
  run.arrowSlots.push(pos);
  const age=active?2:run.time-(point.revealed??-5),f=clamp((age-.85)/.6,0,1),t=f*f*(3-2*f);
  const px=view.x+s*(w*.5*(1-t)+pos.x*t),py=view.y+s*(h*.42*(1-t)+pos.y*t);
  if(t>.7&&(!visible||Math.abs(pos.x-x)>32||Math.abs(pos.y-y+48/s)>38)){
    ctx.save();ctx.translate(px,py);ctx.scale(s,s);ctx.rotate(Math.atan2(y-pos.y,x-pos.x));ctx.translate(7+Math.sin(run.time*4+slot)*3,0);
    ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(10,0);ctx.lineTo(-6,-6);ctx.lineTo(-3,0);ctx.lineTo(-6,6);ctx.fill();ctx.restore();
  }
  label(text,px,py-13*s,(12+7*(1-t))*s,color);
}
function drawEvents(){
  if(!run.events||resolved())return;
  if(run.activeEvent?.outside||run.activeEvent?.type==='sacrifice'){
    const e=run.activeEvent;
    ctx.save();ctx.lineWidth=5;ctx.strokeStyle='#bcb4eead';ctx.beginPath();ctx.arc(e.x,e.y,e.outside?410:300,0,TAU);ctx.stroke();ctx.restore();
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
    const progress=e.type==='chest'?Math.floor(e.progress)+'/10':e.type==='rescue'?Math.ceil(e.safe)+' ♥':e.type==='sacrifice'?e.progress+'/'+e.quota:e.sizes?`${Math.max(1,e.wave)}/${e.sizes.length} · ${(e.pending||0)+e.units.length} restantes${e.carrier?.hp>0?' · Portador':''}`:'';
    eventSignal(target,e.name+(active?' '+progress+' '+n+' s':' · '+e.risk+'/3'),eventColors[e.risk],e.id,active);
  }
  const b=run.branch;
  if(b?.announced&&!b.awake&&!(b.x>=view.x&&b.x<=view.x+view.w&&b.y>=view.y&&b.y<=view.y+view.h))eventSignal(b,b.name,'#e6baff',0);
}


// El refugio usa un fondo ya cargado. No genera otra textura del tamaño del sector.
function enterVault(e){
  e.returnPoint={x:hero.x,y:hero.y};
  const state={};
  for(const k of ['navigation','trees','canopies','background','tiles','chests','drops','marks','branch','quarry','director'])state[k]=run[k];
  e.outside={state,enemies,effects,numbers};
  Object.assign(run,{navigation:createNavigation({},[]),tiles:null,trees:[],canopies:[],background:images.payon,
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
function defendWaves(e){
  if(run.time<e.next)return;
  const sizes=e.sizes;
  e.units=e.units.filter(m=>m.hp>0);
  if(!e.pending&&!e.units.length){
    if(e.wave===sizes.length)return resolveEvent(e,true);
    e.pending=sizes[e.wave++];
    e.next=run.time+(e.wave===1?0:e.pace?2:1.25/directorPace());
    return;
  }
  if(e.pending){
    const batch=Math.min(e.pending,e.batch,e.limit-e.units.length);
    if(batch>0)e.pending-=eventWave(e,batch);
    e.next=run.time+(e.pace?.85/e.pace:.45/directorPace());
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

function sacrificeKill(m){
  const e=run.activeEvent;
  if(e?.type!=='sacrifice'||m.king||m.event||m.summoned||m.hunt||m.counted||m.hp>0||run.time>e.end||dist(m,e)>300)return;
  m.counted=true;
  if(++e.progress>=e.quota)resolveEvent(e,true);
}
