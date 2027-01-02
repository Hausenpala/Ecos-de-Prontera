'use strict';

// RO skills compressed for a single expedition. Prerequisites are ranks in this run.
// References: https://ratemyserver.net/index.php?page=skill_db&jid=11 (also 0,1,2,3,7,9,23,4307)
const berserk=()=>hero?.buffs?.lk_berserk>run?.time;
function rollSkillRanks(roll=Math.random(),luck=0){
  const extra=.006*luckCurve(luck);return roll<.004+extra*.2?3:roll<.054+extra?2:1;
}
function draftSize(luck,random=Math.random){
  const chance=.75*luckCurve(luck);
  return chance>0&&random()<chance?5:4;
}
// La lista de intérpretes la aporta el grupo. Cada uno paga sus propias auras.
const auraRadius=148, auraPeriod=3;
function auraRanksFor(receiver,party,now){
  const ranks={};
  for(const source of party){
    if(source.hp<=0||dist(receiver,source)>auraRadius)continue;
    for(const [id,until] of Object.entries(source.performing||{})){
      if(until>now&&!source.disabledSkills?.[id]&&source.skills[id])
        ranks[id]=Math.max(ranks[id]||0,source.skills[id]);
    }
  }
  return ranks;
}
// La recarga de utilidades y mejoras queda fija. Los ataques se clasifican por su fuente.
const cooldownTypes={};
const physicalAttacks=new Set(['as_venomdust','ht_landmine','ht_claymoretrap','ht_freezingtrap',
  'ba_dissonance','dc_uglydance','cg_tarotcard','cg_moonlit','tf_throwstone','tf_invenom','as_sonicblow','as_grimtooth','as_venomknife',
  'asc_meteorassault','doubleBash','sm_bash','sm_magnum','kn_bowlingbash','kn_pierce','kn_brandishspear',
  'kn_spearboomerang','lk_spiralpierce','lk_headcrush','lk_jointbeat','ac_double','ac_shower','ac_chargearrow',
  'ht_phantasmic','ht_blitzbeat','sn_falconassault','sn_sharpshooting','ba_musicalstrike','dc_throwarrow','cg_arrowvulcan']);
