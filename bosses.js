'use strict';

// Un turno puede contener una secuencia corta. Se vuelve a apuntar solo al comenzar
// el aviso de cada golpe. La recuperación empieza después del último impacto.
const bossStyles={
  marina:{move:'orbit',scale:1.94,radius:33,escort:'plankton',first:['ripples','coldVolley'],second:[['splash','ripples'],'coldVolley']},
  kukre:{move:'flank',scale:2.16,radius:30,escort:'marina',first:['zigHop','nip'],second:[['interceptHop','rebound'],'splash']},
  farmiliar:{move:'orbit',scale:2.05,radius:31,escort:'skeleton',first:['dive','nip'],second:[['dive','gust'],'windFan']},
  eggyra:{move:'zigzag',scale:1.65,radius:35,escort:'drainliar',first:['mirage','blink'],second:[['ambush','mirage'],'windFan']},
  vadon:{move:'pursue',scale:1.88,radius:35,escort:'kukre',first:['shieldBash','ripples'],second:[['shieldRush','ripples'],'shieldBash']},
  cornutus:{move:'stalk',scale:1.76,radius:39,escort:'vadon',first:['ripples','hammerArc'],second:[['shieldRush','hammerArc'],'coldVolley']},
  merman:{move:'pursue',scale:1.55,radius:45,escort:'marse',phases:['Marea','Corriente','Abismo'],
    first:['ripples','shieldRush'],second:[['coldVolley','shieldRush'],'splash'],third:[['coldVolley','splash'],['shieldRush','ripples']]},
  skeleton:{move:'stalk',scale:1.64,radius:34,escort:'farmiliar',first:['shieldBash','hammerArc'],second:[['shieldRush','hammerArc'],'shieldBash']},
  skel_soldier:{move:'pursue',scale:1.58,radius:37,escort:'skel_archer',first:['armorCut','shieldRush'],second:[['armorCut','shieldRush'],'hammerArc']},
  nine_tail:{move:'zigzag',scale:1.44,radius:40,escort:'munak',phases:['Acecho','Espejismo','Nueve colas'],
    first:['predator','tusk'],second:[['ambush','fanSlash'],'mirage'],third:[['mirage','predator'],['ambush','fanSlash']]},
  kobold_leader:{move:'stalk',scale:1.52,radius:38,escort:'kobold_1',formation:true,
    first:[['ranks','shieldRush'],'hammerArc'],second:[['ranks','shieldRush','hammerArc'],'hammerArc']},
  high_orc:{move:'pursue',scale:1.63,radius:39,
    first:[['shieldBash','shieldRush'],'riposte'],second:[['shieldBash','shieldRush','riposte'],'shieldRush']},
  ork_hero:{move:'stalk',scale:1.46,radius:44,
    first:[['armorCut','earthCross','heroLeap'],'shieldRush'],second:[['armorCut','earthCross','shieldRush'],'heroLeap']},
  orc_lord:{move:'pursue',scale:1.57,radius:54,escort:'ork_warrior',formation:true,
    phases:['Falla sísmica','Batallón','Última orden'],
    first:[['faults','shieldBreak'],'hammerArc'],
    second:[['battalion','coldVolley'],'shieldBreak'],
    third:[['earthCross','shieldRush','sideVolley'],['shieldBreak','sideVolley']]},
  mastering:{move:'hop',scale:1.5,radius:36,escort:'poring',
    first:[['court','feast','feastJump'],'bounce'],second:[['court','feast','feastJump'],['bounce','rebound'],'ripples']},
  toad:{move:'hop',scale:1.36,radius:35,escort:'roda_frog',
    first:[['toxicBanks','frogLeap'],'tongue'],second:[['toxicBanks','frogLeap','ripples'],'splash']},
  eclipse:{move:'zigzag',scale:1.98,radius:32,escort:'lunatic',
    first:[['zigHop','zigHop','interceptHop'],'nip'],second:[['zigHop','zigHop','interceptHop'],['blink','nip']]},
  dragon_fly:{move:'orbit',scale:2.2,radius:26,escort:'hornet',
    first:[['swarmLines','dive'],'gust'],second:[['swarmLines','dive'],'windFan','gale','buzz']},
  angeling:{move:'orbit',scale:1.66,radius:40,escort:'poring',
    first:[['halo','holyCross'],'grace','judgment'],second:[['halo','holyCross'],'judgment','grace']},
  deviling:{move:'flank',scale:1.62,radius:41,escort:'poporing',
    first:[['darkBanks','spiral'],'hex'],second:[['darkBanks','spiral'],'eclipseRing','shadowBolt']},
  king:{move:'hop',scale:.54,radius:49,escort:'poring',phases:['Rebote real','Banquete real','Furia real'],
    first:[['bounce','royalWave'],['bounce','court'],['bounce','jellyFan']],
    second:[['bounce','pincer','feast','feastJump'],['bounce','jellyFan']],
    third:[['bounce','rebound','royalSlam'],['bounce','royalWave'],['bounce','sticky']]},
  vagabond_wolf:{move:'stalk',scale:1.46,radius:37,escort:'wolf',
    first:[['howl','alphaRush'],'tusk'],second:[['howl','alphaRush','tusk'],'returnRush']},
  choco:{move:'flank',scale:1.98,radius:31,escort:'yoyo',
    first:[['pitcher','fireball','sideHop'],'stone'],second:[['pitcher','fireball','sideHop'],'barrage']},
  cat_o_nine_tail:{move:'zigzag',scale:1.13,radius:39,
    first:[['ambush','guided','mammonite'],'fanSlash'],
    second:[['ambush','blink','guided','mammonite'],'mirage']},
  desert_wolf:{move:'stalk',scale:1.53,radius:37,
    first:[['predator','sandCone','rebound'],'nip'],second:[['predator','sandCone','predator'],'tusk']},
  maya:{move:'stalk',scale:.83,radius:47,escort:'andre',
    first:[['colony','mandibles'],'queenWave'],second:[['colony','queenWave','mandibles'],'queenRush']},
  ancient_mummy:{move:'pursue',scale:1.28,radius:37,escort:'mummy',
    first:[['tomb','graveSlam'],'curseRing'],second:[['tomb','graveSlam','tremor'],'hammer']},
  scorpion_king:{move:'flank',scale:1.91,radius:38,escort:'scorpion',
    first:[['toxicBanks','stingers'],'stingRush'],second:[['stingers','toxicBanks','stingRush'],'stingers']},
  phreeoni:{move:'stalk',escort:'sand_man',scale:1.35,radius:55,phases:['Lengua voraz','Bajo la arena','Pozo de gravedad'],
    first:[['longTongue','crater'],'longTongue'],
    second:[['duneBanks','burrow','longTongue'],'crater'],
    third:['gravityWell',['crater','aftershock','desertHeal'],['burrow','longTongue']]},
  eddga:{move:'stalk',scale:1.18,radius:50,escort:'bigfoot',phases:['Garras','Demonstration','Furia del bosque'],
    first:[['claw','bearLeap'],'backhand'],
    second:[['fireBanks','hunt'],'bearLeap'],
    third:[['bearLeap','claw','fireBanks'],['fireBanks','hunt'],'magnumWave']}
};

