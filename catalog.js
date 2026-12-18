'use strict';

// Rutas, personajes y condiciones para cambiar de oficio.
// Cada región mantiene sus cuatro jefes en orden. featured aumenta el peso de
// ciertas especies sin excluir los materiales básicos en los tramos avanzados.
const regions = {
  campo: {
    name:'Campos de Prontera',mobs:['poring','fabre','lunatic','hornet','rocker','roda_frog','creamy'],
    hunt:{leader:'vocal',guard:'rocker'},
    sectors:[
      {code:'prt_fild08',name:'Puerta sur',boss:'mastering',featured:['roda_frog','poring'],
        trees:[[870,665],[1950,502],[2460,1062],[1258,1878],[620,1370],[2220,1890]]},
      {code:'prt_fild07',name:'Senda del trébol',boss:'eclipse',featured:['lunatic','rocker','fabre'],
        tint:'#d1e68118',trees:[[649,620],[839,675],[1312,830],[1326,1015],[1950,675],[2465,1120],[2140,1470],[2260,1640],[1050,1550],[740,1942]]},
      {code:'prt_fild06',name:'Colina del ángel',boss:'angeling',featured:['hornet','creamy','poring'],
        tint:'#fff4c329',trees:[[470,870],[580,1010],[715,1120],[1155,650],[1300,675],[2110,905],[2385,770],[2530,750],[1905,1530],[1800,1720],[952,1640],[1100,1830]]},
      {code:'prt_fild05',name:'Camino real',boss:'king',featured:['poring','hornet','lunatic'],
        tint:'#ff893423',trees:[[550,675],[1630,550],[2530,950],[2490,1080],[2470,1250],[1740,890],[1030,1250],[990,1405],[864,1535],[1700,1640],[1810,1790],[2490,1905]]}
    ]
  },
  payon: {
    name:'Bosque de Payon',mobs:['spore','wilow','poporing','wolf','smokie','yoyo','zombie'],
    hunt:{leader:'vagabond_wolf',guard:'wolf'},
    sectors:[
      {code:'pay_fild01',name:'Linde del bosque',boss:'poison_spore',featured:['smokie','spore'],
        trees:[[690,560],[1390,732],[2450,560],[819,1645],[1378,1910],[2128,1410],[2540,1750],[455,1136]]},
      {code:'pay_fild02',name:'Sendero de sauces',boss:'elder_wilow',featured:['wilow','zombie','poporing'],
        tint:'#127b9830',trees:[[545,860],[711,710],[866,825],[1510,802],[1560,590],[2015,1040],[2250,850],[2450,945],[1115,1520],[1140,1660],[1320,1780],[2160,1660],[2370,1870]]},
      {code:'pay_fild03',name:'Paso del oso',boss:'bigfoot',featured:['wolf','spore','yoyo'],
        tint:'#4b38772b',trees:[[500,688],[700,725],[920,729],[1110,800],[1880,585],[2010,715],[2140,800],[2490,1290],[2230,1440],[2040,1570],[780,1700],[850,1840],[1575,1605],[1460,1645],[1640,1820]]},
      {code:'pay_fild06',name:'Guarida de Eddga',boss:'eddga',featured:['wolf','poporing','wilow'],
        tint:'#a04c2833',trees:[[605,625],[888,745],[1030,690],[1130,775],[730,1340],[815,1480],[945,1520],[1540,850],[2080,980],[2240,850],[2560,850],[2120,1450],[2180,1640],[2470,1610],[1430,1780],[1680,1750]]}
    ]
  }
};
const modes = {
  normal:{name:'Clásico',seconds:1200,xp:1},
  rush:{name:'Rush',seconds:600,xp:2}
};

