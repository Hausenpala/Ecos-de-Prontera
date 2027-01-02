'use strict';
function terrainIndex(floor,seed){
  const pool=routeFloors[floor];
  return pool?.length>1&&seed!=null?pool[Number(landscapeRandom(seed^0x79e41)()<.5)]:pool?.[0]??floor;
}
const branchLeaders=Object.values(regions).map(r=>r.hunt.leader);
function currentSector(){
  if(run.encounter&&(journeys[run.format]||run.encounter.grid&&run.originalGate))return run.encounter;
  const template=regions[run.route].sectors[terrainIndex(run.sector,run.landSeed)];
  if(run.encounter?.code===template.code)return run.encounter;
  return run.landscape?.code===template.code?run.landscape:template;
}
// La superficie rasterizada conserva su resolución incluso en el piloto grande.
const groundScale=7/6;
const arena={};
const arrival=[];
let arenaScale;
function sizeArena(route,zoom){
  arena.zoom=zoom||(route==='campo'?1.35:1);
  arenaScale=groundScale*arena.zoom;
  arena.width=Math.round(3168*arenaScale);
  arena.height=Math.round(2484*arenaScale);
  arrival[0]=arena.width/2;
  arrival[1]=arena.height/2;
}
sizeArena(null);
const arenaPoint=([x,y])=>[x*arenaScale,y*arenaScale];
const fieldX=(x,margin=183)=>clamp(x,margin*arenaScale,arena.width-margin*arenaScale);
const fieldY=(y,top=173,bottom=226)=>clamp(y,top*arenaScale,arena.height-bottom*arenaScale);
const clearOfTrees=(x,y,r)=>run.trees.every(([a,b])=>(a-x)**2+(b-y)**2>=r*r);
const clearSite=(x,y,r)=>clearOfTrees(x,y,r) && (!run.navigation || run.navigation.dry(x,y,r));
let fallbackLandSeed=2177;
function loadSector(){
  sizeArena(run.route);
  if(run.fallAtlas?.route!==run.route)run.fallAtlas=prepareFalls(run.route);
  run.landSeed??=globalThis.crypto?.getRandomValues(new Uint32Array(1))[0]??fallbackLandSeed++>>>0;
  const template=regions[run.route].sectors[terrainIndex(run.sector,run.landSeed)];
  if(run.sector===0||!run.bosses){
    run.bosses=itinerary(run.route,run.landSeed);
  }
  const gate=run.originalGate&&fieldScenes[run.route][run.sector];
  const names={prt_fild06:'Praderas de Prontera',pay_fild01:'Sendero de Payon',pay_fild02:'Bosque de Payon',moc_fild12:'Ruta de caravanas',moc_fild11:'Dunas de Sograt',gef_fild03:'Bosque de Geffen',gef_fild14:'Campamento orco',gef_fild10:'Villa orca',pay_fild04:'Isla Poring',pay_fild10:'Bosque de Eddga',moc_fild17:'Guarida de Phreeoni'};
  const extra=gate?{...adventureGrounds[gate],name:names[gate]||template.name,boss:run.bosses[run.sector]}:journeyTerrain();
  if(gate)sizeArena(run.route,extra.zoom);
  if(extra)arrival.splice(0,2,...arenaPoint(extra.entry));
  if(!extra&&template.river){
    if(run.landscape?.code!==template.code)run.landscape=buildLandscape(template,run.landSeed);
  }else run.landscape=null;
  run.encounter=extra||{...(run.landscape||template),boss:run.bosses[run.sector]};
  const area=currentSector();
  run.trees=sectorObstacles(area).map(arenaPoint);
  run.navigation=createNavigation(area,run.trees);
  if(area.grid){prepareFloor(area);return}
  if(run.tiles){run.background=null;run.canopies=[]}
  run.tiles=null;
  const base=terrainAtlas.grounds[area.code]?null:images[run.route];
  const previous=run.canopies||[];
  run.canopies=[];
  run.background=paintSector(run.background||document.createElement('canvas'),images.terrain,area,groundScale,
    base,images,run.canopies,previous);
  for(const tree of previous)tree.sheet.width=0;
  if(run.drawOrder)run.drawOrder.length=0;
  for(const tree of run.canopies){
    tree.x*=arena.zoom;tree.y*=arena.zoom;
    tree.left*=arena.zoom;tree.top*=arena.zoom;
    tree.width=tree.sheet.width*arena.zoom;
    tree.height=tree.sheet.height*arena.zoom;
  }
  const ground=run.background.getContext('2d');
  ground.fillStyle=({campo:'#2039340b',payon:'#133d4312',geffen:'#16162b15',morroc:'#80422016'})[run.route];

  ground.fillRect(0,0,run.background.width,run.background.height);
}
function fieldImage() {return run.background || images[run.route]}
function releaseFloors(){
  for(const name of Object.keys(adventureGrounds)){
    for(const key of [name,name+'-objetos']){
      delete images[key];sheetLoads.delete(key);
    }
  }
}
function prepareFloor(area){
  const sheet=images[area.code+'-objetos'],scale=3*arenaScale/area.division;
  run.background=images[area.code];
  run.tiles={code:area.code,division:area.division,cache:new Map()};
  run.canopies=sheet?area.layers.map(([u,v,w,h,left,top,x,y])=>({
    sheet,cut:[u,v,w,h],left:left*scale,top:top*scale,width:w*scale,height:h*scale,x:x*scale,y:y*scale
  })):[];
}
function paintObject(g,item,left,top,w,h){
  if(item.cut)g.drawImage(item.sheet,...item.cut,left,top,w,h);
  else g.drawImage(item.sheet,left,top,w,h);
}
// El fondo pequeño cubre la primera vista, los teletransportes y errores de red.
// No se bloquea el combate esperando a que se decodifique una región.
function drawFloor(){
  const {code,cache,division:n}=run.tiles;
  const w=arena.width/n,h=arena.height/n;
  const a=Math.max(0,Math.floor((view.x-120)/w)),b=Math.min(n-1,Math.floor((view.x+view.w+120)/w));
  const c=Math.max(0,Math.floor((view.y-120)/h)),d=Math.min(n-1,Math.floor((view.y+view.h+120)/h));
  ctx.drawImage(fieldImage(),0,0,arena.width,arena.height);
  if(typeof Image==='undefined')return;
  for(const [k] of cache){
    const j=Math.floor(k/n);
    if(k%n<a||k%n>b||j<c||j>d)cache.delete(k);
  }
  for(let j=c;j<=d;j++)for(let i=a;i<=b;i++){
    const k=j*n+i;
    let tile=cache.get(k);
    if(!tile){
      tile=new Image();cache.set(k,tile);
      tile.decoding='async';
      tile.src='assets/'+code+'-'+k+'.webp';
    }
    if(tile.complete&&tile.naturalWidth)ctx.drawImage(tile,i*w-w/1056,j*h-h/828,w*1058/1056,h*830/828);
  }
}
function openPortal(stage) {
  if(run.portal || stage!==run.sector+1 || run.format!=='tower'&&stage>=run.bosses.length)return;
  // Priorizar un punto visible, despejado y dentro de los bordes del mapa.
  for(let n=0;n<16;n++){
    const angle=n*TAU/16;
    const x=hero.x+160*Math.cos(angle),y=hero.y+160*Math.sin(angle);
    if(fieldX(x,232)!==x||fieldY(y,230,279)!==y)continue;
    if(!clearSite(x,y,109))continue;
    if(objectiveMode()&&!run.navigation.straight(hero,{x,y},0))continue;
    if(run.chests.some(c=>Math.hypot(c.x-x,c.y-y)<90))continue;
    run.portal={x,y};
    break;
  }
  // Evitar mandar al jugador de vuelta a la entrada en un pasillo estrecho.
  run.portal ||= objectiveMode()||run.tiles?{x:hero.x,y:hero.y}:{x:arrival[0],y:arrival[1]};
  if(!objectiveMode())run.portal.deadline=run.time+30;
}
function drawPortal(){
  drawGoals();
  if(run.passage&&!run.boss&&!run.portal&&!resolved()&&!run.activeEvent?.outside)for(const p of run.passage){
    castCircle(p.x,p.y,52);label(p.name,p.x,p.y-37,14,'#a5faff');
  }
  if(!run.portal)return;
  const {x,y}=run.portal;
  ctx.save();
  ctx.translate(x,y);
  ctx.scale(1,.56);
  const glow=ctx.createRadialGradient(0,0,6,0,0,89);
  glow.addColorStop(0,'#ffffffea');glow.addColorStop(.4,'#39e9ffe3');glow.addColorStop(1,'#3182fd00');
  ctx.fillStyle=glow;ctx.fillRect(-90,-90,180,180);
  for(let k=0;k<3;k++){
    ctx.beginPath();
    ctx.arc(0,0,34+k*10,elapsed*(k===1?-2:2)+k,elapsed*(k===1?-2:2)+k+5.6);
    ctx.strokeStyle=k===1?'#73fff1':'#f2fcff';ctx.lineWidth=4;ctx.stroke();
  }
  ctx.restore();
  for(let k=0;k<9;k++){
    const a=elapsed*1.5+k*TAU/9;
    spark(x+43*Math.cos(a),y+17*Math.sin(a)-80*((elapsed*.6+k/9)%1),5,'#c3ffff');
  }
}
function reinforceMob(mob,tier){
  const steps=tier-mob.tier;
  if(!steps||!mob.tier)return;
  const hp=Math.round(mob.initialHp*(1+.03*(tier-mob.unlock)));
  mob.hp=Math.round(mob.hp*hp/mob.maxHp);
  mob.maxHp=hp;
  mob.hitRate+=steps;
  mob.flee+=steps;
  mob.tier=tier;
}
function refreshThreat(){
  const tier=threatLevel(),cycle=objectiveMode()?Math.floor(objectiveProgress()*4):Math.floor(sectorTime()/30),prev=run.threat;
  const band=run.sector===1&&segmentProgress()>=.5?2:combatBand();
  if(prev?.tier===tier&&prev.sector===band&&prev.cycle===cycle)return;
  const habitat=habitatAt(run.format,run.sector);
  const mix=habitat?fieldComposition(run.route,0,cycle,[habitat]):fieldComposition(run.route,band,cycle);
  run.threat={...mix,sector:band,tier};
  if(prev?.tier===tier)return;
  for(const mob of enemies)if(mob.hp>0&&mob.tier)reinforceMob(mob,tier);
}
const treasureSites=[[410,445],[1350,410],[2320,465],[2760,896],[495,1260],
  [910,1970],[1620,2100],[2490,1980],[1900,1050],[1020,1030],[2130,1540],[640,1660]];
