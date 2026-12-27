'use strict';

// Medidas de campo. La velocidad de una build no cambia la geometría del rival.
const fieldPace=123,footRadius=12;
const threatBudget={campo:3,payon:4,morroc:5,geffen:6};
const pilotSpecies=['poring','fabre','lunatic'];
const contactPattern=(shape,windup,recovery,cooldown,damageFactor,half=0)=>({
  shape,windup,active:0,recovery,cooldown,damageFactor,half,range:36,
  maxHits:1,element:'neutral',threatCost:0
});
const fieldRoles={
  poring:{role:'swarm',movement:'pursuit',speed:.75,escortProfile:null,
    basic:contactPattern('contact',.25,.35,1.4,1)},
  fabre:{role:'blocker',movement:'compact',speed:.55,escortProfile:null,
    basic:contactPattern('front',.4,.65,2,1.2,Math.PI/3)},
  lunatic:{role:'interceptor',movement:'intercept',speed:.88,escortProfile:null,
    basic:contactPattern('contact',.30,.60,1.8,1),
    special:{shape:'jump',windup:.75,active:.35,recovery:.9,cooldown:5,damageFactor:1.4,
      range:1.1*fieldPace,radius:.32*fieldPace,predict:.4,element:'neutral',maxHits:1,threatCost:2}}
};
function pilotTramo(state){
  return state.route==='campo'&&state.sector===0;
}
function pilotSpeciesAt(roll){
  return roll<.55?'poring':roll<.80?'fabre':'lunatic';
}
function setupRole(mob,now,random=Math.random){
  const role=fieldRoles[mob.kind];
  mob.combat=role;
  mob.phaseAI='position';
  mob.speed=fieldPace*role.speed*(mob.variant==='swift'?1.12:mob.elite?1.07:1);
  mob.nextHit=now+random();
  mob.canLeap=!!role.special&&random()<.5;
  if(role.movement==='intercept')mob.hopClock=random()*.42;
}

// El desplazamiento corto es locomoción, sin daño. El salto apuntado es un ataque.
function hopSpeed(mob,dt){
  const period=.42,active=.31;
  mob.hopClock=(mob.hopClock+dt)%period;
  const t=Math.min(1,mob.hopClock/active);
  mob.hopHeight=32*t*(1-t);
  return t<1?1.18:0;
}

