'use strict';

// El formato decide las transiciones. La ruta solo aporta fauna, economía y música.
let adventureId='field',originalGate=false;
const fieldScenes={
  campo:['prt_fild08','prt_fild06','pay_fild04'],payon:['pay_fild01','pay_fild02','pay_fild10'],morroc:['moc_fild12','moc_fild11','moc_fild17'],
  geffen:['gef_fild03','gef_fild14','gef_fild10']
};
const gateSelected=()=>adventureId==='field'&&originalGate;
const sceneKey=id=>id==='campo'?'campo-sur':id+'-original';
const journeys={
  izlude:{title:'Cavernas de Izlude',short:'Byalan',record:'byalan',route:'payon',need:4,maps:['iz_dun00','iz_dun01','iz_dun02'],names:['Túnel submarino 1','Túnel submarino 2','Túnel submarino 3'],seconds:{normal:1080,rush:720},hint:'Tres pisos submarinos con reloj. Dos guardianes y un MVP.'},
  cave:{title:'Cueva de Payon',route:'payon',need:2,maps:['pay_dun00','pay_dun01','pay_dun02'],names:['Galería','Cripta','Osario'],objective:true,hint:'Tres pisos. Abate monstruos y alcanza el sello. La presión aumenta sin límite de tiempo.'},
  tower:{title:'Endless Tower',route:'payon',need:3,maps:['1@tower'],objective:true,hint:'Elimina cada oleada y sube por el portal. Tras cada MVP (cada 5 pisos) puedes extraer gratis. Entre pisos necesitas un Ala de Mosca.'},
  guild:{title:'Sala de gremio',route:'geffen',need:4,maps:['gld_dun01'],objective:true,fee:20000,hint:'Caza en los círculos. Cada MVP aumenta el peligro. Extrae entre duelos.'}
};
const guildPrice=()=>journeys.guild.fee.toLocaleString('es-CL')+' Z';
function journeySeconds(format,mode){
  const j=journeys[format];
  return j?.objective?null:j?.seconds?.[mode]??modes[mode].seconds;
}
const objectiveMode=()=>!!journeys[run?.format]?.objective;
const resolved=()=>run?.cycleReady!=null||run?.completedAt!=null;
const mainRoute=()=>!run?.format||run.format==='field';
const adventureOpen=id=>id==='field'||!!journeys[id]&&profile.passport.wins>=journeys[id].need;
const activeName=()=>journeys[run.format]?.title||regions[run.route].name;
const recordRoute=()=>(!run.courts&&(run.cycle||1)>1?'endless-':'')+(mainRoute()?(run.originalGate?sceneKey(run.route):run.route):journeys[run.format]?.record||run.format);
function travelSheets(){
  const maps=gateSelected()?fieldScenes[mapId].filter(Boolean):journeys[adventureId]?.maps||[];
  const set=[routeSheets[mapId],...maps];
  for(const id of maps)if(adventureGrounds[id].layers?.length)set.push(id+'-objetos');
  if(['tower','guild','izlude'].includes(adventureId)||mapId==='geffen')set.push('desierto','geffen');
  return set.filter(k=>k&&!images[k]);
}
function rollBosses(route,seed){
  const random=landscapeRandom(seed^0x51f713);
  const take=a=>a.splice(Math.floor(random()*a.length),1)[0];
  const pool=miniPool(regions[route]);
  return [take(pool),take(pool),regions[route].sectors.at(-1).boss];
}
function journeyTerrain(){
  const opt=journeys[run.format];
  if(!opt)return;
  const tower=run.format==='tower',guild=run.format==='guild';
  const i=tower?(run.floor-1+run.landSeed)%opt.maps.length:guild?0:run.sector;
  const key=opt.maps[i],map=adventureGrounds[key];
  sizeArena(run.route,map.zoom);
  const pick=landscapeRandom(run.landSeed^Math.imul(run.floor,0x17453));
  const mvp=routes.map(id=>regions[id].sectors.at(-1).boss);
  if(!run.sector){
    if(run.format==='izlude')run.bosses=[pick()<.5?'vadon':'marina',pick()<.5?'cornutus':'kukre','merman'];
    if(run.format==='cave')run.bosses=[pick()<.5?'skeleton':'farmiliar',pick()<.5?'skel_soldier':'eggyra','nine_tail'];
  }
  if(guild)run.bosses=Array.from({length:3},()=>mvp.splice(Math.floor(pick()*mvp.length),1)[0]);
  if(tower){
    const pool=run.floor%5?miniPool(regions.payon):mvp;
    run.towerBand=Math.min(3,Math.floor((run.floor-1)/3));
    run.bosses=[pool[Math.floor(pick()*pool.length)]];
  }
  if(objectiveMode()){
    const quota=guild?12:tower?Math.min(65,15+3*run.floor):[18,28,40][i];
    const [x,y]=arenaPoint(map.exit);
    run.goal={quota,x,y,credited:0,sent:0,next:run.time,readyAt:run.time};
    if(guild)run.courts=map.courts.map(([x,y],n)=>({
      x:x*arenaScale,y:y*arenaScale,r:820,count:0,done:false,kind:run.bosses[n]}));
  }
  return {...map,name:opt.names?.[i]|| (guild?'Greenwood Lake':'Piso '+run.floor),boss:run.bosses[run.sector]};
}
function seedObjective(){
  run.branch=run.quarry=run.eventClock=run.activeEvent=run.nearEvent=null;run.events=[];
  run.nextFormation=Infinity;
  if(!run.navigation.reachable(run.goal.x,run.goal.y))Object.assign(run.goal,run.navigation.safePoint(run.goal.x,run.goal.y,true));
  const g=run.goal;
  if(run.format==='tower'){
    g.wave=0;g.waves=3;sendTowerWave();return;
  }
  const guild=!!run.courts;
  for(let i=0;i<(guild?3:2);i++)sendObjectiveMob(i);
  g.next=run.time+3.5;
  if(guild)for(const c of run.courts)seedDomain(c);
  else {
    const p=run.navigation.approach(hero,Math.random()*TAU,890,enemies);
    if(p&&dist(p,hero)>540)objectiveCamp(p,3);
  }
  run.navigation.routeTo(hero);
}
const domains={
  king:['poring','poporing','drops'],eddga:['wolf','bigfoot','savage'],
  phreeoni:['hode','sand_man','desert_wolf'],orc_lord:['ork_warrior','orc_archer','high_orc']
};
function sendObjectiveMob(index,pos,domain,kind){
  const a=index*2.4,nav=run.navigation;
  const ahead=hero.moving?Math.atan2(hero.vy,hero.vx)+(Math.random()-.5)*1.8:a;
  const pool=domain?domains[domain.kind]:run.threat.active.filter(k=>enemyBook[k].speed>0&&fieldRoles[k]?.speed!==0);
  pos??=index<2?nav.approach(hero,a,310+index*85,enemies):
    nav.frontier(hero,ahead,Math.random()<.16)||nav.approach(hero,ahead,640,enemies);
  const m=spawn(0,a,480,kind||pool[index%pool.length],pos);
  m.objective=true;
  // Los refuerzos conservan EXP decreciente y dejan de aportar botín tras la cuota ampliada.
  if(run.format==='cave'&&run.goal.sent>=run.goal.quota*2+8)m.noLoot=true;
  if(domain){m.domain=domain;m.sentry=domain}
  run.goal.sent++;
  return m;
}
function objectiveCamp(pos,n,c,forward=false){
  const units=[];
  for(let i=0;i<n;i++){
    const p=i?campSpot(pos,forward):pos;
    if(!p||c&&dist(c,p)>c.r)break;
    units.push(sendObjectiveMob(run.goal.sent,p,c));
  }
  if(units.length){
    if(!forward&&run.format==='cave'&&run.sector>0)promoteElite(units[0]);
    if(forward)patrolCamp(units);else makeCamp(units);
  }
}
function seedDomain(c){
  for(let i=0;i<2;i++){
    const p=run.navigation.approach(c,Math.PI*i+.7,350,enemies);
    if(p)objectiveCamp(p,3,c);
  }
}
const towerGroups=[
  ['poring','drops','poporing'],['zombie','orc_skeleton','mummy'],['wolf','savage','bigfoot'],
  ['kobold_1','kobold_archer','kobold_3'],['high_orc','orc_lady','orc_archer'],
  ['andre','deniro','piere'],['ghoul','nightmare','hunter_fly']
];
function sendTowerWave(){
  const g=run.goal,group=towerGroups[(run.floor-1)%towerGroups.length];
  g.wave++;
  const end=Math.ceil(g.quota*g.wave/g.waves);
  while(g.sent<end){
    const i=g.sent,p=run.navigation.approach(hero,i*2.4,340+i%5*72,enemies);
    const m=sendObjectiveMob(i,p,null,group[i%group.length]);
    if(g.wave===3&&i===end-1&&run.floor%5===3)fieldCaptain(m,'skeleton_general','Skeleton General','high_orc');
    else if(run.floor>=3&&i%9===3)promoteElite(m);
  }
}
function towerPortal(){
  run.highestFloor=run.floor;
  adventureResult('floor',currentSector().code);logAdventure(false);
  run.portal={x:run.goal.x,y:run.goal.y};
}
function objectiveProgress(){
  if(!run.goal)return 0;
  return Math.min(1,run.goal.credited/run.goal.quota);
}
function objectiveKill(m){
  const g=run.goal,c=m.domain;
  if(!g||!m.objective)return;
  if(!run.courts){g.credited++;return}
  if(!c||c.done||run.boss||dist(m,c)>c.r||dist(hero,c)>c.r)return;
  c.count=Math.min(g.quota,c.count+1);
  c.r=820-370*c.count/g.quota;
  g.credited=Math.max(g.credited,c.count);
}
function objectiveTick(){
  const g=run.goal;
  if(!g||run.boss||run.portal||run.time<g.readyAt)return;
  sampleDirector(Math.floor(run.time-run.sectorStart));
  refreshThreat();
  if(g.repopulate){
    g.repopulate=false;
    for(const site of run.courts)if(!site.done)seedDomain(site);
  }
  if(run.format==='tower'){
    if(enemies.some(m=>m.objective&&m.hp>0))return;
    if(g.wave<g.waves){
      if(!g.pause)g.pause=run.time+1.8;
      if(run.time>=g.pause){g.pause=0;sendTowerWave()}
    }else if(run.floor%5===0)summonRequired(g);
    else towerPortal();
    return;
  }
  const b=objectiveBudget();
  const c=run.courts?.find(s=>!s.done&&dist(s,hero)<=s.r+100);
  if(c&&c.count>=g.quota&&dist(hero,c)<c.r&&run.navigation.straight(hero,c,0)){
    run.court=c;
    const at=run.bosses.indexOf(c.kind);
    [run.bosses[at],run.bosses[run.sector]]=[run.bosses[run.sector],c.kind];
    run.duel={x:c.x,y:c.y,r:c.r,start:run.time};
    for(const m of enemies)releaseCarried(m);
    enemies=[];run.marks=[];hero.fields=[];hero.strikes=[];cancelCharge('change');
    hero.invincible=Math.max(1,hero.invincible);
    summonRequired(c);return;
  }
  if(run.time>=g.next){
    const alive=enemies.filter(m=>m.hp>0&&m.objective);
    if(c&&alive.filter(m=>m.domain===c&&dist(m,c)<=c.r).length<6){
      const p=run.navigation.approach(c,run.time*1.3,Math.min(360,c.r*.72),enemies);
      if(p&&dist(p,hero)>140&&dist(p,c)<=c.r){
        // Devolver rezagados propios sin duplicar unidades ni interrumpir ataques.
        const stray=alive.find(m=>m.domain===c&&dist(m,c)>c.r&&beyondView(m.x,m.y)&&distantCommon(m));
        if(stray)relocatePatrol(stray,p);
        else if(alive.length<48)sendObjectiveMob(g.sent,p,c);
      }
    }else if(!c){
      const room=b.cap-alive.filter(m=>!m.domain).length;
      if(room>0){
        const p=planPatrol(room);
        if(p)objectiveCamp(p.at,p.size,null,true);
        else sendObjectiveMob(g.sent);
      }
    }
    g.next=run.time+b.delay;
  }
  if(!run.courts&&g.credited>=g.quota&&dist(hero,g)<=160*groundScale&&run.navigation.straight(hero,g,0))summonRequired(g);
}
function summonRequired(point){
  if(run.boss||run.portal||resolved()||run.stage!==run.sector)return;
  closeEncounters();
  const kind=run.bosses[run.stage++];
  const final=!objectiveMode()&&run.stage===run.bosses.length;
  const pos=final?openDuel():run.format==='tower'||point&&dist(hero,point)<=120?run.navigation.approach(hero,Math.random()*TAU,265,enemies):point;
  const boss=spawn(run.stage,Math.random()*TAU,point?265:421,kind,pos);
  if(run.duel)boss.guardUntil=boss.nextHit=boss.restUntil=boss.nextSkill=run.time+.9;
}
function tickAdventure(dt){
  if(objectiveMode())return objectiveTick();
  if(sectorTime()+1e-7>=sectorLength())summonRequired();
  expeditionTick(dt);branchTick(dt);fieldWaves(dt);
}
function resolveBoss(mob){
  if(mob.resolved||mob!==run.boss||run.cleared!==run.sector)return;
  mob.resolved=true;run.cleared++;run.duel=null;
  adventureResult('boss',mob.kind);
  if(run.format==='cave')adventureResult('floor',currentSector().code);
  gearReward('clearHeal');
  if(run.format==='tower'){
    towerPortal();
  }else if(run.courts){
    run.court.done=true;run.court=null;
    run.guildKills=(run.guildKills||0)+1;
    run.sector=run.cleared;
    if(run.sector===3){
      run.sector=run.stage=run.cleared=0;run.cycle++;
      const pool=Object.keys(domains);
      for(const [i,c] of run.courts.entries()){
        const kind=pool.splice(Math.floor(Math.random()*pool.length),1)[0];
        run.bosses[i]=kind;Object.assign(c,{kind,done:false,count:0,r:820});
      }
    }
    run.sectorStart=run.time;
    run.director=attackDirector(run.route);run.goal.readyAt=run.time+10;
    Object.assign(run.goal,{sent:0,credited:0,quota:Math.min(30,12+run.guildKills*2)});
    clearFinalBattle();run.fieldCleared=false;
    refreshThreat();
    run.goal.repopulate=true;
    run.navigation.routeTo(hero);
  }else if(run.cleared===run.bosses.length){
    secureVictory();
  }else openPortal(mob.stage);
}
function advanceCycle(){
  if(zone!=='field'||dialog||run.finished||hero.hp<=0||run.cycleReady==null)return;
  recoverDrops();
  run.secured={zeny:run.loot.zeny,soul:run.loot.soul};
  run.startingSets=structuredClone(profile.loadouts);run.receipts=[];
  run.waited=(run.waited||0)+Math.max(0,run.time-run.cycleReady);
  run.cycle++;run.cycleReady=null;run.prizeOptions=null;
  run.landSeed=(run.landSeed+0x9e3779b9)>>>0;
  run.fieldCleared=false;run.landscape=null;run.threat=null;
  crossMap(true);saveInventory();updateHUD();
}
function objectiveText(){
  const g=run.goal;
  if(!g)return '';
  if(run.portal)return 'Portal · '+settings.label('KeyR')+' para subir · '+settings.label('KeyX')+(canExtractFree()?' extraer gratis':' extraer con Ala de Mosca');
  if(run.time<g.readyAt)return 'Descanso · '+Math.ceil(g.readyAt-run.time)+' s · X para extraer';
  if(run.format==='tower')return 'Oleada '+g.wave+'/'+g.waves+' · Restan '+(g.quota-g.credited);
  if(run.courts){
    const c=run.courts.find(p=>!p.done&&dist(hero,p)<=p.r+120);
    return c?monsters[c.kind].name+' · '+c.count+'/'+g.quota+' dentro del círculo':'Elige tu MVP · Tab · '+(run.guildKills||0)+' derrotados';
  }
  if(g.credited<g.quota)return 'Bajas '+g.credited+'/'+g.quota+' · Tab para ver el mapa';
  return run.courts?'Entra en un círculo · Tab': 'Alcanza el sello · Tab';
}
function logAdventure(won){
  const key=recordKey(recordRoute(),modeId,run.challenge),r=profile.records;
  r[key]=Math.max(r[key]||0,run.kills);
  if(run.format==='tower')r[key+'-floor']=Math.max(r[key+'-floor']||0,run.highestFloor||0);
  if(run.cyclesWon)r[key+'-cycles']=Math.max(r[key+'-cycles']||0,run.cyclesWon);
  if(run.courts)r[key+'-mvps']=Math.max(r[key+'-mvps']||0,run.guildKills||0);
  else if(run.cycle>1)r[key+'-stages']=Math.max(r[key+'-stages']||0,(run.cycle-1)*3+run.cleared);
  if(won&&run.cycle===1)r[key+'-seconds']=Math.min(r[key+'-seconds']||Number.MAX_SAFE_INTEGER,Math.ceil(run.completedAt??run.cycleReady??run.time));
}