// Solo para golpes intermedios. La pausa final conserva la exposición de fase.
function comboPause(mob,key){
  if(mob.kind==='king')return .22;
  if(mob.kind==='phreeoni'&&key==='burrow')return .85*challenge().rest;
  if(mob.kind==='orc_lord'&&key==='shieldBreak')return .8*challenge().rest;
  return .4;
}

// Distancias en unidades del mundo. El grosor de los pasillos es el ancho completo.
const bossArts={
  ranks:      {name:'Adrenaline Rush',shape:'ranks',cast:1.12},
  shieldRush: {name:'Carga de escudo',shape:'rush',cast:1.09,power:1.52,length:342,width:57},
  hammerArc:  {name:'Martillazo',shape:'arc',cast:1.16,power:1.56,r:173,degrees:115},
  shieldBash: {name:'Golpe de escudo',shape:'arc',cast:1.04,power:1.24,r:151,degrees:89},
  riposte:    {name:'Contraataque',shape:'arc',cast:1.08,power:1.62,r:164,degrees:114},
  armorCut:   {name:'Break Armor',shape:'arc',cast:1.2,power:1.64,r:184,degrees:108,status:'fracture'},
  earthCross: {name:'Cruz sísmica',shape:'cross',cast:1.31,power:1.52,length:440,width:51,element:'earth'},
  heroLeap:   {name:'Salto del héroe',shape:'jump',cast:1.2,power:1.5,r:69,status:'agility'},
  faults:     {name:'Fallas de tierra',shape:'formation',cast:1.36,power:1.49,length:429,width:49,element:'earth'},
  shieldBreak:{name:'Break Shield',shape:'arc',cast:1.23,power:1.61,r:190,degrees:112,status:'shieldBreak'},
  battalion:  {name:'Formar filas',shape:'ranks',cast:1.15},
  coldVolley: {name:'Cold Bolt',shape:'trail',cast:1.23,power:1.39,r:46,magic:true,element:'water'},
  sideVolley: {name:'Descarga lateral',shape:'formation',cast:1.24,power:1.45,length:416,width:43},
  bowShot:    {name:'Flecha',shape:'fan',count:1,speed:312,cast:.6,power:.93},
  bowRain:    {name:'Lluvia de flechas',shape:'disc',cast:1.1,r:61.5,power:1.27},
  predator:  {name:'Salto depredador',shape:'jump',cast:1.13,power:1.44,r:60,predict:.4},
  sandCone:  {name:'Ráfaga de arena',shape:'arc',cast:1.08,power:1.29,r:168,degrees:96,status:'blind',element:'earth'},
  colony:    {name:'Llamado de la colonia',shape:'reinforce',cast:1.1},
  mandibles: {name:'Mandíbulas',shape:'arc',cast:1.18,power:1.56,r:168,degrees:118},
  queenWave: {name:'Pulso de la reina',shape:'wave',cast:1.2,power:1.43,r:224,width:27,element:'earth'},
  queenRush: {name:'Carga real',shape:'rush',cast:1.22,power:1.55,length:315,width:72},
  tomb:      {name:'Despertar de la tumba',shape:'reinforce',cast:1.17},
  graveSlam: {name:'Sello de la tumba',shape:'selfDisc',cast:1.26,power:1.63,r:101,element:'shadow'},
  curseRing: {name:'Maldición antigua',shape:'ring',cast:1.24,power:1.23,r:195,inner:91,status:'curse'},
  stingers:  {name:'Abanico de aguijones',shape:'fan',cast:1.13,power:1.32,count:5,speed:210,element:'poison',status:'poison'},
  stingRush: {name:'Aguijón real',shape:'rush',cast:1.14,power:1.54,length:329,width:54},
  longTongue:{name:'Lengua voraz',shape:'lane',cast:1.02,power:1.42,length:375,width:50,drain:5},
  crater:    {name:'Cráter',shape:'disc',cast:1.28,power:1.65,r:77,status:'fracture'},
  duneBanks: {name:'Arenas movedizas',shape:'banks',cast:1.25,power:.74,r:56,life:4,status:'slow',element:'earth'},
  burrow:    {name:'Emerger',shape:'blink',cast:1.2,power:1.45,r:68,element:'earth'},
  desertHeal:{name:'Regeneración · ¡Ataca!',shape:'channel',cast:2.8},
  gravityWell:{name:'Pozo de gravedad',shape:'gravity',cast:2.05,r:185,life:2.38,power:.52,magic:true,element:'earth'},
  howl:      {name:'Aullido de manada',shape:'howl',cast:1.05},
  alphaRush: {name:'Ataque alfa',shape:'rush',cast:1.18,power:1.53,length:328,width:59},
  pitcher:   {name:'Potion Pitcher',shape:'pitcher',cast:1.05},
  sideHop:   {name:'Salto lateral',shape:'jump',cast:.80,power:1.4,r:55,offset:48},
  guided:    {name:'Guided Attack',shape:'rush',cast:1.12,power:1.48,length:300,width:46},
  mammonite: {name:'Mammonite',shape:'arc',cast:1.23,power:1.76,r:151,degrees:102},
  bearLeap:  {name:'Salto del tigre',shape:'jump',cast:1.26,power:1.56,r:69},
  fireBanks: {name:'Demonstration',shape:'banks',cast:1.24,power:.95,r:56,life:4,element:'fire',magic:true},
  bounce:    {name:'Rebote',shape:'jump',cast:1.12,power:1.12,r:54},
  rebound:   {name:'Segundo bote',shape:'jump',cast:.94,power:1.05,r:43},
  splash:    {name:'Salto de agua',shape:'jump',cast:1.35,power:1.4,r:66,element:'water'},
  tongue:    {name:'Lengüetazo',shape:'lane',cast:.85,power:.95,length:275,width:48,drain:5},
  ripples:   {name:'Oleaje',shape:'wave',cast:1.16,power:1.12,r:212,width:25,element:'water',magic:true},
  blink:     {name:'Teletransporte',shape:'blink',cast:1.08,power:1.2,r:50},
  nip:       {name:'Mordisco',shape:'arc',cast:.86,power:1.2,r:123,degrees:80,drain:6},
  gust:      {name:'Ráfaga lateral',shape:'lane',cast:.92,power:1.12,length:370,width:54,element:'wind'},
  gale:      {name:'Vendaval',shape:'lane',cast:1.3,power:1.43,length:440,width:98,element:'wind'},
  dive:      {name:'Picado',shape:'rush',cast:.93,power:1.26,length:324,width:56},
  buzz:      {name:'Zumbido',shape:'ring',cast:1.15,power:.76,r:188,inner:94,status:'silence',magic:true,element:'wind'},
  halo:      {name:'Halo',shape:'ring',cast:1.24,power:1.36,r:224,inner:112,magic:true,element:'holy'},
  judgment:  {name:'Juicio',shape:'trail',cast:1.38,power:1.44,r:52,magic:true,element:'holy'},
  hex:       {name:'Maldición',shape:'disc',cast:1.26,power:.86,r:61,status:'curse',magic:true,element:'shadow'},
  shadowBolt:{name:'Almas oscuras',shape:'fan',cast:1.04,power:1.13,count:5,speed:228,element:'shadow',magic:true},
  eclipseRing:{name:'Penumbra',shape:'ring',cast:1.4,power:1.12,r:236,inner:100,status:'blind',element:'shadow',magic:true},
  court:     {name:'Corte real',shape:'summon',cast:1.05,count:3},
  pincer:    {name:'Dos flancos',shape:'summon',cast:1.05,count:3},
  feast:     {name:'Absorción',shape:'feast',cast:3.2},
  feastJump: {name:'Rebote cargado',shape:'jump',cast:1.24,power:1.4,r:62},
  frogLeap:  {name:'Salto de caza',shape:'jump',cast:1.17,power:1.5,r:62,predict:.42,element:'water'},
  toxicBanks:{name:'Orillas tóxicas',shape:'banks',cast:1.1,power:.7,r:49,life:3.5,status:'poison',element:'poison'},
  darkBanks: {name:'Umbrales oscuros',shape:'banks',cast:1.2,power:.85,r:57,life:3.8,element:'shadow',magic:true},
  zigHop:    {name:'Zigzag',shape:'jump',cast:.94,power:1.25,r:54,offset:37},
  interceptHop:{name:'Intercepción',shape:'jump',cast:1.14,power:1.58,r:66,predict:.46},
  swarmLines:{name:'Pasada en formación',shape:'formation',cast:1.24,power:1.4,length:480,width:43,element:'wind'},
  windFan:   {name:'Abanico de viento',shape:'fan',cast:1.12,power:1.15,count:5,speed:240,magic:true,element:'wind'},
  holyCross: {name:'Cruz de luz',shape:'cross',cast:1.18,power:1.48,length:430,width:60,magic:true,element:'holy'},
  grace:     {name:'Gracia de la escolta',shape:'healEscort',cast:1.65},
  spiral:    {name:'Espiral de sombras',shape:'fan',cast:1.25,power:1.22,count:7,speed:158,spin:.78,magic:true,element:'shadow'},
  royalSlam: {name:'Aplastamiento real',shape:'jump',cast:1.62,power:1.85,r:88,status:'stagger'},
  royalWave: {name:'Marea real',shape:'wave',cast:1.14,power:1.55,r:270,width:32,element:'water',magic:true},
  sticky:    {name:'Gelatina pegajosa',shape:'trail',cast:1.25,power:.74,r:42,life:3,status:'slow',element:'water'},
  puff:      {name:'Esporas',shape:'disc',cast:1.12,power:.88,r:56,status:'poison',element:'poison',magic:true},
  sporeTrail:{name:'Micelio',shape:'trail',cast:1.28,power:.78,r:44,life:3,status:'poison',element:'poison',magic:true},
  stone:     {name:'Pedrada',shape:'fan',cast:.58,power:1.1,count:1,speed:365},
  snare:     {name:'Trampa de lianas',shape:'disc',cast:1.1,power:.7,r:46,life:3,status:'slow'},
  barrage:   {name:'Pedrisco',shape:'fan',cast:.88,power:1.2,count:7,speed:295},
  embers:    {name:'Brasas',shape:'disc',cast:1.24,power:.92,r:59,life:2.9,magic:true,element:'fire'},
  fireRain:  {name:'Lluvia de fuego',shape:'trail',cast:1.36,power:1.35,r:56,magic:true,element:'fire'},
  rush:      {name:'Embestida',shape:'rush',cast:1.17,power:1.48,length:348,width:72},
  returnRush:{name:'Contracarga',shape:'rush',cast:.94,power:1.2,length:306,width:52},
  tusk:      {name:'Colmillos',shape:'arc',cast:1.02,power:1.23,r:131,degrees:104,status:'bleed'},
  stomp:     {name:'Pisotón',shape:'disc',cast:1.14,power:1.42,r:58,element:'earth',status:'stagger'},
  hammer:    {name:'Golpe al suelo',shape:'disc',cast:1.48,power:1.83,r:79,element:'earth',status:'stagger'},
  aftershock:{name:'Réplica',shape:'disc',cast:1.02,power:1.24,r:47,element:'earth'},
  sweep:     {name:'Barrido',shape:'arc',cast:1.31,power:1.44,r:153,degrees:116},
  fissure:   {name:'Fisura',shape:'lane',cast:1.27,power:1.51,length:355,width:84,element:'earth'},
  tremor:    {name:'Temblor',shape:'wave',cast:1.22,power:1.38,r:248,width:29,element:'earth'},
  ambush:    {name:'Emboscada',shape:'blink',cast:1.21,power:1.34,r:61,status:'blind'},
  fanSlash:  {name:'Nueve colas',shape:'arc',cast:1.24,power:1.46,r:151,degrees:130},
  mirage:    {name:'Espejismo',shape:'trail',cast:1.24,power:.95,r:49,status:'confuse',magic:true},
  claw:      {name:'Zarpazo',shape:'arc',cast:1.14,power:1.26,r:140,degrees:106,status:'bleed'},
  backhand:  {name:'Revés',shape:'arc',cast:1.08,power:1.28,r:134,degrees:96},
  bottle:    {name:'Demonstration',shape:'disc',cast:1.24,power:.84,r:49,life:3.4,magic:true,element:'fire'},
  hunt:      {name:'Cacería',shape:'rush',cast:1.16,power:1.56,length:345,width:74},
  fireball:  {name:'Fire Ball',shape:'fan',cast:1.16,power:1.24,count:3,speed:252,element:'fire',magic:true},
  magnumWave:{name:'Magnum Break',shape:'wave',cast:1.36,power:1.71,r:272,width:34,element:'fire'},
  wildfire:  {name:'Fuego salvaje',shape:'trail',cast:1.41,power:1.04,r:50,life:3.1,magic:true,element:'fire'}
};