const jobs = {
  novice:{name:'Novice',family:'novice',range:118,delay:1.09,hp:64,sp:26,sound:'attack_bow',style:'Arco o daga · primeros auxilios'},
  super:{name:'Super Novice',family:'novice',from:'novice',range:128,delay:1.04,hp:65,sp:33,sound:'ef_bash',style:'Ataque mixto · curación'},
  hyper:{name:'Expanded Super Novice',family:'novice',from:'super',range:136,delay:1,hp:65,sp:39,sound:'ef_firearrow',style:'Magia y combate híbrido'},
  thief:{name:'Thief',family:'thief',range:69,delay:.81,hp:60,sp:29,sound:'_hit_dagger',style:'Daga · golpes dobles, evasión y robo'},
  assassin:{name:'Assassin',family:'thief',from:'thief',range:86,delay:.76,hp:68,sp:37,sound:'_hit_dagger',style:'Katar · ráfagas y veneno'},
  cross:{name:'Assassin Cross',family:'thief',from:'assassin',range:92,delay:.72,hp:74,sp:46,sound:'_hit_dagger',style:'Soul Breaker · golpes de ATQ y MATK'},
  sword:{name:'Swordsman',family:'sword',range:78,delay:.99,hp:83,sp:26,sound:'ef_bash',style:'Espada · resistencia'},
  knight:{name:'Knight',family:'sword',from:'sword',range:84,delay:.93,hp:90,sp:29,sound:'ef_bash',style:'Espadas y lanzas · barridos'},
  lord:{name:'Lord Knight',family:'sword',from:'knight',range:89,delay:.90,hp:97,sp:34,sound:'ef_bash',style:'Aura Blade · potencia tus golpes con espada o lanza'},
  archer:{name:'Archer',family:'archer',range:184,delay:1.06,hp:64,sp:28,sound:'attack_bow',style:'Arco · distancia'},
  hunter:{name:'Hunter',family:'archer',from:'archer',range:194,delay:.98,hp:68,sp:32,sound:'attack_bow',style:'Halcón y trampas'},
  sniper:{name:'Sniper',family:'archer',from:'hunter',range:206,delay:.95,hp:73,sp:38,sound:'attack_bow',style:'True Sight · aumenta el daño, la precisión y los críticos'},
  mage:{name:'Mage',family:'mage',range:61,delay:1.17,hp:55,sp:43,sound:'ef_firearrow',style:'Hechizos · control'},
  wizard:{name:'Wizard',family:'mage',from:'mage',range:65,delay:1.13,hp:58,sp:48,sound:'ef_firearrow',style:'Magia de área'},
  high:{name:'High Wizard',family:'mage',from:'wizard',range:68,delay:1.11,hp:62,sp:56,sound:'ef_firearrow',style:'Amplify Magic Power · potencia tu próximo hechizo'}
};
const attributes = {
  str:{name:'STR',text:'Ataque cuerpo a cuerpo'},
  agi:{name:'AGI',text:'Velocidad de ataque y esquiva'},
  vit:{name:'VIT',text:'Vida, defensa y recuperación'},
  int:{name:'INT',text:'Magia, SP y regeneración'},
  dex:{name:'DEX',text:'Arco, precisión y casteo'},
  luck:{name:'LUK',text:'Crítico y ataque'}
};

const baseJobs = Object.keys(jobs).filter(k=>!jobs[k].from);
// Una entrada por destino. El origen se declara una sola vez, en jobs[id].from.
const gates = Object.fromEntries(Object.keys(jobs).filter(id=>jobs[id].from).map(id=>[id,{job:15}]));
const signatures = {
  novice:'nv_basic', super:'al_heal', hyper:'sanctuary', sword:'sm_bash', knight:'kn_bowlingbash',
  archer:'ac_double',hunter:'ht_falcon',mage:'mg_firebolt',wizard:'wz_jupitel',
  thief:'tf_double',assassin:'as_sonicblow',cross:'asc_breaker',
  lord:'lk_aurablade',sniper:'sn_sight',high:'hw_magicpower'
};
function heirs(job) {
  return Object.keys(gates).filter(id=>jobs[id].from===job);
}
function descendants(job) {
  return heirs(job).flatMap(id=>[id,...descendants(id)]);
}
function lineage(job) {
  const chain=[];
  for(let id=job;id;id=jobs[id].from) chain.unshift(id);
  return chain;
}
const limits = {base:99,job:20,character:100};
const draws = {basePrice:60,price:28,guarantee:5,zeny:50,weights:{material:47,refine:32,job:20,card:1}};
const drawPools = {
  material:[['iron',5],['clover',7],['fluff',8],['feather',2],['root',6],['spores',7],['mucus',5]],
  refine:[['phracon',4],['emveretarcon',2],['elunium',1],['ore',1]]
};

