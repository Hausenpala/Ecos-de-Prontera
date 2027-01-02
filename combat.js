'use strict';
const impactRules={push:.25,threshold:-.15,refund:.5,retry:.65,stumble:.14,slow:.48,guard:.62,contact:.16,
  orbit:{radius:80,omega:1.85,width:23,period:1.15,duration:5}};
function cancelCharge(reason='interrupt'){
  const c=hero.cast;
  if(!c)return;
  hero.cast=null;
  if(c.paid==null)return;
  const interrupted=reason==='interrupt';
  hero.sp=Math.min(hero.maxSp,hero.sp+c.paid*(interrupted?impactRules.refund:1));
  hero.skillReady[c.skill.id]=run.time+(interrupted?impactRules.retry:.18);
  if(interrupted)floatText('Interrumpido',hero.x,hero.y-112,'#ffce9c',15);
}
function chargeSkill(skill,target,duration,cost){
  if(hero.cast||cost>hero.sp||cost<0||!target)return false;
  hero.sp-=cost;
  hero.cast={skill,target,max:duration,left:duration,p:0,paid:cost};
  return true;
}
function receiveImpact(){
  const cfg=impactRules,c=hero.cast;
  if(!(hero.buffs?.sm_endure>run.time)&&!(hero.stumbleGuard>run.time)){
    hero.stumbleUntil=run.time+cfg.stumble;
    hero.stumbleGuard=run.time+cfg.guard;
  }
  if(!c?.max)return;
  const resistance=clamp((hero.skills?.sm_moving||0)*.18*(hero.moving?1:.5),0,1);
  c.p=(c.p??1-c.left/c.max)-cfg.push*(1-resistance);
  c.left=(1-c.p)*c.max;
  if(c.p<cfg.threshold)cancelCharge();
}
function drawCharge(c){
  if(!c?.skill?.tags?.projectile||!c.target||c.target===hero)return;
  const p=clamp(c.p??1-c.left/c.max,0,1);
  if(!p)return;
  ctx.save();ctx.translate(hero.x,hero.y-18);
  ctx.rotate(Math.atan2(c.target.y-hero.y,c.target.x-hero.x));
  ctx.globalAlpha=.72;ctx.translate(25,0);
  ctx.scale(p,1);
  if(c.skill.id==='mo_finger')spellTile(54,0,0,24);
  else drawArrow(0,0,0);
  ctx.restore();
}
function minimumMet(s){
  const n=hero.skillMinimum?.[s.id]||0;
  if(!n)return true;
  let count=0;
  const r=school.range(s);
  for(const m of enemies)if(m.hp>0&&(!m.hunt||m.hunt===run.branch)&&dist(hero,m)<=r+m.radius&&++count>=n)return true;
  return false;
}
function priorityList(){
  return (profile.skillOrder??={})[jobs[hero.job].family]??=[];
}
function reorderSkills(id,to){
  const order=hero.autoSkills.slice(),from=order.indexOf(id),at=order.indexOf(to);
  if(from<0||at<0||at===from)return;
  order.splice(at,0,...order.splice(from,1));
  const saved=priorityList();
  saved.splice(0,saved.length,...order,...saved.filter(k=>!order.includes(k)));
  syncSkills();saveInventory();updateCharacter();
}
function bindPriorities(bar){
  if(bar.dataset.priorities)return;
  bar.dataset.priorities='1';
  let drag=null;
  bar.addEventListener('dragstart',e=>{
    const b=e.target.closest('[data-auto]');if(!b)return;
    drag=b.dataset.auto;e.dataTransfer.setData('text/plain',drag);
  });
  bar.addEventListener('dragover',e=>{if(drag)e.preventDefault()});
  bar.addEventListener('drop',e=>{
    if(!drag)return;
    e.preventDefault();reorderSkills(drag,e.target.closest('[data-auto]')?.dataset.auto);drag=null;
  });
  bar.addEventListener('dragend',()=>drag=null);
}
function startOrbit(cast,damage){
  hero.orbit={start:run.time,end:run.time+impactRules.orbit.duration,next:new WeakMap(),damage,cast};
}
function orbitPosition(o){
  const cfg=impactRules.orbit,a=(run.time-o.start)*cfg.omega;
  o.x=hero.x+Math.cos(a)*cfg.radius;o.y=hero.y+Math.sin(a)*cfg.radius;
}
function tickOrbit(hit){
  const o=hero.orbit;if(!o)return;
  if(o.end<=run.time){hero.orbit=null;return}
  orbitPosition(o);
  for(const m of enemies){
    if(m.hp<=0||o.next.get(m)>run.time||dist(o,m)>m.radius+impactRules.orbit.width)continue;
    o.next.set(m,run.time+impactRules.orbit.period);m.hidden=false;m.exposedUntil=run.time+2;
    hit(m,o);
  }
}
function drawOrbit(){
  const o=hero.orbit;if(!o||o.end<=run.time)return;
  orbitPosition(o);spellTile(15,o.x,o.y-12,42,42);
}