// El máximo se reparte una vez. El golpe que rompe la primera barra no atraviesa la segunda.
function prepareBoss(mob){
  const style=bossStyles[mob.kind];
  if(!style||!routes.includes(mob.route))return;
  mob.style=style;
  mob.phase=1;
  mob.radius=style.radius;
  mob.scale=style.scale;
  if(mob.stage<4)mob.maxHp=mob.hp=Math.round(mob.hp*(mob.kind==='vagabond_wolf'?4.5:3));
  mob.totalHp=mob.hp;
  if(!style.phases)mob.hp=mob.maxHp=Math.round(mob.totalHp*.55);
  mob.nextSkill=run.time+.9;
  mob.side=mob.stage%2?1:-1;
  mob.restUntil=0;
  mob.chain=[];
  if(style.escort&&!style.formation)mob.escortPending=mob.kind==='eddga'?4:6;
}
function secondBar(mob){
  mob.phase=2;
  if(mob.wallUntil){
    mob.wallUntil=0;
    mob.def=enemyBook[mob.kind].def;
  }
  mob.hp=mob.maxHp=mob.totalHp-mob.maxHp;
  mob.attack=mob.cast=null;
  mob.stunUntil=mob.frozenUntil=mob.slowUntil=0;
  mob.cycle=0;
  mob.chain=[];
  mob.side*=-1;
  mob.restUntil=mob.nextHit=mob.nextSkill=mob.guardUntil=run.time+.85;
  run.marks=run.marks.filter(m=>m.mob!==mob);
  ring(mob.x,mob.y,mob.radius+22,'#ffc667',.7);
  notify(monsters[mob.kind].name+' · Fase II',1.5);
}

