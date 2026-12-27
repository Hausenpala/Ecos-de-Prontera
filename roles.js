'use strict';

// Medidas de campo. La velocidad de una build no cambia la geometría del rival.
const fieldPace=123,footRadius=12;
const threatBudget={campo:3,payon:4,morroc:5,geffen:6};
const contactPattern=(shape,windup,recovery,cooldown,damageFactor,half=0)=>({
  shape,windup,active:0,recovery,cooldown,damageFactor,half,range:36,
  maxHits:1,element:'neutral',threatCost:0
});
const bite=(windup=.25,power=1,delay=1.4,rest=.35)=>contactPattern('contact',windup,rest,delay,power);
const front=(windup=.32,power=1.2,delay=1.8,rest=.55)=>contactPattern('front',windup,rest,delay,power,Math.PI/3);
const specialAttack=(shape,range,windup,active,recovery,cooldown,damageFactor,options={})=>({
  shape,range,windup,active,recovery,cooldown,damageFactor,maxHits:1,element:'neutral',threatCost:1,...options
});
const profileRole=(role,movement,speed,basic,special=null,extra={})=>({
  role,movement,speed,basic,special,escortProfile:null,...extra
});
const fieldRoles={
  poring:profileRole('swarm','pursuit',.75,bite()),
  fabre:profileRole('blocker','flank',.65,front(.28,1.2,1.8,.55)),
  lunatic:profileRole('interceptor','intercept',.88,bite(.30,1,1.8,.60),
    specialAttack('jump',1.1*fieldPace,.71,.28,.9,5,1.4,{radius:.32*fieldPace,predict:.4,threatCost:2})),
  roda_frog:profileRole('harasser','ranged',.57,bite(),specialAttack('shot',249,.61,1.18,.52,5,1.1,
    {element:'water',width:12,color:'#86dbff'})),
  rocker:profileRole('support','support',.62,bite(),specialAttack('aura',245,.48,2.4,.4,8,0,
    {support:true,radius:158,maxHits:0})),
  hornet:profileRole('precision','pursuit',.91,bite(.22),specialAttack('dash',196,.68,.38,.78,5.6,1.3,
    {threatCost:2,width:12,pass:61})),
  creamy:profileRole('evasive','ranged',.78,bite(),specialAttack('blinkShot',224,1.06,.84,.95,6,1.15,
    {element:'wind',width:10,color:'#c5ff96',teleport:true})),
  poporing:profileRole('control','pursuit',.64,bite(),null,{poolChance:.3}),

  wilow:profileRole('blocker','compact',.48,front(.3,1.1)),
  zombie:profileRole('swarm','pursuit',.43,{...front(.33,1,1.6),venom:.18}),
  spore:profileRole('control','pursuit',.55,bite(),specialAttack('cloud',165,.8,0,.58,6,.75,
    {radius:43,slow:1,element:'water'})),
  smokie:profileRole('ambush','flank',.71,bite(),specialAttack('ambush',184,1.04,0,.84,6,1.24,
    {radius:37,teleport:true})),
  yoyo:profileRole('support','support',.77,bite(.23),specialAttack('heal',248,.62,0,.6,7,0,
    {support:true,radius:158,maxHits:0})),
  wolf:profileRole('interceptor','lead',.96,bite(.24,1.18,1.5)),
  picky:profileRole('swarm','pursuit',.8,bite(.21)),
  desert_wolf_b:profileRole('pursuer','lead',.93,bite(.29,1.14,1.6)),
  muka:profileRole('blocker','compact',.51,front(.31)),
  scorpion:profileRole('precision','pursuit',.77,{...front(.31,1.06),element:'poison'}),
  pecopeco:profileRole('charger','pursuit',.86,bite(),specialAttack('dash',215,.79,.46,.92,6,1.4,
    {threatCost:2,width:18,pass:48})),
  hode:profileRole('ambush','pursuit',.57,bite(),specialAttack('ambush',182,1.1,0,.87,6,1.32,
    {radius:43,element:'earth',teleport:true})),
  sand_man:profileRole('control','compact',.59,front(.32),specialAttack('cloud',189,.84,0,.7,6,1,
    {radius:51,slow:1.4,element:'earth'})),

  orc_baby:profileRole('swarm','pursuit',.81,bite(.22)),
  ork_warrior:profileRole('infantry','pursuit',.78,front(.3)),
  orc_zombie:profileRole('blocker','compact',.47,front(.41,1.4,2,.8)),
  orc_lady:profileRole('interceptor','flank',.98,front(.25,1.13,1.5)),
  kobold_1:profileRole('skirmisher','sidestep',.84,front(.27,1.1,1.5,.48)),
  orc_archer:profileRole('artillery','ranged',.65,bite(),specialAttack('shot',282,.69,.65,.6,4.8,1.15,
    {width:8,color:'#ffe194'}),{alternate:specialAttack('rain',243,.91,0,.6,5.5,1.26,{radius:53})}),
  high_orc:profileRole('vanguard','pursuit',.76,front(.34,1.27),specialAttack('dash',208,.86,.44,.9,6.4,1.43,
    {threatCost:2,width:22,pass:33}))
};
const venomPool=specialAttack('pool',0,.83,2.1,0,0,.68,{radius:45,element:'poison',maxHits:3});
function setupRole(mob,now,random=Math.random){
  const role=fieldRoles[mob.kind];
  mob.combat=role;
  mob.phaseAI='position';
  mob.speed=fieldPace*role.speed*(mob.variant==='swift'?1.12:mob.elite?1.07:1);
  mob.nextHit=now+random();
  mob.holdUntil=0;
  mob.side=random()<.5?-1:1;
  mob.flank=role.movement==='flank'||mob.kind==='wolf'&&random()<1/3;
  mob.canLeap=role.special?.shape==='jump'&&random()<.5;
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
  if(mark.detached)return mark.age<mark.pattern.active;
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
  if(pattern.support)return pattern.windup;
  return Math.max(pattern.windup,((pattern.radius||pattern.width)+footRadius)/fieldPace+.25);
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
      if(marks.some(m=>(m.pattern?roleLive(m)&&!m.pattern.support:m.mob.hp>0)&&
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
    fromX:mob.x,fromY:mob.y,key:special?pattern.shape:'touch',name:pattern.shape==='jump'?'Salto':''};
  mob.phaseAI='windup';
  mob.intent=mark;
  mob.kx=mob.ky=0;
  mob.attack={age:0,windup,duration:max};
  if(special){
    mob.cast=mark;
    mob.nextSkill=run.time+pattern.cooldown;
    if(mob.combat.alternate)mob.alternate=!mob.alternate;
    if(zone.from&&!pattern.teleport)mob.face=direction(zone.to.x-zone.from.x,zone.to.y-zone.from.y);
  }else mob.nextHit=run.time+pattern.cooldown*(inAura(mob)?.8:1);
  run.marks.push(mark);
  run.director?.audit?.('start',mark);
}
function endRoleAttack(mob,cancelled=false){
  const mark=mob.intent;
  if(!mark)return;
  if(mark.pattern.shape==='aura'){
    for(const ally of enemies)if(ally.hasteSource===mark)ally.hasteSource=null;
  }
  mob.intent=null;
  if(mob.cast===mark)mob.cast=null;
  mob.attack=null;
  mob.phaseAI='recovery';
  mob.restUntil=run.time+mark.pattern.recovery;
  if(!cancelled&&mob.combat.movement==='sidestep'){
    mob.stepUntil=mob.restUntil+.34;
    mob.side*=-1;
  }
  run.director?.audit?.(cancelled?'cancel':'end',mark);
}
function tickRoleAttack(mob,dt){
  const m=mob.intent,p=m.pattern,z=m.zones[0];
  if(!roleLive(m))return endRoleAttack(mob,true);
  m.age+=dt;
  if(m.age>=-1e-8)m.age=0;
  mob.attack.age=m.max+m.age;
  if(p.teleport&&!m.moved&&m.age>=-p.active-.36){
    const point=z.from||z;
    mob.x=point.x;mob.y=point.y;m.moved=true;
    mob.face=direction(hero.x-mob.x,hero.y-mob.y);
  }
  if(m.age < -p.active-1e-8)return;
  mob.phaseAI='execute';
  if(p.shape==='jump'){
    const t=clamp(1+m.age/p.active,0,1);
    mob.x=m.fromX+(z.x-m.fromX)*t;
    mob.y=m.fromY+(z.y-m.fromY)*t;
  }
  if(p.support)supportTick(m);
  if(p.width)moveLine(m,clamp(1+m.age/p.active,0,1));
  if(mob.intent!==m||m.age<0)return;
  if(p.width||p.support){
    if(p.width)resolveStep(m,!!m.hits);
    endRoleAttack(mob);
    return;
  }
  const inside=insideThreat(z)&&(!run.navigation||run.navigation.straight(mob,hero,0));
  if(p.threatCost){
    resolveStep(m,inside);
    if(p.shape!=='jump')ring(z.x,z.y,z.r,'#ffc17d',.2);
  }
  // Cerrar antes de infligir daño. Un contraataque puede matar al atacante.
  endRoleAttack(mob);
  if(inside)fieldImpact(m);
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
  }else if(distance>reach){
    const p=mob.alternate?mob.combat.alternate:mob.combat.special;
    if(!p||distance>p.range+(p.shape==='jump'?p.radius:0)||run.time<mob.nextSkill)return;
    if(p.shape==='jump'&&!mob.canLeap)return;
    const zone=p.shape==='jump'?planLeap(mob,p):planFieldAttack(mob,p);
    if(zone)beginRoleAttack(mob,p,zone);
    else if(!(mob.holdUntil>run.time-1.5))mob.holdUntil=run.time+.54;
  }
}