function specializeElite(m){
  if(m.specialty||m.king||m.summoned||m.hunt||m.event||!m.speed)return;
  const shot=m.combat?.special?.shape;
  if(['shot','projectile','fan','line'].includes(shot)){
    m.specialty='Tirador';m.volley=true;
  }else if(m.def>=15||m.combat?.movement==='compact'){
    m.specialty='Bastión';m.def=Math.min(75,m.def+8);m.speed*=.91;
  }else{
    m.specialty='Acechador';m.flankSign=m.side||1;m.intercept=true;
  }
}
function promoteElite(m){
  if(m.elite)return;
  m.elite=true;m.variant='';m.hp=m.maxHp=Math.round(m.maxHp*1.65);
  m.scale*=1.18;m.speed*=1.05;m.radius*=1.1;
}

const poisonRules={period:1,turns:3,cap:5,heroCap:3};
function poisonHero(seconds){
  const duration=seconds*clamp(1-(hero.stats.traits?.poisonRes||0)/100,0,1);
  if(duration<=0)return;
  if(!(hero.poison>0)){hero.poisonTick=1;hero.poisonStacks=0}
  hero.poisonStacks=Math.min(poisonRules.heroCap,(hero.poisonStacks||0)+1);
  hero.poison=Math.max(hero.poison||0,duration);
}
function tickPoisonHero(dt){
  if(!(hero.poison>0))return;
  hero.poisonTick-=Math.min(dt,hero.poison);
  hero.poison=Math.max(0,hero.poison-dt);
  while(hero.poisonTick<=1e-8){
    hero.poisonTick+=poisonRules.period;
    const damage=Math.min(hero.hp-1,1+(hero.poisonStacks||1));
    if(damage>0){hero.hp-=damage;floatText('−'+damage,hero.x,hero.y-57,'#e39bff',16)}
  }
  if(!hero.poison)hero.poisonStacks=0;
}
const poisons={tf_invenom:58,as_venomdust:32,as_venomknife:86};
function venomHit(m,skill){
  const id=skill?hero.damageCast?.id:hero.buffs.asc_edp>run.time?'asc_edp':hero.buffs.as_enchantpoison>run.time?'as_enchantpoison':'';
  if(poisons[id])gearPoison(m,poisons[id]+8*(hero.skills[id]||1),id);
  else if(!skill&&id&&!(m.nextVenom>run.time)){
    gearPoison(m,id==='asc_edp'?60:36,id);m.nextVenom=run.time+.7;
  }
}
const weaponSizes={dagger:[1.06,1,.92],twoHandSword:[.94,1,1.07],spear:[.93,1,1.08],bow:[1.04,1,.96],katar:[1,1.05,.97],axe:[.94,1,1.07]};
const raceRate={holy:{Undead:1.07,Demon:1.05}};
function matchup(m,magic,element){
  const row=roMonsters[m.kind];if(!row)return 1;
  const size=row.size==='Small'?0:row.size==='Large'?2:1;
  return (magic?1:weaponSizes[hero.stats.weaponType]?.[size]??1)*(raceRate[element]?.[row.race]||1)*
    (m.frozenUntil>run.time&&element==='wind'?1.12:m.stoneUntil>run.time&&element==='fire'?1.12:1);
}
const courtRules={
  king:{radius:230,color:'#ff94dc',pace:1.18,count:3,period:13},
  eddga:{radius:260,color:'#ffc17a',power:1.16,count:2,period:12},
  phreeoni:{radius:248,color:'#efdf86',guard:.82,count:3,period:14},
  maya:{radius:270,color:'#efdf86',guard:.82,count:4,period:14},
  orc_lord:{radius:265,color:'#ff967d',power:1.12,pace:1.1,count:3,period:12}
};
// Empuje común a ambos dominios de gravedad. La navegación conserva paredes y agua.
function gravityPull(unit,center,step){
  if(unit.king||unit.huntLeader||unit.endureUntil>run.time||unit!==hero&&unit.speed===0)return;
  const d=dist(unit,center);
  if(d<=1||d>center.r)return;
  const scale=Math.min(step,d)/d;
  const dx=(center.x-unit.x)*scale,dy=(center.y-unit.y)*scale;
  if(unit!==hero)return shiftEnemy(unit,dx,dy);
  if(run.navigation)run.navigation.move(hero,dx,dy);
  else {hero.x=fieldX(hero.x+dx);hero.y=fieldY(hero.y+dy)}
}
function court(m){
  const b=m?.owner,rule=b&&courtRules[b.kind];
  return rule&&b.hp>0&&run.boss===b&&dist(m,b)<=rule.radius?rule:null;
}
function auraRing(b){
  const rule=courtRules[b.kind];if(!rule||b.stage!==4)return;
  ctx.save();ctx.beginPath();ctx.arc(b.x,b.y,rule.radius,0,TAU);ctx.lineWidth=3;
  ctx.strokeStyle=rule.color;ctx.globalAlpha=.25+.09*Math.sin(run.time*3);ctx.stroke();ctx.restore();
}
function rememberAttack(m,element,shape){
  if(!hero.skills.rg_copy||hero.copySkill)return;
  const id=element==='fire'?'mg_firebolt':element==='water'?'mg_coldbolt':shape==='shot'?'tf_throwstone':
    shape==='dash'?'sm_bash':shape==='disc'?'sm_magnum':element==='ghost'?'mg_napalmbeat':null;
  if(!id)return;
  const a=school.d();
  (a.observed??=new Set()).add(id);
  if(a.copies&&!a.copies.includes(id))a.copies.push(id);
}
// Sólo una superficie auxiliar por tamaño. La máscara se aplica antes de componer el mapa.
let tintBuffer;
function isolatedSprite(w,h,paint,x,y,dw,dh,color='#9b42d9'){
  if(!tintBuffer)tintBuffer=document.createElement('canvas');
  const c=tintBuffer;
  if(c.width<w||c.height<h){c.width=Math.max(c.width,w);c.height=Math.max(c.height,h)}
  const g=c.getContext('2d');g.clearRect(0,0,w,h);g.save();paint(g);g.restore();
  g.globalCompositeOperation='source-atop';g.fillStyle=color;g.globalAlpha=.43;g.fillRect(0,0,w,h);
  g.globalCompositeOperation='source-over';g.globalAlpha=1;ctx.drawImage(c,0,0,w,h,x,y,dw,dh);
}
const digitSheets=new Map(),digits='0123456789+−';
function drawNumber(n){
  const value=String(n.text);
  if(!/^[+−]?\d+$/.test(value)){label(value,n.x,n.y,n.size,n.color);return}
  let strip=digitSheets.get(n.color);
  if(!strip){
    strip=document.createElement('canvas');strip.width=digits.length*24;strip.height=34;
    const g=strip.getContext('2d');g.font='900 25px Arial';g.textAlign='center';g.lineJoin='round';g.lineWidth=4;
    g.fillStyle=n.color;g.strokeStyle='#201521';
    for(let i=0;i<digits.length;i++){g.strokeText(digits[i],12+24*i,26);g.fillText(digits[i],12+24*i,26)}
    digitSheets.set(n.color,strip);
  }
  const height=n.size*(1.24+.35*Math.max(0,(n.life-.43)*8)),w=height*.68,step=w*.58;
  let x=n.x-(value.length-1)*step/2;
  for(const char of value){ctx.drawImage(strip,digits.indexOf(char)*24,0,24,34,Math.round(x-w/2),Math.round(n.y-height*.75),w,height);x+=step}
}

