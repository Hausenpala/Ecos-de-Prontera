'use strict';

const $ = id => document.getElementById(id);
const scene = $('scene');
const ctx = scene.getContext('2d');
const map = $('map').getContext('2d');
const TAU = 2 * Math.PI;
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const direction = (dx, dy) => (Math.round(Math.atan2(-dx, dy) * 4 / Math.PI) + 8) % 8;
const formatTime = s => String(Math.floor(s/60)).padStart(2,'0')+':'+String(Math.floor(s%60)).padStart(2,'0');
const images = {};
// Compartir la petición entre retratos y entrada al mapa. Reintentar si falla.
const routeSheets={morroc:'desierto',geffen:'geffen'},sheetLoads=new Map();
function loadRouteSheet(sheet){
  if(!sheetLoads.has(sheet)){
    const img=new Image();
    img.src='assets/'+sheet+'.png';
    sheetLoads.set(sheet,img.decode().then(()=>{images[sheet]=img}).catch(error=>{
      sheetLoads.delete(sheet);
      notify('No se pudo cargar el destino. Vuelve a intentarlo.',3);
      throw error;
    }));
  }
  return sheetLoads.get(sheet);
}
const keys = new Set();
const view = {x:0, y:0, w:0, h:0, scale:1};
let mapId = 'campo', modeId = 'normal', challengeId='medium';
let hero, run, zone, dialog = '', joy, ready = false, elapsed = 0;
let enemies = [], effects = [], numbers = [];
let muted = false, persistent = true;
let profile = emptyProfile();
const saveKey='prontera-inventory-v2',legacyKey='prontera-inventory-v1';
try {
  const current=localStorage.getItem(saveKey);
  const saved=JSON.parse(current??localStorage.getItem(legacyKey));
  if(saved)profile=loadProfile(saved);
  const oldBest=Number(localStorage.getItem('prontera-best'));
  if(oldBest)profile.records.prototype=oldBest;
} catch {persistent=false;}
initRoster(profile);
let unsavedLoot = false;
function autosave(){
  if(ready&&unsavedLoot&&persistent)saveInventory();
}
window.addEventListener('pageshow',event=>{if(event.persisted)location.reload()});
function saveInventory() {
  if (!persistent) return;
  try {
    const saved=bankedProfile();
    if(!accounts.save(saved))localStorage.setItem(saveKey, JSON.stringify(saved));
    unsavedLoot=false;
  }
  catch {
    persistent = false;
    $('saveWarning').hidden=false;
  }
}

function resetProgress() {
  if (dialog!=='reset'||accounts.active) return;
  const fresh=initRoster(emptyProfile());
  try {
    localStorage.removeItem(legacyKey);
    localStorage.removeItem('prontera-best');
    localStorage.setItem(saveKey,JSON.stringify(fresh));
  } catch {
    $('resetError').textContent='No se pudo reiniciar el perfil. Revisa el almacenamiento del navegador.';
    return;
  }
  profile=fresh;
  unsavedLoot=false;
  persistent=true;
  $('saveWarning').hidden=true;
  smithUid='';
  start('town');
  notify('Progreso borrado. Bienvenido a Prontera.');
}

function recalculate() {
  const previous=hero.stats?.affixes;
  let stats=statsFor(hero,profile);
  if(previous&&hero.traits){
    resetChangedTraits(previous,stats.affixes);
    if(previous.hare!==stats.affixes.hare||previous.watch!==stats.affixes.watch)stats=statsFor(hero,profile);
  }
  if(run?.sacrifice)stats.sp+=Math.ceil(stats.sp*run.sacrifice/100);
  hero.hp = clamp(Math.floor(hero.hp*stats.hp/hero.maxHp),hero.hp>0 ? 1 : 0,stats.hp);
  hero.sp = clamp(hero.sp+stats.sp-hero.maxSp,0,stats.sp);
  hero.maxHp = stats.hp;
  hero.maxSp = stats.sp;
  hero.stats = stats;
  syncSkills();
}

function start(zoneName) {
  if (!ready) return;
  if(zoneName==='field'&&(!routeOpen(profile,mapId)||profile.passport.choice.length))return;
  if(zoneName==='field'&&!adventureOpen(adventureId))return;
  const fee=zoneName==='field'?journeys[adventureId]?.fee||0:0;
  if(fee>profile.zeny)return expedition('Zeny insuficiente. La entrada cuesta '+guildPrice()+'.');
  const sheets=zoneName==='field'?travelSheets():[];
  if(sheets.length&&typeof Image!=='undefined'){
    const from=dialog,origin=zone,route=mapId,choice=adventureId;
    Promise.all(sheets.map(loadRouteSheet)).then(()=>{
      if(dialog===from&&choice===adventureId&&origin===zone&&mapId===route&&['expedition','end'].includes(dialog))start(zoneName);
    }).catch(()=>{});
    return;
  }
  if(zone==='field'&&run.receipts&&!run.finished){settleRun(resolved());run.finished=true;saveInventory()}
  const returning=zone==='field'&&zoneName==='town';
  const square=zone==='town'&&hero ? [hero.x,hero.y] : townMap.spawn;
  if(zone==='field') mapId=run.route;
  if(zoneName==='town')adventureId='field';
  if(!routeOpen(profile,mapId))mapId='campo';
  closeDialog();
  zone = zoneName;
  $('game').className = zone;
  hudBars.layout();
  const town = zone === 'town';
  radio.environment(town?'town':mapId);
  scene.setAttribute('aria-label', town ? townMap.name : regions[mapId].name);
  soundscape.reset();
  townFocus=null;
  if(town){releaseFloors();setText('cityName',townMap.name)}
  const job = profile.selected;
  if(!town)prepareWeapon(profile,job);
  const powers = {...(profile.initialStats[job] || startingStats(job))};
  hero = {
    x:town ? square[0] : arrival[0], y:town ? square[1] : arrival[1], vx:0, vy:0, face:0, step:0,
    hp:100,maxHp:100,sp:42,maxSp:42,level:1,xp:0,job,jobLevel:1,jobXp:0,
    poison:0,poisonTick:0,boosts:{},traits:{},powers,points:remainingPoints(powers,1),cooldown:0,attack:null,cast:null,invincible:0
  };
  enemies = [];
  effects = [];
  numbers = [];
  run = {
    originalGate:!town&&gateSelected(),format:town?'field':adventureId,cycle:1,floor:1,cyclesWon:0,route:mapId,challenge:town?'medium':challengeId,sector:0,sectorStart:0,tally:{},portal:null,background:null,opened:0,bosses:itinerary(mapId),time:0,kills:0,paidKills:0,spawn:.8,boss:null,regen:5,toast:0,shake:0,order:0,
    drops:[],stage:0,cleared:0,marks:[],loot:{zeny:0,materials:{},soul:0,stored:0,items:0,gear:[],cards:[],books:[]},duration:journeySeconds(adventureId,modeId)
  };
  run.startCL=run.clLevel=characterLevel(profile,job);
  run.clEarned=0;
  run.lastActive=0;
  const highest=Math.max(...baseJobs.map(id=>characterLevel(profile,id)));
  run.catchUp=1+Math.min(.5,(highest-run.startCL)/100);
  initSkills();
  if(!town){grantSignature();prepareFieldAvatar(hero.job)}
  initEnemies();
  if(!town){
    if(fee){profile.zeny-=fee;saveInventory()}
    beginExpedition();run.wings=0;
    run.journalStart=journalSnapshot(profile);
    loadSector();[hero.x,hero.y]=arrival;seedField();
  }
  recalculate();
  $('toast').hidden = true;
  $('bossBar').hidden = true;
  resize();
  updateCharacter();
  updateHUD();
  if (!town) {
    notify('¡Los monstruos han enloquecido! · '+activeName()+' · '+challenge().name+(objectiveMode()?'':' · '+formatTime(run.duration)),3);
    progress();
  }
  if(town)updateSquare(0);
  accounts.tick();
  if(!town||returning)playTeleport();
}