// Tiempo real de la aventura para estados y recargas. Cada tramo tiene su propio reloj.
const sectorLength=()=>objectiveMode()?null:run.duration/run.bosses.length;
const segmentProgress=()=>objectiveMode()?objectiveProgress():sectorTime()/sectorLength();
const hasTimeFor=seconds=>objectiveMode()||sectorLength()-sectorTime()>=seconds;
const sectorTime=()=>objectiveMode()?run.time-run.sectorStart:clamp(run.time-run.sectorStart,0,sectorLength());
const routeTime=()=>objectiveMode()?run.time:run.sector*sectorLength()+sectorTime();
function useWarp(){
  if(zone!=='field'||dialog||hero.hp<=0||run.finished)return;
  if(resolved())return finish(true);
  if(!run.portal)return;
  crossMap();
  updateHUD();
}

const mapProgress=()=>objectiveMode()?Math.min(1,((run.format==='tower'?run.floor-1:run.sector)+objectiveProgress())/3):routeTime()/run.duration;

function miniPool(region){
  return [...new Set(region.sectors.slice(0,-1).flatMap(s=>s.alternate?[s.boss,s.alternate]:[s.boss]))];
}

function itinerary(id,seed){
  return seed==null?routeFloors.map((_,i)=>regions[id].sectors[terrainIndex(i)].boss):rollBosses(id,seed);
}

