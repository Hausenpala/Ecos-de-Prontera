'use strict';

function initEnemies() {
  hero.slow = 0;
  hero.ailments={};
  hero.staggerGuard=0;
  run.marks = [];
  run.nextFormation = 33;
  run.nextCaster = 4;
  run.formation = 0;
}

// La ficha base sigue siendo la fuente del nivel y la precisión.
function physique(kind){
  const ref=roMonsters[kind]||{};
  if(kind==='wolf')return [4,2,0,5];
  if(['drops','picky','poring','lunatic','desert_wolf_b','orc_baby'].includes(kind))return [1,0,0,0];
  if(['ant_egg','golem','deniro','andre','piere','kobold_2','ork_warrior'].includes(kind))return [1.75,14,4,-6];
  if(['bigfoot','savage','mummy','zombie','orc_zombie','argiope','high_orc','pecopeco','spore','wilow'].includes(kind))return [2.35,4,0,-8];
  if(['creamy','hornet','hunter_fly','steel_chonchon','yoyo','side_winder'].includes(kind))return [1.18,0,4,14];
  if(['nightmare','elder_wilow','ghoul','sand_man','vitata'].includes(kind))return [1.55,0,17,3];
  return [1.35+Math.min(.55,(ref.vit||0)/80),ref.size==='Large'?6:0,ref.race==='Demon'?8:0,0];
}
function tuneWild(m){
  const [hp,def,mdef,flee]=physique(m.kind);
  m.maxHp=m.hp=Math.round(m.hp*hp);
  m.def+=def;m.mdef+=mdef;m.flee=Math.max(0,m.flee+flee);
}
function spawn(stage = 0, angle = Math.random()*TAU, radius = 520+Math.random()*150, forcedKind, point, encounter='wave') {
  let x=point?.x,y=point?.y;
  if(!point){
    // Probar otros ángulos antes de concentrar las oleadas contra una pared.
    let best=-Infinity;
    for(let attempt=0;attempt<12;attempt++,angle+=2.4){
      const u=fieldX(hero.x+Math.sin(angle)*radius,158);
      const v=fieldY(hero.y+Math.cos(angle)*radius,155,204);
      const score=Math.hypot(u-hero.x,v-hero.y)-(clearSite(u,v,60)?0:radius);
      if(score>best){x=u;y=v;best=score}
      if(score>=radius-1)break;
    }
  }
  if(run.navigation)({x,y}=run.navigation.safePoint(x,y,true));
  const progress = mapProgress();
  const region=regions[run.route],king=stage>0;
  if(!run.threat)refreshThreat();
  const wave=!king&&encounter==='wave';
  const kind=forcedKind||(king?run.bosses[stage-1]:waveSpecies(run.threat,Math.random()));
  // stage en el enemigo es rango de combate y botín. run.stage cuenta encuentros.
  if(king&&(run.courts||stage===run.bosses.length&&bossStyles[kind]?.phases))stage=4;
  const info = monsters[kind], stats = enemyBook[kind];
  const elite = !king && !forcedKind && run.order>12 && run.order%19===0;
  const roll = !king && !elite && !branchLeaders.includes(kind) && run.order>7 ? Math.random() : 1;
  const rules=challenge();
  const variant = roll < .08+progress*.08 ? 'sturdy' : roll < .15+progress*.12+rules.swift ? 'swift' : '';
  const factor = elite ? 1.42 : variant==='sturdy' ? 1.17 : variant==='swift' ? .87 : .92+Math.random()*.16;
  // En la segunda mitad resisten más los grupos, sobre todo los de aura violeta.
  const late=Math.max(0,2*progress-1);
  const baseHp = king ? [0,410,1220,1630,4140][stage]*(stage===4?pressure.mvp[kind]?.hp??1:1) : info.hp + 46*progress**1.34 + 35*late**2;
  const regionalHp=(region.hp+combatBand()*(region.sectorHp||0))*(run.format==='field'&&run.route==='payon'&&run.sector===2&&!king?.94:1);
  const difficulty=enemyDifficulty[combatBand()];
  const hp = Math.round(baseHp*depthFactor(king)*regionalHp*(king?difficulty.bossHp*rules.boss:difficulty.hp*rules.hp)*(elite ? 2.4+.6*late : variant==='sturdy' ? 1.55+.45*late : 1));
  const mob = {
    ...stats,kind,x,y,king,stage,elite,route:run.route,sector:combatBand(),variant,hp,maxHp:hp,
    face:0,hit:0,step:Math.random()*10,kx:0,ky:0,slowUntil:0,stunUntil:0,frozenUntil:0,
    speed:stats.speed*(king ? (stage===4?1.12*(pressure.mvp[kind]?.speed??1):1) : .92*(.92+.27*progress)*(elite ? 1.09 : variant==='swift' ? 1.24 : 1)),
    scale:king ? (info.bossSize||info.size)*.83 : info.size*.77*factor,radius:king ? 34+stage*6 : info.radius*.77*factor,
    nextHit:0,procReady:0,attack:null,cast:null,cycle:0,nextSkill:run.time+(king ? 1.4 : 1+Math.random()*3)
  };
  if(!king&&Number.isFinite(hp))tuneWild(mob);
  if(wave)mob.squad=run.order%5;
  if(wave&&fieldRoles[kind])setupRole(mob,run.time);
  expeditionForm(mob);
  if(wave&&run.events){
    const waveProfile=rhythm();
    if(!forcedKind&&!mob.model&&!habitatAt(run.format,run.sector)&&run.order%3===1)regionalForm(mob);
    mob.speed*=waveProfile.speed;
    if(!forcedKind)siegeOrder(mob);
    if(siegeElite(run.order,waveProfile)&&!forcedKind)promoteElite(mob);
  }
  if(wave&&run.threat.active.includes(kind)){
    mob.tier=mob.unlock=Math.min(fieldUnlock(run.route,kind,habitatWaves[run.format]),run.threat.tier);
    mob.initialHp=mob.maxHp;
    reinforceMob(mob,run.threat.tier);
  }
  if(wave&&mob.elite)specializeElite(mob);
  mob.speed*=rules.speed;
  run.order++;
  enemies.push(mob);
  if (king) {
    prepareBoss(mob);
    run.boss = mob;
    notify((stage===4?'Jefe de mapa · ':'Minijefe · ')+info.name,3);
  }
  return mob;
}

// Las formaciones entran como enemigos normales. El anillo deja una salida,
// la cuña permite esquivar por los lados y las dos filas convergen desde flancos opuestos.
function enemyFormation() {
  const progress = mapProgress();
  run.nextFormation = run.time + 34-progress*16;
  if (run.boss || enemies.length>mobLimit()-10) return;
  const angle = Math.random()*TAU, pattern = run.formation++%3;
  const count = 6+Math.floor(4*progress);
  const draw=waveSpecies(run.threat,Math.random());
  const kind=draw==='ant_egg'?'andre':draw==='hydra'?run.threat.local[0]:draw;
  for (let i=0;i<count;i++) {
    const offset = i-(count-1)/2;
    const bearing = [angle+offset*TAU/(count+2),angle+offset*.115,angle+offset*.064+(i%2)*Math.PI][pattern];
    const distance = [345,350+44*Math.abs(offset),423][pattern];
    const pos=run.tiles?run.navigation.frontier(hero,Math.PI/2-bearing):null;
    const m=spawn(0,bearing,distance,kind,pos);
    if(i===0&&pattern===1&&run.sector>0){promoteElite(m);specializeElite(m)}
  }
}

function enemyHitChance(mob,flee){
  const bonus=enemyDifficulty[mob.sector??0].accuracy;
  return physicalChance(mob.hitRate,flee,bonus,15+bonus);
}
function enemyDamage(mob,multiplier=1) {
  const attack=rollAttack(mob.min,mob.max);
  const mean=(mob.min+mob.max)/2;
  // Una especie fuerte puede salir primera. Limitar su ventaja sin borrar el ATQ.
  const weight=mob.king?clamp(1+.1*Math.log2(mean/[0,50,90,160,800][mob.stage]),.87,1.14):1;
  const base = mob.king ? (10+3*mob.stage)*weight*attack/mean :
    4.2+.73*Math.sqrt(attack)+2.85*mapProgress();
  return Math.round(base*depthAttack()*multiplier*(mob.kind==='king'?1.10:1)*regions[mob.route].attack*enemyDifficulty[mob.sector??0].damage*challenge().damage*(mob.elite?1.5:1)*(mob.phase===3?1.18:mob.phase===2?1.12:mob.enraged?1.32:1));
}

