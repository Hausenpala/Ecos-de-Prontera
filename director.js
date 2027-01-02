'use strict';
function pressureLevel(){
  const [from,to]=pressure.stages[run.sector]||pressure.stages.at(-1);
  return from+(to-from)*segmentProgress();
}
function pressureAt(table){
  const level=pressureLevel()-1,lo=Math.floor(level);
  return table[lo]+(table[Math.min(lo+1,table.length-1)]-table[lo])*(level-lo);
}
// Una lectura por segundo. La referencia sin corrección evita realimentar el ajuste.
const baseWaveRate=()=>pressureAt(pressure.rate)*regions[run.route].density*challenge().rate*(run.route==='payon'&&run.format==='field'&&run.sector===2?.92:1);
const directorPace=()=>run.director?.pace??1;
function sampleDirector(second){
  const director=run.director;
  if(!director)return;
  const samples=director.samples??=[];
  if(samples.at(-1)?.second===second)return;
  if(run.activeEvent?.outside){samples.length=0;director.hp=null;director.pace=1;return}
  const kills=run.paidKills||0;
  samples.push({second,kills});
  while(samples[0].second<second-pressure.sampleSeconds)samples.shift();
  const span=second-samples[0].second;
  const pace=span<pressure.minSample?1:(kills-samples[0].kills)/Math.max(1,span*baseWaveRate());
  const expected=5+combatBand()*21+threatLevel()*3;
  let delta=pressure.killWeight*(pace-1)+pressure.levelWeight*((hero.level||1)/expected-1);

  let near=0;
  for(const mob of enemies||[]){
    if(mob.hp<=0||mob.stunUntil>run.time||mob.frozenUntil>run.time)continue;
    if((mob.x-hero.x)**2+(mob.y-hero.y)**2<290**2)near++;
  }
  const hp=hero.hp/hero.maxHp,sp=hero.sp/hero.maxSp;
  Object.assign(samples.at(-1),{near,hp,sp,marks:run.marks?.length||0});
  const hurt=(director.hp||0)-hp>.025;
  director.hp=hp;
  if(hurt)director.hitAt=second;
  const alerts=threatLoad(run.marks||[]);
  // Solo ajustar la probabilidad. El botín se origina en la baja que gana la tirada.
  director.fearChance=.0015+.018*clamp((near-3)/10,0,1)+
    (near>=4?.032*clamp((.65-hp)/.45,0,1)+(hurt?.012:0):0);
  if(hp<.35||near>12||second-director.hitAt<2)delta=Math.min(delta,-.10);
  if(near>3&&(sp<.1||alerts>=director.budget))delta=Math.min(delta,-.06);
  const desired=clamp(delta,-pressure.adaptation,pressure.adaptation);
  director.pace=1+.65*(director.pace-1)+.35*desired;
  if(!objectiveMode()&&!run.boss&&!run.portal)updateBreath(director,second,near);
  if(run.observe)run.observe({second,seed:run.landSeed,route:run.route,format:run.format,mode:modeId,difficulty:run.challenge,cycle:run.cycle,
    floor:run.floor,time:run.time,damageTaken:run.damageTaken||0,jobXp:hero.jobXp,baseXp:hero.xp,zeny:run.loot?.zeny,phase:rhythm().name,pace:director.pace,near,hp,sp,kills,marks:run.marks?.length||0,
    level:hero.level,job:hero.job,jobLevel:hero.jobLevel,sector:run.sector,exhausted:sp<.05&&near>0&&!hero.cast});

}
const mobLimit=()=>Math.round(pressureAt(pressure.limit)*challenge().density*Math.min(1,1+(directorPace()-1)*.5));
const waveRate=()=>baseWaveRate()*directorPace()*(rhythm()===rhythms.siege&&['pesados','veloces'].includes(run.director?.pattern)?.84:1);
const patrolSight=()=>pressureAt(pressure.sight);
function baseWaveFactor(mob) {
  const floor=run.sector;
  if(!floor||mob.king||mob.huntLeader)return 1;
  const from=baseMilestones[floor-1];
  const target=from+(baseMilestones[floor]-from)*segmentProgress();
  // Solo se modera el adelanto. Una baja siempre sigue aportando EXP.
  return 1-.65*clamp((hero.level-target)/14,0,1);
}
// Corrección de densidad por tramo de Prontera, antes del descuento común de oleadas.
const waveDensity=[1.05,1.11,1.03];
// Medianas por libro de bajas en calibracion.cjs. Solo intervienen en las dos profesiones ordinarias.
const initialJobPace={campo:2.26,payon:1.49,morroc:1.48,geffen:1.06};
const secondJobPace={campo:1.24,payon:1.20,morroc:1.04,geffen:.96};
function directedExperience(mob){
  const reward=mob.king&&mob.kind==='desert_wolf'?{base:260,job:185}:rewards[mob.kind],p=mapProgress();
  const rate=(objectiveMode()?objectiveXP(mob):modes[modeId].xp)*(mob.elite ? 3 : 1)*(1+soulBonus(profile,'wisdom'));
  const tranche=p<.1?3:p<.25?8:p<.5?13:p<.75?9:6;
  const wave=!mob.king&&!mob.hunt&&!mob.huntLeader&&mob.kind!=='mimic';
  const pilot=run.route==='campo'&&wave;
  const scale=wave ? .90*(pilot?waveDensity[run.sector]:1):1;
  // Acumular fracciones para que incluso el primer 1 % beneficie a las bajas pequeñas.
  const baseCurve=objectiveMode()?1:1/(1+.021*Math.max(0,hero.level-12));
  const base=baseCurve*reward.base*rate*tranche*baseWaveFactor(mob)*scale+(run.baseFraction||0);

  const earlyTarget=objectiveMode()?1:Math.min(10,1+Math.floor((routeTime()-(run.stepAt||0))*40/run.duration));
  const help=hero.jobLevel<earlyTarget ? 1.25 : 1;
  const pace=lineage(hero.job).length===1 ? (p<.06 ? 2.5 : p<.25 ? 1.4 : 1) : .86;
  const ordinary=jobs[hero.job].stage<2&&hero.job!=='novice';
  const tempo=objectiveMode()||!ordinary?1:(lineage(hero.job).length===1?initialJobPace:secondJobPace)[run.route];
  const curve=objectiveMode()||hero.job==='novice'?1:jobs[hero.job].stage===0?Math.max(.43,1-.10*Math.max(0,hero.jobLevel-3)):jobs[hero.job].stage===1?.82:.78;
  const boost=!objectiveMode()&&jobs[hero.job].stage===0&&run.sector>0?1.8:1;
  const job=boost*curve*tempo*reward.job*jobs[hero.job].expFactor*rate*help*pace*scale*(pilot?2.03:1)+(run.jobFraction||0);
  return {base,job:job+(mob.stage===1?300:0)};
}