// El permiso vive en el aviso. Liberarlo no depende de que sobreviva el lanzador
// ni de contabilizar por separado cada ruta de interrupción.
function attackDirector(route){
  return {budget:threatBudget[route],retryAt:0};
}
function roleLive(mark){
  return mark.mob.hp>0&&mark.mob.intent===mark&&(!mark.pattern.threatCost||mark.mob.cast===mark);
}
function classicCost(key){
  return key==='charge'||bossArts[key]?.shape==='jump'?2:1;
}
function threatLoad(marks){
  let used=0,boss=false;
  for(const m of marks){
    if(m.pattern){
      if(roleLive(m))used+=m.pattern.threatCost;
    }else if(m.mob.hp>0&&(m.released||m.mob.cast===m)){
      // Las técnicas clásicas de los encuentros tienen preferencia sobre un salto nuevo.
      if(m.mob.king)boss=true;
      else used+=classicCost(m.key);
    }
  }
  return used+(boss?3:0);
}
function classicPermit(key){
  if(!run.director)return true;
  if(run.boss||run.portal||sectorLength()-sectorTime()<4)return false;
  return threatLoad(run.marks)+classicCost(key)<=run.director.budget;
}
function jumpWindow(director,now,marks,pattern){
  return now>=director.retryAt&&threatLoad(marks)+pattern.threatCost<=director.budget;
}
function tellTime(pattern){
  return Math.max(pattern.windup,(pattern.radius+footRadius)/fieldPace+.25);
}
function leapTarget(mob,unit,pattern){
  const t=pattern.predict*Math.min(1,fieldPace/(Math.hypot(unit.vx,unit.vy)||1));
  const dx=unit.x+unit.vx*t-mob.x,dy=unit.y+unit.vy*t-mob.y;
  const length=Math.hypot(dx,dy);
  if(length<36||length>pattern.range+pattern.radius)return null;
  const k=Math.min(1,pattern.range/length);
  return {x:mob.x+dx*k,y:mob.y+dy*k};
}
// Comprobar trayectos cortos solo al solicitar un salto. Rechazar los que
// cierran un puente o terminan detrás de una orilla, del borde o de un árbol.
function jumpExit(unit,zone,nav,marks,seconds){
  const reach=fieldPace*(seconds-.25);
  const away=Math.atan2(unit.y-zone.y,unit.x-zone.x);
  for(let i=0;i<12;i++){
    const a=away+(i%2?1:-1)*Math.ceil(i/2)*Math.PI/6;
    const dx=Math.cos(a),dy=Math.sin(a);
    for(let r=reach;r>=reach*.5;r-=reach*.5){
      const x=unit.x+r*dx,y=unit.y+r*dy;
      if(x!==fieldX(x)||y!==fieldY(y)||insideThreat(zone,x,y))continue;
      if(!nav.walkable(x,y,footRadius)||!nav.straight(unit,{x,y},footRadius))continue;
      if(marks.some(m=>m.mob.hp>0&&(!m.pattern||roleLive(m))&&
        m.zones.some(z=>blocksExit(z,unit,x,y))))continue;
      return true;
    }
  }
  return false;
}
function blocksExit(z,unit,x,y){
  // Es válido salir de un área que ya nos cubre, pero no volver a entrar en ella.
  let outside=!insideThreat(z,unit.x,unit.y);
  for(let i=1;i<=6;i++){
    if(!insideThreat(z,unit.x+(x-unit.x)*i/6,unit.y+(y-unit.y)*i/6))outside=true;
    else if(outside||i===6)return true;
  }
  return false;
}
function planLeap(mob,pattern){
  const nav=run.navigation,director=run.director;
  if(!nav||!director||run.boss||run.portal||sectorLength()-sectorTime()<1.2)return;
  if(run.time<director.retryAt)return;
  if(!jumpWindow(director,run.time,run.marks,pattern)){
    director.retryAt=run.time+.08;
    return;
  }
  const point=leapTarget(mob,hero,pattern);
  if(!point)return;
  // Desfasar los reintentos de la horda aunque este candidato falle.
  director.retryAt=run.time+.12;
  const zone={...point,r:pattern.radius+footRadius,inner:0};
  if(point.x!==fieldX(point.x)||point.y!==fieldY(point.y)||!nav.walkable(point.x,point.y,footRadius)||
    !nav.straight(mob,point,footRadius)||!jumpExit(hero,zone,nav,run.marks,tellTime(pattern))){
    director.audit?.('blocked');
    return;
  }
  return zone;
}
function beginRoleAttack(mob,pattern,zone){
  const special=pattern.threatCost>0;
  const windup=special?tellTime(pattern):pattern.windup;
  const max=windup+pattern.active;
  const mark={mob,pattern,zones:[zone],age:-max,max,arming:0,hits:0,
    fromX:mob.x,fromY:mob.y,key:special?'intercept':'touch',name:special?'Salto':''};
  mob.phaseAI='windup';
  mob.intent=mark;
  mob.kx=mob.ky=0;
  mob.attack={age:0,windup,duration:max};
  if(special){
    mob.cast=mark;
    mob.nextSkill=run.time+pattern.cooldown;
  }else mob.nextHit=run.time+pattern.cooldown;
  run.marks.push(mark);
  run.director?.audit?.('start',mark);
}
function endRoleAttack(mob,cancelled=false){
  const mark=mob.intent;
  if(!mark)return;
  mob.intent=null;
  if(mob.cast===mark)mob.cast=null;
  mob.attack=null;
  mob.phaseAI='recovery';
  mob.restUntil=run.time+mark.pattern.recovery;
  run.director?.audit?.(cancelled?'cancel':'end',mark);
}
function tickRoleAttack(mob,dt){
  const m=mob.intent,p=m.pattern,z=m.zones[0];
  if(!roleLive(m))return endRoleAttack(mob,true);
  m.age+=dt;
  if(m.age>=-1e-8)m.age=0;
  mob.attack.age=m.max+m.age;
  if(m.age < -p.active-1e-8)return;
  mob.phaseAI='execute';
  if(p.shape==='jump'){
    const t=clamp(1+m.age/p.active,0,1);
    mob.x=m.fromX+(z.x-m.fromX)*t;
    mob.y=m.fromY+(z.y-m.fromY)*t;
  }
  if(m.age<0)return;
  const inside=insideThreat(z)&&(!run.navigation||run.navigation.straight(mob,hero,0));
  if(p.threatCost){
    resolveStep(m,inside);
    ring(z.x,z.y,z.r,'#ffc17d',.2);
  }
  // Cerrar antes de infligir daño. Un contraataque puede matar al atacante.
  endRoleAttack(mob);
  if(inside&&m.hits<p.maxHits){
    m.hits++;
    run.director?.audit?.('impact',m);
    enemyHit(mob,p.damageFactor,false,0,0,p.element);
  }
}
function stepRole(mob,distance,reach,dt){
  if(mob.intent)return tickRoleAttack(mob,dt);
  if(mob.restUntil>run.time)return;
  mob.phaseAI='position';
  const basic=mob.combat.basic;
  mob.face=direction(hero.x-mob.x,hero.y-mob.y);
  if(distance<=reach&&run.time>=mob.nextHit){
    if(run.navigation&&!run.navigation.straight(mob,hero,0))return;
    const a=Math.atan2(hero.y-mob.y,hero.x-mob.x);
    beginRoleAttack(mob,basic,{x:mob.x,y:mob.y,r:reach+footRadius,inner:0,a,half:basic.half});
  }else if(mob.canLeap&&distance>reach&&distance<215&&run.time>=mob.nextSkill){
    const pattern=mob.combat.special;
    const zone=planLeap(mob,pattern);
    if(zone)beginRoleAttack(mob,pattern,zone);
  }
}