function earnExperience(mob) {
  const {base,job}=directedExperience(mob);
  hero.xp+=Math.floor(base);hero.jobXp+=Math.floor(job);
  run.baseFraction=base%1;run.jobFraction=job%1;
  // Se paga una sola vez por baja. Los periodos sin actividad no dan EXP de personaje.
  const seconds=Math.min(12,Math.floor(run.time)-run.lastActive);
  run.lastActive=Math.floor(run.time);
  gainCharacterXP(careerAward(mob,seconds));
}
function promotionDue(){
  return hero.delayPromotion!==hero.jobLevel&&jobs[hero.job].windows.includes(hero.jobLevel)&&
    profile.unlocked.some(id=>jobs[id]?.from===hero.job);
}
function progress() {
  const baseBefore = hero.level, jobBefore = hero.jobLevel;
  while (hero.xp >= baseCost(hero.level)) {
    hero.xp -= baseCost(hero.level);
    hero.level++;
  }
  // Resolver primero las elecciones y el ascenso del umbral recién alcanzado.
  while (hero.jobXp >= jobCost(hero.job,hero.jobLevel)&&!promotionDue()) {
    hero.jobXp -= jobCost(hero.job,hero.jobLevel);
    hero.jobLevel++;
    if(hero.job==='novice')hero.skills.nv_basic=hero.jobLevel-1;
    else hero.offers++;
  }
  if(hero.level===limits.base)hero.xp=0;
  if(hero.jobLevel===jobLimit(hero.job))hero.jobXp=0;
  if (baseBefore !== hero.level || jobBefore !== hero.jobLevel) {
    recordJobPeak();
    const gain=earnedPoints(hero.level)-earnedPoints(baseBefore);
    hero.points+=gain;
    recalculate();
    updateCharacter();
    if(gain){
      // La curación conserva su frecuencia aunque se agrupen varios niveles.
      if(Math.floor(hero.level/5)>Math.floor(baseBefore/5)||hero.level===limits.base){
        if(!berserk())hero.hp=Math.min(hero.maxHp,hero.hp+Math.ceil(hero.maxHp*.05));
      }
      effects.push({type:'level',x:hero.x,y:hero.y,life:.46,max:.46});
      play('levelup',.055);
    }
  }
  if(hero.offers && chooseSkill())return;
  if(!hero.offers&&promotionDue())showPromotion();
}

const sounds = new Map();
function playTeleport(){
  play('teleport',.19);
}

function play(name, volume = .2,channel='fx') {
  if(muted || !radio[channel] || typeof Audio==='undefined')return;
  let sound = sounds.get(name);
  if (!sound) {
    sound = new Audio('assets/' + name + '.wav');
    sounds.set(name, sound);
  }
  if (!sound.paused && sound.currentTime < .09) return;
  sound.currentTime = 0;
  sound.volume = volume*radio[channel];
  sound.play().catch(() => {});
}

function updateSound() {
  soundscape.sync();
  if(muted)for(const audio of sounds.values())audio.pause();
  $('sound').classList.toggle('muted', muted);
  $('sound').setAttribute('aria-label', muted ? 'Activar sonido' : 'Silenciar');
  $('sound').dataset.tip = $('sound').getAttribute('aria-label') + ' (M)';
}
function toggleSound() {
  muted = !muted;
  if (muted) sounds.forEach(audio => audio.pause());
  else play('poring_attack');
  updateSound();
  radio.sync();
}

function notify(text, duration = 2.5) {
  $('toast').textContent = text;
  $('toast').hidden = false;
  run.toast = duration;
}

function resetInput() {
  keys.clear();
  walking=[];
  townFocus=null;
  joy = null;
}
function showDialog(mode, content, wide = false) {
  resetInput();
  $('menuTip').hidden=true;
  dialog = mode;
  for (const el of document.querySelectorAll('#game > :not(#overlay)')) el.inert = true;
  $('dialog').classList.toggle('wide', wide);
  const close=accounts.entering||(mode==='promotion'&&hero.job==='novice')||['level','end','prize'].includes(mode)?'':'<button class="skinClose" data-action="close" aria-label="Cerrar" title="Cerrar (Esc)"></button>';
  const panel=$('dialog');
  const person=zone==='town' && townServices.find(n=>n.id===mode);
  if(person)content='<div class="greeting"><b>'+person.name+'</b> · '+person.greeting+'</div>'+content;
  panel.innerHTML=`<div class="skinBar"><span aria-hidden="true"></span>${close}</div><div class="skinBody">${content}</div>`;
  panel.querySelector('.skinBar span').textContent=panel.querySelector('#heading')?.textContent||'Prontera';
  $('overlay').hidden = false;
  $('dialog').scrollTop = 0;
  $('dialog').querySelector('.skinBody button:not(:disabled)')?.focus({preventScroll:true});
}
function closeDialog() {
  if(dialog==='expedition')radio.environment('town');
  dialog = '';
  for (const el of document.querySelectorAll('#game > [inert]')) el.inert = false;
  $('overlay').hidden = true;
  $('dialog').replaceChildren();
  resetInput();
}


$('accountButton').onclick=accounts.open;
$('talk').onclick=()=>speak(closestService());
$('warp').onclick = useWarp;
$('nextCycle').onclick=()=>{
  if(run.cycleReady!=null&&!dialog)showDialog('continueField',heading(activeName(),'Ciclo '+(run.cycle+1))+
    '<p>Conservas la build y el botín del ciclo anterior. Vuelves al primer tramo con enemigos más resistentes. Solo arriesgas el nuevo botín.</p><div class="actions">'+action('close','Volver')+action('continueField','Continuar',true)+'</div>');
};
$('rosterButton').onclick = () => roster();

$('bestiaryButton').onclick = ()=>album();
$('sound').onclick = toggleSound;
$('pause').onclick = pause;
$('expandMap').onclick = showFieldMap;
$('statCorner').onclick=$('statsButton').onclick = () => showStats();
$('skillsButton').onclick = () => showSkills();
$('bagButton').onclick = () => openBag();
$('dialog').addEventListener('click', onMenuClick);
$('travelKeys').addEventListener('click',event=>{
  const use=event.target.closest('button')?.dataset.use;
  if(use==='extract')askExit();
  if(use==='event')eventMenu();
  if(use==='fly')flyWing();
  if(use==='skill')manualSkill();
});


window.addEventListener('keydown', event => {
  if (!ready || event.metaKey || event.ctrlKey) return;
  if (event.altKey && event.code !== 'KeyE' && !/^Digit[1-9]$/.test(event.code)) return;
  if(settings.capture(event))return;
  if(event.code==='Tab'&&!event.shiftKey&&zone==='field'&&(!dialog||dialog==='fieldMap')){
    event.preventDefault();
    if(!event.repeat)dialog?back():showFieldMap();
    return;
  }
  const code = event.altKey?event.code:settings.map(event.code);
  if(dialog==='account'||dialog==='title'){
    if(code==='Escape'){event.preventDefault();back()}
    return;
  }
  if(hudBars.shortcut(event))return;
  if(event.altKey&&event.code!=='KeyE')return;
  if(dialog&&event.target?.tagName==='SELECT'&&code!=='Escape')return;
  if(dialog==='bag'&&event.target?.id==='bagSearch'){
    if(code!=='Escape'||event.target.value)return;
    event.preventDefault();back();return;
  }
  if(dialog==='music' && code==='Escape'){event.preventDefault();back();return;}
  if(dialog==='music' && event.target.tagName==='INPUT' && (event.target.type==='search'||code.startsWith('Arrow')||code==='Space'))return;
  if((!dialog||dialog==='pause') && !event.repeat && code==='KeyO')return radio.open();
  if(!event.repeat && code==='KeyN')return radio.step(1);
  if(dialog==='stylist'&&code!=='Escape')return;
  if (code.startsWith('Arrow') || code === 'Space') event.preventDefault();
  if (event.repeat) {
    if (!dialog && /^(Arrow|Key[WASD])/.test(code)) keys.add(code);
    return;
  }
  if(code==='KeyV'&&(!dialog||['pause','album','guild','bag','smith','hats'].includes(dialog)))return dialog==='album'?back():album();
  if (code==='KeyI' || (code==='KeyE' && event.altKey)) {
    event.preventDefault();
    if (!dialog) openBag();
    else if (dialog==='bag') closeDialog();
    return;
  }
  if (code === 'KeyM') return toggleSound();
  if (code === 'KeyB') return radio.toggle();
  if (dialog) {
    if (code==='KeyK'&&dialog==='level')return showSkills();
    if(code==='KeyK'&&dialog==='skills')return back();
    if (code === 'Escape' && dialog!=='end')return back();
    if (dialog === 'level' && /^[1-6]$/.test(event.key)) {
      $('dialog').querySelectorAll('.choice')[Number(event.key)-1]?.click();
    }
    return;
  }
  if (code === 'Escape' && zone === 'field') return pause();
  if (code==='KeyR' && !event.repeat && zone==='field')return useWarp();
  if(code==='KeyQ')return manualSkill();
  if(code==='KeyF')return flyWing();
  if(code==='KeyX')return askExit();
  if(code==='KeyT')return eventMenu();
  if (code === 'KeyC') return showStats();
  if (code === 'KeyK') return showSkills();
  if (code === 'KeyU' && zone === 'town') return accounts.open();
  if (code === 'KeyP' && zone === 'town') return roster();
  if(zone==='town' && (code==='Space'||(code==='Enter'&&document.activeElement.tagName!=='BUTTON'))){
    event.preventDefault();
    return speak(closestService());
  }
  keys.add(code);
});
window.addEventListener('keyup', event => keys.delete(settings.map(event.code)));
window.addEventListener('blur', () => { resetInput(); if (ready) pause(); });
document.addEventListener('visibilitychange', () => { if (ready && document.hidden) pause(); });