const rhythms={
  explore:{name:'Exploración',rate:.78,speed:.94}, advance:{name:'Avance',rate:1.13,speed:1},
  siege:{name:'Asedio',rate:1.54,speed:1.05}, release:{name:'Disipación',rate:.28,speed:.95},
  rest:{name:'Recuperación',rate:.46,speed:.94},prepare:{name:'Preparación',rate:.55,speed:.95}
};
const siegeElite=(order,phase)=>phase===rhythms.siege&&order%7===0;
function beat(t=sectorTime()){
  const scale=modeId==='rush'?.72:1;
  return {tick:t/scale%80,period:Math.floor(t/scale/80)};
}
function preparing(){return !objectiveMode()&&sectorTime()>=sectorLength()*pressure.eventCutoff}
function updateBreath(d,t,near){
  const {tick,period}=beat(t);
  if(period!==d.period){
    d.period=period;d.relief=null;d.withdrawal=((run.landSeed||0)+run.sector+period)%3;
    d.pattern=['flanco','pesados','veloces','corte'][((run.landSeed||0)+run.sector+period)%4];
  }
  if(tick<57||d.relief||preparing())return;
  if(near<=3&&!threatLoad(run.marks||[])&&!(t-d.hitAt<3)&&!run.activeEvent)d.relief='rest';
  else if(tick>=70){d.relief='failed';d.failed=(d.failed||0)+1}
}
function rhythm(){
  if(run.boss||objectiveMode()||run.activeEvent?.outside||run.activeEvent?.risk===3)return rhythms.advance;
  if(preparing())return rhythms.prepare;
  const {tick,period}=beat(),d=run.director;
  if(tick<13&&!period)return rhythms.explore;
  if(tick<36)return rhythms.advance;
  if(tick<56)return rhythms.siege;
  if(d?.period!==period||d.relief!=='rest')return rhythms.release;
  return tick<60?rhythms.release:rhythms.rest;
}
function directedEventPace(){
  const phase=rhythm();
  return directorPace()*(phase===rhythms.rest?1.65:phase===rhythms.siege?.58:phase===rhythms.release?.82:1.1);
}
function siegeOrder(m){
  if(rhythm()!==rhythms.siege||!m.speed||m.combat?.movement==='stationary')return;
  if(m.kind==='ant_egg'||!enemyBook[m.kind]?.speed)return;
  if(run.director?.pattern==='veloces')m.speed*=1.14;
  if(run.director?.pattern==='flanco')m.flankSign=run.order%2?1:-1;
  if(run.director?.pattern==='corte'&&run.order%3===0)m.intercept=true;
  if(run.director?.pattern==='pesados'){
    m.speed*=.88;m.maxHp=m.hp=Math.round(m.hp*1.35);
  }
}
function waveAngle(){
  if(rhythm()===rhythms.siege){
    const a=hero.moving?Math.atan2(hero.vx,hero.vy):run.time*.28;
    if(run.director?.pattern==='corte')return a+(Math.random()-.5)*1.1;
    if(run.director?.pattern==='flanco')return a+(run.order%2?1:-1)*(1.25+Math.random()*.6);
  }
  return hero.moving&&Math.random()<.35?Math.atan2(hero.vx,hero.vy)+(Math.random()-.5)*1.55:Math.random()*TAU;
}
// El nivel de desafío y el avance no dependen de los últimos golpes recibidos.
function depthFactor(king){
  if(run.courts)return 1.23**Math.min(18,run.guildKills||0)*(1+.10*Math.max(0,(run.guildKills||0)-18));
  const depth=run.format==='tower'?(run.floor-1)/3:(run.cycle||1)-1;
  const overtime=objectiveMode()?Math.max(0,Math.floor((run.time-run.sectorStart-90)/35)):0;
  return 1+Math.min(7,Math.log2(1+depth)*(king?.58:.46))+Math.min(.72,.06*overtime);
}
function depthAttack(){
  if(run.courts)return 1.10**Math.min(18,run.guildKills||0);
  const depth=run.format==='tower'?Math.floor((run.floor-1)/5):(run.cycle||1)-1;
  return 1+Math.min(.45,Math.log2(1+depth)*.085);
}
function farmYield(mob){
  if(mob?.king||!run.goal)return 1;
  const guild=!!run.courts;
  if(!guild&&run.format!=='cave')return 1;
  const knee=guild?35:run.goal.quota;
  const extra=Math.max(0,run.goal.sent-knee)/(guild?38:knee);
  return .05+.95/(1+extra*extra);
}
function objectiveXP(mob){
  const rate=run.courts?(mob?.king?22:8):run.format==='tower'?6:7;
  return rate*farmYield(mob);
}
function objectiveBudget(){
  const goal=run.goal;
  const opening=run.format==='cave'?clamp((run.time-run.sectorStart)/24,0,1):1;
  const cap=run.format==='guild'?21+Math.min(7,run.guildKills||0):16+run.sector*2;
  const front=run.director?.front;
  const exploring=front?.moving&&front.open&&front.close<6;
  // Reserva dormida en ruta. La entrada quieta de Payon conserva su rampa.
  const room=exploring?Math.min(7,front.need):0;
  return {cap:Math.round(Math.min(cap,3+(cap-3)*opening+room)*challenge().density),
    limit:goal.quota*2+8,delay:(exploring?.82:2-opening)/(Math.min(1.7,.75+.07*Math.floor((run.time-run.sectorStart)/30))*directorPace()*challenge().rate)};
}