const bossAilments={
  shieldBreak:['Escudo débil',3,'vit'],
  fracture:['Armadura débil',3,'vit'],
  stagger:['Aturdido',.4,'vit'],silence:['Silencio',1.5,'int'],curse:['Maldición',4,'luck'],blind:['Ceguera',4,'luck'],
  bleed:['Sangrado',4,'vit'],confuse:['Confusión',3,'int']
};
function inflictAilment(id){
  if(id==='agility'){
    if(!hero.stats.cards.has('eddga')&&!hero.mildSlow)hero.mildSlow=3;
    return;
  }
  if(id==='slow'){
    if(hero.stats.cards.has('eddga'))return;
    hero.slow=Math.max(hero.slow,2);
    return;
  }
  if(id==='poison'){
    poisonHero(5);
    return;
  }
  if(id==='stagger'&&hero.buffs?.sm_endure>run.time)return;
  if(id==='stagger'&&hero.staggerGuard>run.time)return;
  const [name,duration,stat]=bossAilments[id];
  hero.ailments??={};
  const time=id==='fracture'||id==='shieldBreak'?duration:duration*(1-Math.min(.55,hero.stats.stats[stat]*.006));
  if(hero.ailments[id]>run.time)return;
  const recovery=clamp(1-.08*(hero.skills?.cr_protection||0),0,1);
  hero.ailments[id]=run.time+time*recovery;
  if(id==='bleed')hero.bleedTick=run.time+.85;
  if(id==='silence')cancelCharge();
  if(id==='stagger'){
    hero.staggerGuard=run.time+time+2;
    hero.attack=hero.skillPose=null;
    hero.cooldown=Math.max(hero.cooldown,time);
  }
  floatText(name,hero.x,hero.y-114,'#ffc0db',16);
}
function afflicted(id){
  return hero.ailments?.[id]>run.time;
}
function updateAilments(){
  if(afflicted('bleed')&&run.time>=hero.bleedTick){
    hero.bleedTick+=1;
    const loss=Math.min(hero.hp-1,Math.ceil(hero.maxHp*.015));
    if(loss>0){
      hero.hp-=loss;
      floatText('Sangrado −'+loss,hero.x,hero.y-62,'#ffa9ac',14);
    }
  }
}
function showAilments(){
  let text=hero.poison>0?'Veneno '+Math.ceil(hero.poison):'';
  if(hero.slow>0||hero.mildSlow>0)text+=(text?' · ':'')+'Lento '+Math.ceil(Math.max(hero.slow||0,hero.mildSlow||0));
  for(const id in hero.ailments)if(afflicted(id))
    text+=(text?' · ':'')+bossAilments[id][0]+' '+Math.ceil(hero.ailments[id]-run.time);
  setHidden('ailments',!text);
  if(text)setText('ailments',text);
}

