'use strict';

// RO skills compressed for a single expedition. Prerequisites are ranks in this run.
// References: https://ratemyserver.net/index.php?page=skill_db&jid=11 (also 0,1,2,3,7,9,23,4307)
const berserk=()=>hero?.buffs?.lk_berserk>run?.time;
const jobChoices=[...Array.from({length:limits.job/2},(_,i)=>2*(i+1)),limits.job];
function rollSkillRanks(roll=Math.random()){
  return roll<.002?3:roll<.042?2:1;
}
const luckyDraft=15;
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
const physicalAttacks=new Set(['tf_throwstone','tf_invenom','as_sonicblow','as_grimtooth','as_venomknife',
  'cr_holycross','cr_shieldboomerang','cr_shieldcharge','pa_shieldchain','rg_backstap','rg_raid',
  'asc_meteorassault','doubleBash','sm_bash','sm_magnum','kn_bowlingbash','kn_pierce','kn_brandishspear',
  'kn_spearboomerang','lk_spiralpierce','lk_headcrush','lk_jointbeat','ac_double','ac_shower','ac_chargearrow',
  'ht_phantasmic','ht_blitzbeat','sn_falconassault','sn_sharpshooting','ba_musicalstrike','dc_throwarrow','cg_arrowvulcan']);
function cooldownFor(skill,stats){
  const magical=/^(mg_|wz_|hw_|sa_|pf_|al_)|^(sanctuary|buster|nova|cr_grandcross|pa_pressure)$/.test(skill.id);
  const reduction=magical?stats.magicCDR:physicalAttacks.has(skill.id)?stats.physicalCDR:0;
  return skill.delay*(1-reduction);
}
const {
  initSkills, manualSkill, grantSignature, syncSkills, chooseSkill, showSkills, handleSkillMenu, skillHUD, updateSkillHUD,
  skillBonuses, skillOnBasic, skillGuard, updateSkills, drawSkillEffects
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
  const rank = id => Math.min(book[id]?.max||5,(hero.skills[id]||0)+(hero.cardSkills?.has(id)?1:0));
  const activeBuff = id => hero.buffs[id] > run.time;
  const percent = n => Math.round(100*n)+' %';
  const atk = () => hero.stats.power;
  const matk = () => hero.stats.magic*(hero.spellFactor||1);
  // Un golpe diferido o una trampa conserva la propiedad del lanzamiento.
  let currentElement;
  function withElement(element,fn){
    const previous=currentElement;
    currentElement=element;
    try { return fn(); } finally { currentElement=previous; }
  }
  const hit = (mob,base,force=100,magic=false) => damageMob(mob,base,force,magic,true,false,currentElement);
  const inside = (mob,center,r) => mob.hp>0 && dist(mob,center)<=r+mob.radius;
  const around = (center,r) => enemies.filter(m=>inside(m,center,r));
  const crowd = (mob) => mob.king || around(mob,95).length>=2;
  const cc = (mob,seconds,stun=false) => {
    const key = stun?'stunUntil':'slowUntil';
    const duration = seconds*(mob.king ? .18 : mob.elite ? .67 : 1);
    mob[key] = Math.max(mob[key]||0,run.time+duration);
  };
  const heal = n => {
    if(berserk())return;
    const amount = Math.min(Math.ceil(n),hero.maxHp-hero.hp);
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
    else hero.strikes.push({at:run.time+delay,perform,element:currentElement});
  }
  function tickStrikes() {
    const pending=hero.strikes;
    hero.strikes=[];
    for(const event of pending) {
      if(event.at<=run.time+1e-7) withElement(event.element,event.perform);
      else hero.strikes.push(event);
    }
  }
  function barrage(targets,n,damage,style='impact',finalForce=100,interrupt=false) {
    const magic=style!=='impact';
    const cue={impact:'_enemy_hit_normal2',spirit:'_enemy_hit_normal2',frost:'jack_frost',lightning:'_enemy_hit_wind2',fire:'_enemy_hit_fire1'}[style];
    for(let i=0;i<n;i++) later(i*(magic ? .175 : .155),()=>{
      let heard=false;
      for(const unit of targets) {
        if(unit.hp<=0)continue;
        if(!heard)play(cue,magic ? .10 : .075);
        heard=true;
        if(style==='spirit')ring(unit.x,unit.y,42,'#ecd0ff');
        else if(style==='fire') fire(unit);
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
      const flight=.125;
      effects.push({type:'arrow',target,x:hero.x,y:hero.y-38+offset,life:flight,max:flight});
      later(flight,()=>{
        if(target.hp<=0)return;
        flash('impact',target.x,target.y-21,24,.15);
        play('_hit_arrow',.09);
        hit(target,power,80);
      });
    });
  }
  function pulse(center,r,damage,magic,color,force=120,slow=0,stun=false) {
    if (color==='fire') fire(center,r);
    else ring(center.x,center.y,r,color);
    for(const mob of around(center,r)) {
      if(slow) cc(mob,slow,stun);
      if(damage) hit(mob,damage,force,magic);
    }
  }

  // Ground effects stay at the selected position. A trap waits for contact.
  function field(center,r,color,count,interval,trigger,trap=false) {
    const {x,y} = center;
    if(trap&&hero.fields.filter(f=>f.trap).length>=4)hero.fields.splice(hero.fields.findIndex(f=>f.trap),1);
    const effect={x,y,r,element:currentElement,magic:matk(),color,count,interval,trigger,trap,next:run.time,expiry:run.time+8};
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
    field({x:hero.x+(mob.x-hero.x)*ratio,y:hero.y+(mob.y-hero.y)*ratio},40,color,1,0,trigger,true);
  }
  function tickFields() {
    hero.fields = hero.fields.filter(f=>{
      if(run.time>=f.expiry) return false;
      if(run.time<f.next || (f.trap && !enemies.some(m=>inside(m,f,f.r)))) return true;
      withElement(f.element,()=>f.trigger(f));
      f.next += f.interval;
      return --f.count>0;
    });
  }

  // Hasta el primer ascenso solo se entrenan resistencia y primeros auxilios.
  passive('nv_basic','Basic Skill',10,r=>'VIT +'+2*r+' · ATQ y MATK +'+4*r+' %.');
  active('nv_firstaid','First Aid',5,r=>'Con menos de 75 % de HP recuperas '+(4+3*r)+' HP.',3,8,0,
    (_,r)=>heal(4+3*r),{ready:()=>hero.hp<hero.maxHp*.75,sound:'_heal_effect'});
  active('nv_trickdead','Play Dead',3,r=>'Pulsa F o toca el icono para evitar el daño por '+(1+.5*r)+' s.',5,25,0,
    (_,r)=>{hero.invincible=Math.max(hero.invincible,1+.5*r);ring(hero.x,hero.y,55,'#d3d6ff');},
    {manual:true});
  active('tf_throwstone','Throw Stone',5,r=>'Lanza una piedra por '+(120+30*r)+' % de ATQ y aturde al objetivo.',2,2.7,.2,
    (m,r)=>{arrow(m,2);hit(m,atk()*(1.2+.3*r),245);cc(m,.5+.1*r,true);},{range:228});
  passive('tf_miss','Improve Dodge',4,r=>'Probabilidad de esquivar +'+4*r+' % por golpe recibido.');
  passive('tf_double','Double Attack',5,r=>'El ataque básico tiene '+10*r+' % de probabilidad de golpear dos veces.');
  active('tf_invenom','Envenom',5,r=>'Nube venenosa de '+(r<3?2:3)+' pulsos de '+(45+r*15)+' % de ATQ. Radio '+(42+10*r)+'. Ralentiza.',7,5,0,
    (m,r)=>field(m,42+10*r,'#98f49c',r<3?2:3,.65,f=>pulse(f,f.r,atk()*(.45+.15*r),false,f.color,20,.95)));
  passive('tf_steal','Steal',5,r=>'Probabilidad base de obtener otro material por baja · '+(.4*r).toFixed(1)+' %.');
  active('tf_hiding','Hiding',3,r=>'Si te rodean, esquivas el daño durante '+(.6+.2*r).toFixed(1)+' s.',5,14,0,
    (_,r)=>{hero.invincible=Math.max(hero.invincible,.6+.2*r);ring(hero.x,hero.y,65,'#a6a4ff');},
    {ready:()=>hero.invincible<=0&&around(hero,83).length>=3});
  passive('as_katar','Katar Mastery',5,r=>'Con katar, ATQ +'+6*r+' %. El katar duplica la probabilidad de crítico.');
  active('as_sonicblow','Sonic Blow',5,r=>'Ocho cortes de '+(40+9*r)+' % de ATQ. El primero aturde.',r=>8+r,4.6,0,
    (m,r)=>barrage([m],8,atk()*(.40+.09*r),'impact',170,true),{range:103,perHitSound:true});
  active('as_grimtooth','Grimtooth',5,r=>'Espinas en línea a 235 de alcance. '+(125+35*r)+' % de ATQ y lentitud.',9,3.9,.18,
    (m,r)=>{
      const a=Math.atan2(m.y-hero.y,m.x-hero.x),u=Math.cos(a),v=Math.sin(a);
      for(let i=1;i<=5;i++)flash('impact',hero.x+i*46*u,hero.y+i*46*v-12,31,.26);
      for(const t of around(hero,235)){
        const x=t.x-hero.x,y=t.y-hero.y;
        if(x*u+y*v>0&&Math.abs(x*v-y*u)<34+t.radius){hit(t,atk()*(1.25+.35*r));cc(t,1.2);}
      }
    },{range:230,need:{as_sonicblow:2,tf_hiding:1}});
  active('as_enchantpoison','Enchant Poison',4,r=>'Imbuye tu arma con Veneno durante '+(6+2*r)+' s. Evita usarlo contra hongos venenosos.',7,17,0,
    (_,r)=>buff('as_enchantpoison',6+2*r),{need:{tf_invenom:1}});
  active('as_venomdust','Venom Dust',5,r=>'Nube de '+(2+r)+' pulsos de 55 % de ATQ. Ralentiza en un radio de 112.',12,7,.24,
    (m,r)=>field(m,112,'#bb77d6',2+r,.52,f=>pulse(f,f.r,atk()*.55,false,f.color,0,1.2)),
    {range:164,need:{tf_invenom:2}});
  active('as_venomknife','Venom Knife',5,r=>'Arroja una daga a distancia por '+(140+35*r)+' % de ATQ.',4,2.2,0,
    (m,r)=>{arrow(m,0);hit(m,atk()*(1.4+.35*r),120);ring(m.x,m.y,32,'#a6ea60');},{range:224});
  active('as_cloaking','Cloaking',4,r=>'Durante 6 s, movimiento +15 % y FLEE +'+(8+5*r)+'.',8,15,0,
    ()=>buff('as_cloaking',6),{need:{tf_hiding:1}});
  active('asc_breaker','Soul Breaker',5,r=>'Un golpe de '+(180+40*r)+' % de ATQ seguido de otro de '+(180+40*r)+' % de MATK neutral.',r=>10+r,4.3,.32,
    (m,r)=>{
      const factor=1.8+.4*r,magic=matk()*factor;
      hit(m,atk()*factor,55);flash('impact',m.x,m.y-18,40,.22);
      later(.22,()=>{if(m.hp>0){ring(m.x,m.y,70,'#dbb9ff');damageMob(m,magic,210,true,true,false,'neutral');}});
    },{range:230});
  active('asc_edp','Enchant Deadly Poison',5,r=>'Potencia el daño físico un '+(25+10*r)+' % durante 9 s sin cambiar el elemento.',16,17,.24,
    ()=>buff('asc_edp',9),{need:{as_enchantpoison:1}});
  active('asc_meteorassault','Meteor Assault',5,r=>'Tres ondas de '+(80+23*r)+' % de ATQ a tu alrededor. Aturde al primer impacto.',14,5,.22,
    (_,r)=>{ring(hero.x,hero.y,158,'#d581ff');barrage(around(hero,158),3,atk()*(.8+.23*r),'impact',260,true);},
    {range:140,need:{as_sonicblow:2}});
  passive('asc_katar','Advanced Katar Mastery',5,r=>'Con katar, crítico +'+(2*r)+' puntos antes del multiplicador.',{as_katar:2});
  passive('ricochet','Rebote',5,r=>'Cada dos ataques básicos golpeas a otro enemigo cercano por '+(70+22*r)+' % de ATQ.',{tf_throwstone:1});
  book.ricochet.icon='tf_throwstone';
  passive('tf_pickstone','Recolector',5,r=>'Radio de recogida +'+(24*r)+'. Las pociones curan '+(3*r)+' % de HP adicional.');
  active('al_holylight','Holy Light',5,r=>'Destello en área por '+(70+15*r)+' % de ATQ y '+(80+20*r)+' % de MATK.',10,4.7,.44,
    (m,r)=>pulse(m,89,atk()*(.7+.15*r)+matk()*(.8+.2*r),true,'#fff6a8'),{range:202});
  active('al_heal','Heal',5,r=>'Recupera '+(8+5*r)+' HP más ½ MATK si falta un tercio de HP.',r=>7+r,7,.4,
    (_,r)=>heal(8+5*r+matk()*.5),{ready:()=>hero.hp<hero.maxHp*.66,sound:'_heal_effect'});
  active('al_blessing','Blessing',5,r=>'ATQ y MATK +'+(8+4*r)+' % por 16 s.',10,19,.25,
    ()=>buff('al_blessing',16));
  active('al_incagi','Increase AGI',4,r=>'Movimiento y frecuencia de ataque +'+(6+3*r)+' % por 12 s.',8,16,.2,
    ()=>buff('al_incagi',12));
  active('sanctuary','Sanctuary',5,r=>'Santuario a tus pies durante 3 s. Cura '+(3+r)+' % de HP por pulso.',16,18,.35,
    (_,r)=>field(hero,96,'#aaffcc',3,1,f=>{
      ring(f.x,f.y,f.r,f.color);
      if(dist(hero,f)<=f.r)heal(Math.ceil(hero.maxHp*(.03+.01*r)));
    }),{icon:'al_heal',ready:()=>hero.hp<hero.maxHp*.7,sound:'_heal_effect'});
  active('doubleBash','Double Bowling Bash',5,r=>'De 2 a 5 impactos de '+(80+15*r)+' % de ATQ según el grupo.',18,6,.45,
    (m,r)=>{
      const group=around(m,110);
      barrage(group,Math.min(5,1+group.length),atk()*(.8+.15*r));
      ring(m.x,m.y,110,'#ffe572');
    },{need:{nv_basic:3},icon:'kn_bowlingbash'});
  active('buster','Meteor Storm Buster',5,r=>'Cinco meteoritos de '+(85+20*r)+' % de MATK.',22,8,1.15,
    (m,r)=>meteors(m,5,.32,127,matk()*(.85+.2*r)),
    {need:{mg_firebolt:1},icon:'wz_meteorstorm',range:250});
  active('nova','Jack Frost Nova',5,r=>'Congela a tu alrededor 2 s e inflige '+(210+55*r)+' % de MATK.',15,7,.43,
    (_,r)=>pulse(hero,150,matk()*(2.1+.55*r),true,'#73e9ff',180,2,true),
    {need:{nv_basic:1},icon:'mg_frostdiver',range:130});
  // Swordman and Knight.
  passive('sm_sword','Sword Mastery',5,r=>'Espada o daga equipada. ATQ +'+5*r+' %.');
  passive('sm_twohand','Two-Handed Sword Mastery',5,r=>'Con espada a dos manos, ATQ +'+8*r+' % y alcance +'+3*r+'.',{sm_sword:1});
  passive('sm_recovery','Increase HP Recovery',5,r=>'Recuperas '+r+' % de HP cada 5 s al quedarte quieto.');
  active('sm_bash','Bash',5,r=>'Golpe de '+(100+30*r)+' % de ATQ con fuerte empuje.'+(r>=2?' La onda golpea a los vecinos al 45 %.':' Desde Nv. 2 alcanza a los vecinos.'),8,2,0,
    (m,r)=>{hit(m,atk()*(1+.3*r),340);const radius=34+7*r;ring(m.x,m.y,radius,'#ffe591');if(r>=2)for(const t of around(m,radius))if(t!==m)hit(t,atk()*(1+.3*r)*.45,150);if(rank('sm_fatalblow'))cc(m,1,true);},
    {sound:'ef_bash'});
  passive('sm_fatalblow','Fatal Blow',1,()=>'Bash también aturde durante 1 s.',{sm_bash:2});
  active('sm_magnum','Magnum Break',5,r=>'Explosión cercana por '+(120+30*r)+' % de ATQ que empuja al grupo.',14,4,0,
    (_,r)=>pulse(hero,153,atk()*(1.2+.3*r),false,'fire',510),{range:126,need:{sm_bash:1},sound:'ef_bash'});
  active('sm_provoke','Provoke',5,r=>'Durante 6 s infliges '+(15+5*r)+' % más daño y recibes 10 % más.',5,10,0,
    ()=>buff('sm_provoke',6),{range:170});
  active('sm_endure','Endure',4,r=>'Resistes el próximo golpe durante '+(3+r)+' s.',8,10,0,
    (_,r)=>buff('sm_endure',3+r),{need:{sm_provoke:1},range:100});
  active('kn_bowlingbash','Bowling Bash',5,r=>'Golpeas al grupo dos veces por '+(100+25*r)+' % de ATQ y lo apartas.',15,5,.48,
    (m,r)=>{barrage(around(m,119),2,atk()*(1+.25*r),'impact',415);ring(m.x,m.y,119,'#ffebae');},
    {range:125,sound:'ef_bash'});
  active('kn_autocounter','Auto Counter',4,r=>'Bloqueas un golpe y contraatacas por '+(150+50*r)+' % de ATQ.',6,6,0,
    ()=>buff('kn_autocounter',2),{range:69,ready:()=>!hero.invincible});
  active('kn_twohandquicken','Two-Hand Quicken',5,r=>'Frecuencia de ataque +'+(15+5*r)+' % por 10 s.',12,14,.2,
    ()=>buff('kn_twohandquicken',10),{need:{sm_twohand:1}});
  const spear = () => atk()*(hero.stats.weaponType==='spear'?1.2:1);
  active('kn_pierce','Pierce',5,r=>'1 a 3 golpes según tamaño por '+(100+20*r)+' % de ATQ. Con lanza +20 %.',7,2.8,0,
    (m,r)=>{barrage([m],m.king?3:m.elite||m.radius>17?2:1,spear()*(1+.2*r));ring(m.x,m.y,52,'#fff0ac');},
    {range:150});
  active('kn_brandishspear','Brandish Spear',5,r=>'Barrido frontal de '+(180+35*r)+' % de ATQ. Con lanza +20 %.',13,4,.6,
    (m,r)=>{
      const angle = Math.atan2(m.y-hero.y,m.x-hero.x);
      effects.push({type:'slash',angle,half:1.1,x:hero.x,y:hero.y-22,radius:202,life:.34,max:.34});
      for(const t of around(hero,202)) {
        if(Math.cos(Math.atan2(t.y-hero.y,t.x-hero.x)-angle)>Math.cos(1.1)) hit(t,spear()*(1.8+.35*r),340);
      }
    },{range:175,need:{kn_pierce:1}});

  // Archer and Hunter. Falconry also enables free attacks scaling with LUK.
  active('ac_double','Double Strafe',5,r=>'Dos flechas de '+(100+10*r)+' % de ATQ cada una. Desde Nv. 2 y 4 atraviesan a uno y dos enemigos más.',r=>5+r,2.8,0,
    (m,r)=>{const power=atk()*(1+.1*r);shoot(m,power,0);shoot(m,power,.185,8);
      if(r>=2){
        const a=Math.atan2(m.y-hero.y,m.x-hero.x),x=Math.cos(a),y=Math.sin(a),near=dist(hero,m);
        const line=around(hero,hero.stats.range+105).filter(t=>{
          const dx=t.x-hero.x,dy=t.y-hero.y;
          return t!==m && dx*x+dy*y>=near && Math.abs(dx*y-dy*x)<t.radius+17;
        }).sort((a,b)=>dist(a,hero)-dist(b,hero));
        line.slice(0,Math.floor(r/2)).forEach((t,i)=>shoot(t,power*.72,.25+i*.12));
      }});
  active('ac_shower','Arrow Shower',5,r=>'Lluvia de flechas de '+(100+20*r)+' % de ATQ con empuje.',15,4,.28,
    (m,r)=>{
      for(let i=0;i<13;i++) {
        const d=118*Math.sqrt(i/13), x=m.x+Math.sin(2.4*i)*d, y=m.y+Math.cos(2.4*i)*d;
        effects.push({type:'arrow',x:x-40,y:y-158,tx:x,ty:y,life:.22,max:.22});
      }
      pulse(m,117,atk()*(1+.2*r),false,'#fff5a5',300);
    },{need:{ac_double:2},ready:crowd});
  passive('ac_owl',"Owl's Eye",5,r=>'DEX +'+r+'. Crítico +'+r+' %.');
  passive('ac_vulture',"Vulture's Eye",5,r=>'Alcance de tiro +'+15*r+'.',{ac_owl:1});
  active('ac_concentration','Improve Concentration',5,r=>'ATQ y frecuencia de ataque +'+(8+3*r)+' % por 14 s.',12,17,.3,
    ()=>buff('ac_concentration',14),{need:{ac_vulture:1}});
  active('ac_chargearrow','Charge Arrow',5,r=>'Empuja al enemigo cercano por '+(130+25*r)+' % de ATQ.',9,3,.36,
    (m,r)=>{arrow(m,0);hit(m,atk()*(1.3+.25*r),670);},{range:130});
  passive('ac_makingarrow','Arrow Crafting',4,r=>'Técnicas de arco −'+5*r+' % de SP. Con DEX 20, la flecha básica atraviesa a un segundo enemigo.');
  active('ht_phantasmic','Phantasmic Arrow',5,r=>'Flecha espectral que perfora la fila por '+(105+r*20)+' % de ATQ.',8,3.4,.2,
    (m,r)=>{
      const angle=Math.atan2(m.y-hero.y,m.x-hero.x), dx=Math.cos(angle),dy=Math.sin(angle);
      const length=hero.stats.range+32;
      arrow({x:hero.x+length*dx,y:hero.y+length*dy},0);
      for(const unit of around(hero,length)) {
        const x=unit.x-hero.x, y=unit.y-hero.y;
        if(x*dx+y*dy>0 && Math.abs(x*dy-y*dx)<unit.radius+16) hit(unit,atk()*(1.05+.2*r),185);
      }
    });
  passive('ht_falcon','Falconry Mastery',1,()=>'El halcón ataca gratis al disparar. La probabilidad aumenta con LUK.');
  passive('ht_steelcrow','Steel Crow',5,r=>'Daño del halcón +'+10*r+' %.',{ht_blitzbeat:1});
  function blitz(m,r) {
    const {dex,int}=hero.stats.stats;
    const damage=(9+.7*int+.35*dex+.35*hero.level)*(1+.1*rank('ht_steelcrow'));
    barrage(around(m,93),r,damage);
    ring(m.x,m.y,93,'#fffde5');
    hero.falcon={x:m.x,y:m.y,start:run.time};
  }
  active('ht_blitzbeat','Blitz Beat',5,r=>'El halcón golpea en área '+r+(r===1?' vez.':' veces.')+' Escala con INT y DEX.',
    r=>6+2*r,3.8,.45,blitz,{need:{ht_falcon:1}});
  active('ht_landmine','Land Mine',5,r=>'Coloca una mina de '+(160+40*r)+' % de ATQ que aturde.',9,4,.18,
    (m,r)=>trap(m,'#f2ca70',f=>pulse(f,91,atk()*(1.6+.4*r),false,'fire',170,.7,true)));
  active('ht_anklesnare','Ankle Snare',4,r=>'Lazo que inmoviliza por '+(1+.5*r)+' s al pisarlo.',6,5,.1,
    (m,r)=>trap(m,'#ebc997',f=>pulse(f,73,0,false,f.color,0,1+.5*r,true)));
  active('ht_freezingtrap','Freezing Trap',4,r=>'Trampa de hielo. Congela en área e inflige '+(125+r*25)+' % de ATQ.',11,6,.15,
    (m,r)=>trap(m,'#96eeff',f=>pulse(f,119,atk()*(1.25+.25*r),false,f.color,65,1.6,true)),
    {need:{ht_anklesnare:1}});
  active('ht_claymoretrap','Claymore Trap',5,r=>'Mina de gran alcance por '+(210+r*50)+' % de ATQ.',16,6,.24,
    (m,r)=>trap(m,'#ffa960',f=>pulse(f,147,atk()*(2.1+.5*r),false,'fire',320)),{need:{ht_landmine:1}});

  // Mage and Wizard.
  passive('mg_srecovery','Increase SP Recovery',5,r=>'SP máximos +'+6*r+' %. Regeneras '+(.45*r).toFixed(2)+' SP/s más.');
  active('mg_firebolt','Fire Bolt',5,r=>(r+1)+' impactos de fuego de 105 % de MATK. Desde Nv. 2 y 4 salta a uno y dos vecinos.',r=>7+2*r,2.2,r=>.38+.13*r,
    (m,r)=>{
      const power=matk()*1.05;
      barrage([m],r+1,power,'fire');
      if(r>=2)around(m,110).filter(t=>t!==m).sort((a,b)=>dist(a,m)-dist(b,m))
        .slice(0,Math.floor(r/2)).forEach((t,i)=>later(.24+.16*i,()=>barrage([t],1,power*.85,'fire')));
    });
  active('mg_fireball','Fire Ball',5,r=>'Explosión de fuego por '+(125+r*25)+' % de MATK.',14,3,.64,
    (m,r)=>pulse(m,116,matk()*(1.25+.25*r),true,'fire'),{need:{mg_firebolt:2}});
  active('mg_firewall','Fire Wall',5,r=>'Barrera de 4 pulsos de '+(55+r*10)+' % de MATK que empuja a quien la cruce.',17,6,.55,
    (m,r)=>field(m,76,'#ffbf61',4,.5,f=>pulse(f,76,f.magic*(.55+.1*r),true,'fire',430)),
    {need:{mg_fireball:1}});
  active('mg_coldbolt','Cold Bolt',5,r=>(r+1)+' impactos de 95 % de MATK que ralentizan.',r=>7+2*r,2.4,r=>.36+.12*r,
    (m,r)=>barrage([m],r+1,matk()*.95,'frost'));
  active('mg_lightningbolt','Lightning Bolt',5,r=>'Descarga de '+(r+1)+' golpes de 100 % de MATK. Interrumpe.',r=>7+2*r,2.5,r=>.36+.12*r,
    (m,r)=>barrage([m],r+1,matk(),'lightning',100,true));
  active('mg_thunderstorm','Thunderstorm',5,r=>'Descarga de área con '+(r+1)+' pulsos de 85 % de MATK.',r=>14+2*r,5,.95,
    (m,r)=>field(m,104,'#ede791',r+1,.24,f=>stormPulse(f,'lightning',.85,35)),
    {need:{mg_lightningbolt:2}});
  active('mg_napalmbeat','Napalm Beat',5,r=>'Onda espectral de '+(105+25*r)+' % de MATK en área pequeña.',6,2,.28,
    (m,r)=>pulse(m,82,matk()*(1.05+.25*r),true,'#d5c1ff'));
  active('mg_safetywall','Safety Wall',4,r=>'Crea un refugio fijo que anula '+(1+r)+' golpes durante 5 s.',14,11,.35,
    (_,r)=>{hero.wall={x:hero.x,y:hero.y,left:r+1,until:run.time+5};},{range:112,need:{mg_napalmbeat:1}});
  active('mg_energycoat','Energy Coat',3,r=>'Reduce el daño recibido un '+(15+5*r)+' % por 12 s.',10,16,.35,
    ()=>buff('mg_energycoat',12),{range:140});
  function stormPulse(f,style,scale,force,freeze=0) {
    flash(style,f.x,f.y,f.r,freeze ? .41 : .23);
    play(freeze?'jack_frost':'_enemy_hit_wind2',.10);
    pulse(f,f.r,f.magic*scale,true,f.color,force,freeze,freeze>0);
  }
  active('wz_stormgust','Storm Gust',5,r=>r+(r===1?' ráfaga':' ráfagas')+'. Daño total de '+(280+40*r)+' % de MATK. Radio '+(92+12*r)+'. Congela '+(.35+.08*r).toFixed(2)+' s.',r=>16+2*r,8,1.35,
    (m,r)=>field(m,92+12*r,'#91efff',r,.47,f=>stormPulse(f,'frost',(2.8+.4*r)/r,85,.35+.08*r)));
  active('wz_jupitel','Jupitel Thunder',5,r=>(2+r)+' impactos con empuje. Daño total de '+(240+40*r)+' % de MATK.',r=>9+r,4,.8,
    (m,r)=>barrage([m],r+2,matk()*(2.4+.4*r)/(r+2),'lightning',480));
  active('wz_meteorstorm','Meteor Storm',5,r=>'Lluvia de '+(3+r)+' meteoritos de 110 % de MATK. Aturde.',24,7,1.4,
    (m,r)=>meteors(m,r+3,.39,87,matk()*1.1,.33),{need:{mg_fireball:1}});
  active('wz_vermilion','Lord of Vermilion',5,r=>'Tormenta de cuatro descargas de '+(75+20*r)+' % de MATK.',22,7,1.24,
    (m,r)=>field(m,147,'#f9fca2',4,.32,f=>stormPulse(f,'lightning',.75+.2*r,55)),
    {need:{wz_jupitel:2,mg_thunderstorm:1}});
  active('wz_quagmire','Quagmire',4,r=>'Pantano que ralentiza en área durante '+(3+r)+' s.',10,8,.4,
    (m,r)=>field(m,128,'#b1d884',3+r,1,f=>pulse(f,128,0,true,f.color,0,1.15)));

  active('detox','Detoxify',1,()=> 'Limpia veneno y lentitud.',4,6,0,
    ()=>{hero.slow=hero.poison=0;ring(hero.x,hero.y,56,'#81ffb2');},
    {icon:'tf_detoxify',ready:()=>hero.slow>0||hero.poison>0});
  passive('kn_spearmastery','Spear Mastery',4,r=>'Daño de lanza +'+8*r+' %.',{kn_pierce:1});
  active('kn_spearboomerang','Spear Boomerang',4,r=>'Arma arrojadiza, '+(185+50*r)+' % de ATQ. Golpea en línea.',9,3,.2,
    (m,r)=>{
      const a=Math.atan2(m.y-hero.y,m.x-hero.x),x=Math.cos(a),y=Math.sin(a);
      arrow({x:hero.x+310*x,y:hero.y+310*y},0);
      for(const t of around(hero,310)) if((t.x-hero.x)*x+(t.y-hero.y)*y>0 &&
        Math.abs((t.x-hero.x)*y-(t.y-hero.y)*x)<t.radius+24) hit(t,spear()*(1.85+.5*r),250);
    },{range:290,need:{kn_pierce:1}});
  // Tercera etapa. El daño de los ataques repetidos se reparte entre sus impactos.
  active('lk_aurablade','Aura Blade',5,r=>'Tus ataques básicos infligen un '+(12+3*r)+' % más de daño durante 8 s.',10,12,0,
    ()=>buff('lk_aurablade',8),{range:158});
  active('lk_concentration','Concentration',5,r=>'Durante 6 s ganas '+(12+3*r)+' % de ATQ y 15 HIT. Pierdes un 15 % de tu DEF.',10,12,0,
    ()=>buff('lk_concentration',6),{range:160});
  active('lk_spiralpierce','Spiral Pierce',5,r=>'Cinco estocadas de '+(55+5*r)+' % de ATQ cada una. Con lanza, cada golpe suma 10 % de ATQ.',15,6,.32,
    (m,r)=>barrage([m],5,atk()*(.55+.05*r+(hero.stats.weaponType==='spear'?.1:0)),'impact',230),
    {need:{kn_pierce:2},range:174,perHitSound:true});
  active('lk_headcrush','Head Crush',5,r=>'Golpe de '+(160+20*r)+' % de ATQ. Sangrado de 25 % de ATQ cada segundo durante 4 s.',9,5,0,
    (m,r)=>{
      const base=atk();
      hit(m,base*(1.6+.2*r));
      for(let i=1;i<=4;i++)later(i,()=>{if(m.hp>0){ring(m.x,m.y,28,'#f4797e');hit(m,base*.25,0)}});
    });
  active('lk_jointbeat','Joint Beat',5,r=>'Golpea por '+(130+20*r)+' % de ATQ y ralentiza durante 3 s.',8,5,0,
    (m,r)=>{cc(m,3);hit(m,atk()*(1.3+.2*r),145);flash('impact',m.x,m.y-24)});
  active('lk_berserk','Berserk',1,()=>'Durante 6 s ganas 30 % de velocidad de ataque y 20 % de ATQ. Pierdes 2 % de HP por segundo y no puedes curarte ni lanzar habilidades.',
    ()=>Math.ceil(hero.maxSp*.2),35,0,()=>{
      hero.rageTick=run.time+1;
      hero.rageLeft=6;
      hero.invincible=0;
      buff('lk_berserk',6);
    },{manual:true});
  active('sn_sight','True Sight',5,r=>'Durante 8 s ganas '+(8+2*r)+' % de ATQ, 10 HIT y 8 puntos de crítico.',12,14,0,
    ()=>buff('sn_sight',8),{range:264});
  active('sn_falconassault','Falcon Assault',5,r=>'El halcón ataca cinco veces por un total de '+(250+30*r)+' % de ATQ y 50 % de MATK. Prioriza élites y jefes.',14,6,.26,
    (m,r)=>{
      hero.falcon={x:m.x,y:m.y,start:run.time};
      barrage([m],5,(atk()*(2.5+.3*r)+matk()*.5)/5,'impact',175);
    },{need:{ht_blitzbeat:2},range:305,perHitSound:true});
  active('sn_sharpshooting','Sharp Shooting',5,r=>'Una flecha atraviesa hasta ocho objetivos por '+(220+20*r)+' % de ATQ. Puede hacer crítico.',12,5,.36,
    (m,r)=>{
      const d=dist(m,hero)||1,x=(m.x-hero.x)/d,y=(m.y-hero.y)/d,len=hero.stats.range+135;
      const along=t=>(t.x-hero.x)*x+(t.y-hero.y)*y;
      arrow({x:hero.x+len*x,y:hero.y+len*y},0);
      for(const t of around(hero,len).filter(t=>along(t)>=0&&Math.abs((t.x-hero.x)*y-(t.y-hero.y)*x)<=t.radius+21)
        .sort((a,b)=>along(a)-along(b)).slice(0,8))damageMob(t,atk()*(2.2+.2*r),150,false,true,true);
    },{range:253});
  active('sn_windwalk','Wind Walk',5,r=>'Durante 8 s te mueves un '+(10+2*r)+' % más rápido y ganas 10 FLEE.',8,14,0,
    ()=>buff('sn_windwalk',8),{range:255});
  active('hw_magicpower','Amplify Magic Power',5,r=>'El siguiente hechizo ofensivo inflige un '+(20+5*r)+' % más de daño en total.',10,8,0,
    (_,r)=>{hero.amplify=1.2+.05*r;ring(hero.x,hero.y,74,'#eeaaff')},{range:225,ready:()=>!hero.amplify});
  active('hw_napalmvulcan','Napalm Vulcan',5,r=>'Tres ondas espectrales en un área pequeña. Cada una inflige '+(90+10*r)+' % de MATK.',13,5,.44,
    (m,r)=>barrage(around(m,82),3,matk()*(.9+.1*r),'spirit'),{need:{mg_napalmbeat:2},range:228,perHitSound:true});
  active('hw_gravitation','Gravitation Field',5,r=>'Campo de gravedad con cinco pulsos de '+(64+6*r)+' % de MATK. Ralentiza a quienes lo cruzan.',20,10,1,
    (m,r)=>field(m,122,'#dba4ff',5,.55,f=>pulse(f,f.r,f.magic*(.64+.06*r),true,f.color,0,.82)),{need:{wz_quagmire:1},range:225});
  const dispellable=()=>run.marks.find(mark=>mark.released&&['oil','mist','venom'].includes(mark.key)
    &&mark.zones.some(z=>dist(hero,z)<(z.r||0)+85));
  active('hw_ganbantein','Ganbantein',1,()=> 'Disipa una zona cercana de veneno, niebla o aceite. Los ataques principales de los jefes se mantienen.',12,15,0,
    ()=>{const mark=dispellable();run.marks=run.marks.filter(m=>m!==mark);ring(hero.x,hero.y,116,'#c2e7ff')},
    {ready:dispellable});
  // Sage premia acercarse entre casteos. Professor repite únicamente rayos lanzados con SP.
  const bolts={mg_firebolt:'fire',mg_coldbolt:'frost',mg_lightningbolt:'lightning'};
  passive('sa_autospell','Auto Spell',5,r=>'Cada ataque básico tiene un '+(20+10*r)+' % de lanzar '+Math.ceil(r/2)+' impactos de un Bolt aprendido y activo, al 90 % de MATK.');
  passive('sa_freecast','Free Cast',3,r=>'Te mueves al '+Math.round(78+22*r/3)+' % de velocidad mientras lanzas hechizos.');
  passive('sa_magicrod','Magic Rod',3,r=>'Recuperas '+(2*r)+' SP al atacar con vara o grimorio.');
  active('sa_spellbreaker','Spell Breaker',3,r=>'Interrumpe el lanzamiento de un enemigo común o élite. Inflige '+(110+45*r)+' % de MATK.',4,4,0,
    (m,r)=>{m.cast=null;cc(m,.6,true);ring(m.x,m.y,52,'#ddacff');hit(m,matk()*(1.1+.45*r),85,true)},
    {range:235,need:{sa_magicrod:1}});
  active('sa_volcano','Volcano',4,r=>'Terreno de fuego. '+(2+r)+' pulsos de 80 % de MATK.',18,7,.48,
    (m,r)=>field(m,102,'#ff9958',2+r,.58,f=>pulse(f,f.r,f.magic*.8,true,'fire',20)),{need:{mg_firebolt:2},range:198});
  active('sa_deluge','Deluge',4,r=>'Agua que ralentiza. '+(2+r)+' pulsos de 55 % de MATK.',15,7,.38,
    (m,r)=>field(m,114,'#67d9ff',2+r,.7,f=>pulse(f,f.r,f.magic*.55,true,f.color,0,1.2)),{need:{mg_coldbolt:1},range:206});
  active('sa_violentgale','Violent Gale',4,r=>'Viento a tus pies. '+(2+r)+' pulsos de 60 % de MATK con empuje.',16,7,.28,
    (_,r)=>field(hero,123,'#96ffcd',2+r,.45,f=>pulse(f,f.r,f.magic*.6,true,f.color,295)),{need:{mg_lightningbolt:1},range:122});
  passive('pf_doublecasting','Double Casting',5,r=>'Fire, Cold y Lightning Bolt tienen un '+(10+10*r)+' % de repetirse sin gastar más SP.');
  passive('pf_memorize','Memorize',3,r=>'Reduce un '+(8*r)+' % el tiempo de lanzamiento.',{sa_freecast:1});
  active('pf_fogwall','Wall of Fog',3,r=>'Crea niebla durante 4 s. Dentro recibes un '+(10+8*r)+' % menos de daño y los enemigos se ralentizan.',18,12,.35,
    ()=>field(hero,108,'#cae0ff',9,.5,f=>{f.fog=true;pulse(f,f.r,0,true,f.color,0,.74)}),{range:136});
  active('pf_spiderweb','Spider Web',3,r=>'Inmoviliza a los enemigos cercanos al objetivo durante '+(.6+.4*r).toFixed(1)+' s. Dura menos contra élites y jefes.',12,6,.2,
    (m,r)=>pulse(m,87,0,true,'#fff4d4',0,.6+.4*r,true),{range:195});
  // Cruzados. El conjunto de la aventura decide qué técnicas de escudo se ofrecen.
  active('cr_holycross','Holy Cross',5,r=>'Dos cortes sagrados de '+(90+15*r)+' % de ATQ cada uno.',7,3.4,0,
    (m,r)=>barrage([m],2,atk()*(.90+.15*r),'impact',145),{range:88,perHitSound:true});
  passive('cr_trust','Faith',4,r=>'HP máximos +'+4*r+' %.');
  active('cr_grandcross','Grand Cross',4,r=>'Tres pulsos en cruz. Cada uno combina '+(42+9*r)+' % de ATQ y 40 % de MATK.',17,7,.48,
    (_,r)=>{
      const power=atk()*(.42+.09*r)+matk()*.4;
      for(let i=0;i<3;i++)later(i*.36,()=>{
        const {x,y}=hero;
        effects.push({type:'crossLight',x,y,life:.35,max:.35});
        for(const m of around(hero,158))if(Math.min(Math.abs(m.x-x),Math.abs(m.y-y))<=35+m.radius)
          hit(m,power,45,true);
      });
    },{need:{cr_holycross:2},range:110});
  passive('cr_autoguard','Auto Guard',4,r=>'Con escudo, '+4*r+' % de bloquear un impacto físico.');
  passive('cr_reflectshield','Reflect Shield',4,r=>'Con escudo devuelve un '+(15+10*r)+' % del daño físico recibido.',{cr_autoguard:1});
  active('cr_shieldboomerang','Shield Boomerang',4,r=>'El escudo rebota entre '+(1+r)+' enemigos por 110 % de ATQ cada uno.',9,4,.15,
    (m,r)=>{
      const targets=around(m,152).sort((a,b)=>dist(a,m)-dist(b,m)).slice(0,1+r);
      const power=1.1*atk();
      targets.forEach((t,i)=>later(i*.15,()=>{
        if(t.hp<=0)return;
        ring(t.x,t.y,32,'#9de6ff');hit(t,power,85);
      }));
    },{range:186});
  active('cr_shieldcharge','Shield Charge',3,r=>'Repele a los enemigos cercanos por '+(115+25*r)+' % de ATQ y los aturde.',10,6,0,
    (_,r)=>pulse(hero,102,atk()*(1.15+.25*r),false,'#cbdfff',395,.35+.15*r,true),{range:83,ready:crowd});
  active('pa_shieldchain','Shield Chain',5,r=>'Cinco impactos de '+(57+9*r)+' % de ATQ con el escudo.',14,5.8,.32,
    (m,r)=>barrage([m],5,atk()*(.57+.09*r),'impact',170),{range:184,perHitSound:true});
  active('pa_pressure','Pressure',4,r=>'Luz sagrada por '+(115+28*r)+' % de ATQ y 12 % de tus HP máximos.',12,5,.34,
    (m,r)=>pulse(m,78,atk()*(1.15+.28*r)+hero.maxHp*.12,true,'#ffe786'),{range:197});
  aura('pa_gospel','Gospel',3,r=>'Reduce el daño un '+(4+3*r)+' % y acelera la recuperación de HP.',4,{cr_trust:1});
  active('pa_sacrifice','Sacrifice',3,r=>'Con F, gasta 8 % de HP y golpea en área por '+(160+40*r)+' % de ATQ y 25 % de HP máximos.',6,13,0,
    (_,r)=>{
      hero.hp-=Math.ceil(.08*hero.maxHp);
      pulse(hero,135,atk()*(1.6+.4*r)+hero.maxHp*.25,false,'#ffad96',245);
    },{manual:true,need:{cr_trust:2},ready:()=>hero.hp>Math.ceil(.08*hero.maxHp)&&around(hero,135).length>0});

  // La rama Rogue prepara emboscadas y recuerda el elemento del último hechizo recibido.
  active('rg_backstap','Back Stab',5,r=>'Ataque de '+(165+32*r)+' % de ATQ. Daño +40 % si el objetivo está inmovilizado o debilitado.',6,2.9,0,
    (m,r)=>{
      const open=m.stunUntil>run.time||m.strippedUntil>run.time||activeBuff('st_chasewalk');
      flash('impact',m.x,m.y-22,45,.19);hit(m,atk()*(1.65+.32*r)*(open?1.4:1),56);
    },{range:78});
  active('rg_raid','Raid',4,r=>'Golpea alrededor por '+(115+30*r)+' % de ATQ y aturde brevemente.',10,5,.12,
    (_,r)=>pulse(hero,105,atk()*(1.15+.3*r),false,'#d5a0ff',70,.45+.13*r,true),{range:92,ready:crowd});
  passive('rg_snatcher','Snatcher',4,r=>'Al derrotar enemigos, +'+(.4*r).toFixed(1)+' % de obtener otro material común.',{tf_steal:1});
  passive('rg_tunneldrive','Tunnel Drive',3,r=>'Velocidad de movimiento +'+3*r+' %.');
  passive('rg_plagiarism','Plagiarism',4,r=>'Copia el elemento de la última magia recibida. Cada cuarto básico repite ese elemento por '+(70+25*r)+' % de ATQ.');
  active('rg_striparmor','Strip Armor',4,r=>'Expone durante 5 s al objetivo. Reduce su DEF un '+(15+10*r)+' %.',7,7,.12,
    (m,r)=>strip(m,.15+.1*r,0),{range:139});
  active('rg_closeconfine','Close Confine',3,r=>'Fija al objetivo y a quienes lo rodean durante '+(.7+.35*r).toFixed(2)+' s. Menos contra jefes.',8,5,.1,
    (m,r)=>pulse(m,66,0,false,'#b69de4',0,.7+.35*r,true),{range:106});
  function strip(m,defense,attack){
    if(m.strippedUntil<=run.time||!m.strippedUntil)m.armorLoss=m.attackLoss=0;
    m.strippedUntil=run.time+5;
    m.armorLoss=Math.max(m.armorLoss,defense);
    m.attackLoss=Math.max(m.attackLoss,attack);
    ring(m.x,m.y,36,'#d792e6');
  }
  active('st_fullstrip','Full Strip',4,r=>'Durante 5 s, reduce la DEF del grupo un '+(25+10*r)+' % y su daño un '+(6+3*r)+' %.',13,8,.22,
    (m,r)=>{for(const t of around(m,98))strip(t,.25+.1*r,.06+.03*r)},{range:160});
  active('st_chasewalk','Chase Walk',4,r=>'Durante 5 s ganas '+(8+3*r)+' % de velocidad, esquiva y la ventaja de Back Stab.',11,11,0,
    ()=>buff('st_chasewalk',5),{range:135});
  passive('st_preserve','Preserve',3,r=>'Conserva la copia elemental frente a magia neutral. La repite cada tres básicos con '+15*r+' % de ATQ adicional.',{rg_plagiarism:1});
  passive('st_rejectsword','Reject Sword',3,r=>'Probabilidad de '+(6+4*r)+' % de desviar la mitad del daño físico hacia el atacante.');

  // Repertorio adaptado de RateMyServer (oficios 19, 20, 4020 y 4021).
  // Las actuaciones siguen al músico. Solo se paga SP al iniciar la secuencia.
  function performance(count,interval,radius,color,power,slow=0){
    for(let i=0;i<count;i++)later(i*interval,()=>{
      pulse(hero,radius,power,false,color,38,slow);
      const a=TAU*i/count;
      effects.push({type:'note',x:hero.x,y:hero.y-24,tx:hero.x+Math.cos(a)*radius,ty:hero.y-24+Math.sin(a)*radius,life:.46,max:.46});
    });
  }
  active('ba_musicalstrike','Musical Strike',5,r=>'Nota de '+(140+30*r)+' % de ATQ que estalla alrededor del objetivo.',8,3.6,.18,
    (m,r)=>pulse(m,69,atk()*(1.4+.3*r),false,'#ffdc81',85),{range:202,sound:'guitar'});
  passive('ba_musicallesson','Music Lessons',5,r=>'Con instrumento, ATQ +'+5*r+' % y alcance +'+4*r+'.');
  active('ba_dissonance','Dissonance',4,r=>(2+r)+' pulsos de 55 % de ATQ que te siguen.',13,7,.25,
    (_,r)=>performance(2+r+rank('bd_encore'),.52,138,'#f9d36f',atk()*.55),{range:136});
  active('ba_frostjoke','Frost Joke',3,r=>'Congela a los enemigos cercanos durante '+(.5+.35*r).toFixed(2)+' s. Menos contra jefes.',11,8,.2,
    (_,r)=>pulse(hero,132,0,false,'#9fe7ff',0,.5+.35*r,true),{range:128,ready:crowd});
  aura('ba_poembragi','Poem of Bragi',3,r=>'Reduce el lanzamiento y la recarga de ataques y hechizos un '+(6+4*r)+' %.',3);
  aura('ba_appleidun','Apple of Idun',3,r=>'Añade un '+(1+r)+' % de HP máximo a la recuperación cada 5 s.',3);
  aura('ba_assassincross','Assassin Cross of Sunset',3,r=>'Frecuencia de ataque +'+(8+4*r)+' %.',3,{ba_musicallesson:1});

  active('dc_throwarrow','Throw Arrow',5,r=>'Lanza una flecha a distancia por '+(160+30*r)+' % de ATQ.',7,3,.12,
    (m,r)=>shoot(m,atk()*(1.6+.3*r),0),{range:212,perHitSound:true});
  passive('dc_dancinglesson','Dance Lessons',5,r=>'Con látigo, ATQ +'+4*r+' % y velocidad de movimiento +'+2*r+' %.');
  active('dc_uglydance','Ugly Dance',4,r=>(2+r)+' barridos de 65 % de ATQ alrededor de ti.',12,6.8,.12,
    (_,r)=>performance(2+r,.38,104,'#ff91cb',atk()*.65),{range:102});
  active('dc_dontforgetme',"Don't Forget Me",3,r=>'Ralentiza en un radio de '+(110+12*r)+' durante tres pulsos.',10,7,.15,
    (_,r)=>performance(3,.85,110+12*r,'#ca9dff',0,1.25),{range:118});
  aura('dc_fortunekiss',"Fortune's Kiss",4,r=>'Crítico básico +'+(5+3*r)+' puntos porcentuales.',3);
  aura('dc_serviceforyou','Service for You',3,r=>'Técnicas −'+(10+5*r)+' % de SP. Recupera '+(.4*r).toFixed(1)+' SP/s extra. Las auras conservan su coste.',3,{dc_dancinglesson:1});
  aura('dc_humming','Humming',3,r=>'HIT +'+(6+6*r)+' para acertar contra enemigos evasivos.',2);
  active('dc_scream','Scream',3,r=>'Aturde durante '+(.45+.3*r).toFixed(2)+' s a los enemigos en un radio de 145. Menos contra jefes.',12,8,0,
    (_,r)=>pulse(hero,145,0,false,'#ffbfeb',0,.45+.3*r,true),{range:128,ready:crowd});

  active('cg_arrowvulcan','Arrow Vulcan',5,r=>'Prioriza jefes. Nueve flechas de '+(34+6*r)+' % de ATQ cada una.',18,7,.46,
    (m,r)=>{const power=atk()*(.34+.06*r);for(let i=0;i<9;i++)shoot(m,power,i*.14,(i%3-1)*8)},
    {range:226,perHitSound:true});
  passive('bd_encore','Encore',3,r=>'Dissonance suma '+r+' '+(r===1?'pulso':'pulsos')+' sin pagar SP adicional.',{ba_dissonance:1});
  aura('bd_drumbattlefield','Drum on the Battlefield',3,r=>'ATQ +'+(4+3*r)+' % y daño recibido −8 %.',4);
  active('bd_lullaby','Lullaby',3,r=>'Duerme a los enemigos alrededor del objetivo durante '+(.6+.4*r).toFixed(1)+' s. Menos contra jefes.',14,8,.28,
    (m,r)=>pulse(m,95,0,false,'#bdd2ff',0,.6+.4*r,true),{range:210,ready:crowd});
  active('cg_tarotcard','Tarot Card of Fate',4,r=>'Golpea un grupo por '+(120+25*r)+' % de ATQ. Al azar, ralentiza o aturde.',14,6,.24,
    (m,r)=>{const stun=Math.random()<.35;pulse(m,88,atk()*(1.2+.25*r),false,'#ff9cdd',70,stun?.95:2,stun)},{range:196});
  active('cg_moonlit','Moonlit Water Mill',3,r=>'Empuja a los enemigos a tu alrededor por '+(110+40*r)+' % de ATQ.',13,6.5,0,
    (_,r)=>pulse(hero,120,atk()*(1.1+.4*r),false,'#dbdfff',450),{range:92,ready:crowd});
  aura('cg_hermode',"Hermode's Rod",3,r=>'Reduce el daño recibido un '+(6+4*r)+' %.',4);
  function manualSkill(id=hero.autoSkills.find(k=>book[k].manual)){
    if(zone!=='field'||dialog||!id||!book[id]?.manual||!rank(id)||berserk())return;
    if(hero.skillReady[id]>run.time)return notify('Disponible en '+Math.ceil(hero.skillReady[id]-run.time)+' s');
    if(id==='pa_sacrifice'&&!book[id].ready())return notify('Necesitas un enemigo cerca y suficiente vida.');
    if(hero.sp<costFor(book[id],rank(id)))return notify('Te faltan SP para usar '+book[id].name);
    hero.cast=null;
    release(book[id],hero);
  }
  // Cada oficio aporta solo sus técnicas propias. K muestra las ramas alcanzables.
  const paths = {
    crusader:['cr_holycross','cr_trust','cr_grandcross','cr_autoguard','cr_shieldboomerang','cr_shieldcharge','cr_reflectshield'],
    paladin:['pa_shieldchain','pa_pressure','pa_gospel','pa_sacrifice'],
    rogue:['rg_backstap','rg_raid','rg_tunneldrive','rg_plagiarism','rg_striparmor','rg_closeconfine','rg_snatcher'],
    stalker:['st_fullstrip','st_chasewalk','st_preserve','st_rejectsword'],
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
  const sections=Object.fromEntries(Object.keys(jobs).map(id=>[id,[...lineage(id),...descendants(id)]]));
  const trees=Object.fromEntries(Object.keys(jobs).map(id=>[id,[...new Set(sections[id].flatMap(job=>paths[job]))]]));
  book.wz_jupitel.need={};
  book.wz_stormgust.need={mg_coldbolt:2};
  book.kn_bowlingbash.need={};
  book.kn_autocounter.need={sm_endure:1};
  book.al_heal.need={};
  book.al_incagi.need={nv_basic:1};
  // Las firmas son gratuitas. Se conservan los rangos de todas las etapas.
  function grantSignature(){
    const set=activeGear(profile,hero.job);
    const id=hero.job==='knight' && gearInfo(profile,set.weapon)?.type==='spear'
      ? 'kn_pierce' : hero.job==='paladin'&&!set.shield?'pa_pressure':signatures[hero.job];
    for(const skill of [id,jobs[hero.job].aura].filter(Boolean)){
      hero.signatures.add(skill);
      hero.skills[skill]=Math.max(hero.skills[skill]||0,1);
    }
  }
  const hasLearned=()=>Object.keys(hero.skills).some(id=>!hero.signatures.has(id));
  const draftSize=()=>hero.stats.stats.luck>=luckyDraft?5:4;
  function jobSummary() {
    const pending=jobChoices.filter(n=>n>hero.jobLevel);
    const next=pending[0];
    const current=jobChoices.length-pending.length-hero.offers;
    const title=hero.offers?'Punto '+(current+1)+' de '+jobChoices.length:
      next?'Próximo punto en Job '+next:'Elecciones completadas';
    return `<div class="jobSummary">
      <div><b>${title}</b><span>${Object.keys(hero.skills).length} habilidades · Sin límite</span></div>
      <div><span>${hero.offers>1?(hero.offers-1)+' en espera · ':''}Job 20 otorga dos puntos</span>
      <span>${hero.job==='novice'?'Novice · Basic Skill y First Aid':'LUK '+hero.stats.stats.luck+' · '+(draftSize()===5?'Hasta 5 opciones':'5.ª opción con LUK '+luckyDraft)}</span></div>
    </div>`;
  }
  function tier(id) {
    return sections[hero.job].find(job=>paths[job].includes(id))||jobs[hero.job].family;
  }
  function currentTier(id) {
    return lineage(hero.job).includes(tier(id));
  }
  function syncSkills() {
    hero.cardSkills=new Set([...hero.stats.cards].map(id=>cardTable[id].skill).filter(Boolean));
    const known=new Set([...Object.keys(hero.skills),...hero.cardSkills]);
    hero.autoSkills=[...known].filter(id=>book[id].use||book[id].aura);
    hero.auraSkills=hero.autoSkills.filter(id=>book[id].aura);
    if(hero.cast&&!hero.autoSkills.includes(hero.cast.skill.id)) hero.cast=null;
    hero.skillCursor%=Math.max(1,hero.autoSkills.length);
  }
  function initSkills() {
    $('skills').onclick=event=>{
      const button=event.target.closest('[data-auto]');
      if(zone!=='field'||dialog||!button)return;
      const id=button.dataset.auto;
      if(book[id].manual)manualSkill(id);else toggleSkill(id);
    };
    Object.assign(hero,{
      cardSkills:new Set(),signatures:new Set(),offers:0,draftOptions:[],draftRanks:{},banned:new Set(),basicCount:0,
      charges:Object.fromEntries(Object.entries(talents).map(([id,t])=>[id,t.initial+profile.talents[id]])), skills:{}, disabledSkills:{}, autoSkills:[],
      skillReady:{}, skillCooldown:{}, skillCursor:0, buffs:{}, fields:[], strikes:[], falcon:null,
      wall:null, hpTick:5, cast:null, auraSkills:[], performing:{}, auras:{}
    });
  }
  function skillBonuses(unit,gear) {
    const level = id=>unit.skills?.[id]||0;
    const boost = (id,base,step)=>unit.buffs?.[id]>run.time?base+step*level(id):0;
    const song=(id,base,step)=>unit.auras?.[id]?base+step*unit.auras[id]:0;
    const training = .04*level('nv_basic')+boost('al_blessing',.08,.04)+boost('sm_provoke',.15,.05);
    const sight=boost('sn_sight',.08,.02),focus=boost('lk_concentration',.12,.03);
    const wind=boost('sn_windwalk',.10,.02),rage=boost('lk_berserk',.2,0);
    const concentration = boost('ac_concentration',.08,.03);
    const agility = boost('al_incagi',.06,.03);
    const cloak=boost('as_cloaking',8,5),chase=boost('st_chasewalk',.08,.03);
    const katar=gear.weaponType==='katar';
    const swords=['sword','twoHandSword','dagger'].includes(gear.weaponType);
    const mastery=swords ? .05*level('sm_sword') : 0;
    const reach=gear.weaponType==='twoHandSword'?level('sm_twohand'):0;
    const music=gear.weaponType==='instrument'?level('ba_musicallesson'):0;
    const dance=gear.weaponType==='whip'?level('dc_dancinglesson'):0;
    const stagePower=.05*music+.04*dance+song('bd_drumbattlefield',.04,.03);
    return {
      dex:level('ac_owl'),vit:2*level('nv_basic'),
      hit:(sight?10:0)+(focus?15:0)+song('dc_humming',6,6),flee:(wind?10:0)+cloak+Math.round(100*chase),armor:focus?.85:1,
      power:1+training+stagePower+boost('asc_edp',.25,.1)+(katar?.06*level('as_katar'):0)+concentration+mastery+sight+focus+rage+.08*reach+(gear.weaponType==='spear'?.08*level('kn_spearmastery'):0),
      magic:1+training,
      speed:(1+agility+wind+.02*dance+chase+.03*level('rg_tunneldrive')+(cloak?.15:0))*(unit.buffs?.badge>run.time?1.25:1),
      interval:(unit.buffs?.concentration>run.time?.9:1)/(1+agility+(rage?.3:0)+concentration+boost('kn_twohandquicken',.15,.05)+song('ba_assassincross',.08,.04)),
      bragi:song('ba_poembragi',.06,.04),idun:song('ba_appleidun',.01,.01)+song('pa_gospel',0,.01),
      spDiscount:song('dc_serviceforyou',.10,.05),
      auraGuard:(1-song('bd_drumbattlefield',.08,0))*(1-song('cg_hermode',.06,.04))*(1-song('pa_gospel',.04,.03)),
      hp:1+.04*level('cr_trust'), sp:1+.06*level('mg_srecovery'),
      regen:.45*level('mg_srecovery')+song('dc_serviceforyou',0,.4), crit:(katar?.02*level('asc_katar'):0)+.01*level('ac_owl')+(sight?.08:0)+song('dc_fortunekiss',.05,.03),
      range:15*level('ac_vulture')+3*reach+4*music, def:0
    };
  }
  function skillGuard(damage,mob,magic=false,element='neutral') {
    const wall=hero.wall;
    if(berserk())return Math.max(1,Math.round(damage));
    if(wall && wall.until>run.time && wall.left && dist(hero,wall)<69) wall.left--;
    else if(activeBuff('kn_autocounter')) {
      delete hero.buffs.kn_autocounter;
      pulse(hero,108,atk()*(1.5+.5*rank('kn_autocounter')),false,'#ffda83',370);
    } else if(activeBuff('sm_endure')) delete hero.buffs.sm_endure;
    else if(!magic&&hero.stats.shield&&rank('cr_autoguard')&&Math.random()<.04*rank('cr_autoguard')){
      ring(hero.x,hero.y,52,'#92d7ff');
    }else if(!rank('tf_miss') || Math.random()>=rank('tf_miss')*.04) {
      if(rank('pf_fogwall')&&hero.fields.some(f=>f.fog&&dist(hero,f)<=f.r))damage*=.90-.08*rank('pf_fogwall');
      if(activeBuff('mg_energycoat')) damage*=.85-.05*rank('mg_energycoat');
      damage*=hero.stats.auraGuard;
      if(activeBuff('sm_provoke')) damage*=1.1;
      if(magic&&rank('rg_plagiarism')&&(!rank('st_preserve')||element!=='neutral'||!hero.imprint)){
        if(hero.imprint!==element)floatText('Copia · '+elements[element],hero.x,hero.y-78,'#ceabff',14);
        hero.imprint=element;
      }
      if(!magic&&mob?.hp>0){
        const reject=rank('st_rejectsword');
        const reflect=hero.stats.shield&&rank('cr_reflectshield');
        if(reject&&Math.random()<.06+.04*reject){
          damage*=.5;
          later(.12,()=>damageMob(mob,damage,32,false,true,false,'neutral'));
        }else if(reflect){
          const recoil=damage*(.15+.1*reflect);
          later(.12,()=>damageMob(mob,recoil,32,false,true,false,'neutral'));
        }
      }
      return Math.max(1,Math.round(damage));
    }
    floatText('MISS',hero.x,hero.y-72,'#a9edff',15);
    hero.invincible=.16;
    return 0;
  }
  function skillOnBasic(target) {
    if(hero.imprint&&rank('rg_plagiarism')&&target.hp>0){
      const preserve=rank('st_preserve');
      hero.echoCount=(hero.echoCount||0)+1;
      if(hero.echoCount>=(preserve?3:4)){
        hero.echoCount=0;
        const power=atk()*(.7+.25*rank('rg_plagiarism')+.15*preserve);
        withElement(hero.imprint,()=>later(.18,()=>{
          if(target.hp<=0)return;
          ring(target.x,target.y,42,'#bea1ff');hit(target,power,65,true);
        }));
      }
    }
    if(rank('sa_magicrod')&&['rod','book'].includes(hero.stats.weaponType))
      hero.sp=Math.min(hero.maxSp,hero.sp+2*rank('sa_magicrod'));
    const auto=rank('sa_autospell');
    if(auto&&target.hp>0&&Math.random()<.2+.1*auto){
      const enabled=Object.keys(bolts).filter(id=>rank(id)&&!hero.disabledSkills[id]);
      const id=enabled[Math.floor(Math.random()*enabled.length)];
      if(id)withElement(skillElements[id],()=>barrage([target],Math.ceil(auto/2),matk()*.9,bolts[id]));
    }
    if(rank('ricochet') && ++hero.basicCount%2===0){
      const other=around(target,155).filter(m=>m!==target).sort((a,b)=>dist(a,target)-dist(b,target))[0];
      if(other)shoot(other,atk()*(.7+.22*rank('ricochet')),.10);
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
      if(extra) {arrow(extra,0);hit(extra,atk()*(.62+.09*rank('ac_makingarrow')));}
    }
    if(target.hp>0 && rank('tf_double') && Math.random()<rank('tf_double')*.1) {
      const power=atk();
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
    const archery=skill.id.startsWith('ac_')||skill.id==='ht_phantasmic';
    if(skill.aura)return cost;
    return Math.round(cost*(archery?1-.05*rank('ac_makingarrow'):1)*(1-hero.stats.spDiscount));
  }
  function castTime(skill,r) {
    const base=typeof skill.cast==='function'?skill.cast(r):skill.cast;
    return base*hero.stats.cast*(1-.08*rank('pf_memorize'));
  }
  function weaponNeeded(skill) {
    const type=hero.stats.weaponType;
    if(['cr_autoguard','cr_reflectshield','cr_shieldcharge','cr_shieldboomerang','pa_shieldchain'].includes(skill.id)&&!hero.stats.shield)return 'Requiere escudo';
    if(['ba_musicalstrike','ba_musicallesson'].includes(skill.id)&&type!=='instrument')return 'Requiere instrumento';
    if(['dc_throwarrow','dc_dancinglesson'].includes(skill.id)&&type!=='whip')return 'Requiere látigo';
    if(skill.id==='cg_arrowvulcan'&&!['instrument','whip'].includes(type))return 'Requiere instrumento o látigo';
    if(['as_katar','asc_katar'].includes(skill.id)&&type!=='katar')return 'Requiere katar';
    if(skill.id==='kn_spearmastery'&&type!=='spear')return 'Requiere lanza';
    if(skill.id==='sm_sword'&&!['sword','twoHandSword','dagger'].includes(type))return 'Requiere espada o daga';
    if(['sm_twohand','kn_twohandquicken'].includes(skill.id)&&type!=='twoHandSword')return 'Requiere espada a dos manos';
    if (['ac_double','ac_shower','ac_chargearrow','ht_phantasmic'].includes(skill.id)
        && !dexWeapon(type)) return 'Requiere arco, instrumento o látigo';
    return '';
  }
  function targetFor(skill) {
    if (['sanctuary','detox','tf_hiding','nv_firstaid','nv_trickdead','al_heal','hw_ganbantein'].includes(skill.id)) return hero;
    if(['lk_spiralpierce','sn_falconassault','cg_arrowvulcan','pa_shieldchain','st_fullstrip'].includes(skill.id)){
      const group=around(hero,skill.range);
      const priority=group.find(m=>m.king)||group.find(m=>m.elite);
      if(priority)return priority;
    }
    if(skill.id==='sa_spellbreaker')return enemies.find(m=>!m.king&&m.cast&&inside(m,hero,skill.range));
    const spell=skill.id.startsWith('mg_')||skill.id.startsWith('wz_');
    let nearest=skill.range||(spell?204:hero.stats.range), target=null;
    for(const mob of enemies) {
      if(mob.hp<=0) continue;
      const d=dist(hero,mob)-mob.radius;
      if(d<nearest) {target=mob;nearest=d;}
    }
    return target;
  }
  function release(skill,target) {
    const r=rank(skill.id);
    const cost=costFor(skill,r);
    if(!target || weaponNeeded(skill) || hero.sp<cost || hero.disabledSkills[skill.id]) return;
    hero.sp-=cost;
    const cooldown=cooldownFor(skill,hero.stats);
    hero.skillCooldown[skill.id]=cooldown;
    hero.skillReady[skill.id]=run.time+cooldown;
    if(target!==hero) swing(target);
    // El campo y los proyectiles capturan el MATK al lanzar una sola vez.
    const amplified=hero.amplify&&/^(mg_|wz_|hw_)/.test(skill.id)
      && !['mg_safetywall','mg_energycoat','wz_quagmire','hw_ganbantein','hw_magicpower'].includes(skill.id);
    hero.spellFactor=amplified?hero.amplify:1;
    if(amplified)hero.amplify=0;
    withElement(skillElements[skill.id]||hero.stats.weaponElement,()=>{
      skill.use(target,r);
      const echo=rank('pf_doublecasting');
      if(echo&&bolts[skill.id]&&Math.random()<.1+.1*echo)later(.175*(r+1),()=>{
        const next=target.hp>0?target:targetFor(skill);
        if(!next||hero.disabledSkills[skill.id])return;
        floatText('Double Casting',hero.x,hero.y-91,'#ffe6a6',15);
        skill.use(next,r);
      });
    });
    hero.spellFactor=1;
    if(!skill.perHitSound)skillVisual(skill.id,target);
    floatText(skill.name,hero.x,hero.y-91,'#cff7ff',15);
    if(!skill.perHitSound)play(skill.sound||jobs[hero.job].sound,.15);
  }
  // El mantenimiento corre con el reloj de combate, incluso al caminar o atacar.
  // El periodo ya pagado sigue siendo válido si se apaga y reactiva una canción.
  function refreshAuras(){
    const next=auraRanksFor(hero,[hero],run.time);
    if(Object.keys(next).length===Object.keys(hero.auras).length&&
      Object.keys(next).every(id=>next[id]===hero.auras[id]))return;
    hero.auras=next;
    recalculate();
  }
  function tickAuras(){
    let changed=false;
    for(const id of hero.auraSkills){
      if(hero.disabledSkills[id])continue;
      if(hero.performing[id]>run.time){
        if(hero.auras[id]!==rank(id))changed=true;
        continue;
      }
      const cost=book[id].cost;
      if(hero.sp>=cost){
        hero.sp-=cost;
        hero.performing[id]=run.time+auraPeriod;
        changed=true;
      }else if(hero.performing[id]){
        delete hero.performing[id];
        changed=true;
      }
    }
    if(changed)refreshAuras();
  }
  function updateSkills(dt) {
    if(hero.auraSkills.length)tickAuras();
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
      if(recovery && hero.hp<hero.maxHp && !hero.moving) {
        heal(hero.maxHp*.01*recovery);
      }
    }
    if(hero.cast) {
      const cast=hero.cast;
      cast.left-=dt;
      if(cast.left<=0) {
        hero.cast=null;
        release(cast.skill,cast.target.hp>0?cast.target:targetFor(cast.skill));
      }
      return true;
    }
    if(hero.attack || !enemies.length) return false;

    // Rotate the next affordable cast so cheap attacks do not drain the reserve forever.
    // The basic attack continues while SP regenerates or the target is out of range.
    const queue=hero.autoSkills;
    for(let i=0;i<queue.length;i++) {
      const index=(hero.skillCursor+i)%queue.length;
      const id=queue[index], skill=book[id], r=rank(id);
      if(skill.aura || skill.manual || hero.disabledSkills[id] || weaponNeeded(skill) || hero.skillReady[id]>run.time) continue;
      const cost=costFor(skill,r);
      if(cost>hero.maxSp) continue;
      const target=targetFor(skill);
      if(!target || (skill.ready && !skill.ready(target))) continue;
      if(hero.sp<cost) {
        hero.skillCursor=index;
        return false;
      }
      hero.skillCursor=(index+1)%queue.length;
      const time=castTime(skill,r);
      if(time) hero.cast={skill,target,max:time,left:time};
      else release(skill,target);
      return true;
    }
    return false;
  }

  function drawSkillEffects() {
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
    if(hero.cast && images.cast) {
      ctx.save();
      ctx.translate(hero.x,hero.y);
      ctx.scale(1,.59);
      ctx.rotate(run.time*2);
      ctx.globalAlpha=.79;
      ctx.drawImage(images.cast,-68,-68,136,136);
      ctx.restore();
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
  const canLearn=id=>zone==='field' && trees[hero.job].includes(id) && !hero.banned.has(id)
    && rank(id)<book[id].max && !weaponNeeded(book[id]) && unlocked(id);
  function drawOptions(avoid=[],count=draftSize()){
    const legal=trees[hero.job].filter(canLearn);
    const pool=legal.filter(id=>!avoid.includes(id));
    const result=[];
    function draw(filter) {
      if(result.length>=count)return;
      const options=pool.filter(id=>!result.includes(id)&&filter(id));
      if(options.length)result.push(options[Math.floor(Math.random()*options.length)]);
    }
    // Una salida ofensiva temprana y acceso a la especialización tras el cambio.
    const opening={novice:['nv_firstaid'],thief:['tf_throwstone','tf_invenom'],mage:['mg_napalmbeat'],
      sword:['sm_magnum'],archer:['ac_double','ac_chargearrow']}[jobs[hero.job].family];
    if(!hasLearned())draw(id=>opening.includes(id));
    if(jobs[hero.job].from)draw(id=>!hero.skills[id] && tier(id)===hero.job);
    draw(id=>hero.skills[id]);
    // El hueco libre mezcla activas y pasivas, incluidas las de etapas previas.
    draw(id=>!hero.skills[id]);
    for(let i=0;i<count;i++)draw(()=>true);
    // Si quedan pocos candidatos, conserva solo los imprescindibles al renovar.
    for(const id of avoid)if(result.length<count&&legal.includes(id))result.push(id);
    return result;
  }
  const nextRank=id=>Math.min(book[id].max,rank(id)+hero.draftRanks[id]);
  function details(skill,r) {
    if(skill.aura)return 'Aura · '+skill.cost+' SP cada '+auraPeriod+' s · Radio '+auraRadius;
    if(weaponNeeded(skill))return weaponNeeded(skill);
    if(!skill.use) return 'Pasiva · Sin costo';
    const time=castTime(skill,r);
    return (skillElements[skill.id]?elements[skillElements[skill.id]]+' · ':'')+(skill.manual?'Manual (F) · ':'')+costFor(skill,r)+' SP · '+(time?time.toFixed(2)+' s':'Instantánea')+' · Recarga '+Number(cooldownFor(skill,hero.stats).toFixed(2))+' s';
  }
  function chooseSkill() {
    if(zone!=='field'||!hero.offers)return false;
    if(!hero.draftOptions.length)hero.draftOptions=drawOptions();
    if(!hero.draftOptions.length){hero.offers=0;return false}
    const {reroll,banish,skip}=hero.charges;
    const canReplace=trees[hero.job].some(id=>canLearn(id)&&!hero.draftOptions.includes(id));
    const cards=hero.draftOptions.map((id,i)=>{
      hero.draftRanks[id]??=rollSkillRanks();
      const skill=book[id],now=rank(id),next=nextRank(id);
      const gain=next-now;
      const status=(hero.skills[id]?'Mejora':now?'Carta + rango':'Nueva')+' · '+(now?now+' → ':'Nv. ')+next;
      const unlocks=trees[hero.job].filter(key=>!hero.banned.has(key)&&!weaponNeeded(book[key])&&book[key].need[id]>now&&book[key].need[id]<=next).map(key=>book[key].name);
      return `<div class="draftSlot"><button class="choice" data-gain="${gain}" data-learn="${id}">
        ${icon(skill.icon)}<span>
        <em class="skillKind ${skill.use||skill.aura?'':'passive'}">${skill.aura?'♫ Aura':skill.manual?'Manual (F)':skill.use?'Automática':'Pasiva'} · ${status}</em>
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
      <p class="record">Marco gris +1 · azul +2 · dorado +3. Excluir retira una opción de esta aventura. Saltar recupera ${berserk()?'25 % de SP. Berserk bloquea la curación.':'25 % de HP y SP.'}</p>
      <div class="actions">
        <button class="secondary" data-draft="reroll" ${canReplace&&reroll?'':'disabled'}>Renovar · ${reroll}</button>
        <button class="secondary" data-draft="skip" ${skip?'':'disabled'}>Saltar · ${skip}</button>
        ${action('skills','Ver árbol (K)')}</div>`,true);
    return true;
  }
  function showSkills() {
    const family=jobs[hero.job].family;
    const row=id=>{
      const skill=book[id],r=rank(id),enabled=!hero.disabledSkills[id],banned=hero.banned.has(id);
      const needs=Object.entries(skill.need).map(([key,min])=>book[key].name+' '+rank(key)+'/'+min+(hero.banned.has(key)?' (excluida)':rank(key)>=min?' ✓':''));
      const opens=trees[hero.job].filter(k=>book[k].need[id]).map(k=>book[k].name+' (rango '+book[k].need[id]+')');
      if(!currentTier(id)) needs.unshift(sections[hero.job].filter(job=>paths[job].includes(id)).map(job=>jobs[job].name).join(' o '));
      const toggle=skill.manual?'<strong>F</strong>':r&&(skill.use||skill.aura)?`<button data-toggle-skill="${id}" aria-pressed="${enabled}"
        aria-label="Usar ${skill.name} automáticamente">${enabled?'Activa':'Inactiva'}</button>`:'';
      return `<article class="treeSkill ${r?'learned':!banned&&unlocked(id)?'':'locked'}">
        ${icon(skill.icon)}<div>
          <b>${skill.name} <span>${r} / ${skill.max}</span></b>
          ${banned?'<strong>Excluida · </strong>':''}${skill.describe(r||1)}
          <small>${details(skill,r||1)}${hero.cardSkills.has(id)?' · Carta':''}</small>
          ${needs.length&&!r?'<small class="learnNext">Requiere '+needs.join(' + ')+'</small>':''}
          ${opens.length?'<small class="learnNext">Da acceso a '+opens.join(' · ')+'</small>':''}
        </div><div class="skillActions">${toggle}</div>
      </article>`;
    };
    const extra=[...hero.cardSkills].filter(id=>!trees[hero.job].includes(id));
    const section=(title,ids)=>ids.length?`<h2>${title}</h2><div class="treeGrid">${ids.map(row).join('')}</div>`:'';
    const options=promotionOptions(hero.job);
    const progress=options.map(step=>`<div class="promotionHint"><b>${jobs[hero.job].name} → ${jobs[step.to].name}</b>
      <span>${step.text} · ${step.owned?'Sello obtenido':'Misión del gremio en Prontera (J)'}</span></div>`).join('')+
      (zone==='field'&&!hero.offers&&options.some(s=>s.ready)?action('promotion','Evolucionar',true):'');
    showDialog('skills',`
      <div class="skillBook">
        <div class="skillHead">
          <div>${heading(jobs[hero.job].name+' · Job '+hero.jobLevel,'Habilidades')}</div>
          ${action('close',hero.offers?'Volver a la elección':zone==='field'?'Continuar':'Volver',true)}
        </div>
        ${zone==='town'?'':jobSummary()}
        ${progress}
        ${hero.auraSkills.length?`<p class="pointLine">♫ Las auras te siguen. Mantener las seleccionadas cuesta ${hero.auraSkills.reduce((sum,id)=>sum+(hero.disabledSkills[id]?0:book[id].cost),0)} SP cada ${auraPeriod} s. Si faltan SP, se reanudan al recuperarlos.</p>`:''}
        <p class="pointLine">Sin límite de habilidades. Cada dos niveles de Job recibes un punto. Job 20 da dos. Cada elección suma de 1 a 3 rangos sin superar el máximo.</p>
        <p>${hero.job==='novice'?'Hasta el primer ascenso solo puedes mejorar Basic Skill y First Aid.':'Hasta cuatro opciones o cinco con LUK '+luckyDraft+'.'} Desactiva las automáticas para ahorrar SP.</p>
        ${options.length>1?'<p class="pointLine">Elige una rama por aventura. '+options.map(({to})=>[to,...descendants(to)].map(id=>jobs[id].name).join(' → ')).join(' · ')+'</p>':''}
        ${section('Concedidas por cartas',extra)}
        ${sections[hero.job].map(job=>section((job===family?'Básicas · ':'Avanzadas · ')+jobs[job].name,paths[job])).join('')}
      </div>`,true);
  }
  function resolveChoice(id) {
    if(dialog!=='level'||!hero.offers)return;
    if(id){
      if(!hero.draftOptions.includes(id)||!canLearn(id))return;
      hero.skills[id]=(hero.skills[id]||0)+nextRank(id)-rank(id);
      recalculate();
    }else{
      if(!hero.charges.skip)return;
      hero.charges.skip--;
      if(!berserk())hero.hp=Math.min(hero.maxHp,hero.hp+Math.ceil(hero.maxHp*.25));
      hero.sp=Math.min(hero.maxSp,hero.sp+Math.ceil(hero.maxSp*.25));
    }
    hero.offers--;
    
    hero.draftOptions=[];
    hero.draftRanks={};
    updateCharacter();
    updateHUD();
    closeDialog();
    if(!hero.offers && hero.jobLevel===limits.job)notify('Job 20 · Elecciones completadas'+(heirs(hero.job).length?' · Revisa tu ascenso en K':''),4);
    progress();
  }
  function replaceDraft(ban) {
    const key=ban?'banish':'reroll',old=hero.draftOptions;
    if(dialog!=='level'||!hero.charges[key]||!old.length)return;
    if(ban&&(!old.includes(ban)||rank(ban)))return;
    const fresh=drawOptions(old,ban?1:draftSize());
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
    hero.disabledSkills[id]=!hero.disabledSkills[id];
    if(book[id].aura)refreshAuras();
    if(hero.disabledSkills[id] && hero.cast?.skill.id===id) hero.cast=null;
    $('skills').innerHTML=skillHUD();
    updateSkillHUD();
  }
  function handleSkillMenu(data) {
    if(data.learn)resolveChoice(data.learn);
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
    const basic=weapon[hero.stats.weaponType]||'nv_basic';
    return `<div class="skill" title="Ataque básico">${icon(basic)}<i class="recharge"></i></div>`+
      [...hero.autoSkills].sort((a,b)=>Number(!!book[b].manual)-Number(!!book[a].manual)).map((id,i)=>{
        const skill=book[id], enabled=!hero.disabledSkills[id];
        const key=hudBars.label(i);
        const title=(key?key+' · ':'')+(skill.manual?'Usar (F) ':enabled?'Desactivar ':'Activar ')+skill.name+' · '+details(skill,rank(id));
        return `<button class="skill${skill.aura?' aura':''}" data-auto="${id}" aria-pressed="${enabled}" title="${title}" aria-label="${title}">
          ${icon(skill.icon)}<i class="recharge"></i>${key?'<kbd>'+key+'</kbd>':''}<b>${skill.manual?'F':rank(id)}</b>
        </button>`;
      }).join('');
  }
  function updateSkillHUD() {
    const buttons=$('skills').children;
    for(let i=0;i<buttons.length;i++) {
      const btn=buttons[i], id=btn.dataset.auto, skill=book[id];
      const fraction=i ? (hero.skillReady[id]-run.time)/(hero.skillCooldown[id]||skill.delay) : hero.cooldown/hero.stats.interval;
      btn.querySelector('.recharge').style.height=Math.round(clamp(fraction||0,0,1)*100)+'%';
      if(!i) continue;
      const singing=!!hero.auras[id];
      btn.classList.toggle('lowSP',!singing&&(!!weaponNeeded(skill)||hero.sp<costFor(skill,rank(id))));
      btn.classList.toggle('empowered',singing||(id==='hw_magicpower'&&!!hero.amplify)||activeBuff(id) || hero.cast?.skill.id===id);
    }
  }
  return {
    initSkills, manualSkill, grantSignature, syncSkills, chooseSkill, showSkills, handleSkillMenu, skillHUD, updateSkillHUD,
    skillBonuses, skillOnBasic, skillGuard, updateSkills, drawSkillEffects
  };
})();