scene.addEventListener('pointerdown', event => {
  if (!ready || dialog || joy || event.button !== 0) return;
  const x = event.clientX, y = event.clientY;
  walking=[];
  townFocus=null;
  scene.setPointerCapture(event.pointerId);
  joy = {id:event.pointerId,x,y,dx:0,dy:0};
});
scene.addEventListener('pointerup',event=>{
  if(event.pointerId!==joy?.id)return;
  const tap=!joy.dragging && Math.hypot(event.clientX-joy.x,event.clientY-joy.y)<=9;
  joy=null;
  if(tap && !dialog && zone==='town')walkTo({x:event.clientX/view.scale+view.x,y:event.clientY/view.scale+view.y});
});
scene.addEventListener('pointermove', event => {
  if (event.pointerId !== joy?.id) return;
  joy.dx = event.clientX - joy.x;
  joy.dy = event.clientY - joy.y;
  if(Math.hypot(joy.dx,joy.dy)>9)joy.dragging=true;
});
scene.addEventListener('lostpointercapture', event => { if (event.pointerId === joy?.id) joy = null; });

function moveHero(dt) {
  if(zone==='field'&&hero.rootUntil>run.time){hero.vx=hero.vy=0;hero.moving=false;return}
  const held = (a,b) => Number(keys.has(a) || keys.has(b));
  let dx = held('KeyD','ArrowRight') - held('KeyA','ArrowLeft');
  let dy = held('KeyS','ArrowDown') - held('KeyW','ArrowUp');
  if (joy && Math.hypot(joy.dx, joy.dy) > 9) {
    const angle = direction(joy.dx,joy.dy) * Math.PI / 4;
    dx = -Math.sin(angle);
    dy = Math.cos(angle);
  }
  if(zone==='town' && walking.length){
    if(!dx&&!dy)return stepOnStreet(dt);
    walking=[];
    townFocus=null;
  }
  const length = Math.hypot(dx,dy);
  const castingSpeed=hero.cast ? (jobs[hero.job].family==='mage'?.65+.25*(hero.skills.sa_freecast||0)/3:.78+.22*(hero.skills.sa_freecast||0)/3) : 1;
  const t=hero.stats.traits,boost=t?.hasteHit&&gearState('hasteHit').until>run.time?Math.min(20-(t.speed||0),t.hasteHit):0;
  const resist=1-(t?.slowRes||0)/100;
  const slow=Math.max(hero.slow>0?.28:hero.mildSlow>0?.15:0,run.activeEvent?.carrier?.hp>0?.20:0);
  const speed = zone === 'town' ? 155 : hero.stats.speed * (run.agiUntil>run.time?1.15:1) * (hero.stumbleUntil>run.time?impactRules.slow:1) * (hero.crowding||1) * castingSpeed * (1+boost/(100+(t?.speed||0))) * (1-slow*resist);
  const weight = 1 - Math.exp(-dt * (length ? 21 : 29));
  if (length) hero.face = direction(dx,dy);
  hero.vx += (speed * dx / (length || 1) - hero.vx) * weight;
  hero.vy += (speed * dy / (length || 1) - hero.vy) * weight;
  const oldX = hero.x, oldY = hero.y;
  if (zone === 'town') {
    hero.x += hero.vx * dt;
    hero.y += hero.vy * dt;
    moveInCity(hero,oldX,oldY);
  } else {
    const x=fieldX(oldX+hero.vx*dt),y=fieldY(oldY+hero.vy*dt);
    if(run.navigation){run.navigation.move(hero,x-oldX,y-oldY);limitVault()}
    else {
      hero.x=x;hero.y=y;
      for (const [a,b] of run.trees) pushFrom(hero,a,b,45*arenaScale);
    }
  }
  const distance = Math.hypot(oldX - hero.x,oldY - hero.y);
  // Un último subpaso de pocas décimas de ms sigue siendo parte de la caminata.
  hero.moving = distance > 3.6 * dt;
  if(hero.moving){
    hero.step+=distance/12;
    if(zone==='field'&&length&&run.marks.length)trackSteps(oldX,oldY);
  }
}

function pushFrom(unit,x,y,radius) {
  const dx = unit.x-x, dy = unit.y-y;
  const distance = Math.hypot(dx,dy);
  if (distance >= radius) return;
  unit.x = x + (distance ? dx/distance : 1)*radius;
  unit.y = y + (distance ? dy/distance : 0)*radius;
}

function floatText(text,x,y,color,size = 20) {
  const note = {text,x,y,color,size,life:.65};
  numbers.push(note);
  return note;
}
function ring(x,y,radius,color,life = .36) {
  effects.push({type:'ring',x,y,radius,color,life,max:life});
}
function physicalChance(hit,flee,bonus=0,min=15,max=98){
  return clamp(80+hit-flee+bonus,min,max);
}
function rollAttack(low,high,crit=false){
  return crit?high:low+Math.random()*(high-low);
}
function defenseFactor(target,magic){
  const stripped=magic?target.magicOff>run.time:target.armorOff>run.time;
  return 1-(magic?target.mdef:target.def)*(stripped?1-target.armorLoss:1)/100;
}
function hurt(damage,mob,magic=false,guaranteed=false,element='neutral',shape='',hpFraction=0) {
  if (resolved() || hero.invincible>0 || hero.hp<=0) return;
  const s = hero.stats;
  if (!magic && !guaranteed && (Math.random()<s.dodge || Math.random()*100>=enemyHitChance(mob,effectiveFlee(s)))) {
    school.evade(mob);
    floatText('MISS',hero.x,hero.y-76,'#bceaff',16);
    return;
  }
  const affinity=elementRate(element,s.armorElement);
  if(!affinity){floatText('Inmune',hero.x,hero.y-76,'#adcfff',15);return}
  if(run.blessUntil>run.time)damage*=.84;
  const heavy=damage>=hero.maxHp*.15;
  if(magic && s.magicGuard)damage*=1-s.magicGuard/100;
  if (s.insectGuard && ['dragon_fly','hornet','fabre','rocker','creamy','vocal','scorpion','scorpion_king','andre','piere','deniro','vitata','metaller','maya'].includes(mob.kind))damage*=1-s.insectGuard/100;
  if(element!=='neutral')damage*=1-s.ward;
  if(afflicted('fracture')||afflicted('shieldBreak'))damage*=1.08;
  if(mob.king||mob.elite||mob.huntLeader)damage*=1-(s.affixes.guard||0)/100;
  damage = skillGuard(Math.max(1,damage*defenseFactor(s,magic)*affinity),mob,magic,element,shape);
  if (!damage) return;
  damage=Math.max(1,Math.round(damage*gearDefense(mob,magic,heavy,shape)));
  if(hpFraction)damage+=Math.round(hero.maxHp*hpFraction);
  hero.traits.lastHit=run.time;
  if(run.boss)run.boss.hitPlayer=true;
  if(run.observe)run.damageTaken=(run.damageTaken||0)+Math.min(hero.hp,damage);
  hero.hp = Math.max(0,hero.hp-damage);
  hero.hurtUntil=run.time+.105;
  gearHurt(mob,heavy);
  hero.invincible = impactRules.contact;
  receiveImpact();rememberAttack(mob,element,shape);
  run.shake = .12;
  floatText('−'+damage,hero.x,hero.y-92,'#ff8980',24);
  play('poring_attack',.24);
}

