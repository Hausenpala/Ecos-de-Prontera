'use strict';

const cardTraits={
  poring:{pickup:15},fabre:{hp:5},lunatic:{crit:3},hornet:{pierceShot:40},rocker:{haste:6},creamy:{hasteHit:8},
  poporing:{venom:30},roda_frog:{hp:4,sp:4},smokie:{dodge:5},elder_wilow:{magic:8},golem:{heavyGuard:12},
  sand_man:{slowRes:25},vitata:{healing:10},andre:{normal:8},ork_warrior:{physicalGuard:8},orc_archer:{projectile:8},
  hunter_fly:{leech:1},argiope:{poisonRes:15},king:{kingPulse:80},eddga:{trail:30},phreeoni:{controlled:12},orc_lord:{wave:100},
  kobold_2:{heavy:5},kobold_3:{haste:3},kobold_archer:{shotRange:6},orc_skeleton:{physicalGuard:4},steel_chonchon:{speed:3},
  argos:{slowRes:12},poison_toad:{poisoned:5},ghoul:{sustain:2},nightmare:{chargeGuard:7},
  ant_egg:{hp:4},deniro:{areaGuard:6},piere:{physicalGuard:4},frilldora:{recovery:6},metaller:{shotGuard:5},
  side_winder:{poisoned:6},mummy:{pierce:5},verit:{speed:3},ancient_mummy:{heavyGuard:6},maya:{summon:10},scorpion_king:{venom:25}
};
for(const [id,values] of Object.entries(cardTraits))cardTable[id].effects=values;
const cardLinks=[
  ['andre','vitata',{normal:5,healing:5}],
  ['ork_warrior','orc_archer',{projectile:5,physicalGuard:5}],
  ['poporing','argiope',{poisoned:8}]
];
const traitCaps={haste:25,cdr:20,area:30,pierce:30,crit:25,speed:20,loot:25};
function buildTraits(p,set,cards){
  const t={source:{}},seen=new Set(),factor=Object.values(set).some(uid=>p.gear[uid].id==='formal')?1+intrinsicValues(p.gear[set.body]).affixPower/100:1;
  function add(uid,values){
    for(const [id,n] of Object.entries(values)){
      if(eventKey(id)==='passive')t[id]=(t[id]||0)+n;
      else if(n>(t[id]||0)){t[id]=n;t.source[id]=uid}
    }
  }
  for(const uid of Object.values(set)){
    if(seen.has(uid))continue;
    seen.add(uid);
    const item=p.gear[uid],a=item.affix;
    add(uid,intrinsicValues(item));
    if(item.imprint&&a)add(uid,{[a.effect]:a.value*factor});
    if(equipment[item.id].place==='feet')add(uid,{speed:item.plus*.3});
  }
  for(const id of cards){
    const values=cardTable[id].effects;
    if(values)add('card/'+id,values);
  }
  for(const [a,b,v] of cardLinks)if(cards.has(a)&&cards.has(b))add(a+'+'+b,v);
  for(const [k,cap] of Object.entries(traitCaps))if(t[k])t[k]=Math.min(cap,t[k]);
  return t;
}
// Los contadores viven solo durante la expedición. Cambiar de copia no reinicia su reloj.
function gearState(key){
  const uid=hero.stats.traits?.source[key];
  if(!uid)return;
  const states=hero.gearStates??=new Map(),id=uid+':'+key;
  if(!states.has(id))states.set(id,{count:0,next:0});
  return states.get(id);
}
function gearReady(key,every=1,delay=0){
  const s=gearState(key);
  if(!s||++s.count<every)return false;
  s.count=0;
  if(s.next>run.time)return false;
  s.next=run.time+delay;
  return true;
}
function gearHeal(n){
  if(!berserk()&&hero.hp>0)hero.hp=Math.min(hero.maxHp,hero.hp+Math.ceil(n*(1+(hero.stats.traits?.healing||0)/100)));
}
function gearTags(m){
  const elite=m.elite||m.king||m.huntLeader;
  return {elite,normal:!elite,boss:m.king,windup:!!m.cast||m.phaseAI==='windup'||m.attack?.age<m.attack?.windup,
    recovery:m.restUntil>run.time||m.exposedUntil>run.time,burrowed:m.cast?.key==='burrow',
    heavy:roMonsters[m.kind]?.size==='Large'||m.combat?.role==='blocker',
    poisoned:m.poisonedUntil>run.time,controlled:m.slowUntil>run.time||m.gearSlowUntil>run.time||m.stunUntil>run.time||m.frozenUntil>run.time};
}
function gearDamage(m,magic,skill,element){
  const t=hero.stats.traits;
  if(!t)return 1;
  const tags=gearTags(m);
  let n=(magic?t.magic:t.physical)||0;
  if(!magic&&skill)n+=t.physicalSkill||0;
  if(!magic&&!skill&&(t.closeHit||t.edgeHit)){
    const gap=dist(hero,m)-(m.radius||0);
    if(gap<=32)n+=t.closeHit||0;
    if(gap>=hero.stats.range*.75&&gap<=hero.stats.range)n+=t.edgeHit||0;
  }
  for(const k of ['normal','elite','windup','recovery','heavy','controlled','poisoned'])if(tags[k])n+=t[k]||0;
  if(t.aquatic&&roMonsters[m.kind]?.race==='Fish')n+=t.aquatic;
  if(t.exorcist&&roMonsters[m.kind]?.race==='Undead')n+=t.exorcist;
  if(element!=='neutral')n+=t.elemental||0;
  if(m.hp<m.maxHp*.25)n+=t.execute||0;
  if(magic&&t.steady&&gearState('steady').until>run.time)n+=t.steady;
  if(t.projectile&&(hero.damageCast?.projectile||!skill&&['bow','instrument'].includes(hero.stats.weaponType)))n+=t.projectile;
  if(hero.damageCast?.summon&&!hero.damageCast?.falcon)n+=t.summon||0;
  if(t.hunter){
    const s=gearState('hunter');
    if(s.target===m&&s.until>run.time)n+=s.count*t.hunter;
  }
  return 1+Math.min(40,n)/100;
}
const secondaryHit={procDepth:1,canTriggerProc:false};
function gearStrike(m,value,element='neutral',magic=false){
  if(!m||m.hp<=0||resolved())return;
  const damage=(magic?hero.stats.magic:hero.stats.power)*value/100;
  damageMob(m,damage,0,magic,true,false,element,secondaryHit);
}
function gearPulse(center,r,value,element='neutral'){
  ring(center.x,center.y,r,element==='fire'?'#ff9d65':'#f0d698',.26);
  for(const m of enemies)if(m.hp>0&&dist(m,center)<=r+m.radius)gearStrike(m,value,element);
}
function queueGearHit(m,n,element,magic){
  (hero.gearQueue??=[]).push({m,n,element,magic});
}
function gearPoison(m,amount,source='gear'){
  if(m.hp<=0||m.endureUntil>run.time||mobRates[m.kind]?.poison<=0)return;
  const cfg=poisonRules;
  const dot=m.gearVenom??={id:'poison',next:run.time+cfg.period,stacks:[],period:cfg.period};
  if(dot.stacks.length>=cfg.cap)dot.stacks.shift();
  dot.stacks.push({source,amount,tick:hero.stats.power*amount/100/cfg.turns});
  dot.left=cfg.turns;dot.amount=dot.stacks.reduce((n,s)=>n+s.amount,0);
  dot.damage=dot.stacks.reduce((n,s)=>n+s.tick,0);dot.source=source;
  m.poisonedUntil=dot.expiry=run.time+cfg.turns*cfg.period;
}
function gearHit(m,skill,crit){
  const t=hero.stats.traits;
  if(!t)return;
  if(t.hunter){
    const s=gearState('hunter');
    s.count=s.target===m&&s.until>run.time?Math.min(5,s.count+1):1;
    s.target=m;s.until=run.time+3;
  }
  if(t.leech&&gearReady('leech',10,5))gearHeal(hero.maxHp*t.leech/100);
  if(m.hp>0&&t.chill&&gearReady('chill',1,5)){
    m.gearSlowUntil=run.time+2*(m.king?.18:m.elite?.67:1);
    m.gearSlow=t.chill/100;
  }
  if(m.hp>0&&t.venom&&gearReady('venom',1,5))gearPoison(m,t.venom);
  if(skill||hero.basicConfirmed)return;
  hero.basicConfirmed=true;
  if(t.streak){
    const s=gearState('streak');
    s.count=crit?0:Math.min(20,s.count+t.streak);
  }
  if(t.poison&&gearReady('poison',5))gearPoison(m,t.poison);
  if(t.cleave&&gearReady('cleave',5,1))queueGearHit({x:m.x,y:m.y,r:70},t.cleave);
  if(t.extra&&gearReady('extra',5))queueGearHit(m,t.extra);
  if(t.pierceShot&&gearReady('pierceShot',5)){
    const d=dist(hero,m)||1,x=(m.x-hero.x)/d,y=(m.y-hero.y)/d;
    let next,nearest=180;
    for(const unit of enemies){
      const dx=unit.x-m.x,dy=unit.y-m.y,k=dx*x+dy*y;
      if(unit!==m&&unit.hp>0&&k>0&&k<nearest&&Math.abs(dx*y-dy*x)<unit.radius+12){nearest=k;next=unit}
    }
    if(next){launchProjectile(next,'arrow',880);queueGearHit(next,t.pierceShot)}
  }
}
function gearKill(m){
  const t=hero.stats.traits;
  if(!t||m.summoned)return;
  if(m.elite||m.king)gearReward('eliteMana');
  if(t.sustain&&gearReady('sustain',15,5))gearHeal(t.sustain);
  if(t.kingPulse&&gearReady('kingPulse',30,8)){
    gearHeal(hero.maxHp*.02);queueGearHit({x:hero.x,y:hero.y,r:134},t.kingPulse);
  }
  if(t.spread&&m.gearVenom?.left&&gearReady('spread',1,3)){
    let n=0;
    for(const a of enemies)if(a!==m&&a.hp>0&&dist(a,m)<140){
      gearPoison(a,m.gearVenom.amount*m.gearVenom.left/3*t.spread/100);
      if(++n===3)break;
    }
  }
}
function gearReward(key,delay=0){
  const bonus=hero.stats.traits?.[key];
  if(!bonus||!gearReady(key,1,delay))return;
  if(key==='clearHeal')gearHeal(hero.maxHp*bonus/100);
  else hero.sp=Math.min(hero.maxSp,hero.sp+hero.maxSp*bonus/100);
}
function gearCast(target){
  const t=hero.stats.traits;
  if(t?.echo&&gearReady('echo',5)){
    const m=target&&target!==hero&&target.hp>0?target:nearestMonster();
    if(!m)return;
    // Un solo eco por lanzamiento. Evitar que el daño escale sin límite con la horda.
    queueGearHit(m,t.echo,'neutral',true);
    let left=3;
    for(const nearby of enemies){
      if(nearby===m||nearby.hp<=0||dist(nearby,m)>85+nearby.radius)continue;
      queueGearHit(nearby,t.echo,'neutral',true);
      if(!--left)break;
    }
  }
}
function gearDefense(m,magic,heavy,shape){
  const t=hero.stats.traits;
  if(!t)return 1;
  let n=(t.guardAll||0)+(magic?t.magicGuard||0:t.physicalGuard||0);
  n+=heavy?(t.heavyGuard||0)+(magic?0:t.heavyPhysical||0):t.small||0;
  if(['dash','rush','charge'].includes(shape))n+=t.chargeGuard||0;
  else if(['shot','fan','arrows','fire','spray','jellyFan'].includes(shape))n+=t.shotGuard||0;
  else if(shape&&!['touch','front','contact'].includes(shape))n+=t.areaGuard||0;
  if(t.density){
    let count=0;
    for(const a of enemies)if(a.hp>0&&dist(a,hero)<=90&&++count*t.density>=16)break;
    n+=Math.min(16,count*t.density);
  }
  if(heavy&&t.seal&&gearReady('seal',1,12))n+=t.seal;
  else if(t.block&&gearReady('block',1,8))n+=t.block;
  return 1-Math.min(35,n)/100;
}
function gearHurt(m,heavy){
  const t=hero.stats.traits;
  if(!t||hero.hp<=0)return;
  if(t.hasteHit&&gearReady('hasteHit',1,8))gearState('hasteHit').until=run.time+3;
  if(t.reflect&&gearReady('reflect',1,4))queueGearHit(m,t.reflect);
  if(heavy&&t.wave&&gearReady('wave',1,12))queueGearHit({x:hero.x,y:hero.y,r:144},t.wave);
}
function tickGear(dt){
  const t=hero.stats.traits;
  if(!t)return;
  if(t.steady){
    const s=gearState('steady');
    s.count=hero.moving?0:s.count+dt;
    if(s.count>=2)s.until=run.time+1.5;
  }
  if(t.stride){
    const s=gearState('stride');
    s.count=clamp(s.count+dt*(hero.moving?t.stride:-2),0,12);
  }
  if(t.fire&&enemies.length&&gearReady('fire',1,5))gearPulse(hero,96,t.fire,'fire');
  if(t.trail&&hero.moving&&gearReady('trail',1,8)){
    hero.flameTrail={next:run.time,left:3};
  }
  if(t.trail&&hero.flameTrail?.left&&hero.flameTrail.next<=run.time){
    hero.flameTrail.next++;hero.flameTrail.left--;
    effects.push({type:'fire',x:hero.x,y:hero.y,radius:54,life:.6,max:.6});
    gearPulse(hero,54,t.trail,'fire');
  }
  if(hero.gearQueue?.length){
    const queue=hero.gearQueue;
    hero.gearQueue=[];
    for(const {m,n,element,magic} of queue){
      if(m.r)gearPulse(m,m.r,n,element);
      else gearStrike(m,n,element,magic);
    }
  }
}
function tickGearVenom(m){
  const dot=m.gearVenom;
  if(!dot)return;
  while(m.hp>0&&dot.left&&dot.next<=run.time+1e-8){
    dot.next+=dot.period;dot.left--;
    damageMob(m,{low:dot.damage,high:dot.damage},0,false,true,false,'poison',{...secondaryHit,periodic:true,source:dot.source});
  }
  if(!dot.left||m.hp<=0)delete m.gearVenom;
}