// El desvío lateral solo se usa en terreno despejado. En puentes o rodeos manda la navegación.
function steerBoss(mob,distance,ux,uy,speed,dt){
  const move=mob.style.move;
  const phase=run.time+mob.stage*.31;
  if(mob.kind==='eddga'&&mob.phase===2)speed*=1.18;
  let angle=0;
  if(move==='zigzag')angle=Math.sin(phase*5)*.92;
  if(move==='orbit'&&distance>105)angle=mob.side*(distance>185?.55:1.42);
  if(move==='flank')angle=mob.side*(distance>180?.53:1.18);
  if(mob.kind==='choco'){
    speed*=1.2;
    if(mob.evadeUntil>run.time){angle=mob.side*2.68;speed*=2.6}
  }
  if(move==='stalk'&&distance>115)angle=mob.side*.8;
  if(move==='rooted'&&distance<196)speed=0;
  if(move==='hop')speed*=1.5*Math.abs(Math.sin(phase*4));
  let dx=ux,dy=uy;
  if(angle){
    const c=Math.cos(angle),s=Math.sin(angle);
    const vx=c*ux-s*uy,vy=s*ux+c*uy;
    if(!run.navigation||run.navigation.walkable(mob.x+vx*30,mob.y+vy*30,8)){
      dx=vx;dy=vy;
    }
  }
  mob.face=direction(dx,dy);
  shiftEnemy(mob,dx*dt*speed,dy*dt*speed);
  return speed;
}