// Los estados se aplican sólo si conectó el golpe. Dormir/aturdir ralentiza
// en lugar de retirar el control del personaje en medio de la horda.
function enemyHit(mob,power,magic=false,slow=0,drain=0,element='neutral',status,shape) {
  const hp = hero.hp;
  hurt(enemyDamage(mob,power)*(court(mob)?.power||1),mob,magic,false,element,shape);
  if (hero.hp>=hp) return;
  if(mob.model==='rideword'&&shape==='dash'&&!(mob.drainAt>run.time)){
    mob.drainAt=run.time+4;drain+=6;
  }
  if(status)inflictAilment(status);
  if (slow && !hero.stats.cards.has('eddga')) {
    hero.slow = Math.max(hero.slow,slow);
    floatText('Lento',hero.x,hero.y-116,'#b2ddff',16);
  }
  if (!status && (mob.kind==='scorpion'&&element==='poison'||(mob.kind==='poison_spore'||mob.kind==='poporing')&&(!mob.combat||element==='poison')||mob.kind==='king'&&slow)) poisonHero(4);
  if (drain) {
    const lost = Math.min(Math.floor(hero.sp),drain);
    hero.sp -= lost;
    if (lost) floatText('−'+lost+' SP',hero.x,hero.y-112,'#a1cfff',17);
  }
}

// Las habilidades elementales sin casteo coinciden con el fotograma de impacto.
const meleeProcs = {
  picky:'Fire Attack',muka:'Earth Attack',desert_wolf_b:'Lick',scorpion:'Poison Attack',
  sand_man:'Sleep Attack',pecopeco:'Piercing Attack',desert_wolf:'Fire Attack',hode:'Earth Attack',
  kobold_1:'Wind Attack',orc_zombie:'Dark Attack',ork_warrior:'Earth Attack',
  orc_lady:'Piercing Attack',high_orc:'Fire Attack',ork_hero:'Earth Attack',orc_lord:'Piercing Attack',
  rocker:'Earth Attack',creamy:'Wind Attack',roda_frog:'Water Attack',
  smokie:'Lick',yoyo:'Piercing Attack',zombie:'Dark Attack',
  vocal:'Earth Attack',vagabond_wolf:'Piercing Attack',
  poring:'Water Attack', fabre:'Earth Attack', hornet:'Piercing Attack',
  spore:'Sleep Attack', wilow:'Earth Attack', poporing:'Poison Attack',
  wolf:'Provocation', eclipse:'Lick', poison_spore:'Poison Attack',
  bigfoot:'Earth Attack', eddga:'Bleeding'
};
function meleeImpact(mob) {
  const proc = meleeProcs[mob.kind];
  if (!proc || run.time<mob.procReady || Math.random()>(proc==='Sleep Attack' ? .05 : .2)) {
    enemyHit(mob,1);
    return;
  }
  mob.procReady = run.time+(mob.kind==='eddga'?3:5);
  floatText(proc,mob.x,mob.y-(mob.king?125:65),'#ffe1a6',16);
  enemyHit(mob,proc==='Piercing Attack'?1.65:1.3,false,proc==='Sleep Attack'?1.4:0,proc==='Lick'?5:0,enemyElements[proc],proc==='Bleeding'?'bleed':undefined);
}

const enemyCycles = {
  desert_wolf:['pierce','flame','charge'],kobold_leader:['arrows','bash','spray'],
  pecopeco:['charge','spray','bash'],sand_man:['earth','roots','stun'],golem:['stun','wall','earth'],
  phreeoni:['hodes','heavensDrive','leap','stun','lick'],
  orc_lady:['bash','arrows','charge'],high_orc:['flame','charge','magnum'],
  ork_hero:['charge','stun','crossfire','bash'],orc_lord:['quake','charge','bolt','orcs','magnum'],
  vocal:['earth','spray','roots'],vagabond_wolf:['charge','pierce','bash'],
  ...Object.fromEntries(Object.entries(bossStyles).map(([id,s])=>[id,[...new Set([...s.first,...s.second,...(s.third||[])].flat())]]))
};
const enemySpells = {
  ...Object.fromEntries(Object.entries(bossArts).map(([id,s])=>[id,[s.name,s.cast,s.power||0]])),
  quake:   ['Earthquake',1.65,1.17],
  heavensDrive:["Heaven's Drive",1.35,1.35],
  hodes:   ['Nido de Hodes',1.5,0],
  orcs:    ['Refuerzos orcos',1.6,0],
  jellyFan:['Salva de gelatina',.93,1.08],
  spray:   ['Onda radial',1.12,1.13],
  roots:   ['Raíces',1.3,1.07],
  crossfire:['Fuego cruzado',1.15,1.14],
  water:   ['Water Attack',1,1.27],
  porings: ['Follower Summons',2,0],
  rabbits: ['Follower Summons',2,0],
  angels:  ['Follower Summons',2,0],
  leap:    ['Teleportation',.88,1.22],
  lick:    ['Lick',0,1.05],
  holy:    ['Holy Attack',1,1.38],
  heal:    ['Heal',1,0],
  wall:    ['Safety Wall',1,0],
  arrows:  ['Double Strafe',1,1.25],
  bash:    ['Bash',1,1.6],
  fire:    ['Fire Ball',1,1.35],
  decrease:['Decrease Agility',1,.82],
  coins:   ['Mammonite',1,1.72],
  venom:   ['Envenom',1,1.25],
  poison:  ['Poison Attack',1,1.12],
  mist:    ['Poison Mist',1.5,1],
  bolt:    ['Fire Bolt',2,1.2],
  flame:   ['Fire Attack',1,1.4],
  stun:    ['Stun Attack',2,1.44],
  charge:  ['Endure',.95,1.12],
  oil:     ['Demonstration',0,1.02],
  magnum:  ['Magnum Break',0,1.42],
  ghost:   ['Ghost Attack',1.45,1.1],
  earth:   ['Earth Attack',1,1.3],
  pierce:  ['Piercing Attack',1.1,1.38]
};

