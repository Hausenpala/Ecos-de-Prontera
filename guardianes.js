'use strict';

// Una sola barra para los MVP de Prontera y Payon. El exceso de un impacto no salta una fase.
function royalThreshold(mob){
  return Math.round(mob.maxHp*(mob.phase===1?.65:mob.phase===2?.30:0));
}
function royalTransition(mob){
  mob.phase++;
  if(mob.kind==='orc_lord'&&mob.phase===3)clearEscorts(mob);
  mob.cycle=0;
  mob.chain=[];
  mob.attack=mob.cast=null;
  mob.feastPower=0;
  mob.guardUntil=mob.restUntil=mob.nextSkill=mob.nextHit=run.time+.5;
  mob.stunUntil=mob.slowUntil=0;
  run.marks=run.marks.filter(m=>m.mob!==mob);
  ring(mob.x,mob.y,mob.radius+34,'#ffe897',.5);
  notify(monsters[mob.kind].name+' · '+mob.style.phases[mob.phase-1],1.6);
}

function escortGroup(boss){
  return enemies.filter(m=>m.owner===boss&&m.hp>0);
}
function addEscort(boss,point,forced){
  const kind=forced||(boss.kind==='maya'?['andre','piere','deniro'][boss.colonyIndex||0]:boss.style.escort);
  if(boss.kind==='maya')boss.colonyIndex=((boss.colonyIndex||0)+1)%3;
  const unit=spawn(0,0,0,kind,point,'summon');
  unit.owner=boss;
  boss.summonCount=(boss.summonCount||0)+1;
  if(boss.summonCount%4===0)promoteElite(unit);
  unit.summoned=true;
  if(monsters[kind].native||boss.kind==='vagabond_wolf'||boss.kind==='eddga'||boss.route==='morroc'||boss.route==='geffen'){
    setupRole(unit,run.time);
    unit.flank=unit.flank||boss.kind==='vagabond_wolf';
    unit.side=escortGroup(boss).length%2?1:-1;
  }
  unit.nextHit=run.time+.85;
  unit.nextSkill=Infinity;
  if(boss.kind==='angeling')unit.healer=true;
  return unit;
}
// Cuatro puestos en los flancos. El centro queda libre incluso con ambas filas completas.
function formRanks(boss,a){
  const nav=run.navigation;
  if(!nav)return;
  const lord=boss.kind==='orc_lord',alive=escortGroup(boss);
  const c=Math.cos(a),s=Math.sin(a);
  for(const [slot,d] of [-83,83,-153,153].entries()){
    if(alive.some(m=>m.rankSlot===slot)||enemies.length>=mobLimit())continue;
    const rear=slot>=2,advance=rear?-68:12;
    const point={x:boss.x+c*advance-s*d,y:boss.y+s*advance+c*d};
    if(!validDestination(point,nav)||dist(point,hero)<96||!nav.straight(boss,point,footRadius))continue;
    const kind=lord?(rear?'orc_archer':'ork_warrior'):['kobold_2','kobold_3','kobold_1','kobold_1'][slot];
    const unit=addEscort(boss,point,kind);
    unit.rankSlot=slot;
    unit.restUntil=run.time+(lord&&rear?3:1.5);
  }
  if(!lord)for(const ally of escortGroup(boss))ally.rushUntil=run.time+5;
}
function rallyEscorts(boss,count,reinforcing=false){
  const capacity=Math.min(count,8-escortGroup(boss).length,mobLimit()-enemies.length);
  let placed=0;
  const a=Math.atan2(hero.y-boss.y,hero.x-boss.x);
  for(let i=0;i<10&&placed<capacity;i++){
    const dir=a+Math.PI+(i%2?1:-1)*Math.ceil(i/2)*.64;
    const radius=reinforcing?164:105;
    const point={x:boss.x+Math.cos(dir)*radius,y:boss.y+Math.sin(dir)*radius};
    if(dist(point,hero)<radius-1||!validDestination(point,run.navigation)||
       !run.navigation.straight(boss,point,footRadius))continue;
    const forced=boss.style.escort?null:eventGuards[run.route][placed%2];
    const unit=addEscort(boss,point,forced);
    if(reinforcing){
      unit.restUntil=run.time+.72;
      ring(point.x,point.y,27,'#ffcd88',.6);
    }
    placed++;
  }
  return placed;
}
function updateEscorts(){
  const boss=run.boss;
  if(!boss?.style||boss.hp<=0||boss.guardUntil>run.time)return;
  const duel=run.duel;
  if(duel&&boss.phase>1&&boss.phase!==duel.helped&&run.time-duel.start<7*(boss.phase-1)&&
     hero.hp>hero.maxHp*.55&&!boss.cast&&threatLoad(run.marks)<run.director.budget){
    duel.helped=boss.phase;
    const room=(run.challenge==='easy'?5:8)-escortGroup(boss).length;
    if(room>0)rallyEscorts(boss,Math.min(2,room),true);
    boss.callAt=run.time+3;
  }
  if(boss.style.formation)return;
  const target=run.challenge==='easy'?5:run.challenge==='hard'?8:7;
  const initial=boss.escortPending>0;
  boss.callAt??=run.time+4*challenge().rest;
  if((initial?boss.rallyAt:boss.callAt)>run.time)return;
  if(!initial&&(boss.cast||boss.chain?.length||threatLoad(run.marks)>=run.director?.budget)){
    boss.callAt=run.time+.45;return;
  }
  const deficit=target-escortGroup(boss).length;
  if(initial){
    boss.rallyAt=run.time+.6;
    const pending=Math.min(deficit,boss.escortPending);
    boss.escortPending=pending>0?pending-rallyEscorts(boss,pending):0;
  }else{
    boss.callAt=run.time+4*challenge().rest;
    if(deficit>0)rallyEscorts(boss,Math.min(2,deficit),true);
  }
}
function clearEscorts(boss){
  for(const unit of escortGroup(boss))unit.hp=0;
  run.marks=run.marks.filter(m=>m.mob!==boss&&m.mob.owner!==boss);
}
function feastTarget(unit){
  const cast=unit.owner?.cast;
  return cast?.art?.shape==='feast'&&cast.targets.includes(unit);
}
function beginFeast(mark){
  const group=escortGroup(mark.mob);
  mark.targets=group.sort((a,b)=>(dist(a,hero)-a.radius)-(dist(b,hero)-b.radius)).slice(0,3);
  if(mark.targets.length)notify('Absorción · Derrota a los Porings marcados',2);
}
function finishFeast(mark){
  const boss=mark.mob;
  boss.feastPower=0;
  for(const unit of mark.targets){
    if(unit.hp<=0)continue;
    unit.hp=0;
    boss.feastPower++;
    ring(unit.x,unit.y,32,'#ffd276',.3);
  }
  if(boss.kind==='mastering'&&boss.feastPower){
    boss.hp=Math.min(boss.maxHp,boss.hp+Math.round(boss.maxHp*.01*boss.feastPower));
  }
}
function summonCourt(boss,zones){
  let capacity=Math.min(3,8-escortGroup(boss).length,mobLimit()-enemies.length);
  for(const z of zones){
    if(capacity<=0)break;
    addEscort(boss,z);
    capacity--;
  }
}
function healByEscort(boss){
  const alive=escortGroup(boss).filter(m=>m.healer&&dist(m,boss)<255);
  if(!alive.length)return;
  for(const m of alive)ring(m.x,m.y,23,'#95ffb3',.3);
  const amount=Math.round(boss.maxHp*.012*Math.min(3,alive.length));
  boss.hp=Math.min(boss.maxHp,boss.hp+amount);
  ring(boss.x,boss.y,65,'#95ffb3',.42);
}