function attackDirector(route){
  return {budget:Math.max(2,threatBudget[route]+challenge().budget),retryAt:0,pace:1,samples:[]};
}

// El reloj de ruta se detiene durante el jefe y el Warp, también en Rush.
const threatSteps=[0,.10,.25,.40,.60,.80];
function threatLevel(){
  const p=mapProgress();
  for(let i=threatSteps.length-1;i>0;i--)if(p>=threatSteps[i])return i+1;
  return 1;
}

const combatBand=()=>run.towerBand??pressure.bands[run.sector]??run.sector;

function careerAward(mob,seconds){
  const play=seconds+(run.kills%2===0?1:0);
  if(!mob.king){
    const gain=play*farmYield(mob)+(run.careerFraction||0);
    run.careerFraction=gain%1;
    return Math.floor(gain);
  }
  const prize=mob.stage===4?400:150;
  if(!objectiveMode())return play+prize;
  // Un piso rápido no paga como un tramo de cinco minutos. Esperar en el portal tampoco cuenta.
  const allowance={guild:125,tower:mob.stage===4?185:65,cave:mob.stage===4?300:115};
  return play+(allowance[run.format]??prize);
}

// Los grupos pierden agresividad por turnos sin interrumpir golpes ya iniciados.
function regroupCount(){
  if(run.boss||run.portal||objectiveMode()||run.activeEvent||run.branch?.awake||!run.director||!run.eventClock)return 0;
  const {tick}=beat();
  if(tick<56||preparing())return 0;
  return Math.min(5,Math.floor((80-tick)/1.25),2+Math.floor(tick-56));
}