// Un mismo contorno se usa para el aviso y la colisión, siempre fijado al
// inicio del casteo. Ninguna zona sigue al jugador al esquivarla.
function markGround(mob,key) {
  if(bossArts[key])return markBossArt(mob,key,bossArts[key]);
  const [name,cast,power] = enemySpells[key];
  const duration = cast*(mob.kind==='king'?.8:mob.king?1:fieldSpells[mob.kind]?.cast??1);
  const x = hero.x, y = hero.y, angle = Math.atan2(y-mob.y,x-mob.x);
  const zones = [];
  const mark = {mob,key,name,power,angle,zones,age:-duration,max:duration,linger:.24,arming:0,nextCheck:0};
  const circle = (cx,cy,r,inner=0) => zones.push({x:cx,y:cy,r,inner});
  const lane = (cx,cy,a,w,h) => zones.push({x:cx,y:cy,a,w,h});
  const line = (a,reach,width) => lane(mob.x+Math.cos(a)*reach/2,mob.y+Math.sin(a)*reach/2,a,reach,width);
  switch (key) {
    case 'quake':
      // Tres ondas alrededor del punto de lanzamiento, con huecos entre anillos.
      for(let i=0;i<3;i++)circle(mob.x,mob.y,80+115*i,115*i);
      break;
    case 'heavensDrive':
      circle(x,y,66);
      for(let i=0;i<6;i++){
        const a=angle+i*Math.PI/3;
        circle(x+Math.cos(a)*185,y+Math.sin(a)*185,58);
      }
      break;
    case 'jellyFan': {
      const count=mob.phase===2?7:5;
      for(let i=0;i<count;i++){
        const a=angle+(i-(count-1)/2)*.29;
        circle(mob.x+Math.cos(a)*32,mob.y+Math.sin(a)*32,14);
        Object.assign(zones.at(-1),{vx:310*Math.cos(a),vy:310*Math.sin(a)});
      }
      mark.linger=2.25;
      break;
    }
    case 'spray': {
      for(let i=0;i<10;i++) {
        const a=angle+TAU*i/10;
        circle(mob.x+Math.cos(a)*45,mob.y+Math.sin(a)*45,15);
        Object.assign(zones.at(-1),{vx:Math.cos(a)*196,vy:Math.sin(a)*196});
      }
      mark.linger=2.6;
      break;
    }
    case 'roots': case 'crossfire': {
      const a=angle+(key==='roots'?0:Math.PI/4);
      for(let i=-2;i<=2;i++) {
        const d=i*117;
        lane(x-Math.sin(a)*d,y+Math.cos(a)*d,a,630,38);
        if (key==='crossfire' && !(i%2)) lane(x+Math.cos(a)*d,y+Math.sin(a)*d,a+Math.PI/2,620,38);
      }
      break;
    }
    case 'leap': case 'charge': case 'bash': case 'pierce': {
      const reach = dist(hero,mob)+64;
      line(angle,reach,key==='pierce'?38:68);
      mark.destination = {x:mob.x+Math.cos(angle)*reach,y:mob.y+Math.sin(angle)*reach};
      break;
    }
    case 'ghost': case 'earth': line(angle,355,45); break;
    case 'holy': case 'coins': {
      const a = key==='holy'?0:Math.PI/4;
      lane(x,y,a,544,58);
      lane(x,y,a+Math.PI/2,544,58);
      break;
    }
    case 'water': case 'flame': case 'poison': case 'stun': {
      const count = key==='stun'?5:3;
      for (let i=0;i<count;i++) line(angle+(i-(count-1)/2)*.49,445,key==='stun'?52:38);
      break;
    }
    case 'arrows':
      for (const side of [-1,1]) lane(mob.x+Math.cos(angle)*290-side*Math.sin(angle)*22,
        mob.y+Math.sin(angle)*290+side*Math.cos(angle)*22,angle,580,46);
      break;
    case 'mist': case 'venom':
      circle(x,y,182,79); // El centro de la nube es seguro.
      mark.linger = 3;
      break;
    case 'bolt':
      for (let i=-1;i<=1;i++) circle(x+Math.cos(angle)*i*104,y+Math.sin(angle)*i*104,55);
      break;
    case 'decrease': circle(x,y,74); break;
    case 'oil':
      lane(x,y,angle+Math.PI/2,320,54);
      mark.arming = .68;
      mark.linger = 3.5;
      break;
    case 'magnum':
      circle(mob.x,mob.y,32);
      mark.linger = .95;
      break;
    case 'fire':
      for (const offset of [-.45,0,.45]) {
        const a = angle+offset;
        circle(mob.x,mob.y,19);
        Object.assign(zones[zones.length-1],{vx:Math.cos(a)*258,vy:Math.sin(a)*258});
      }
      mark.linger = 2.55;
      break;
  }
  mob.cast = mark;
  run.marks.push(mark);
}

function releaseSpell(mark) {
  const {mob,key} = mark;
  mob.cast = null;
  monsterVisual(mark);
  mob.attack = {age:0,duration:.42,melee:false};
  mob.nextHit = Math.max(mob.nextHit,run.time+.55);
  if (!mark.max) floatText(mark.name,mob.x,mob.y-119,'#ffdabe',17);
  if(mob.huntLeader&&mark.art){
    releaseBossArt(mark);
    if(key==='bowShot'){
      mob.nextSkill=run.time;
      mob.attack=null;
    }else if(key==='bowRain'){
      mob.restUntil=mob.nextSkill=run.time+1.5;
      mob.kx=-Math.sin(mark.angle)*180;mob.ky=Math.cos(mark.angle)*180;
    }
    return;
  }
  if(mob.style){
    const more=mob.chain.length>0;
    const endPause=mob.kind==='king'?.52:mob.kind==='eddga'&&mob.phase===3?2.4:mob.stage===4?2:1.7;
    const rest=challenge().rest*(mob.stage===4?pressure.mvp[mob.kind]?.rest??1:1);
    mob.restUntil=run.time+(more?comboPause(mob,key):endPause*rest);
    mob.nextSkill=mob.restUntil+(more||mob.kind==='king'?0:1.3*rest);
    if(!more)mob.exposedUntil=mob.restUntil;
    if(more)mob.attack.duration=.38;
    if(mark.art){releaseBossArt(mark);return}
  }
  if (mark.destination) {
    ring(mob.x,mob.y,mob.radius+10,'#ffe384');
    const x=fieldX(mark.destination.x,158),y=fieldY(mark.destination.y,155,204);
    if(run.navigation)run.navigation.move(mob,x-mob.x,y-mob.y);
    else {mob.x=x;mob.y=y}
    if (key==='charge') mob.endureUntil = run.time+2;
  }
  if (key==='heal') {
    const gain = Math.round(mob.maxHp*.08);
    mob.hp = Math.min(mob.maxHp,mob.hp+gain);
    ring(mob.x,mob.y,82,'#9bff91');
    floatText('+'+gain,mob.x,mob.y-110,'#a3ff89');
  } else if (key==='wall') {
    mob.wallUntil = run.time+2.5;
    mob.def = 65;
  } else if (key==='lick') {
    if (dist(mob,hero)<mob.radius+59) enemyHit(mob,mark.power,false,0,7);
  } else if (!run.portal && (key==='hodes'||key==='orcs')){
    for(let i=0;i<5&&enemies.length<mobLimit();i++){
      const kind=key==='hodes'?'hode':i===0?'orc_archer':'ork_warrior';
      const guard=spawn(0,mark.angle+i*TAU/5,304,kind,null,'summon');
      guard.summoned=true;
      guard.nextHit=run.time+.8;
      ring(guard.x,guard.y,42,'#fbc477');
    }
  } else if (key==='quake'||key==='heavensDrive'){
    for(const z of mark.zones)ring(z.x,z.y,z.r,'#ffc570',.38);
    run.shake=Math.max(run.shake,.16);
  } else if (!run.portal && ['porings','rabbits','angels'].includes(key)) {
    const kind = {porings:'poring',rabbits:'lunatic',angels:'poporing'}[key];
    for (let i=0;i<5 && enemies.length<mobLimit();i++) spawn(0,mark.angle+i*TAU/5,255,kind,null,'summon').summoned=true;
  } else if (key==='bolt') {
    play('ef_firearrow',.14);
    for (const zone of mark.zones) {
      effects.push({type:'fire',x:zone.x,y:zone.y,radius:zone.r,life:.36,max:.36});
    }
  }
}

function insideThreat(zone,x=hero.x,y=hero.y) {
  const dx=x-zone.x,dy=y-zone.y;
  if (zone.r) {
    const d = Math.hypot(dx,dy);
    if(d>zone.r||d<zone.inner)return false;
    return !zone.half||d===0||Math.cos(Math.atan2(dy,dx)-zone.a)>=Math.cos(zone.half);
  }
  const c = Math.cos(zone.a), s = Math.sin(zone.a);
  return Math.abs(dx*c+dy*s)<=zone.w/2 && Math.abs(dy*c-dx*s)<=zone.h/2;
}