// Pruebas del gremio. El oficio anterior se obtiene de jobs[id].from.
const guildQuests={
  assassin:{title:'La prueba del katar',job:15,items:{sting:3,mucus:2},weapon:'katar'},
  cross:{title:'La fórmula del gremio',job:15,items:{claw:4,spores:5,ore:1}},
  super:{title:'El encargo de Tozel',job:10,items:{jelly:2,fluff:1}},
  hyper:{title:'La receta del bosque',job:15,items:{mucus:4,root:4}},
  knight:{title:'Prueba de caballería',job:10,items:{iron:2,sting:2}},
  lord:{title:'La espada de la orden',job:15,items:{ore:1,claw:4}},
  hunter:{title:'El señuelo de Sherin',job:10,items:{fluff:3,clover:2}},
  sniper:{title:'Plumas para el halcón',job:15,items:{feather:2,claw:3}},
  wizard:{title:'El examen de la torre',job:10,items:{root:2,spores:2}},
  high:{title:'Catalizadores arcanos',job:15,items:{ore:1,mucus:4}}
};

// Monstruos. Datos de combate en el orden de enemyStats, HP y escala en monsters.
const monsters = {
  rocker:{name:'Rocker',hp:21,size:.84,radius:23},
  roda_frog:{name:'Roda Frog',hp:19,size:1.13,radius:21},
  creamy:{name:'Creamy',hp:15,size:1.03,radius:19},
  vocal:{name:'Vocal',hp:168,size:1.34,radius:35},
  smokie:{name:'Smokie',hp:23,size:1.23,radius:22},
  yoyo:{name:'Yoyo',hp:26,size:1.32,radius:23},
  zombie:{name:'Zombie',hp:36,size:.99,radius:23},
  vagabond_wolf:{name:'Vagabond Wolf',hp:245,size:1.7,radius:39},
  mimic:{name:'Mimic',hp:85,size:1.08,radius:24},
  poring:{name:'Poring',hp:12,size:1.32,radius:21},
  fabre:{name:'Fabre',hp:18,size:1.38,radius:21},
  lunatic:{name:'Lunatic',hp:10,size:1.36,radius:18},
  spore:{name:'Spore',hp:14,size:1.16,radius:24},
  wilow:{name:'Willow',hp:15,size:1.09,radius:26},
  poporing:{name:'Poporing',hp:13,size:1.34,radius:21},
  hornet:{name:'Hornet',hp:18,size:1.1,radius:18},
  wolf:{name:'Wolf',hp:24,size:1.05,radius:24},
  mastering:{name:'Mastering',size:2},
  eclipse:{name:'Eclipse',size:2.5},
  angeling:{name:'Angeling',size:2.35},
  king:{name:'King Poring',size:.95},
  poison_spore:{name:'Poison Spore',size:1.94},
  elder_wilow:{name:'Elder Willow',size:1.83},
  bigfoot:{name:'Bigfoot',size:1.55},
  eddga:{name:'Eddga',size:1.79}
};
// RateMyServer mob_db y mob_skill_analysis, pre-Renewal salvo King Poring (3810).
// https://ratemyserver.net/index.php?page=mob_skill_analysis&m_id=1033&m_name=Elder+Willow
// https://ratemyserver.net/index.php?page=mob_skill_analysis&m_id=1115&m_name=Eddga
// https://ratemyserver.net/index.php?page=re_mob_skill_analysis&m_id=3810&m_name=King+Poring
// Se conservan Lv, AGI, DEX, DEF, MDEF, intervalo y tirada de ATK. Las distancias,
// HP y el daño se comprimen para una partida de un solo personaje.
// delay entre inicios, windup hasta el golpe y recovery sin caminar, en segundos.
function enemyStats(level,agi,dex,def,mdef,delay,min,max,speed,windup,recovery) {
  return {level,flee:level+agi,hitRate:level+dex,def,mdef,delay,min,max,speed,windup,recovery};
}
const enemyBook = {
  rocker:       enemyStats( 9, 9,14, 5,10,1.86, 24,29,63,.34,.30),
  roda_frog:    enemyStats( 5, 5,10, 0, 5,2.02, 11,14,49,.33,.40),
  creamy:       enemyStats(16,40,16, 0,30,1.14, 53,64,143,.13,.18),
  vocal:        enemyStats(18,28,53,10,30,1.08, 71,82,82,.22,.23),
  smokie:       enemyStats(18,18,26, 0,10,1.58, 61,72,75,.23,.27),
  yoyo:         enemyStats(21,24,32, 0, 0,1.05, 71,82,92,.13,.22),
  zombie:       enemyStats(15, 8,15, 0,10,2.61, 67,79,33,.58,.6),
  vagabond_wolf:enemyStats(24,45,50,10, 0,1.05,135,159,142,.16,.2),
  mimic:        enemyStats(51,75,75,10,20,1.1,150,200,118,0.17,0.25),
  poring:       enemyStats( 1, 1, 6, 0, 5,1.87,   7,  10,53,0.31,0.37),
  fabre:        enemyStats( 2, 2, 7, 0, 0,1.67,   8,  11,36,0.39,0.32),
  lunatic:      enemyStats( 3, 3, 8, 0,20,1.46,   9,  12,101,0.13,0.19),
  hornet:       enemyStats( 8,20,17, 5, 5,1.29,  22,  27,139,0.1,0.14),
  spore:        enemyStats(16,12,19, 0, 5,1.87,  24,  48,47,0.35,0.4),
  wilow:        enemyStats( 4, 4, 9, 5,15,1.67,   9,  12,66,0.28,0.31),
  poporing:     enemyStats(14,14,19, 0,10,1.67,  59,  72,77,0.22,0.29),
  wolf:         enemyStats(25,20,32, 0, 0,1.05,  37,  46,126,0.15,0.16),
  mastering:    enemyStats( 2, 2,17, 0,10,1.07,  18,  24,73,0.32,0.37),
  eclipse:      enemyStats( 6,36,11, 0,40,1.46,  20,  26,125,0.13,0.2),
  angeling:     enemyStats(20,50,68, 0,70,1.07, 120, 195,91,0.24,0.25),
  king:         enemyStats(35,50,50,20,20,1.63, 189, 243,78,0.35,0.3),
  poison_spore: enemyStats(19,19,24, 0, 0,1.67,  89, 101,64,0.29,0.38),
  elder_wilow:  enemyStats(20,20,38,10,30,1.37,  58,  70,56,0.34,0.33),
  bigfoot:      enemyStats(25,25,20,10, 0,1.26, 198, 220,80,0.38,0.28),
  eddga:        enemyStats(65,70,90,15,15,1.34,1215,1565,109,0.21,0.28)
};