function chooseBossSkill(mob,distance){
  const cycle=mob.phase===3?mob.style.third:mob.phase===2?mob.style.second:mob.style.first;
  const turn=mob.chain.length?mob.chain:cycle[mob.cycle%cycle.length];
  const [key,...rest]=Array.isArray(turn)?turn:[turn];
  const art=bossArts[key];
  const stone=mob.kind==='choco'&&(key==='stone'||key==='barrage');
  if(stone&&distance<240&&!mob.evadeUntil){
    mob.evadeUntil=mob.nextSkill=run.time+.6;return;
  }
  if(stone)mob.evadeUntil=0;
  const range=stone?560:art?.shape==='selfDisc'?art.r-5:art?.shape==='arc'?art.r-12:art?.shape==='ring'?art.r-12:
    art?.shape==='wave'?art.r-18:art?.length?art.length-14:
    mob.kind==='king'?490:mob.stage===4?305:mob.style.move==='rooted'?305:250;
  if(distance>range){
    // Si el jugador salió del alcance durante un combo se evita perseguirlo con el golpe pendiente.
    if(mob.chain.length){mob.chain=[];mob.nextSkill=run.time+.65}
    return;
  }
  const starting=!mob.chain.length;
  if(starting)mob.cycle++;
  mob.chain=rest;
  mob.side*=-1;
  markGround(mob,key);
  if(!guardianExit(mob.cast)){
    run.marks.pop();
    mob.cast=null;
    mob.chain=[];
    mob.nextSkill=run.time+.65;
    return;
  }
  mob.nextSkill=run.time+mob.cast.max+.4;
}