// El borde sigue la misma zona que el impacto. La parte interior indica el tiempo.
function drawRoleMark(mark,outline){
  // Los básicos se leen en el sprite. Su alcance y su reloj siguen en la marca.
  if(!mark.pattern.threatCost||!roleLive(mark))return;
  const z=mark.zones[0],p=mark.pattern,jump=p.shape==='jump';
  if(p.width)return drawLineMark(mark,z,outline);
  const support=p.support,pool=p.shape==='pool',special=p.threatCost>0;
  const tint=support?'#7befae':pool?'#c4a2f2':jump?'#ffc581':special?'#ffac76':'#ffd8ac';
  if(z.x+z.r<view.x||z.x-z.r>view.x+view.w||z.y+z.r<view.y||z.y-z.r>view.y+view.h)return;
  const amount=clamp((mark.max+mark.age)/(mark.max-p.active*(mark.detached?0:1)),0,1);
  const a=z.half?z.a-z.half:-Math.PI/2,span=z.half?2*z.half:TAU;
  ctx.save();
  ctx.beginPath();
  ctx.arc(z.x,z.y,z.r,a,a+span);
  if(z.half)ctx.lineTo(z.x,z.y);
  ctx.closePath();
  if(support||pool||p.shape==='cloud'){
    const pulse=.5+.5*Math.sin((mark.age+mark.max)*5);
    if(outline){
      ctx.globalAlpha*=.12+.09*pulse;
      ctx.strokeStyle=tint;ctx.lineWidth=1;ctx.stroke();mark.shown=true;
    }else{
      ctx.globalAlpha*=.055+.065*pulse;
      ctx.fillStyle=tint;ctx.fill();
      ellipse(z.x,z.y,z.r*(.65+.35*pulse)*amount,z.r*(.65+.35*pulse)*amount,tint);
    }
    ctx.restore();return;
  }
  if(outline){
    if(jump)ctx.globalAlpha*=.73;
    ctx.lineWidth=3;ctx.strokeStyle='#451521a0';ctx.stroke();
    ctx.lineWidth=jump?1.6:1.4;ctx.strokeStyle=tint;ctx.stroke();
    ctx.beginPath();
    ctx.arc(z.x,z.y,z.r,a,a+span*amount);
    ctx.strokeStyle=support||pool?tint:'#fffbd6';ctx.lineWidth=1.8;ctx.stroke();
    if(jump){
      ctx.beginPath();
      ctx.moveTo(z.x-6,z.y);ctx.lineTo(z.x+6,z.y);
      ctx.moveTo(z.x,z.y-6);ctx.lineTo(z.x,z.y+6);
      ctx.lineWidth=2;ctx.stroke();
    }
    mark.shown=true;
  }else{
    ctx.fillStyle=support?'#68d9990e':pool?'#9936bc30':jump?'#ef462119':'#d8462629';ctx.fill();
    ctx.clip();
    ellipse(z.x,z.y,z.r*amount,z.r*amount,support?'#7befae12':pool?'#ac64dc45':jump?'#ff852831':'#ff533641');
  }
  ctx.restore();
}
function drawRoleOutlines(){
  for(const mark of run.marks)if(mark.pattern)drawRoleMark(mark,true);
}