function basicFactor(){
  return hero.buffs.lk_aurablade>run.time?1.12+.03*hero.skills.lk_aurablade:1;
}
function damageRange(low,high,bonus){
  const n=v=>Math.max(1,Math.round(v*bonus));
  return n(low)+'–'+n(high);
}
// El coeficiente de la habilidad se mantiene al tirar entre ATQ mínimo y máximo.
function damageMob(mob,base,force=0,magic=false,skill=true,allowCrit=false,element=magic?'neutral':hero.stats.weaponElement,source=null) {
  if (resolved()||mob.hp<=0||mob.guardUntil>run.time) return;
  if(mob.kind==='choco'&&mob.evadeUntil>run.time&&Math.random()<.6){floatText('Miss',mob.x,mob.y-36,'#ddd',13);return}
  const s = hero.stats;
  const perfect=!skill&&!magic&&Math.random()<s.perfectCrit;
  const streak=!skill&&s.traits?.streak?gearState('streak').count:0;
  const crit=perfect||((!skill||allowCrit)&&!magic&&Math.random()<Math.min(.75,s.crit+Math.min(Math.max(0,25-(s.traits?.crit||0)),streak+(!skill?hero.traits.critical||0:0))/100));
  const accuracy = physicalChance(effectiveHit(s),mob.flee,(skill?10:0)-(afflicted('blind')?18:afflicted('confuse')?10:0),mob.king?58:52,100);
  if (!source?.periodic && !crit && !magic && Math.random()*100>=accuracy) {
    floatText('MISS',mob.x,mob.y-56,'#e6e5d8',15);
    return;
  }
  const affinity=mobAffinity(mob.kind,element,!skill&&!source?.periodic);
  const mixed=typeof base==='object';
  const high=mixed?base.high:base;
  const low=mixed?base.low:high*(magic?s.magicLow/s.magic:s.powerLow/s.power);
  const rolled=rollAttack(low,high,crit);
  const primary=source?.canTriggerProc!==false&&!hero.damageCast?.secondary;
  const factor=(court(mob)?.guard||1)*matchup(mob,magic,element)*(source?.periodic?1:gearDamage(mob,magic,skill,element))*(primary||hero.damageCast?.secondary?school.factor(mob,skill,element,magic):1);
  const bypass=magic?0:Math.min(.6,(mob.stripped>run.time?mob.stripDef:0)+(skill?hero.damageCast?.pierce||0:0)+.02*(hero.skills?.bs_research||0));
  const defense=defenseFactor(mob,magic)*(1-bypass)+bypass;
  const amount = Math.max(1,Math.round(rolled*factor*(run.powerUntil>run.time?1.12:1)*(primary?traitDamage(mob,skill):1)*(skill?1:basicFactor())*s.strikeBonus*(afflicted('curse')?.8:1)*affinity*(crit?1:defense+(magic?0:(1-defense)*(s.traits?.pierce||0)/100))*(perfect?s.criticalFactor+.35:crit?s.criticalFactor:1)*(mob.king&&s.bossDamage?1+s.bossDamage/100:1)));
  if(mob.frozenUntil>run.time)breakIce(mob);
  const royal=!!mob.style?.phases;
  const marked=primary&&!source?.periodic&&mob.lexHits>0&&mob.lexUntil>run.time&&hero.damageCast?.id!=='pr_lex';
  const damage=marked?amount*2:amount;
  const dealt=royal?Math.min(damage,mob.hp-royalThreshold(mob)):mob.phase===1?Math.min(mob.hp,damage):damage;
  if(marked&&dealt>0)mob.lexHits--;
  if(element==='poison'&&!source?.periodic)mob.poisonedUntil=Math.max(mob.poisonedUntil||0,run.time+2);
  if(dealt>0&&mob.sleepUntil)mob.sleepUntil=0;
  mob.hp -= dealt;
  if(primary&&dealt>0){
    if(mob.hp>0)venomHit(mob,skill);
    const first=!skill&&!hero.basicConfirmed;
    const cast=skill&&hero.damageCast;
    if(!cast||!cast.gearApplied){
      if(cast)cast.gearApplied=true;
      gearHit(mob,skill,crit);
    }
    if(first)school.basic(mob);
    school.onImpact(mob,skill,crit,element,magic);
  }
  if(mob.cast?.key==='desertHeal'&&mob.hp>0){
    mob.cast.remaining-=dealt;
    if(mob.cast.remaining<=0){
      mob.cast=null;mob.chain=[];
      mob.restUntil=mob.exposedUntil=run.time+2;
      mob.nextSkill=mob.restUntil+1.3;
      floatText('Interrumpido',mob.x,mob.y-115,'#ffe294',16);
    }
  }
  mob.hit = .14;
  const impulse = mob.king || mob.combat?.movement==='stationary' || mob.combat?.brace&&mob.intent || mob.endureUntil>run.time ? 0 : force/(dist(hero,mob)||1);
  mob.kx = (mob.x-hero.x)*impulse;
  mob.ky = (mob.y-hero.y)*impulse;
  // Columnas alternadas para mantener legibles los impactos consecutivos.
  const lane=run.time<(mob.lastNumber??-1)+.56 ? (mob.noteLane+1)%3 : 0;
  mob.noteLane=lane;
  mob.lastNumber=run.time;
  const note=floatText(dealt,mob.x+[0,-31,31][lane],mob.y-(mob.king?150:57),perfect?'#ff9449':crit?'#ffe259':affinity>1?'#82ffbc':affinity<1?'#abb8cd':'#fff',crit?28:21);
  note.vy=92;
  if(source?.periodic){note.color='#dc93ff';note.size=16;note.vy=55}
  note.life=.53;
  if(royal&&mob.phase<3&&mob.hp<=royalThreshold(mob))return royalTransition(mob);
  if (mob.hp > 0) return;
  releaseCarried(mob);
  if(mob.intent)endRoleAttack(mob,true);
  if(mob.combat?.poolChance)leavePool(mob);
  if(mob.phase===1)return secondBar(mob);
  if(mob.hunt){
    branchDeath(mob);
    if(mob.branchRole==='gate')return;
    const poses=falls.deaths[mob.kind]?.[mob.face]||falls.deaths[mob.kind]?.[0];
    if(poses?.length)effects.push({type:'defeat',x:mob.x,y:mob.y,scale:mob.scale,poses,life:.21,max:.21});
    return;
  }
  profile.bestiary[mob.kind]=true;
  if(primary){gearKill(mob);school.kill(mob)}
  run.kills++;
  sacrificeKill(mob);
  run.tally[mob.kind]=(run.tally[mob.kind]||0)+1;
  objectiveKill(mob);
  if(!mob.summoned){
    if(!mob.king||mainRoute()&&run.cycle===1)creditBaseQuests(profile,{route:run.route,mob});
    if(mob.king&&mob.stage<4&&!mob.hitPlayer)earnMark();
    if(++run.paidKills%15===0)recoverTrait('learn',5);
    earnExperience(mob);
    if(!mob.noLoot)collectLoot(mob);
  }
  if (mob.king) {
    if(mob.style)clearEscorts(mob);
    resolveBoss(mob);
    const heal=berserk()?0:Math.ceil(hero.maxHp*(objectiveMode()?.20:.38));
    hero.hp=Math.min(hero.maxHp,hero.hp+heal);
    hero.sp=objectiveMode()?Math.min(hero.maxSp,hero.sp+.25*hero.maxSp):hero.maxSp;
    if(!berserk())hero.invincible=Math.max(hero.invincible,.85);
    play('king_poring_die',.23);
    notify(monsters[mob.kind].name+' derrotado'+(resolved()?' · Recoge el botín o pulsa '+settings.label('KeyR')+' para ver el resumen':run.portal?' · Warp listo ('+settings.label('KeyR')+')':'')+(heal?' · +'+heal+' HP':''),4);
    run.boss = enemies.find(enemy=>enemy.king && enemy.hp>0) || null;
  } else if (mob.kind === 'poring' || mob.kind === 'poporing') play('poring_die',.1);
  const poses=mob.model?visitorFrames.clips[mob.model]['death'+mob.face]:falls.deaths[mob.kind]?.[mob.face]||falls.deaths[mob.kind]?.[0];
  const life=mob.king ? .32 : .21;
  if(poses?.length)effects.push({type:'defeat',visitor:!!mob.model,eclipse:mob.kind==='eclipse',x:mob.x,y:mob.y,scale:mob.scale,poses,life,max:life});
}
function nearestMonster() {
  const gate=branchTarget(hero.stats.range);
  if(gate)return gate;
  const feast=run.boss?.cast;
  if(feast?.art?.shape==='feast'){
    let selected=null,near=Infinity;
    for(const unit of feast.targets){
      const d=dist(hero,unit)-unit.radius;
      if(unit.hp>0&&d<=hero.stats.range&&d<near){selected=unit;near=d}
    }
    if(selected)return selected;
  }
  let nearest = hero.stats.range, target = null;
  for (const mob of enemies) {
    if (mob.hp <= 0) continue;
    const distance = dist(hero,mob)-mob.radius;
    // Prioriza al jefe dentro del alcance, salvo si un enemigo ya está encima.
    if (mob.king && distance<=hero.stats.range && nearest>36) {
      target=mob;
      nearest=Math.min(distance,36);
    } else if (distance<nearest) { target=mob; nearest=distance; }
  }
  return target;
}
function meleeArc(target){
  const type=hero.stats.weaponType;
  if(type==='bow'||type==='instrument'||type==='rod'||type==='book')return null;
  return {angle:Math.atan2(target.y-hero.y,target.x-hero.x),
    half:hero.stats.angle*Math.PI/360,radius:hero.stats.range};
}
function drawWindup(){
  const arc=hero.attack?.arc;
  if(!arc)return;
  ctx.save();
  ctx.translate(hero.x,hero.y);
  ctx.beginPath();ctx.moveTo(0,0);
  ctx.arc(0,0,arc.radius,arc.angle-arc.half,arc.angle+arc.half);
  ctx.closePath();
  ctx.fillStyle='rgba(255,226,115,.22)';
  ctx.strokeStyle='#fff7bf';ctx.lineWidth=2;
  ctx.fill();ctx.stroke();ctx.restore();
}
function basicStrike(target,arc=meleeArc(target)) {
  hero.basicConfirmed=false;
  basicTraits(target);
  try{return resolveBasic(target,arc)}finally{afterBasic()}
}
function resolveBasic(target,arc){
  const {power,weaponType} = hero.stats;
  if (weaponType==='bow'||gunTypes.includes(weaponType)||weaponType==='huuma') {
    if(weaponType!=='bow') effects.push({type:'tracer',x:hero.x,y:hero.y-38,tx:target.x,ty:target.y-25,life:.13,max:.13});
    damageMob(target,power,75,false,false);
    play(weaponType==='bow'?'_hit_arrow':'attack_bow',.11);
  } else if (weaponType==='instrument') {
    effects.push({type:'note',x:hero.x,y:hero.y-34,tx:target.x,ty:target.y-24,life:.23,max:.23});
    damageMob(target,power,60,false,false);
    play('attack_bow',.08);
  } else if (weaponType==='rod'||weaponType==='book') {
    effects.push({type:'impact',x:target.x,y:target.y-25,radius:22,life:.2,max:.2});
    damageMob(target,power,62,false,false);
  } else {
    const {angle,half,radius}=arc;
    effects.push({type:'slash',x:hero.x,y:hero.y-14,angle,half,radius,life:.21,max:.21});
    let struck=null;
    for(const mob of enemies){
      if(mob.hp<=0||dist(hero,mob)>radius+mob.radius)continue;
      const facing=Math.atan2(mob.y-hero.y,mob.x-hero.x);
      if(Math.cos(facing-angle)<Math.cos(half))continue;
      damageMob(mob,power,182,false,false);
      if(!struck||mob===target)struck=mob;
    }
    if(!struck)return;
    target=struck;
    play(weaponType==='whip'?'attack_whip':'_hit_dagger',.1);
  }
  if(hero.basicConfirmed)skillOnBasic(target);
}
function swing(target,arc=null,skill=false) {
  const face = direction(target.x-hero.x,target.y-hero.y);
  if(skill)hero.skillPose={age:0,face};
  else hero.attack={age:0,face,target,arc};
  if (!hero.moving) hero.face = face;
}
function autoAttack(dt) {
  const remainder=hero.cooldown>0?Math.min(0,hero.cooldown-dt):0;
  hero.cooldown-=dt;
  if(hero.cooldown<1e-8)hero.cooldown=0;
  if (hero.attack) {
    hero.attack.age += dt;
    if(hero.attack.arc && hero.attack.age>=.115){
      basicStrike(hero.attack.target,hero.attack.arc);
      hero.attack.arc=null;
    }
    if(hero.attack.age+1e-8>=Math.min(.284,hero.stats.interval)||!hero.cooldown)hero.attack=null;
  }
  // El lanzamiento puede matar al objetivo, por eso el básico lo elige después.
  updateSkills(dt);
  if(hero.attack||hero.cooldown>0||afflicted('stagger'))return;
  const target = nearestMonster();
  if (!target) return;
  swing(target,meleeArc(target));
  if(hero.stats.weaponType==='bow'){
    play('attack_bow',.11);
    const flight=launchProjectile(target,'arrow',880);
    hero.strikes.push({at:run.time+flight,perform:()=>{
      if(target.hp>0&&hero.stats.weaponType==='bow')basicStrike(target);
    }});
  }else if(!hero.attack.arc)basicStrike(target);
  const t=hero.stats.traits,extra=t?.stride?Math.min(25-(t.haste||0),Math.floor(gearState('stride').count)):0;
  hero.cooldown=hero.stats.interval/(1+extra/(100+(t?.haste||0)))+Math.max(-.05,remainder);
}