const wildlife={
  payon:{kind:'zombie',model:'skel_archer',role:'orc_archer'},
  morroc:{kind:'mummy',model:'isis',role:'nightmare'},
  geffen:{kind:'nightmare',model:'rideword',role:'nightmare'}
};
function regionalForm(m){
  const v=wildlife[m.route];if(!v||v.kind!==m.kind||m.summoned)return;
  m.model=v.model;
  setupRole(m,run.time,Math.random,v.role);
  if(m.model==='isis'){m.flank=true;m.flee+=18;m.mdef+=8}
  if(m.model==='skel_archer'){m.flee+=12;m.def+=6}
  if(m.model==='rideword'){m.def+=16;m.flee=Math.max(0,m.flee-14)}
}
function releaseCarried(m){
  if(!m.cargo)return;
  const d=m.cargo;m.cargo=null;
  d.x=m.x;d.y=m.y;d.at=run.time;d.carrier=null;d.returned=true;
}
function ecology(m,distance){
  if(m.summoned||m.king)return false;
  if(m.kind==='poring'&&!m.cargo&&distance<520&&!(m.sniffAt>run.time)){
    m.sniffAt=run.time+.45;
    for(const d of run.drops){
      if(!d.taken&&!d.returned&&!d.carrier&&!d.boss&&!d.chest&&d.kind==='supply'&&!pickups[d.id]&&dist(m,d)<42){
        d.carrier=m;m.cargo=d;break;
      }
    }
  }
  if(m.kind==='fabre'&&!m.patrol){
    m.moltAt??=run.time+30;
    if(run.time>=m.moltAt&&!m.intent&&!m.cast){
      if(m.model!=='pupa'){
        m.model='pupa';m.hatchAt=run.time+6;m.attack=null;
        m.shell=m.initialHp||m.maxHp;
        m.hp*=3;m.maxHp*=3;m.initialHp=m.shell*3;
        m.def=42;m.mdef=12;m.flee=0;
      }
      if(run.time<m.hatchAt)return true;
      const health=m.hp/m.maxHp;
      Object.assign(m,enemyBook.creamy);
      m.hp=Math.round(m.shell/physique('fabre')[0]*monsters.creamy.hp/monsters.fabre.hp);
      m.kind='creamy';tuneWild(m);m.initialHp=m.maxHp;
      m.hp=Math.max(1,Math.round(health*m.maxHp));
      m.model=null;m.scale=monsters.creamy.size*.77;
      m.radius=monsters.creamy.radius*.77;setupRole(m,run.time);m.speed*=challenge().speed;m.nextSkill=run.time+1;
    }
  }
  return false;
}
function guardPoint(m){
  if(m.kind!=='high_orc'||!m.combat||m.intent)return;
  if(!(m.watchAt>run.time)){
    m.watchAt=run.time+.55;m.protect=null;
    for(const a of enemies){
      if(a!==m&&a.hp>0&&!a.king&&!a.hunt&&!a.elite&&a.maxHp<m.maxHp&&dist(m,a)<215&&
        (!m.protect||a.hp<m.protect.hp))m.protect=a;
    }
  }
  const ally=m.protect;
  if(!ally||ally.hp<=0||dist(m,ally)>280)return;
  const d=dist(hero,ally);if(d<53||d>410)return;
  const p={x:ally.x+(hero.x-ally.x)*51/d,y:ally.y+(hero.y-ally.y)*51/d};
  if(!run.navigation||run.navigation.straight(m,p))return p;
}

// Las especies de expedición tienen identidad propia. La hoja compacta incluye la muerte.
function expeditionForm(m){
  if(monsters[m.kind].native)m.model=m.kind;
}
function fieldCaptain(m,model,name,role){
  m.model=model;m.captain=name;promoteElite(m);
  setupRole(m,run.time,Math.random,role);
  m.hp=m.maxHp=Math.round(2.4*m.maxHp);
  m.initialHp=m.maxHp;m.scale*=1.14;
}