// Acreditar la ruta al vencer, incluso si se cierra la pestaña antes del resumen.
function secureVictory(){
  if(resolved()||!victoryEligible(run,true))return;
  if(objectiveMode())run.completedAt=run.time;
  else{run.cycleReady=run.time;run.cyclesWon=run.cycle}
  adventureResult(objectiveMode()?'victory':'cycle',run.route);
  if(mainRoute()&&run.cycle===1){
    if(run.prizeOptions)profile.passport.choice=run.prizeOptions;
    run.victory=recordVictory(profile,run.route);
    if(run.victory?.book)run.loot.books.push(run.victory.book);
    creditBaseQuests(profile,{route:run.route,won:true});
  }
  logAdventure(true);
  cashMarks();
  saveInventory();
}

function victoryEligible(state,won){
  const final=regions[state.route]?.sectors.at(-1);
  if(!won||!final||state.format==='tower'||state.cleared!==routeFloors.length||state.bosses.length!==state.cleared||state.sector!==state.cleared-1)return false;
  return state.bosses.at(-1)===final.boss||!!(state.format&&bossStyles[state.bosses.at(-1)]?.phases);
}

const exitWings=()=>run.format==='tower'?run.wings:run.butterflies;
const canExtractFree=()=>!!run.portal&&(run.format!=='tower'||run.floor%5===0&&run.highestFloor===run.floor&&!run.boss)||!!(run.courts&&run.guildKills&&!run.boss);