function clearFinalBattle(){
  for(const m of enemies)releaseCarried(m);
  run.fieldCleared=true;hero.orbit=null;run.nearEvent=null;
  enemies=[];
  run.marks=[];
  run.branch=run.quarry=null;
  hero.fields=[];hero.strikes=[];hero.wall=null;
  cancelCharge('change');hero.attack=hero.skillPose=hero.falcon=null;
  hero.poison=hero.slow=hero.mildSlow=0;
  hero.ailments={};
  run.shake=0;
}
// Las listas son privadas del campo activo. Conservar el orden de impactos y
// retirar referencias caducadas sin crear tres listas por paso de simulación.
function tickVisuals(list,dt,rise){
  let kept=0;
  for(const e of list){
    e.life-=dt;
    if(rise)e.y-=(e.vy||61)*dt;
    if(e.life>0)list[kept++]=e;
  }
  list.length=kept;
}
function update(dt) {
  elapsed += dt;
  if(resolved()&&!run.fieldCleared)clearFinalBattle();
  moveHero(dt);
  follow(dt);
  soundscape.update();
  if (run.toast>0 && (run.toast-=dt)<=0) $('toast').hidden = true;
  if(zone==='town'){
    updateSquare(dt);
    setText('soulCount',profile.soul);
    setText('zenyCount',profile.zeny);
    setText('district',districtAt(townMap,hero.x,hero.y));
    return;
  }
  run.time += dt;
  if(hero.traits.refreshAt<=run.time)refreshMovementTraits();
  updateDrops();
  if(run.portal?.deadline!=null&&run.time>=run.portal.deadline&&hero.hp>0){useWarp();return}
  run.shake = Math.max(0,run.shake-dt);
  hero.invincible = Math.max(0,hero.invincible-dt);
  updateAilments();
  if(hero.stats.traits?.pipe&&run.time-(hero.traits.lastHit||0)>=5)hero.sp+=hero.stats.regen*dt*hero.stats.traits.pipe/100;
  hero.sp = Math.min(hero.maxSp,hero.sp+hero.stats.regen*dt);
  tickPoisonHero(dt);
  run.regen -= dt;
  if (run.regen<=0) {
    run.regen += 5;
    if(!berserk()&&!afflicted('bleed'))hero.hp = Math.min(hero.maxHp,hero.hp+hero.stats.recovery);
  }
  tickVisuals(effects,dt,false);
  tickVisuals(numbers,dt,true);
  if(resolved()){
    checkTreasure();
    return;
  }
  tickAdventure(dt);
  checkTreasure();
  if(dialog) return;
  moveEnemies(dt);
  updateMarks(dt);
  if (hero.hp <= 0) return finish(false);
  autoAttack(dt);
  if(!resolved())tickGear(dt);
  let alive=0;
  for(const mob of enemies)if(mob.hp>0)enemies[alive++]=mob;
  enemies.length=alive;
  if(resolved())return clearFinalBattle();
  soundscape.score(dt);
  progress();
}