// El borde sigue la misma zona que el impacto. La parte interior indica el tiempo.
function drawRoleMark(mark,outline){
  if(!roleLive(mark))return;
  const z=mark.zones[0],jump=!!mark.pattern.threatCost;
  if(z.x+z.r<view.x||z.x-z.r>view.x+view.w||z.y+z.r<view.y||z.y-z.r>view.y+view.h)return;
  const amount=clamp(1+mark.age/mark.max,0,1);
  const a=z.half?z.a-z.half:-Math.PI/2,span=z.half?2*z.half:TAU;
  ctx.save();
  ctx.beginPath();
  ctx.arc(z.x,z.y,z.r,a,a+span);
  if(z.half)ctx.lineTo(z.x,z.y);
  ctx.closePath();
  if(outline){
    ctx.lineWidth=jump?5:3;ctx.strokeStyle='#451521bf';ctx.stroke();
    ctx.lineWidth=jump?2.5:1.4;ctx.strokeStyle=jump?'#ffb646':'#ffd8ac';ctx.stroke();
    ctx.beginPath();
    ctx.arc(z.x,z.y,z.r,a,a+span*amount);
    ctx.strokeStyle='#fffbd6';ctx.lineWidth=jump?3:1.8;ctx.stroke();
    if(jump){
      ctx.beginPath();
      ctx.moveTo(z.x-6,z.y);ctx.lineTo(z.x+6,z.y);
      ctx.moveTo(z.x,z.y-6);ctx.lineTo(z.x,z.y+6);
      ctx.lineWidth=2;ctx.stroke();
    }
    mark.shown=true;
  }else{
    ctx.fillStyle=jump?'#ef462154':'#d8462629';ctx.fill();
    ctx.clip();
    ellipse(z.x,z.y,z.r*amount,z.r*amount,jump?'#ff852883':'#ff533641');
  }
  ctx.restore();
}
function drawRoleOutlines(){
  for(const mark of run.marks)if(mark.pattern)drawRoleMark(mark,true);
}
