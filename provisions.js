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
function healDrop(mob,food,third,random){
  if(mob.king)return false;
  if(third)return true;
  const chance=(mob.elite||mob.huntLeader) ? .05 : food==='potion' ? .012 : dropRates.potion;
  return random()<chance;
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
  const hp=berserk()?0:Math.min(hero.maxHp-hero.hp,heal);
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
const provisions={
  white:{name:'Poción blanca',cost:40,description:'+15 % HP',when:'HP ≤30 %'},
  blue:{name:'Poción azul',cost:50,description:'+30 % SP',when:'SP ≤15 % con enemigos cerca'},
  green:{name:'Poción verde',cost:25,description:'Limpia veneno y silencio',when:'Si persisten tras la respuesta de clase'}
};
function initProvisions(p){
  const old=p.provisions;
  const selected=Object.hasOwn(provisions,old?.selected)?old.selected:'white';
  p.provisions={selected,auto:old?.auto===true};
  for(const id in provisions)p.provisions[id]=!old?1:Number.isSafeInteger(old[id])?clamp(old[id],0,999):0;
}
function prepareRun(p){
  const stock=p.provisions,id=stock.selected;
  return {id,auto:stock.auto,left:Math.min(2,stock[id]),ready:0,wing:1};
}
function preparationButton(){
  const pack=prepareRun(profile);
  return `<button class="secondary prepareButton" data-action="prepare">${icon('flywing')} Ala ×1 · ${icon(pack.id+'Pot')} ${provisions[pack.id].name} ×${pack.left} · ${pack.auto?'Auto':'Manual'} · Preparar</button>`;
}
function prepareMenu(data={}){
  if(!atService('expedition')||!['prepare','expedition'].includes(dialog))return;
  const stock=profile.provisions,key=data.buyPack;
  if(dialog==='prepare'){
    if(Object.hasOwn(provisions,key)){
      if(profile.zeny<provisions[key].cost||stock[key]>=999)return;
      profile.zeny-=provisions[key].cost;stock[key]++;stock.selected=key;
    }else if(data.pack==='auto')stock.auto=!stock.auto;
    else if(Object.hasOwn(provisions,data.pack))stock.selected=data.pack;
    saveInventory();
  }
  const cards=Object.entries(provisions).map(([id,item])=>`
    <div class="packRow"><button data-pack="${id}" aria-pressed="${stock.selected===id}">${icon(id+'Pot')} ${stock.selected===id?'✓ ':''}${item.name} ×${stock[id]}
      <small>${item.description} · Auto · ${item.when}</small></button>
      <button data-buy-pack="${id}" ${profile.zeny<item.cost||stock[id]>=999?'disabled':''}>Comprar<br>${item.cost} Zeny</button></div>`).join('');
  showDialog('prepare',`${heading('Ur · '+zenyLabel(profile.zeny),'Provisión de viaje')}
    <p>Elige un tipo. Llevas hasta dos unidades para los cuatro tramos. Solo gastas lo que uses. Espera de 30 s entre usos.</p>
    ${cards}<button class="secondary" data-pack="auto">Activación · ${stock.auto?'Automática':'Manual (E)'}</button>
    <p>${icon('flywing')} F · Ala de mosca ×1 por aventura. Q · Habilidad manual. R · Warp.</p>
    <div class="actions">${action('close','Listo',true)}</div>`);
}
function usePack(auto=false){
  const pack=run.pack;
  if(zone!=='field'||dialog||!pack||!pack.left||pack.ready>run.time||hero.hp<=0)return;
  const id=pack.id;
  if(!profile.provisions[id])return;
  if(id==='white'){
    if(berserk()||hero.hp>=hero.maxHp||auto&&hero.hp>hero.maxHp*.30)return;
    hero.hp=Math.min(hero.maxHp,hero.hp+Math.round(hero.maxHp*.15));
  }else if(id==='blue'){
    if(hero.sp>=hero.maxSp||auto&&(hero.sp>hero.maxSp*.15||!enemies.some(m=>m.hp>0&&dist(m,hero)<320)))return;
    hero.sp=Math.min(hero.maxSp,hero.sp+Math.round(hero.maxSp*.30));
  }else{
    if(!(hero.poison>0||afflicted('silence'))){pack.since=null;return}
    if(auto){
      pack.since??=run.time;
      if(run.time-pack.since<.5)return;
    }
    hero.poison=0;
    if(hero.ailments)delete hero.ailments.silence;
    pack.since=null;
  }
  pack.left--;profile.provisions[id]--;pack.ready=run.time+30;
  saveInventory();floatText(provisions[id].name,hero.x,hero.y-80,'#d1ffb7',14);
}
function canLand(x,y){
  if(Math.hypot(x-hero.x,y-hero.y)<Math.max(view.w,view.h)/2)return false;
  if(!run.navigation?.walkable(x,y,12)||!run.navigation.dry(x,y,12))return false;
  const safe=run.navigation.safePoint(x,y,true);
  if(safe.x!==x||safe.y!==y)return false;
  if(enemies.some(m=>m.hp>0&&Math.hypot(m.x-x,m.y-y)<m.radius+18))return false;
  return !run.marks.some(m=>m.mob.hp>0&&m.zones.some(z=>insideThreat(z,x,y)));
}
function flyWing(){
  if(zone!=='field'||dialog||!run.pack?.wing||hero.hp<=0||hero.deadUntil>run.time||afflicted('stagger')||
    run.finished||run.portal&&run.time>=run.portal.deadline)return;
  const left=fieldX(0),top=fieldY(0);
  for(let i=0;i<96;i++){
    const px=left+Math.random()*(fieldX(arena.width)-left),py=top+Math.random()*(fieldY(arena.height)-top);
    if(!canLand(px,py))continue;
    run.pack.wing=0;
    hero.x=px;hero.y=py;hero.vx=hero.vy=0;
    hero.cast=hero.attack=hero.skillPose=null;
    for(const mark of run.marks)mark.walkedOut=false;
    hero.invincible=Math.max(hero.invincible,.4);
    follow(10);playTeleport();ring(px,py,52,'#a2ebff');return;
  }
  notify('Sin destino transitable · Conservas el ala');
}
function packStatus(){
  const pack=run.pack;
  return `<p>F · Ala ×${pack.wing} · E · ${provisions[pack.id].name} ×${pack.left} · ${pack.auto?'Auto':'Manual'} · Q · Habilidad · R · Warp</p>`;
}
function packHUD(){
  const pack=run.pack;
  if(!pack)return;
  const left=Math.max(0,Math.ceil(pack.ready-run.time));
  const manual=hero.autoSkills.find(id=>id==='nv_trickdead'||id==='lk_berserk');
  const key=[pack.wing,pack.id,pack.left,left,manual].join('|');
  const bar=$('travelKeys');
  if(bar.dataset.pack===key)return;
  bar.dataset.pack=key;
  bar.innerHTML=`${manual?`<button data-use="skill" title="${manual==='lk_berserk'?'Berserk':'Play Dead'} (Q)">${icon(manual)} Q</button>`:''}
    <button data-use="fly" title="Ala de mosca (F)" ${pack.wing?'':'disabled'}>${icon('flywing')} F · ${pack.wing}</button>
    <button data-use="item" title="${provisions[pack.id].name} (E)" ${!pack.left||left?'disabled':''}>${icon(pack.id+'Pot')} E · ${left&&pack.left?left+'s':pack.left}</button>`;
}
