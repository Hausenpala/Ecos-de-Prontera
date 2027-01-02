'use strict';

// Rodear solo con camino directo. Al entrar en alcance cerrar la curva para
// atacar, en vez de seguir orbitando. Si hay un obstáculo manda la navegación.
function steerField(mob,distance,reach,ux,uy,speed,dt){
  const movement=mob.combat.movement;
  let lateral=0,forward=1;
  if(mob.model==='skel_archer'&&distance<236){
    forward=distance<146?-.77:0;lateral=mob.side*.28;
  }else if(mob.flank&&distance<410){
    if(mob.kind==='fabre'&&distance>reach+35){
      const lead=Math.min(.48,(distance-reach-35)/fieldPace);
      const x=hero.x-mob.x+hero.vx*lead,y=hero.y-mob.y+hero.vy*lead;
      const length=Math.hypot(x,y);
      if(length>1){ux=x/length;uy=y/length}
    }
    const turn=clamp((distance-reach-4)/70,0,1)*clamp((410-distance)/125,0,1);
    lateral=mob.side*.83*turn;
    forward=Math.sqrt(1-lateral*lateral);
    if(mob.kind==='orc_lady')speed*=1+.19*turn;
    // Una sola elección de lado por aproximación. Recuperar el rumbo al topar.
    if(turn&&run.navigation&&!run.navigation.walkable(mob.x+24*(ux*forward-uy*lateral),
      mob.y+24*(uy*forward+ux*lateral),footRadius)){
      ux=(hero.x-mob.x)/distance;uy=(hero.y-mob.y)/distance;
      forward=1;lateral=0;
    }
  }else if(movement==='serpentine'&&distance>reach+12){
    lateral=mob.side*.64*Math.sin(run.time*5+mob.step*.1);
    forward=Math.sqrt(1-lateral*lateral);
  }else if(movement==='lead'&&distance>reach+10&&distance<266){
    const lead=Math.min(.34,(distance-reach)/fieldPace);
    const x=hero.x-mob.x+hero.vx*lead,y=hero.y-mob.y+hero.vy*lead;
    const length=Math.hypot(x,y)||1;
    ux=x/length;uy=y/length;
  }else if(movement==='sidestep'&&mob.stepUntil>run.time){
    lateral=mob.side;forward=0;
  }else if((movement==='ranged'||movement==='support')&&distance<179&&distance>reach+8&&
    !run.boss&&!run.portal&&mob.nextSkill<=run.time+1.25&&mob.holdUntil>run.time){
    lateral=.35*mob.side;forward=0;
  }
  const vx=(ux*forward-uy*lateral)*speed,vy=(uy*forward+ux*lateral)*speed;
  if(vx||vy)mob.face=direction(vx,vy);
  shiftEnemy(mob,(vx+mob.kx)*dt,(vy+mob.ky)*dt);
}
function validDestination(point,nav){
  return point.x===fieldX(point.x)&&point.y===fieldY(point.y)&&nav.walkable(point.x,point.y,footRadius);
}
function lateralPoint(mob,p,nav){
  const a=Math.atan2(mob.y-hero.y,mob.x-hero.x);
  const radius=p.shape==='ambush'?(mob.kind==='hode'?0:29):124;
  for(const side of [mob.side,-mob.side]){
    const x=hero.x+radius*Math.cos(a+side*1.24),y=hero.y+radius*Math.sin(a+side*1.24);
    const point={x,y};
    if(Math.abs(view.x+view.w/2-x)>view.w/2-18||Math.abs(view.y+view.h/2-y)>view.h/2-32)continue;
    if(validDestination(point,nav)&&nav.straight(hero,point,footRadius)&&nav.straight(mob,point,footRadius))return point;
  }
}
function lineZone(mob,p,nav){
  const from=p.teleport?lateralPoint(mob,p,nav):{x:mob.x,y:mob.y};
  if(!from)return;
  const a=Math.atan2(hero.y-from.y,hero.x-from.x);
  const ux=Math.cos(a),uy=Math.sin(a),length=dist(from,hero)+(p.pass||44);
  const to={x:from.x+ux*length,y:from.y+uy*length};
  if(!validDestination(to,nav)||!nav.straight(from,to,footRadius))return;
  return {x:(from.x+to.x)/2,y:(from.y+to.y)/2,a,w:length,h:2*(p.width+footRadius),from,to};
}
function canReserve(p){
  const d=run.director;
  if(!d||run.portal||run.boss||!hasTimeFor(tellTime(p)+p.active+.15)||
    run.time<d.retryAt||threatLoad(run.marks)+p.threatCost>d.budget)return false;
  if(p.teleport||p.support){
    let count=0;
    for(const m of run.marks)if(m.pattern&&roleLive(m)&&(p.teleport?m.pattern.teleport:m.pattern.support))count++;
    if(count>=2)return false;
  }
  return true;
}
function planFieldAttack(mob,p){
  const nav=run.navigation,d=run.director;
  if(!nav||!d||run.time<d.retryAt)return;
  if(!canReserve(p)){mob.nextSkill=run.time+.22;return}
  d.retryAt=run.time+.11;
  mob.nextSkill=run.time+.52;
  if(p.support){
    const ally=nearbyAlly(mob,p);
    if(!ally)return;
    return {x:mob.x,y:mob.y,r:p.radius,inner:0,ally};
  }
  let z;
  if(p.width)z=lineZone(mob,p,nav);
  else if(p.half){
    if(nav.straight(mob,hero,0))z={x:mob.x,y:mob.y,a:Math.atan2(hero.y-mob.y,hero.x-mob.x),half:p.half,r:p.radius+footRadius,inner:0};
  }
  else{
    const point=p.teleport?lateralPoint(mob,p,nav):{x:hero.x,y:hero.y};
    if(point&&validDestination(point,nav)&&nav.straight(mob,point,footRadius))
      z={...point,r:p.radius+footRadius,inner:0};
  }
  if(z&&jumpExit(hero,z,nav,run.marks,tellTime(p)))return z;
  d.audit?.('blocked');
}
function nearbyAlly(mob,p){
  // Consulta solo al pedir un permiso de apoyo, nunca por cada mob y fotograma.
  let target;
  for(const ally of enemies){
    if(ally===mob||!ally.combat||ally.hp<=0||ally.elite||dist(ally,mob)>p.radius)continue;
    if(p.shape==='aura')return ally;
    if(ally.hp<ally.maxHp&&!(ally.healedUntil>run.time)&&(!target||ally.hp/ally.maxHp<target.hp/target.maxHp))target=ally;
  }
  return target;
}
function supportTick(m){
  const z=m.zones[0];
  if(m.pattern.shape==='heal'){
    const a=z.ally;
    if(a.hp>0&&dist(a,z)<=z.r&&!(a.healedUntil>run.time)){
      a.hp=Math.min(a.maxHp,a.hp+Math.ceil(a.maxHp*.12));
      a.healedUntil=run.time+5;
      ring(a.x,a.y,32,'#89ffb6',.3);
    }
  }else if(!(m.nextPulse>run.time)){
    m.nextPulse=run.time+.25;
    for(const a of enemies)if(a.combat&&a!==m.mob&&a.hp>0&&dist(a,z)<=z.r)a.hasteSource=m;
  }
}
function inAura(mob){
  const aura=mob.hasteSource;
  return aura&&roleLive(aura)&&insideThreat(aura.zones[0],mob.x,mob.y);
}
function fieldImpact(m){
  const p=m.pattern;
  if(m.hits>=p.maxHits)return;
  m.hits++;
  run.director?.audit?.('impact',m);
  const hp=hero.hp;
  enemyHit(m.mob,p.damageFactor,p.element==='water'||p.element==='wind'||p.element==='fire',0,0,p.element,null,p.shape);
  if(hero.hp>=hp)return;
  if(p.venom&&Math.random()<p.venom)poisonHero(2);
  if(p.slow&&!hero.stats.cards.has('eddga'))hero.mildSlow=Math.max(hero.mildSlow||0,p.slow);
}
function moveLine(m,t){
  const z=m.zones[0],p=m.pattern;
  const x=z.from.x+(z.to.x-z.from.x)*t,y=z.from.y+(z.to.y-z.from.y)*t;
  if(p.shape==='dash'){m.mob.x=x;m.mob.y=y}
  const last=m.progress||0;
  m.progress=t;
  if(m.hits)return;
  // Barrer el segmento recorrido este cuadro evita saltarse impactos a pocos FPS.
  const dx=hero.x-z.from.x,dy=hero.y-z.from.y;
  const k=clamp((dx*Math.cos(z.a)+dy*Math.sin(z.a))/z.w,last,t);
  if(insideThreat(z)&&Math.hypot(dx-k*(z.to.x-z.from.x),dy-k*(z.to.y-z.from.y))<=z.h/2){
    resolveStep(m,true);
    fieldImpact(m);
  }
}
function leavePool(mob){
  const p=venomPool;
  if(!mob.combat?.poolChance||Math.random()>=mob.combat.poolChance||!canReserve(p))return;
  const zone={x:mob.x,y:mob.y,r:p.radius+footRadius,inner:0};
  if(!jumpExit(hero,zone,run.navigation,run.marks,tellTime(p)))return;
  const max=tellTime(p);
  const mark={mob,pattern:p,key:'pool',detached:true,zones:[zone],max,age:-max,arming:0,hits:0};
  run.marks.push(mark);
  run.director.audit?.('start',mark);
}
function poolTick(m,dt){
  m.age+=dt;
  if(!roleLive(m))return false;
  if(m.age>=0&&insideThreat(m.zones[0])&&!(run.director.poolHitAt>run.time)&&m.hits<m.pattern.maxHits){
    run.director.poolHitAt=run.time+.87;
    fieldImpact(m);
  }
  return true;
}
// El anillo interior alcanza el radio de daño en el instante de aterrizaje.
function landingCue(z,progress){
  ctx.save();
  ctx.beginPath();ctx.arc(z.x,z.y,z.r,0,TAU);
  ctx.fillStyle='#b5504010';ctx.fill();
  ctx.strokeStyle='#542a35a6';ctx.lineWidth=1;ctx.stroke();
  ctx.beginPath();ctx.arc(z.x,z.y,z.r*clamp(progress,0,1),0,TAU);
  ctx.strokeStyle='#572738a6';ctx.lineWidth=3;ctx.stroke();
  ctx.strokeStyle='#ffbc93d4';ctx.lineWidth=1.6;ctx.stroke();
  ctx.restore();
}
function shooterCue(mob,t,color='#ffe1ad'){
  ctx.save();
  ctx.globalAlpha*=.23+.33*t;
  ctx.beginPath();
  ctx.ellipse(mob.x,mob.y-4,mob.radius+7+t*5,9+t*4,0,0,TAU);
  ctx.strokeStyle=color;ctx.lineWidth=1.6;ctx.stroke();
  ctx.restore();
}
function rushCue(z){
  const w=z.w/2,h=Math.min(16,z.h*.25),tip=Math.min(28,w*.7);
  ctx.save();ctx.translate(z.x,z.y);ctx.rotate(z.a);
  ctx.beginPath();ctx.moveTo(-w,-h*.55);ctx.lineTo(w-tip,-h*.55);
  ctx.lineTo(w-tip,-h);ctx.lineTo(w,0);ctx.lineTo(w-tip,h);
  ctx.lineTo(w-tip,h*.55);ctx.lineTo(-w,h*.55);ctx.closePath();
  ctx.fillStyle='#ce674c35';ctx.fill();
  ctx.lineWidth=2.5;ctx.strokeStyle='#49203377';ctx.stroke();
  ctx.lineWidth=1.2;ctx.strokeStyle='#ffbb91a6';ctx.stroke();
  ctx.restore();
}
function drawLineMark(m,z,outline){
  const p=m.pattern;
  if(p.shape==='dash'){
    if(!outline)rushCue(z);
  }else if(outline){
    if(m.progress==null)shooterCue(m.mob,(m.max+m.age)/p.windup,p.color);
    else{
      const x=z.from.x+(z.to.x-z.from.x)*m.progress,y=z.from.y+(z.to.y-z.from.y)*m.progress;
      if(isArcher(m.mob))drawArrow(x,y,z.a);
      else if(m.mob.kind==='roda_frog'||m.mob.kind==='poison_toad'||p.element==='water')spellTile(18,x,y,25,25);
      else{
      ellipse(x,y,p.width,p.width,p.color);
      ellipse(x-2,y-2,p.width*.42,p.width*.42,'#fffbd9');
      }
    }
  }
  if(outline)m.shown=true;
}