const rewards = {
  rocker:       {base:8,  job:5,  misc:'clover',gear:'stiletto'},
  roda_frog:    {base:6,  job:5,  misc:'mucus',gear:'guard'},
  creamy:       {base:11, job:7,  misc:'feather',gear:'muffler'},
  vocal:        {base:110,job:88, misc:'clover',gear:'katar'},
  smokie:       {base:10, job:6,  misc:'fluff',gear:'stiletto'},
  yoyo:         {base:13, job:8,  misc:'claw',gear:'boots'},
  zombie:       {base:12, job:7,  misc:'spores',gear:'mail'},
  vagabond_wolf:{base:247,job:176,misc:'claw',gear:'firekatar'},
  mimic:        {base:45,job:35,misc:'feather',gear:'clip'},
  poring:       {base:2,   job:1,   misc:'jelly',   food:'potion',  gear:'coat'},
  fabre:        {base:3,   job:2,   misc:'fluff',                  gear:'blade'},
  lunatic:      {base:6,   job:2,   misc:'clover',  food:'potion', gear:'robe'},
  hornet:       {base:9,   job:6,   misc:'sting',   food:'honey',  gear:'bow'},
  wilow:        {base:5,   job:4,   misc:'root',                   gear:'rod'},
  spore:        {base:7,   job:5,   misc:'spores',                 gear:'robe'},
  poporing:     {base:8,   job:4,   misc:'mucus',   food:'potion',  gear:'mail'},
  wolf:         {base:12,  job:7,  misc:'claw',                   gear:'coat'},
  mastering:    {base:30,  job:10,  misc:'jelly',   food:'potion',  gear:'mail'},
  eclipse:      {base:60,  job:55,  misc:'feather',  food:'potion', gear:'bow'},
  angeling:     {base:163, job:144, misc:'feather',                gear:'rod'},
  king:         {base:420, job:220, misc:'jelly',                  gear:'blade'},
  poison_spore: {base:95,  job:75,  misc:'spores',                 gear:'bow'},
  elder_wilow:  {base:150, job:101, misc:'root',                   gear:'mail'},
  bigfoot:      {base:240, job:155, misc:'claw',    food:'honey',  gear:'blade'},
  eddga:        {base:650, job:350, misc:'claw',    food:'honey',  gear:'rod'}
};