function tickGravity(mark,dt){
  const z=mark.zones[0],m=mark.mob;
  gravityPull(hero,z,58*dt);
  const d=dist(hero,z);
  const pulse=mark.pulses<4&&mark.age>=mark.pulses*.6;
  if(pulse)mark.pulses++;
  const core=d<=30&&!mark.coreHit;
  if((core||pulse)&&d<=z.r){
    if(core)mark.coreHit=true;
    hurt(pulse?enemyDamage(m,mark.power):0,m,true,true,mark.art.element,'gravity',core?.08:0);
  }
  return true;
}
function updateMarks(dt) {
  if (!run.portal && !run.boss && rhythm().rate>=1&&!run.activeEvent&&run.time>=run.nextFormation) enemyFormation();
  if (!run.marks.length) return;
  const pending=run.marks;
  const active=pending.filter(mark=>{
    // Los perfiles actualizan su aviso al mover al atacante, una vez por paso.
    if(mark.pattern)return mark.detached?poolTick(mark,dt):roleLive(mark);
    const {mob,key,zones,art} = mark;
    if (mob.hp<=0 || mob.guardUntil>run.time || (!mark.released && mob.cast!==mark)) return false;
    mark.age += dt;
    if (mark.age<0) return true;
    if (!mark.released) {
      releaseSpell(mark);
      mark.released = true;
      if (!zones.length) return false;
    }
    if (mark.age>=mark.linger) return false;
    if(art?.shape==='gravity')return tickGravity(mark,dt);
    if(art?.shape==='fan'||key==='fire'||key==='spray'||key==='jellyFan') {
      for(const z of zones){
        if(z.spin)Object.assign(z,spiralPoint(z,mark.age));
        else {z.x+=z.vx*dt;z.y+=z.vy*dt}
      }
    } else if(art?.shape==='wave'){
      zones[0].r=30+mark.age*192;
      zones[0].inner=Math.max(0,zones[0].r-art.width);
    } else if (key==='magnum') {
      zones[0].r = 32+mark.age*238;
      zones[0].inner = Math.max(0,zones[0].r-36);
    }
    if (mark.age<mark.arming || mark.age<mark.nextCheck) return true;
    if(art?.shape==='summon')return false;
    const magic = art?.magic||['jellyFan','quake','heavensDrive','fire','flame','bolt','ghost','holy','oil','decrease','mist'].includes(key);
    const slow = key==='decrease'?3:key==='stun'||key==='roots'?1.6:0;
    const inside=zones.some(z=>insideThreat(z));
    resolveStep(mark,inside);
    if (inside) {
      enemyHit(mob,mark.power,magic,slow,art?.drain,art?.element||enemyElements[key],art?.status||(key==='stun'?'stagger':undefined),art?.shape||key);
      mark.nextCheck = art?.life||['oil','mist','venom'].includes(key) ? mark.age+1 : Infinity;
    }
    // Las zonas de impacto breve no hacen daño si entras después del golpe.
    if (mark.linger<.5) mark.nextCheck = Infinity;
    return true;
  });
  // Un contraataque puede cambiar la fase y cancelar marcas dentro de enemyHit.
  run.marks=run.marks===pending?active:active.filter(mark=>run.marks.includes(mark));
}

// El Willow prepara magia a distancia. Los perseguidores rara vez dejan de correr.
const fieldSpells = {
  scorpion:{id:'poison',cast:1.12,chance:.18,range:155,cooldown:7},
  sand_man:{id:'earth',cast:1.22,chance:.21,range:180,cooldown:6},
  orc_archer:{id:'arrows',cast:1.05,chance:1,range:255,cooldown:5},
  high_orc:{id:'flame',cast:1.18,chance:.18,range:180,cooldown:6},
  roda_frog:{id:'water',cast:1.45,chance:.12,range:154,cooldown:8},
  rocker:{id:'earth',cast:1.25,chance:.16,range:165,cooldown:6},
  yoyo:{id:'bash',cast:.9,chance:.1,range:140,cooldown:7},
  mimic:{id:'pierce',cast:.75,chance:.32,range:150,cooldown:4},
  wilow:{id:'ghost',cast:1.14,chance:.47,range:252,cooldown:6},
  wolf:{id:'earth',cast:.82,chance:.09,range:108,cooldown:6},
  hornet:{id:'pierce',cast:.68,chance:.11,range:125,cooldown:6},
  poporing:{id:'poison',cast:1.18,chance:.2,range:145,cooldown:5}
};
function pickEnemySkill(mob,distance) {
  if(mob.combat||run.time<mob.nextSkill)return;
  if(mob.style)return chooseBossSkill(mob,distance);
  if(distance>(mob.king||mob.huntLeader?mob.radius+(mob.stage===4?210:166):260))return;
  if(mob.king||mob.huntLeader){
    const b=mob.hunt;
    if(b?.type==='double'&&b.targets.every(t=>t.hp>0)&&b.targets[b.turn]!==mob)return;
    const list=mob.visitor||b?.type==='bloody'?branchVisitors[mob.kind]:b?(mob.kind==='kobold_archer'?['bowShot','bowShot','bowRain']:
      mob.kind==='kobold_leader'?['shieldRush','hammerArc']:mob.kind==='high_orc'?['shieldBash','shieldRush','riposte']:
      mob.kind==='desert_wolf'?['charge','pierce','bash']:mob.kind==='vagabond_wolf'?['charge','pierce','bash']:branchLeaders.includes(mob.kind)?enemyCycles[mob.kind]:
      mob.kind==='orc_archer'?['arrows']:mob.kind==='golem'?['earth','bash']:['bash','pierce']):enemyCycles[mob.kind];
    if(!mob.king&&!classicPermit(list[mob.cycle%list.length]))return;
    if(b?.type==='double'){
      if(b.targets.some(m=>m!==mob&&m.hp>0&&m.cast))return;
      if(mob.kind!=='kobold_archer'||mob.cycle%3===2)b.turn=1-b.turn;
    }
    markGround(mob,list[mob.cycle++%list.length]);
    if(b&&mob.kind==='kobold_archer')return;
    mob.nextSkill=run.time+(b?.type==='bloody'?3.6:mob.enraged?2.25:5-mob.stage*.46)*challenge().rest+Math.random()*.75;
    return;
  }
  // Un solo lanzador común a la vez. La mayoría se limita al ataque cuerpo a cuerpo.
  if (run.time<run.nextCaster || distance>260) return;
  const spell=fieldSpells[mob.kind];
  if (!mob.opening && (!spell || distance>spell.range)) return;
  const skill = mob.opening || spell.id;
  if(!classicPermit(skill))return;
  mob.nextSkill = run.time+(spell?.cooldown??5)*challenge().rest;
  if (mob.opening || mob.elite || Math.random()<Math.min(1,spell.chance*1.12)) {
    mob.opening = null;
    markGround(mob,skill);
    run.nextCaster = run.time+3.4;
  }
}

// El hielo inmoviliza hasta el siguiente golpe que cause daño o hasta que se derrita.
function freezeMob(mob,seconds){
  if(mob.hp<=0||mob.guardUntil>run.time||mob.stage===4||mobElements[mob.kind]==='undead'||mob.endureUntil>run.time)return;
  const duration=seconds*(mob.king?.18:mob.elite?.67:1);
  mob.frozenUntil=Math.max(mob.frozenUntil||0,run.time+duration);
  if(mob.intent)endRoleAttack(mob,true);
  mob.attack=mob.cast=null;
  mob.kx=mob.ky=0;
}
function breakIce(mob){
  mob.frozenUntil=0;
  effects.push({type:'iceBreak',x:mob.x,y:mob.y,radius:mob.radius,life:.32,max:.32});
}

function shiftEnemy(mob,dx,dy){
  if(mob.frozenUntil>run.time)return;
  if(run.navigation)run.navigation.move(mob,dx,dy);
  else {mob.x+=dx;mob.y+=dy}
}