function markBossArt(mob,key,art){
  const a=Math.atan2(hero.y-mob.y,hero.x-mob.x),x=hero.x,y=hero.y;
  const zones=[];
  const mark={mob,key,art,angle:a,name:art.name,power:art.power,zones,age:-art.cast,max:art.cast,
    arming:0,nextCheck:0,linger:art.life||.24};
  if(key==='feastJump'){
    const power=mob.feastPower||0;
    mark.power+=.12*power;
    if(power)mark.name+=' +'+power;
  }
  const disc=(x,y,r,extra)=>zones.push({x,y,r,inner:0,...extra});
  const safe=(x,y)=>{
    const p=run.navigation?.safePoint(fieldX(x),fieldY(y),true)||{x:fieldX(x),y:fieldY(y)};
    return insideDuel(p.x,p.y)?p:{x:hero.x,y:hero.y};
  };
  switch(art.shape){
    case 'gravity':{
      const p=safe(x,y);
      disc(p.x,p.y,art.r);
      mark.pulses=0;
      break;
    }
    case 'jump':case 'blink':{
      const side=art.shape==='blink'?mob.side*32:0;
      const p=art.shape==='jump'?guardianLeap(mob,art,a,safe):
        safe(x-Math.sin(a)*side,y+Math.cos(a)*side);
      mark.destination=p;
      disc(p.x,p.y,art.r);
      break;
    }
    case 'ranks':case 'howl':case 'pitcher':case 'reinforce':break;
    case 'selfDisc':disc(mob.x,mob.y,art.r);break;
    case 'channel':
      mark.remaining=Math.ceil(mob.maxHp*.022);
      break;
    case 'feast':beginFeast(mark);break;
    case 'healEscort':break;
    case 'cross':case 'formation':guardianLanes(mark,a,x,y);break;
    case 'banks':
      for(const d of [-112,112])disc(x-Math.sin(a)*d,y+Math.cos(a)*d,art.r);
      break;
    case 'arc':
      disc(mob.x,mob.y,art.r,{a,half:art.degrees*Math.PI/360});
      break;
    case 'lane':case 'rush':{
      const c=Math.cos(a),s=Math.sin(a);
      let length=art.length;
      if(art.shape==='rush'){
        const max=Math.min(length,dist(hero,mob)+85);
        length=0;
        for(let d=6;d<=max;d+=6){
          const px=mob.x+c*d,py=mob.y+s*d;
          if(px!==fieldX(px,150)||py!==fieldY(py,148,196)||run.navigation&&!run.navigation.walkable(px,py))break;
          length=d;
        }
        mark.destination={x:mob.x+length*c,y:mob.y+length*s};
      }
      if(length>0)zones.push({x:mob.x+c*length/2,y:mob.y+s*length/2,a,w:length,h:art.width});
      break;
    }
    case 'fan':
      for(let i=0;i<art.count;i++){
        const dir=a+(i-(art.count-1)/2)*(art.spin?TAU/(art.count+2):.39);
        const c=Math.cos(dir),s=Math.sin(dir);
        disc(mob.x+32*c,mob.y+32*s,mob.kind==='choco'?20:13,art.spin?
          {cx:mob.x,cy:mob.y,start:dir,spin:art.spin*mob.side,speed:art.speed}:
          {vx:art.speed*c,vy:art.speed*s});
      }
      mark.linger=2.1;
      break;
    case 'trail':
      if(key==='coldVolley'){
        disc(x,y,art.r);
        for(const ally of escortGroup(mob)){
          if(ally.kind!=='orc_archer')continue;
          const d=ally.rankSlot===2?-135:135;
          disc(x-Math.sin(a)*d,y+Math.cos(a)*d,art.r);
        }
        break;
      }
      for(const d of [-135,0,135])disc(x-Math.sin(a)*d,y+Math.cos(a)*d,art.r);
      break;
    case 'wave':
      // Dejar 90° libres. La abertura ya es visible al preparar la onda.
      disc(mob.x,mob.y,art.r,{inner:art.r-art.width,a:a+Math.PI+mob.side*1.16,half:Math.PI*.75});
      mark.linger=(art.r-30)/192;
      break;
    case 'ring':disc(mob.x,mob.y,art.r,{inner:art.inner});break;
    case 'summon':
      for(let i=0;i<art.count;i++){
        const dir=key==='court'?a+(i+1)*TAU/3:a+(i%2?Math.PI:0)+i*.58;
        const p=safe(x+Math.cos(dir)*151,y+Math.sin(dir)*151);
        if(dist(p,hero)>88&&!zones.some(z=>dist(z,p)<48))disc(p.x,p.y,24);
      }
      break;
    default:disc(x,y,art.r);
  }
  mob.cast=mark;
  run.marks.push(mark);
}