// Equipo. min = CL mínimo, job = familia o profesión, weapon = nivel de arma.
const gearSlots = {
  weapon:'Arma', shield:'Escudo', head:'Cabeza', body:'Armadura',
  cloak:'Capa', feet:'Calzado', ring:'Accesorio I', ring2:'Accesorio II'
};
const starterWeapons = {novice:'training', sword:'blade', archer:'bow', mage:'rod', thief:'knife'};
const equipment = {
  knife:{name:'Knife',icon:'dagger',job:'thief',min:1,place:'weapon',type:'dagger',weapon:1,attack:3},
  stiletto:{name:'Stiletto',job:'thief',min:4,place:'weapon',type:'dagger',weapon:2,attack:10,stats:{agi:2}},
  katar:{name:'Katar',job:'assassin',min:1,place:'weapon',type:'katar',weapon:2,attack:11,stats:{luck:2}},
  firekatar:{name:'Katar de fuego',job:'assassin',min:10,place:'weapon',type:'katar',element:'fire',weapon:3,attack:15,stats:{agi:2}},
  bunny:{name:'Bunny Band',min:1,place:'head',def:1,stats:{luck:2,agi:1}},
  sporehat:{name:'Spore Hat',min:1,place:'head',def:2,stats:{vit:2}},
  gladius:{name:'Gladius',job:'novice',min:8,place:'weapon',type:'dagger',weapon:3,attack:14,stats:{str:2}},
  excalibur:{name:'Excalibur',job:'knight',min:18,place:'weapon',type:'sword',weapon:4,attack:19,stats:{str:2,luck:3}},
  training:{name:'Arco de aprendiz', icon:'bow', job:'novice', min:1, place:'weapon', type:'bow', weapon:1, attack:2},
  dagger:{name:'Daga de aprendiz', job:'novice', min:1, place:'weapon', type:'dagger', weapon:1, attack:3, stats:{str:1}},
  shirt:{name:'Camisa de algodón', min:1, place:'body', hp:8, def:1},
  blade:{name:'Sable', job:'sword', min:1, place:'weapon', type:'sword', weapon:1, attack:4},
  katana:{name:'Katana', job:'sword', min:6, place:'weapon', type:'twoHandSword', weapon:1, attack:10, stats:{str:1}},
  lance:{name:'Lanza de caballería', job:'knight', min:13, place:'weapon', type:'spear', weapon:3, attack:18, stats:{str:2}},
  mail:{name:'Cota de malla', job:'sword', min:5, place:'body', hp:18, def:7, stats:{vit:1}},
  helm:{name:'Yelmo', job:'sword', min:8, place:'head', def:4, stats:{str:1}},
  bow:{name:'Arco largo', icon:'longbow', job:'archer', min:1, place:'weapon', type:'bow', weapon:1, attack:4},
  crossbow:{name:'Ballesta', job:'archer', min:6, place:'weapon', type:'bow', weapon:2, attack:9, stats:{dex:1}},
  gakkung:{name:'Arco Gakkung', job:'archer', min:11, place:'weapon', type:'bow', weapon:3, attack:14},
  orcbow:{name:'Arco orco', job:'hunter', min:16, place:'weapon', type:'bow', weapon:3, attack:18, stats:{dex:2}},
  coat:{name:'Manto de cazador', job:'archer', min:5, place:'cloak', hp:16, def:3, stats:{agi:1}},
  applearcher:{name:'Manzana del arquero', job:'archer', min:9, place:'head', stats:{dex:3}},
  rod:{name:'Vara de fuego', job:'mage', min:1, place:'weapon', type:'rod', weapon:1, attack:4},
  wand:{name:'Varita mágica', job:'mage', min:5, place:'weapon', type:'rod', weapon:2, attack:7, stats:{int:1}},
  staff:{name:'Báculo', job:'mage', min:9, place:'weapon', type:'rod', weapon:2, attack:10, stats:{int:2}},
  survivalrod:{name:'Vara del superviviente', job:'wizard', min:15, place:'weapon', type:'rod', weapon:3, attack:14, hp:18, stats:{int:3}},
  robe:{name:'Túnica de seda', job:'mage', min:5, place:'body', hp:16, def:3, mdef:8},
  circlet:{name:'Diadema', job:'mage', min:8, place:'head', def:2, mdef:3, stats:{int:1}},
  angelguard:{name:'Protección angelical', job:'novice', min:7, place:'body', hp:24, def:4, mdef:6, stats:{vit:1}},
  guard:{name:'Escudo de mano', min:3, place:'shield', def:4},
  boots:{name:'Botas', min:4, place:'feet', def:3, stats:{agi:1}},
  muffler:{name:'Bufanda', min:6, place:'cloak', def:2, mdef:3},
  clip:{name:'Broche', min:5, place:'ring', stats:{int:1}}
};
const extraDrops = {
  vocal:['boots','katana','crossbow','staff'],vagabond_wolf:['gakkung','survivalrod','lance','gladius'],
  creamy:['clip','stiletto'],yoyo:['katar','muffler'],zombie:['firekatar','lance'],
  mimic:['guard','gladius','boots'],
  poring:['guard','clip','angelguard'], fabre:['katana','boots','gladius'], lunatic:['muffler','wand','dagger'],
  hornet:['crossbow','applearcher'], spore:['clip','boots'], wilow:['wand','staff'],
  poporing:['muffler','guard'], wolf:['katana','gakkung'],
  mastering:['angelguard','helm','gladius'], eclipse:['crossbow','applearcher'],
  angeling:['circlet','angelguard','staff'], king:['excalibur','katana','helm','gakkung'],
  poison_spore:['gakkung','orcbow','applearcher'], elder_wilow:['circlet','survivalrod','staff'],
  bigfoot:['helm','lance','boots'], eddga:['excalibur','orcbow','survivalrod','lance']
};