// No desplazar unidades que participan en el combate, aunque salgan de cámara.
function distantCommon(mob){
  return !mob.event&&!mob.sentry&&!mob.branchRole&&!mob.intent&&!(mob.stoneUntil>run.time)&&!(mob.sleepUntil>run.time)&&!mob.cargo&&!mob.gearVenom&&!mob.king&&!mob.elite&&!mob.hunt&&!mob.summoned&&mob.kind!=='mimic'&&
    !mob.attack&&!mob.cast&&!(mob.combat&&mob.restUntil>run.time)&&!mob.frozenUntil&&!mob.hit&&mob.stunUntil<=run.time&&
    mob.slowUntil<=run.time&&mob.nextHit<=run.time&&!(mob.lastNumber>run.time-3)&&
    hero.attack?.target!==mob&&hero.cast?.target!==mob&&
    !hero.fields.some(f=>dist(mob,f)<f.r+mob.radius+48)&&!run.marks.some(mark=>mark.mob===mob);
}
function beyondView(x,y){
  return x<view.x-200||x>view.x+view.w+200||y<view.y-240||y>view.y+view.h+240;
}
// Los grupos ambientales no abren eventos ni generan premios por pelear entre sí.
function relocatePatrol(m,p){
  m.x=p.x;m.y=p.y;m.detourSince=null;m.farDt=0;m.patrol=false;m.camp=null;m.sparPose=null;
}
function campSpot(p,hidden=true){
  const start=Math.random()*TAU;
  for(let i=0;i<10;i++){
    const a=start+i*2.4,x=p.x+Math.cos(a)*96,y=p.y+Math.sin(a)*96;
    if(hidden&&!(x<view.x-72||x>view.x+view.w+72||y<view.y-100||y>view.y+view.h+120))continue;
    if(!clearSite(x,y,14)||!run.navigation.straight(p,{x,y},6))continue;
    if(enemies.some(m=>(m.x-x)**2+(m.y-y)**2<65**2)||run.chests.some(c=>(c.x-x)**2+(c.y-y)**2<90**2))continue;
    if(!hero.fields.some(f=>Math.hypot(x-f.x,y-f.y)<f.r+90))return {x,y};
  }
}
function makeCamp(group,skirmish){
  const a=group[0],b=group.find(m=>m.kind!==a.kind);
  const fight=b&&(skirmish??Math.random()<.5);
  const camp={awake:false,until:run.time+18+Math.random()*16};
  for(const m of group){m.camp=camp;m.patrol=true;m.wake=camp.until}
  if(fight){
    camp.a=a;camp.b=b;camp.next=run.time+.8;
  }
}
function atCamp(m,d){
  const c=m.camp;
  if(c.awake||m.hp<m.maxHp-(m.sparDamage||0)||m.hit||m.stunUntil>run.time||m.frozenUntil||
     run.time>=c.until||d<(c.a?290:430)&&run.navigation.distanceTo(m)<510){
    c.awake=true;m.camp=null;m.sparPose=null;m.patrol=false;
    return false;
  }
  if(c.a&&(m===c.a||m===c.b)){
    const other=m===c.a?c.b:c.a;
    if(other.hp<=0||other.camp!==c){c.awake=true;return true}
    m.face=direction(other.x-m.x,other.y-m.y);
    if(m===c.a&&run.time>=c.next&&d<900){
      c.next=run.time+1.05;
      const n=Math.min(Math.ceil(other.maxHp*.025),Math.max(0,other.hp-Math.ceil(other.maxHp*.85)));
      other.hp-=n;other.sparDamage=(other.sparDamage||0)+n;
      m.sparPose={start:run.time,duration:.43,age:0};
      c.a=other;c.b=m;
    }
    if(m.sparPose&&(m.sparPose.age=run.time-m.sparPose.start)>.43)m.sparPose=null;
  }
  return true;
}
const neighborOffsets=[-129,-128,-127,-1,0,1,127,128,129];
function moveEnemies(dt) {
  hero.slow = Math.max(0,hero.slow-dt);
  hero.mildSlow = Math.max(0,(hero.mildSlow||0)-dt);
  run.navigation?.routeTo(hero);
  updateEscorts();
  const travelX=hero.x-run.lastFieldX,travelY=hero.y-run.lastFieldY;
  run.lastFieldX=hero.x;run.lastFieldY=hero.y;
  const travel=Math.hypot(travelX,travelY);
  fieldFront(travelX,travelY,travel);
  const drag = Math.exp(-dt*10);
  // Cada celda mantiene el orden de inserción. Vaciar solo las usadas en este paso.
  let overlap=0;
  const hidden=hero.buffs?.as_cloaking>run.time;
  const regroup=regroupCount();
  const cells=run.collisionCells??=[],used=run.usedCells??=[],sight=patrolSight();
  for (let i=0;i<enemies.length;i++) {
    const mob = enemies[i];
    if (mob.hp<=0) continue;
    const dx = hero.x-mob.x, dy = hero.y-mob.y;
    const distance = Math.hypot(dx,dy) || 1;
    let elapsedStep=dt;
    if(run.fearUntil>run.time&&distance<640&&!mob.king&&!mob.elite&&!mob.event&&!mob.hunt&&!mob.summoned&&
       !mob.attack&&!mob.cast&&!mob.intent&&!mob.frozenUntil&&mob.stunUntil<=run.time&&mob.speed>0&&mob.combat?.movement!=='stationary'){
      const retreat=dt*mob.speed*1.4/distance;
      mob.face=direction(-dx,-dy);mob.step+=dt*9;
      shiftEnemy(mob,-dx*retreat,-dy*retreat);continue;
    }
    if(mob.sentry){
      if(mob.hp===mob.maxHp&&dist(hero,mob.sentry)>mob.sentry.r+130)continue;
      mob.sentry=null;
    }
    if(distance>1150&&beyondView(mob.x,mob.y)&&distantCommon(mob)){
      mob.farDt=(mob.farDt||0)+dt;
      if(mob.farDt<.10+(i%7)*.007)continue;
      elapsedStep=mob.farDt;
    }
    mob.farDt=0;
    if(mob.gearVenom){tickGearVenom(mob);if(mob.hp<=0)continue}
    // Las patrullas lejanas ya existen al entrar. Solo cuenta verlas en cámara.
    if(!profile.bestiary[mob.kind] && mob.x>=view.x && mob.x<=view.x+view.w &&
       mob.y>=view.y && mob.y<=view.y+view.h){
      profile.bestiary[mob.kind]=true;
      unsavedLoot=true;
    }
    if(distance<mob.radius+13&&!mob.branchRole)overlap++;
    if(mob.camp&&atCamp(mob,distance))continue;
    if(ecology(mob,distance))continue;
    if(hidden&&distance>114&&!mob.king&&!mob.hunt&&!mob.elite&&!mob.event&&!mob.intent&&!mob.attack&&!mob.cast){
      mob.nextHit=Math.max(mob.nextHit,run.time+.22);continue;
    }
    if(mob.frozenUntil){
      if(mob.frozenUntil<=run.time||mob.endureUntil>run.time)breakIce(mob);
      else mob.patrol=false;
    }
    if(mob.event?.type==='migration'&&mob.stunUntil<=run.time&&!mob.frozenUntil){
      const trail=mob.trail;
      while(trail.length&&dist(mob,trail[0])<9)trail.shift();
      if(!trail.length){mob.hp=0;mob.escaped=true;continue}
      const p=trail[0],d=dist(mob,p);
      mob.face=direction(p.x-mob.x,p.y-mob.y);mob.step+=dt*9;
      shiftEnemy(mob,(p.x-mob.x)*dt*mob.flight/d,(p.y-mob.y)*dt*mob.flight/d);continue;
    }
    if(mob.branchRole==='gate')continue;
    if(mob.branchRole==='runner'){moveRunner(mob,dt);continue}
    const quick=!mob.king&&!mob.huntLeader;
    const reach=mob.radius+(mob.combat?.basic.range??(quick?36:mob.kind==='king'?43:22))+(mob.stage===4?16:0);
    const target=guardPoint(mob)??(run.navigation&&(mob.patrol||distance>reach-5||mob.combat&&!run.navigation.straight(mob,hero,0))?run.navigation.aim(mob,hero):hero);
    const length=target===hero?distance:dist(mob,target)||1;
    const ux=(target.x-mob.x)/length,uy=(target.y-mob.y)/length;
    if(mob.patrol) {
      if(distance>sight && run.time<mob.wake && mob.hp===mob.maxHp) {
        shiftEnemy(mob,ux*elapsedStep*mob.speed*.13,uy*elapsedStep*mob.speed*.13);
        mob.step+=elapsedStep*mob.speed*.038;
        continue;
      }
      mob.patrol=false;
    }
    if (mob.endureUntil>run.time) mob.sleepUntil=mob.stunUntil = mob.slowUntil = 0;
    const stunned = mob.stunUntil>run.time||mob.frozenUntil>run.time||mob.sleepUntil>run.time;
    const resting=mob.restUntil>run.time;
    mob.hit = Math.max(0,mob.hit-dt);
    if (mob.wallUntil && mob.wallUntil<=run.time) {
      mob.def = enemyBook[mob.kind].def;
      mob.wallUntil = 0;
    }
    // Solo se repliegan comunes libres. Un golpe a quemarropa o un aviso en curso tiene prioridad.
    const regrouping=regroup&&mob.squad<regroup&&distance>reach+80&&!(mob.lastNumber>run.time-2)&&!stunned&&!resting&&!mob.elite&&
      !mob.summoned&&!mob.hunt&&!mob.intent&&!mob.attack&&!mob.cast&&mob.speed>0&&mob.combat?.movement!=='stationary';
    if (stunned) {
      if(mob.intent)endRoleAttack(mob,true);
      mob.attack=null;
      if(mob.cast?.key!=='jellyFan')mob.cast=null;
      if(mob.style)mob.chain=[];
    } else if(regrouping){
      mob.face=direction(distance<350?-dx:dx,distance<350?-dy:dy);
    } else if(mob.combat){
      stepRole(mob,distance,reach,dt);
    } else if (mob.attack) {
      const attack = mob.attack;
      attack.age += dt;
      if (attack.melee && attack.age>=attack.windup) {
        attack.melee = false;
        if (distance<=reach+13) meleeImpact(mob);
      }
      if(attack.double&&attack.age>=attack.windup+.19){
        attack.double=false;
        if(mob.hp>0&&distance<=reach+13)enemyHit(mob,.55);
      }
      if (attack.age>=attack.duration) mob.attack = null;
    } else if (!mob.cast&&!resting) {
      mob.face = direction(dx,dy);
      if (mob.kind==='orc_lord' && !mob.style && !mob.enraged && mob.hp<mob.maxHp*.3) {
        mob.enraged = true;
        mob.speed *= 1.18;
        floatText('Power Up',mob.x,mob.y-130,'#ffd08d',21);
      }
      // Un común listo para golpear a quemarropa no se detiene a iniciar un hechizo.
      if(!quick||distance>reach||run.time<mob.nextHit)pickEnemySkill(mob,distance);
      if (!mob.cast && !mob.chain?.length && distance<=reach && run.time>=mob.nextHit) {
        const double=(mob.elite||mob.king||mob.huntLeader)&&run.time>=(mob.doubleAt??0);
        if(double){
          mob.doubleAt=run.time+5;
          floatText('×2',mob.x,mob.y-80,'#ffbf82',18);
        }
        const windup=quick?Math.min(mob.windup,distance<=mob.radius+8 ? .07 : .14):mob.windup;
        mob.attack={age:0,windup,duration:windup+Math.max(double ? .24 : 0,mob.recovery),melee:true,double};
        mob.nextHit = run.time+mob.delay;
      }
    }
    const walking = mob.combat?.movement!=='stationary' && !stunned && !resting && !mob.cast && !mob.attack &&
      (!mob.combat||mob.phaseAI==='position') && (distance>reach-5||mob.model==='skel_archer'||mob.stepUntil>run.time||mob.combat&&target!==hero);
    // El jefe recupera distancia al quedar rezagado. En contacto conserva su velocidad propia.
    const pursuit = mob.king ? clamp((distance-mob.radius-45)/100,0,1)*100 : 0;
    let speed = walking ? (mob.speed+pursuit)*(court(mob)?.pace||1)*(mob.slowUntil>run.time ? .45 : mob.gearSlowUntil>run.time?1-mob.gearSlow:1) : 0;
    if(mob.combat?.movement==='intercept'){
      if(walking)speed*=hopSpeed(mob,elapsedStep);
      else mob.hopHeight=0;
    }
    if(regrouping&&walking){
      // La pérdida de control es gradual. Los hostiles mantienen un cerco lento.
      const t=clamp((beat().tick-56-mob.squad*1.4)/9,0,1);
      const hostile=mob.combat?.movement==='intercept'||mob.flank||mob.combat?.special?.range>300;
      const approach=hostile?.32:.6*(1-t);
      const orbit=target===hero?(hostile?.53*t:.10*t*Math.sin(run.time*2+mob.squad))*(mob.side||1):0;
      shiftEnemy(mob,((ux*approach-uy*orbit)*speed+mob.kx)*elapsedStep,((uy*approach+ux*orbit)*speed+mob.ky)*elapsedStep);
    }else if(walking&&mob.style&&target===hero){
      speed=steerBoss(mob,distance,ux,uy,speed,dt);
    }else if(walking&&target===hero&&(mob.flankSign||mob.intercept)&&distance>145&&!mob.intent){
      const turn=mob.flankSign?.72*mob.flankSign:clamp(((hero.vy||0)*ux-(hero.vx||0)*uy)/220,-.62,.62);
      const c=Math.cos(turn),s=Math.sin(turn);
      shiftEnemy(mob,((ux*c-uy*s)*speed+mob.kx)*elapsedStep,((uy*c+ux*s)*speed+mob.ky)*elapsedStep);
    }else if(walking&&mob.combat&&target===hero&&mob.combat.movement!=='pursuit'&&mob.combat.movement!=='intercept'){
      steerField(mob,distance,reach,ux,uy,speed,elapsedStep);
    }else if(!mob.intent?.pattern.threatCost){
      shiftEnemy(mob,(ux*speed+mob.kx)*elapsedStep,(uy*speed+mob.ky)*elapsedStep);
      if(mob.intent&&Math.hypot(mob.x-mob.intent.fromX,mob.y-mob.intent.fromY)>footRadius)endRoleAttack(mob,true);
    }
    mob.kx *= drag;
    mob.ky *= drag;
    if(walking&&(!mob.combat||speed))mob.step+=elapsedStep*(3+speed*.115);

    // El diámetro máximo de colisión cabe en una celda de 128 px.
    const cell=Math.floor(mob.x/128)+128*Math.floor(mob.y/128);
    for(const offset of neighborOffsets) {
      const neighbors=cells[cell+offset];
      if(!neighbors) continue;
      for(const other of neighbors) {
        const ax = mob.x-other.x, ay = mob.y-other.y;
        const compact=mob.combat?.movement==='compact'&&other.combat===mob.combat;
        const gap = (mob.radius+other.radius)*(compact?.87:1);
        if (Math.abs(ax)>=gap || Math.abs(ay)>=gap) continue;
        const apart = Math.hypot(ax,ay) || .01;
        if (apart>=gap) continue;
        const push = (gap-apart)*.34/apart;
        if (!mob.cast&&!mob.intent&&mob.combat?.movement!=='stationary') {
          shiftEnemy(mob,ax*push,ay*push);
        }
        if (!other.cast&&!other.intent&&other.combat?.movement!=='stationary') {
          shiftEnemy(other,-ax*push,-ay*push);
        }
      }
    }
    const bucket=cells[cell]??=[];
    if(!bucket.length)used.push(bucket);
    bucket.push(mob);
    mob.x = fieldX(mob.x,150);
    mob.y = fieldY(mob.y,148,196);
  }
  hero.crowding=Math.max(.48,1-.15*overlap);
  for(const bucket of used)bucket.length=0;
  used.length=0;
}

