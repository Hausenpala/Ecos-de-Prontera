'use strict';

// Medidas de campo. La velocidad de una build no cambia la geometría del rival.
const fieldPace=123,footRadius=12;
const threatBudget=pressure.threat;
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
  vadon:profileRole('blocker','compact',.56,front(.39,1.24),null,{brace:true}),
  hydra:profileRole('artillery','stationary',0,bite(),specialAttack('shot',285,.68,1,.6,3.2,.95,{width:9,color:'#87ceff',element:'water'})),
  kukre:profileRole('swarm','flank',.88,bite(.21,.83)),
  marina:profileRole('control','ranged',.51,bite(),specialAttack('web',174,.95,0,.78,6,.82,{radius:42,slow:1.5,element:'water'})),
  plankton:profileRole('swarm','pursuit',.61,bite(.3,.88)),
  cornutus:profileRole('blocker','compact',.44,front(.48,1.38,2,.8),specialAttack('quake',108,.94,0,.8,7,1.18,{radius:54,element:'water'}),{brace:true}),
  obeaune:profileRole('artillery','ranged',.70,bite(),specialAttack('shot',275,.71,.92,.58,4.7,1.12,{width:12,color:'#acf',element:'water'})),
  marse:profileRole('control','flank',.74,bite(),specialAttack('cone',126,.92,0,.75,5.8,1.14,{radius:121,half:.8,element:'water',slow:1})),
  merman:profileRole('charger','lead',.91,front(.33),specialAttack('dash',227,.74,.4,.8,5,1.33,{width:18,pass:48,element:'water'})),
  farmiliar:profileRole('harrier','sidestep',.95,bite(.22,.9)),
  skeleton:profileRole('swarm','pursuit',.67,front(.32,1.05)),
  skel_archer:profileRole('artillery','ranged',.64,bite(),specialAttack('shot',302,.73,.74,.74,5,1.11,{width:8,color:'#ffda86'})),
  skel_soldier:profileRole('blocker','compact',.62,front(.36,1.27),null,{brace:true}),
  drainliar:profileRole('harrier','flank',.97,bite(.23),specialAttack('dash',194,.74,.34,.65,5.5,1.12,{width:13,pass:48,threatCost:2})),
  eggyra:profileRole('ambush','flank',.71,bite(),specialAttack('ambush',166,1,0,.84,6,1.23,{radius:44,teleport:true,element:'ghost'})),
  munak:profileRole('control','pursuit',.68,front(.34),specialAttack('cone',112,1,0,.78,6,1.15,{radius:108,half:.75,slow:1.1})),
  bon_gun:profileRole('charger','lead',.76,front(),specialAttack('dash',190,.78,.43,.86,6.4,1.32,{threatCost:2,width:16,pass:37})),
  nine_tail:profileRole('harrier','sidestep',1.02,bite(.22),specialAttack('ambush',196,.96,0,.8,6,1.22,{radius:43,teleport:true,element:'fire'})),
  skeleton_general:profileRole('vanguard','compact',.68,front(.48,1.3),specialAttack('cone',141,1.15,0,.9,6.3,1.33,{radius:134,half:.84})),
  am_mut:profileRole('harrier','flank',.89,bite(.24,.91),specialAttack('dash',185,.75,.36,.8,5.9,1.16,{width:13,pass:38,threatCost:2})),
  gajomart:profileRole('artillery','ranged',.76,bite(),specialAttack('shot',245,.83,.96,.7,5.3,1.04,{width:11,color:'#ff864a',element:'fire'})),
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
  poison_spore:profileRole('control','pursuit',.57,bite(),null,{poolChance:.32}),
  elder_wilow:profileRole('artillery','ranged',.47,front(),specialAttack('fireBolt',240,.92,0,.66,5.6,1.23,
    {radius:41,element:'fire'})),
  savage:profileRole('charger','pursuit',.77,front(),specialAttack('dash',209,.82,.47,.88,6,1.35,
    {threatCost:2,width:19,pass:42})),
  bigfoot:profileRole('blocker','compact',.49,front(.42,1.4,2,.8),null,{brace:true}),
  wolf:profileRole('interceptor','lead',.96,bite(.24,1.18,1.5)),
  drops:profileRole('swarm','pursuit',.76,bite(.22)),
  andre:profileRole('infantry','compact',.68,bite(.24)),
  piere:profileRole('skirmisher','flank',.81,front(.27,1.1)),
  deniro:profileRole('vanguard','compact',.59,front(.35,1.31,1.9)),
  vitata:profileRole('support','support',.69,bite(),specialAttack('heal',232,.68,0,.65,7,0,
    {support:true,radius:155,maxHits:0})),
  ant_egg:profileRole('nest','stationary',0,bite(),specialAttack('hatch',204,1.55,0,0,4,0,
    {support:true,radius:40,maxHits:0})),
  golem:profileRole('blocker','compact',.42,front(.51,1.4,2,.8),
    specialAttack('quake',126,.93,0,.83,6,1.26,{radius:60,element:'earth'}),{brace:true}),
  desert_wolf:profileRole('interceptor','lead',.95,bite(.23,1.14),
    specialAttack('jump',165,.82,.3,.8,5,1.4,{radius:45,predict:.4,threatCost:2})),
  frilldora:profileRole('ambush','flank',.73,bite(),specialAttack('ambush',174,1.08,0,.75,6,1.3,
    {radius:40,teleport:true})),
  metaller:profileRole('harasser','ranged',.7,bite(),specialAttack('shot',191,.55,.68,.5,5,1.1,
    {element:'wind',width:13,color:'#c1efaa'})),
  side_winder:profileRole('precision','serpentine',.89,front(.28,1.14),specialAttack('dash',178,.73,.35,.8,5,1.23,
    {threatCost:2,width:12,pass:32,element:'poison',venom:.24})),
  mummy:profileRole('blocker','compact',.48,front(.41,1.38,2,.75)),
  verit:profileRole('pursuer','lead',.91,bite(.26,1.15,1.4,.48)),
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

  kobold_2:profileRole('infantry','compact',.65,{...front(.39,1.4,2,.68),half:1.44}),
  kobold_3:profileRole('skirmisher','flank',.9,{...front(.26,.87,1.9,.29),follow:front(.23,.75,1.7,.72)}),
  kobold_archer:profileRole('artillery','ranged',.68,bite(),specialAttack('shot',291,.72,.59,.63,4.7,1.2,
    {width:8,color:'#ffc887'})),
  orc_skeleton:profileRole('blocker','compact',.52,front(.4,1.33,1.9,.74)),
  steel_chonchon:profileRole('harrier','sidestep',.89,bite(.24),specialAttack('dash',190,.69,.38,.72,5,1.13,
    {threatCost:2,width:12,pass:62})),
  argos:profileRole('control','ranged',.67,bite(),specialAttack('web',202,.89,0,.75,6,.79,
    {radius:51,slow:1.8})),
  argiope:profileRole('control','compact',.54,front(.35),specialAttack('cone',120,1.29,0,.8,6,1.19,
    {radius:115,half:.76,element:'poison',venom:.48})),
  poison_toad:profileRole('harrier','sidestep',.8,bite(),specialAttack('shot',221,.8,.89,.66,5.3,1.04,
    {width:13,color:'#d2aaf5',element:'poison',venom:.42})),
  hunter_fly:profileRole('interceptor','flank',1,bite(.22),specialAttack('dash',227,.69,.3,.92,5.2,1.32,
    {threatCost:2,width:14,pass:43})),
  ghoul:profileRole('pursuer','lead',.77,{...front(.31,1.34,1.8,.86),venom:.16}),
  nightmare:profileRole('ambush','flank',.88,front(.29),specialAttack('dash',248,1.08,.46,.92,6,1.41,
    {threatCost:2,width:19,pass:49,element:'ghost'})),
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
function setupRole(mob,now,random=Math.random,kind=mob.kind){
  const role=fieldRoles[kind];
  mob.combat=role;
  mob.phaseAI='position';
  mob.speed=fieldPace*role.speed*(mob.variant==='swift'?1.12:mob.elite?1.07:1);
  mob.nextHit=now+random();
  mob.holdUntil=0;
  mob.side=random()<.5?-1:1;
  mob.flank=role.movement==='flank'||mob.kind==='wolf'&&random()<1/3;
  mob.canLeap=role.special?.shape==='jump'&&(mob.kind==='desert_wolf'||random()<.5);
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
  if(run.boss||run.portal||!hasTimeFor(4))return false;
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
  if(!nav||!director||run.boss||run.portal||!hasTimeFor(1.2))return;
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
  if(zone?.w&&pattern.shape==='shot'&&isArcher(mob))
    pattern={...pattern,active:zone.w/330};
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
    mob.nextSkill=run.time+pattern.cooldown*challenge().rest*(mob.volley?.85:1);
    if(mob.combat.alternate)mob.alternate=!mob.alternate;
    if(zone.from&&!pattern.teleport)mob.face=direction(zone.to.x-zone.from.x,zone.to.y-zone.from.y);
  }else mob.nextHit=run.time+pattern.cooldown*(inAura(mob)||mob.rushUntil>run.time?.8:1);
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
  if(!cancelled&&mark.pattern.follow){
    mob.followUntil=mob.restUntil+.32;
    mob.nextHit=mob.restUntil;
  }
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
  if(p.shape==='hatch'){
    endRoleAttack(mob);
    mob.hp=0;
    const ant=spawn(0,0,0,'andre',mob);
    ant.nextHit=run.time+.55;
    ring(mob.x,mob.y,36,'#ffd594',.3);
    return;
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
    if(p.shape==='fireBolt')effects.push({type:'fire',x:z.x,y:z.y,radius:z.r,life:.32,max:.32});
    else if(p.shape!=='jump')ring(z.x,z.y,z.r,'#ffc17d',.2);
  }
  // Cerrar antes de infligir daño. Un contraataque puede matar al atacante.
  endRoleAttack(mob);
  if(inside)fieldImpact(m);
}
function stepRole(mob,distance,reach,dt){
  if(mob.intent)return tickRoleAttack(mob,dt);
  if(mob.restUntil>run.time)return;
  mob.phaseAI='position';
  const basic=mob.followUntil>run.time?mob.combat.basic.follow:mob.combat.basic;
  mob.face=direction(hero.x-mob.x,hero.y-mob.y);
  if(mob.combat.movement==='stationary'&&mob.combat.special.shape==='hatch'){
    const p=mob.combat.special;
    if(distance<=p.range&&run.time>=mob.nextSkill&&canReserve(p))
      beginRoleAttack(mob,p,{x:mob.x,y:mob.y,r:p.radius,inner:0});
    return;
  }
  if(distance<=reach&&run.time>=mob.nextHit){
    if(run.navigation&&!run.navigation.straight(mob,hero,0))return;
    const a=Math.atan2(hero.y-mob.y,hero.x-mob.x);
    mob.followUntil=0;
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
  const support=p.support,pool=p.shape==='pool';
  const tint=support?'#7befae':pool?'#d1a4ff':'#ffa675';
  if(z.x+z.r<view.x||z.x-z.r>view.x+view.w||z.y+z.r<view.y||z.y-z.r>view.y+view.h)return;
  const amount=clamp((mark.max+mark.age)/(mark.max-p.active*(mark.detached?0:1)),0,1);
  if(jump){
    if(outline){landingCue(z,(mark.max+mark.age)/mark.max);mark.shown=true}
    return;
  }
  ctx.save();
  const pulse=.5+.5*Math.sin((mark.age+mark.max)*5);
  ctx.beginPath();
  if(z.half){
    ctx.moveTo(z.x,z.y);ctx.arc(z.x,z.y,z.r,z.a-z.half,z.a+z.half);ctx.closePath();
    ctx.clip();
  }else ctx.arc(z.x,z.y,z.r,0,TAU);
  if(outline){
    ctx.globalAlpha*=support?.18+.1*pulse:.47+.1*pulse;
    ctx.lineWidth=2.2;ctx.strokeStyle='#482239';ctx.stroke();
    ctx.lineWidth=1;ctx.strokeStyle=tint;ctx.stroke();mark.shown=true;
  }else{
    ctx.globalAlpha*=.055+.065*pulse;
    ctx.fillStyle=tint;ctx.fill();
    ellipse(z.x,z.y,z.r*(.65+.35*pulse)*amount,z.r*(.65+.35*pulse)*amount,tint);
  }
  ctx.restore();
}
function drawRoleOutlines(){
  for(const mark of run.marks){
    if(mark.pattern)drawRoleMark(mark,true);
    else if(mark.art?.shape==='jump'&&mark.mob.cast===mark&&mark.mob.hp>0){
      landingCue(mark.zones[0],1+mark.age/mark.max);
      mark.shown=true;
    }
  }
}