function spriteSource(extra){
  return extra===5?images.geffen:extra===4?images.desierto:extra===3?images.regional:extra===2?images.advanced:extra?images.field:images.sprites;
}
function spriteAtlas(name,look){
  if(name==='eclipse'&&eclipseAtlas)return eclipseAtlas;
  if(jobs[name])return avatarAtlases[(look||appearanceOf(name)).sex];
  if(name==='stylist')return avatarAtlases.m;
  if(monsters[name]?.native)return visitorFrames;
  if(geffenFrames.clips[name])return geffenFrames;
  if(desertFrames.clips[name])return desertFrames;
  return regionalFrames.clips[name]?regionalFrames:advancedFrames.clips[name]?advancedFrames:atlasFrames;
}
function drawCloak(context,pose,x,y,scale,id){
  const [index,dx,dy]=pose,[sx,sy,w,h]=workshopFrames.boxes[index];
  const size=id==='fairywings' ? .77 : 1;
  context.drawImage(images.workshop,sx,sy,w,h,Math.round((x+dx+w*(1-size)/2)*scale),
    Math.round((y+dy+h*(1-size)/2)*scale),Math.round(w*scale*size),Math.round(h*scale*size));
}
function drawBackItem(context,id,name,suffix,action,frame,x,y,scale){
  const track=id&&workshopFrames.cloaks[id]?.[(name==='hyper'?'super':name)+suffix]?.[action];
  const pose=track&&workshopFrames.poses[track[frame]??track[0]];
  if(pose)drawCloak(context,pose,x,y,scale,id);
}
function sprite(context, name, clip, tick, x, y, scale = 1, mirror = false, preview = null) {
  const look=jobs[name] ? (preview===false?defaultLook:preview?.look||appearanceOf(name)) : null;
  const atlas=spriteAtlas(name,look),sheet=atlas.clips[name];
  const frames = sheet[clip];
  const frame = Math.floor(tick)%frames.length;
  const [index,dx,dy,action,anchorX,anchorY,weapon] = frames[frame];
  const [sx,sy,w,h,extra] = atlas.boxes[index];
  context.imageSmoothingEnabled = false;
  context.save();
  context.translate(Math.round(x),Math.round(y));
  if (mirror) context.scale(-1,1);
  const suffix=atlas===avatarAtlases.f?'_f':'';
  const gear=action!==undefined&&jobs[name]&&preview!==false&&!preview?.hideGear ? activeGear(profile,name) : null;
  const cloak=gear&&(preview?.cloak||profile.gear[gear.cloak]?.id);
  const mid=gear&&profile.gear[gear.headMid]?.id;
  const wings=!preview?.cloak&&equipment[mid]?.wings?mid:null;
  const backFacing=action%8>=3&&action%8<=5;
  if(!backFacing){
    if(wings)drawBackItem(context,wings,name,suffix,action,frame,anchorX,anchorY,scale);
    if(cloak)drawBackItem(context,cloak,name,suffix,action,frame,anchorX,anchorY,scale);
  }
  if(atlas.heads){
    if(weapon&&backFacing)drawSalonTile(context,weapon,0,0,scale);
    drawSalonTile(context,frames[frame],0,0,scale);
    if(action!==undefined){
      const head=atlas.heads[look.hair][action];
      drawSalonTile(context,head[frame]||head[0],anchorX,anchorY,scale);
    }
    if(weapon&&!backFacing)drawSalonTile(context,weapon,0,0,scale);
  }else context.drawImage(atlas.sheet||spriteSource(extra),sx,sy,w,h,Math.round(dx*scale),Math.round(dy*scale),
    Math.round(w*scale),Math.round(h*scale));
  if(backFacing){
    if(cloak)drawBackItem(context,cloak,name,suffix,action,frame,anchorX,anchorY,scale);
    if(wings)drawBackItem(context,wings,name,suffix,action,frame,anchorX,anchorY,scale);
  }
  if(gear)for(const place of headPlaces){
    const head=preview?.head?(equipment[preview.head].place===place?preview.head:null):profile.gear[gear[place]]?.id;
    if(!head||equipment[head]?.wings)continue;
    const hat=atlasFrames.headgear[head]?.[action]?.[frame];
    const custom=head&&workshopFrames.hats[head+suffix];
    if(custom){
      const [i,dx,dy]=custom[action]?.[frame]||custom[action]?.[0]||custom[action%8][0];
      const [sx,sy,w,h]=workshopFrames.boxes[i];
      context.drawImage(images.workshop,sx,sy,w,h,Math.round((anchorX+dx)*scale),Math.round((anchorY+dy)*scale),Math.round(w*scale),Math.round(h*scale));
    }else if (hat) {
      const [left,width,height,ox,oy,flip] = hat;
      context.save();
      context.translate(Math.round((anchorX+ox)*scale),Math.round((anchorY+oy)*scale));
      if (flip) context.scale(-1,1);
      context.drawImage(images.headgear,left,0,width,height,-Math.floor(width*scale/2),
        -Math.floor(height*scale/2),Math.round(width*scale),Math.round(height*scale));
      context.restore();
    }
  }
  context.restore();
}

function updateCharacter() {
  const job = jobs[hero.job];
  $('job').textContent = hero.job==='hyper'?'Exp. Super Novice':job.name;
  $('level').textContent='CL '+characterLevel(profile,hero.job);
  $('job').title=careerText(profile,hero.job);
  const face = $('face').getContext('2d');
  face.clearRect(0,0,70,70);
  // Alinear el rostro con el ancla de su cuerpo, incluidas las profesiones más altas.
  const [,,,,ax,ay]=spriteAtlas(hero.job).clips[hero.job].idle7[0];
  const zoom=1.65;
  sprite(face,hero.job,'idle7',0,35-ax*zoom,35-(ay-11)*zoom,zoom);
  $('skills').innerHTML = skillHUD();
  $('statCorner').hidden=zone!=='field'||!Object.values(hero.powers).some(n=>n<99&&statCost(n)<=hero.points);
  setText('statPoints',hero.points);
  if(zone==='town')guildReady=archiveReady(profile.passport.archive)||missionIds.some(id=>questState(profile,id).ready)||activeOrders(profile).some(o=>o.ready);
}

function setText(id,value) {
  const node = $(id);
  if (node.textContent !== String(value)) node.textContent = value;
}
function gaugeWidth(bar,value){
  if(bar._lastPercent===value)return;
  bar._lastPercent=value;
  bar.style.width=value+'%';
}
function gauge(id,text,value,max) {
  if (!Number.isFinite(max)) {
    gaugeWidth($(id),100);
    setText(text,'MAX');
    return;
  }
  gaugeWidth($(id),clamp(100*value/max,0,100));
  setText(text,Math.floor(value)+' / '+max);
}
function setHidden(id,hidden){
  const node=$(id);
  if(node.hidden!==hidden)node.hidden=hidden;
}
function updateHUD() {
  setText('baseLabel','Base '+hero.level);
  setText('jobLabel','Job '+hero.jobLevel+'/'+jobLimit(hero.job));
  gauge('hp','hpText',hero.hp,hero.maxHp);
  gauge('sp','spText',hero.sp,hero.maxSp);
  gauge('xp','xpText',hero.xp,baseCost(hero.level));
  gauge('jobXp','jobText',hero.jobXp,jobCost(hero.job,hero.jobLevel));
  const town=zone==='town',money=town?profile:run.loot;
  setText('lootScope',town?'Saldo':'Ganado');
  setText('soulCount',money.soul);
  setText('zenyCount',money.zeny);
  if(town)return setText('district',districtAt(townMap,hero.x,hero.y));
  setText('time',formatTime(Math.floor((objectiveMode()?run.time:sectorTime())+1e-7)));
  travelHUD();
  const complete=resolved(),ready=complete||!!run.portal;
  setHidden('warp',!ready);
  setHidden('nextCycle',run.cycleReady==null);
  if(run.cycleReady!=null)setText('nextCycle','Continuar · Ciclo '+(run.cycle+1));
  if(ready){
    const hint=(complete?'Ver resumen':'Viajar')+' ('+settings.label('KeyR')+')';
    setText('warp',complete?hint:'Warp listo · '+hint);
    if($('warp').title!==hint)$('warp').title=hint;
  }
  $('goal').classList.toggle('warpReady',ready);
  setText('kills',run.kills);
  const next = sectorLength();
  const upcoming = run.sector===run.bosses.length-1?'MVP':'Guardián';
  const title = complete?'Ruta completada · Recoge el botín':objectiveMode()&&!run.boss?objectiveText():run.portal ? 'Viaje automático en '+Math.ceil(Math.max(0,run.portal.deadline-run.time))+' s' : run.boss ? monsters[run.boss.kind].name+' · '+propertyName(run.boss.kind) :
    upcoming+' en '+formatTime(Math.max(0,Math.ceil(next-sectorTime())));
  setText('goal',run.branch?.awake?branchTitle(run.branch):title+(run.boss?.style?.phases?' · '+run.boss.style.phases[run.boss.phase-1]:run.boss?.phase===1?' · I / II':run.boss?.phase===2?' · II / II':''));
  showAilments();
  setText('regionName',(journeys[run.format]?.short||journeys[run.format]?.title||regions[run.route].origin)+(run.cycle>1?' · C'+run.cycle:''));
  setText('sectorName',run.activeEvent?.outside?'Refugio oculto':currentSector().name);
  setText('sectorStep',run.format==='tower'?'P'+run.floor:run.courts?'MVP '+(run.guildKills||0):(run.sector+1)+'/'+run.bosses.length);
  setText('chestCount','☠ '+(run.threat?.tier??threatLevel())+' · ◆ '+run.chests.length);
  setHidden('bossBar',!run.boss);
  if (run.boss) {
    const bar=$('bossBar'),boss=run.boss;
    const phase=boss.style?.phases?'royal':String(boss.phase||'');
    if(bar.dataset.phase!==phase)bar.dataset.phase=phase;
    gaugeWidth(bar.firstElementChild,100*boss.hp/boss.maxHp);
    setHidden('bossReserve',!boss.phase||phase==='royal');
  }
  updateSkillHUD();
}


function resize() {
  if (!hero) return;
  view.ratio = Math.min(2,window.devicePixelRatio || 1);
  const width=Math.round(innerWidth*view.ratio),height=Math.round(innerHeight*view.ratio);
  if(scene.width!==width)scene.width=width;
  if(scene.height!==height)scene.height=height;
  const town = zone === 'town';
  const scale = Math.max(innerWidth/1310,innerHeight/862);
  view.scale = town ? scale : Math.max(.55, innerWidth/1860,innerHeight/1100,Math.min(innerHeight/890,innerWidth/1380));
  view.w = innerWidth/view.scale;
  view.h = innerHeight/view.scale;
  follow(1);
}
function follow(dt) {
  const town = zone === 'town';
  const terrain = town ? images[townMap.image] : arena;
  const centerY = hero.y-(town?74:35);
  const left = clamp(hero.x-view.w/2,0,terrain.width-view.w);
  const top = clamp(centerY-view.h/2,0,terrain.height-view.h);
  const weight = 1-Math.exp(-dt*10);
  view.x += (left-view.x)*weight;
  view.y += (top-view.y)*weight;
}