function drawThreats() {
  for (const mark of run.marks) {
    if(mark.pattern){drawRoleMark(mark,false);continue}
    if (mark.mob.hp<=0) continue;
    const {age,key,zones} = mark;
    const armed = age>=mark.arming;
    if(!armed)mark.shown=true;
    const progress = age<0 ? 1+age/mark.max : armed ? 1 : age/mark.arming;
    const poison = mark.art?.status==='poison'||['poison','mist','venom'].includes(key);
    const water=key==='water'||key==='coldVolley';
    const edge = poison ? '#f5d2ff' : water ? '#c1fdff' : '#ffb487';
    const color = key==='jellyFan'?'#f448a6':poison ? '#b22ddd' : water ? '#118edd' : '#f53328';
    ctx.save();
    if (armed && mark.linger<.5) ctx.globalAlpha = 1-age/mark.linger;
    const shot=key==='fire'||key==='spray'||key==='jellyFan'||mark.art?.shape==='fan';
    if(shot&&!armed){shooterCue(mark.mob,progress,edge);ctx.restore();continue}
    if(armed&&mark.mob?.kind==='choco'&&(key==='stone'||key==='barrage')){
      for(const z of zones)spellTile(9,z.x,z.y,2*z.r,2*z.r);
      ctx.restore();continue;
    }
    if(key==='arrows'){
      if(!armed)shooterCue(mark.mob,progress,edge);
      for(const z of zones){
        const d=z.w*(progress-.5);
        ellipse(z.x+d*Math.cos(z.a),z.y+d*Math.sin(z.a),6,6,'#ffde9b');
      }
      ctx.restore();continue;
    }
    const field=mark.art?.life||['oil','mist','venom'].includes(key);
    if(mark.art?.shape==='jump'){ctx.restore();continue}
    if(armed&&mark.art?.shape==='gravity'){
      drawGravity(zones[0],age,true);
      ctx.restore();continue;
    }
    if(field)ctx.globalAlpha*=.29+.07*Math.sin((age+mark.max)*5);
    for(const z of zones){
      if(!z.r&&(mark.destination||mark.art?.shape==='formation')){rushCue(z);continue}
      ctx.save();
      ctx.translate(z.x,z.y);
      if(armed&&z.vx!=null&&isArcher(mark.mob)){
        drawArrow(0,0,Math.atan2(z.vy,z.vx));ctx.restore();continue;
      }
      if (!z.r){ctx.rotate(z.a);ctx.globalAlpha*=.48}
      ctx.beginPath();
      if (z.r) {
        if(z.half){
          const left=z.a-z.half,right=z.a+z.half;
          ctx.arc(0,0,z.r,left,right);
          if(z.inner)ctx.arc(0,0,z.inner,right,left,true);
          else ctx.lineTo(0,0);
          ctx.closePath();
        }else{
          ctx.arc(0,0,z.r,0,TAU);
          if(z.inner){
            ctx.moveTo(z.inner,0);
            ctx.arc(0,0,z.inner,0,TAU,true);
          }
        }
      } else {
        ctx.rect(-z.w/2,-z.h/2,z.w,z.h);
      }
      ctx.strokeStyle = '#441126be';
      ctx.lineWidth = field?1:shot?2:5;
      ctx.stroke();
      ctx.strokeStyle = edge;
      ctx.lineWidth = field?1:2;
      ctx.stroke();
      ctx.fillStyle = color+(armed ? 'ae' : '58');
      ctx.fill();
      ctx.clip();
      if (!armed) {
        ctx.fillStyle = color+'91';
        if (z.r) ellipse(0,0,z.inner+(z.r-z.inner)*progress,z.inner+(z.r-z.inner)*progress,color+'9f');
        else ctx.fillRect(-z.w/2,-z.h/2,z.w*progress,z.h);
      } else if(key==='jellyFan'){
        ellipse(0,0,12,12,'#ff85c4');
        ellipse(-4,-6,5,3,'#fff4fd');
        ellipse(-5,2,1.5,3,'#60253c');
        ellipse(5,2,1.5,3,'#60253c');
      } else if (key==='fire') {
        spark(0,0,18,'#fff3aa');
        ellipse(0,0,7,7,'#fff');
      } else if (key==='oil') {
        for (let i=0;i<14;i++) spark(-145+22*i,10*Math.sin(i+age*9),12,'#ffdb7c');
      }
      ctx.restore();
    }
    ctx.restore();
  }
}