function seedField() {
  run.director=attackDirector(run.route);
  hero.mildSlow=0;
  if(creditOrder(profile,'area',currentSector().code))saveInventory();
  run.lastFieldX=hero.x;run.lastFieldY=hero.y;
  run.fearUntil=0;run.relayAt=run.time+.25;run.campAt=run.time+4;run.duel=null;
  refreshThreat();
  run.chests=[];
  run.sites=(currentSector().sites||treasureSites).map(arenaPoint).filter(([x,y])=>clearSite(x,y,100));
  if(!objectiveMode()&&!run.sites.length&&currentSector().grid)
    run.sites=run.navigation.plots(16,64,380,landscapeRandom(run.landSeed^run.floor)).map(p=>[p.x,p.y]);
  run.supplyAt=objectiveMode()?null:run.time+sectorLength()*(.11+.08*Math.random());
  run.cleanDodges=0;run.markEarned=false;
  run.stockAt=run.time+36;
  run.nextFormation=run.time+(run.sector===0?55:26);
  run.spawn=1.8;
  if(objectiveMode())return seedObjective();
  seedBranch();seedEvents();
  run.passage=run.format==='izlude'?planPassage():null;run.passageAt=0;run.cachePlaced=false;
  // Unos pocos exploradores se acercan. Las patrullas empiezan fuera de su radio de alerta.
  const angle=Math.random()*TAU;
  for(let i=0;i<3;i++){
    const a=angle+i*TAU/3+Math.random()*.5,r=300+i*92;
    const scout=spawn(0,a,r,run.threat.local[i],run.navigation.approach(hero,a,r,enemies));
    if(scout.kind==='lunatic')scout.canLeap=true;
  }
  const target=Math.round(mobLimit()*(.91-.05*run.sector));
  // Reservas próximas en los corredores de entrada y patrullas más dispersas.
  if(currentSector().grid){
    for(let i=0;i<4;i++){
      const p=run.navigation.approach(hero,angle+i*1.57,595+125*i,enemies);
      if(!p||dist(hero,p)<475||enemies.some(m=>dist(m,p)<80))continue;
      seedCamp(p,target);
    }
  }
  scatterPatrols(target-enemies.length,patrolSight()+60);
}
function seedCamp(p,cap,forward=false){
  const before=enemies.length;
  const group=[];
  for(let i=0;i<(forward?4:3)&&enemies.length<cap;i++){
    const pos=i?campSpot(p,forward):p;
    if(!pos)break;
    const m=spawn(0,0,0,null,pos);
    if(m.elite||!m.speed||m.combat?.movement==='stationary')break;
    group.push(m);
  }
  if(forward)patrolCamp(group);else if(group.length)makeCamp(group);
  return enemies.length-before;
}
// Muestreo con separación mínima. Algunas parejas comparten zona sin formar filas.
function scatterPatrols(count,clearance){
  const gap=145-10*run.sector,attempts=count*18;
  let previous;
  for(let n=0;n<attempts&&count>0&&enemies.length<mobLimit();n++){
    const pair=previous&&Math.random()<.38;
    const a=Math.random()*TAU,r=gap+20+Math.random()*125;
    // Mantener la mayoría de patrullas a distancia de encuentro al ampliar Prontera.
    const local=arena.zoom>1&&n%5!==4;
    const x=pair?previous.x+r*Math.cos(a):local?hero.x+(Math.random()-.5)*3000:300+Math.random()*(arena.width-600);
    const y=pair?previous.y+r*Math.sin(a):local?hero.y+(Math.random()-.5)*2200:295+Math.random()*(arena.height-650);
    if(fieldX(x,221)!==x||fieldY(y,216,260)!==y||Math.hypot(hero.x-x,hero.y-y)<clearance)continue;
    if(!clearSite(x,y,85)||run.chests.some(c=>Math.hypot(c.x-x,c.y-y)<92))continue;
    if(enemies.some(m=>(m.x-x)**2+(m.y-y)**2<gap*gap))continue;
    const mob=spawn(0,0,0,null,{x,y});
    mob.patrol=true;
    mob.wake=run.time+55+Math.random()*104;
    if(pair&&run.time===run.sectorStart&&previous.speed&&mob.speed&&!previous.elite&&!mob.elite&&Math.random()<.56)makeCamp([previous,mob]);
    previous=pair?null:mob;
    count--;
  }
}
// El héroe puede estar lejos del centro de la cámara, sobre todo en las esquinas.
function reinforcementPoint(angle){
  const radius=670+Math.random()*310;
  const available=(x,y)=>fieldX(x,158)===x&&fieldY(y,155,204)===y&&
    (x-hero.x)**2+(y-hero.y)**2>=radius*radius-1e-6&&clearSite(x,y,65)&&
    !enemies.some(m=>(m.x-x)**2+(m.y-y)**2<60**2);
  for(let i=0;i<12;i++,angle+=2.4){
    const dx=Math.sin(angle),dy=Math.cos(angle);
    const edgeX=(dx>0?view.x+view.w+60-hero.x:hero.x-view.x+60)/Math.abs(dx);
    const edgeY=(dy>0?view.y+view.h+110-hero.y:hero.y-view.y+90)/Math.abs(dy);
    const d=Math.max(radius,Math.min(edgeX,edgeY));
    const x=hero.x+d*dx,y=hero.y+d*dy;
    if(available(x,y))return {x,y};
  }
  // En las esquinas pueden quedar pocos ángulos libres. Buscar en el perímetro exterior.
  const left=view.x-60,right=view.x+view.w+60,top=view.y-90,bottom=view.y+view.h+110;
  for(let x=left;x<=right;x+=120){
    if(available(x,top))return {x,y:top};
    if(available(x,bottom))return {x,y:bottom};
  }
  for(let y=top;y<=bottom;y+=120){
    if(available(left,y))return {x:left,y};
    if(available(right,y))return {x:right,y};
  }
}
function fieldWaves(dt) {
  if(run.portal||run.boss||run.activeEvent?.outside)return;
  refreshThreat();
  const p=mapProgress();
  if(run.time>=run.stockAt) {
    run.stockAt=run.time+(18-9*p)/(rhythm().rate*challenge().rate*directorPace());
    if(enemies.length<mobLimit()-9)scatterPatrols(2+Math.floor(4*p),1150);
  }
  if(run.format==='izlude'&&!run.cachePlaced&&sectorTime()>=20&&enemies.length<=mobLimit()-4){run.cachePlaced=true;remoteCache()}
  if(run.time>=run.supplyAt && sectorTime()<sectorLength()) {
    run.supplyAt=run.time+sectorLength()*(.15+.065*Math.random());
    if(run.chests.length<5) addChest('random');
  }
  if(['swarm','curse'].includes(run.activeEvent?.type))return;
  run.spawn-=dt;
  if(run.spawn>0) return;
  const reserve=run.format==='izlude'&&!run.cachePlaced?4:0;
  if(enemies.length<mobLimit()-reserve) {
    const plan=planPatrol(mobLimit()-reserve-enemies.length);
    if(plan){
      const n=seedCamp(plan.at,enemies.length+plan.size,true);
      run.spawn+=n/(waveRate()*rhythm().rate);
      return;
    }
    const angle=waveAngle();
    const point=run.navigation.frontier(hero,Math.PI/2-angle,Math.random()<.16);
    spawn(0,angle,880,null,point||reinforcementPoint(angle));
  }
  run.spawn+=1/(waveRate()*rhythm().rate);
}
function enterSector(nextCycle){
  const tower=run.format==='tower';
  loadSector();
  const area=currentSector();
  enemies=objectiveMode()||nextCycle?[]:enemies.filter(m=>m.kind==='mimic'&&m.hp>0);
  for (const mob of enemies) {
    Object.assign(mob,run.navigation.safePoint(mob.x,mob.y,true));
    mob.cast=mob.attack=null;
    mob.lastNumber=-1;
    mob.nextSkill=run.time+2;
  }
  [hero.x,hero.y]=arrival;
  hero.vx=hero.vy=0;
  cancelCharge('change');hero.attack=hero.skillPose=hero.falcon=null;
  if(hero.discipline)Object.assign(hero.discipline,{pets:{},decoy:null,focusTarget:null,combo:0,lastHit:null,sphereTime:0});
  hero.rootUntil=0;hero.orbit=null;hero.crowding=1;hero.stumbleUntil=0;
  hero.fields=[];
  hero.strikes=[];
  hero.wall=null;
  hero.ailments={};
  hero.staggerGuard=0;
  hero.traits.chain=0;
  hero.traits.previous=hero.traits.duelTarget=hero.traits.target=hero.traits.hitTarget=null;
  hero.invincible=Math.max(2,hero.invincible);
  run.marks=[];
  effects=[];numbers=[];
  scene.setAttribute('aria-label',regions[run.route].name+' · '+area.name);
  seedField();
  follow(1);
  playTeleport();
  notify(tower?area.name:'Tramo '+(run.sector+1)+' / '+run.bosses.length+' · '+area.name,3);
}
function addChest(kind) {
  if(!run.sites.length) return;
  const choices=run.sites.filter(([x,y])=>Math.hypot(x-hero.x,y-hero.y)>450&&!run.events?.some(e=>Math.hypot(x-e.x,y-e.y)<120)&&!enemies.some(m=>m.hp>0&&(m.x-x)**2+(m.y-y)**2<80**2));
  if (!choices.length) return;
  const site=choices[Math.floor(Math.random()*choices.length)];
  run.sites.splice(run.sites.indexOf(site),1);
  if (kind==='random') {
    const r=Math.random();
    kind=r<.18?'mimic':r<.27?'draw':'supply';
  }
  run.chests.push({x:site[0],y:site[1],kind});
}
function randomMaterials(random=Math.random) {
  const pool=random()<.55?drawPools.material:drawPools.refine;
  return pool[Math.floor(random()*pool.length)];
}
function checkTreasure(radius=48) {
  const index=run.chests.findIndex(c=>dist(hero,c)<radius&&(radius===48||run.navigation.straight(hero,c,0)));
  if(index<0)return;
  const [chest]=run.chests.splice(index,1);
  run.opened++;
  ring(chest.x,chest.y,96,'#ffe195');
  if(chest.kind==='mimic'&&!run.portal&&!resolved()) {
    const mob=spawn(0,0,130,'mimic');
    const angle=Math.atan2(chest.y-hero.y,chest.x-hero.x);
    mob.x=hero.x+76*Math.cos(angle);
    mob.y=hero.y+76*Math.sin(angle);
    if(run.navigation)Object.assign(mob,run.navigation.safePoint(mob.x,mob.y,true));
    mob.nextHit=run.time+.78;
    mob.nextSkill=run.time+1;
    notify('¡Mimic! Derrótalo para recuperar el tesoro.');
    play('king_poring_die',.14);
  } else {
    play('levelup',.13);
    if(chest.kind==='supply'&&creditOrder(profile,'supply'))saveInventory();
    scatterChest(chest);
  }
}
function drawChests(){
  for(const chest of run.chests) {
    const {x,y}=chest;
    if(x<view.x-80||y<view.y-50||x>view.x+view.w+80||y>view.y+view.h+130) continue;
    ellipse(x,y,53,18,'#ffdb625e');
    sprite(ctx,'chest','idle',elapsed*10,x,y,1.02);
    spark(x,y-82+Math.sin(elapsed*4)*6,13,'#ffea6b');
    if (dist(chest,hero)<210) label('Tesoro',x,y+32,16,'#ffeb92');
  }
}
// Los cofres dejan de dar pistas a larga distancia. Los jefes y el Warp siempre se ven.
const chestInRange=(x,y)=>x*x+y*y<=1150**2;
function drawRadar(source,size) {
  const center=size/2,radius=795,scale=center/radius;
  const dx=hero.x-radius,dy=hero.y-radius;
  map.fillStyle='#243a46';
  map.fillRect(0,0,size,size);
  const sx=source.width/arena.width,sy=source.height/arena.height;
  map.drawImage(source,dx*sx,dy*sy,2*radius*sx,2*radius*sy,0,0,size,size);
  for(const t of run.canopies)if(t.left<dx+2*radius&&t.top<dy+2*radius&&t.left+t.width>dx&&t.top+t.height>dy)paintObject(map,t,(t.left-dx)*scale,(t.top-dy)*scale,t.width*scale,t.height*scale);
  const glow=map.createRadialGradient(center,center,center*.5,center,center,center);
  glow.addColorStop(0,'#10243800');
  glow.addColorStop(1,'#102438bc');
  map.fillStyle=glow;
  map.fillRect(0,0,size,size);
  for(const m of enemies) {
    if(m.hp<=0)continue;
    const x=m.x-hero.x,y=m.y-hero.y;
    if (!m.king && (Math.abs(x)>radius||Math.abs(y)>radius||x*x+y*y>radius*radius))continue;
    const factor=m.king?Math.min(scale,(center-10)/(Math.hypot(x,y)||1)):scale;
    const r=m.king?6:2.6;
    map.fillStyle=m.king?'#ff995a':'#ff698a';
    map.fillRect(center+x*factor-r,center+y*factor-r,r*2,r*2);
  }
  // Un icono por zona del radar. El equipo y las cartas tienen prioridad.
  const lootCells=run.radarCells??=new Set();
  lootCells.clear();
  for(const kind of ['card','gear','treasure','supply'])for(const d of run.drops){
    if(d.kind!==kind)continue;
    const dx=d.x-hero.x,dy=d.y-hero.y,squared=dx*dx+dy*dy;
    if(kind==='supply'&&squared>radius*radius)continue;
    const factor=squared<=((center-10)/scale)**2?scale:(center-10)/Math.sqrt(squared);
    const x=center+dx*factor,y=center+dy*factor;
    const cell=Math.floor(x/15)+32*Math.floor(y/15);
    if(lootCells.has(cell))continue;
    lootCells.add(cell);
    lootIcon(map,d,x,y,kind==='supply'?12:16);
  }
  for (const chest of run.chests) {
    const x=chest.x-hero.x,y=chest.y-hero.y;
    if(!chestInRange(x,y))continue;
    const angle=Math.atan2(y,x),d=Math.hypot(x,y)*scale;
    const far=d>center-10;
    map.save();
    map.translate(center+Math.cos(angle)*Math.min(d,center-10),center+Math.sin(angle)*Math.min(d,center-10));
    map.fillStyle='#ffde57';
    map.strokeStyle='#5c3518';
    map.lineWidth=3;
    if(far){
      map.rotate(angle);
      map.beginPath();map.moveTo(8,0);map.lineTo(-6,7);map.lineTo(-6,-7);map.closePath();map.stroke();map.fill();
    } else {
      map.rotate(Math.PI/4);map.strokeRect(-6,-6,12,12);map.fillRect(-6,-6,12,12);
    }
    map.restore();
  }
  for(const m of travelers()){
    const dx=m.x-hero.x,dy=m.y-hero.y,k=Math.min(scale,(center-9)/(Math.hypot(dx,dy)||1));
    map.fillStyle='#74ffff';map.strokeStyle='#143545';map.lineWidth=2;
    map.beginPath();map.arc(center+dx*k,center+dy*k,5,0,TAU);map.fill();map.stroke();
  }
  const quarry=run.quarry;
  if(quarry?.hp>0){
    const dx=quarry.x-hero.x,dy=quarry.y-hero.y;
    const k=Math.min(scale,(center-12)/(Math.hypot(dx,dy)||1));
    map.save();
    map.fillStyle='#d8a1ff';map.strokeStyle='#401762';map.lineWidth=3;
    map.font='bold 21px sans-serif';map.textAlign='center';map.textBaseline='middle';
    map.strokeText('★',center+dx*k,center+dy*k);
    map.fillText('★',center+dx*k,center+dy*k);
    map.restore();
  }
  if(run.portal){
    const dx=run.portal.x-hero.x,dy=run.portal.y-hero.y;
    const k=Math.min(scale,(center-9)/(Math.hypot(dx,dy)||1));
    map.beginPath();map.arc(center+dx*k,center+dy*k,6,0,TAU);
    map.lineWidth=3;map.strokeStyle='#6cffff';map.stroke();
  }
}