function directedOffer(clock,phase=rhythm()){
  if(!rollEvent(clock)&&!clock.pending)return false;
  clock.pending=phase===rhythms.siege||phase===rhythms.release&&run.director?.relief!=='failed';
  return !clock.pending;
}

// El director propone lugar y tamaño. El formato decide quién se crea y qué paga.
function planPatrol(room){
  const f=run.director?.front;
  if(run.fearUntil>run.time||!f?.open||!f.moving||f.need<2||room<2||run.time<run.campAt||
      run.activeEvent||run.branch?.awake||run.boss||run.portal||resolved())return;
  const heading=f.angle+(Math.random()-.5)*1.2;
  const at=run.navigation.frontier(hero,heading,f.ahead>=4&&Math.random()<.32);
  if(!at||(at.x-hero.x)*Math.cos(f.angle)+(at.y-hero.y)*Math.sin(f.angle)<0)return;
  return {at,size:Math.min(room,f.need,f.close>=4?2:3+(run.sector>0?1:0))};
}
function patrolCamp(units){
  if(units.length<2){run.campAt=run.time+1;return}
  const d=run.director;
  d.patrols=(d.patrols||0)+1;
  // Variar el encuentro sin convertir cada relevo en una oleada de élites.
  const formation=(d.patrols+run.sector)%4;
  makeCamp(units,formation===0);
  if(formation===1&&units.length>=3){
    units[0].flankSign=1;units[1].flankSign=-1;units[2].intercept=true;
  }else if(formation===3&&objectiveMode()&&units.length>=3&&run.time-run.sectorStart>18&&
    !units.some(m=>m.elite||m.summoned)&&!enemies.some(m=>m.elite&&dist(m,hero)<950)){
    const leader=units[0];
    promoteElite(leader);leader.initialHp=leader.maxHp;specializeElite(leader);
  }
  run.campAt=run.time+(3+Math.random()*2)/directorPace();
}

