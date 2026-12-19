'use strict';
function itinerary(id) {return regions[id].sectors.map(s=>s.boss)}
function currentSector() {return regions[run.route].sectors[run.sector]}
function loadSector(){
  const area=currentSector();
  run.land=null;
  if(regions[run.route].openFields&&images.terrain&&terrainAtlas.meadow){
    run.landSeed??=Math.floor(Math.random()*4294967296);
    run.land=openMeadow(images.terrain,area,run.sector,run.landSeed^Math.imul(run.sector,0x45d9f3b));
    run.background=null;
  }else if(terrainAtlas.grounds[area.code] && images.terrain){
    run.background=paintSector(run.background||document.createElement('canvas'),images.terrain,area);
  }else run.background=null;
}
function fieldBound(value,min,max){return run.land?value:clamp(value,min,max)}
function fieldTrees(x,y,r){
  return run.land?run.land.trees(x-r,y-r,2*r,2*r):currentSector().trees;
}
function fieldClear(x,y,r){
  return fieldTrees(x,y,r).every(([a,b])=>Math.hypot(x-a,y-b)>=r);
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
    if(!run.land&&(x<232||x>2936||y<230||y>2205))continue;
    if(!fieldClear(x,y,109))continue;
    if(run.chests.some(c=>Math.hypot(c.x-x,c.y-y)<90))continue;
    run.portal={x,y};
    break;
  }
  // En un rincón muy congestionado, usar la llegada central.
  run.portal ||= run.land ? {x:hero.x,y:hero.y} : {x:1584,y:1242};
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
  label('Warp listo · R',x,y-92,17,'#bcffff');
}
const mapProgress=()=>routeTime()/run.duration;
const mobLimit=()=>Math.round(54+226*mapProgress()**1.2);
const treasureSites=[[410,445],[1350,410],[2320,465],[2760,896],[495,1260],
  [910,1970],[1620,2100],[2490,1980],[1900,1050],[1020,1030],[2130,1540],[640,1660]];
