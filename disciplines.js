'use strict';
// Tirada única tras confirmar daño. Los tres estados no pisan Disarm, Acid ni Provoke.
const stripChance=r=>[0,.35,.50,.65,.72,.80][r]||0;
const strippedTarget=m=>m.weaponOff>run.time||m.armorOff>run.time||m.magicOff>run.time||
  m.weakened>run.time||m.stripped>run.time;
function applyStrip(m,id,r,roll=Math.random()){
  if(roll>=stripChance(r))return;
  const until=run.time+4;
  if(id!=='rg_armor'){
    m.weaponOff=until;m.weaponLoss=Math.min(.15,.075+.025*r);
  }
  if(id!=='rg_weapon'){
    m.armorOff=until;m.armorLoss=Math.min(.12,.015+.035*r);
  }
  if(id==='st_strip')m.magicOff=until;
  flash(id==='rg_weapon'?'stripWeapon':id==='rg_armor'?'stripArmor':'fullStrip',m.x,m.y-30,43,.54);
}
// Una casilla se activa al pisarla, sin sumar el radio del sprite del monstruo.
function sacredCell(x,y,green){
  const a=Math.abs(x),b=Math.abs(y);
  return Math.max(a,b)<=(green?2:3)&&Math.min(a,b)<=1;
}
function sacredInside(f,m,green=false){
  const cell=f.r*2/(green?5:7);
  return sacredCell(Math.round((m.x-f.x)/cell),Math.round((m.y-f.y)/cell),green);
}
function createDisciplines(api){
  const {book,paths,rank,active,passive,aura,bounds,hit,cc,heal,buff,field,later,around,inside,withElement,gearRadius}=api;
  const R=id=>book[id]?.weapon&&allowed(book[id])?0:rank(id);
  const patterns={
    mark:['Marca','priority',5,7,240],
    strike:['Golpe','nearest',2.6,6,130],execution:['Ejecución','priority',5,14,173],
    projectile:['Proyectil','nearest',2.8,7,240],cone:['Cono','coneMax',4,11,162],
    line:['Línea','lineMax',4.5,12,253],circle:['Círculo','densest',7,18,230],
    radial:['Barrido','nearest',4.8,12,120],cross:['Cruz','priority',6,15,215],
    chain:['Rebote','priority',4,10,214],zone:['Campo','densest',8,16,220],
    plant:['Planta','densest',6,12,212],trap:['Trampa','predictedPath',6,12,210]
  };
  const aims={nearest:'cercano',priority:'líder o élite',recovering:'en recuperación',densest:'grupo denso',
    coneMax:'grupo frontal',lineMax:'alineados',casting:'lanzador',self:'propio',predictedPath:'trayectoria',allyLowestHP:'aliado herido'};
  const colors={holy:'#fff1a0',earth:'#c9af78',water:'#9bdfff',fire:'#ff9956',wind:'#c8ffff',poison:'#bf91e3'};
  const pets=['Amistr','Filir','Vanilmirth','Lif'];
  const icons={sword:'sm_bash',mage:'mg_napalmbeat',archer:'ac_double',thief:'tf_invenom',novice:'nv_basic',merchant:'axe',acolyte:'mace'};
  let owner;
  const add=(id,opt={})=>{
    const s=book[id];
    Object.assign(s,opt);
    s.icon=professionIcons[id]||icons[jobs[owner].family];
    paths[owner].push(id);
    return s;
  };
  const curve=(r,max)=>max===1?1:.6+.4*(r-1)/(max-1);
  const weaponName={revolver:'revólver',rifle:'rifle',shotgun:'escopeta',gatling:'gatling',grenadeLauncher:'lanzagranadas',huuma:'Huuma',twoHandSword:'espada a dos manos',archery:'arco',spear:'lanza'};
  const d=()=>hero.discipline??={cart:0,spheres:0,focus:0,coins:0,counts:{},until:{},roles:[],elements:[],pets:{},order:0,combo:0,barrier:0,pulses:0};
  const ready=(key,delay)=>{
    if(d().until[key]>run.time)return false;
    d().until[key]=run.time+delay;return true;
  };
  function step(key,n){
    const c=d().counts;
    c[key]=((c[key]||0)+1)%n;
    return !c[key];
  }
  const on=id=>hero.buffs?.[id]>run.time?R(id):0;
  const resource=()=>R('nj_mastery')?'focus':R('gs_action')?'coins':'spheres';
  function earn(id,n=1){
    const a=d();
    a[id]=Math.min(id==='spheres'?5:6,a[id]+n);
    if(id==='spheres'&&a[id]===5)a.sphereTime=0;
  }
  const emergency=()=>hero.hp<hero.maxHp*(hero.poison>0?.15:.10);
  const undead=m=>roMonsters[m.kind]?.race==='Undead'||mobElements[m.kind]==='undead';
  const chain=['','mo_chain','mo_finish','ch_tiger','ch_crush'];
  function comboSkill(){
    const a=d();
    if(!a.combo||a.comboUntil<run.time||a.comboNext>run.time)return;
    const id=chain[a.combo];
    if(R(id))return id;
  }
  function openCombo(a,stage){
    a.combo=stage;
    a.comboUntil=run.time+1.5;
    a.comboNext=run.time+.35;
  }
  const unholy=m=>['undead','shadow'].includes(mobElements[m.kind])||['nightmare','deviling','ghoul'].includes(m.kind);
  const recovering=m=>m.restUntil>run.time||m.exposedUntil>run.time;
  const eligible=m=>m.hp>0&&(!m.hunt||m.hunt===run.branch);
  const party=()=>[hero,...(run.party||[]).filter(u=>u!==hero&&u.hp>0&&dist(u,hero)<150)];
  const patient=()=>party().reduce((a,b)=>a.hp/a.maxHp<b.hp/b.maxHp?a:b);
  function clergyScale(kind,id=hero.damageCast?.id){
    if(id==='sanctuary')return 1.1;
    return hero.job==='priest'||hero.job==='highpriest'?(kind==='heal'?.9:.85):1;
  }
  function restore(u,n){
    if(u===hero)heal(n);
    else u.hp=Math.min(u.maxHp,u.hp+Math.ceil(n*clergyScale("heal")-1e-9));
  }
  function overflow(excess){
    if(!R('hp_overflow')||excess<=0||!ready('overflow',6))return;
    if(d().offense)burst(hero,125,Math.min(excess*.3,hero.stats.magic*1.2),'holy',true);
    else d().barrier=Math.min(hero.maxHp*.1,d().barrier+excess*.3);
  }
  function burst(center,r,amount,element='neutral',magic=false){
    ring(center.x,center.y,r,colors[element]||'#e7d4aa',.25);
    for(const m of around(center,r))damageMob(m,amount,0,magic,true,false,element,secondaryHit);
  }
  function interrupt(m,seconds){
    if(m.king||m.endureUntil>run.time||m.interruptLock>run.time)return;
    if(m.intent||m.cast){
      if(m.intent)endRoleAttack(m,true);
      if(m.cast){run.marks=run.marks.filter(a=>a!==m.cast);m.cast=null}
      m.interruptLock=run.time+4;m.exposedUntil=run.time+seconds;
    }
    cc(m,seconds,true);
  }
  function support(id,r,target){
    const s=d();
    switch(id){
      case 'pr_kyrie':s.kyrie=r+1;s.protectedUntil=run.time+10;break;
      case 'pa_barrier':s.barrier=Math.max(s.barrier,hero.maxHp*(.06+.03*r));break;
      case 'nj_mirror':case 'nj_jump':s.decoy={x:hero.x,y:hero.y,until:id==='nj_jump'?s.decoy.until:run.time+3};break;
      case 'ch_zen':earn('spheres',2+r);break;
      case 'gs_coin':if(ready('coin',1))earn('coins',r);break;
      case 'am_potion':restore(target,target.maxHp*(.04+.015*r));break;
      case 'cr_slim':for(const u of party())restore(u,u.maxHp*(.055+.02*r));break;
      case 'sn_detonate':for(const f of hero.fields)if(f.trap&&around(f,f.r*1.5).length){f.trap=false;f.next=run.time;f.r*=1+.1*r}break;
      default:hero.sp=Math.min(hero.maxSp,hero.sp+hero.maxSp*(.07+.03*r));
    }
    ring(hero.x,hero.y,65,'#a4f7de',.25);
  }
  function patternTargets(m,s){
    if(s.pattern==='radial')return around(hero,s.radius);
    if(s.pattern==='circle')return around(m,s.radius);
    if(s.pattern==='chain')return [m,...around(m,128).filter(u=>u!==m).slice(0,3)];
    if(s.pattern==='cross')return around(m,s.radius).filter(u=>Math.min(Math.abs(m.x-u.x),Math.abs(m.y-u.y))<=26+u.radius);
    if(!['line','cone'].includes(s.pattern))return [m];
    const angle=Math.atan2(m.y-hero.y,m.x-hero.x),x=Math.cos(angle),y=Math.sin(angle);
    return around(hero,s.range).filter(u=>{
      const a=u.x-hero.x,b=u.y-hero.y,t=a*x+b*y;
      return t>=-u.radius&&Math.abs(a*y-b*x)<(s.pattern==='cone'?Math.max(0,t)*.8+18:26)+u.radius;
    });
  }
  function strike(s,m,r,landing){
    const state=d(),id=s.id,magic=s.magic||false,element=s.element,amount=s.damage(r);
    if(s.radius){
      let radius=s.radius*(s.weapon==='grenadeLauncher'?1+.06*R('gs_blast'):1);
      if(['radial','circle','cross'].includes(s.pattern))radius=gearRadius(radius,magic,s.tags.control);
      s={...s,radius};
    }
    let scale=1;
    if(s.resource)state[resource()]-=s.resource;
    if(s.hp)hero.hp=Math.max(1,hero.hp-Math.ceil(hero.hp*s.hp));
    if(s.cart){
      const spent=Math.min(state.cart,s.cart);state.cart-=spent;
      scale+=.05*R('mc_mastery')+(id==='mc_mammonite'&&spent?.5:id==='ws_termination'?.2*spent:0);
      if(state.forge){scale*=1.2;state.forge=false}
      if(spent&&id==='mc_revolution')state.push=true;
    }
    if(s.combo){
      let next=s.combo+1;
      if(next===2&&(!R('mo_finish')||hero.disabledSkills.mo_finish))next=3;
      const done=!chain[next]||!R(chain[next])||hero.disabledSkills[chain[next]];
      openCombo(state,done?0:next);
      if(done&&R('ch_momentum')&&ready('momentum',5))earn('spheres');
    }
    if(s.weapon&&gunTypes.includes(s.weapon)){
      state.reload=run.time+.58-.1*R('gs_cool');
      if(state.rhythm&&s.weapon==='revolver'){scale+=.05*R('gs_rhythm');state.rhythm=false}
    }
    if(id==='gy_finale'){scale+=.12*Math.min(3,state.pulses);state.pulses=0}
    if(id==='nj_huuma' &&R('nj_return'))scale+=.12*R('nj_return');
    if(id==='nj_zeny'||id==='nj_shuriken'||id==='nj_kunai')scale+=.05*R('nj_shurikenup');
    if(id==='nj_slash'||id==='nj_final')scale+=.05*R('nj_shadow');
    if(id==='am_plant')scale+=.08*R('cr_cultivation');
    const force=state.push?350:s.force||70;state.push=false;
    const color=colors[element]||'#f1cf92';
    function apply(u,count,i){
      if(!eligible(u))return;
      let f=scale/count;
      if(id==='cr_acid'&&(u.king||u.elite||u.radius>=30))f*=6.5/4.5;
      if(id==='pr_magnus'&&unholy(u))f*=1.15;
      if(id==='pr_turn'){
        const dead=undead(u);
        if(Math.random()>=(dead?.75:.50)){
          floatText('MISS',u.x,u.y-56,'#d8acff',16);
          return;
        }
        if(!dead)f*=.5;
        flash('holyRay',u.x,u.y,53,.38);
      }
      if((id==='rg_backstab'||id==='nj_slash')&&recovering(u))f*=1.25;
      if(id==='st_shadow'&&strippedTarget(u))f*=1.3;
      const before=u.hp;
      hit(u,{low:amount.low*f,high:amount.high*f},i===count-1?force:0,magic);
      if(u.hp<before){
        if(id==='pr_magnus'){
          if(u.hp>0)u.crossUntil=run.time+.22;
          else flash('magnusHit',u.x,u.y,46,.22);
        }
        if(s.combo||id==='mo_finger'||id==='mo_investigate')flash('fist',u.x,u.y-22,s.combo?124:82,.19);
        if(id==='mo_finger'&&!u.king&&!u.huntLeader&&!(u.endureUntil>run.time))
          u.stunUntil=Math.max(u.stunUntil||0,run.time+.08);
      }
      if(u.hp<=0||u.hp>=before||i)return;
      if(s.stun)interrupt(u,s.stun);
      if(s.slow)cc(u,s.slow);
      if(id==='rg_weapon'||id==='rg_armor'||id==='st_strip')return applyStrip(u,id,r);
      if(s.debuff==='attack'||s.debuff==='both'){u.weakened=run.time+4;u.stripPower=Math.min(.15,.075+.025*r)}
      if(['acid','armor','both'].includes(s.debuff)){u.stripped=run.time+4;u.stripDef=Math.min(.12,.015+.035*r)}
      if(s.debuff==='acid')u.acid=run.time+5;
      if(id==='pr_lex'){u.lexHits=r;u.lexUntil=run.time+6}
      if(id==='gs_fling'){u.lex=run.time+6;u.lexRate=.10+.05*r;u.lexCast=null;u.lexSource=hero.damageCast}
      if(id==='al_ruwach'){u.exposedUntil=run.time+3;u.hidden=false}
    }
    if(id==='rg_intimidate'){
      const victims=around(m,s.radius);
      flash('shadowCut',m.x,m.y-22,s.radius,.27);
      for(const u of victims)apply(u,1,0);
      if(!landing||m.hp<=0||resolved())return;
      if(m.intent)endRoleAttack(m,true);
      run.marks=run.marks.filter(mark=>mark.mob!==m);
      m.cast=m.attack=null;m.kx=m.ky=0;
      relocatePatrol(m,landing.partner);
      m.nextHit=Math.max(m.nextHit,run.time+.55);
      travelWing(landing);
      return;
    }
    if(id==='mo_finger'){
      fireSphere(m,state.spheres,u=>apply(u,1,0));
      return;
    }
    if(id==='pr_lex'){
      flash('judgment',m.x,m.y,50,.46);
      apply(m,1,0);
      return;
    }
    if(id==='pr_magnus'){
      magnus(m,s,r,apply);
      return;
    }
    if(['zone','trap','plant'].includes(s.pattern)){
      const plant=s.pattern==='plant',trap=s.pattern==='trap',count=trap?1:5;
      const same=hero.fields.filter(f=>f.technique===id);
      if(same.length>=(plant?2:1))hero.fields.splice(hero.fields.indexOf(same[0]),1);
      const center=trap?predict(m):m;
      field(center,s.radius,color,count,plant?1.4:.75,f=>{
        const list=around(f,f.r);
        for(const u of plant?list.slice(0,1):list)apply(u,count,count-f.count);
        ring(f.x,f.y,f.r,color,.22);
      },trap);
      hero.fields.at(-1).technique=id;
      return;
    }
    if(id==='cr_grandcross'){
      const {x,y}=hero,cell=s.radius/4;
      hero.rootUntil=run.time+1;
      const pay=n=>{hero.hp=Math.max(1,hero.hp-Math.ceil(n))};
      pay(hero.hp*.20);
      for(let i=0;i<3;i++)later(.32*i,()=>{
        if(hero.hp<=0)return;
        flash('grandLight',x,y,s.radius,.4);
        let dealt=0;
        for(const u of around({x,y},s.radius+cell)){
          const dx=Math.round(Math.abs(u.x-x)/cell),dy=Math.round(Math.abs(u.y-y)/cell);
          if(dx+dy>3&&!(dx+dy===4&&dx*dy===0))continue;
          const before=u.hp;
          apply(u,3,i);
          dealt+=Math.max(0,before-Math.max(0,u.hp));
        }
        pay(Math.min(.02*dealt,.02*hero.maxHp)*(1-.2*R('cr_faith')));
      });
      return;
    }
    const list=patternTargets(m,s);
    if(id==='nj_huuma'){
      const a=Math.atan2(m.y-hero.y,m.x-hero.x),returns=!!R('nj_return');
      const flight=s.range/780,life=flight*(returns?2:1);
      effects.push({type:'huuma',returns,x:hero.x,y:hero.y-25,tx:hero.x+s.range*Math.cos(a),ty:hero.y-25+s.range*Math.sin(a),life,max:life});
      for(const u of list){
        const dt=Math.min(flight,dist(hero,u)/780);
        later(dt,()=>apply(u,returns?2:1,0));
        if(returns)later(life-dt,()=>apply(u,2,1));
      }
      return;
    }
    if(id==='pa_chain'){
      for(let i=0;i<s.hits;i++)later(i*.12,()=>{
        if(!eligible(m))return;
        const flight=launchProjectile(m,'spinningShield',840,(i%2?1:-1)*9);
        later(flight,()=>{
          if(!eligible(m))return;
          flash('impact',m.x,m.y-25,36,.18);
          apply(m,s.hits,i);
        });
      });
      return;
    }
    if(id==='mo_asura'){
      flash('asura',m.x,m.y-24,96,.92);
      apply(m,1,0);return;
    }
    if(id==='gs_track'||id==='gs_buster'||id==='gs_pierce'||id==='gs_suppress'||id==='gs_volley'){
      const grenade=id==='gs_volley',line=s.pattern==='line';
      const target=line?list.reduce((a,b)=>dist(hero,b)>dist(hero,a)?b:a,m):m;
      for(let i=0;i<s.hits;i++)later(i*.12,()=>{
        const flight=launchProjectile(target,grenade?'missile':'tracer',grenade?570:1210,0,grenade?29:15);
        if(grenade)later(flight,()=>flash('detonate',m.x,m.y,s.radius,.42));
        for(const u of list)later(line?flight*dist(hero,u)/Math.max(1,dist(hero,target)):flight,()=>{
          if(!eligible(u))return;
          if(!grenade)flash('gunBurst',u.x,u.y-22,id==='gs_buster'?84:45,.21);
          apply(u,s.hits,i);
        });
      });
      return;
    }
    if(id==='cr_charge'){
      const target=list.reduce((far,u)=>dist(hero,u)>dist(hero,far)?u:far,m);
      const flight=launchProjectile(target,'spinningShield',590);
      const range=Math.max(1,dist(hero,target));
      for(const u of list)later(flight*dist(hero,u)/range,()=>apply(u,1,0));
      return;
    }
    if(id==='cr_holycross'){
      for(let i=0;i<2;i++)later(i*.16,()=>{
        if(!eligible(m))return;
        flash('holyStar',m.x,m.y-27,44+i*9,.31);
        apply(m,2,i);
      });
      return;
    }
    if(id==='cr_boomerang'){
      const flight=launchProjectile(m,'spinningShield',610);
      later(flight,()=>{
        for(const u of list)apply(u,1,0);
        effects.push({type:'spinningShield',x:m.x,y:m.y-25,target:hero,life:flight,max:flight});
      });
      return;
    }
    if(id==='wz_drive'){
      const {x,y}=m;
      for(let i=0;i<7;i++)later(i*.04,()=>{
        const a=i*TAU/6,d=i===6?0:s.radius*.65;
        flash('spike',x+Math.cos(a)*d,y+Math.sin(a)*d,52,.48);
      });
      for(const u of list)apply(u,1,0);
      return;
    }
    if(id==='mg_earth'){
      for(let i=0;i<r;i++)later(i*.24,()=>{
        if(!eligible(m))return;
        flash('spike',m.x+(i%2?10:-7),m.y+4,38,.39);
        apply(m,r,i);
      });
      return;
    }
    if(['radial','circle','cross'].includes(s.pattern)){
      const at=s.pattern==='radial'?hero:m;
      if(id==='gs_desperado'){
        for(let i=0;i<8;i++)launchProjectile({x:hero.x+s.radius*Math.cos(i*TAU/8),y:hero.y+s.radius*Math.sin(i*TAU/8)},'tracer',990);
       }else if(id==='rg_raid')flash('raidCut',at.x,at.y-18,s.radius,.36);
      else if(id==='mc_revolution')flash('cartSweep',at.x,at.y,s.radius,.35);
      else if(element==='holy')flash('holyStar',at.x,at.y-20,s.radius,.37);
      else ring(at.x,at.y,s.radius,color,.28);
    }else if(s.pattern==='projectile'){
      for(let i=0;i<s.hits;i++)later(i*.12,()=>{
        if(!eligible(m))return;
        const bullet=id.startsWith('gs_');
        const tile=id==='nj_shuriken'?71:id==='nj_kunai'?72:id==='nj_zeny'?40:id==='gs_magic'?30:element==='fire'?13:element==='water'?14:magic?4:bullet?15:9;
        const flight=launchProjectile(m,s.weapon==='archery'?'arrow':bullet&&id!=='gs_magic'?'tracer':'missile',bullet?960:580,0,tile);
        later(flight,()=>{
          if(!eligible(m))return;
          flash(magic?'napalm':'impact',m.x,m.y-20,28,.18);
          apply(m,s.hits,i);
        });
      });
      return;
    }else if(id==='ch_palm'){
      effects.push({type:'palm',x:hero.x,y:hero.y-17,angle:Math.atan2(m.y-hero.y,m.x-hero.x),radius:s.range,life:.29,max:.29});
    }else if(s.pattern==='cone'&&id.startsWith('gs_')){
      const a=Math.atan2(m.y-hero.y,m.x-hero.x);
      for(let i=-2;i<=2;i++)launchProjectile({x:hero.x+s.range*Math.cos(a+i*.27),y:hero.y+s.range*Math.sin(a+i*.27)},'tracer',1130);
    }else if(id==='mc_mammonite'){
      flash('coinHit',m.x,m.y-24,52,.47);
    }else if(!s.combo&&id!=='pr_turn'&&id!=='mo_investigate'&&(s.pattern==='execution'||s.pattern==='strike')){
      flash(id==='rg_backstab'?'ambush':id.startsWith('st_')||id.startsWith('nj_')?'shadowCut':'cut',m.x,m.y-24,66,.28);
    }else if(s.pattern==='chain')flash('impact',m.x,m.y-25,35,.22);
    const count=s.hits;
    for(let i=0;i<count;i++)later(i*.12,()=>{for(const u of list)apply(u,count,i)});
  }
  function magnus(center,s,r,apply){
    const windows=new WeakMap();
    field(center,s.radius,'#ffdfad',Infinity,.05,f=>{
      for(const u of enemies){
        if(!eligible(u)||!sacredInside(f,u))continue;
        let w=windows.get(u);
        if(!w){w={next:run.time,hits:0,bursts:0};windows.set(u,w)}
        if(run.time+1e-7>=w.next&&w.bursts<5){
          w.bursts++;w.hits=r;w.at=run.time;w.next=run.time+.75;
        }
        if(!w.hits||w.at>run.time+1e-7)continue;
        w.hits--;w.at+=.10;
        // Cinco ventanas. Repartir la potencia del rango sin multiplicarla por los golpes.
        apply(u,5*r,w.bursts*r-w.hits-1);
      }
    });
    Object.assign(hero.fields.at(-1),{technique:s.id,start:run.time,expiry:run.time+3.75});
  }
  function sanctuary(r){
    const power=bounds(0,(.45+.11*r)/2);
    const healing=Math.max(1,Math.round(hero.stats.magic*(.025+.005*r)*clergyScale("heal","sanctuary")));
    field(hero,100,'#aaffcc',6,.5,f=>{
      for(const u of party())if(sacredInside(f,u,true))restore(u,u.maxHp*(.015+.005*r)/2);
      for(const m of enemies){
        if(!eligible(m)||!sacredInside(f,m,true))continue;
        if(undead(m))hit(m,power,10,true);
        else if(m.hp<m.maxHp){
          const gain=Math.min(healing,m.maxHp-m.hp);
          m.hp+=gain;
          if(f.count%2===0)floatText('+'+gain,m.x,m.y-46,'#94f6ac',13);
        }
      }
    });
    Object.assign(hero.fields.at(-1),{technique:'sanctuary',start:run.time,expiry:run.time+3});
  }
  function fireSphere(m,index,impact){
    // Partir desde el orbe gastado. Fijar el rumbo una sola vez y barrer el
    // segmento recorrido para no atravesar un blanco entre dos cuadros.
    const {x,y}=spherePosition(index),start=run.time;
    const dx=m.x-x,dy=m.y-24-y,len=Math.hypot(dx,dy)||1;
    const ux=dx/len,uy=dy/len,limit=Math.max(len,book.mo_finger.range);
    const life=limit/580+.10,orb={type:'spiritSphere',x,y,life,max:life};
    effects.push(orb);
    let previous=0;
    function advance(){
      let end=Math.min(limit,(run.time-start)*580),first;
      for(const u of enemies){
        if(!eligible(u))continue;
        const a=u.x-x,b=u.y-24-y,along=a*ux+b*uy,side=a*uy-b*ux;
        const delta=(u.radius+6)**2-side*side;
        if(delta<0)continue;
        const offset=Math.sqrt(delta);
        if(along+offset<previous||along-offset>end)continue;
        end=Math.max(previous,along-offset);
        first=u;
      }
      orb.x=x+ux*end;orb.y=y+uy*end;
      previous=end;
      if(first){orb.life=.05;impact(first)}
      else if(end<limit)later(.01,advance);
      else orb.life=0;
    }
    later(.01,advance);
  }
  function predict(m){
    const n=Math.min(.5,60/(dist(m,hero)||1));
    return {x:m.x+(hero.x-m.x)*n,y:m.y+(hero.y-m.y)*n};
  }
  professionCatalog({
    job(id){owner=id;paths[id]??=[]},
    share(...ids){for(const id of ids)if(!paths[owner].includes(id))paths[owner].push(id)},
    attack(id,name,pattern,power,opt={}){
      const [role,target,cd,cost,range]=patterns[pattern],max=opt.max||5;
      const magic=!!opt.magic,hits=opt.hits||1;
      const damage=r=>{
        const n=power*curve(r,max);
        return opt.hybrid?bounds(n/2,n/2):magic?bounds(0,n):bounds(n);
      };
      active(id,name,max,r=>role+' · '+Math.round(100*power*curve(r,max))+' % '+(opt.hybrid?'ATQ/MATK':magic?'MATK':'ATQ')+
        (opt.resource?' · '+opt.resource+(id.startsWith('mo_')?' esferas':' cargas'):'')+(opt.hp?' · '+Math.round(opt.hp*100)+' % HP':''),
        id==='mo_asura'?()=>Math.ceil(hero.maxSp*.3):opt.cost||cost,opt.delay||cd,magic?.32:0,(m,r,landing)=>strike(book[id],m,r,landing));
      const skill=add(id,{pattern,role,target,range,radius:pattern==='radial'?range:105,damage,magic,...opt,hits});
      if(skill.pattern==='radial')skill.range=skill.radius;
      if(opt.element)skillElements[id]=opt.element;
      if(!magic)physicalAttacks.add(id);
    },
    passive(id,name,max,text,opt={}){
      passive(id,name,max,()=>text,opt.need);add(id,opt);
    },
    boost(id,name,text,max=3,duration=8,delay=15){
      active(id,name,max,()=>text+' · '+duration+' s',9,delay,0,()=>buff(id,duration));
      add(id,{target:'self',role:'Mejora'});
    },
    support(id,name,text,cost,delay,max=3){
      active(id,name,max,()=>text,cost,delay,0,(u,r)=>support(id,r,u));
      add(id,{target:id==='am_potion'?'allyLowestHP':'self',role:'Apoyo'});
    },
    aura(id,name,text){aura(id,name,3,()=>text,3);add(id)}
  });
  // Usar los mismos objetos de técnica, con sus requisitos y ajustes de balance.
  paths.super=[...new Set([...paths.super,...baseJobs.filter(id=>id!=='novice').flatMap(id=>paths[id])])];
  paths.hyper=paths.hyper.filter(id=>!paths.super.includes(id));
  const openings={novice:['nv_firstaid'],thief:['tf_throwstone','tf_invenom'],mage:['mg_napalmbeat','mg_firebolt'],
    sword:['sm_magnum','sm_bash'],archer:['ac_double','ac_chargearrow'],merchant:['mc_mammonite','mc_revolution'],acolyte:['al_heal','al_holylight']};
  for(const [id,j] of Object.entries(jobs)){
    j.skillPools=lineage(id);
    j.openingSkills=openings[id]||paths[id].filter(k=>book[k].use);
    for(const key of paths[id]){
      const s=book[key];
      (s.jobs??=[]).push(id);
      s.role??=s.aura?'Aura':s.damage?'Ataque':s.use?'Apoyo':'Pasiva';
      s.damageType=s.hybrid?'hybrid':s.magic||!physicalAttacks.has(key)&&s.damage?'magic':physicalAttacks.has(key)?'physical':'utility';
      cooldownTypes[key]=s.cooldownType=s.damageType==='hybrid'?'physical':s.damageType;
      s.target??=s.use?'nearest':'self';
      s.element??=skillElements[key]||'weapon';
      s.tags={physical:['physical','hybrid'].includes(s.damageType),projectile:s.pattern==='projectile'||['ac_double','ac_shower','ac_chargearrow','ht_phantasmic','sn_sharpshooting','ba_musicalstrike','dc_throwarrow','tf_throwstone','as_venomknife','kn_spearboomerang'].includes(key),
        control:!!(s.stun||s.slow)||['wz_quagmire','wz_stormgust','ht_freezingtrap','ht_anklesnare','ba_frostjoke','as_venomdust','tf_invenom'].includes(key),
        summon:['sn_falconassault','ht_blitzbeat','am_plant'].includes(key)};
    }
  }
  for(const id of ['kn_pierce','kn_brandishspear','kn_spearmastery','kn_spearboomerang','lk_spiralpierce'])book[id].weapon='spear';
  for(const id of ['mg_fireball','mg_thunderstorm','wz_meteorstorm','wz_stormgust','ac_shower','buster','wz_vermilion'])book[id].target='densest';
  for(const id of ['lk_spiralpierce','sn_falconassault','cg_arrowvulcan','kn_pierce','as_sonicblow'])book[id].target='priority';
  for(const id of ['sn_sharpshooting','as_grimtooth','ht_phantasmic'])book[id].target='lineMax';
  for(const id of ['ht_landmine','ht_claymoretrap','ht_anklesnare','ht_freezingtrap'])book[id].target='predictedPath';
  for(const id of ['tf_throwstone','sm_bash','sm_magnum','mg_firebolt','mg_coldbolt','mg_napalmbeat','nv_magic','nj_shuriken','cr_holycross'])book[id].copyable=true;
  Object.assign(book.mg_stone,{target:'nearest',range:208,cast:.85,role:'Control',element:'earth',
    cooldownType:'magic',sound:'_stonecurse',ready:u=>!u.king&&!(u.endureUntil>run.time)&&!(u.stoneUntil>run.time),
    use:(u,r)=>{
      if(!book.mg_stone.ready(u))return;
      const time=1.3+.45*r;
      interrupt(u,time);
      u.stoneUntil=run.time+time*(u.elite?.67:1);
      u.stunUntil=Math.max(u.stunUntil||0,u.stoneUntil);
    }});
  book.mg_stone.tags.control=true;
  function sanctuaryReady(){
    const p=patient();
    if(p.hp<p.maxHp*.75)return true;
    const footprint={x:hero.x,y:hero.y,r:gearRadius(100,true)};
    return enemies.some(m=>eligible(m)&&undead(m)&&sacredInside(footprint,m,true));
  }
  book.sanctuary.element=skillElements.sanctuary='holy';
  book.pr_lex.describe=r=>'Marca al jefe, élite o rival con más HP. Duplica '+r+(r===1?' golpe':' golpes')+' en 6 s.';
  book.pr_turn.describe=()=>'75 % contra no muertos. Contra vivos, 50 % por la mitad del daño.';
  book.pr_magnus.describe=r=>'Cruz de luz · '+r+(r===1?' impacto':' impactos')+' por ráfaga cada 0,75 s durante 3,75 s.';
  book.mo_finger.describe=()=>'Gasta una esfera. Viaja en línea recta y frena brevemente al primer rival.';
  for(const [id,after] of [['mo_chain','Triple Attack'],['mo_finish','Chain Combo'],['ch_tiger','Combo Finish o Chain Combo'],['ch_crush','Tiger Knuckle Fist']]){
    const describe=book[id].describe;
    book[id].describe=r=>describe(r)+' · Tras '+after+'.';
  }
  function allowed(s){
    const t=hero.stats?.weaponType;
    if(s.weapon&&(s.weapon==='archery'?!dexWeapon(t):s.weapon!==t))return 'Requiere '+weaponName[s.weapon];
    if(s.shield&&!activeGear(profile,hero.job).shield)return 'Requiere escudo';
    return '';
  }
  function affordable(s){
    const a=d();
    if(s.resource&&a[resource()]<s.resource||s.hp&&hero.hp<=hero.maxHp*.12)return false;
    if(s.combo&&(s.combo!==a.combo||a.comboUntil<run.time||a.comboNext>run.time))return false;
    if(s.weapon&&gunTypes.includes(s.weapon)&&a.reload>run.time)return false;
    switch(s.id){
      case 'gs_coin':return a.coins<6&&!(a.until.coin>run.time);
      case 'ch_zen':return a.spheres<=2;
      case 'nj_jump':return a.decoy?.until>run.time;
      case 'am_potion':case 'cr_slim':return patient().hp<patient().maxHp*.72;
      case 'pf_exchange':case 'ch_recovery':return hero.sp<hero.maxSp*.35;
      case 'sn_detonate':return hero.fields.some(f=>f.trap&&around(f,f.r*1.5).length);
      case 'gy_finale':return a.pulses>=2;
    }
    return true;
  }
  function range(s){return s.range||(s.damageType==='magic'?222:hero.stats.range)}
  function target(s,element){
    if(s.target==='self')return hero;
    if(s.target==='allyLowestHP')return s.id==='al_heal'&&emergency()?hero:patient();
    if(s.id==='mg_stone'){
      let best,limit=s.range;
      for(const m of enemies){
        if(!eligible(m)||!s.ready(m))continue;
        const range=dist(m,hero)-m.radius;
        if(range<=limit){limit=range;best=m}
      }
      return best||null;
    }
    if(s.target==='nearest')return;
    const gate=branchTarget(range(s));
    const near=around(hero,range(s)).filter(eligible);
    if(gate&&!near.includes(gate))near.unshift(gate);
    if(s.id==='pr_lex'){
      const tier=u=>u.king||u.huntLeader?2:u.elite?1:0;
      let chosen=null;
      for(const u of near)if(!chosen||tier(u)>tier(chosen)||tier(u)===tier(chosen)&&u.hp>chosen.hp)chosen=u;
      return chosen;
    }
    let best,compatible,score=-Infinity;
    const crowd=['densest','lineMax','coneMax'].includes(s.target);
    // Acotar el coste de las decisiones de grupo incluso con la pantalla llena.
    let sample=near;
    if(element&&s.target!=='predictedPath'&&!gate){
      // Evitar que una multitud resistente esconda el primer blanco viable.
      for(const m of near)if(mobAffinity(m.kind,element)>.25&&
        !(s.finish&&!m.king&&!m.elite&&!m.huntLeader&&m.hp<hero.stats.power*5)){compatible=m;break}
    }
    if(crowd&&near.length>28){
      sample=near.slice(0,28);
      if(compatible&&!sample.includes(compatible))sample[27]=compatible;
    }
    for(const m of sample){
      if(compatible&&mobAffinity(m.kind,element)<=.25)continue;
      if(s.finish&&!m.king&&!m.elite&&!m.huntLeader&&m.hp<hero.stats.power*5)continue;
      let n=-dist(hero,m)/1000;
      if(s.id==='st_shadow'&&strippedTarget(m))n+=20;
      if(s.target==='recovering'&&recovering(m))n+=10;
      if(s.target==='priority'||s.target==='recovering')n+=m.huntLeader||m.king?6:m.elite?3:m.branchRole==='gate'?2:0;
      if(crowd){
        const angle=Math.atan2(m.y-hero.y,m.x-hero.x),x=Math.cos(angle),y=Math.sin(angle);
        for(const u of sample){
          const a=u.x-hero.x,b=u.y-hero.y,t=a*x+b*y;
          if(s.target==='densest'?inside(u,m,s.radius||100):t>=0&&Math.abs(a*y-b*x)<u.radius+(s.target==='coneMax'?.8*t:26))n++;
        }
      }
      if(n>score){score=n;best=m}
    }
    return best||null;
  }
  function factor(m,skill,element,magic){
    let n=1;
    const a=d(),cast=skill&&hero.damageCast;
    if(cast)n*=cast.mult||1;
    if(cast&&m.lex>run.time&&m.lexSource!==cast){
      if(!m.lexCast)m.lexCast=cast;
      if(m.lexCast===cast)n+=m.lexRate;
    }
    if(unholy(m))n+=.05*R('al_bane');
    if(element==='holy')n+=.05*(on('al_aqua')+R('hp_exorcist'));
    if(magic&&element!=='neutral')n+=.04*R('hw_mastery');
    if(recovering(m)&&R('st_opportunist'))n+=.075+.025*R('st_opportunist');
    if(m.elite||m.king||m.radius>=30)n+=.04*R('bs_perfection');
    if(m===a.focusTarget)n+=Math.min(.12,.01*R('sn_focus')*a.hits)+Math.min(.1,.01*R('gs_focus')*a.hits);
    if(a.tempered&&!magic){a.tempered=false;n+=.1*R('bs_weapon')}
    if(a.beat>run.time)n+=.05*R('ba_rhythm');
    if(a.still>run.time)n+=.04*R('gs_posture');
    if(hero.stats.weaponType==='gatling')n+=Math.min(.04*R('gs_sustain'),(a.ramp||0)*.02);
    return skill?n*clergyScale("damage"):n;
  }
  function before(s){
    const a=d(),physical=s.tags.physical;
    let mult=hero.copySkill===s.id?.8:1;
    if(s.damage){
      if(R('nv_harmony')&&a.lastPhysical!==undefined&&physical!==a.lastPhysical)mult+=.06+.02*R('nv_harmony');
      a.lastPhysical=physical;
      if(a.break){mult+=.15;a.break=false}
      if(R('nv_limit')){
        if(!a.roles.includes(s.role))a.roles.push(s.role);
        if(a.roles.length>=3&&ready('limit',8)){a.break=true;a.roles=[]}
      }
      if(R('nj_mastery')){
        if(s.magic)mult+=.01*R('nj_element')*a.focus;
        if(!s.resource&&ready('focus',1))earn('focus');
      }
      if(s.pattern==='cone')mult+=.04*R('gs_scatter');
      if(['am_acid','cr_acid','am_demo','cr_burst'].includes(s.id))mult+=.04*R('am_mix');
      if(a.song&&['bard','clown','gypsy','dancer'].includes(jobs[hero.job]?.id||hero.job)){mult+=a.song;a.song=0}
    }
    if(s.id==='bs_weapon')a.tempered=true;
    a.lastRole=s.role;
    const element=s.weapon==='grenadeLauncher'&&R('gs_shell')?['fire','water','wind'][a.order%3]:
      s.element==='weapon'?hero.stats.weaponElement:s.element;
    return {...s.tags,id:s.id,owner:hero,castId:++a.order,element,mult,pierce:s.pierce||0,procCoefficient:1/(s.hits||1),started:run.time};
  }
  function onImpact(m,skill,crit,element,magic){
    const a=d(),cast=skill&&hero.damageCast;
    if(!cast||!cast.triggered){
      if(cast)cast.triggered=true;
      if(R('ws_momentum')&&step('forge',5)&&ready('forge',5))a.forge=true;
      if(m===a.focusTarget)a.hits++;else {a.focusTarget=m;a.hits=1}
    }
    if(crit&&R('asc_momentum')&&step('crit',5))burst(hero,105,hero.stats.power*(.65+.15*R('asc_momentum')));
    if(magic&&R('hw_after')&&ready('after',5))burst(m,90,hero.stats.magic*.25*R('hw_after'),element,true);
    if(m.acid>run.time&&R('cr_reaction')&&['fire','poison'].includes(element)){
      m.acid=0;burst(m,105,hero.stats.magic*(.4+.2*R('cr_reaction')),element,true);
    }
    if(!cast||m.hp<=0)return;
    if(cast.id==='mg_lightningbolt'&&m.cast)interrupt(m,.4);
    if(cast.id==='mg_firebolt'&&!cast.burn){
      cast.burn=true;
      later(.85,()=>damageMob(m,hero.stats.magic*.22,0,true,true,false,'fire',secondaryHit));
    }
    if(!['fire','water','wind','earth'].includes(element))return;
    if(R('nv_diversity')&&!a.elements.includes(element)){
      a.elements.push(element);
      if(a.elements.length===3){a.elements=[];burst(m,115,1.4*hero.stats.magic,element,true)}
    }
    if(!(R('sa_study')||R('pf_fusion'))||m.reactionLock>run.time)return;
    const pair=m.markUntil>run.time?[element,m.mark].sort().join('-'):'';
    if(!['water-wind','earth-water','earth-fire','fire-wind','fire-water'].includes(pair)){
      m.mark=element;m.markUntil=run.time+3;return;
    }
    m.markUntil=0;m.reactionLock=run.time+4;
    const power=hero.stats.magic*Math.min(1,.6+.06*R('pf_fusion')+.04*R('sa_study'));
    if(pair==='earth-water')cc(m,1.25,true);
    if(pair==='earth-fire')field(m,98,'#ffae66',3,.75,f=>burst(f,f.r,power/3,'fire',true));
    else if(pair==='water-wind')for(const u of [m,...around(m,150).filter(v=>v!==m).slice(0,3)])damageMob(u,power,0,true,true,false,'wind',secondaryHit);
    else burst(m,pair==='fire-wind'?138:75,power,element,true);
  }
  function basic(m){
    const a=d();
    if((R('mc_cart')||R('mc_revolution'))&&step('cart',5)&&ready('cart',1))earn('cart');
    if(R('mo_spheres')){
      if(step('spheres',3))earn('spheres');
      if(Math.random()<.06*R('mo_triple')){
        if(!a.combo||a.comboUntil<run.time||!R(chain[a.combo]))openCombo(a,1);
        flash('fist',m.x,m.y-22,94,.16);
        play('mon_chain',.09);
        for(let i=1;i<=2;i++)later(.1*i,()=>{
          if(!eligible(m))return;
          const before=m.hp;
          damageMob(m,hero.stats.power*.55,0,false,true,false,hero.stats.weaponElement,secondaryHit);
          if(m.hp<before)flash('fist',m.x,m.y-22,94+12*i,.16);
        });
      }
    }
    if(R('nj_mastery')&&step('ninja',3)&&ready('focus',1))earn('focus');
    if(R('gs_action')&&gunTypes.includes(hero.stats.weaponType)){
      if(step('coins',4)&&ready('coin',1))earn('coins');
      a.ramp=a.rampUntil>run.time?Math.min(10,a.ramp+1):1;a.rampUntil=run.time+1.6;
      if(hero.stats.weaponType==='revolver'){
        if(step('rhythm',5))a.rhythm=true;
        if(Math.random()<.06*R('gs_chain'))later(.1,()=>damageMob(m,hero.stats.power*.85,0,false,true,false,hero.stats.weaponElement,secondaryHit));
      }
    }
  }
  function kill(m){
    if(R('mc_cart')&&!m.summoned&&step('kills',4)&&ready('cart',1))earn('cart');
    if(R('asc_catalyst')&&m.poisonedUntil>run.time&&ready('venom',3))
      for(const u of around(m,112).slice(0,3))gearPoison(u,15*R('asc_catalyst'));
  }
  function evade(m){
    if(R('st_reversal')&&m?.hp>0&&ready('reverse',3))damageMob(m,hero.stats.power*(1+.25*R('st_reversal')),0,false,true,false,hero.stats.weaponElement,secondaryHit);
  }
  function guard(value,m,magic,element,shape){
    if(!m)return value;
    const a=d(),shot=['projectile','shot','arrow'].includes(shape);
    value*=1-Math.max(m.weakened>run.time?m.stripPower:0,!magic&&m.weaponOff>run.time?m.weaponLoss:0);
    if(unholy(m))value*=1-.05*R('al_protection');
    if(!magic)value*=1-.04*on('al_angelus')-.025*R('bs_temper');
    if(element==='fire')value*=1-.05*R('bs_temper');
    if(element!=='neutral')value*=1-.035*(R('cr_providence')+R('pa_providence'));
    if(value>=hero.maxHp*.15)value*=1-.05*R('ws_guard');
    if(shot)value*=1-.06*R('cr_defender');
    if(a.pet==='Amistr'&&R('am_call')&&ready('amistr',10))value*=.6-.04*R('cr_mastery');
    if(R('as_react')&&ready('react',5))gearPoison(m,35*R('as_react'));
    if(a.decoy?.until>run.time&&dist(m,a.decoy)<135||shot&&on('al_pneuma')||on('hp_basilica'))return 0;
    if(R('nj_cicada')&&ready('cicada',16-2*R('nj_cicada'))){evade(m);return 0}
    if(R('cr_guard')&&ready('guard',9-R('cr_guard'))||hero.stats.weaponType==='twoHandSword'&&R('lk_parry')&&ready('parry',10-R('lk_parry'))){
      if(R('cr_reflect'))damageMob(m,value*(.2+.1*R('cr_reflect')),0,false,true,false,'holy',secondaryHit);
      if(R('pa_retribution')&&step('blocks',3)&&ready('retribution',6))burst(hero,115,1.8*hero.stats.power,'holy');
      return 0;
    }
    if(a.kyrie&&a.protectedUntil>run.time){a.kyrie--;return 0}
    if(a.barrier>0){const used=Math.min(a.barrier,value);value-=used;a.barrier-=used}
    return value*(1-.045*on('hp_assumptio')-.06*on('mo_mental'));
  }
  function bonuses(b,u,gear){
    const l=id=>u.skills?.[id]||0,v=id=>u.buffs?.[id]>run?.time?l(id):0;
    const gun=gear.weaponType,perform=Object.keys(u.auras||{}).length;
    const roles=new Set(Object.keys(u.skills||{}).map(id=>book[id]?.role)).size;
    b.power+=.04*v('bs_thrust')+(v('ws_thrust')?.0625+.0375*v('ws_thrust'):0)+.04*v('pr_manus')+.05*l('nv_plus');
    if(['fist','knuckle'].includes(gun))b.power+=.05*l('mo_iron');
    b.magic+=.04*v('pr_manus')+.05*l('nv_plus');
    b.hit+=4*l('bs_research')+3*l('gs_action')+4*v('al_blessing');
    b.str=3*v('mc_loud');b.luck=3*l('nv_lucky')+5*v('pr_gloria');
    b.flee+=6*v('gs_adjust')+(perform?4*l('gy_step'):0)+(u.discipline?.decoy?.until>run?.time?6*l('nj_conceal'):0);
    b.regen+=.4*l('nv_adapt')+.5*l('hp_meditation')+.7*v('pr_magnificat');
    b.sp+=.1*l('nv_plus')+.035*l('hp_meditation')+.01*Math.min(6,roles)*l('nv_wisdom');
    b.hp+=.04*l('cr_faith');b.crit+=.04*v('ch_fury');
    b.speed*=1+.05*(v('ws_boost')+v('st_chase'))-.20*v('gs_madness')+(perform?.03*l('gy_step'):0)+(v('tf_hiding')?.05*l('rg_tunnel'):0);
    b.interval/=1+.035*l('gs_action')+.25*v('gs_madness')+.04*v('bs_adrenaline')+(gun==='gatling'?.055*l('gs_fever'):0);
    if(gunTypes.includes(gun))b.range+=12*l('gs_eyes');
    b.auraGuard*=1-.04*(u.auras?.pa_gospel||0);
    const amp=.04*(u.auras?.pa_gospel||0)+(perform?.04*l('cg_focus'):0);
    b.power+=amp;b.magic+=amp;
    return b;
  }
  function tick(dt=0){
    const a=d();
    if(hero.hp<hero.maxHp*.25&&R('nv_determination')&&ready('determination',30))a.barrier=Math.max(a.barrier,hero.maxHp*.1);
    if(hero.hp<hero.maxHp&&R('hp_renew')&&ready('renew',5))heal(hero.maxHp*.012*R('hp_renew'));
    if(!hero.moving)a.still=run.time+1;
    if(a.rampUntil<run.time)a.ramp=0;
    if(a.decoy&&a.decoy.until<=run.time){a.decoy=null;recalculate()}
    if(!enemies.length)return;
    if(a.spheres<5&&R('mo_spheres')){
      a.sphereTime=(a.sphereTime||0)+dt;
      if(a.sphereTime>=10-1e-8){a.sphereTime=Math.max(0,a.sphereTime-10);earn('spheres')}
    }
    for(const key of ['am_call','ht_falcon']){
      const level=R(key);
      if(!level)continue;
      const pet=a.pets[key]??={owner:hero,next:run.time+1,kind:key};
      if(pet.next>run.time)continue;
      const falcon=key==='ht_falcon',type=falcon?'Falcon':a.pet||'Amistr',mastery=R('cr_mastery');
      const m=target({target:type==='Filir'?'priority':'densest',range:290});
      if(!m)continue;
      pet.attackUntil=run.time+.44;
      pet.next=run.time+(falcon?2.85:type==='Filir'?2.5-.1*mastery:2.5);
      if(type==='Lif'&&hero.hp<hero.maxHp*.75&&ready('lif',8))heal(hero.maxHp*(.02+.005*mastery));
      const element=type==='Vanilmirth'?['fire','wind','water'][step('pet',3)?0:a.counts.pet]:'neutral';
      const magic=type==='Vanilmirth'||type==='Lif';
      const power=magic?hero.stats.magic:hero.stats.power;
      const n=falcon?.45+.04*R('ht_steelcrow')+Math.min(.1,hero.stats.stats.luck*.001):.45+.05*R('am_training');
      withElement(element,()=>damageMob(m,power*n*(type==='Vanilmirth'?1+.04*mastery:1),0,magic,true,false,element,secondaryHit),{id:key,summon:true,owner:hero});
      if(falcon)hero.falcon={x:m.x,y:m.y,start:run.time};
      else flash('impact',m.x,m.y-22,28,.18);
    }
  }
  function beat(){
    const a=d();a.pulses++;
    if(step('beat',3)){a.beat=run.time+3;a.song=.06*R('bd_encore')}
    if(hero.moving)a.song=(a.song||0)+.03*R('dc_momentum');
    a.song=Math.min(.35,a.song||0);
  }
  function info(){
    const a=d();
    return [R('mc_cart')&&'Carrito '+a.cart+'/6',R('mo_spheres')&&'Esferas '+a.spheres+'/5',R('gs_action')&&'Monedas '+a.coins+'/6',
      R('nj_mastery')&&'Concentración '+a.focus+'/6',R('am_call')&&(a.pet||'Amistr'),a.barrier>0&&'Barrera '+Math.ceil(a.barrier)].filter(Boolean).join(' · ');
  }
  function controls(){
    const a=d(),buttons=(ids,current)=>ids.map(k=>`<button data-special="${k}" aria-pressed="${k===current}">${book[k]?.name||k}</button>`).join('');
    let html='';
    if(R('am_call'))html+=`<p>Homúnculo · ${buttons(pets,a.pet||'Amistr')}</p>`;
    if(R('hp_overflow'))html+=`<p>Exceso de curación · ${buttons(['Barrera','Pulso'],a.offense?'Pulso':'Barrera')}</p>`;
    if(R('rg_copy')&&!hero.copySkill){
      if(!a.copies){
        const options=Object.keys(book).filter(id=>book[id].copyable&&!R(id)&&!allowed(book[id]));
        a.copies=[...(a.observed||[])];while(options.length&&a.copies.length<3){const id=options.splice(Math.floor(Math.random()*options.length),1)[0];if(!a.copies.includes(id))a.copies.push(id)}
      }
      html+=`<p>Plagiarism · Elige una para esta aventura. Recibir ataques compatibles amplía la lista.</p>${buttons(a.copies)}`;
    }
    return html;
  }
  function select(id){
    const a=d();
    if(R('am_call')&&pets.includes(id))a.pet=id;
    else if(R('hp_overflow')&&['Barrera','Pulso'].includes(id))a.offense=id==='Pulso';
    else if(R('rg_copy')&&!hero.copySkill&&a.copies?.includes(id)){
      hero.copySkill=id;hero.skills[id]=1;
    }
  }
  return {d,clergyScale,emergency,comboSkill,sanctuary,sanctuaryReady,interrupt,ready,allowed,affordable,range,target,before,factor,onImpact,basic,kill,guard,evade,bonuses,tick,beat,info,controls,select,overflow,aims,predict,party,restore};
}