// Reubicar recortes a resolución nativa. Se conservan sus anclas y su orden ACT.
function packFrames(ids,source,limit){
  const boxes=new Map();
  let x=0,y=0,row=0,width=0;
  for(const id of [...ids].sort((a,b)=>source[b][3]-source[a][3])){
    const [,,w,h]=source[id];
    if(x+w>limit){y+=row;row=x=0}
    boxes.set(id,[x,y]);
    x+=w;row=Math.max(row,h);width=Math.max(width,x);
  }
  return {boxes,width,height:y+row};
}

// Celeste sobre el pelaje claro. Separar los recortes conserva la transparencia,
// los sombreados y el atlas compartido, incluso al abrir el juego desde disco.
let eclipseAtlas,eclipseFalls;
function eclipseSheet(sequences,source,image){
  const ids=new Set();
  for(const frames of sequences)for(const [id] of frames)ids.add(id);
  const {width,height,boxes}=packFrames(ids,source,512);
  const raw=document.createElement('canvas'),sheet=document.createElement('canvas');
  raw.width=sheet.width=width;raw.height=sheet.height=height;
  const from=raw.getContext('2d'),to=sheet.getContext('2d');
  if(!from||!to)return null;
  for(const [id,[x,y]] of boxes){
    const [sx,sy,w,h]=source[id];
    from.drawImage(image,sx,sy,w,h,x,y,w,h);
  }
  to.fillStyle='#87d5ff';
  to.fillRect(0,0,width,height);
  to.globalCompositeOperation='multiply';
  to.drawImage(raw,0,0);
  to.globalCompositeOperation='destination-in';
  to.drawImage(raw,0,0);
  to.globalCompositeOperation='source-over';
  raw.width=0;
  return {sheet,boxes};
}
function prepareEclipse(){
  const clips=atlasFrames.clips.eclipse;
  const tinted=eclipseSheet(Object.values(clips),atlasFrames.boxes,images.sprites);
  if(!tinted)return;
  const boxes={};
  for(const [id,[x,y]] of tinted.boxes){
    const [,,w,h]=atlasFrames.boxes[id];
    boxes[id]=[x,y,w,h];
  }
  eclipseAtlas={sheet:tinted.sheet,boxes,clips:{eclipse:clips}};
}

// El primer uso del PNG de 41 MiB durante una baja puede detener el dibujo.
// Preparar solo las especies de la ruta y retener los píxeles entre tramos.
// Cada atlas regional mantiene su propia numeración de recortes.
function fallSheet(id){
  const extra=falls.boxes[id][4];
  return extra===5?images.geffen:extra===4?images.desierto:images.falls;
}
for(const atlas of [desertFrames,geffenFrames]){
  const ids=new Map();
  for(const [kind,poses] of Object.entries(atlas.deaths)){
    falls.deaths[kind]=poses.map(seq=>seq.map(([id,x,y])=>{
      if(!ids.has(id))ids.set(id,falls.boxes.push(atlas.boxes[id])-1);
      return [ids.get(id),x,y];
    }));
  }
}
function prepareFalls(route){
  const region=regions[route];
  // Los visitantes excepcionales usan fallSheet directamente si no caben en el atlas regional.
  const kinds=new Set([...region.mobs,...branchLeaders,region.hunt.guard,'mimic']);
  for(const mix of fieldWavesByRoute[route])for(const kind in mix)kinds.add(kind);
  for(const sector of region.sectors){
    kinds.add(sector.boss);
    if(sector.alternate)kinds.add(sector.alternate);
    for(const kind of sector.featured)kinds.add(kind);
    if(enemyCycles[sector.boss]?.includes('angels'))kinds.add('poporing');
  }
  if(kinds.has('eclipse')&&!eclipseFalls){
    eclipseFalls=eclipseSheet(falls.deaths.eclipse,falls.boxes,images.falls);
  }
  const ids=new Set();
  for(const kind of kinds)for(const seq of falls.deaths[kind])for(const [id] of seq)ids.add(id);
  const {width,height,boxes}=packFrames(ids,falls.boxes,1024);
  if(height>4096)return null;
  const sheet=document.createElement('canvas');
  sheet.width=width;sheet.height=height;
  const g=sheet.getContext('2d');
  if(!g)return null;
  g.imageSmoothingEnabled=false;
  for(const [id,[x,y]] of boxes){
    const [sx,sy,w,h]=falls.boxes[id];
    g.drawImage(fallSheet(id),sx,sy,w,h,x,y,w,h);
  }
  return {route,sheet,boxes};
}