function seedField() {
  run.chests=[];
  run.sites=treasureSites.filter(([x,y])=>fieldClear(x,y,100));
  if(run.land){
    run.recycleAt=run.time+1;
    run.sites=[];
    for(let n=0;n<12;n++){
      const site=openSite(n*TAU/12);
      if(site)run.sites.push(site);
    }
  }
  run.supplyAt=run.time+run.duration/12;
  run.stockAt=run.time+36;
  run.nextFormation=run.time+(run.sector===0?55:26);
  run.spawn=1.8;
  for (let n=0;n<4;n++) addChest(n===0?'draw':n===1?'mimic':n===2?'supply':'random');
  seedHunt();
  // Patrullas en celdas repartidas por todo el mapa, lejos del punto de llegada.
  for(let row=0;row<5;row++) for(let col=0;col<6;col++) {
    const x=315+col*475+Math.random()*126,y=320+row*410+Math.random()*119;
    if (Math.hypot(x-hero.x,y-hero.y)<480) continue;
    makePatrol(x,y);
  }
}
// La cacería es independiente del reloj, los portales y run.boss.
function seedHunt(){
  const {leader,guard}=regions[run.route].hunt;
  const far=run.sites.filter(([x,y])=>Math.hypot(x-hero.x,y-hero.y)>770);
  const clear=far.filter(([x,y])=>fieldClear(x,y,155));
  const choices=clear.length?clear:far.length?far:run.sites;
  const site=choices[Math.floor(Math.random()*choices.length)];
  run.sites.splice(run.sites.indexOf(site),1);
  const [x,y]=site;
  const hunt={awake:false};
  for(let i=0;i<=4;i++){
    const m=spawn(0,0,300,i?guard:leader);
    const a=i*Math.PI/2+.5;
    m.x=x+(i?Math.cos(a)*82:0);
    m.y=y+(i?Math.sin(a)*82:0);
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
function makePatrol(x,y) {
  const n=1+Math.floor(Math.random()*1.7+mapProgress()*4);
  for(let i=0;i<n && enemies.length<mobLimit();i++) {
    const mob=spawn();
    mob.x=x+(i%3-1)*58;
    mob.y=y+Math.floor(i/3)*52+Math.random()*17;
    mob.patrol=true;
    mob.wake=run.time+55+Math.random()*104;
  }
}
// Busca puntos alrededor de la posición actual. Los bloques nuevos no crean tesoros.
function openSite(angle){
  for(let n=0;n<24;n++){
    const a=angle+n*2.4,d=800+Math.random()*570;
    const x=hero.x+Math.cos(a)*d,y=hero.y+Math.sin(a)*d;
    if(fieldClear(x,y,160)&&run.sites.every(([u,v])=>Math.hypot(x-u,y-v)>220)&&
       run.chests.every(c=>Math.hypot(x-c.x,y-c.y)>220))return [x,y];
  }
}
function patrolPoint(){
  const angle=hero.moving&&Math.random()<.6?Math.atan2(hero.vy,hero.vx)+(Math.random()-.5)*1.8:Math.random()*TAU;
  const radius=Math.max(1160,Math.hypot(view.w,view.h)/2+150)+Math.random()*200;
  return [hero.x+Math.cos(angle)*radius,hero.y+Math.sin(angle)*radius];
}
function recyclePatrols(){
  if(run.time<run.recycleAt)return;
  run.recycleAt=run.time+.5;
  let left=4;
  for(const mob of enemies){
    if(mob.king||mob.hunt||mob.kind==='mimic'||mob.summoned||mob.cast||mob.attack||mob.hp<=0||dist(hero,mob)<2240)continue;
    const [x,y]=patrolPoint();
    if(!fieldClear(x,y,60))continue;
    // No se vuelve a tirar especie, HP, variantes ni botín.
    mob.x=x;mob.y=y;mob.kx=mob.ky=0;
    mob.patrol=false;
    if(!--left)break;
  }
}
function fieldWaves(dt) {
  if(run.portal||run.boss)return;
  if(run.land)recyclePatrols();
  const p=mapProgress();
  if(run.time>=run.stockAt) {
    run.stockAt=run.time+18-9*p;
    for(let i=0;i<(p<.35?1:2) && enemies.length<mobLimit()-9;i++) {
      const [x,y]=run.land?patrolPoint():[290+Math.random()*2530,260+Math.random()*1750];
      if(Math.hypot(x-hero.x,y-hero.y)>910) makePatrol(x,y);
    }
  }
  if(run.time>=run.supplyAt && sectorTime()<sectorLength()) {
    run.supplyAt+=run.duration/12;
    if(run.chests.length<5) addChest('random',true);
  }
  run.spawn-=dt;
  if(run.spawn>0) return;
  const wave=1+.24*Math.sin(run.time*TAU/38);
  const rate=(.4+1.55*p+1.42*p**4)*wave*regions[run.route].density;
  if(enemies.length<mobLimit()) {
    const angle=hero.moving && Math.random()<.35?Math.atan2(hero.vx,hero.vy)+(Math.random()-.5)*1.55:Math.random()*TAU;
    const edge=run.land?Math.min((view.w/2+84)/Math.abs(Math.sin(angle)),(view.h/2+108)/Math.abs(Math.cos(angle))):0;
    spawn(0,angle,Math.max(edge,650+Math.random()*355));
  }
  run.spawn+=1/rate;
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
    mob.cast=mob.attack=null;
    if(run.land){
      const angle=Math.random()*TAU;
      mob.x=1584+Math.cos(angle)*550;mob.y=1242+Math.sin(angle)*550;
    }
    mob.lastNumber=-1;
    mob.nextSkill=run.time+2;
  }
  hero.x=1584;hero.y=1242;
  hero.vx=hero.vy=0;
  hero.cast=hero.attack=hero.falcon=null;
  hero.fields=[];
  hero.strikes=[];
  hero.wall=null;
  hero.invincible=Math.max(2,hero.invincible);
  run.marks=[];
  effects=[];numbers=[];
  scene.setAttribute('aria-label',regions[run.route].name+' · '+area.name);
  seedField();
  follow(1);
  play('warp',.18);
  notify('Tramo '+(run.sector+1)+' / '+run.bosses.length+' · '+area.name,3);
}
function addChest(kind,refill=false) {
  if(!run.sites.length) return;
  if(run.land&&refill){
    const site=openSite(hero.moving?Math.atan2(hero.vy,hero.vx):Math.random()*TAU);
    if(!site)return;
    run.sites.pop();
    run.chests.push({x:site[0],y:site[1],kind:chestKind()});
    return;
  }
  const choices=run.sites.filter(([x,y])=>Math.hypot(x-hero.x,y-hero.y)>450);
  if (!choices.length) return;
  const site=choices[Math.floor(Math.random()*choices.length)];
  run.sites.splice(run.sites.indexOf(site),1);
  run.chests.push({x:site[0],y:site[1],kind:kind==='random'?chestKind():kind});
}
function chestKind(){
  const r=Math.random();
  return r<.18?'mimic':r<.27?'draw':'supply';
}
function randomMaterials() {
  const pool=Math.random()<.55?drawPools.material:drawPools.refine;
  return pool[Math.floor(Math.random()*pool.length)];
}
function giveMaterials() {
  const [id,n]=randomMaterials();
  const stored=n-receive(profile,id,n);
  run.loot.items+=n;
  run.loot.stored+=stored;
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
    mob.nextHit=run.time+.78;
    mob.nextSkill=run.time+1;
    notify('¡Mimic! Derrótalo para recuperar el tesoro.');
    play('king_poring_die',.14);
  } else if(chest.kind==='draw') {
    hero.invincible=Math.max(1,hero.invincible);
    revealDraw(true);
  } else {
    play('levelup',.13);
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
// En el borde del radar se indica la dirección de tesoros y jefes lejanos.
// Los hallazgos permanentes tienen prioridad sobre las ayudas y el material común.
function radarDrops(center,scale){
  const limit=center-12;
  map.save();
  map.strokeStyle='#112138';map.lineWidth=4;map.lineJoin='round';
  for(const kind of ['supply','gear','card'])for(const d of run.drops){
    if(d.kind!==kind)continue;
    let x=(d.x-hero.x)*scale,y=(d.y-hero.y)*scale;
    if(x*x+y*y>limit*limit){
      if(kind==='supply')continue;
      const k=limit/Math.hypot(x,y);
      x*=k;y*=k;
    }
    x=Math.round(center+x);y=Math.round(center+y);
    map.fillStyle=d.color;
    if(kind==='card'){
      map.strokeRect(x-7,y-10,14,20);map.fillRect(x-7,y-10,14,20);
      map.fillStyle='#72296c';map.fillRect(x-4,y-6,8,5);
    }else if(kind==='gear'){
      map.beginPath();
      map.moveTo(x-8,y-8);map.lineTo(x+8,y-8);map.lineTo(x+7,y+3);
      map.lineTo(x,y+10);map.lineTo(x-7,y+3);map.closePath();map.stroke();map.fill();
    }else if(pickups[d.id]?.duration){
      map.beginPath();map.moveTo(x-8,y+7);map.lineTo(x,y-9);map.lineTo(x+8,y+7);
      map.closePath();map.stroke();map.fill();
    }else if(pickups[d.id]){
      map.strokeRect(x-7,y-2,14,4);map.strokeRect(x-2,y-7,4,14);
      map.fillRect(x-7,y-2,14,4);map.fillRect(x-2,y-7,4,14);
    }else{
      map.beginPath();map.arc(x,y,4,0,TAU);map.stroke();map.fill();
    }
  }
  map.restore();
}
function drawRadar(source,size,zoom=1) {
  const center=size/2,radius=1200/zoom,scale=center/radius;
  const dx=hero.x-radius,dy=hero.y-radius;
  map.fillStyle='#243a46';
  map.fillRect(0,0,size,size);
  if(run.land){
    map.save();
    map.scale(scale,scale);map.translate(-dx,-dy);
    run.land.draw(map,dx,dy,2*radius,2*radius,true);
    map.restore();
  }else map.drawImage(source,dx,dy,2*radius,2*radius,0,0,size,size);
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
    const r=m.king?8:3;
    map.fillStyle=m.king?'#ff995a':'#ff698a';
    map.fillRect(center+x*factor-r,center+y*factor-r,r*2,r*2);
  }
  radarDrops(center,scale);
  for (const chest of run.chests) {
    const x=chest.x-hero.x,y=chest.y-hero.y;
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