function travelers(){
  return run.activeEvent?.type==='migration'?run.activeEvent.units.filter(m=>m.hp>0):[];
}
function showFieldMap(){
  if(zone!=='field'||dialog&&dialog!=='pause')return;
  const pauseOrigin=dialog==='pause',pins=[],rows=[];
  function mark(p,title,color,sign){
    const code=sign||String(rows.length+1);
    const style=`--pin:${color};left:${100*p.x/arena.width}%;top:${100*p.y/arena.height}%`;
    pins.push(`<i style="${style}" title="${title}">${code}</i>`);
    if(!sign||!rows.some(row=>row.includes('>'+code+'</i>')))rows.push(`<div><i style="--pin:${color}">${code}</i>${title}</div>`);
  }
  goalMarkers(mark);
  if(run.passage&&!run.boss&&!run.portal&&!resolved()&&!run.activeEvent?.outside)for(const p of run.passage)mark(p,p.name,'#a5faff','↔');
  mark(hero,'Tú','#fff','▲');
  for(const e of visibleEvents()){
    if(e.state==='active'&&e.type==='migration'){
      for(const m of travelers())mark(m,'Viajero','#74ffff','◆');
    }else mark(eventTarget(e),e.name+(e.state==='active'?' · en curso':' · '+e.risk+'/3'),eventColors[e.risk]);
  }
  if(run.quarry?.hp>0)mark(run.quarry,run.branch?.name||'Rama','#e5baff','★');
  if(run.portal)mark(run.portal,'Portal','#87ffff','◎');
  if(run.boss?.hp>0)mark(run.boss,'Jefe','#ff987c','!');
  for(const c of run.chests)if(chestInRange(c.x-hero.x,c.y-hero.y))mark(c,'Cofre cercano','#ffe26d','♦');
  const left=objectiveMode()?0:Math.ceil(sectorLength()-sectorTime());
  showDialog('fieldMap',heading('Mapa del tramo',currentSector().name)+
    `<div class="fieldChart"><div><canvas id="chart" width="1056" height="${Math.round(1056*arena.height/arena.width)}"></canvas>${pins.join('')}</div>
    <section>${!objectiveMode()&&left>0&&!run.boss&&!run.portal?'Jefe en '+left+' s':''}${rows.join('')}${action('close','Volver · Tab',true)}</section></div>`,true);
  $('dialog').dataset.fromMapPause=pauseOrigin?'1':'0';
  const c=$('chart'),g=c.getContext('2d'),s=c.width/arena.width;
  g.drawImage(fieldImage(),0,0,c.width,c.height);
  for(const t of run.canopies)paintObject(g,t,t.left*s,t.top*s,t.width*s,t.height*s);
}