function releaseBossArt(mark){
  const {art,mob,zones,destination}=mark;
  if(art.shape==='gravity'){
    mob.nextSkill=Math.max(mob.nextSkill||0,run.time+mark.linger+.4);
    return;
  }
  if(art.shape==='ranks')return formRanks(mob,mark.angle);
  if(art.shape==='channel'){
    const gain=Math.min(mob.maxHp-mob.hp,Math.ceil(mob.maxHp*.04));
    mob.hp+=gain;
    floatText('+'+gain,mob.x,mob.y-95,'#99f6ae',17);
    ring(mob.x,mob.y,78,'#99f6ae',.45);
    return;
  }
  if(art.shape==='reinforce'){
    rallyEscorts(mob,3);
    return;
  }
  if(art.shape==='howl'){
    rallyEscorts(mob,Math.min(3,6-escortGroup(mob).length));
    ring(mob.x,mob.y,96,'#ddb683',.45);
    return;
  }
  if(art.shape==='pitcher'){
    const allies=escortGroup(mob);
    if(allies.some(m=>dist(m,mob)<240)){
      mob.hp=Math.min(mob.maxHp,mob.hp+Math.ceil(mob.maxHp*.02));
      ring(mob.x,mob.y,40,'#97e3ab',.35);
    }
    const hurt=allies.filter(m=>m.hp<m.maxHp).sort((a,b)=>a.hp-b.hp)[0];
    if(hurt){
      hurt.hp=Math.min(hurt.maxHp,hurt.hp+Math.ceil(hurt.maxHp*.22));
      ring(hurt.x,hurt.y,36,'#97e3ab',.35);
    }
    return;
  }
  if(art.shape==='summon')return summonCourt(mob,zones);
  if(art.shape==='feast')return finishFeast(mark);
  if(art.shape==='healEscort')return healByEscort(mob);
  if(mark.key==='feastJump')mob.feastPower=0;
  if(destination){
    ring(mob.x,mob.y,36,'#ffe9ad');
    mob.x=destination.x;mob.y=destination.y;
    ring(mob.x,mob.y,mob.radius+12,'#ffcc79');
  }
  for(const z of zones){
    if(art.shape==='disc'||art.shape==='trail'||art.shape==='jump'||mark.key==='fireBanks'){
      if(mark.key==='coldVolley')flash('frost',z.x,z.y,z.r,.42);
      else if(art.element==='fire')effects.push({type:'fire',x:z.x,y:z.y,radius:z.r,life:.32,max:.32});
      else flash('impact',z.x,z.y,z.r,.23);
    }
  }
  if(art.power>=1.65)run.shake=Math.max(run.shake,.13);
}
