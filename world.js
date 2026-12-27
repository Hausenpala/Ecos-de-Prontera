'use strict';
function miniPool(region){
  return region.sectors.flatMap(s=>s.alternate?[s.boss,s.alternate]:[]);
}
function itinerary(id,seed){
  const region=regions[id],pool=miniPool(region);
  const pick=landscapeRandom(seed^0x51f713);
  return region.sectors.map(s=>s.alternate&&seed!=null?pool.splice(Math.floor(pick()*pool.length),1)[0]:s.boss);
}
const branchLeaders=Object.values(regions).map(r=>r.hunt.leader);
function currentSector(){
  const template=regions[run.route].sectors[run.sector];
  if(run.encounter?.code===template.code)return run.encounter;
  return run.landscape?.code===template.code?run.landscape:template;
}
// La superficie rasterizada conserva su resolución incluso en el piloto grande.
const groundScale=7/6;
const arena={};
const arrival=[];
let arenaScale;
function sizeArena(route){
  arena.zoom=route==='campo'?1.35:1;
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
  const template=regions[run.route].sectors[run.sector];
  run.landSeed??=globalThis.crypto?.getRandomValues(new Uint32Array(1))[0]??fallbackLandSeed++>>>0;
  if(template.alternate&&(run.sector===0||!run.bosses)){
    run.bosses=itinerary(run.route,run.landSeed);
  }
  if(template.river){
    if(run.landscape?.code!==template.code)run.landscape=buildLandscape(template,run.landSeed);
  }else run.landscape=null;
  run.encounter=template.alternate?{...(run.landscape||template),boss:run.bosses[run.sector]}:null;
  const area=currentSector();
  run.trees=sectorObstacles(area).map(arenaPoint);
  run.navigation=createNavigation(area,run.trees);
  const base=terrainAtlas.grounds[area.code]?null:images[run.route];
  run.canopies=[];
  run.background=paintSector(run.background||document.createElement('canvas'),images.terrain,area,groundScale,base,images,run.canopies);
  for(const tree of run.canopies){
    tree.x*=arena.zoom;tree.y*=arena.zoom;
    tree.left*=arena.zoom;tree.top*=arena.zoom;
    tree.width=tree.sheet.width*arena.zoom;
    tree.height=tree.sheet.height*arena.zoom;
  }
  const ground=run.background.getContext('2d');
  ground.fillStyle=({campo:'#2039340b',payon:'#133d4312',geffen:'#16162b15',morroc:'#80422016'})[run.route];
  ground.fillRect(0,0,3168,2484);
}
function fieldImage() {return run.background || images[run.route]}
// Tiempo real de la aventura para estados y recargas. Cada tramo tiene su propio reloj.
const sectorLength=()=>run.duration/run.bosses.length;
const sectorTime=()=>clamp(run.time-run.sectorStart,0,sectorLength());
const routeTime=()=>run.sector*sectorLength()+sectorTime();
function useWarp(){
  if(zone!=='field'||dialog||!run.portal||hero.hp<=0)return;
  crossMap();
  updateHUD();
}
function openPortal(stage) {
  if(run.portal || stage!==run.sector+1 || stage>=run.bosses.length)return;
  // Priorizar un punto visible, despejado y dentro de los bordes del mapa.
  for(let n=0;n<16;n++){
    const angle=n*TAU/16;
    const x=hero.x+160*Math.cos(angle),y=hero.y+160*Math.sin(angle);
    if(fieldX(x,232)!==x||fieldY(y,230,279)!==y)continue;
    if(!clearSite(x,y,109))continue;
    if(run.chests.some(c=>Math.hypot(c.x-x,c.y-y)<90))continue;
    run.portal={x,y};
    break;
  }
  // En un rincón muy congestionado, usar la llegada central.
  run.portal ||= {x:arrival[0],y:arrival[1]};
  run.portal.deadline=run.time+30;
}
function drawPortal(){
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
const mapProgress=()=>routeTime()/run.duration;
// El reloj de ruta se detiene durante el jefe y el Warp, también en Rush.
const threatSteps=[0,.10,.25,.40,.60,.80];
function threatLevel(){
  const p=mapProgress();
  for(let i=threatSteps.length-1;i>0;i--)if(p>=threatSteps[i])return i+1;
  return 1;
}
function threatRoster(route,seed){
  const pick=landscapeRandom(seed^0x63b17);
  const rest=[...regions[route].mobs].sort((a,b)=>enemyBook[a].level-enemyBook[b].level);
  const order=rest.splice(0,2);
  while(rest.length)order.push(...rest.splice(Math.floor(pick()*Math.min(2,rest.length)),1));
  return order;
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
  const tier=threatLevel();
  if(run.threat?.tier===tier&&run.threat.sector===run.sector)return;
  const order=run.roster??=threatRoster(run.route,run.landSeed);
  const active=order.slice(0,tier+1);
  const pool=active.concat(currentSector().featured.filter(k=>active.includes(k)));
  const next=run.threat&&tier>run.threat.tier?active.at(-1):null;
  run.threat={tier,sector:run.sector,active,pool,next};
  for(const mob of enemies)if(mob.hp>0&&mob.tier)reinforceMob(mob,tier);
}
function pressureLevel(){
  const [from,to]=pressure.stages[run.sector];
  return from+(to-from)*sectorTime()/sectorLength();
}
function pressureAt(table){
  const level=pressureLevel()-1,lo=Math.floor(level);
  return table[lo]+(table[Math.min(lo+1,table.length-1)]-table[lo])*(level-lo);
}
const mobLimit=()=>Math.round(pressureAt(pressure.limit));
const waveRate=()=>pressureAt(pressure.rate)*regions[run.route].density;
const patrolSight=()=>pressureAt(pressure.sight);
const treasureSites=[[410,445],[1350,410],[2320,465],[2760,896],[495,1260],
  [910,1970],[1620,2100],[2490,1980],[1900,1050],[1020,1030],[2130,1540],[640,1660]];
function huntDeck(p,random=Math.random){
  const pool=branchLeaders.filter((_,i)=>routeOpen(p,routes[i]));
  const deck=[];
  while(deck.length<3)deck.push(...pool);
  while(deck.length>3)deck.splice(Math.floor(random()*deck.length),1);
  return deck;
}
function seedField() {
  if(creditOrder(profile,'area',currentSector().code))saveInventory();
  run.lastFieldX=hero.x;run.lastFieldY=hero.y;
  run.relayAt=run.time+.25;
  refreshThreat();
  run.chests=[];
  run.sites=(currentSector().sites||treasureSites).map(arenaPoint).filter(([x,y])=>clearSite(x,y,100));
  run.supplyAt=run.time+sectorLength()*(.11+.08*Math.random());
  run.quarry=null;
  run.huntAt=run.time;
  // Tres oportunidades por expedición. Repetir solo al agotar las rutas abiertas.
  run.leaders??=huntDeck(profile);
  run.cleanDodges=0;run.markEarned=false;
  run.stockAt=run.time+36;
  run.nextFormation=run.time+(run.sector===0?55:26);
  run.spawn=1.8;
  seedHunt();
  // Unos pocos exploradores se acercan. Las patrullas empiezan fuera de su radio de alerta.
  const angle=Math.random()*TAU;
  for(let i=0;i<3;i++)spawn(0,angle+i*TAU/3+Math.random()*.5,300+i*92);
  const target=Math.round(mobLimit()*(.91-.05*run.sector));
  scatterPatrols(target-enemies.length,patrolSight()+60);
}
// La cacería es independiente del reloj, los portales y run.boss.
function seedHunt(){
  if(!run.sites.length||!run.leaders.length||enemies.length+5>mobLimit())return;
  const {guard}=regions[run.route].hunt;
  const [leader]=run.leaders.splice(Math.floor(Math.random()*run.leaders.length),1);
  const far=run.sites.filter(([x,y])=>Math.hypot(x-hero.x,y-hero.y)>770);
  const clear=far.filter(([x,y])=>clearSite(x,y,155));
  const choices=clear.length?clear:far.length?far:run.sites;
  const site=choices[Math.floor(Math.random()*choices.length)];
  run.sites.splice(run.sites.indexOf(site),1);
  const [x,y]=site;
  const hunt={awake:false,leader};
  run.huntAt=Infinity;
  for(let i=0;i<=4;i++){
    const m=spawn(0,0,300,i?guard:leader);
    const a=i*Math.PI/2+.5;
    m.x=x+(i?Math.cos(a)*82:0);
    m.y=y+(i?Math.sin(a)*82:0);
    if(run.navigation)Object.assign(m,run.navigation.safePoint(m.x,m.y,true));
    m.hunt=hunt;
    m.face=direction(hero.x-m.x,hero.y-m.y);
    if(!i){
      m.huntLeader=true;
      m.variant='';
      m.hp=m.maxHp=Math.round(m.maxHp*(1+run.sector*.8));
      m.scale=monsters[leader].size;
      m.radius=monsters[leader].radius;
      run.quarry=m;
    }
  }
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
  if(run.portal||run.boss)return;
  refreshThreat();
  const p=mapProgress();
  if(run.time>=run.huntAt&&sectorTime()<sectorLength()&&run.leaders.length>0&&run.sites.length){
    if(enemies.length+5<=mobLimit())seedHunt();
    else run.spawn=Math.max(.3,run.spawn);
  }
  if(run.time>=run.stockAt) {
    run.stockAt=run.time+18-9*p;
    if(enemies.length<mobLimit()-9)scatterPatrols(2+Math.floor(4*p),1150);
  }
  if(run.time>=run.supplyAt && sectorTime()<sectorLength()) {
    run.supplyAt=run.time+sectorLength()*(.15+.065*Math.random());
    if(run.chests.length<5) addChest('random');
  }
  run.spawn-=dt;
  if(run.spawn>0) return;
  if(enemies.length<mobLimit()) {
    const angle=hero.moving && Math.random()<.35?Math.atan2(hero.vx,hero.vy)+(Math.random()-.5)*1.55:Math.random()*TAU;
    spawn(0,angle,880,null,reinforcementPoint(angle));
  }
  run.spawn+=1/waveRate();
}
function crossMap() {
  if(!run.portal||run.sector+1>=run.bosses.length)return;
  run.portal=null;
  recoverDrops();
  run.sector++;
  run.sectorStart=run.time;
  run.lastActive=Math.floor(run.time);
  const area=currentSector();
  loadSector();
  enemies=enemies.filter(m=>m.kind==='mimic'&&m.hp>0);
  for (const mob of enemies) {
    Object.assign(mob,run.navigation.safePoint(mob.x,mob.y,true));
    mob.cast=mob.attack=null;
    mob.lastNumber=-1;
    mob.nextSkill=run.time+2;
  }
  [hero.x,hero.y]=arrival;
  hero.vx=hero.vy=0;
  hero.cast=hero.attack=hero.skillPose=hero.falcon=null;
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
  notify('Tramo '+(run.sector+1)+' / '+run.bosses.length+' · '+area.name,3);
}
function addChest(kind) {
  if(!run.sites.length) return;
  const choices=run.sites.filter(([x,y])=>Math.hypot(x-hero.x,y-hero.y)>450&&!enemies.some(m=>m.hp>0&&(m.x-x)**2+(m.y-y)**2<80**2));
  if (!choices.length) return;
  const site=choices[Math.floor(Math.random()*choices.length)];
  run.sites.splice(run.sites.indexOf(site),1);
  if (kind==='random') {
    const r=Math.random();
    kind=r<.18?'mimic':r<.27?'draw':'supply';
  }
  run.chests.push({x:site[0],y:site[1],kind});
}
function randomMaterials() {
  const pool=Math.random()<.55?drawPools.material:drawPools.refine;
  return pool[Math.floor(Math.random()*pool.length)];
}
function giveMaterials() {
  const [id,n]=randomMaterials();
  const stored=n-receive(profile,id,n);
  recordMaterial(id,n,stored);
  saveInventory();
  notify('Tesoro · '+supplies[id].name+' ×'+n+(stored?' · Excedente en Kafra':''),3);
}
function checkTreasure() {
  const index=run.chests.findIndex(c=>dist(hero,c)<48);
  if(index<0)return;
  const [chest]=run.chests.splice(index,1);
  run.opened++;
  ring(chest.x,chest.y,96,'#ffe195');
  if(chest.kind==='mimic'&&!run.portal) {
    const mob=spawn(0,0,130,'mimic');
    const angle=Math.atan2(chest.y-hero.y,chest.x-hero.x);
    mob.x=hero.x+76*Math.cos(angle);
    mob.y=hero.y+76*Math.sin(angle);
    if(run.navigation)Object.assign(mob,run.navigation.safePoint(mob.x,mob.y,true));
    mob.nextHit=run.time+.78;
    mob.nextSkill=run.time+1;
    notify('¡Mimic! Derrótalo para recuperar el tesoro.');
    play('king_poring_die',.14);
  } else if(chest.kind==='draw') {
    hero.invincible=Math.max(1,hero.invincible);
    revealDraw(true);
  } else {
    play('levelup',.13);
    if(chest.kind==='supply')creditOrder(profile,'supply');
    giveMaterials();
    if(!berserk())hero.hp=Math.min(hero.maxHp,hero.hp+Math.round(hero.maxHp*.18));
    hero.sp=Math.min(hero.maxSp,hero.sp+12);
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
  map.drawImage(source,dx/arena.zoom,dy/arena.zoom,2*radius/arena.zoom,2*radius/arena.zoom,0,0,size,size);
  for(const t of run.canopies)map.drawImage(t.sheet,(t.left-dx)*scale,(t.top-dy)*scale,t.width*scale,t.height*scale);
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
  const lootCells=new Set();
  for(const kind of ['card','gear','supply'])for(const d of run.drops){
    if(d.kind!==kind)continue;
    const dx=d.x-hero.x,dy=d.y-hero.y,distance=Math.hypot(dx,dy);
    if(kind==='supply'&&distance>radius)continue;
    const factor=Math.min(scale,(center-10)/(distance||1));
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