// Efectos clásicos a escala de expedición. Los efectos únicos no se acumulan.
const cardTable = {
  rocker:{stats:{dex:1},attack:2,text:'DEX +1 · daño físico +2 %'},
  roda_frog:{hp:15,sp:5,text:'HP +15 · SP +5'},
  creamy:{stats:{agi:2},text:'AGI +2'},
  vocal:{stats:{vit:2},pair:'rocker',text:'VIT +2 · con Rocker, FLEE +18'},
  smokie:{skill:'tf_hiding',text:'Concede Hiding 1 para evadir golpes'},
  yoyo:{stats:{agi:1},dodge:4,text:'AGI +1 · esquiva perfecta +4 %'},
  zombie:{hp:14,text:'HP +14'},
  vagabond_wolf:{attack:5,crit:3,text:'Daño físico +5 % · crítico +3 %'},
  poring:{stats:{luck:2},dodge:1,text:'LUK +2 · esquiva perfecta +1 %'},
  fabre:{stats:{vit:1},hp:12,text:'VIT +1 · HP +12'},
  lunatic:{stats:{luck:1},crit:1,dodge:1,text:'LUK +1 · crítico y esquiva perfecta +1 %'},
  hornet:{stats:{str:1},attack:3,text:'STR +1 · daño físico +3 %'},
  spore:{stats:{vit:2},text:'VIT +2'},
  wilow:{sp:12,text:'SP +12'},
  poporing:{skill:'detox',text:'Activa Detoxify ante veneno o lentitud'},
  wolf:{attack:8,crit:1,text:'Daño físico +8 % · crítico +1 %'},
  mastering:{stats:{luck:1},pair:'poring',text:'LUK +1 · con Poring, FLEE +18'},
  eclipse:{stats:{vit:1},pair:'lunatic',text:'VIT +1 · con Lunatic, FLEE +18'},
  angeling:{text:'Daño mágico recibido −25 %'},
  king:{text:'Corte real · +12 % de daño contra jefes'},
  poison_spore:{skill:'tf_invenom',text:'Concede Envenom 1 · si ya lo tienes, +1 rango'},
  elder_wilow:{stats:{int:2},text:'INT +2'},
  bigfoot:{text:'−30 % de daño de insectos'},
  eddga:{text:'Endure permanente · inmune a ralentización · HP −20 %'},
  mimic:{text:'2 % por baja de encontrar una caja de materiales'}
};