function crossMap(nextCycle=false) {
  const tower=run.format==='tower';
  if(!nextCycle&&(!run.portal||!tower&&run.sector+1>=run.bosses.length))return;
  run.portal=null;
  if(!nextCycle)recoverDrops();
  if(tower||nextCycle){
    if(tower)run.floor++;
    run.sector=run.stage=run.cleared=0;
    run.threat=null;
  }else run.sector++;
  run.sectorStart=run.time;
  run.lastActive=Math.floor(run.time);
  enterSector(nextCycle);
}

// Resumen acotado para futuras misiones. Nunca guardar objetos del mundo ni una fila por piso.
function adventureResult(type,subject){
  const counts=run.outcomes??={};
  counts[type]=(counts[type]||0)+1;
  if(run.onResult)run.onResult({type,subject,route:run.route,format:run.format,cycle:run.cycle,
    floor:run.format==='tower'?run.floor:run.sector+1,at:Math.floor(run.time)});
}
function routeLabel(){
  return activeName()+' · '+(objectiveMode()?'':modes[modeId].name+' · ')+challenge().name;
}
function runScore(){
  if(run.courts)return 'MVP derrotados · '+(run.guildKills||0);
  if(run.format==='tower')return 'Pisos superados · '+(run.highestFloor||0);
  return (run.cycle>1?'Ciclos · '+run.cyclesWon+' · ':'')+run.cleared+' / '+run.bosses.length+' jefes';
}
function recordText(key){
  const r=profile.records;
  if(run.courts)return 'Mejor cacería · '+(profile.records[key+'-mvps']||0);
  if(run.format==='tower')return 'Mejor piso · '+(r[key+'-floor']||0);
  if(run.cycle>1)return 'Mejor recorrido · '+(r[key+'-cycles']||0)+' ciclos';
  return 'Récord · '+r[key]+' bajas'+(r[key+'-seconds']?' · Mejor tiempo '+formatTime(r[key+'-seconds']):'');
}