function cooldownFor(skill,stats){
  const kind=skill.cooldownType||cooldownTypes[skill.id];
  const reduction=kind==='magic'?stats.magicCDR:kind==='physical'?stats.physicalCDR:0;
  return skill.delay*(1-reduction);
}
const {
  initSkills, manualSkill, grantSignature, syncSkills, chooseSkill, showSkills, handleSkillMenu, skillHUD, updateSkillHUD,
  skillBonuses, skillOnBasic, skillGuard, updateSkills, drawSkillEffects, school
} = (() => {
  const book = {};
  const aura=(id,name,max,describe,cost,need={})=>{
    book[id]={id,name,max,describe,cost,need,icon:id,aura:true,delay:auraPeriod};
  };
  const passive = (id,name,max,describe,need={}) => {
    book[id] = {id,name,max,describe,need,icon:id};
  };
  const active = (id,name,max,describe,cost,delay,cast,use,options={}) => {
    book[id] = {id,name,max,describe,cost,delay,cast,use,icon:id,need:{},...options};
  };
  // La vista previa y cada impacto comparten el intervalo del lanzamiento.
  function bounds(physical,magical=0){
    const s=hero.stats,spell=magical*(hero.spellFactor||1);
    return {low:s.powerLow*physical+s.magicLow*spell,high:s.power*physical+s.magic*spell};
  }
  const scaledHit=({low,high},factor)=>({low:low*factor,high:high*factor});
  function offensive(id,name,max,describe,cost,delay,cast,damage,use,options){
    active(id,name,max,describe,cost,delay,cast,(target,r)=>use(target,r,damage(r)),{...options,damage});
  }
  const cap=id=>id===hero.copySkill?Math.min(3,book[id].max):book[id]?.max||5;
  const rank = id => Math.min(cap(id),(hero.skills?.[id]||0)+(hero.cardSkills?.has(id)?1:0));
  const activeBuff = id => hero.buffs?.[id] > run.time;
  const percent = n => Math.round(100*n)+' %';
  const matk = () => hero.stats.magic*(hero.spellFactor||1);
  // Un golpe diferido o una trampa conserva la propiedad del lanzamiento.
  let currentElement;
  function withElement(element,fn,cast={}){
    const previous=currentElement,priorCast=hero.damageCast;
    currentElement=element;
    hero.damageCast=cast;
    try {return fn()} finally {currentElement=previous;hero.damageCast=priorCast}
  }
  const hit = (mob,base,force=100,magic=false) => damageMob(mob,base,force,magic,true,false,currentElement);
  const inside = (mob,center,r) => mob.hp>0 && dist(mob,center)<=r+mob.radius;
  const around = (center,r) => enemies.filter(m=>inside(m,center,r));
  const crowd = (mob) => mob.king || around(mob,95).length>=2;
  const cc = (mob,seconds,stun=false) => {
    const key = stun?'stunUntil':'slowUntil';
    const duration = seconds*(mob.king ? .18 : mob.elite ? .67 : 1);
    mob[key] = Math.max(mob[key]||0,run.time+duration);
    if(stun&&mob.intent&&!(mob.endureUntil>run.time))endRoleAttack(mob,true);
  };
  const heal = n => {
    if(berserk())return;
    const total=Math.ceil(n*school.clergyScale("heal")*(1+(hero.stats.traits?.healing||0)/100+.04*rank('hp_meditation')+.05*rank('am_learning'))-1e-9);
    const amount=Math.min(total,hero.maxHp-hero.hp);
    school.overflow(total-amount);
    hero.hp += amount;
    floatText('+'+amount,hero.x,hero.y-55,'#98ff92');
    ring(hero.x,hero.y,48,'#a1ffcf');
  };
  const fire = (m,r=47) => effects.push({type:'fire',x:m.x,y:m.y,radius:r,life:.31,max:.31});
  const buff = (id,duration) => {
    hero.buffs[id] = run.time+duration;
    ring(hero.x,hero.y,68,'#b9fcff');
    recalculate();
  };
  // Cola por expedición. Se detiene con los menús y solo vive en el mapa actual.
  function later(delay,perform) {
    if(delay<=0) perform();
    else hero.strikes.push({at:run.time+delay,perform,cast:hero.damageCast,element:currentElement});
  }
  function tickStrikes() {
    const pending=hero.strikes;
    hero.strikes=[];
    for(const event of pending) {
      if(event.at<=run.time+1e-7) withElement(event.element,event.perform,event.cast);
      else hero.strikes.push(event);
    }
  }
  function barrage(targets,n,damage,style='impact',finalForce=100,interrupt=false) {
    const magic=style!=='impact';
    const cue={impact:'_enemy_hit_normal2',spirit:'_enemy_hit_normal2',frost:'ef_icearrow',lightning:'ef_lightbolt',fire:'ef_firearrow'}[style];
    const bolt=style==='frost'||style==='fire';
    const sonic=hero.damageCast?.id==='as_sonicblow';
    if(sonic){
      effects.push({type:'sonic',target:targets[0],life:1.19,max:1.19});
      play('assasin_sonicblow',.23);
    }
    if(bolt)for(let i=0;i<n;i++)later(i*.24,()=>{
      for(const u of targets)if(u.hp>0)effects.push({type:style==='fire'?'flameBolt':'iceBolt',target:u,life:.18,max:.18});
    });
    for(let i=0;i<n;i++) later(bolt?.18+.24*i:i*(magic?.175:.155),()=>{
      let heard=false;
      for(const unit of targets) {
        if(unit.hp<=0)continue;
        if(!heard&&!sonic)play(cue,magic ? .10 : .075);
        heard=true;
        if(style==='spirit')ring(unit.x,unit.y,42,'#ecd0ff');
        else if(bolt)flash(style==='fire'?'detonate':'iceBreak',unit.x,unit.y,29,.19);
        else flash(style,unit.x+(i%2?6:-6),unit.y-(magic?0:19),magic?42:29,.17);
        if(style==='frost')cc(unit,1.7);
        if(interrupt&&i===0)cc(unit,.32,true);
        hit(unit,damage,i===n-1?finalForce:36,magic);
      }
    });
  }
  function shoot(target,power,delay,offset=0) {
    later(delay,()=>{
      if(target.hp<=0)return;
      play('attack_bow',.12);
      const flight=launchProjectile(target,'arrow',900,offset);
      later(flight,()=>{
        if(target.hp<=0)return;
        flash('impact',target.x,target.y-21,24,.15);
        play('_hit_arrow',.09);
        hit(target,power,80);
      });
    });
  }
  function gearRadius(r,magic,control){
    const t=hero.stats.traits;
    return !t?r:r*(1+Math.min(30,(t.area||0)+(magic?0:t.physicalArea||0)+(control?t.controlArea||0:0))/100);
  }
  function pulse(center,r,damage,magic,color,force=120,slow=0,control=false) {
    if(!center.gearArea)r=gearRadius(r,magic,control||slow);
    if(hero.damageCast?.id==='sm_magnum')flash('flameWave',center.x,center.y,r,.35);
    else if(hero.damageCast?.id==='tf_invenom')flash('venomPulse',center.x,center.y,r,.32);
    else if(color==='fire')fire(center,r);
    else if(color)ring(center.x,center.y,r,color);
    for(const mob of around(center,r)) {
      const before=mob.hp;
      if(damage)hit(mob,damage,force,magic);
      if(control==='freeze'){
        if(!damage||mob.hp<before)freezeMob(mob,slow);
      }else if(slow)cc(mob,slow,control);
    }
  }

  // Ground effects stay at the selected position. A trap waits for contact.
  function field(center,r,color,count,interval,trigger,trap=false) {
    const {x,y} = center;
    if(trap&&hero.fields.filter(f=>f.trap).length>=4)hero.fields.splice(hero.fields.findIndex(f=>f.trap),1);
    if(['sa_volcano','sa_deluge','sa_violentgale'].includes(hero.damageCast?.id))count+=rank('pf_echo');
    const effect={x,y,gearArea:true,r:gearRadius(r,!hero.damageCast?.physical,trap||hero.damageCast?.control),cast:hero.damageCast,element:currentElement,magic:matk(),color,count,interval,trigger,trap,next:run.time,expiry:run.time+8};
    hero.fields.push(effect);
  }
  function meteors(m,count,interval,radius,damage,stun=0) {
    // El punto y el instante del aterrizaje coinciden con el área de daño.
    const {x,y}=m;
    for(let i=0;i<count;i++){
      const point={x:x+62*Math.cos(i*2.4),y:y+62*Math.sin(i*2.4)};
      later(i*interval,()=>flash('fall',point.x,point.y,radius,.28));
      later(i*interval+.28,()=>{
        play('_enemy_hit_fire1',.12);
        pulse(point,radius,damage,true,'fire',80,stun,true);
      });
    }
  }
  function trap(mob,color,trigger) {
    const d = Math.max(1,dist(hero,mob)), ratio = Math.max(.28,1-67/d);
    field({x:hero.x+(mob.x-hero.x)*ratio,y:hero.y+(mob.y-hero.y)*ratio},40+4*rank('ht_expert'),color,1,0,trigger,true);
  }
  function tickFields() {
    hero.fields = hero.fields.filter(f=>{
      if(run.time>=f.expiry) return false;
      if(f.count<=0)return f.blizzard||f.technique==='sanctuary';
      if(run.time<f.next || (f.trap && !enemies.some(m=>inside(m,f,f.r)))) return true;
      withElement(f.element,()=>f.trigger(f),f.cast);
      f.next += f.interval;
      return --f.count>0||f.blizzard||f.technique==='sanctuary';
    });
  }

  passive('nv_basic','Basic Skill',9,r=>'VIT +'+r+' · ATQ y MATK +'+2*r+' %.');
  active('nv_firstaid','First Aid',1,r=>'Con menos de 75 % de HP recuperas '+(4+3*r)+' HP.',3,8,0,
    (_,r)=>heal(4+3*r),{ready:()=>hero.hp<hero.maxHp*.75,sound:'_heal_effect'});
  active('nv_trickdead','Play Dead',3,r=>'Pulsa Q o toca el icono para evitar el daño por '+(1+.5*r)+' s.',5,25,0,
    (_,r)=>{hero.deadUntil=run.time+1+.5*r;
      for(const mark of run.marks)mark.walkedOut=false;
      hero.invincible=Math.max(hero.invincible,1+.5*r);ring(hero.x,hero.y,55,'#d3d6ff');},
    {manual:true});
  offensive('tf_throwstone','Throw Stone',5,r=>'Lanza una piedra por '+(120+30*r)+' % de ATQ y aturde al objetivo.',2,2.7,.2,
    r=>bounds(1.2+.3*r),
    (m,r,damage)=>{later(launchProjectile(m,'missile',580,2,9),()=>{if(m.hp>0){hit(m,damage,245);cc(m,.5+.1*r,true)}});},{range:228});
  passive('tf_miss','Improve Dodge',4,r=>'Probabilidad de esquivar +'+4*r+' % por golpe recibido.');
  passive('tf_double','Double Attack',5,r=>'El ataque básico tiene '+10*r+' % de probabilidad de golpear dos veces.');
  offensive('tf_invenom','Envenom',5,r=>'Nube venenosa de '+(r<3?2:3)+' pulsos de '+(18+r*6)+' % de ATQ y veneno acumulable. Radio '+(42+10*r)+'. Ralentiza.',7,5,0,
    r=>bounds(.18+.06*r),
    (m,r,damage)=>field(m,42+10*r,'#98f49c',r<3?2:3,.65,f=>pulse(f,f.r,damage,false,f.color,20,.95)));
  passive('tf_steal','Steal',5,r=>'Probabilidad base de obtener otro material por baja · '+(.4*r).toFixed(1)+' %.');
  active('tf_hiding','Hiding',3,r=>'Si te rodean, esquivas el daño durante '+(.6+.2*r).toFixed(1)+' s.',5,14,0,
    (_,r)=>{hero.invincible=Math.max(hero.invincible,.6+.2*r);ring(hero.x,hero.y,65,'#a6a4ff');},
    {ready:()=>hero.invincible<=0&&around(hero,83).length>=3});
  passive('as_katar','Katar Mastery',5,r=>'Con katar, ATQ +'+6*r+' %. El katar duplica la probabilidad de crítico.');
  offensive('as_sonicblow','Sonic Blow',5,r=>'Ocho cortes de '+(31.25+6.25*r)+' % de ATQ. El primero aturde.',r=>8+r,4.6,0,
    r=>bounds(.3125+.0625*r),
    (m,r,damage)=>barrage([m],8,damage,'impact',170,true),{range:103,perHitSound:true});
  offensive('as_grimtooth','Grimtooth',5,r=>'Espinas en línea a 235 de alcance. '+(125+35*r)+' % de ATQ y lentitud.',9,3.9,.18,
    r=>bounds(1.25+.35*r),
    (m,r,damage)=>{
      const a=Math.atan2(m.y-hero.y,m.x-hero.x),u=Math.cos(a),v=Math.sin(a);
      for(let i=1;i<=5;i++)flash('impact',hero.x+i*46*u,hero.y+i*46*v-12,31,.26);
      for(const t of around(hero,235)){
        const x=t.x-hero.x,y=t.y-hero.y;
        if(x*u+y*v>0&&Math.abs(x*v-y*u)<34+t.radius){hit(t,damage);cc(t,1.2);}
      }
    },{range:230,need:{as_sonicblow:2,tf_hiding:1}});
  active('as_enchantpoison','Enchant Poison',4,r=>'Los ataques básicos acumulan veneno durante '+(6+2*r)+' s. Evita usarlo contra hongos venenosos.',7,17,0,
    (_,r)=>buff('as_enchantpoison',6+2*r),{need:{tf_invenom:1}});
  offensive('as_venomdust','Venom Dust',5,r=>'Nube de '+(2+r)+' pulsos de 21 % de ATQ. Acumula veneno durante 3 s. Ralentiza en un radio de 112.',12,7,.24,
    r=>bounds(.21),
    (m,r,damage)=>field(m,112,'#bb77d6',2+r,.52,f=>pulse(f,f.r,damage,false,f.color,0,1.2)),
    {range:164,need:{tf_invenom:2}});
  offensive('as_venomknife','Venom Knife',5,r=>'Daga con veneno acumulable por '+(80+23*r)+' % de ATQ.',4,2.2,0,
    r=>bounds(.8+.23*r),
    (m,r,damage)=>{later(launchProjectile(m,'missile',650,0,70),()=>{if(m.hp>0){hit(m,damage,120);ring(m.x,m.y,32,'#a6ea60')}});},{range:224});
  active('as_cloaking','Cloaking',4,r=>'Durante 6 s pierden tu rastro los comunes lejanos. Movimiento +15 % y FLEE +'+(8+5*r)+'.',8,15,0,
    ()=>buff('as_cloaking',6),{need:{tf_hiding:1}});
  offensive('asc_breaker','Soul Breaker',5,r=>'Un golpe de '+(180+40*r)+' % de ATQ seguido de otro de '+(180+40*r)+' % de MATK neutral.',r=>10+r,4.3,.32,
    r=>[bounds(1.8+.4*r),bounds(0,1.8+.4*r)],
    (m,r,damage)=>{
      const [physical,magic]=damage;
      hit(m,physical,55);flash('impact',m.x,m.y-18,40,.22);
      later(.22,()=>{if(m.hp>0){ring(m.x,m.y,70,'#dbb9ff');damageMob(m,magic,210,true,true,false,'neutral');}});
    },{range:230});
  active('asc_edp','Enchant Deadly Poison',5,r=>'Potencia el daño físico un '+(5+5*r)+' % durante 8 s. Los básicos acumulan veneno sin cambiar de elemento.',16,17,.24,
    ()=>buff('asc_edp',8),{need:{as_enchantpoison:1}});
  offensive('asc_meteorassault','Meteor Assault',5,r=>'Tres ondas de '+(80+23*r)+' % de ATQ a tu alrededor. Aturde al primer impacto.',14,5,.22,
    r=>bounds(.8+.23*r),
    (_,r,damage)=>{ring(hero.x,hero.y,158,'#d581ff');barrage(around(hero,158),3,damage,'impact',260,true);},
    {range:140,need:{as_sonicblow:2}});
  passive('asc_katar','Advanced Katar Mastery',5,r=>'Con katar, crítico +'+(2*r)+' puntos antes del multiplicador.',{as_katar:2});
  passive('ricochet','Rebote',5,r=>'Cada dos ataques básicos golpeas a otro enemigo cercano por '+(70+22*r)+' % de ATQ.',{tf_throwstone:1});
  book.ricochet.icon='tf_throwstone';
  passive('tf_pickstone','Recolector',5,r=>'Radio de recogida +'+(24*r)+'. Curación de pociones de suelo +'+(5*r)+' %.');
  offensive('al_holylight','Holy Light',5,r=>'Destello en área por '+(70+15*r)+' % de ATQ y '+(80+20*r)+' % de MATK.',10,4.7,.44,
    r=>bounds(.7+.15*r,.8+.2*r),
    (m,r,damage)=>{flash('holyRay',m.x,m.y,gearRadius(89,true),.47);pulse(m,89,damage,true,null)},{range:202});
  active('al_heal','Heal',5,r=>'Recupera '+(8+5*r)+' HP + ½ MATK. Prioridad bajo 10 % de HP o 15 % con veneno.',r=>7+r,7,.4,
    (u,r)=>school.restore(u,8+5*r+matk()*.5),{target:'allyLowestHP',ready:u=>u.hp<u.maxHp*.70||rank('hp_overflow')&&u.hp>=u.maxHp,sound:'_heal_effect'});
  active('al_blessing','Blessing',5,r=>'ATQ y MATK +'+(8+4*r)+' % por 16 s.',10,19,.25,
    ()=>buff('al_blessing',16));
  active('al_incagi','Increase AGI',4,r=>'Movimiento y frecuencia de ataque +'+(6+3*r)+' % por 12 s.',8,16,.2,
    ()=>buff('al_incagi',12));
  active('sanctuary','Sanctuary',5,r=>'6 pulsos en 3 s. Cura '+Number(((3+r)*1.1/4).toFixed(3))+' % de HP a aliados y algo a rivales vivos. Daña a no muertos.',16,18,.35,
    (_,r)=>school.sanctuary(r),{
      icon:'pr_sanctuary',target:'self',sound:'priest_sanctuary',
      ready:()=>school.sanctuaryReady()
    });
  offensive('doubleBash','Double Bowling Bash',5,r=>'De 2 a 5 impactos de '+(80+15*r)+' % de ATQ según el grupo.',18,6,.45,
    r=>bounds(.8+.15*r),
    (m,r,damage)=>{
      const group=around(m,110);
      barrage(group,Math.min(5,1+group.length),damage);
      ring(m.x,m.y,110,'#ffe572');
    },{need:{nv_basic:3},icon:'kn_bowlingbash'});
  offensive('buster','Meteor Storm Buster',5,r=>'Cinco meteoritos de '+(85+20*r)+' % de MATK.',22,8,1.15,
    r=>bounds(0,.85+.2*r),
    (m,r,damage)=>meteors(m,5,.32,127,damage),
    {need:{mg_firebolt:1},icon:'wz_meteorstorm',range:250});
  offensive('nova','Jack Frost Nova',5,r=>'Congela a tu alrededor 2 s e inflige '+(210+55*r)+' % de MATK.',15,7,.43,
    r=>bounds(0,2.1+.55*r),
    (_,r,damage)=>pulse(hero,150,damage,true,'#73e9ff',180,2,'freeze'),
    {need:{nv_basic:1},icon:'mg_frostdiver',range:130});
  // Swordman and Knight.
  passive('sm_sword','Sword Mastery',5,r=>'Espada o daga equipada. ATQ +'+5*r+' %.');
  passive('sm_twohand','Two-Handed Sword Mastery',5,r=>'Con espada a dos manos, ATQ +'+8*r+' % y alcance +'+3*r+'.',{sm_sword:1});
  passive('sm_recovery','Increase HP Recovery',5,r=>'Recuperas '+r+' % de HP cada 5 s al quedarte quieto.');
  offensive('sm_bash','Bash',5,r=>'Golpe de '+(100+30*r)+' % de ATQ con fuerte empuje.'+(r>=3?' Onda frontal al 45 %.':' Onda frontal desde Nv. 3.'),8,2,0,
    r=>bounds(1+.3*r),
    (m,r,damage)=>{hit(m,damage,340);const radius=34+7*r;ring(m.x,m.y,radius,'#ffe591');if(r>=3)for(const t of around(m,radius))if(t!==m&&(t.x-hero.x)*(m.x-hero.x)+(t.y-hero.y)*(m.y-hero.y)>0)hit(t,scaledHit(damage,.45),150);if(rank('sm_fatalblow'))cc(m,1,true);},
    {sound:'ef_bash'});
  passive('sm_fatalblow','Fatal Blow',1,()=>'Bash también aturde durante 1 s.',{sm_bash:2});
  offensive('sm_magnum','Magnum Break',5,r=>'Explosión cercana por '+(120+30*r)+' % de ATQ que empuja al grupo.',14,4,0,
    r=>bounds(1.2+.3*r),
    (_,r,damage)=>pulse(hero,153,damage,false,'fire',510),{range:126,need:{sm_bash:1},sound:'ef_bash'});
  active('sm_provoke','Provoke',5,r=>'Durante 6 s infliges '+(15+5*r)+' % más daño y recibes 10 % más.',5,10,0,
    ()=>buff('sm_provoke',6),{range:170});
  active('sm_endure','Endure',4,r=>'Evitas el tambaleo durante '+(2+r)+' s.',8,10,0,
    (_,r)=>buff('sm_endure',2+r),{need:{sm_provoke:1},range:100});
  offensive('kn_bowlingbash','Bowling Bash',5,r=>'Golpeas al grupo dos veces por '+(100+25*r)+' % de ATQ y lo apartas.',15,5,.48,
    r=>bounds(1+.25*r),
    (m,r,damage)=>{barrage(around(m,119),2,damage,'impact',415);ring(m.x,m.y,119,'#ffebae');},
    {range:125,sound:'ef_bash'});
  active('kn_autocounter','Auto Counter',4,r=>'Bloqueas un golpe y contraatacas por '+(150+50*r)+' % de ATQ.',6,6,0,
    ()=>buff('kn_autocounter',2),{range:69,ready:()=>!hero.invincible});
  active('kn_twohandquicken','Two-Hand Quicken',5,r=>'Frecuencia de ataque +'+(15+5*r)+' % por 10 s.',12,14,.2,
    ()=>buff('kn_twohandquicken',10),{need:{sm_twohand:1}});
  const spear = factor => bounds(factor*(hero.stats.weaponType==='spear'?1.2:1));
  offensive('kn_pierce','Pierce',5,r=>'1 a 3 golpes según tamaño · '+(125+25*r)+' % ATQ total.',7,2.8,0,
    r=>bounds(1.25+.25*r),
    (m,r,damage)=>{const n=m.king?3:m.elite||m.radius>17?2:1;barrage([m],n,scaledHit(damage,1/n));ring(m.x,m.y,52,'#fff0ac');},
    {range:150});
  offensive('kn_brandishspear','Brandish Spear',5,r=>'Barrido frontal de '+(180+35*r)+' % de ATQ. Con lanza +20 %.',13,4,.6,
    r=>spear(1.8+.35*r),
    (m,r,damage)=>{
      const angle = Math.atan2(m.y-hero.y,m.x-hero.x);
      effects.push({type:'slash',angle,half:1.1,x:hero.x,y:hero.y-22,radius:202,life:.34,max:.34});
      for(const t of around(hero,202)) {
        if(Math.cos(Math.atan2(t.y-hero.y,t.x-hero.x)-angle)>Math.cos(1.1)) hit(t,damage,340);
      }
    },{range:175,need:{kn_pierce:1}});

  // Archer and Hunter. Falconry also enables free attacks scaling with LUK.
  offensive('ac_double','Double Strafe',5,r=>'Dos flechas de '+(100+10*r)+' % de ATQ cada una. Desde Nv. 3 y 5 atraviesan a uno y dos enemigos más.',r=>5+r,2.8,0,
    r=>bounds(1+.1*r),
    (m,r,damage)=>{shoot(m,damage,0);shoot(m,damage,.185,8);
      if(r>=3){
        const a=Math.atan2(m.y-hero.y,m.x-hero.x),x=Math.cos(a),y=Math.sin(a),near=dist(hero,m);
        const line=around(hero,hero.stats.range+105).filter(t=>{
          const dx=t.x-hero.x,dy=t.y-hero.y;
          return t!==m && dx*x+dy*y>=near && Math.abs(dx*y-dy*x)<t.radius+17;
        }).sort((a,b)=>dist(a,hero)-dist(b,hero));
        line.slice(0,Math.floor((r-1)/2)).forEach((t,i)=>shoot(t,scaledHit(damage,.72),.25+i*.12));
      }});
  offensive('ac_shower','Arrow Shower',5,r=>'Lluvia de flechas de '+(100+20*r)+' % de ATQ con empuje.',15,4,.28,
    r=>bounds(1+.2*r),
    (m,r,damage)=>{
      for(let i=0;i<13;i++) {
        const d=118*Math.sqrt(i/13), x=m.x+Math.sin(2.4*i)*d, y=m.y+Math.cos(2.4*i)*d;
        effects.push({type:'arrow',x:x-40,y:y-158,tx:x,ty:y,life:.22,max:.22});
      }
      const center={x:m.x,y:m.y};
      later(.22,()=>pulse(center,117,damage,false,'#fff5a5',300));
    },{need:{ac_double:2},ready:crowd});
  passive('ac_owl',"Owl's Eye",5,r=>'DEX +'+r+'. Crítico +'+r+' %.');
  passive('ac_vulture',"Vulture's Eye",5,r=>'Alcance de tiro +'+15*r+'.',{ac_owl:1});
  active('ac_concentration','Improve Concentration',5,r=>'ATQ y frecuencia de ataque +'+(8+3*r)+' % por 14 s.',12,17,.3,
    ()=>buff('ac_concentration',14),{need:{ac_vulture:1}});
  offensive('ac_chargearrow','Charge Arrow',5,r=>'Empuja al enemigo cercano por '+(130+25*r)+' % de ATQ.',9,3,.36,
    r=>bounds(1.3+.25*r),
    (m,r,damage)=>{later(launchProjectile(m,'arrow',820),()=>hit(m,damage,670));},{range:130});
  passive('ac_makingarrow','Arrow Crafting',4,r=>'Técnicas de arco −'+5*r+' % de SP. Con DEX 20, la flecha básica atraviesa a un segundo enemigo.');
  offensive('ht_phantasmic','Phantasmic Arrow',5,r=>'Flecha espectral que perfora la fila por '+(105+r*20)+' % de ATQ.',8,3.4,.2,
    r=>bounds(1.05+.2*r),
    (m,r,damage)=>{
      const angle=Math.atan2(m.y-hero.y,m.x-hero.x), dx=Math.cos(angle),dy=Math.sin(angle);
      const length=hero.stats.range+32;
      const flight=launchProjectile({x:hero.x+length*dx,y:hero.y+length*dy},'arrow',880);
      for(const unit of around(hero,length)) {
        const x=unit.x-hero.x, y=unit.y-hero.y;
        if(x*dx+y*dy>0 && Math.abs(x*dy-y*dx)<unit.radius+16) later(flight*(x*dx+y*dy)/length,()=>hit(unit,damage,185));
      }
    });
  passive('ht_falcon','Falconry Mastery',1,()=>'El halcón ataca gratis al disparar. La probabilidad aumenta con LUK.');
  passive('ht_steelcrow','Steel Crow',5,r=>'Daño del halcón +'+10*r+' %.',{ht_blitzbeat:1});
  function falconHit() {
    const {dex,int}=hero.stats.stats;
    if(hero.damageCast)hero.damageCast.falcon=true;
    const high=(1+(hero.stats.traits?.summon||0)/100)*(9+.7*int+.35*dex+.35*hero.level)*(1+.1*rank('ht_steelcrow'));
    return {low:high*hero.stats.powerLow/hero.stats.power,high};
  }
  function blitz(m,r) {
    barrage(around(m,93),r,falconHit());
    ring(m.x,m.y,93,'#fffde5');
    hero.falcon={x:m.x,y:m.y,start:run.time};
  }
  active('ht_blitzbeat','Blitz Beat',5,r=>'El halcón golpea en área '+r+(r===1?' vez.':' veces.')+' Escala con INT y DEX.',
    r=>6+2*r,3.8,.45,blitz,{damage:falconHit,need:{ht_falcon:1}});
  offensive('ht_landmine','Land Mine',5,r=>'Coloca una mina de '+(160+40*r)+' % de ATQ que aturde.',9,4,.18,
    r=>bounds(1.6+.4*r),
    (m,r,damage)=>trap(m,'#f2ca70',f=>pulse(f,91,damage,false,'fire',170,.7,true)));
  active('ht_anklesnare','Ankle Snare',4,r=>'Lazo que inmoviliza por '+(1+.5*r)+' s al pisarlo.',6,5,.1,
    (m,r)=>trap(m,'#ebc997',f=>pulse(f,73,0,false,f.color,0,1+.5*r,true)));
  offensive('ht_freezingtrap','Freezing Trap',4,r=>'Trampa de hielo. Congela en área 1,6 s e inflige '+(125+r*25)+' % de ATQ.',11,6,.15,
    r=>bounds(1.25+.25*r),
    (m,r,damage)=>trap(m,'#96eeff',f=>pulse(f,119,damage,false,f.color,65,1.6,'freeze')),
    {need:{ht_anklesnare:1}});
  offensive('ht_claymoretrap','Claymore Trap',5,r=>'Mina de gran alcance por '+(210+r*50)+' % de ATQ.',16,6,.24,
    r=>bounds(2.1+.5*r),
    (m,r,damage)=>trap(m,'#ffa960',f=>pulse(f,147,damage,false,'fire',320)),{need:{ht_landmine:1}});

  // Mage and Wizard.
  passive('mg_srecovery','Increase SP Recovery',5,r=>'SP máximos +'+6*r+' %. Regeneras '+(.45*r).toFixed(2)+' SP/s más.');
  offensive('mg_firebolt','Fire Bolt',5,r=>(r+1)+' impactos de fuego de 105 % de MATK. Desde Nv. 2 y 4 salta a uno y dos vecinos.',r=>7+2*r,2.8,r=>.76+.14*r,
    r=>bounds(0,1.05),
    (m,r,damage)=>{
      barrage([m],r+1,damage,'fire');
      if(r>=2)around(m,110).filter(t=>t!==m).sort((a,b)=>dist(a,m)-dist(b,m))
        .slice(0,Math.floor(r/2)).forEach((t,i)=>later(.24+.16*i,()=>barrage([t],1,scaledHit(damage,.85),'fire')));
    });
  offensive('mg_fireball','Fire Ball',5,r=>'Explosión de fuego por '+(125+r*25)+' % de MATK.',14,3,.64,
    r=>bounds(0,1.25+.25*r),
    (m,r,damage)=>{
      const x=hero.x,y=hero.y-38,tx=m.x,ty=m.y-15,flight=Math.max(.14,Math.hypot(tx-x,ty-y)/430);
      effects.push({type:'fireball',x,y,tx,ty,life:flight,max:flight});
      later(flight,()=>{
        const radius=gearRadius(116,true,false);
        flash('detonate',tx,ty,radius*1.42,.48);
        for(const u of around({x:tx,y:ty+15},radius))hit(u,damage,120,true);
      });
    },{sound:'ef_fireball',need:{mg_firebolt:2}});
  offensive('mg_firewall','Fire Wall',5,r=>'Barrera de 4 pulsos de '+(55+r*10)+' % de MATK que empuja a quien la cruce.',17,6,.55,
    r=>bounds(0,.55+.1*r),
    (m,r,damage)=>field(m,76,'#ffbf61',4,.5,f=>pulse(f,76,damage,true,'fire',430)),
    {need:{mg_fireball:1}});
  offensive('mg_coldbolt','Cold Bolt',5,r=>(r+1)+' impactos de 95 % de MATK que ralentizan.',r=>7+2*r,2.9,r=>.76+.14*r,
    r=>bounds(0,.95),
    (m,r,damage)=>barrage([m],r+1,damage,'frost'));
  offensive('mg_lightningbolt','Lightning Bolt',5,r=>'Descarga de '+(r+1)+' golpes de 100 % de MATK. Interrumpe.',r=>7+2*r,3,r=>.76+.14*r,
    r=>bounds(0,1),
    (m,r,damage)=>barrage([m],r+1,damage,'lightning',100,true));
  offensive('mg_thunderstorm','Thunderstorm',5,r=>'Descarga de área con '+(r+1)+' pulsos de 85 % de MATK.',r=>14+2*r,5,.95,
    r=>bounds(0,.85),
    (m,r,damage)=>field(m,104,'#ede791',r+1,.24,f=>stormPulse(f,'lightning',damage,35)),
    {need:{mg_lightningbolt:2}});
  offensive('mg_napalmbeat','Napalm Beat',5,r=>'Onda espectral de '+(105+25*r)+' % de MATK en área pequeña.',6,2.7,.62,
    r=>bounds(0,1.05+.25*r),
    (m,r,damage)=>{
      for(const u of around(m,gearRadius(82,true,false))){
        flash('napalm',u.x,u.y,54,.29);
        hit(u,damage,120,true);
      }
    },{sound:'ef_napalmbeat'});
  active('mg_safetywall','Safety Wall',4,r=>'Crea un refugio fijo que anula '+(1+r)+' golpes durante 5 s.',14,11,.35,
    (_,r)=>{hero.wall={x:hero.x,y:hero.y,left:r+1,until:run.time+5};},{range:112,need:{mg_napalmbeat:1}});
  active('mg_energycoat','Energy Coat',3,r=>'Reduce el daño recibido un '+(15+5*r)+' % por 12 s.',10,16,.35,
    ()=>buff('mg_energycoat',12),{range:140});
  function stormPulse(f,style,damage,force,freeze=0) {
    flash(style,f.x,f.y,f.r,freeze ? .41 : .23);
    play(freeze?'jack_frost':'_enemy_hit_wind2',.10);
    pulse(f,f.r,damage,true,f.color,force,freeze,freeze?'freeze':false);
  }
  offensive('wz_stormgust','Storm Gust',5,r=>'Ventisca de 4,5 s · 10 pulsos · '+(280+40*r)+' % de MATK total. Congela cada tres impactos.',r=>16+2*r,8,1.35,
    r=>bounds(0,(2.8+.4*r)/10),
    (m,r,damage)=>{
      const s=book.wz_stormgust,n=Math.round(s.duration/s.interval);
      const contacts=new WeakMap();
      field(m,92+12*r,'#91efff',n,s.interval,f=>{
        for(const u of around(f,f.r)){
          const hp=u.hp;
          hit(u,damage,45,true);
          if(u.hp>=hp)continue;
          const hits=(contacts.get(u)||0)+1;
          contacts.set(u,hits);
          if(hits%3===0)freezeMob(u,.35+.08*r);
        }
      });
      Object.assign(hero.fields.at(-1),{blizzard:true,start:run.time,expiry:run.time+s.duration});
      play('wizard_stormgust',.21);
    },{duration:4.5,interval:.45});
  offensive('wz_jupitel','Jupitel Thunder',5,r=>(2+r)+' impactos con empuje. Daño total de '+(240+40*r)+' % de MATK.',r=>9+r,4,.8,
    r=>bounds(0,(2.4+.4*r)/(r+2)),
    (m,r,damage)=>barrage([m],r+2,damage,'lightning',480));
  offensive('wz_meteorstorm','Meteor Storm',5,r=>'Lluvia de '+(3+r)+' meteoritos de 110 % de MATK. Aturde.',24,7,1.4,
    r=>bounds(0,1.1),
    (m,r,damage)=>meteors(m,r+3,.39,87,damage,.33),{need:{mg_fireball:1}});
  offensive('wz_vermilion','Lord of Vermilion',5,r=>'Tormenta de cuatro descargas de '+(75+20*r)+' % de MATK.',22,7,1.24,
    r=>bounds(0,.75+.2*r),
    (m,r,damage)=>field(m,147,'#f9fca2',4,.32,f=>stormPulse(f,'lightning',damage,55)),
    {need:{wz_jupitel:2,mg_thunderstorm:1}});
  active('wz_quagmire','Quagmire',4,r=>'Pantano que ralentiza en área durante '+(3+r)+' s.',10,8,.4,
    (m,r)=>field(m,128,'#b1d884',3+r,1,f=>pulse(f,128,0,true,f.color,0,1.15)));

  active('detox','Detoxify',1,()=> 'Limpia veneno y lentitud.',4,6,0,
    ()=>{hero.mildSlow=hero.slow=hero.poison=0;ring(hero.x,hero.y,56,'#81ffb2');},
    {icon:'tf_detoxify',ready:()=>hero.slow>0||hero.mildSlow>0||hero.poison>0});
  passive('kn_spearmastery','Spear Mastery',4,r=>'Daño de lanza +'+8*r+' %.',{kn_pierce:1});
  offensive('kn_spearboomerang','Spear Boomerang',4,r=>'Arma arrojadiza, '+(185+50*r)+' % de ATQ. Golpea en línea.',9,3,.2,
    r=>spear(1.85+.5*r),
    (m,r,damage)=>{
      const a=Math.atan2(m.y-hero.y,m.x-hero.x),x=Math.cos(a),y=Math.sin(a);
      const flight=launchProjectile({x:hero.x+310*x,y:hero.y+310*y},'missile',820,0,69);
      for(const t of around(hero,310)) if((t.x-hero.x)*x+(t.y-hero.y)*y>0 &&
        Math.abs((t.x-hero.x)*y-(t.y-hero.y)*x)<t.radius+24) later(flight*dist(hero,t)/310,()=>hit(t,damage,250));
    },{range:290,need:{kn_pierce:1}});
  // Tercera etapa. El daño de los ataques repetidos se reparte entre sus impactos.
  active('lk_aurablade','Aura Blade',5,r=>'Tus ataques básicos infligen un '+(12+3*r)+' % más de daño durante 8 s.',10,12,0,
    ()=>buff('lk_aurablade',8),{range:158});
  active('lk_concentration','Concentration',5,r=>'Durante 6 s ganas '+(12+3*r)+' % de ATQ y 15 HIT. Pierdes un 15 % de tu DEF.',10,12,0,
    ()=>buff('lk_concentration',6),{range:160});
  offensive('lk_spiralpierce','Spiral Pierce',5,r=>'Cinco estocadas de '+(55+5*r)+' % de ATQ cada una. Con lanza, cada golpe suma 10 % de ATQ.',15,6,.32,
    r=>bounds(.55+.05*r+(hero.stats.weaponType==='spear'?.1:0)),
    (m,r,damage)=>barrage([m],5,damage,'impact',230),
    {need:{kn_pierce:2},range:174,perHitSound:true});
  offensive('lk_headcrush','Head Crush',5,r=>'Golpe de '+(160+20*r)+' % de ATQ. Sangrado de 25 % de ATQ cada segundo durante 4 s.',9,5,0,
    r=>bounds(1.6+.2*r),
    (m,r,damage)=>{
      const bleed=bounds(.25);
      hit(m,damage);
      for(let i=1;i<=4;i++)later(i,()=>{if(m.hp>0){ring(m.x,m.y,28,'#f4797e');hit(m,bleed,0)}});
    });
  offensive('lk_jointbeat','Joint Beat',5,r=>'Golpea por '+(130+20*r)+' % de ATQ y ralentiza durante 3 s.',8,5,0,
    r=>bounds(1.3+.2*r),
    (m,r,damage)=>{cc(m,3);hit(m,damage,145);flash('impact',m.x,m.y-24)});
  active('lk_berserk','Berserk',1,()=>'Durante 6 s ganas 30 % de velocidad de ataque y 20 % de ATQ. Pierdes 2 % de HP por segundo y no puedes curarte ni lanzar habilidades.',
    ()=>Math.ceil(hero.maxSp*.2),35,0,()=>{
      hero.rageTick=run.time+1;
      hero.rageLeft=6;
      hero.invincible=0;
      buff('lk_berserk',6);
    },{manual:true});
  active('sn_sight','True Sight',5,r=>'Durante 8 s ganas '+(8+2*r)+' % de ATQ, 10 HIT y 8 puntos de crítico.',12,14,0,
    ()=>buff('sn_sight',8),{range:264});
  offensive('sn_falconassault','Falcon Assault',5,r=>'El halcón ataca cinco veces por un total de '+(250+30*r)+' % de ATQ y 50 % de MATK. Prioriza élites y jefes.',14,6,.26,
    r=>bounds((2.5+.3*r)/5,.1),
    (m,r,damage)=>{
      hero.falcon={x:m.x,y:m.y,start:run.time};
      barrage([m],5,damage,'impact',175);
    },{need:{ht_blitzbeat:2},range:305,perHitSound:true});
  offensive('sn_sharpshooting','Sharp Shooting',5,r=>'Una flecha atraviesa hasta ocho objetivos por '+(220+20*r)+' % de ATQ. Puede hacer crítico.',12,5,.36,
    r=>bounds(2.2+.2*r),
    (m,r,damage)=>{
      const d=dist(m,hero)||1,x=(m.x-hero.x)/d,y=(m.y-hero.y)/d,len=hero.stats.range+135;
      const along=t=>(t.x-hero.x)*x+(t.y-hero.y)*y;
      const flight=launchProjectile({x:hero.x+len*x,y:hero.y+len*y},'arrow',980);
      for(const t of around(hero,len).filter(t=>along(t)>=0&&Math.abs((t.x-hero.x)*y-(t.y-hero.y)*x)<=t.radius+21)
        .sort((a,b)=>along(a)-along(b)).slice(0,8))later(flight*along(t)/len,()=>damageMob(t,damage,150,false,true,true));
    },{range:253});
  active('sn_windwalk','Wind Walk',5,r=>'Durante 8 s te mueves un '+(10+2*r)+' % más rápido y ganas 10 FLEE.',8,14,0,
    ()=>buff('sn_windwalk',8),{range:255});
  active('hw_magicpower','Amplify Magic Power',5,r=>'El siguiente hechizo ofensivo inflige un '+(15+5*r)+' % más de daño en total.',10,8,0,
    (_,r)=>{hero.amplify=1.15+.05*r;ring(hero.x,hero.y,74,'#eeaaff')},{range:225,ready:()=>!hero.amplify});
  offensive('hw_napalmvulcan','Napalm Vulcan',5,r=>'Tres ondas espectrales en un área pequeña. Cada una inflige '+(90+10*r)+' % de MATK.',13,5,.44,
    r=>bounds(0,.9+.1*r),
    (m,r,damage)=>barrage(around(m,82),3,damage,'spirit'),{need:{mg_napalmbeat:2},range:228,perHitSound:true});
  offensive('hw_gravitation','Gravitation Field',5,r=>'Atrae y ralentiza. Cinco pulsos de '+(64+6*r)+' % de MATK.',20,10,1,
    r=>bounds(0,.64+.06*r),
    (m,r,damage)=>field(m,122,'#dba4ff',5,.55,f=>gravityPulse(f,damage)),{need:{wz_quagmire:1},range:225});
  const dispellable=()=>run.marks.find(mark=>mark.released&&['oil','mist','venom'].includes(mark.key)
    &&mark.zones.some(z=>dist(hero,z)<(z.r||0)+85));
  active('hw_ganbantein','Ganbantein',1,()=> 'Disipa una zona cercana de veneno, niebla o aceite. Los ataques principales de los jefes se mantienen.',12,15,0,
    ()=>{const mark=dispellable();run.marks=run.marks.filter(m=>m!==mark);ring(hero.x,hero.y,116,'#c2e7ff')},
    {ready:dispellable});
  // Sage premia acercarse entre casteos. Professor repite únicamente rayos lanzados con SP.
  const bolts={mg_firebolt:'fire',mg_coldbolt:'frost',mg_lightningbolt:'lightning'};
  passive('sa_autospell','Auto Spell',5,r=>'Cada ataque básico tiene un '+(12.5+7.5*r)+' % de lanzar '+Math.ceil(r/2)+' impactos de un Bolt aprendido y activo, al 90 % de MATK.');
  passive('sa_freecast','Free Cast',3,r=>'Te mueves al '+Math.round(78+22*r/3)+' % de velocidad mientras lanzas hechizos.');
  passive('sa_magicrod','Magic Rod',3,r=>'Recuperas '+(2*r)+' SP al atacar con vara o grimorio.');
  offensive('sa_spellbreaker','Spell Breaker',3,r=>'Interrumpe el lanzamiento de un enemigo común o élite. Inflige '+(110+45*r)+' % de MATK.',4,4,0,
    r=>bounds(0,1.1+.45*r),
    (m,r,damage)=>{school.interrupt(m,.45+.15*r);ring(m.x,m.y,52,'#ddacff');hit(m,damage,85,true)},
    {range:235,need:{sa_magicrod:1}});
  offensive('sa_volcano','Volcano',4,r=>'Terreno de fuego. '+(2+r)+' pulsos de 80 % de MATK.',18,7,.48,
    r=>bounds(0,.8),
    (m,r,damage)=>field(m,102,'#ff9958',2+r,.58,f=>pulse(f,f.r,damage,true,'fire',20)),{need:{mg_firebolt:2},range:198});
  offensive('sa_deluge','Deluge',4,r=>'Agua que ralentiza. '+(2+r)+' pulsos de 55 % de MATK.',15,7,.38,
    r=>bounds(0,.55),
    (m,r,damage)=>field(m,114,'#67d9ff',2+r,.7,f=>pulse(f,f.r,damage,true,f.color,0,1.2)),{need:{mg_coldbolt:1},range:206});
  offensive('sa_violentgale','Violent Gale',4,r=>'Viento a tus pies. '+(2+r)+' pulsos de 60 % de MATK con empuje.',16,7,.28,
    r=>bounds(0,.6),
    (_,r,damage)=>field(hero,123,'#96ffcd',2+r,.45,f=>pulse(f,f.r,damage,true,f.color,295)),{need:{mg_lightningbolt:1},range:122});
  passive('pf_doublecasting','Double Casting',5,r=>'Repite un Bolt al '+(35+5*r)+' % · espera 2 s.');
  passive('pf_memorize','Memorize',3,r=>'Reduce un '+(8*r)+' % el tiempo de lanzamiento.',{sa_freecast:1});
  active('pf_fogwall','Wall of Fog',3,r=>'Crea niebla durante 4 s. Dentro recibes un '+(10+8*r)+' % menos de daño y los enemigos se ralentizan.',18,12,.35,
    ()=>field(hero,108,'#cae0ff',9,.5,f=>{f.fog=true;pulse(f,f.r,0,true,f.color,0,.74)}),{range:136});
  active('pf_spiderweb','Spider Web',3,r=>'Inmoviliza a los enemigos cercanos al objetivo durante '+(.6+.4*r).toFixed(1)+' s. Dura menos contra élites y jefes.',12,6,.2,
    (m,r)=>pulse(m,87,0,true,'#fff4d4',0,.6+.4*r,true),{range:195});
  // Repertorio adaptado de RateMyServer (oficios 19, 20, 4020 y 4021).
  // Las actuaciones siguen al músico. Solo se paga SP al iniciar la secuencia.
  function performance(count,interval,radius,color,power,slow=0){
    for(let i=0;i<count;i++)later(i*interval,()=>{
      pulse(hero,radius,power,false,color,38,slow);
      const a=TAU*i/count;
      effects.push({type:'note',x:hero.x,y:hero.y-24,tx:hero.x+Math.cos(a)*radius,ty:hero.y-24+Math.sin(a)*radius,life:.46,max:.46});
    });
  }
  offensive('ba_musicalstrike','Musical Strike',5,r=>'Nota de '+(140+30*r)+' % de ATQ que estalla alrededor del objetivo.',8,3.6,.18,
    r=>bounds(1.4+.3*r),
    (m,r,damage)=>pulse(m,69,damage,false,'#ffdc81',85),{range:202,sound:'guitar'});
  passive('ba_musicallesson','Music Lessons',5,r=>'Con instrumento, ATQ +'+5*r+' % y alcance +'+4*r+'.');
  offensive('ba_dissonance','Dissonance',4,r=>(2+r)+' pulsos de 55 % de ATQ que te siguen.',13,7,.25,
    r=>bounds(.55),
    (_,r,damage)=>performance(2+r+rank('bd_encore'),.52,138,'#f9d36f',damage),{range:136});
  active('ba_frostjoke','Frost Joke',3,r=>'Congela a los enemigos cercanos durante '+(.5+.35*r).toFixed(2)+' s. El daño rompe el hielo. Menos contra jefes.',11,8,.2,
    (_,r)=>pulse(hero,132,0,false,'#9fe7ff',0,.5+.35*r,'freeze'),{range:128,ready:crowd});
  aura('ba_poembragi','Poem of Bragi',3,r=>'Reduce el lanzamiento y la recarga de ataques y hechizos un '+(6+4*r)+' %.',3);
  aura('ba_appleidun','Apple of Idun',3,r=>'Añade un '+(1+r)+' % de HP máximo a la recuperación cada 5 s.',3);
  aura('ba_assassincross','Assassin Cross of Sunset',3,r=>'Frecuencia de ataque +'+(8+4*r)+' %.',3,{ba_musicallesson:1});

  offensive('dc_throwarrow','Throw Arrow',5,r=>'Lanza una flecha a distancia por '+(160+30*r)+' % de ATQ.',7,3,.12,
    r=>bounds(1.6+.3*r),
    (m,r,damage)=>shoot(m,damage,0),{range:212,perHitSound:true});
  passive('dc_dancinglesson','Dance Lessons',5,r=>'Con látigo, ATQ +'+4*r+' % y velocidad de movimiento +'+2*r+' %.');
  offensive('dc_uglydance','Ugly Dance',4,r=>(2+r)+' barridos de 65 % de ATQ alrededor de ti.',12,6.8,.12,
    r=>bounds(.65),
    (_,r,damage)=>performance(2+r,.38,104,'#ff91cb',damage),{range:102});
  active('dc_dontforgetme',"Don't Forget Me",3,r=>'Ralentiza en un radio de '+(110+12*r)+' durante tres pulsos.',10,7,.15,
    (_,r)=>performance(3,.85,110+12*r,'#ca9dff',0,1.25),{range:118});
  aura('dc_fortunekiss',"Fortune's Kiss",4,r=>'Crítico básico +'+(5+3*r)+' puntos porcentuales.',3);
  aura('dc_serviceforyou','Service for You',3,r=>'Técnicas −'+(10+5*r)+' % de SP. Recupera '+(.4*r).toFixed(1)+' SP/s extra. Las auras conservan su coste.',3,{dc_dancinglesson:1});
  aura('dc_humming','Humming',3,r=>'HIT +'+(6+6*r)+' para acertar contra enemigos evasivos.',2);
  active('dc_scream','Scream',3,r=>'Aturde durante '+(.45+.3*r).toFixed(2)+' s a los enemigos en un radio de 145. Menos contra jefes.',12,8,0,
    (_,r)=>pulse(hero,145,0,false,'#ffbfeb',0,.45+.3*r,true),{range:128,ready:crowd});

  offensive('cg_arrowvulcan','Arrow Vulcan',5,r=>'Prioriza jefes. Nueve flechas de '+(34+6*r)+' % de ATQ cada una.',18,7,.46,
    r=>bounds(.34+.06*r),
    (m,r,damage)=>{for(let i=0;i<9;i++)shoot(m,damage,i*.14,(i%3-1)*8)},
    {range:226,perHitSound:true});
  passive('bd_encore','Encore',3,r=>'Dissonance suma '+r+' '+(r===1?'pulso':'pulsos')+' sin pagar SP adicional.',{ba_dissonance:1});
  aura('bd_drumbattlefield','Drum on the Battlefield',3,r=>'ATQ +'+(4+3*r)+' % y daño recibido −8 %.',4);
  active('bd_lullaby','Lullaby',3,r=>'Duerme a los enemigos alrededor del objetivo durante '+(.6+.4*r).toFixed(1)+' s. Un impacto los despierta. Menos contra jefes.',14,8,.28,
    (m,r)=>{
      ring(m.x,m.y,95,'#bdd2ff');
      for(const u of around(m,95))if(!(u.endureUntil>run.time)){
        u.sleepUntil=run.time+(.6+.4*r)*(u.king?.18:u.elite?.67:1);
        if(u.intent)endRoleAttack(u,true);
      }
    },{range:210,ready:crowd});
  offensive('cg_tarotcard','Tarot Card of Fate',4,r=>'Golpea un grupo por '+(120+25*r)+' % de ATQ. Al azar, ralentiza o aturde.',14,6,.24,
    r=>bounds(1.2+.25*r),
    (m,r,damage)=>{const stun=Math.random()<.35;pulse(m,88,damage,false,'#ff9cdd',70,stun?.95:2,stun)},{range:196});
  offensive('cg_moonlit','Moonlit Water Mill',3,r=>'Empuja a los enemigos a tu alrededor por '+(110+40*r)+' % de ATQ.',13,6.5,0,
    r=>bounds(1.1+.4*r),
    (_,r,damage)=>pulse(hero,120,damage,false,'#dbdfff',450),{range:92,ready:crowd});
  aura('cg_hermode',"Hermode's Rod",3,r=>'Reduce el daño recibido un '+(6+4*r)+' %.',4);
  function manualSkill(id=hero.autoSkills.find(k=>book[k].manual)){
    if(zone!=='field'||dialog||!id||!book[id]?.manual||!rank(id)||berserk()||afflicted('silence')||afflicted('stagger'))return;
    if(hero.skillReady[id]>run.time)return notify('Disponible en '+Math.ceil(hero.skillReady[id]-run.time)+' s');
    if(hero.sp<costFor(book[id],rank(id)))return notify('Te faltan SP para usar '+book[id].name);
    const skill=book[id];
    if(id==='rg_intimidate'){
      if(run.finished||resolved()||hero.hp<=0||hero.deadUntil>run.time||hero.rootUntil>run.time)return;
      const target=targetFor(skill);
      if(!target)return notify('Acércate a un enemigo');
      const point=intimidateLanding(target);
      if(point===null)return notify('Sin destino seguro · Conservas el SP');
      cancelCharge('change');
      return release(skill,target,null,point);
    }
    cancelCharge('change');
    release(skill,hero);
  }
  // Cada oficio aporta solo sus técnicas propias. K muestra las ramas alcanzables.
  const paths = {
    novice:['nv_basic','nv_firstaid'],
    thief:['tf_double','tf_miss','tf_steal','tf_hiding','tf_invenom','detox','tf_pickstone','tf_throwstone','ricochet'],
    assassin:['as_sonicblow','as_katar','as_grimtooth','as_enchantpoison','as_venomdust','as_venomknife','as_cloaking'],
    cross:['asc_breaker','asc_edp','asc_meteorassault','asc_katar'],
    super:['al_heal','nv_trickdead','sm_recovery','al_blessing','al_incagi','mg_firebolt','mg_coldbolt','mg_srecovery','al_holylight'],
    hyper:['sanctuary','doubleBash','buster','nova','mg_fireball','mg_energycoat'],
    sword:['sm_bash','sm_sword','sm_magnum','sm_provoke','sm_endure','sm_fatalblow','sm_twohand','sm_recovery'],
    lord:['lk_aurablade','lk_concentration','lk_spiralpierce','lk_headcrush','lk_jointbeat','lk_berserk'],
    sniper:['sn_sight','sn_falconassault','sn_sharpshooting','sn_windwalk'],
    high:['hw_magicpower','hw_napalmvulcan','hw_gravitation','hw_ganbantein'],
    knight:['kn_bowlingbash','kn_pierce','kn_brandishspear','kn_autocounter','kn_twohandquicken','kn_spearmastery','kn_spearboomerang'],
    archer:['ac_double','ac_owl','ac_shower','ac_vulture','ac_concentration','ac_chargearrow','ac_makingarrow','ht_phantasmic'],
    hunter:['ht_falcon','ht_blitzbeat','ht_steelcrow','ht_landmine','ht_claymoretrap','ht_anklesnare','ht_freezingtrap'],
    bard:['ba_musicalstrike','ba_musicallesson','ba_dissonance','ba_frostjoke','ba_poembragi','ba_appleidun','ba_assassincross'],
    dancer:['dc_throwarrow','dc_fortunekiss','dc_dancinglesson','dc_uglydance','dc_dontforgetme','dc_serviceforyou','dc_humming','dc_scream'],
    clown:['cg_arrowvulcan','bd_encore','bd_drumbattlefield','bd_lullaby'],
    gypsy:['cg_arrowvulcan','cg_tarotcard','cg_moonlit','cg_hermode'],
    mage:['mg_firebolt','mg_coldbolt','mg_lightningbolt','mg_thunderstorm','mg_fireball','mg_napalmbeat','mg_srecovery','mg_energycoat'],
    sage:['sa_autospell','sa_freecast','sa_magicrod','sa_spellbreaker','sa_volcano','sa_deluge','sa_violentgale'],
    professor:['pf_doublecasting','pf_memorize','pf_fogwall','pf_spiderweb'],
    wizard:['wz_jupitel','wz_vermilion','wz_stormgust','wz_meteorstorm','wz_quagmire','mg_firewall','mg_safetywall']
  };
  for (const id of ['ac_double','mg_firebolt','mg_coldbolt','mg_lightningbolt','wz_jupitel','mg_thunderstorm','wz_vermilion','wz_stormgust','ht_blitzbeat','kn_bowlingbash','doubleBash','kn_pierce','wz_meteorstorm','buster'])book[id].perHitSound=true;
  const school=createDisciplines({book,paths,rank,active,passive,aura,bounds,hit,cc,heal,buff,field,later,around,inside,withElement,gearRadius});
  // Tiempo hasta liberar. La recarga empieza después y el básico conserva su reloj.
  const preparation={
    nv_magic:.47,al_holylight:.58,mg_fireball:.78,mg_thunderstorm:1.05,mg_firewall:.62,
    wz_drive:.98,wz_quagmire:.55,hw_napalmvulcan:.62,hw_gravitation:1.12,
    sa_volcano:.68,sa_deluge:.61,sa_violentgale:.49,pf_fogwall:.44,
    ac_shower:.38,ht_phantasmic:.28,sn_sharpshooting:.52,sn_falconassault:.38,
    lk_spiralpierce:.45,kn_spearboomerang:.3,cr_grandcross:3,pa_judge:.62,
    asc_breaker:.48,ws_shock:.23,am_plant:.52,am_demo:.68,cr_acid:.46,cr_burst:.74,
    pr_magnus:1.06,pr_turn:.55,pr_lex:.28,hp_purity:.49,mo_asura:.5,
    nj_petals:.4,nj_fire:.63,nj_dragon:.85,nj_snow:.48,nj_blade:.38,nj_jolt:.44,nj_wind:.62,nj_final:.55,
    gs_track:.7,gs_pierce:.32,gs_buster:.34,gs_volley:.62
  };
  for(const [id,seconds] of Object.entries(preparation))book[id].cast=seconds;
  // Los ataques de control dejan una ventana entre aplicaciones.
  book.rg_intimidate.describe=()=>settings.label('KeyQ')+' · Golpe en área. Viajas con el blanco si sobrevive. Sin traslado en duelos, carreras ni contra jefes u objetivos especiales.';
  for(const id of ['rg_weapon','rg_armor','st_strip']){
    const stat={rg_weapon:'ATQ físico',rg_armor:'DEF',st_strip:'ATQ físico, DEF y MDEF'}[id];
    book[id].describe=r=>Math.round(stripChance(r)*100)+' % de reducir '+stat+' durante 4 s.';
  }
  book.st_shadow.describe=()=>'+30 % contra debilitados. Los prioriza.';
  const recovery={rg_weapon:4.6,rg_armor:4.6,st_strip:5.2,ws_melt:4.8,gs_disarm:4.6,
    pr_lex:5,gs_fling:4.8,as_venomknife:2.6,kn_spearboomerang:3.8,mg_thunderstorm:6,nj_wind:5.2};
  for(const [id,seconds] of Object.entries(recovery))book[id].delay=seconds;
  book.cr_charge.tags.projectile=true;
  for(const id of ['ricochet','doubleBash','buster'])book[id].icon=professionIcons[id];
  book.cr_charge.sound=book.cr_boomerang.sound=book.pa_chain.sound='cru_shield_boomerang';
  book.mo_asura.sound='mon_asura';
  book.mo_chain.sound='mon_chain';
  book.mo_finish.sound='mon_finish';
  book.mo_finger.sound='mon_finger';
  book.al_ruwach.sound='ef_ruwach';
  book.pr_magnus.sound='priest_magnus';
  book.pr_lex.sound='priest_lexaeterna';
  book.pr_turn.sound='ab_duplelight';
  book.sm_magnum.sound='ef_magnumbreak';
  book.tf_invenom.sound='thief_invenom';
  book.al_holylight.sound='ab_duplelight';
  book.al_angelus.sound='ef_angelus';
  book.mc_mammonite.sound='merch_maemor';
  book.mc_revolution.sound='ef_coin';
  book.ac_shower.sound='attack_bow';
  for(const id of ['gs_track','gs_pierce','gs_buster','gs_dust','gs_spread','gs_desperado','gs_rapid','gs_volley','gs_suppress'])book[id].sound='gunfire';
  book.cr_holycross.sound='cru_holy_cross';
  book.cr_grandcross.sound='cru_grand_cross';
  book.wz_drive.sound='wizard_earthspike';
  book.cr_grandcross.ready=()=>hero.hp>hero.maxHp*.25;
  const grandText=book.cr_grandcross.describe;
  book.cr_grandcross.describe=r=>grandText(r)+' · Tres pulsos. Consume 20 % de HP actual y parte del daño causado. Faith reduce el retroceso. Automático sobre 25 % HP.';
  book.mg_earth.sound='wizard_earthspike';
  book.mg_earth.cast=r=>.72+.1*r;
  book.mg_earth.describe=r=>r+' espinas de tierra desde el suelo.';
  book.mg_fireball.tags.projectile=true;
  const autonomous=new Set('nv_firstaid nv_trickdead tf_hiding as_enchantpoison as_cloaking asc_edp al_blessing al_incagi sanctuary sm_endure kn_twohandquicken ac_concentration mg_safetywall mg_energycoat detox lk_aurablade lk_concentration lk_berserk sn_sight sn_windwalk hw_magicpower hw_ganbantein pf_fogwall al_ruwach'.split(' '));
  for(const s of Object.values(book)){
    if(autonomous.has(s.id))s.target='self';
    s.requiresTarget=!!s.use&&s.target!=='self';
  }
  Object.assign(book.al_ruwach,{delay:7,range:104,radius:80,damage:()=>bounds(0,.46),
    describe:()=>'Luz sagrada en órbita durante 5 s. Revela a los enemigos al contacto.',
    use:()=>startOrbit(hero.damageCast,bounds(0,.46))});
  const sections=Object.fromEntries(Object.keys(jobs).map(id=>[id,[...lineage(id),...descendants(id)]]));
  const trees=Object.fromEntries(Object.keys(jobs).map(id=>[id,[...new Set(sections[id].flatMap(job=>paths[job]))]]));
  book.wz_jupitel.need={};
  book.wz_stormgust.need={mg_coldbolt:2};
  book.kn_bowlingbash.need={};
  book.kn_autocounter.damage=r=>bounds(1.5+.5*r);
  book.ricochet.damage=r=>bounds(.7+.22*r);
  book.tf_double.damage=()=>bounds(1);
  book.ac_makingarrow.damage=r=>bounds(.62+.09*r);
  book.sa_autospell.damage=()=>bounds(0,.9);
  book.kn_autocounter.need={sm_endure:1};
  book.al_heal.need={};
  book.bd_encore.need={};book.al_incagi.need={};
  for(const id of 'sm_recovery sm_twohand sm_endure kn_spearmastery kn_autocounter lk_concentration lk_jointbeat ac_vulture ac_concentration tf_miss tf_steal tf_hiding tf_pickstone as_cloaking as_enchantpoison mg_energycoat wz_quagmire mg_safetywall al_incagi al_blessing ht_anklesnare ht_freezingtrap sn_windwalk sa_magicrod sa_spellbreaker pf_memorize pf_fogwall pf_spiderweb'.split(' '))if(book[id])book[id].max=3;
  for(const id of 'ac_owl sa_autospell sa_volcano sa_deluge sa_violentgale sm_magnum al_holylight ht_steelcrow sn_falconassault ht_phantasmic'.split(' '))book[id].max=5;
  Object.assign(book.sm_provoke,{max:3,describe:r=>'Reduce DEF un '+[0,5,8,12][r]+' % durante 4 s.',use:(m,r)=>{m.stripped=run.time+4;m.stripDef=[0,.05,.08,.12][r]}});
  book.kn_autocounter.damage=r=>bounds(1.15+.45*r);
  book.ht_falcon.need={};book.al_blessing.need={};book.al_holylight.need={};
  for(const s of Object.values(book))for(const key of Object.keys(s.need))
    if(book[key])s.need[key]=Math.min(s.need[key],book[key].max);
  // Las firmas son gratuitas. Se conservan los rangos de todas las etapas.
  function grantSignature(){
    const id=hero.job==='knight' && gearInfo(profile,activeGear(profile,hero.job).weapon)?.type==='spear'
      ? 'kn_pierce' : signatures[hero.job];
    hero.newTier=true;
    if(hero.job==='novice')hero.skills.nv_basic=hero.jobLevel-1;
    hero.lastSignature=id;
    if(hero.job==='alchemist')school.d().pet='Amistr';
    for(const skill of [id,jobs[hero.job].aura,hero.job==='monk'&&'mo_spheres'].filter(Boolean)){
      hero.signatures.add(skill);
      hero.skills[skill]=Math.max(hero.skills[skill]||0,1);
    }
  }
  const hasLearned=()=>Object.keys(hero.skills).some(id=>!hero.signatures.has(id));
  function jobSummary() {
    const max=jobLimit(hero.job),next=hero.jobLevel+1;
    const title=hero.job==='novice'?'Basic Skill '+(hero.jobLevel-1)+'/9':hero.offers?'Punto '+(hero.jobLevel-hero.offers)+' de '+(max-1):
      next<=max?'Próximo punto en Job '+next:'Elecciones completadas';
    return `<div class="jobSummary">
      <div><b>${title}</b><span>${hero.offers>1?(hero.offers-1)+' en espera · ':''}Job ${hero.jobLevel}/${max}</span></div>
    </div>`;
  }
  function tier(id) {
    return sections[hero.job].find(job=>paths[job].includes(id))||jobs[hero.job].family;
  }
  function currentTier(id) {
    return id===hero.copySkill||lineage(hero.job).some(job=>paths[job].includes(id));
  }
  function syncSkills() {
    hero.cardSkills=new Set( /* Bonos de carta */ [...hero.stats.cards].map(id=>cardTable[id].skill).filter(Boolean));
    const known=new Set([...Object.keys(hero.skills),...hero.cardSkills]);
    hero.autoSkills=[...known].filter(id=>book[id].use||book[id].aura);
    hero.spReservations=(hero.spReservations||[]).filter(id=>hero.autoSkills.includes(id));
    const order=priorityList();
    const weight=id=>order.includes(id)?order.indexOf(id):order.length;
    hero.autoSkills.sort((a,b)=>weight(a)-weight(b));
    for(const id in hero.buffs)if(book[id]&&weaponNeeded(book[id]))delete hero.buffs[id];
    hero.auraSkills=hero.autoSkills.filter(id=>book[id].aura);
    for(const id of hero.auraSkills.filter(id=>!hero.disabledSkills[id]).slice(2))hero.disabledSkills[id]=true;
    if(hero.cast&&(!hero.autoSkills.includes(hero.cast.skill.id)||weaponNeeded(hero.cast.skill)))cancelCharge('change');
  }
  function initSkills() {
    bindPriorities($('skills'));
    $('skills').oncontextmenu=event=>{
      const button=event.target.closest('[data-auto]');
      if(!button||zone!=='field'||dialog)return;
      event.preventDefault();
      toggleReservation(button.dataset.auto);
    };
    hero.skillMinimum=(profile.skillMinimum??={})[jobs[hero.job].family]??={};
    hero.boosts??={};hero.traits??={};
    $('skills').onclick=event=>{
      const button=event.target.closest('[data-auto]');
      if(zone!=='field'||dialog||!button)return;
      const id=button.dataset.auto;
      if(book[id].manual)manualSkill(id);else toggleSkill(id);
    };
    Object.assign(hero,{
      cardSkills:new Set(),signatures:new Set(),offers:0,draftOptions:[],draftRanks:{},banned:new Set(),basicCount:0,
      charges:Object.fromEntries(Object.entries(talents).map(([id,t])=>[id,t.initial+soulRank(profile,id,hero.job)])), skills:{}, disabledSkills:{}, autoSkills:[],
      skillReady:{}, skillCooldown:{}, spReservations:[], buffs:{}, fields:[], strikes:[], falcon:null,
      wall:null, hpTick:5, cast:null, auraSkills:[], performing:{}, auras:{}
    });
  }
  function skillBonuses(unit,gear) {
    const level = id=>Math.min(book[id]?.max||5,(unit.skills?.[id]||0)+Number([...gear.cards].some(k=>cardTable[k].skill===id)));
    const boost = (id,base,step)=>unit.buffs?.[id]>run.time?base+step*level(id):0;
    const song=(id,base,step)=>unit.auras?.[id]?base+step*unit.auras[id]:0;
    const training = .02*level('nv_basic')+boost('al_blessing',.08,.04);
    const sight=boost('sn_sight',.08,.02),focus=boost('lk_concentration',.12,.03);
    const wind=boost('sn_windwalk',.10,.02),rage=boost('lk_berserk',.2,0);
    const concentration = boost('ac_concentration',.08,.03);
    const agility = boost('al_incagi',.06,.03);
    const cloak=boost('as_cloaking',8,5);
    const katar=gear.weaponType==='katar';
    const swords=['sword','twoHandSword','dagger'].includes(gear.weaponType);
    const mastery=swords ? .05*level('sm_sword') : 0;
    const reach=gear.weaponType==='twoHandSword'?level('sm_twohand'):0;
    const music=gear.weaponType==='instrument'?level('ba_musicallesson'):0;
    const dance=gear.weaponType==='whip'?level('dc_dancinglesson'):0;
    const stagePower=.05*music+.04*dance+song('bd_drumbattlefield',.04,.03);
    return school.bonuses({
      dex:level('ac_owl'),vit:level('nv_basic'),
      hit:(sight?10:0)+(focus?15:0)+song('dc_humming',6,6),flee:(wind?10:0)+cloak,armor:focus?.85:1,
      power:1+training+stagePower+boost('asc_edp',.05,.05)+(katar?.06*level('as_katar'):0)+concentration+mastery+sight+focus+rage+.08*reach+(gear.weaponType==='spear'?.08*level('kn_spearmastery'):0),
      magic:1+training,
      speed:(1+agility+wind+.02*dance+(cloak?.15:0)),
      interval:1/(1+agility+(rage?.3:0)+concentration+(gear.weaponType==='twoHandSword'?boost('kn_twohandquicken',.15,.05):0)+song('ba_assassincross',.08,.04)),
      bragi:song('ba_poembragi',.06,.04),idun:song('ba_appleidun',.01,.01),
      spDiscount:song('dc_serviceforyou',.10,.05),
      auraGuard:(1-song('bd_drumbattlefield',.08,0))*(1-song('cg_hermode',.06,.04)),
      hp:1, sp:1+.06*level('mg_srecovery'),
      regen:.45*level('mg_srecovery')+song('dc_serviceforyou',0,.4), crit:(katar?.02*level('asc_katar'):0)+.01*level('ac_owl')+(sight?.08:0)+song('dc_fortunekiss',.05,.03),
      range:(dexWeapon(gear.weaponType)?15*level('ac_vulture'):0)+3*reach+4*music, def:0
    },unit,gear);
  }
  function skillGuard(damage,mob,magic,element,shape) {
    damage=school.guard(damage,mob,magic,element,shape);
    if(damage<=0)return 0;
    const wall=hero.wall;
    if(berserk())return Math.max(1,Math.round(damage));
    if(wall && wall.until>run.time && wall.left && dist(hero,wall)<69) wall.left--;
    else if(activeBuff('kn_autocounter')) {
      delete hero.buffs.kn_autocounter;
      pulse(hero,108,book.kn_autocounter.damage(rank('kn_autocounter')),false,'#ffda83',370);
    } else if(!rank('tf_miss') || Math.random()>=rank('tf_miss')*.04) {
      if(rank('pf_fogwall')&&hero.fields.some(f=>f.fog&&dist(hero,f)<=f.r))damage*=.90-.08*rank('pf_fogwall');
      if(activeBuff('mg_energycoat')) damage*=.85-.05*rank('mg_energycoat');
      damage*=hero.stats.auraGuard;
      return Math.max(1,Math.round(damage));
    }
    floatText('MISS',hero.x,hero.y-72,'#a9edff',15);
    hero.invincible=.16;
    return 0;
  }
  function skillOnBasic(target) {
    if(rank('sa_magicrod')&&school.ready('rod',1)&& ['rod','book'].includes(hero.stats.weaponType))
      hero.sp=Math.min(hero.maxSp,hero.sp+2*rank('sa_magicrod'));
    const auto=rank('sa_autospell');
    if(auto&&target.hp>0&&Math.random()<.125+.075*auto&&school.ready('bolt',1)){
      const enabled=Object.keys(bolts).filter(id=>rank(id)&&!hero.disabledSkills[id]);
      const id=enabled[Math.floor(Math.random()*enabled.length)];
      if(id)withElement(skillElements[id],()=>barrage([target],Math.ceil(auto/2),book.sa_autospell.damage(),bolts[id]));
    }
    if(rank('ricochet') && ++hero.basicCount%2===0){
      const other=around(target,155).filter(m=>m!==target).sort((a,b)=>dist(a,target)-dist(b,target))[0];
      if(other)shoot(other,book.ricochet.damage(rank('ricochet')),.10);
    }
    if(rank('ac_makingarrow') && dexWeapon(hero.stats.weaponType) && hero.stats.stats.dex>=20) {
      const a=Math.atan2(target.y-hero.y,target.x-hero.x),u=Math.cos(a),v=Math.sin(a);
      const near=dist(hero,target);
      let beyond=hero.stats.range+52,extra=null;
      for(const m of enemies) {
        if(m===target||m.hp<=0)continue;
        const dx=m.x-hero.x,dy=m.y-hero.y,d=dx*u+dy*v;
        if(d>=near && d<beyond && Math.abs(dx*v-dy*u)<m.radius+14) {
          extra=m;beyond=d;
        }
      }
      if(extra)later(launchProjectile(extra,'arrow',800),()=>hit(extra,book.ac_makingarrow.damage(rank('ac_makingarrow'))));
    }
    if(target.hp>0 && rank('tf_double') && Math.random()<rank('tf_double')*.1) {
      const power=book.tf_double.damage();
      if(hero.stats.weaponType==='bow')shoot(target,power,.12);
      else later(.17,()=>barrage([target],1,power));
    }
    if(rank('ht_falcon') && Math.random()<Math.min(.72,.17+.006*hero.stats.stats.luck)) {
      const count=rank('ht_blitzbeat')||1;
      blitz(target,count);
    }
  }

  function costFor(skill,r) {
    const cost=typeof skill.cost==='function'?skill.cost(r):skill.cost;
    if(skill.id==='mo_asura')return cost;
    const archery=skill.id.startsWith('ac_')||skill.id==='ht_phantasmic';
    if(skill.aura)return cost;
    return Math.round(cost*(skill.id===hero.copySkill&&rank('st_preserve')?.75:1)*(skill.cart?1-.06*rank('mc_discount'):1)*
      (rank('nv_jack')&&school.d().lastRole&&school.d().lastRole!==skill.role?1-.05*rank('nv_jack'):1)*(archery?1-.05*rank('ac_makingarrow'):1)*(1-hero.stats.spDiscount));
  }
  function castTime(skill,r) {
    const base=typeof skill.cast==='function'?skill.cast(r):skill.cast;
    const speed=hero.stats.cast*(1-.08*rank('pf_memorize'));
    // El 20 % de un conjuro es fijo. DEX y las canciones aceleran el resto.
    if(skill.cooldownType==='magic')return base*(.2+.8*speed);
    return base*(skill.target==='predictedPath'?1-.12*rank('ht_expert'):1)*speed;
  }
  function weaponNeeded(skill) {
    const type=hero.stats.weaponType;
    const need=school.allowed(skill);
    if(need)return need;
    if(['ba_musicalstrike','ba_musicallesson'].includes(skill.id)&&type!=='instrument')return 'Requiere instrumento';
    if(['dc_throwarrow','dc_dancinglesson'].includes(skill.id)&&type!=='whip')return 'Requiere látigo';
    if(skill.id==='cg_arrowvulcan'&&!['instrument','whip'].includes(type))return 'Requiere instrumento o látigo';
    if(skill.id==='as_sonicblow'&&!['dagger','katar'].includes(type))return 'Requiere daga o katar';
    if(skill.id==='sn_sharpshooting'&&type!=='bow')return 'Requiere arco';
    if(['as_katar','asc_katar'].includes(skill.id)&&type!=='katar')return 'Requiere katar';
    if(skill.id==='kn_spearmastery'&&type!=='spear')return 'Requiere lanza';
    if(skill.id==='sm_sword'&&!['sword','twoHandSword','dagger'].includes(type))return 'Requiere espada o daga';
    if(['sm_twohand','kn_twohandquicken'].includes(skill.id)&&type!=='twoHandSword')return 'Requiere espada a dos manos';
    if (['ac_double','ac_shower','ac_chargearrow','ht_phantasmic'].includes(skill.id)
        && !dexWeapon(type)) return 'Requiere arco, instrumento o látigo';
    return '';
  }
  function targetFor(skill) {
    const element=skill.damage&&skill.target!=='self'&&skill.target!=='predictedPath'?
      (skill.element==='weapon'?hero.stats.weaponElement:skill.element):null;
    const chosen=school.target(skill,element);
    if(chosen!==undefined)return chosen;
    if (['sanctuary','detox','tf_hiding','nv_firstaid','nv_trickdead','al_heal','hw_ganbantein'].includes(skill.id)) return hero;
    if(['lk_spiralpierce','sn_falconassault','cg_arrowvulcan'].includes(skill.id)){
      const group=around(hero,skill.range);
      const priority=group.find(m=>m.king)||group.find(m=>m.elite);
      if(priority)return priority;
    }
    if(skill.id==='sa_spellbreaker')return enemies.find(m=>!m.king&&(m.cast||m.intent)&&!(m.interruptLock>run.time)&&!(m.endureUntil>run.time)&&inside(m,hero,skill.range));
    const gate=branchTarget(skill.range||hero.stats.range);
    if(gate)return gate;
    const spell=skill.id.startsWith('mg_')||skill.id.startsWith('wz_');
    let nearest=skill.range||(spell?204:hero.stats.range), target=null;
    let fallback=null,limit=nearest;
    for(const mob of enemies) {
      if(mob.hp<=0)continue;
      const d=dist(hero,mob)-mob.radius;
      if(d>=nearest)continue;
      if(element&&mobAffinity(mob.kind,element)<=.25){
        if(d<limit){fallback=mob;limit=d}
      }else{target=mob;nearest=d}
    }
    return target||fallback;
  }
  function release(skill,target,paid=null,landing) {
    if(skill.id==='al_heal'&&school.emergency())target=hero;
    const r=rank(skill.id);
    const cost=costFor(skill,r);
    if(!target || !school.affordable(skill) || weaponNeeded(skill) || (paid==null&&hero.sp<cost) || hero.disabledSkills[skill.id] || !minimumMet(skill)){
      if(paid!=null)hero.sp=Math.min(hero.maxSp,hero.sp+paid);
      return;
    }
    if(paid==null)hero.sp-=cost;
    if(hero.completingCast)recoverTrait('willow',6);
    const cooldown=cooldownFor(skill,hero.stats);
    hero.skillCooldown[skill.id]=cooldown;
    hero.skillReady[skill.id]=run.time+cooldown;
    if(target!==hero) swing(target,null,true);
    // El campo y los proyectiles capturan el MATK al lanzar una sola vez.
    const amplified=hero.amplify&&/^(mg_|wz_|hw_)/.test(skill.id)
      && !['mg_safetywall','mg_energycoat','wz_quagmire','hw_ganbantein','hw_magicpower'].includes(skill.id);
    hero.spellFactor=amplified?hero.amplify:1;
    if(amplified)hero.amplify=0;
    const cast=school.before(skill);
    withElement(cast.element,()=>{
      skill.use(target,r,landing);
      const echo=rank('pf_doublecasting');
      if(echo&&bolts[skill.id]&&school.ready('double',2))later(.175*(r+1),()=>{
        const next=target.hp>0?target:targetFor(skill);
        if(next&&!hero.disabledSkills[skill.id])withElement(cast.element,()=>skill.use(next,r),{...cast,mult:cast.mult*(.35+.05*echo),secondary:true});
      });
    },cast);
    hero.spellFactor=1;
    gearCast(target);
    if(!skill.perHitSound)skillVisual(skill.id,target);
    floatText(skill.name,hero.x,hero.y-91,'#cff7ff',15);
    if(!skill.perHitSound)play(skill.sound||jobs[hero.job].sound,skill.id==='al_angelus'?.065:.15);
  }
  // El mantenimiento corre con el reloj de combate, incluso al caminar o atacar.
  // El periodo ya pagado sigue siendo válido si se apaga y reactiva una canción.
  function refreshAuras(){
    const next=auraRanksFor(hero,school.party(),run.time);
    if(Object.keys(next).length===Object.keys(hero.auras).length&&
      Object.keys(next).every(id=>next[id]===hero.auras[id]))return;
    hero.auras=next;
    recalculate();
  }
  function tickAuras(){
    let changed=false;
    let playing=0;
    for(const id of hero.auraSkills){
      if(hero.disabledSkills[id])continue;
      if(++playing>2){hero.disabledSkills[id]=true;changed=true;continue}
      if(hero.performing[id]>run.time){
        if(hero.auras[id]!==rank(id))changed=true;
        continue;
      }
      const cost=book[id].cost;
      if(hero.sp>=cost&&canSpendSP(id,cost)){
        hero.sp-=cost;
        hero.performing[id]=run.time+auraPeriod;
        school.beat();
        changed=true;
      }else if(hero.performing[id]){
        delete hero.performing[id];
        changed=true;
      }
    }
    if(changed||run.party?.length)refreshAuras();
  }
  const reserveLimit=3;
  function reservable(id){
    const s=book[id];
    return !hero.disabledSkills[id]&&!!s?.use&&!s.manual&&!s.aura&&costFor(s,rank(id))>0;
  }
  function toggleReservation(id){
    if(!hero.autoSkills.includes(id))return;
    const order=hero.spReservations,i=order.indexOf(id);
    if(i>=0)order.splice(i,1);
    else{
      if(!reservable(id))return notify('Reserva disponible para automáticas que consumen SP.');
      if(order.length>=reserveLimit)return notify('Ya tienes 3 reservas. Libera una para cambiarla.');
      order.push(id);
    }
    const bar=$('skills'),scroll=bar.scrollLeft,top=bar.scrollTop;
    bar.innerHTML=skillHUD();
    bar.scrollLeft=scroll;bar.scrollTop=top;
    updateSkillHUD();
  }
  // Una reserva protege el siguiente coste, incluso durante la recarga.
  // Solo una prioridad anterior puede gastar el SP de una posterior.
  function canSpendSP(id,cost){
    if(!cost||!hero.spReservations?.length)return true;
    const order=hero.spReservations;
    let n=order.indexOf(id);
    if(n<0)n=order.length;
    // Con SP de sobra no volver a buscar grupos de enemigos para cada reserva.
    let total=0;
    for(let i=0;i<n;i++)total+=costFor(book[order[i]],rank(order[i]));
    if(hero.sp-cost>=total)return true;
    let held=0;
    for(let i=0;i<n;i++){
      const key=order[i];
      const s=book[key];
      if(hero.disabledSkills[key]||!rank(key)||weaponNeeded(s)||!school.affordable(s)||!minimumMet(s))continue;
      const price=costFor(s,rank(key));
      if(price>hero.maxSp)continue;
      const focus=targetFor(s);
      if(!focus||s.ready&&!s.ready(focus))continue;
      held+=price;
      if(hero.sp-cost<held)return false;
    }
    return true;
  }
  function updateSkills(dt) {
    if(hero.orbit)tickOrbit((m,o)=>withElement('holy',()=>hit(m,o.damage,8,true),o.cast));
    if(hero.skillPose){
      hero.skillPose.age+=dt;
      if(hero.skillPose.age>=Math.min(.284,hero.stats.interval))hero.skillPose=null;
    }
    if(hero.auraSkills.length||run.party?.length)tickAuras();
    school.tick(dt);
    if(hero.strikes.length) tickStrikes();
    if(hero.fields.length) tickFields();
    if(hero.wall && (!hero.wall.left || hero.wall.until<=run.time)) hero.wall=null;
    for(const id in hero.buffs) {
      if(activeBuff(id)) continue;
      delete hero.buffs[id];
      recalculate();
    }
    if(hero.rageLeft&&run.time>=hero.rageTick){
      hero.rageTick++;
      hero.rageLeft--;
      hero.hp=Math.max(1,hero.hp-Math.ceil(hero.maxHp*.02));
    }
    if(berserk())return false;
    hero.hpTick-=dt;
    if(hero.hpTick<=0) {
      hero.hpTick+=5;
      const recovery=rank('sm_recovery');
      if(recovery && hero.hp<hero.maxHp && !hero.moving && !afflicted('bleed')) {
        heal(hero.maxHp*.01*recovery);
      }
    }
    if(afflicted('silence')||afflicted('stagger'))return false;
    if(hero.cast) {
      const cast=hero.cast;
      cast.p=(cast.p??1-cast.left/cast.max)+dt*(afflicted('confuse')?.75:1)*(hero.moving&&jobs[hero.job].family==='mage'?.84+.03*(hero.skills.sa_freecast||0):1)/cast.max;
      cast.left=(1-cast.p)*cast.max;
      if(cast.p>=1-1e-9) {
        hero.cast=null;
        hero.completingCast=true;
        const target=cast.target;
        const valid=target.hp>0&&(!target.hunt||target.hunt===run.branch)&&inside(target,hero,school.range(cast.skill));
        release(cast.skill,valid?target:targetFor(cast.skill),cast.paid);
        hero.completingCast=false;
      }
      return true;
    }
    if(hero.skillPose||hero.rootUntil>run.time)return false;
    const queue=hero.autoSkills;
    // Dos oportunidades urgentes sin reordenar la barra ni saltar sus restricciones.
    const emergency=school.emergency()&&rank('al_heal');
    const combo=school.comboSkill();
    for(let i=emergency?-2:combo?-1:0;i<queue.length;i++) {
      const id=i===-2?'al_heal':i===-1?combo:queue[i];
      if(!id||i>=0&&(id===combo||emergency&&id==='al_heal'))continue;
      const skill=book[id], r=rank(id);
      if(skill.aura || skill.manual || hero.disabledSkills[id] || weaponNeeded(skill) || hero.skillReady[id]>run.time) continue;
      const cost=costFor(skill,r);
      if(cost>hero.sp||!school.affordable(skill)||!minimumMet(skill))continue;
      const target=targetFor(skill);
      if(!target || (skill.ready && !skill.ready(target))) continue;
      if(!canSpendSP(id,cost))continue;
      const time=castTime(skill,r);
      if(time) chargeSkill(skill,target,time,cost);
      else release(skill,target);
      return true;
    }
    return false;
  }

  function gravityPulse(f,damage){
    for(const m of enemies)if(inside(m,f,f.r)){
      gravityPull(m,f,23);
      hit(m,damage,0,true);cc(m,.82);
    }
  }
  function drawSkillEffects() {
    drawCharge(hero.cast);drawOrbit();
    ctx.save();
    if(hero.auraSkills.length&&Object.keys(hero.auras).length){
      // Una sola corona de notas, sin superponer zonas a los avisos enemigos.
      ctx.save();
      ctx.translate(hero.x,hero.y);
      const pink=hero.job==='dancer'||hero.job==='gypsy';
      const tone=pink?'#ffaddf':'#ffdf84';
      ctx.strokeStyle=tone;ctx.lineWidth=2;ctx.globalAlpha=.45;
      const phase=run.time*.38;
      for(let i=0;i<8;i++){
        const a=phase+TAU*i/8;
        ctx.beginPath();ctx.arc(0,0,auraRadius,a,a+.49);ctx.stroke();
      }
      ctx.font='bold 17px sans-serif';ctx.textAlign='center';ctx.globalAlpha=.88;
      ctx.fillStyle=tone;ctx.strokeStyle='#332348';ctx.lineWidth=3;
      for(let i=0;i<4;i++){
        const a=phase+TAU*i/4-.14;
        const x=Math.cos(a)*auraRadius,y=Math.sin(a)*auraRadius+5+3*Math.sin(4*run.time+i);
        const note=i%2?'♪':'♫';
        ctx.strokeText(note,x,y);ctx.fillText(note,x,y);
      }
      ctx.restore();
    }
    if(berserk()||hero.amplify||activeBuff('sn_sight')||activeBuff('lk_aurablade')){
      const color=berserk()?'#ff5c44':hero.amplify?'#d392ff':activeBuff('sn_sight')?'#8bffbd':'#ffe081';
      for(let i=0;i<5;i++){
        const a=run.time*3+TAU*i/5;
        spark(hero.x+32*Math.cos(a),hero.y-8+11*Math.sin(a),5,color);
      }
    }
    if(hero.cast && images.cast){
      castCircle(hero.x,hero.y,68);
      const {skill,target}=hero.cast;
      if(target&&target!==hero&&target.hp>0&&skill.damageType==='magic'){
        ctx.globalAlpha=.48;castCircle(target.x,target.y,skill.target==='densest'?53:29);ctx.globalAlpha=1;
      }
    }
    if(rank('am_call')){
      const pet=school.d().pets.am_call,model=salonFrames.companions[school.d().pet||'Amistr'];
      const seq=model[(pet?.attackUntil>run.time?16:hero.moving?8:0)+hero.face];
      if(seq?.length)drawSalonTile(ctx,seq[Math.floor(run.time*9)%seq.length],(hero.x-39)/.8,(hero.y+10)/.8,.8);
    }
    if(hero.discipline?.decoy?.until>run.time){
      const {x,y}=hero.discipline.decoy;
      ctx.save();ctx.globalAlpha=.52;sprite(ctx,'ninja','idle'+hero.face,0,x,y);ctx.restore();
    }
    if(rank('ht_falcon')) {
      const falcon=hero.falcon;
      const x=hero.x+44+Math.cos(run.time*2)*12, y=hero.y-85+Math.sin(run.time*2.7)*5;
      const phase=falcon ? Math.min(1,(run.time-falcon.start)/.7) : 1;
      const dive=Math.sin(Math.PI*phase);
      const tx=falcon ? falcon.x-x : 0, ty=falcon ? falcon.y-31-y : 0;
      const d=phase===1 ? hero.face : (direction(tx,ty)+(phase>.5?4:0))%8;
      sprite(ctx,'falcon',(dive>.52?'dive':'fly')+d,run.time*12,x+tx*dive,y+ty*dive,.75,d>4);
    }
    for(const f of hero.fields) {
      if(f.cast?.id==='hw_gravitation'){drawGravity(f,run.time-f.cast.started,false);continue}
      if(f.technique==='pr_magnus'||f.technique==='sanctuary'){drawSacredField(f);continue}
      if(f.blizzard){drawBlizzard(f);continue}
      if(f.cast?.id==='tf_invenom'){
        ctx.save();ctx.globalAlpha=.38;
        spellTile(36,f.x,f.y-5,f.r*2,f.r*1.8);
        ctx.restore();continue;
      }
      ctx.lineWidth=2;
      ctx.strokeStyle=f.color;
      ctx.globalAlpha=.23;
      ellipse(f.x,f.y,f.r,f.r,f.color);
      ctx.globalAlpha=.85;
      ctx.beginPath();
      if(f.trap) {
        const s=f.r*.65;
        ctx.moveTo(f.x-s,f.y);
        ctx.lineTo(f.x,f.y+s);
        ctx.lineTo(f.x+s,f.y);
        ctx.lineTo(f.x,f.y-s);
        ctx.closePath();
        ctx.stroke();
        spark(f.x,f.y,11+Math.sin(run.time*6)*3,f.color);
      } else {
        ctx.arc(f.x,f.y,f.r,0,TAU);
        ctx.stroke();
      }
    }
    if(hero.wall) {
      const {x,y,left}=hero.wall;
      ellipse(x,y,69,69,'#89d5ff59');
      ctx.lineWidth=3;
      ctx.strokeStyle='#d3f5ff';
      ctx.beginPath();
      ctx.arc(x,y,69,0,TAU);
      ctx.stroke();
      for(let i=0;i<left;i++) spark(x+14*(i-(left-1)/2),y-58,8,'#ffffff');
    }
    ctx.restore();
  }

  const unlocked=id=>currentTier(id) && (rank(id)>0 || Object.entries(book[id].need).every(([key,min])=>rank(key)>=min));
  const candidates=()=>hero.copySkill?[...trees[hero.job],hero.copySkill]:trees[hero.job];
  const canLearn=id=>zone==='field' && (trees[hero.job].includes(id)||hero.copySkill===id) && !hero.banned.has(id)
    && rank(id)<cap(id) && unlocked(id);
  function drawOptions(avoid=[],count=draftSize(hero.stats.stats.luck)){
    const legal=candidates().filter(canLearn);
    const pool=legal.filter(id=>!avoid.includes(id));
    const result=[];
    function draw(filter) {
      if(result.length>=count)return;
      const options=pool.filter(id=>!result.includes(id)&&filter(id));
      if(options.length)result.push(options[Math.floor(Math.random()*options.length)]);
    }
    // Una salida ofensiva temprana y acceso a la especialización tras el cambio.
    if(!hasLearned())draw(id=>jobs[hero.job].openingSkills.includes(id));
    if(hero.newTier&&jobs[hero.job].from)draw(id=>!hero.skills[id]&&paths[hero.job].includes(id));
    draw(id=>hero.skills[id]);
    draw(id=>!hero.skills[id]&&(Object.keys(book[id].need).length||book[id].weapon||book[id].resource));
    // El hueco libre mezcla activas y pasivas, incluidas las de etapas previas.
    draw(id=>!hero.skills[id]);
    for(let i=0;i<count;i++)draw(()=>true);
    // Si quedan pocos candidatos, conserva solo los imprescindibles al renovar.
    for(const id of avoid)if(result.length<count&&legal.includes(id))result.push(id);
    return result;
  }
  const nextRank=id=>Math.min(cap(id),rank(id)+hero.draftRanks[id]);
  function damageHint(skill,r) {
    if(!skill.damage)return '';
    const hits=skill.damage(r);
    const format=({low,high})=>damageRange(low,high,hero.stats.strikeBonus*school.clergyScale('damage',skill.id));
    if(skill.pattern)return 'Total '+format(hits)+(skill.id==='mg_earth'?' · '+r+' impactos':skill.hits>1?' · '+skill.hits+' impactos':'')+' · '+school.aims[skill.target]+
      (['radial','zone','circle','trap','plant'].includes(skill.pattern)?' · radio '+skill.radius:' · alcance '+skill.range)+' · ';
    return (Array.isArray(hits)?'Golpes '+hits.map(format).join(' y '):'Por impacto '+format(hits))+' · ';
  }
  function details(skill,r) {
    if(skill.aura)return 'Aura · '+skill.cost+' SP cada '+auraPeriod+' s · Radio '+auraRadius;
    if(weaponNeeded(skill))return (rank(skill.id)?'Inactiva · ':'')+weaponNeeded(skill);
    if(!skill.use) return damageHint(skill,r)+'Pasiva · Sin costo';
    const time=castTime(skill,r);
    return damageHint(skill,r)+(skillElements[skill.id]?elements[skillElements[skill.id]]+' · ':'')+(skill.manual?'Manual ('+settings.label('KeyQ')+') · ':'')+costFor(skill,r)+' SP · '+(time?time.toFixed(2)+' s':'Instantánea')+' · Recarga '+Number(cooldownFor(skill,hero.stats).toFixed(2))+' s';
  }
  function chooseSkill() {
    if(zone!=='field'||!hero.offers)return false;
    if(!hero.draftOptions.length)hero.draftOptions=drawOptions();
    if(!hero.draftOptions.length){hero.offers=0;return false}
    const {reroll,banish,skip}=hero.charges;
    const canReplace=candidates().some(id=>canLearn(id)&&!hero.draftOptions.includes(id));
    const options=hero.draftOptions;
    for(const id of options)hero.draftRanks[id]??=hero.job==='novice'?1:rollSkillRanks(Math.random(),hero.stats.stats.luck);
    // Contar elecciones completas, nunca reaperturas ni cambios de carta.
    const eligible=options.filter(id=>cap(id)-rank(id)>=2);
    if(hero.job!=='novice'&&hero.dryDrafts>=6&&eligible.length&&!eligible.some(id=>hero.draftRanks[id]>1)){
      hero.draftRanks[eligible[Math.floor(Math.random()*eligible.length)]]=2;
    }
    const cards=options.map((id,i)=>{
      const skill=book[id],now=rank(id),next=nextRank(id);
      const gain=next-now;
      const status=(hero.skills[id]?'Mejora':now?'Carta + rango':'Nueva')+' · '+(now?now+' → ':'Nv. ')+next;
      const unlocks=trees[hero.job].filter(key=>!hero.banned.has(key)&&book[key].need[id]>now&&book[key].need[id]<=next).map(key=>book[key].name);
      return `<div class="draftSlot"><button class="choice" data-gain="${gain}" data-learn="${id}">
        ${icon(skill.icon)}<span>
        <em class="skillKind ${skill.use||skill.aura?'':'passive'}">${skill.aura?'♫ Aura':skill.manual?'Manual (Q)':skill.use?'Automática':'Pasiva'} · ${status}</em>
        <b>${skill.name} · +${gain}</b>${skill.describe(next)}
        <small>${details(skill,next)}</small>
        ${unlocks.length?'<small class="learnNext">Abre paso a '+unlocks.join(' · ')+'</small>':''}
        </span><kbd>${i+1}</kbd></button>
        <button class="banish" data-banish="${id}" ${banish&&canReplace&&!now?'':'disabled'}
          title="Retira esta técnica de la partida y reemplázala">${now?'Aprendida':'Excluir · '+banish}</button></div>`;
    }).join('');
    showDialog('level',`
      ${heading(jobs[hero.job].name+' · Job '+hero.jobLevel,'Elige una habilidad')}
      ${jobSummary()}
      <div class="choices skillDraft" style="--options:${hero.draftOptions.length}">${cards}</div>
      <p class="record">Rangos · Gris +1 · Azul +2 · Dorado +3</p>
      <div class="actions">
        <button class="secondary" data-draft="reroll" ${canReplace&&reroll?'':'disabled'}>Renovar · ${reroll}</button>
        <button class="secondary" data-draft="skip" title="Consume este punto de habilidad y una carga para recuperar todo el HP y SP." aria-describedby="recoverHint" ${skip?'':'disabled'}>Recuperar · ${skip}</button><span id="recoverHint" role="tooltip">Gasta el punto de habilidad y una carga para recuperar todo el HP y SP.</span>
        ${action('skills','Ver árbol (K)')}</div>`,true);
    return true;
  }
  function showSkills() {
    const family=jobs[hero.job].family;
    const row=id=>{
      const skill=book[id],r=rank(id),enabled=!hero.disabledSkills[id],banned=hero.banned.has(id);
      const priority=hero.spReservations?.indexOf(id)+1||0;
      const full=!priority&&hero.spReservations?.length>=reserveLimit;
      const reserve=r&&reservable(id)?`<button data-reserve="${id}" aria-pressed="${!!priority}" ${full?'disabled':''}>${priority?'Liberar SP · '+priority:full?'Reservas 3/3':'Reservar SP'}</button>`:'';
      const needs=Object.entries(skill.need).map(([key,min])=>book[key].name+' '+rank(key)+'/'+min+(hero.banned.has(key)?' (excluida)':rank(key)>=min?' ✓':''));
      const opens=trees[hero.job].filter(k=>book[k].need[id]).map(k=>book[k].name+' (rango '+book[k].need[id]+')');
      if(!currentTier(id)) needs.unshift(sections[hero.job].filter(job=>paths[job].includes(id)).map(job=>jobs[job].name).join(' o '));
      const toggle=skill.manual?'<strong>Q</strong>':r&&(skill.use||skill.aura)?`<button data-toggle-skill="${id}" aria-pressed="${enabled}"
        aria-label="Usar ${skill.name} automáticamente">${enabled?'Activa':'Inactiva'}</button>`:'';
      return `<article class="treeSkill ${r?'learned':!banned&&unlocked(id)?'':'locked'}">
        ${icon(skill.icon)}<div>
          <b>${skill.name} <span>${r} / ${cap(id)}</span></b>
          ${banned?'<strong>Excluida · </strong>':''}${skill.describe(r||1)}
          <small>${details(skill,r||1)}${hero.cardSkills.has(id)?' · Aprendido '+(hero.skills[id]||0)+' · carta +1 (hasta el máximo)':''}</small>
          ${needs.length&&!r?'<small class="learnNext">Requiere '+needs.join(' + ')+'</small>':''}
          ${opens.length?'<small class="learnNext">Da acceso a '+opens.join(' · ')+'</small>':''}
        </div><div class="skillActions">${toggle}${r&&hero.autoSkills.includes(id)?`<button data-up="${id}" title="Subir prioridad">↑</button><button data-down="${id}" title="Bajar prioridad">↓</button>${skill.use&&!skill.manual&&(skill.requiresTarget||id==='al_ruwach')?`<button data-minimum="${id}" title="Enemigos vivos en alcance">Mín. ${hero.skillMinimum[id]||0}</button>`:''}`:''}${reserve}</div>
      </article>`;
    };
    const extra=[...hero.cardSkills].filter(id=>!trees[hero.job].includes(id));
    function superTree(){
      const open=new Set(Array.from($('dialog').querySelectorAll('[data-family-tree][open]'),el=>el.dataset.familyTree));
      const groups=baseJobs.filter(id=>id!=='novice');
      const shared=new Set(groups.flatMap(id=>paths[id]));
      const own=paths.super.filter(id=>!shared.has(id));
      return section('Super Novice',own)+groups.map(job=>{
        const ids=paths[job],learned=ids.filter(id=>rank(id)>0).length;
        return `<details class="skillHelp" data-family-tree="${job}" ${open.has(job)?'open':''}>
          <summary>${jobs[job].name} · ${learned}/${ids.length}</summary><div class="treeGrid">${ids.map(row).join('')}</div></details>`;
      }).join('');
    }
    const section=(title,ids)=>ids.length?`<h2>${title}</h2><div class="treeGrid">${ids.map(row).join('')}</div>`:'';
    const ice=trees[hero.job].some(id=>['ht_freezingtrap','ba_frostjoke','nova','wz_stormgust'].includes(id));
    const options=promotionOptions(hero.job);
    const progress=options.map(step=>`<div class="promotionHint"><b>${jobs[hero.job].name} → ${jobs[step.to].name}</b>
      <span>${step.text} · ${step.owned?'Sello obtenido':'Misión de Job Changer con '+resident('guild').name}</span></div>`).join('')+
      (zone==='field'&&!hero.offers&&options.some(s=>s.ready)?action('promotion','Evolucionar',true):'');
    showDialog('skills',`
      <div class="skillBook">
        <div class="skillHead">
          <div>${heading(jobs[hero.job].name+' · Job '+hero.jobLevel,'Habilidades')}</div>
          ${action('close',hero.offers?'Volver a la elección':zone==='field'?'Continuar':'Volver',true)}
        </div>
        ${zone==='town'?'':jobSummary()+'<p class="pointLine">Firma gratuita · '+book[hero.lastSignature||signatures[hero.job]].name+'</p>'}
        ${progress}
        ${zone==='field'?school.controls():''}
        ${hero.copySkill?section('Plagiarism · 80 %',[hero.copySkill]):''}
        ${hero.auraSkills.length?`<p class="pointLine">♫ Auras activas ${hero.auraSkills.filter(id=>hero.auras[id]).length}/2 · Coste de las seleccionadas ${hero.auraSkills.reduce((sum,id)=>sum+(hero.disabledSkills[id]?0:book[id].cost),0)} SP cada ${auraPeriod} s · Regeneración de ${(hero.stats.regen*auraPeriod).toFixed(1)} SP en ese tiempo. Si te falta SP, el aura se reanuda al recuperarlo.</p>`:''}
        <details class="skillHelp">
          <summary>Cómo funcionan las habilidades</summary>
          <p>Cada nivel ganado de Job da un punto. ${hero.job==='novice'?'Basic Skill sube automáticamente hasta 9.':'Cada elección suma de 1 a 3 rangos sin superar el máximo de la técnica.'} Puedes desactivar las automáticas para ahorrar SP.</p>
          <p>Arrastra los iconos o usa ↑ y ↓ para ordenar el autocast. Mín. indica los enemigos vivos en alcance. Los impactos retrasan la carga y pueden interrumpirla con devolución de la mitad del SP.</p>
          <p>Clic derecho para reservar o liberar SP. Se aparta el coste en orden 1 → 2 → 3. El resto usa el excedente. Puedes mantener dos auras. Para las filas 2 y 3 usa Alt o Mayús con 1–9.</p>
          ${ice?'<p>Congelación se rompe al recibir daño. Dura menos en élites y minijefes. Los MVP, muertos vivientes y enemigos con Endure son inmunes.</p>':''}
          ${options.length>1?'<p>Elige una rama por aventura. '+options.map(({to})=>[to,...descendants(to)].map(id=>jobs[id].name).join(' → ')).join(' · ')+'</p>':''}
        </details>
        ${section('Concedidas por cartas',extra)}
        ${sections[hero.job].map(job=>job==='super'?superTree():section((job===family?'Básicas · ':'Avanzadas · ')+jobs[job].name,paths[job])).join('')}
      </div>`,true);
  }
  function resolveChoice(id) {
    if(dialog!=='level'||!hero.offers)return;
    const bonus=hero.draftOptions.some(key=>nextRank(key)-rank(key)>1);
    const eligible=hero.draftOptions.some(key=>cap(key)-rank(key)>=2);
    if(id){
      if(!hero.draftOptions.includes(id)||!canLearn(id))return;
      hero.skills[id]=(hero.skills[id]||0)+nextRank(id)-rank(id);
      recalculate();
    }else{
      if(!hero.charges.skip)return;
      hero.charges.skip--;
      hero.hp=hero.maxHp;
      hero.sp=hero.maxSp;
      play('_heal_effect',.13);
    }
    if(eligible)hero.dryDrafts=bonus?0:(hero.dryDrafts||0)+1;
    hero.newTier=false;
    hero.offers--;

    hero.draftOptions=[];
    hero.draftRanks={};
    updateCharacter();
    updateHUD();
    closeDialog();

    progress();
  }
  function replaceDraft(ban) {
    const key=ban?'banish':'reroll',old=hero.draftOptions;
    if(dialog!=='level'||!hero.charges[key]||!old.length)return;
    if(ban&&(!old.includes(ban)||rank(ban)))return;
    const fresh=drawOptions(old,ban?1:old.length);
    if(!fresh.some(id=>!old.includes(id)))return;
    hero.charges[key]--;
    if(ban){
      hero.banned.add(ban);
      delete hero.draftRanks[ban];
      old[old.indexOf(ban)]=fresh[0];
    }else {
      hero.draftOptions=fresh;
      hero.draftRanks={};
    }
    chooseSkill();
  }
  function toggleSkill(id) {
    if(!hero.autoSkills.includes(id)||book[id].manual)return;
    if(book[id].aura&&hero.disabledSkills[id]&&hero.auraSkills.filter(k=>!hero.disabledSkills[k]).length>=2)return notify('Desactiva un aura primero · máximo dos');
    hero.disabledSkills[id]=!hero.disabledSkills[id];
    if(hero.disabledSkills[id])hero.spReservations=hero.spReservations.filter(k=>k!==id);
    if(book[id].aura)refreshAuras();
    if(hero.disabledSkills[id] && hero.cast ?.skill.id===id) cancelCharge('change');
    $('skills').innerHTML=skillHUD();
    updateSkillHUD();
  }
  function handleSkillMenu(data) {
    const key=data.up||data.down||data.minimum;
    if(dialog==='skills'&&zone==='field'&&key&&hero.autoSkills.includes(key)){
      const y=$('dialog').scrollTop;
      if(data.minimum){
        const values=[0,1,2,3,5,8];
        hero.skillMinimum[key]=values[(values.indexOf(hero.skillMinimum[key]||0)+1)%values.length];saveInventory();
      }else reorderSkills(key,hero.autoSkills[hero.autoSkills.indexOf(key)+(data.up?-1:1)]);
      showSkills();$('dialog').scrollTop=y;return true;
    }
    if(dialog==='skills'&&zone==='field'&&(data.special||data.reserve)){
      const y=$('dialog').scrollTop;
      if(data.reserve)toggleReservation(data.reserve);
      else{school.select(data.special);recalculate();updateCharacter()}
      showSkills();$('dialog').scrollTop=y;
    }else if(data.learn)resolveChoice(data.learn);
    else if(data.banish)replaceDraft(data.banish);
    else if(data.draft==='reroll')replaceDraft();
    else if(data.draft==='skip')resolveChoice();
    else if(data.toggleSkill && dialog==='skills') {
      const y=$('dialog').scrollTop;
      toggleSkill(data.toggleSkill);
      showSkills();
      $('dialog').scrollTop=y;
      $('dialog').querySelector('[data-toggle-skill="'+data.toggleSkill+'"]')?.focus({preventScroll:true});
    } else return false;
    return true;
  }
  function skillHUD() {
    const weapon={sword:'blade',twoHandSword:'katana',bow:'bow',instrument:'violin',whip:'whip',spear:'lance',rod:'rod',book:'grimoire',dagger:'dagger',katar:'katar'};
    const basic=weapon[hero.stats.weaponType]||careerWeapons.find(row=>row[0]===hero.stats.weaponType)?.[0]||'nv_basic';
    return `<div class="skill" title="Ataque básico">${icon(basic)}<i class="recharge"></i></div>`+
      hero.autoSkills.map((id,i)=>{
        const skill=book[id], enabled=!hero.disabledSkills[id];
        const key=hudBars.label(i);
        const priority=hero.spReservations?.indexOf(id)+1||0;
        const hint=priority?' · Reserva SP '+priority+(!enabled?' pausada':'')+' · Clic derecho para liberar':reservable(id)?' · Clic derecho para reservar SP':'';
        const title=(key?key+' · ':'')+(skill.manual?'Usar ('+settings.label('KeyQ')+') ':enabled?'Desactivar ':'Activar ')+skill.name+' · '+details(skill,rank(id))+hint;
        const badge=priority?`<svg class="spEdge" viewBox="0 0 40 40" aria-hidden="true"><rect x="1" y="1" width="38" height="38" rx="4"/><rect x="1" y="1" width="38" height="38" rx="4" pathLength="120"/></svg><span class="spOrder" aria-hidden="true">${priority}</span>`:'';
        return `<button class="skill${skill.aura?' aura':''}" draggable="true" data-auto="${id}" aria-pressed="${enabled}" title="${title}" aria-label="${title}">
          ${icon(skill.icon)}<i class="recharge"></i>${badge}${key?'<kbd>'+key+'</kbd>':''}<b>${skill.manual?settings.label('KeyQ'):rank(id)}</b>
        </button>`;
      }).join('');
  }
  function updateBuffTimers(){
    const timers=$('boostTimers');
    const active=Object.entries(hero.buffs).filter(([,end])=>end>run.time)
      .map(([id,end])=>[id,Math.ceil(end-run.time)]);
    for(const [until,id] of [[run.blessUntil,'al_angelus'],[run.agiUntil,'al_incagi'],[run.powerUntil,'al_blessing']]){
      if(until>run.time)active.push([id,Math.ceil(until-run.time)]);
    }
    if(hero.amplify)active.push(['hw_magicpower','']);
    const resources=school.info();
    const value=resources+'|'+active.join('|')+'|'+(hero.boosts.badge?.grade||0)+(hero.boosts.concentration?.grade||0);
    if(timers.dataset.value===value)return;
    timers.dataset.value=value;
    timers.hidden=!active.length&&!resources;
    timers.innerHTML=(resources?`<span>${resources}</span>`:'')+active.map(([id,seconds])=>{
      const effect=book[id]||hero.boosts[id]||pickups[id],duration=seconds?seconds+' s':'1 uso';
      return '<span title="'+effect.name+' · '+duration+'" aria-label="'+effect.name+' · '+duration+'">'+icon(effect.icon||id)+duration+'</span>';
    }).join('');
  }
  function updateSkillHUD() {
    updateBuffTimers();
    const buttons=$('skills').children;
    for(let i=0;i<buttons.length;i++) {
      const btn=buttons[i], id=btn.dataset.auto, skill=book[id];
      const fraction=i ? (hero.skillReady[id]-run.time)/(hero.skillCooldown[id]||skill.delay) : hero.cooldown/hero.stats.interval;
      const percent=Math.round(clamp(fraction||0,0,1)*100);
      if(percent!==btn._percent){
        btn._percent=percent;
        (btn._charge??=btn.querySelector('.recharge')).style.height=percent+'%';
      }
      if(!i) continue;
      const singing=!!hero.auras[id];
      const low=!singing&&(!!weaponNeeded(skill)||hero.sp<costFor(skill,rank(id)));
      const lit=singing||(id==='hw_magicpower'&&!!hero.amplify)||activeBuff(id)||hero.cast?.skill.id===id;
      if(btn._low!==low){btn._low=low;btn.classList.toggle('lowSP',low)}
      if(btn._lit!==lit){btn._lit=lit;btn.classList.toggle('empowered',lit)}
    }
  }
  return {
    initSkills, manualSkill, grantSignature, syncSkills, chooseSkill, showSkills, handleSkillMenu, skillHUD, updateSkillHUD,
    skillBonuses, skillOnBasic, skillGuard, updateSkills, drawSkillEffects, school
  };
})();