function ellipse(x,y,rx,ry,color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x,y,rx,ry,0,0,TAU);
  ctx.fill();
}
// Una sola textura para ambas elipses de cada sombra.
let shadowSheet;
function shadow(x,y,r) {
  if(!shadowSheet){
    const sheet=shadowSheet=document.createElement('canvas');
    sheet.width=288;sheet.height=100;
    const g=sheet.getContext('2d');
    for(const [rx,ry,color] of [[144,144*.34,'#24193744'],[144*.72,144*.23,'#271e3429']]){
      g.fillStyle=color;
      g.beginPath();g.ellipse(144,50,rx,ry,0,0,TAU);g.fill();
    }
  }
  const h=r*50/144;
  ctx.drawImage(shadowSheet,x-r,y-h,2*r,2*h);
}
function label(value,x,y,size,color='#fff') {
  ctx.font = 'bold '+size+'px "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.lineJoin = 'round';
  ctx.lineWidth = 3.8;
  ctx.strokeStyle = '#112039de';
  ctx.strokeText(value,x,y);
  ctx.fillStyle = color;
  ctx.fillText(value,x,y);
}
const rays=Array.from({length:8},(_,i)=>{
  const a=Math.PI/4*i,k=i%2?.24:1;
  return {x:Math.sin(a)*k,y:-Math.cos(a)*k};
});
function spark(x,y,size,color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x,y-size);
  for (let i=1;i<8;i++) {
    ctx.lineTo(x+size*rays[i].x,y+size*rays[i].y);
  }
  ctx.closePath();
  ctx.fill();
}
function drawFountain([cx,cy]){
  ctx.save();
  ctx.translate(cx-816,cy-403);
  // Animación del agua sobre la fuente de la plaza.
  for (let i=0;i<6;i++) {
    const angle = i*TAU/6;
    const dx = Math.cos(angle), dy = Math.sin(angle);
    for (let j=0;j<17;j++) {
      const t = (elapsed*1.2 + j*.061 + i*.17)%1;
      const x = 816 + dx*(50 + t*49);
      const y = 356 + dy*(31 + t*28) - 44*Math.sin(t*Math.PI) + 15*t;
      ellipse(x,y,2.4,2.6,'#defaffac');
    }
    const wave = (elapsed*1.4+i*.4)%1;
    ctx.strokeStyle = 'rgba(226,251,255,'+(.95-wave)+')';
    ctx.beginPath();
    ctx.ellipse(816+dx*99,372+dy*59,18*wave,8*wave,0,0,TAU);
    ctx.stroke();
  }
  for (let i=0;i<24;i++) {
    const rad = 80 + (i*17)%57;
    const wave = Math.sin(elapsed*3.1+i*2.7);
    if (wave > 0) spark(816+Math.cos(i*46)*rad,368+Math.sin(i*46)*rad*.62,7*wave,'#fff');
  }
  ctx.restore();
}
function drawTown(){
  if(townMap.fountain)drawFountain(townMap.fountain);
  drawResidents();
  for (let i=0;i<32;i++) {
    const x = (193*i+elapsed*18)%townMap.width;
    const y = (302*i+elapsed*31+Math.cos(i+elapsed)*11)%townMap.height;
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(elapsed*1.4+i);
    ellipse(0,0,2+Math.sin(i+elapsed),5,'#fff1dfb3');
    ctx.restore();
  }
}
function drawHero() {
  if(zone==='field'&&fieldAvatar?.job!==hero.job)prepareFieldAvatar(hero.job);
  const {x,y}=hero,attack=hero.skillPose||hero.attack;
  if (zone === 'town') {
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#ffffe6dc';
    ctx.beginPath();
    ctx.ellipse(x,y,29,10,0,0,TAU);
    ctx.stroke();
  }
  shadow(x,y,zone==='town' ? 20 : 21);
  if(zone==='field'){
    if(hero.buffs?.al_pneuma>run.time)drawPneuma();
    drawMonkOrbs(false);
  }
  const clips=spriteAtlas(hero.job).clips[hero.job];
  let clip = hero.moving ? 'walk' : 'idle';
  let tick = hero.moving ? hero.step : 0;
  let face = hero.face;
  const hurt=zone==='field'&&hero.hurtUntil>run.time;
  if(hurt){
    clip='hurt';tick=0;
  }else if (hero.cast) {
    clip = 'cast';
    tick = Math.floor(clamp(1-hero.cast.left/hero.cast.max,0,1)*5);
  } else if (attack) {
    face = attack.face;
    const weapon = hero.stats.weaponType;
    clip = weapon==='fist' ? 'cast' : clips[weapon+face] ? weapon : 'attack';
    const count = clips[clip+face].length;
    tick = Math.min(count-1,attack.age*count/Math.min(.284,hero.stats.interval));
  }
  ctx.save();
  if (!hurt && hero.invincible > 0 && Math.floor(hero.invincible*14)%2) ctx.globalAlpha = .58;
  if(!hurt&&hero.poison>0)isolatedSprite(192,192,g=>sprite(g,hero.job,clip+face,tick,96,142),x-96,y-142,192,192);
  else sprite(ctx,hero.job,clip + face,tick,x,y,zone==='town' ? 1.21*townMap.scale : 1);
  ctx.restore();
  if(zone==='field')drawMonkOrbs(true);
  if (zone === 'town') {
    const top=y-(profile.loadouts[hero.job].head?131:111)+Math.cos(elapsed*3)*3;
    ctx.drawImage(images.ico_location,x-9,top,18,18);
  } else {
    if (hero.cast) {
      const {skill,left} = hero.cast;
      label(skill.name,x,y-101,16,'#fffaac');
      ctx.fillStyle = '#132543';
      ctx.fillRect(x-49,y-94,98,9);
      ctx.fillStyle = '#8bd9ff';
      ctx.fillRect(x-47,y-92,94*clamp(1-left/hero.cast.max,0,1),5);
    }
    ctx.fillStyle = '#17223d';
    ctx.fillRect(x-29,y+19,58,7);
    ctx.fillStyle = hero.hp > hero.maxHp*.3 ? '#8de75e' : '#ff6960';
    ctx.fillRect(x-27,y+21,54*hero.hp/hero.maxHp,3);
  }
}
function drawEffect(e) {
  const t = 1-e.life/e.max;
  ctx.save();
  ctx.globalAlpha = Math.min(1,(1-t)*2);
  ctx.lineCap = 'round';
  if (drawSpell(e,t)) {ctx.restore();return;}
  if (e.type === 'slash') {
    ctx.translate(e.x,e.y);
    ctx.rotate(e.angle);
    const arc = -.99*e.half + t*e.half*2;
    for (let i=0;i<12;i++) {
      ctx.lineWidth = 1+i*.94;
      ctx.strokeStyle = 'rgba(255,249,189,'+(.05+i*.069)+')';
      ctx.beginPath();
      const angle = arc - e.half*(11-i)*.125;
      ctx.arc(0,0,e.radius*.85,angle-e.half*.15,angle);
      ctx.stroke();
    }
    spark(Math.cos(arc)*e.radius*.85,Math.sin(arc)*e.radius*.85,14,'white');
  } else if (e.type === 'note') {
    ctx.translate(e.x+(e.tx-e.x)*t,e.y+(e.ty-e.y)*t-18*Math.sin(Math.PI*t));
    ctx.font='bold 22px sans-serif';
    ctx.strokeStyle='#372954';ctx.lineWidth=3;ctx.strokeText('♫',-9,5);
    ctx.fillStyle='#ffefa0';ctx.fillText('♫',-9,5);
  } else if (e.type === 'arrow') {
    const dx = (e.target?.x??e.tx)-e.x, dy = (e.target ? e.target.y-25 : e.ty)-e.y;
    ctx.translate(e.x+dx*t,e.y+dy*t);
    drawArrow(0,0,Math.atan2(dy,dx));
  } else if (e.type === 'ring' || e.type === 'fire') {
    const fire = e.type === 'fire';
    ctx.translate(e.x,e.y);
    if (fire) {
      const glow = ctx.createRadialGradient(0,0,0,0,0,e.radius);
      glow.addColorStop(0,'#fffbc6d9');
      glow.addColorStop(.55,'#ff96117d');
      glow.addColorStop(1,'#ff451600');
      ellipse(0,0,e.radius,e.radius,glow);
      for (let i=0; i<12; i++) {
        const radius = t*e.radius*.88;
        spark(Math.cos(i*2.4)*radius,Math.sin(i*2.4)*radius-23,18,'#ffec73');
      }
    }
    ctx.lineWidth = 8*(1-t)+1;
    ctx.strokeStyle = e.color || '#ffc361';
    ctx.beginPath();
    ctx.arc(0,0,e.radius*Math.sqrt(t),0,TAU);
    ctx.stroke();
  } else if (e.type === 'spores') {
    for (let i=0;i<20;i++) {
      const r = e.radius*(i%5+1)/5;
      ellipse(e.x+Math.cos(i*2.4)*r,e.y+Math.sin(i*2.4)*r-50*t,7,9,'#df92ff');
    }
  } else if(e.type==='defeat'){
    const [id,dx,dy]=e.poses[Math.min(e.poses.length-1,Math.floor(e.poses.length*t))];
    if(e.visitor){
      const [sx,sy,w,h]=visitorFrames.boxes[id];
      ctx.drawImage(images.encounters,sx,sy,w,h,e.x+dx*e.scale,e.y+dy*e.scale,w*e.scale,h*e.scale);
      ctx.restore();return;
    }
    const [x,y,w,h]=falls.boxes[id];
    const atlas=e.eclipse&&eclipseFalls?eclipseFalls:run.fallAtlas;
    const pos=atlas?.boxes.get(id);
    ctx.drawImage(pos?atlas.sheet:fallSheet(id),pos?pos[0]:x,pos?pos[1]:y,w,h,
      e.x+dx*e.scale,e.y+dy*e.scale,w*e.scale,h*e.scale);
  } else if (e.type === 'level') {
    ctx.drawImage(images.angel,e.x-48,e.y-172-60*t,96,79);
    for (let i=0;i<15;i++) spark(e.x+Math.sin(i*3.5)*60,e.y-140*t-(i*23)%61,10,'#ffef87');
  }
  ctx.restore();
}
function drawField() {
  drawDuel();
  if(run.boss)auraRing(run.boss);
  drawChests();
  drawBranch();
  drawPortal();
  drawThreats();
  drawSkillEffects();
  drawWindup();
  for(const e of effects)if(e.type==='defeat'||e.type==='holyRay')drawEffect(e);
  // Mantener los márgenes anteriores y el desempate estable por orden de aparición.
  const order=run.drawOrder??=[],right=view.x+view.w,bottom=view.y+view.h;
  order.length=0;
  for(const m of enemies){
    if(m.x>=view.x-130 && m.x<=right+130 && m.y>=view.y-80 && m.y<=bottom+200)order.push(m);
  }
  order.push(hero);
  for(const t of run.canopies||[]){
    if(t.left<=right && t.top<=bottom && t.left+t.width>=view.x && t.top+t.height>=view.y)order.push(t);
  }
  order.sort((a,b)=>a.y-b.y);
  run.tintBuilt=false;
  for (const actor of order) {
    if (actor === hero) drawHero();
    else if(actor.cut){
      const {left,top,width,height}=actor;
      const covers=p=>p.y<=actor.y&&p.y>=top-4&&p.y<=top+height+86&&p.x>left-14&&p.x<left+width+14;
      ctx.globalAlpha=covers(hero)?.34:enemies.some(covers)?.58:1;
      paintObject(ctx,actor,left,top,width,height);
      ctx.globalAlpha=1;
    }else if(actor.sheet){
      const {left,top,sheet,x,y}=actor;
      const cover=hero.y<=y && y-hero.y<283*arena.zoom && Math.abs(x-hero.x)<140*arena.zoom;
      const target=!cover && enemies.some(m=>m.y<=y && y-m.y<240*arena.zoom && Math.abs(m.x-x)<105*arena.zoom);
      ctx.globalAlpha=cover||target ? .5 : 1;
      ctx.drawImage(sheet,left,top,actor.width,actor.height);
      ctx.globalAlpha=1;
    }else drawEnemy(actor);
  }
  if(run.landscape)drawCrossing(ctx,images.riberas,run.landscape.bridge,true,arenaScale);
  for(const e of effects)if(e.type!=='defeat'&&e.type!=='holyRay')drawEffect(e);
  drawDrops();
  if(run.director)drawRoleOutlines();
  drawEvents();
  let shown=0;
  for(let i=numbers.length-1;i>=0;i--){
    const n=numbers[i];
    if(typeof n.text==='number' && (!radio.numbers || ++shown>24))continue;
    ctx.globalAlpha = Math.min(1,n.life*4);
    drawNumber(n);
  }
  ctx.globalAlpha = 1;
}
function miniMap() {
  const town = zone === 'town';
  const size = map.canvas.width;
  const [mx,my]=town?cityRadar(size):[size/2,size/2];
  if(!town)drawRadar(fieldImage(),size);
  map.save();
  map.translate(mx,my);
  map.rotate(hero.face * Math.PI / 4);
  map.beginPath();
  map.moveTo(0,13);
  map.lineTo(-10,-10);
  map.lineTo(0,-6);
  map.lineTo(10,-10);
  map.closePath();
  map.lineWidth = 5;
  map.strokeStyle = '#1e2d53';
  map.stroke();
  map.fillStyle = '#73f8ff';
  map.fill();
  map.restore();
}
function draw() {
  const scale = view.scale*view.ratio;
  const shake = radio.shake ? run.shake * 23 : 0;
  ctx.setTransform(scale,0,0,scale,Math.round(-view.x*scale+shake*Math.sin(elapsed*134)),Math.round(-view.y*scale+shake*Math.cos(elapsed*112)));
  ctx.imageSmoothingEnabled = true;
  if(zone==='town')ctx.drawImage(images[townMap.image],0,0);
  else if(run.tiles)drawFloor();
  else ctx.drawImage(fieldImage(),0,0,arena.width,arena.height);
  ctx.imageSmoothingEnabled = false;
  if (zone === 'town') {
    drawTown();
  } else drawField();
  if(joy && (zone!=='town'||joy.dragging)){
    ctx.setTransform(view.ratio,0,0,view.ratio,0,0);
    const ratio = Math.min(1,35/(Math.hypot(joy.dx,joy.dy)||1));
    ellipse(joy.x,joy.y,45,45,'#10243a70');
    ellipse(joy.x+joy.dx*ratio,joy.y+joy.dy*ratio,20,20,'#f4faffce');
  }
  if(radio.map)miniMap();
}

