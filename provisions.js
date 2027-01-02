'use strict';

const fieldOdds=[[85,13,2,0],[75,19,5,1],[65,23,10,2],[55,27,14,4]];
const fieldItems={
  potion:{icons:['potion','orangePot','yellowPot','whitePot'],names:['roja','naranja','amarilla','blanca'],values:[5,8,11,15]},
  concentration:{icons:['concentration','awakening','fury','fury'],names:['Concentración','Despertar','Furia','Furia superior'],values:[5,8,10,12]},
  badge:{icons:['badge','badge','badge','badge'],names:['Bronce','Plata','Oro','Alado'],values:[10,15,20,25]}
};
function fieldItem(id,grade=1){
  const group=fieldItems[id],i=grade-1;
  if(!group)return pickups[id];
  const value=group.values[i],title=group.names[i];
  const name=id==='potion'?'Poción '+title:id==='badge'?'Medallón de autoridad · '+title:title;
  return {name,grade,value,icon:group.icons[i],duration:pickups[id].duration,
    bonus:id==='badge'?'Movimiento +'+value+' %':id==='concentration'?'Intervalo −'+value+' %':'HP +'+value+' %'};
}
function healDrop(mob,food,third,random,recoveryBonus=1){
  if(mob.king)return false;
  if(third)return true;
  const chance=(mob.elite||mob.huntLeader) ? .05 : food==='potion' ? .012 : dropRates.potion;
  const roll=random();
  if(roll<chance*recoveryBonus)return true;
  // Ampliar solo la banda roja en un 10 % relativo, sin mover los otros grados.
  const red=fieldOdds[mob.sector??0][0]/100;
  return roll<chance*recoveryBonus*(1+.10*red)?'red':false;
}
function rollGrade(mob,id,random=Math.random,third=false){
  if(id==='potion'&&third)return 1;
  return Math.max(mob.huntLeader&&id!=='potion'?2:1,rollBand(fieldOdds[mob.sector??run?.sector??0],random));
}
function potionHeal(max,percent,rank){
  return Math.round(max*percent*(1+.05*rank)/100);
}
function takeFieldItem(d,quiet){
  const id=d.id,item=fieldItem(id,d.grade);
  if(id==='flywing'){
    run.wings++;
    if(!quiet)floatText('Ala de mosca ×'+run.wings+' · '+settings.label('KeyF')+(run.format==='tower'?' / '+settings.label('KeyX')+' extraer':''),d.x,d.y-30,'#a2ebff',15);
    return true;
  }
  if(id==='greenHerb'){
    if(!(hero.poison>0))return false;
    hero.poison=0;
    if(!quiet)floatText('Hierba verde · Veneno curado',d.x,d.y-30,'#aaffac',15);
    return true;
  }
  if(item.duration){
    if(hero.buffs[id]>run.time&&hero.boosts[id]?.grade>item.grade)return false;
    hero.boosts[id]=item;
    hero.buffs[id]=run.time+item.duration;
    recalculate();
    ring(hero.x,hero.y,55,'#b8ff83');
    floatText(item.bonus+' · '+item.duration+' s',hero.x,hero.y-60,'#b8ff83',16);
    play('levelup',.08);
    return true;
  }
  const honey=id==='honey';
  const heal=potionHeal(hero.maxHp,honey?item.hpPercent:item.value,honey?0:hero.skills.tf_pickstone||0);
  const hp=berserk()?0:Math.min(hero.maxHp-hero.hp,Math.round(heal*(1+(hero.stats.traits?.healing||0)/100)));
  const sp=honey?Math.min(hero.maxSp-hero.sp,Math.round(hero.maxSp*item.spPercent/100)):0;
  if(!hp&&!sp)return false;
  hero.hp+=hp;hero.sp+=sp;
  if(!quiet){
    play('_heal_effect',.16);
    floatText([hp?'+'+hp+' HP':'',sp?'+'+Math.ceil(sp)+' SP':''].filter(Boolean).join(' · '),d.x,d.y-30,'#aaffac',15);
  }
  return true;
}
function fieldModifiers(unit,a){
  const strength=id=>unit.buffs?.[id]>run.time?unit.boosts?.[id]?.value||0:0;
  const active=id=>unit.traits?.[id]>run.time?a[id]||0:0;
  const watch=active('watch');
  return {speed:1+Math.min(25,strength('badge')+active('hare'))/100,
    base:1-watch/100,interval:1-Math.min(15,strength('concentration')+watch)/100};
}
function canLand(x,y){
  if(Math.hypot(x-hero.x,y-hero.y)<Math.max(view.w,view.h)/2)return false;
  if(!run.navigation?.walkable(x,y,12)||!run.navigation.dry(x,y,12))return false;
  const safe=run.navigation.safePoint(x,y,true);
  if(safe.x!==x||safe.y!==y)return false;
  if(enemies.some(m=>m.hp>0&&Math.hypot(m.x-x,m.y-y)<m.radius+90))return false;
  return !run.marks.some(m=>(m.pattern?roleLive(m)&&!m.pattern.support:m.mob.hp>0)&&m.zones.some(z=>insideThreat(z,x,y)));
}
function flyWing(){
  if(run?.duel)return notify('Sin alas dentro de la arena · Conservas el ala');
  if(hero?.rootUntil>run.time)return;
  if(run?.activeEvent&&['race','warp'].includes(run.activeEvent.type))return notify('Sin alas durante este evento');
  if(zone!=='field'||dialog||!run.wings||hero.hp<=0||hero.deadUntil>run.time||afflicted('stagger')||
    run.finished||run.portal&&run.time>=run.portal.deadline)return;
  const point=wingLanding();
  if(!point)return notify('Sin destino transitable · Conservas el ala');
  run.wings--;
  travelWing(point);
}
function travelWing(point){
  hero.x=run.lastFieldX=point.x;hero.y=run.lastFieldY=point.y;hero.vx=hero.vy=0;
  cancelCharge('change');hero.attack=hero.skillPose=null;
  for(const mark of run.marks)mark.walkedOut=false;
  hero.invincible=Math.max(hero.invincible,.4);
  follow(10);playTeleport();ring(point.x,point.y,52,'#a2ebff');
}
// Elegir entre zonas con enemigos actuales. Solo desplazar patrullas comunes si faltan rivales.
function intimidateLanding(target){
  if(run.duel||run.boss||run.portal||run.format==='tower'||run.activeEvent?.outside||
     run.activeEvent?.type==='race'||target.king||target.event||target.domain||target.hunt||target.huntLeader||
     target.branchRole||target.summoned||target.sentry||target.combat?.movement==='stationary'||!target.speed)return false;
  return wingLanding(Math.random,target);
}
function wingLanding(random=Math.random,companion){
  const left=fieldX(0),top=fieldY(0),width=fieldX(arena.width)-left,height=fieldY(arena.height)-top;
  const goal=Math.min(18,Math.ceil(enemies.length*.06)+2);
  const radius=420;
  let best=null,near=-1;
  for(let i=0;i<96;i++){
    const x=left+random()*width,y=top+random()*height;
    if(!canLand(x,y))continue;
    let count=0;
    for(const m of enemies)if(m.hp>0&&(m.x-x)**2+(m.y-y)**2<radius**2&&run.navigation.straight({x,y},m))count++;
    if(count>near){
      let partner;
      if(companion){
        for(let k=0;k<8;k++){
          const a=k*TAU/8,r=companion.radius+52,p={x:x+r*Math.cos(a),y:y+r*Math.sin(a)};
          if(canLand(p.x,p.y)&&run.navigation.walkable(p.x,p.y,companion.radius)&&run.navigation.straight({x,y},p,12)){partner=p;break}
        }
        if(!partner)continue;
      }
      best={x,y,partner};near=count;
    }
    if(near>=goal)break;
  }
  if(!best||companion)return best;
  let attempts=0;
  for(const m of enemies){
    if(near>=goal||attempts>=80)break;
    if(m.hp<=0||dist(m,best)<720||!distantCommon(m))continue;
    for(let j=0;j<8;j++){
      const a=attempts++*2.4,r=190+random()*205;
      const x=best.x+r*Math.cos(a),y=best.y+r*Math.sin(a);
      if(fieldX(x)!==x||fieldY(y)!==y||!clearSite(x,y,m.radius+10)||!run.navigation.walkable(x,y,m.radius)||!run.navigation.straight(best,{x,y}))continue;
      if(enemies.some(o=>o.hp>0&&(o.x-x)**2+(o.y-y)**2<70**2)||
         run.chests.some(c=>(c.x-x)**2+(c.y-y)**2<85**2)||
         hero.fields.some(f=>(f.x-x)**2+(f.y-y)**2<(f.r+m.radius+48)**2))continue;
      m.x=x;m.y=y;m.patrol=false;m.farDt=0;
      near++;
      break;
    }
  }
  return best;
}
function travelHUD(){
  const manual=hero.autoSkills.find(id=>id==='rg_intimidate'||id==='nv_trickdead'||id==='lk_berserk');
  const passage=nearPassage(),nearby=passage?{id:passage.name,name:passage.name}:run.nearEvent||(run.events?.some(e=>e.state!=='closed')?{id:'guide',name:'Eventos'}:null);
  const key=[run.wings,manual,nearby?.id,run.butterflies,canExtractFree(),resolved(),settings.label('KeyF'),settings.label('KeyQ'),settings.label('KeyT'),settings.label('KeyX')].join('|');
  const bar=$('travelKeys');
  if(bar.dataset.pack===key)return;
  bar.dataset.pack=key;
  bar.innerHTML=`${nearby?`<button data-use="event">${settings.label('KeyT')} · ${nearby.name}</button>`:''}
    ${(exitWings()||canExtractFree())&&!resolved()?`<button data-use="extract">${settings.label('KeyX')} · Extraer ${canExtractFree()?'':run.format==='tower'?'· 1 Ala de Mosca':run.butterflies}</button>`:''}
    ${manual?`<button data-use="skill" title="${manual==='rg_intimidate'?'Intimidate':manual==='lk_berserk'?'Berserk':'Play Dead'} (${settings.label('KeyQ')})">${icon(manual)} ${settings.label('KeyQ')}</button>`:''}
    <button data-use="fly" title="Ala de mosca (${settings.label('KeyF')})" ${run.wings?'':'disabled'}>${icon('flywing')} ${settings.label('KeyF')} · ${run.wings}</button>`;
}