// La reserva próxima forma parte del límite normal. Solo cuenta el recorrido
// caminable, no una horda al otro lado de un tabique o varios pasillos atrás.
function fieldFront(dx,dy,travel){
  if(!(run.time>=run.relayAt)||run.boss||run.portal||resolved()||run.activeEvent||
    run.branch?.awake||run.format==='tower'||!run.navigation?.frontier)return;
  run.relayAt=run.time+.42;
  const nav=run.navigation,moving=travel>0&&travel<60;
  const ux=moving?dx/travel:0,uy=moving?dy/travel:0;
  const near=Math.max(view.w*.66,view.h*.72,690),reach=near+530;
  const phase=rhythm(),quiet=phase===rhythms.rest||phase===rhythms.release||phase===rhythms.prepare;
  const target=Math.round((moving?(quiet?4:9):3)*challenge().density*directorPace())+run.sector;
  const d=run.director;
  let ahead=0,close=0;
  const reserve=[];
  for(const mob of enemies){
    if(mob.hp<=0||mob.domain||mob.event||mob.hunt||mob.branchRole||mob.king||mob.sentry)continue;
    const along=(mob.x-hero.x)*ux+(mob.y-hero.y)*uy;
    const steps=nav.distanceTo(mob);
    if(steps<310)close++;
    const detour=moving&&!!habitatWaves[run.format]&&steps>near&&steps>dist(mob,hero)*1.75&&
      !nav.straight(hero,mob,0);
    if(!detour&&steps<=reach&&(!moving||along>Math.min(steps*.4,250)))ahead++;
    if(detour)mob.detourSince??=run.time;else mob.detourSince=null;
    const behindWall=detour&&run.time-mob.detourSince>1.3&&dist(hero,mob)>325;
    if(!behindWall&&(!beyondView(mob.x,mob.y)||steps<near*.7||steps<=reach&&(along>=-100||!moving)))continue;
    if(mob.speed>0&&mob.combat?.movement!=='stationary'&&mob.model!=='pupa'&&distantCommon(mob))reserve.push(mob);
  }
  const need=Math.max(0,target-ahead);
  const open=need>0&&close<10&&!quiet&&hero.hp>hero.maxHp*.32&&
    !(run.goal?.readyAt>run.time)&&!run.courts?.some(c=>!c.done&&dist(hero,c)<c.r+140);
  d.front={ahead,close,need,moving,open,angle:Math.atan2(dy,dx)};
  if(run.fearUntil>run.time||!reserve.length||!need||close>=10||run.goal?.readyAt>run.time||run.courts&&!open)return;
  const heading=moving?Math.atan2(dy,dx)+(Math.random()-.5)*1.4:Math.random()*TAU;
  const mob=reserve[0],wall=mob.detourSince!=null;
  let point=nav.frontier(hero,heading,!wall&&Math.random()<.18);
  if(wall&&(!point||nav.distanceTo(point)>=nav.distanceTo(mob))){
    point=nav.frontier(hero,heading+mob.side*1.23);
    if(!point||nav.distanceTo(point)>=nav.distanceTo(mob))return;
  }
  if(!point||moving&&(point.x-hero.x)*ux+(point.y-hero.y)*uy<0&&ahead>1)return;
  relocatePatrol(mob,point);
  // A veces llegan grupos, otras queda un perseguidor que corta el paso.
  if(open&&reserve.length>1&&need>=2&&run.time>=run.campAt){
    const group=[mob];
    for(const ally of reserve.slice(1,Math.min(need,4))){
      const spot=campSpot(point);
      if(!spot)break;
      relocatePatrol(ally,spot);
      group.push(ally);
    }
    if(group.length>1)patrolCamp(group);
  }
}