let clockStep=gameClock();
document.addEventListener('visibilitychange',()=>{clockStep=gameClock();keys.clear()});
function animate(now) {
  if(dialog==='guild'&&guildTab==='orders')tickBoard();
  if(clockStep(now,dialog||document.hidden,dt=>{update(dt);return !dialog},settings.fps)){
    draw();
    if(zone==='field')updateHUD();
  }
  requestAnimationFrame(animate);
}
async function init() {
  const files = ['cross1.png','glow01.png','star01.png','shield_boomerang.png','encounters.png','branch.png','bloody.png','butterfly.png','falls.png','freeze.png','ico_location.png','ico_destination.png','icon_list_npc.png','terrain.png','riberas.png','water000.jpg','regional.png','advanced.png','sprites.png',townMap.file,'campo.webp','angel.png','anvil.png','payon.webp','cast.png','conjuros.png','flecha.png','headgear.png','workshop.png','salon.png','salon2.png','field.png','icicle.png','ice.png','bolt.png'];
  const icons=['card','oca','mystic','zenybag','kafraCoin',...Object.values(fieldItems).flatMap(g=>g.icons),...townServices.map(n=>n.icon).filter(Boolean),...Object.keys(supplies),...Object.keys(pickups),...Object.keys(equipment).map(id=>gearIcon({id}))];
  files.push(...icons.map(id=>id+'.png'));
  const pending=[...new Set(files)];
  async function loadImages(){
    while(pending.length){
      const file=pending.shift();
      for(let attempt=0;attempt<3;attempt++){
        const img=new Image();
        img.src='assets/'+file;
        try{
          await img.decode();
          images[file.split('.')[0]]=img;
          break;
        }catch(cause){
          if(attempt===2)throw new Error('No se pudo abrir assets/'+file,{cause});
          await new Promise(resolve=>setTimeout(resolve,200*(attempt+1)));
        }
      }
    }
  }
  await Promise.all(Array.from({length:4},loadImages));
  visitorFrames.sheet=images.encounters;
  prepareEclipse();
  prepareCastFrames();
  ready = true;
  if(persistent)saveInventory();
  radio.mount();
  hudBars.mount();
  mountMenuTips();
  $('saveWarning').hidden=persistent;
  updateSound();
  start('town');
  sprite($('mobIcon').getContext('2d'),'poring','idle',0,18,30,.96);
  for(const id of ['ring','acolyte','novice','merchant'])encounterTile(id);
  window.setInterval(autosave,5000);
  accounts.welcome();
  $('loading').hidden = true;
  window.addEventListener('resize',resize);
  requestAnimationFrame(animate);
}
init().catch(error => {
  console.error(error);
  $('loading').textContent = 'No se pudo iniciar. '+error.message+'. Recarga la página para volver a intentarlo.';
});