// El atlas original comparte poses entre orientaciones. Reunir cada recorte
// una vez permite aplicar el filtro de color a la hoja entera, a escala nativa.
function reserveTint(cache,bytes){
  const limit=48*1024*1024;
  if(bytes>limit)return false;
  while((run.tintBytes||0)+bytes>limit){
    let oldest=Infinity,owner,key;
    for(const entry of cache.values())for(const k in entry.sheets){
      const age=entry.used[k];
      if(age<oldest&&!(run.time!=null&&age>run.time-.5)){
        oldest=age;owner=entry;key=k;
      }
    }
    if(!owner)return false;
    run.tintBytes-=owner.width*owner.height*4;
    owner.sheets[key].width=0;
    delete owner.sheets[key];delete owner.used[key];
  }
  return true;
}
function tintedFrames(kind,atlas,hue){
  const cache=run.tints??=new Map();
  let entry=cache.get(kind);
  // Escalonar las apariciones simultáneas. Hasta tener hoja se usa el filtro original.
  if(run.tintBuilt&&!entry?.sheets[hue])return null;
  if(!entry){
    const ids=new Set();
    for(const clip of Object.values(atlas.clips[kind]))for(const frame of clip)ids.add(frame[0]);
    entry={...packFrames(ids,atlas.boxes,768),sheets:{},used:{}};
    cache.set(kind,entry);
  }
  if(!entry.sheets[hue]){
    const {width,height,boxes}=entry;
    // Limitar el coste de futuras especies grandes. Fuera del presupuesto se
    // conserva la ruta de dibujo original con filtro por fotograma.
    const bytes=width*height*4;
    if(height>4096||!reserveTint(cache,bytes))return null;
    const raw=document.createElement('canvas'),sheet=document.createElement('canvas');
    raw.width=sheet.width=width;raw.height=sheet.height=height;
    const from=raw.getContext('2d'),to=sheet.getContext('2d');
    if(!from||!to)return null;
    from.imageSmoothingEnabled=false;
    for(const [id,[dx,dy]] of boxes){
      const [sx,sy,w,h,extra]=atlas.boxes[id];
      from.drawImage(atlas.sheet||spriteSource(extra),sx,sy,w,h,dx,dy,w,h);
    }
    if(hue==='venom'){
      // Una composición por hoja compacta. No releer el atlas en cada fotograma.
      to.drawImage(raw,0,0);
      to.globalCompositeOperation='source-atop';
      to.fillStyle='rgba(155,66,217,.43)';
      to.fillRect(0,0,width,height);
    }else{
      to.filter='hue-rotate('+hue+'deg) saturate(1.7)';
      to.drawImage(raw,0,0);
    }
    raw.width=0;
    entry.sheets[hue]=sheet;
    run.tintBuilt=true;
    run.tintBytes=(run.tintBytes||0)+bytes;
  }
  entry.used[hue]=run.time||0;
  return entry;
}

function drawMobFrame(mob,atlas,frames,tick){
  const [id,dx,dy]=frames[Math.floor(tick)%frames.length];
  const [sx,sy,w,h,extra]=atlas.boxes[id];
  const {elite,variant,scale}=mob;
  let source=atlas.sheet||spriteSource(extra),left=sx,top=sy,filtered=false;
  const golden=mob.branchRole==='runner'&&mob.kind==='poring';
  if(mob.gearVenom){
    const entry=tintedFrames(mob.model||mob.kind,atlas,'venom');
    if(entry){source=entry.sheets.venom;[left,top]=entry.boxes.get(id)}
  }else if(elite||variant||golden||mob.kind==='scorpion_king'){
    const hue=mob.kind==='scorpion_king'?312:golden?67:elite?52:variant==='swift'?129:263;
    const entry=tintedFrames(mob.model||mob.kind,atlas,hue);
    if(entry){
      source=entry.sheets[hue];
      [left,top]=entry.boxes.get(id);
    }else{
      ctx.save();
      ctx.filter='hue-rotate('+hue+'deg) saturate(1.7)';
      filtered=true;
    }
  }
  ctx.drawImage(source,left,top,w,h,Math.round(mob.x)+Math.round(dx*scale),
    Math.round(mob.y)+Math.round(dy*scale),Math.round(w*scale),Math.round(h*scale));
  if(filtered)ctx.restore();
}

function drawEnemy(mob) {
  if(mob.branchRole==='gate'){
    castCircle(mob.x,mob.y-26,35,1);
    label('◆ '+Math.ceil(100*mob.hp/mob.maxHp)+' %',mob.x,mob.y-66,15,'#edcdff');
    return;
  }
  const {x,y,king,cast,elite,variant} = mob,attack=mob.attack||mob.sparPose;
  shadow(x,y,mob.radius+4);
  if (cast && cast.max&&!cast.pattern) {
    const size = mob.radius+36;
    castCircle(x,y,size);
  }
  if (mob.wallUntil>run.time) ellipse(x,y,mob.radius+21,23,'#c937b5ad');
  if(mob.event?.type==='sacrifice')label('◆',x,y-54,16,'#e3c7ff');
  if (elite) ellipse(x,y,mob.radius+4,13,'#ffd44f80');
  if(mob.captain)label(mob.captain,x,y-87,15,'#ffe498');
  else if(mob.specialty&&mob.hit)label(mob.specialty,x,y-64,13,'#ffe498');
  if (variant) ellipse(x,y,mob.radius+4,8,variant==='swift' ? '#89ff8785' : '#c578ff94');
  const motion=cast?.art?.shape;
  const lifting=motion==='jump'&&cast.age>-.4;
  const fading=motion==='blink'&&cast.age>-.42||cast?.pattern?.teleport&&!cast.moved;
  const jumping=cast?.pattern?.shape==='jump'&&mob.phaseAI==='execute';
  const raised=jumping||lifting||fading||mob.hopHeight||mob.guardUntil>run.time;
  if(raised){
    ctx.save();
    if(mob.hopHeight)ctx.translate(0,-mob.hopHeight);
    else if(jumping){
      const t=clamp(1+cast.age/cast.pattern.active,0,1);
      ctx.translate(0,-200*t*(1-t));
    }else if(lifting){
      const t=1+cast.age/.4;
      ctx.translate((cast.destination.x-x)*t,(cast.destination.y-y)*t-210*t*(1-t));
    }
    else ctx.globalAlpha*=fading?.24:.6;
  }
  const clip = 'attack'+mob.face;
  const atlas=mob.model?visitorFrames:spriteAtlas(mob.kind),clips=atlas.clips[mob.model||mob.kind];
  if(mob.cargo)lootIcon(ctx,mob.cargo,x,y-48,14);
  const frames = clips[clip];
  if (attack && frames?.length) {
    const tick = Math.min(frames.length-1,frames.length*attack.age/attack.duration);
    drawMobFrame(mob,atlas,frames,tick);
  } else {
    // Wolf solo tiene la pose compartida idle. Rocker y los líderes tienen ocho.
    const idle=clips['idle'+mob.face]?'idle'+mob.face:'idle';
    const pose=mob.kind==='ant_egg'||mob.frozenUntil>run.time||mob.stoneUntil>run.time||mob.phaseAI==='recovery'||mob.exposedUntil>run.time?idle:mob.hit?'hit'+mob.face:mob.hunt&&!mob.hunt.awake?idle:'walk'+mob.face;
    drawMobFrame(mob,atlas,clips[pose],mob.step);
  }
  if(raised)ctx.restore();
  if(mob.crossUntil>run.time)drawMagnusHit(mob,(mob.crossUntil-run.time)/.22);
  if(mob.lexHits>0&&mob.lexUntil>run.time)spellTile(57,x,y-44-mob.radius,30);
  if(mob.stoneUntil>run.time&&!(mob.endureUntil>run.time))spellTile(7,x,y-mob.radius,2.7*mob.radius,3.2*mob.radius);
  if(mob.sleepUntil>run.time)label('Zz',x,y-70,14,'#cfdeff');
  if(mob.frozenUntil>run.time)drawIce(mob,freezeFrames.block,.72);
  const top = y-(mob.kind==='king' ? 151 : king ? 130 : mob.huntLeader ? 142 : elite ? 96 : 73);
  if(mob.huntLeader)label('★ '+monsters[mob.kind].name+' · '+propertyName(mob.kind),x,top-36,16,'#e9bcff');
  if(feastTarget(mob))label('◆',x,top,19,'#ffd96a');
  else if(mob.healer)label('+',x,top,16,'#9cfdbf');
  if (elite) spark(x,top,10,'#ffdb48');
  if (mob.stunUntil>run.time) {
    for (let i=0;i<3;i++) spark(x+20*Math.cos(i*2.1+elapsed*6),top+6*Math.sin(i*2.1+elapsed*6),6,'#ffed8b');
  } else if (cast && cast.max&&!cast.pattern) {
    label(cast.name,x,top-14,16,'#ffedb8');
    ctx.fillStyle = '#342330';
    ctx.fillRect(x-45,top-8,90,8);
    ctx.fillStyle = '#ffb45d';
    ctx.fillRect(x-43,top-6,86*(1+cast.age/cast.max),4);
  }
  if (mob.hp<mob.maxHp && !king) {
    ctx.fillStyle = '#3d1a29';
    ctx.fillRect(x-16,y+14,32,5);
    ctx.fillStyle = '#ff8a87';
    ctx.fillRect(x-15,y+15,30*mob.hp/mob.maxHp,3);
  }
}