// El terreno, la colisión y las recompensas siguen perteneciendo al mismo piso.
function openDuel(){
  const nav=run.navigation,random=landscapeRandom(run.landSeed^Math.imul(run.cycle||1,0x5031));
  const sites=nav.plots(36,72,180,random);
  let best=-1,center,spawnAt;
  // Priorizar un claro con rutas de esquiva y una entrada visible para el MVP.
  for(const c of sites){
    let score=random()*3,entry;
    if(run.chests.some(ch=>dist(ch,c)<130))continue;
    const phase=random()*TAU;
    for(let i=0;i<16;i++){
      const a=phase+i*TAU/16;
      for(const d of [170,320,445]){
        const p={x:c.x+d*Math.cos(a),y:c.y+d*Math.sin(a)};
        if(!validDestination(p,nav)||!nav.straight(c,p,12))break;
        if(d===320&&!entry)entry=p;
        score++;
      }
    }
    if(entry&&score>best){center=c;spawnAt=entry;best=score}
  }
  // Si un mapa nuevo no tiene espacio suficiente, conservar el combate abierto.
  if(!center)return;
  for(const m of enemies)releaseCarried(m);
  enemies=[];run.marks=[];effects=[];numbers=[];
  cancelCharge('change');hero.attack=hero.skillPose=hero.falcon=hero.orbit=hero.wall=null;
  hero.fields=[];hero.strikes=[];
  hero.x=run.lastFieldX=center.x;hero.y=run.lastFieldY=center.y;
  hero.vx=hero.vy=0;hero.invincible=Math.max(hero.invincible,1.25);
  run.duel={x:center.x,y:center.y,r:490,start:run.time};
  nav.routeTo(hero);follow(1);playTeleport();
  ring(center.x,center.y,94,'#caf4ff',.7);
  ring(spawnAt.x,spawnAt.y,116,'#ffe0a1',.9);
  return spawnAt;
}
function insideDuel(x,y,pad=0){
  const c=run?.duel;
  return !c||(x-c.x)**2+(y-c.y)**2<=(c.r-pad)**2;
}
function drawDuel(){
  const c=run.duel;
  if(!c)return;
  const t=clamp((run.time-c.start)/.9,0,1);
  ctx.save();
  ctx.beginPath();ctx.rect(view.x-300,view.y-300,view.w+600,view.h+600);
  ctx.moveTo(c.x+c.r,c.y);ctx.arc(c.x,c.y,c.r,0,TAU);
  ctx.globalAlpha=.22+.5*t;ctx.fillStyle='#0d1026';ctx.fill('evenodd');
  ctx.globalAlpha=.86;ctx.beginPath();ctx.arc(c.x,c.y,c.r,0,TAU);
  ctx.strokeStyle='#492d32';ctx.lineWidth=8;ctx.stroke();
  ctx.strokeStyle='#ffe098';ctx.lineWidth=3;ctx.stroke();
  if(t<1&&run.boss){
    ctx.globalAlpha=1-t*t;
    castCircle(run.boss.x,run.boss.y,83+45*t);
    castCircle(c.x,c.y,65+28*t);
  }
  ctx.restore();
}