function goalMarkers(mark){
  if(!run.goal||run.portal||resolved())return;
  if(run.courts){
    for(const [i,c] of run.courts.entries())if(!c.done&&!run.boss)mark(c,monsters[c.kind].name+' · '+c.count+'/'+run.goal.quota,'#ffba79',String(i+1));
  }else if(run.format!=='tower')mark(run.goal,'Sello del piso','#8addff','◎');
}
function drawGoals(){
  if(!run.goal)return;
  ctx.save();ctx.lineWidth=4;
  goalMarkers((p,title,color)=>{
    ctx.strokeStyle=color;ctx.fillStyle=color+'21';ctx.beginPath();
    ctx.arc(p.x,p.y,p.r||160*groundScale,0,TAU);ctx.fill();ctx.stroke();
    ctx.textAlign='center';ctx.font='bold 17px sans-serif';ctx.fillStyle=color;ctx.fillText(title,p.x,p.y-35);
  });
  ctx.restore();
}

// Conecta bocas reales a ambos lados de un muro. No cambia ninguna celda de colisión.
function planPassage(){
  const nav=run.navigation,[x,y]=arenaPoint(currentSector().exit);
  const ends=[],seed=landscapeRandom(run.landSeed^0x641ad);
  function link(path){
    let best=0,pair;
    for(let i=3;i<path.length;i+=3)for(let j=i+14;j<path.length-3;j+=2){
      const a=path[i],b=path[j],d=dist(a,b);
      if(d<175||d>620||j-i<=best||!nav.dry(a.x,a.y,16)||!nav.dry(b.x,b.y,16)||
        ends.some(p=>dist(a,p)<480||dist(b,p)<480)||nav.straight(a,b,0))continue;
      best=j-i;pair=[a,b];
    }
    if(pair){
      const name=['Pasadizo','Grieta','Túnel'][ends.length/2];
      for(const p of pair)ends.push({x:p.x,y:p.y,name});
    }
  }
  const path=nav.trail(hero,{x,y});
  for(let i=0;i<3;i++)link(path);
  if(ends.length<6){
    const sites=nav.plots(10,18,720,seed);
    for(let i=0;i+1<sites.length&&ends.length<6;i+=2)link(nav.trail(sites[i],sites[i+1]));
  }
  nav.routeTo(hero);
  return ends.length?ends:null;
}
function nearPassage(){
  if(!run?.passage||run.activeEvent||run.boss||run.portal||resolved()||run.passageAt>run.time)return;
  return run.passage.find(p=>dist(hero,p)<70&&run.navigation.straight(hero,p,0));
}
function crossPassage(p){
  if(hero.rootUntil>run.time||afflicted('stagger')||hero.hp<=0)return;
  const q=run.passage[run.passage.indexOf(p)^1];
  cancelCharge('change');hero.attack=hero.skillPose=null;
  hero.x=run.lastFieldX=q.x;hero.y=run.lastFieldY=q.y;
  hero.vx=hero.vy=0;run.passageAt=run.time+2;
  follow(1);playTeleport();ring(q.x,q.y,57,'#8aedff');
}
function remoteCache(){
  const nav=run.navigation;nav.routeTo(hero);
  const options=run.sites.map(([x,y])=>({x,y})).filter(p=>!run.passage?.some(a=>dist(a,p)<340));
  const p=options.sort((a,b)=>nav.distanceTo(b)-nav.distanceTo(a))[0];
  if(!p)return;
  run.sites=run.sites.filter(([x,y])=>x!==p.x||y!==p.y);
  run.chests.push({...p,kind:'draw'});
  const group=[];
  for(let i=0;i<4;i++){
    const pos=campSpot(p,false);
    if(!pos||enemies.length>=mobLimit())break;
    const m=spawn(0,0,0,run.threat.local[i%3],pos);
    if(!i)promoteElite(m);
    m.sentry={...p,r:480};group.push(m);
  }
  makeCamp(group);
}