// El lanzamiento queda fijado al iniciar el aviso. No se vuelve a apuntar en vuelo.
function guardianLeap(mob,art,angle,safe){
  const ratio=(art.predict||0)*Math.min(1,fieldPace/(Math.hypot(hero.vx,hero.vy)||1));
  const offset=(art.offset||0)*mob.side;
  const x=hero.x+hero.vx*ratio-Math.sin(angle)*offset;
  const y=hero.y+hero.vy*ratio+Math.cos(angle)*offset;
  const pt={x:fieldX(x),y:fieldY(y)};
  if(!run.navigation||validDestination(pt,run.navigation))return pt;
  return safe(x,y);
}
function guardianLanes(mark,a,x,y){
  const {art,zones,mob}=mark;
  const lane=(x,y,a)=>zones.push({x,y,a,w:art.length,h:art.width});
  if(art.shape==='cross'){
    lane(mob.x,mob.y,a);
    lane(mob.x,mob.y,a+Math.PI/2);
  }else{
    // Pasadas transversales. El picado siguiente cruza las líneas hacia el jugador.
    for(const d of [-116,0,116])lane(x+Math.cos(a)*d,y+Math.sin(a)*d,a+Math.PI/2);
  }
}
function guardianExit(mark){
  const nav=run.navigation;
  if(!nav||!mark.art||!mark.zones.length)return true;
  const {art,zones}=mark;
  if(['fan','wave','summon'].includes(art.shape))return true;
  if(mark.destination&&!nav.walkable(mark.destination.x,mark.destination.y))return false;
  const others=run.marks.filter(m=>m!==mark);
  if(zones.length>1)others.push({mob:mark.mob,zones:zones.slice(1)});
  return jumpExit(hero,zones[0],nav,others,mark.max);
}
function spiralPoint(z,t){
  const angle=z.start+z.spin*t,r=32+z.speed*t;
  return {x:z.cx+r*Math.cos(angle),y:z.cy+r*Math.sin(angle)};
}
