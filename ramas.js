'use strict';

// Visitantes del atlas común. Nunca cargar una hoja regional solo para una rama.
const branchVisitors={king:['jellyFan','leap','spray'],eddga:['flame','charge','magnum']};
const branchPools={
  campo:{elite:['vocal','vagabond_wolf'],pair:['vocal','hornet'],wave:'poring',gate:['roda_frog'],runner:'poring'},
  payon:{elite:['choco','vagabond_wolf'],pair:['smokie','yoyo'],wave:'wolf',gate:['spore','zombie'],runner:'mimic'},
  morroc:{elite:['desert_wolf','ancient_mummy','scorpion_king'],pair:['golem','sand_man'],wave:'andre',gate:['hode'],runner:'mimic'},
  geffen:{elite:['kobold_leader','high_orc'],pair:['high_orc','kobold_archer'],wave:'ork_warrior',gate:['orc_baby','ork_warrior'],runner:'mimic'}
};
const branchNames={elite:'Derrota al líder',horde:'Horda maldita',double:'Derrota a ambos',gates:'Destruye los portales',treasure:'Atrapa al tesoro',bloody:'Bloody Branch · Derrota al visitante'};
function branchKind(roll){
  const n=roll*100;
  return n<35?'elite':n<60?'horde':n<75?'double':n<90?'gates':n<98?'treasure':'bloody';
}
function announceBranch(b,random=Math.random){
  b.announced=true;b.id=++run.eventSerial;b.offer=branchKind(random());
  b.name=b.offer==='bloody'?'Bloody Branch':b.offer==='gates'?'Invasión':'Dead Branch';
  run.quarry=b;
  notify('★ '+b.name+' · Mantente cerca para invocar',3);
}
function seedBranch(){
  run.branch=run.quarry=null;
  if(!run.sites.length)return;
  const far=run.sites.filter(([x,y])=>Math.hypot(x-hero.x,y-hero.y)>650&&clearSite(x,y,120));
  const pool=far.length?far:run.sites;
  const site=pool[Math.floor(Math.random()*pool.length)];
  run.sites.splice(run.sites.indexOf(site),1);
  run.branch={x:site[0],y:site[1],hp:1,close:sectorLength(),hold:0,awake:false,units:[],targets:[],pool:branchPools[run.route]};
}
function branchSpawn(b,kind,angle,r,role='',center=b){
  if(enemies.length>=mobLimit()){
    // Solo sustituir una patrulla distante fuera de cámara al necesitar espacio.
    const i=enemies.findIndex(m=>distantCommon(m)&&beyondView(m.x,m.y));
    if(i<0)return;
    enemies.splice(i,1);
  }
  const point={x:fieldX(center.x+r*Math.cos(angle)),y:fieldY(center.y+r*Math.sin(angle))};
  const m=spawn(0,0,0,kind,point,'branch');
  m.hunt=b;m.branchRole=role;m.summoned=true;m.variant='';
  m.nextHit=run.time+.8;m.nextSkill=run.time+1.5;
  if(role){
    const factor=role==='gate'?.34:role==='runner'?.77:b.type==='double'?.65:b.type==='bloody'?1.55:1;
    m.hp=m.maxHp=Math.round((260+215*run.sector)*regions[run.route].hp*factor*(role==='leader'?challenge().boss:challenge().hp)*(role==='leader'?(kind==='vagabond_wolf'?4.5:3):1));
    m.radius=role==='gate'?27:monsters[kind].radius||35;
    m.scale=monsters[kind].size;
    m.huntLeader=role==='leader';
    if(role==='gate')m.endureUntil=Infinity;
    b.targets.push(m);
  }
  b.units.push(m);
  return m;
}
function startBranch(b,type){
  const pool=b.pool,guard=run.bosses[run.sector];
  b.type=type;b.awake=true;b.began=run.time;b.round=0;b.turn=0;b.next=0;
  b.limit=type==='treasure'?25:40;
  const available=pool.elite.filter(k=>k!==guard);
  if(type==='bloody'){
    const guests=Object.keys(branchVisitors).filter(id=>id!==run.bosses[3]);
    branchSpawn(b,guests[Math.floor(Math.random()*guests.length)],0,150,'leader');
  }else if(type==='elite'){
    const id=available[Math.floor(Math.random()*available.length)];
    branchSpawn(b,id,0,128,'leader');
    for(let i=0;i<4;i++)branchSpawn(b,regions[run.route].hunt.guard,i*TAU/4,145);
  }else if(type==='double'){
    pool.pair.forEach((id,i)=>branchSpawn(b,id===guard?available[0]:id,i*Math.PI,130,'leader'));
  }else if(type==='gates'){
    for(let i=0;i<3;i++)branchSpawn(b,pool.gate[i%pool.gate.length],i*TAU/3,138,'gate');
    b.next=5;
  }else if(type==='treasure')branchSpawn(b,pool.runner,0,125,'runner');
  if(b.targets.length!==({elite:1,double:2,gates:3,treasure:1,horde:0,bloody:1})[type])return endBranch(b,false);
  ring(b.x,b.y,75,'#d6aaff',.45);
  notify('★ '+branchNames[type],2);
}
function branchPrize(route,random=Math.random,type='elite'){
  const roll=random(),pick=arr=>arr[Math.floor(random()*arr.length)],region=regions[route];
  if(roll>=.8&&roll<.9){
    const id=random()<.95?'oca':'mystic';
    return {kind:'album',id,icon:id,name:albumNames[id],n:1};
  }
  const supply=(id,n=1)=>({kind:'supply',id,n,icon:id,name:supplies[id].name});
  if(type==='bloody'){
    // La región anfitriona determina el premio independientemente del visitante.
    const pool=gearSources(region.sectors[3].boss).filter(id=>equipment[id].rare);
    if(!pool.length||roll>=.65)return supply('protection');
    const id=pick(pool),piece=makePrize(id,{route,huntLeader:true},run,random);
    return {kind:'gear',id,piece,name:gearName(piece),icon:gearIcon({id}),n:1};
  }
  if(roll>=.96)return supply('protection');
  if(type==='treasure'&&roll<.35)return {kind:'coin',n:300+150*run.sector,icon:'zenybag',name:'Zeny'};
  if(type!=='horde'&&(roll<.35||type==='gates'||type==='double')){
    const models=region.mobs.flatMap(gearSources);
    const pool=models.filter(id=>type==='double'?equipment[id].place==='ring':
      type!=='elite'||fitsJob(equipment[id],hero?.job)||jobs[equipment[id].job]?.family===jobs[hero?.job]?.family);
    const id=pick(pool.length?pool:models);
    let piece=makePrize(id,{route,huntLeader:true},run,random);
    if(type==='gates')piece=imprintLoot(id,piece.quality,route,random,newAffixes.find(a=>a.effect==='elemental'));
    return {kind:'gear',id,piece,name:gearName(piece),icon:gearIcon({id}),n:1};
  }
  const id=roll<.6||roll>=.9?pick(['ore','elunium','emveretarcon']):
    pick(region.mobs.flatMap(k=>speciesMaterials[k]).filter(id=>Object.values(guildQuests).some(q=>id in q.items)));
  return supply(id,2);
}
function endBranch(b,won){
  if(run.branch!==b)return;
  run.branch=run.quarry=null;
  for(const m of b.units)m.hp=0;
  run.marks=run.marks.filter(m=>m.mob.hunt!==b);
  if(!won){if(b.awake)notify('★ Terminó el encuentro',2);return}
  if(b.targets.some(t=>t.huntLeader&&t.hp<=0))creditBaseQuests(profile,{route:run.route,mob:{kind:b.targets[0].kind,huntLeader:true}});
  const source=b.lastKill||b;
  if(run.receipts&&Math.random()<.045)butterfly(source);
  const point=run.navigation.safePoint(source.x,source.y);
  const count=Math.random()<(hero.stats?.traits?.branch||0)/100?2:1;
  for(let i=0;i<count;i++)run.drops.push({...branchPrize(run.route,Math.random,b.type),x:point.x,y:point.y,route:run.route,at:run.time,color:'#ffdb86',chest:point});
  saveInventory();
  notify('★ Completado · Recoge el premio',2);
}
function branchDeath(m){
  const b=m.hunt;
  if(b!==run.branch)return;
  b.lastKill=m;
  if(m.branchRole&&b.targets.every(t=>t.hp<=0))endBranch(b,true);
}
function branchTick(dt){
  const b=run.branch;
  if(!b)return;
  const now=sectorTime();
  if(!b.announced&&!b.awake)return;
  if(now>=b.close)return endBranch(b,false);
  if(!b.awake){
    run.quarry=b;
    b.hold=dist(hero,b)<85?b.hold+dt:0;
    if(b.hold<1)return;
    startBranch(b,b.offer);
    if(!run.branch)return;
  }
  const age=run.time-b.began;
  if(age>=b.limit)return endBranch(b,false);
  if(b.type==='horde'){
    if(b.round<3&&age>=b.round*7){
      const batch=[];
      for(let i=0;i<7+b.round*2;i++){
        const m=branchSpawn(b,b.pool.wave,i*TAU/(7+b.round*2),184);
        if(m)batch.push(m);
      }
      if(batch.length){b.targets=batch;b.round++}
    }
    if(age>=20&&b.round===3&&b.targets.every(m=>m.hp<=0))return endBranch(b,true);
  }else if(age>=b.next&&b.type==='gates'){
    b.next=age+5;
    for(const gate of b.targets)if(gate.hp>0){
      const left=6-b.units.filter(m=>m.gate===gate&&m.hp>0).length;
      for(let i=0;i<Math.min(left,2);i++){
        const mob=branchSpawn(b,gate.kind,i*Math.PI+age,63,'',gate);
        if(mob)mob.gate=gate;
      }
    }
  }else if(b.type==='treasure'&&age>=b.next){
    b.next=age+3;
    const runner=b.targets[0];
    if(age>0){
      run.drops.push({kind:'coin',id:'zenybag',icon:'zenybag',x:runner.x,y:runner.y,n:10,name:'Zeny',color:'#ffd665',at:run.time,chest:{x:runner.x,y:runner.y}});
      branchSpawn(b,b.pool.wave,0,55,'',runner);
    }
  }
  run.quarry=b.targets.find(m=>m.hp>0)||b;
}
function branchTitle(b){
  const age=run.time-b.began,left=Math.ceil(Math.min(b.limit-age,b.close-sectorTime()));
  const progress=b.type==='horde'?' '+b.round+'/3 · '+b.targets.filter(t=>t.hp>0).length+' vivos':
    b.targets.length>1?' '+b.targets.filter(t=>t.hp<=0).length+'/'+b.targets.length:'';
  return '★ '+branchNames[b.type]+progress+' · '+left+' s';
}
function branchTarget(range){
  const b=run.branch;
  if(!b?.awake||!['gates','treasure'].includes(b.type))return;
  let best,near=range;
  for(const m of b.targets){
    const d=dist(m,hero)-m.radius;
    if(m.hp>0&&d<=near){near=d;best=m}
  }
  return best;
}
function drawBranch(){
  const b=run.branch;
  if(!b||b.awake||run.quarry!==b)return;
  eventTile('ring',b.x,b.y);
  const image=b.offer==='bloody'?images.bloody:images.branch;
  if(image)ctx.drawImage(image,b.x-17,b.y-24,34,34);
  label(b.hold?'Invocando '+Math.floor(b.hold*100)+' %':b.name||'Dead Branch',b.x,b.y-34,15,'#f5e3ff');
}
function moveRunner(m,dt){
  if((run.time-m.hunt.began)%3>=2||m.frozenUntil>run.time||m.stunUntil>run.time)return;
  const a=Math.atan2(m.y-hero.y,m.x-hero.x)+Math.sin(run.time*2)*.65;
  const x=m.x,y=m.y;
  shiftEnemy(m,Math.cos(a)*148*dt,Math.sin(a)*148*dt);
  if(dist({x,y},m)<dt*48)shiftEnemy(m,-Math.sin(a)*130*dt,Math.cos(a)*130*dt);
  m.face=direction(m.x-x,m.y-y);m.step+=dt*14;
}
