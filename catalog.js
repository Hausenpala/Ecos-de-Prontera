'use strict';

// Dificultad interna independiente de la región y del reloj Clásico/Rush.
// Cada fila corresponde a un tramo. La precisión se suma en puntos porcentuales.
const enemyDifficulty=[
    {hp:1.10,bossHp:1.20,damage:1.03,accuracy:0},
    {hp:1.15,bossHp:1.25,damage:1.04,accuracy:0},
    {hp:1.22,bossHp:1.30,damage:1.06,accuracy:3},
    {hp:1.28,bossHp:1.35,damage:1.08,accuracy:5}
];
// Valores relativos a 22.2. Independientes de la duración y del mapa.
const challenges={
  easy:{name:'Fácil',hp:.82,boss:.80,damage:.84,speed:.90,swift:-.04,potions:1.55,reward:1,density:.86,rate:.87,budget:-1,rest:1.14,swarm:.8,
    hint:'Enemigos más lentos · Pociones +55 %'},
  medium:{name:'Media',hp:1,boss:1,damage:1,speed:1,swift:0,potions:1,reward:1,density:1,rate:1,budget:0,rest:1,swarm:1,
    hint:'Equilibrio clásico'},
  hard:{name:'Difícil',hp:1.25,boss:1.38,damage:1.09,speed:1.05,swift:.09,potions:.72,reward:1.25,density:1.08,rate:1.12,budget:1,rest:.90,swarm:1.1,
    hint:'Más veloces · Pociones −28 % · Zeny y equipo +25 %'}
};
function challenge(){
  return challenges[typeof run!=='undefined'&&run?.challenge]||challenges.medium;
}
function recordKey(route,mode,level){
  return route+'-'+mode+(level&&level!=='medium'?'-'+level:'');
}

// Rutas, personajes y condiciones para cambiar de oficio.
// Cada región mantiene sus cuatro jefes en orden. featured aumenta el peso de
// ciertas especies sin excluir los materiales básicos en los tramos avanzados.
const regions = {
  campo: {
    difficulty:'I · Inicial',origin:'Prontera',prefix:'prt',music:[12,5,4,128],
    description:'Al sur de las murallas, el camino real cruza praderas y sigue el curso del río.',
    hp:1,sectorHp:.045,attack:1,density:1,loot:1,
    name:'Campos de Prontera',mobs:['poring','fabre','lunatic','hornet','rocker','roda_frog','creamy'],
    hunt:{leader:'vocal',guard:'rocker'},
    sectors:[
      {code:'prt_fild08',name:'Puerta sur',boss:'mastering',alternate:'toad',featured:['roda_frog','poring'],
        river:{salt:0},trees:[]},
      {code:'prt_fild07',name:'Senda del trébol',boss:'eclipse',alternate:'dragon_fly',featured:['lunatic','rocker','fabre'],
        tint:'#d1e68118',trees:[[649,620],[839,675],[1312,830],[1326,1015],[1950,675],[2465,1120],[2140,1470],[2260,1640],[1050,1550],[740,1942],[2066,757]]},
      {code:'prt_fild06',name:'Colina del ángel',postcard:'Colina del alba',boss:'angeling',alternate:'deviling',featured:['hornet','creamy','poring'],
        tint:'#fff4c329',trees:[[470,870],[580,1010],[715,1120],[1155,650],[1300,675],[2110,905],[2385,770],[2530,750],[1905,1530],[1800,1720],[952,1640],[1100,1830],[824,1564]]},
      {code:'prt_fild05',name:'Camino real',boss:'king',featured:['poring','hornet','lunatic'],
        tint:'#ff893423',trees:[[550,675],[1630,550],[2530,950],[2490,1080],[2470,1250],[1740,890],[1030,1250],[990,1405],[864,1535],[1700,1640],[1810,1790],[2490,1905],[1490,629]]}
    ]
  },
  payon: {
    difficulty:'II · Difícil',origin:'Payon',prefix:'pay',music:[3,14,105,47,20,99],
    description:'El sendero se estrecha entre los sauces. En el corazón del bosque apenas entra la luz.',
    hp:1.34,attack:1.14,density:1.1,loot:1.5,
    name:'Bosque de Payon',mobs:['wilow','zombie','spore','smokie','yoyo','wolf','savage','elder_wilow','poison_spore','bigfoot'],
    hunt:{leader:'vagabond_wolf',guard:'wolf'},
    sectors:[
      {code:'pay_fild01',groves:[[555,645],[749,694],[1275,650],[1505,657],[2320,610],[2505,691],[710,1735],[923,1568],[2050,1512],[2235,1460],[574,1057],[2164,1307],[835,558]],name:'Linde del bosque',boss:'vagabond_wolf',featured:['wilow','zombie','spore'],
        // Los dos riscos superiores están integrados en payon.webp.
        relief:[[0,0,10],[1,0,10],[2,0,10],[3,0,10],[4,0,10],[5,0,10],[6,0,10],[7,0,9],[8,0,9],[9,0,8],[10,0,8],[11,0,7],
          [0,76,88],[1,76,88],[2,76,88],[3,76,88],[4,76,88],[5,76,88],[6,76,88],[7,77,88],[8,78,88],[9,79,88],[10,80,88],[11,83,88]],
        trees:[[690,560],[1390,732],[2450,560],[819,1645],[1378,1910],[2128,1410],[2540,1750],[455,1136]]},
      {code:'pay_fild02',name:'Sendero de sauces',boss:'choco',featured:['zombie','smokie','yoyo','spore'],
        tint:'#127b9824',river:{model:'stone',salt:0x70617902},trees:[]},
      {code:'pay_fild03',name:'Paso del oso',postcard:'Paso de montaña',boss:'cat_o_nine_tail',featured:['wolf','savage','elder_wilow','poison_spore','bigfoot'],
        tint:'#4b38772b',trees:[[500,688],[700,725],[920,729],[1110,800],[1880,585],[2010,715],[2140,800],[2490,1290],[2230,1440],[2040,1570],[780,1700],[850,1840],[1575,1605],[1460,1645],[1640,1820],[2390,1408]]},
      {code:'pay_fild06',name:'Guarida de Eddga',postcard:'Corazón del bosque',boss:'eddga',featured:['bigfoot','wolf','smokie','elder_wilow','yoyo'],
        tint:'#a04c2833',trees:[[605,625],[888,745],[1030,690],[1130,775],[730,1340],[815,1480],[945,1520],[1540,850],[2080,980],[2240,850],[2560,850],[2120,1450],[2180,1640],[2470,1610],[1430,1780],[1680,1750],[661,1473],[2336,1602]]}
    ]
  },
  morroc: {
    name:'Desierto de Morroc',difficulty:'III · Experto',origin:'Morroc',prefix:'moc',music:[24,4,37,11,38,106,46],
    description:'Las caravanas cruzan un mar de arena entre paredes de piedra. Al atardecer, el viento borra sus huellas.',
    hp:1.51,attack:1.22,density:1.14,loot:1.7,
    mobs:['picky','drops','muka','desert_wolf_b','pecopeco','andre','piere','deniro','vitata','ant_egg','scorpion',
      'golem','hode','sand_man','frilldora','side_winder','metaller','mummy','verit','desert_wolf'],
    hunt:{leader:'desert_wolf',guard:'desert_wolf_b'},
    sectors:[
      {code:'moc_fild11',name:'Ruta de las caravanas',boss:'desert_wolf',featured:['picky','drops','desert_wolf_b','muka','pecopeco'],
        tint:'#ffc16a12',trees:[[480,760],[790,595],[920,705],[1320,1750],[1450,1850],[2180,910],[2330,790],[2590,1570],[2700,1700],[730,1610],[1810,440],[2040,2060]]},
      {code:'moc_fild07',name:'Mar de arena',boss:'maya',featured:['andre','piere','deniro','vitata','ant_egg','scorpion'],
        tint:'#ffad3715',trees:[[571,557],[670,650],[760,770],[1250,920],[1460,970],[2000,920],[2240,580],[2510,960],[1050,1450],[990,1650],[770,1770],[1740,1615],[1940,1780],[2180,1880],[2670,1570]]},
      {code:'moc_fild14',name:'Garganta de piedra',boss:'ancient_mummy',alternate:'scorpion_king',featured:['golem','hode','sand_man','frilldora','side_winder','metaller'],
        tint:'#cc682522',trees:[[560,490],[1090,445],[1200,570],[1260,695],[1290,840],[1230,1035],[1940,655],[2050,800],[2250,935],[2510,1020],[810,1690],[1140,1580],[1270,1680],[1370,1810],[1430,1980],[1890,1500],[1980,1650],[2060,1880],[2340,1810]]},
      {code:'moc_fild17',name:'Nido de Phreeoni',postcard:'Cuenca de las dunas',boss:'phreeoni',featured:['mummy','verit','golem','desert_wolf','sand_man','scorpion'],
        tint:'#c44c3133',trees:[[890,550],[995,685],[710,1085],[920,1560],[975,1680],[1280,1910],[1690,1880],[1870,2010],[2200,1580],[2350,1480],[2540,1030],[1950,880],[1750,655],[1510,595],[1290,875],[410,1610],[2710,650]]}
    ]
  },
  geffen: {
    name:'Tierras de Geffen',difficulty:'IV · Maestro',origin:'Geffen',prefix:'gef',music:[25,13,125,162,44,48],
    description:'Más allá de la ciudad de los magos, un camino fronterizo lleva a una vieja aldea entre los árboles.',
    hp:1.68,attack:1.32,density:1.19,loot:1.9,
    mobs:['orc_baby','kobold_1','ork_warrior','orc_archer','orc_lady','orc_zombie','high_orc',
      'kobold_2','kobold_3','kobold_archer','orc_skeleton','steel_chonchon','argos','argiope','poison_toad','hunter_fly','ghoul','nightmare'],
    hunt:{leader:'kobold_leader',guard:'kobold_1'},
    sectors:[
      {code:'gef_fild07',name:'Llanura de los kobolds',postcard:'Llanura occidental',boss:'kobold_leader',featured:['orc_baby','ork_warrior','orc_zombie','steel_chonchon'],
        tint:'#7dafa816',trees:[[520,540],[760,775],[900,870],[1100,965],[1270,580],[1790,830],[2050,715],[2400,735],[2570,965],[2170,1610],[2315,1760],[1990,1870],[1600,1660],[1310,1855],[680,1790],[520,1500],[623,1649],[2276,696]]},
      {code:'gef_fild05',name:'Paso de los arqueros',postcard:'Paso fronterizo',boss:'high_orc',featured:['kobold_1','kobold_2','kobold_3','kobold_archer','orc_lady','orc_skeleton'],
        tint:'#6979cb23',trees:[[480,690],[635,790],[920,1050],[1080,1020],[1250,1060],[1530,685],[1590,540],[1940,830],[2120,920],[2380,1050],[2640,1150],[720,1740],[1010,1470],[1450,1540],[1620,1640],[1800,1560],[1993,697],[840,1680],[2200,1830],[2570,1660]]},
      {code:'gef_fild12',name:'Bosque del héroe',postcard:'Bosque antiguo',boss:'ork_hero',featured:['argos','argiope','poison_toad','hunter_fly','ghoul','nightmare','orc_archer'],
        tint:'#53327726',river:{model:'wood',salt:0x67656612,east:true},trees:[]},
      {code:'gef_fild10',name:'Aldea de los orcos',postcard:'Aldea del lindero',boss:'orc_lord',featured:['high_orc','ork_warrior','orc_archer','kobold_1','kobold_2','kobold_3','orc_lady'],
        tint:'#ad512933',trees:[[500,460],[750,590],[1070,590],[1300,540],[1500,820],[1680,820],[2200,620],[2510,550],[2710,950],[2250,1050],[2160,1195],[2410,1750],[2070,1630],[1910,1820],[1580,1940],[1200,1670],[1130,1560],[930,1170],[645,1470],[760,1920],[674,1594],[2046,710]]}
    ]
  }
};
// Reloj local de cada tramo. La dificultad de las criaturas sigue el reloj de la ruta.
// Base de referencia al completar cada piso. No son límites de nivel.
const baseMilestones=[28,52,72,85];
const pressure = {
  stages:[[1,3],[2,4],[4,5],[5,6]],
  rate:[.6,1,1.6,2.4,3.6,5],
  limit:[55,80,120,175,270,400],
  sight:[600,640,690,750,810,870]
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
  bard:{name:'Bard',family:'archer',from:'archer',aura:'ba_poembragi',range:162,delay:1.03,hp:66,sp:41,sound:'attack_bow',style:'Instrumento · Musical Strike y aura de Bragi para lanzar y recargar antes'},
  clown:{name:'Clown',family:'archer',from:'bard',range:175,delay:.98,hp:71,sp:49,sound:'attack_bow',style:'Arrow Vulcan · nueve flechas, ecos y canciones de batalla'},
  dancer:{name:'Dancer',family:'archer',from:'archer',aura:'dc_fortunekiss',range:160,delay:.94,hp:72,sp:36,sound:'_hit_dagger',style:'Látigo · Throw Arrow y aura de Fortune’s Kiss para aumentar los críticos'},
  gypsy:{name:'Gypsy',family:'archer',from:'dancer',range:168,delay:.91,hp:77,sp:44,sound:'_hit_dagger',style:'Arrow Vulcan · nueve flechas, tarot y protección'},
  mage:{name:'Mage',family:'mage',range:61,delay:1.17,hp:55,sp:43,sound:'ef_firearrow',style:'Hechizos · control'},
  wizard:{name:'Wizard',family:'mage',from:'mage',range:65,delay:1.13,hp:58,sp:48,sound:'ef_firearrow',style:'Magia de área'},
  high:{name:'High Wizard',family:'mage',from:'wizard',range:68,delay:1.11,hp:62,sp:56,sound:'ef_firearrow',style:'Amplify Magic Power · potencia tu próximo hechizo'},
  sage:{name:'Sage',family:'mage',from:'mage',range:68,delay:1.04,hp:63,sp:46,sound:'ef_firearrow',style:'Grimorio · conjuros en movimiento y terrenos elementales'},
  professor:{name:'Professor',family:'mage',from:'sage',range:72,delay:1,hp:68,sp:52,sound:'ef_firearrow',style:'Double Casting · repite rayos y atrapa grupos'},
};
// Id, nombre, origen, alcance, intervalo, HP, SP, especialidad y firma.
const newCareers=[
  ['crusader','Crusader','sword',85,1,103,35,'Cruz sagrada y escudo','cr_holycross'],
  ['paladin','Paladin','crusader',90,.95,118,45,'Bloqueos y represalias','pa_retribution'],
  ['rogue','Rogue','thief',94,.78,68,36,'Debilitar y copiar técnicas','rg_backstab'],
  ['stalker','Stalker','rogue',98,.74,75,45,'Emboscadas y copia mejorada','st_preserve'],
  ['merchant','Merchant',null,80,1.03,78,29,'Carrito y recursos de aventura','mc_cart'],
  ['blacksmith','Blacksmith','merchant',86,.97,89,34,'Martillo y ritmo de ataque','bs_hammerfall'],
  ['whitesmith','Whitesmith','blacksmith',91,.91,98,43,'Impulso de forja','ws_momentum'],
  ['alchemist','Alchemist','merchant',92,1,77,44,'Homúnculo y alquimia','am_call'],
  ['creator','Creator','alchemist',99,.94,86,53,'Ácido y cultivo','cr_acid'],
  ['acolyte','Acolyte',null,85,1.06,68,41,'Luz sagrada y apoyo','al_holylight'],
  ['priest','Priest','acolyte',114,1.02,75,51,'Exorcismo y curación','pr_magnus'],
  ['highpriest','High Priest','priest',122,.98,83,62,'Exceso de curación y barreras','hp_overflow'],
  ['monk','Monk','acolyte',77,.82,85,42,'Impactos y esferas','mo_spheres'],
  ['champion','Champion','monk',83,.77,93,48,'Combos y Asura','ch_momentum'],
  ['ninja','Ninja','novice',175,.84,76,49,'Ninpou, sombras y proyectiles','nj_mastery'],
  ['gunslinger','Gunslinger','novice',218,.78,74,43,'Armas de fuego y monedas','gs_action']
];
for(const [id,name,from,range,delay,hp,sp,style,signature] of newCareers)
  jobs[id]={name,from,family:from?jobs[from].family:id,range,delay,hp,sp,style,signature,sound:id==='gunslinger'?'attack_bow':'ef_bash'};
// DEF por decena de VIT y MDEF por decena de INT, en puntos porcentuales.
const defenseProfiles={merchant:[1,1],acolyte:[1,2],novice:[1,1],sword:[1,1],thief:[1,1],archer:[1,1],mage:[1,2]};
const attributes = {
  str:{name:'STR',text:'ATQ máximo y barrido'},
  agi:{name:'AGI',text:'ASPD, alcance y esquiva'},
  vit:{name:'VIT',text:'Vida, defensa y recuperación'},
  int:{name:'INT',text:'MATK máximo, SP y MDEF'},
  dex:{name:'DEX',text:'ATQ mínimo, armas de Archer, HIT y recarga mágica'},
  luck:{name:'LUK',text:'Crítico y esquiva perfecta'}
};

const baseJobs = Object.keys(jobs).filter(k=>!jobs[k].from);
// Una entrada por destino. El origen se declara una sola vez, en jobs[id].from.
const limits = {base:99,novice:10,super:40,job:25,reborn:35,character:100};
for(const [id,j] of Object.entries(jobs)){
  const special=['hyper','gunslinger','ninja'].includes(id);
  j.jobMax=id==='novice'?limits.novice:id==='super'?limits.super:special||jobs[j.from]?.from?limits.reborn:limits.job;
  j.windows=j.jobMax===limits.reborn?[]:id==='novice'||id==='super'?[j.jobMax]:[15,20,25];
  j.changeAt=j.windows[0]??null;
  j.expFactor=special?.75:1;
}
function jobLimit(id){return jobs[id].jobMax}
const gates = Object.fromEntries(Object.entries(jobs).filter(([,j])=>j.from)
  .map(([id,j])=>[id,{job:jobs[j.from].changeAt}]));
const signatures = {
  novice:'nv_firstaid', super:'nv_plus', hyper:'nv_limit', sword:'sm_bash', knight:'kn_bowlingbash',
  archer:'ac_double',hunter:'ht_falcon',mage:'mg_napalmbeat',wizard:'wz_jupitel',
  bard:'ba_musicalstrike',dancer:'dc_throwarrow',clown:'cg_arrowvulcan',gypsy:'cg_arrowvulcan',
  thief:'tf_double',assassin:'as_sonicblow',cross:'asc_breaker',
  lord:'lk_spiralpierce',sniper:'sn_falconassault',high:'hw_magicpower',sage:'sa_autospell',professor:'pf_doublecasting'
};
for(const [id,j] of Object.entries(jobs))signatures[id]=j.signature??=signatures[id];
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
// Cada caja otorga un solo premio. Las listas de materiales se reservan para los cofres de provisiones.
const draws = {price:65,
  weights:{zeny:50,normal:41.7,rare:8,job:.2,card:.1},
  field:{zeny:60,normal:36.9,rare:3,job:.06,card:.04},
  coins:[1800,2500,4000],fieldCoins:[400,600,1000]};
const dropRates={soul:.055,iron:.006,ore:.001,phracon:.003,emveretarcon:.0015,elunium:.001,
  gear:.0011,eliteGear:.009,huntGear:.40,bossGear:.45,bossMisc:.06,bossSpecial:.02,card:.001,rareCard:.0008,mvpCard:.005,misc:.026,special:.022,boost:.0015,honey:.008,potion:.008,greenHerb:.002,flywing:.0006};
const drawPools = {
  material:[['iron',2],['clover',2],['fluff',2],['feather',1],['root',2],['spores',2],['mucus',2]],
  refine:[['phracon',2],['emveretarcon',1],['elunium',1],['ore',1]]
};

// Las bajas suman entre aventuras. Las victorias se registran solo al finalizar la ruta.
const baseQuests={
  acolyte:{title:'Luz del santuario',goal:125,objective:'Derrota 125 Poring o Fabre.',matches:({mob})=>['poring','fabre'].includes(mob?.kind)},
  merchant:{title:'Primer reparto',goal:150,objective:'Derrota 150 Lunatic o Poring.',matches:({mob})=>['lunatic','poring'].includes(mob?.kind)},
  archer:{title:'Blancos en vuelo',goal:350,priorGoal:120,objective:'Derrota Hornet o Creamy.',
    matches:({mob})=>mob?.kind==='hornet'||mob?.kind==='creamy'},
  thief:{title:'Tras la pista',goal:7,priorGoal:3,objective:'Derrota líderes de cacería ★ en cualquier región.',
    matches:({mob})=>mob?.huntLeader},
  mage:{title:'El examen de magia',goal:900,priorGoal:300,objective:'Derrota enemigos en cualquier región.',
    matches:({mob})=>!!mob},
  novice:{title:'Vuelta al origen',goal:2,priorGoal:1,objective:'Vence al jefe final de cualquier región.',
    matches:({won})=>!!won}
};

// Pruebas del gremio. El oficio anterior se obtiene de jobs[id].from.
const guildQuests={
  crusader:{title:'Voto de la guardia',job:15,items:{iron:6,shell:4,largejelly:4}},
  paladin:{title:'El juramento',job:20,items:{ore:5,needle:6,plume:4}},
  rogue:{title:'Una mano ligera',job:15,items:{hide:4,sting:4,webfoot:5}},
  stalker:{title:'Tras la cortina',job:20,items:{fang:8,needle:6,orcNail:5}},
  blacksmith:{title:'Aprendiz del yunque',job:15,items:{iron:8,hide:4,root:6}},
  whitesmith:{title:'Acero templado',job:20,items:{hammer:6,ore:6,orcMark:6}},
  alchemist:{title:'El embrión',job:15,items:{mucus:8,spores:5,root:5}},
  creator:{title:'Vida artificial',job:20,items:{tail:7,needle:7,orcNail:6}},
  priest:{title:'Luz de la catedral',job:15,items:{feather:6,clover:5,jelly:8},weapon:'bible'},
  highpriest:{title:'Consagración',job:20,items:{fang:9,plume:6,feather:9}},
  monk:{title:'Puño de hierro',job:15,items:{iron:5,root:6,shell:4},weapon:'knuckle'},
  champion:{title:'El quinto sello',job:20,items:{claw:10,tail:6,iron:8}},
  ninja:{title:'Sendero de sombras',job:10,items:{leaf:6,sting:6,iron:4},weapon:'huuma'},
  gunslinger:{title:'Seis disparos',job:10,items:{iron:8,ore:3,hide:5},weapon:'revolver'},
  assassin:{title:'La prueba del katar',job:17,items:{sting:5,mucus:6,antenna:3,hide:3},weapon:'katar'},
  cross:{title:'La fórmula del gremio',job:20,items:{claw:16,fang:9,tail:7,ore:5}},
  super:{title:'El encargo de Tozel',job:10,items:{jelly:10,fluff:8,largejelly:6,webfoot:4}},
  hyper:{title:'La receta del bosque',job:20,items:{mucus:12,root:12,leaf:8,plume:6,ore:5}},
  lord:{title:'La espada de la orden',job:20,items:{iron:14,ore:4,claw:8,hide:4,shell:3}},
  hunter:{title:'El señuelo de Sherin',job:17,items:{fluff:7,clover:8,wingDust:4,leaf:2}},
  sniper:{title:'Plumas para el halcón',job:20,items:{feather:15,claw:12,plume:8,tail:5,ore:5}},
  bard:{title:'Las cuerdas del trovador',job:17,items:{root:5,antenna:3,wingDust:3,leaf:2},weapon:'violin'},
  clown:{title:'La última estrofa',job:20,items:{feather:14,plume:8,sand:9,hammer:5,ore:4}},
  dancer:{title:'La audición de Comodo',job:17,items:{fluff:7,hide:4,webfoot:3,leaf:3},weapon:'whip'},
  gypsy:{title:'El baile de la luna',job:20,items:{mucus:12,tail:8,plume:6,orcMark:6,ore:4}},
  wizard:{title:'El examen de la torre',job:17,items:{root:6,spores:9,fungus:4,wingDust:3}},
  high:{title:'Catalizadores arcanos',job:20,items:{ore:5,mucus:14,sand:8,needle:7}},
  sage:{title:'El herbario de Juno',job:17,items:{root:5,leaf:3,wingDust:3,mucus:6},weapon:'grimoire'},
  professor:{title:'La tesis de los elementos',job:20,items:{sand:10,orcNail:7,hammer:6,ore:5}}
};

// Monstruos. Datos de combate en el orden de enemyStats, HP y escala en monsters.
const monsters = {
  drops:{name:'Drops',hp:14,size:1.22,radius:20},
  andre:{name:'Andre',hp:24,size:1.32,radius:22},
  piere:{name:'Pierre',hp:22,size:1.35,radius:22},
  deniro:{name:'Deniro',hp:29,size:1.35,radius:24},
  vitata:{name:'Vitata',hp:21,size:1.42,radius:21},
  ant_egg:{name:'Ant Egg',hp:31,size:1.68,radius:22},
  frilldora:{name:'Frilldora',hp:31,size:1.23,radius:23},
  metaller:{name:'Metaller',hp:26,size:0.87,radius:22},
  side_winder:{name:'Side Winder',hp:33,size:1.49,radius:23},
  mummy:{name:'Mummy',hp:40,size:0.97,radius:26},
  verit:{name:'Verit',hp:34,size:1.06,radius:24},
  ancient_mummy:{name:'Ancient Mummy',hp:300,size:1.26,radius:38},
  maya:{name:'Maya',hp:300,size:1.05,radius:46},
  scorpion_king:{name:'Scorpion King',hp:300,size:1.88,radius:39},
  picky:{name:'Picky',hp:12,size:1.68,radius:17},
  desert_wolf_b:{name:'Baby Desert Wolf',hp:17,size:1.25,radius:20},
  muka:{name:'Muka',hp:24,size:1.08,radius:23},
  scorpion:{name:'Scorpion',hp:23,size:1.08,radius:24},
  pecopeco:{name:'Peco Peco',hp:29,size:.98,bossSize:1.8,radius:28},
  hode:{name:'Hode',hp:30,size:1.16,radius:21},
  sand_man:{name:'Sandman',hp:35,size:1.17,bossSize:2.36,radius:24},
  golem:{name:'Golem',hp:46,size:1.08,radius:30},
  phreeoni:{name:'Phreeoni',size:1.66},
  desert_wolf:{name:'Desert Wolf',hp:34,size:1.2,radius:24},
  kobold_2:{name:'Kobold (martillo)',hp:35,size:1.04,radius:24},
  kobold_3:{name:'Kobold (maza)',hp:27,size:1.04,radius:23},
  kobold_archer:{name:'Kobold Archer',hp:20,size:1.04,radius:21},
  orc_skeleton:{name:'Orc Skeleton',hp:39,size:0.96,radius:25},
  steel_chonchon:{name:'Steel Chonchon',hp:17,size:1.12,radius:18},
  argos:{name:'Argos',hp:27,size:1.06,radius:23},
  argiope:{name:'Argiope',hp:46,size:0.88,radius:29},
  poison_toad:{name:'Poison Toad',hp:28,size:1.03,radius:23},
  hunter_fly:{name:'Hunter Fly',hp:22,size:1.11,radius:19},
  ghoul:{name:'Ghoul',hp:37,size:1,radius:24},
  nightmare:{name:'Nightmare',hp:38,size:0.89,radius:27},
  orc_baby:{name:'Orc Baby',hp:16,size:1.12,radius:20},
  kobold_1:{name:'Kobold',hp:20,size:1.04,radius:23},
  ork_warrior:{name:'Orc Warrior',hp:26,size:.93,radius:26},
  orc_lady:{name:'Orc Lady',hp:25,size:.95,bossSize:1.85,radius:24},
  orc_archer:{name:'Orc Archer',hp:18,size:.9,radius:23},
  orc_zombie:{name:'Orc Zombie',hp:36,size:.95,radius:24},
  high_orc:{name:'High Orc',hp:35,size:1.05,bossSize:1.86,radius:29},
  ork_hero:{name:'Orc Hero',size:1.18},
  orc_lord:{name:'Orc Lord',size:1.91},
  kobold_leader:{name:'Kobold Leader',hp:285,size:1.73,radius:37},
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
  toad:{name:'Toad',size:1.48},
  dragon_fly:{name:'Dragon Fly',size:1.65},
  deviling:{name:'Deviling',size:1.52},
  choco:{name:'Choco',size:1.56},
  savage:{name:'Savage',hp:28,size:1.34,radius:26},
  cat_o_nine_tail:{name:"Cat o' Nine Tails",size:1.36},
  mastering:{name:'Mastering',size:2},
  eclipse:{name:'Eclipse',size:2.5},
  angeling:{name:'Angeling',size:2.35},
  king:{name:'King Poring',size:.95},
  poison_spore:{name:'Poison Spore',hp:18,size:1.19,radius:23},
  elder_wilow:{name:'Elder Willow',hp:25,size:1.1,radius:24},
  bigfoot:{name:'Bigfoot',hp:36,size:.93,radius:32},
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
  return {level,agi,dex,flee:level+agi,hitRate:level+dex,def,mdef,delay,min,max,speed,windup,recovery};
}
const enemyBook = {
  // Valores adaptados al nivel de amenaza del desierto.
  drops:enemyStats(12,3,12,1,2,1.53,11,15,87,.26,.35),
  andre:enemyStats(22,17,26,13,3,1.53,52,63,85,.26,.35),
  piere:enemyStats(23,18,27,12,3,1.53,56,68,94,.26,.35),
  deniro:enemyStats(24,19,39,16,4,1.53,62,74,71,.26,.35),
  vitata:enemyStats(28,20,40,10,12,1.53,60,71,77,.26,.35),
  ant_egg:enemyStats(20,1,1,20,20,1.53,1,2,0,.26,.35),
  frilldora:enemyStats(32,30,47,10,12,1.53,116,146,91,.26,.35),
  metaller:enemyStats(35,22,49,9,10,1.53,101,126,79,.26,.35),
  side_winder:enemyStats(39,39,54,12,9,1.53,135,166,120,.26,.35),
  mummy:enemyStats(42,19,57,16,12,1.53,151,179,56,.26,.35),
  verit:enemyStats(40,19,38,9,8,1.53,139,169,119,.26,.35),
  ancient_mummy:enemyStats(55,19,70,22,18,1.53,258,304,82,.26,.35),
  maya:enemyStats(65,65,80,28,21,1.53,300,362,111,.26,.35),
  scorpion_king:enemyStats(45,31,43,18,13,1.53,236,285,99,.26,.35),
  // Morroc y Geffen usan valores adaptados al combate de veinte minutos.
  picky:        enemyStats( 3, 3,10, 0, 0,1.46,  9, 12, 97,.14,.22),
  desert_wolf_b:enemyStats( 9, 9,21, 0, 0,1.21, 30, 36,124,.12,.21),
  muka:         enemyStats(17,15,20, 5, 5,1.83, 40, 49, 56,.35,.35),
  scorpion:     enemyStats(24,24,32,12, 5,1.17, 80, 91,105,.16,.25),
  pecopeco:     enemyStats(19,13,27, 0, 0,1.32, 50, 64,123,.18,.25),
  hode:         enemyStats(26,26,49, 0,30,1.76, 86,104, 65,.26,.33),
  sand_man:     enemyStats(34,34,38,10,15,1.67,103,126, 75,.29,.34),
  golem:        enemyStats(25,15,15,35, 0,2.28,175,187, 60,.52,.43),
  phreeoni:     enemyStats(69,35,65,10,20,1.11,880,1030,98,.24,.25),
  desert_wolf:  enemyStats(27,27,56, 0,10,1.02,112,134,151,.12,.18),
  kobold_2:enemyStats(38,30,49,18,9,1.65,86,109,81,.34,.4),
  kobold_3:enemyStats(40,41,52,11,8,1.48,71,95,116,.24,.3),
  kobold_archer:enemyStats(42,36,69,7,6,1.75,85,115,83,.32,.3),
  orc_skeleton:enemyStats(33,18,38,12,9,2.05,96,121,54,.45,.4),
  steel_chonchon:enemyStats(30,40,38,10,4,1.44,43,60,121,.21,.23),
  argos:enemyStats(35,26,54,9,8,1.6,71,96,87,.28,.3),
  argiope:enemyStats(46,28,53,17,11,1.93,112,148,65,.4,.4),
  poison_toad:enemyStats(43,35,59,10,10,1.58,77,111,99,.33,.34),
  hunter_fly:enemyStats(48,54,62,8,11,1.26,80,111,130,.23,.25),
  ghoul:enemyStats(44,22,49,9,12,1.87,101,131,86,.33,.38),
  nightmare:enemyStats(50,47,63,13,23,1.55,105,137,119,.28,.34),
  orc_baby:     enemyStats(21,12,24, 5, 5,1.38, 31, 37,105,.14,.21),
  kobold_1:     enemyStats(36,26,40,10, 5,1.27, 57, 81,112,.16,.21),
  ork_warrior:  enemyStats(24,24,34,10, 5,1.63, 68, 82, 94,.29,.31),
  orc_lady:     enemyStats(31,28,49,10,10,1.05, 85,105,117,.15,.2),
  orc_archer:   enemyStats(49,31,65, 5, 5,1.94, 90,118, 78,.35,.31),
  orc_zombie:   enemyStats(24,12,24, 5,10,2.42, 90,110, 42,.55,.44),
  high_orc:     enemyStats(52,46,58,15, 5,1.13,134,166,104,.21,.24),
  ork_hero:     enemyStats(77,50,80,25,20,1.08,810,1110,112,.21,.22),
  orc_lord:     enemyStats(74,55,75,20,25,1.01,930,1250,118,.18,.23),
  kobold_leader:enemyStats(65,43,65,15,10,1.02,160,190,128,.14,.23),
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
  // Invitados del piloto. Atributos adaptados al tramo, en la escala del juego.
  toad:         enemyStats(10, 8,16, 3,10,1.35, 24, 32, 68,.32,.36),
  dragon_fly:   enemyStats(12,32,28, 0,20,1.22, 32, 44,120,.18,.29),
  deviling:     enemyStats(22,34,52, 8,45,1.23,115,170, 88,.27,.31),
  choco:        enemyStats(19,24,32, 0,10,1.34, 67, 96,103,.22,.31),
  savage:       enemyStats(22,15,25,14, 4,1.48,110,145, 93,.33,.36),
  cat_o_nine_tail:enemyStats(27,32,42, 6,18,1.17,145,190,115,.21,.28),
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
  drops:{base:6,job:4,misc:'jelly',gear:'sandals'},
  andre:{base:11,job:7,misc:'shell',gear:'guard'},
  piere:{base:11,job:7,misc:'shell',gear:'glove'},
  deniro:{base:12,job:8,misc:'iron',gear:'mail'},
  vitata:{base:14,job:9,misc:'clover',gear:'clip',food:'honey'},
  ant_egg:{base:6,job:4,misc:'shell',gear:'boots'},
  frilldora:{base:16,job:10,misc:'hide',gear:'muffler'},
  metaller:{base:15,job:9,misc:'antenna',gear:'whip'},
  side_winder:{base:18,job:11,misc:'fang',gear:'katar'},
  mummy:{base:19,job:12,misc:'iron',gear:'guard'},
  verit:{base:18,job:12,misc:'claw',gear:'shoes'},
  ancient_mummy:{base:312,job:204,misc:'iron',gear:'fullplate'},
  maya:{base:325,job:210,misc:'shell',gear:'mirror'},
  scorpion_king:{base:312,job:204,misc:'tail',gear:'criticalring'},
  picky:        {base:6,job:4,misc:'feather',gear:'coat'},
  desert_wolf_b:{base:8,job:5,misc:'fluff',gear:'boots'},
  muka:         {base:9,job:5,misc:'root',gear:'wand',food:'honey',special:'needle'},
  scorpion:     {base:12,job:8,misc:'sting',gear:'stiletto',special:'tail'},
  pecopeco:     {base:13,job:8,misc:'feather',gear:'lance',special:'plume'},
  hode:         {base:14,job:9,misc:'mucus',gear:'muffler',special:'wormhide'},
  sand_man:     {base:16,job:9,misc:'iron',gear:'staff',special:'sand'},
  golem:        {base:16,job:10,misc:'iron',gear:'guard'},
  phreeoni:     {base:760,job:410,misc:'ore',gear:'survivalrod'},
  desert_wolf:  {base:18,job:11,misc:'claw',gear:'firekatar'},
  kobold_2:{base:13,job:8,misc:'claw',gear:'guard'},
  kobold_3:{base:13,job:8,misc:'claw',gear:'stiletto'},
  kobold_archer:{base:13,job:8,misc:'feather',gear:'gakkung'},
  orc_skeleton:{base:15,job:9,misc:'ore',gear:'guard'},
  steel_chonchon:{base:9,job:6,misc:'feather',gear:'boots'},
  argos:{base:13,job:8,misc:'spores',gear:'clip'},
  argiope:{base:17,job:10,misc:'sting',gear:'guard'},
  poison_toad:{base:14,job:9,misc:'spores',gear:'rosary'},
  hunter_fly:{base:14,job:9,misc:'feather',gear:'stiletto'},
  ghoul:{base:15,job:9,misc:'spores',gear:'skullstaff'},
  nightmare:{base:17,job:10,misc:'claw',gear:'rosary'},
  orc_baby:     {base:8,job:5,misc:'fluff',gear:'boots',food:'potion'},
  kobold_1:     {base:10,job:6,misc:'claw',gear:'clip',special:'hammer'},
  ork_warrior:  {base:13,job:8,misc:'iron',gear:'katana',special:'orcFang'},
  orc_lady:     {base:14,job:9,misc:'clover',gear:'gakkung'},
  orc_archer:   {base:12,job:9,misc:'feather',gear:'orcbow'},
  orc_zombie:   {base:15,job:9,misc:'spores',gear:'guard',special:'orcNail'},
  high_orc:     {base:18,job:12,misc:'iron',gear:'mail',special:'orcMark'},
  ork_hero:     {base:340,job:220,misc:'ore',gear:'excalibur'},
  orc_lord:     {base:900,job:475,misc:'ore',gear:'lance'},
  kobold_leader:{base:290,job:186,misc:'claw',gear:'katar'},
  rocker:       {base:8,  job:5,  misc:'clover',gear:'stiletto',special:'antenna'},
  roda_frog:    {base:6,  job:5,  misc:'mucus',gear:'guard',special:'webfoot'},
  creamy:       {base:11, job:7,  misc:'feather',gear:'muffler',special:'wingDust'},
  vocal:        {base:110,job:88, misc:'clover',gear:'katar'},
  smokie:       {base:10, job:6,  misc:'fluff',gear:'stiletto',special:'leaf'},
  yoyo:         {base:13, job:8,  misc:'claw',gear:'boots'},
  zombie:       {base:12, job:7,  misc:'spores',gear:'mail',special:'fang'},
  vagabond_wolf:{base:247,job:176,misc:'claw',gear:'firekatar'},
  mimic:        {base:45,job:35,misc:'feather',gear:'clip'},
  poring:       {base:2,   job:1,   misc:'jelly',   food:'potion',  gear:'coat',special:'largejelly'},
  fabre:        {base:3,   job:2,   misc:'fluff',                  gear:'blade',special:'shell'},
  lunatic:      {base:6,   job:2,   misc:'clover',  food:'potion', gear:'robe'},
  hornet:       {base:9,   job:6,   misc:'sting',   food:'honey',  gear:'bow'},
  wilow:        {base:5,   job:4,   misc:'root',                   gear:'rod'},
  spore:        {base:7,   job:5,   misc:'spores',                 gear:'robe',special:'fungus'},
  poporing:     {base:8,   job:4,   misc:'mucus',   food:'potion',  gear:'mail'},
  wolf:         {base:12,  job:7,  misc:'claw',                   gear:'coat',special:'hide'},
  toad:         {base:30,job:10,misc:'webfoot',food:'potion',gear:'mail'},
  dragon_fly:   {base:60,job:55,misc:'sting',food:'honey',gear:'bow'},
  deviling:     {base:163,job:144,misc:'feather',gear:'rod'},
  choco:        {base:95,job:75,misc:'claw',gear:'bow'},
  savage:       {base:13,job:8,misc:'hide',gear:'mail'},
  cat_o_nine_tail:{base:240,job:155,misc:'claw',food:'honey',gear:'blade'},
  mastering:    {base:30,  job:10,  misc:'jelly',   food:'potion',  gear:'mail'},
  eclipse:      {base:60,  job:55,  misc:'feather',  food:'potion', gear:'bow'},
  angeling:     {base:163, job:144, misc:'feather',                gear:'rod'},
  king:         {base:420, job:220, misc:'jelly',                  gear:'blade'},
  poison_spore: {base:10,  job:6,  misc:'spores',                 gear:'bow'},
  elder_wilow:  {base:12, job:7, misc:'root',                   gear:'mail'},
  bigfoot:      {base:15, job:9, misc:'claw',    food:'honey',  gear:'blade'},
  eddga:        {base:650, job:350, misc:'claw',    food:'honey',  gear:'rod'}
};


// Equipo. min = CL mínimo, job = familia o profesión, weapon = nivel de arma.
const gearSlots = {
  weapon:'Arma', shield:'Escudo', head:'Cabeza alta', headMid:'Cabeza media', headBottom:'Cabeza baja', body:'Armadura',
  cloak:'Capa', feet:'Calzado', ring:'Accesorio I', ring2:'Accesorio II'
};
const starterWeapons = {merchant:'axe',acolyte:'mace',novice:'training', sword:'blade', archer:'bow', mage:'rod', thief:'knife'};
const equipment = {
  catcap:{name:'Gato dormilón',min:2,place:'head',mdef:5,stats:{luck:2}},
  lunacap:{name:'Gorro de Lunatic',min:1,place:'head',hp:8,stats:{agi:1}},
  bearcap:{name:'Gorro de oso',min:3,place:'head',hp:14,stats:{vit:1}},
  witchcap:{name:'Sombrero de bruja',min:6,place:'head',rare:true,sp:10,stats:{int:3}},
  thiefscarf:{name:'Pañuelo de bandido',min:2,place:'head',stats:{agi:1,str:1}},
  wolfcap:{name:'Gorro de lobo del desierto',min:5,place:'head',rare:true,crit:2,stats:{str:2}},
  angelingcap:{name:'Gorro de Angeling',min:6,place:'head',rare:true,hp:16,mdef:4,stats:{vit:2}},
  devilingcap:{name:'Gorro de Deviling',min:8,place:'head',rare:true,stats:{str:2,int:2,agi:1}},
  jester:{name:'Gorro de bufón',min:4,place:'head',sp:6,stats:{luck:3}},
  beret:{name:'Boina de plumas',min:3,place:'head',def:2,stats:{dex:2}},
  poringpack:{name:'Mochila de Poring',min:1,place:'cloak',def:1,pickup:12,stats:{luck:1}},
  bluewings:{name:'Alas de Angeling azul',min:6,place:'cloak',rare:true,def:2,sp:8,stats:{dex:3}},
  fallenwings:{name:'Alas de ángel caído',min:10,place:'cloak',rare:true,crit:3,stats:{str:3,agi:1}},
  urielwings:{name:'Alas de Uriel',min:9,place:'cloak',rare:true,hp:20,def:3,mdef:4,stats:{vit:2}},
  fairywings:{name:'Alas de hada',min:7,place:'cloak',rare:true,sp:12,stats:{agi:2,int:2}},
  saber:{name:'Sable de guardia',min:4,job:'sword',place:'weapon',type:'sword',weapon:2,attack:8,stats:{dex:2}},
  claymore:{name:'Claymore',min:12,job:'sword',place:'weapon',type:'twoHandSword',weapon:3,attack:17,rare:true,stats:{str:3}},
  composite:{name:'Arco compuesto',min:4,job:'archer',place:'weapon',type:'bow',weapon:1,attack:7,stats:{agi:2}},
  elvenbow:{name:'Arco élfico',min:14,job:'hunter',place:'weapon',type:'bow',weapon:3,attack:15,rare:true,crit:3,stats:{agi:3}},
  arcwand:{name:'Vara arcana',min:6,job:'mage',place:'weapon',type:'rod',weapon:2,attack:8,sp:12},
  skullstaff:{name:'Báculo de calavera',min:12,job:'mage',place:'weapon',type:'rod',weapon:3,attack:12,rare:true,stats:{dex:4,int:2}},
  assassindagger:{name:'Daga del asesino',min:9,job:'assassin',place:'weapon',type:'dagger',weapon:3,attack:13,rare:true,crit:3,stats:{agi:2}},
  angeldagger:{name:'Daga angelical',min:6,job:'novice',place:'weapon',type:'dagger',weapon:2,attack:10,mdef:3,stats:{int:2}},
  fullplate:{name:'Armadura de placas',min:10,job:'knight',place:'body',rare:true,hp:25,def:9,stats:{vit:2}},
  leather:{name:'Chaqueta de cuero',min:2,place:'body',def:3,hp:10,stats:{agi:1}},
  silkrobe:{name:'Sotana de seda',min:4,place:'body',mdef:6,def:2,sp:9},
  buckler:{name:'Rodela',min:4,place:'shield',def:3,stats:{dex:2}},
  mirror:{name:'Escudo espejo',min:9,place:'shield',rare:true,def:4,mdef:8},
  hood:{name:'Capucha de viaje',min:1,place:'cloak',def:1,mdef:1,stats:{agi:1}},
  sandals:{name:'Sandalias',min:1,place:'feet',def:1,sp:4},
  shoes:{name:'Zapatos de cuero',min:3,place:'feet',hp:10,def:2},
  tidal:{name:'Botas de marea',min:8,place:'feet',rare:true,mdef:4,def:3,hp:12},
  brooch:{name:'Broche de agilidad',min:3,place:'ring',stats:{agi:2}},
  earring:{name:'Pendiente de sabio',min:3,place:'ring',stats:{int:2}},
  glove:{name:'Guante de puntería',min:3,place:'ring',stats:{dex:2}},
  rosary:{name:'Rosario',min:4,place:'ring',mdef:3,stats:{luck:2}},
  criticalring:{name:'Anillo crítico',min:8,place:'ring',rare:true,crit:4},
  goldring:{name:'Anillo de oro',min:4,place:'ring',stats:{str:2}},
  poringhat:{name:'Gorro de Poring',min:1,place:'head',def:1,hp:10,stats:{luck:1}},
  froghat:{name:'Gorro de rana',min:1,place:'head',def:2,stats:{agi:2}},
  raccoon:{name:'Gorro de mapache',min:1,place:'head',def:1,stats:{dex:2,luck:2}},
  pecoband:{name:'Cinta de Peco Peco',min:1,place:'head',stats:{agi:3,dex:1}},
  orchelm:{name:'Casco de orco',min:1,place:'head',def:4,stats:{str:2,vit:1}},
  knife:{name:'Knife',icon:'dagger',job:'thief',min:1,place:'weapon',type:'dagger',weapon:1,attack:3},
  stiletto:{name:'Stiletto',job:'thief',min:4,place:'weapon',type:'dagger',weapon:2,attack:10,stats:{agi:2}},
  katar:{name:'Katar',job:'assassin',min:1,place:'weapon',type:'katar',weapon:2,attack:11,stats:{luck:2}},
  firekatar:{rare:true,name:'Katar de fuego',job:'assassin',min:10,place:'weapon',type:'katar',element:'fire',weapon:3,attack:15,stats:{agi:2}},
  bunny:{name:'Bunny Band',min:1,place:'head',def:1,stats:{luck:2,agi:1}},
  sporehat:{name:'Spore Hat',min:1,place:'head',def:2,stats:{vit:2}},
  gladius:{name:'Gladius',job:'novice',min:8,place:'weapon',type:'dagger',weapon:3,attack:14,stats:{str:2}},
  excalibur:{rare:true,name:'Excalibur',job:'knight',min:18,place:'weapon',type:'sword',weapon:4,attack:19,stats:{str:2,luck:3}},
  training:{name:'Arco de aprendiz', icon:'bow', job:'novice', min:1, place:'weapon', type:'bow', weapon:1, attack:2},
  dagger:{name:'Daga de aprendiz', job:'novice', min:1, place:'weapon', type:'dagger', weapon:1, attack:3, stats:{str:1}},
  shirt:{name:'Camisa de algodón', min:1, place:'body', hp:8, def:1},
  blade:{name:'Sable', job:'sword', min:1, place:'weapon', type:'sword', weapon:1, attack:4},
  katana:{name:'Katana', job:'sword', min:6, place:'weapon', type:'twoHandSword', weapon:1, attack:10, stats:{str:1}},
  lance:{name:'Lanza de caballería', job:'knight', min:13, place:'weapon', type:'spear', weapon:3, attack:18, stats:{str:2}},
  mail:{name:'Cota de malla', job:'sword', min:5, place:'body', hp:18, def:7, stats:{vit:1}},
  helm:{name:'Yelmo', job:'sword', min:8, place:'head', def:4, stats:{str:1}},
  bow:{name:'Arco largo', icon:'longbow', job:'archer', min:1, place:'weapon', type:'bow', weapon:1, attack:4},
  violin:{name:'Violín de trovador',job:'bard',min:1,place:'weapon',type:'instrument',weapon:2,attack:8,sp:5,stats:{dex:1}},
  harp:{name:'Arpa de las mareas',job:'bard',min:14,place:'weapon',type:'instrument',weapon:3,attack:15,rare:true,sp:9,stats:{dex:2,int:2}},
  whip:{name:'Látigo de Comodo',job:'dancer',min:1,place:'weapon',type:'whip',weapon:2,attack:8,stats:{agi:2}},
  rosewhip:{name:'Látigo de la reina',job:'dancer',min:14,place:'weapon',type:'whip',weapon:3,attack:15,rare:true,crit:4,stats:{agi:2,dex:1}},
  crossbow:{name:'Ballesta', job:'archer', min:6, place:'weapon', type:'bow', weapon:2, attack:9, stats:{dex:1}},
  gakkung:{name:'Arco Gakkung', job:'archer', min:11, place:'weapon', type:'bow', weapon:3, attack:14},
  orcbow:{rare:true,name:'Arco orco', job:'hunter', min:16, place:'weapon', type:'bow', weapon:3, attack:18, stats:{dex:2}},
  coat:{name:'Manto de cazador', job:'archer', min:5, place:'cloak', hp:16, def:3, stats:{agi:1}},
  applearcher:{name:'Manzana del arquero', job:'archer', min:9, place:'head', stats:{dex:3}},
  rod:{name:'Vara de fuego', job:'mage', min:1, place:'weapon', type:'rod', weapon:1, attack:4},
  wand:{name:'Varita mágica', job:'mage', min:5, place:'weapon', type:'rod', weapon:2, attack:7, stats:{int:1}},
  staff:{name:'Báculo', job:'mage', min:9, place:'weapon', type:'rod', weapon:2, attack:10, stats:{int:2}},
  grimoire:{name:'Grimorio de Juno',job:'sage',min:1,place:'weapon',type:'book',weapon:2,attack:9,sp:8,stats:{agi:2,int:1}},
  survivalrod:{rare:true,name:'Vara del superviviente', job:'wizard', min:15, place:'weapon', type:'rod', weapon:3, attack:14, hp:18, stats:{int:3}},
  robe:{name:'Túnica de seda', job:'mage', min:5, place:'body', hp:16, def:3, mdef:8},
  circlet:{name:'Diadema', job:'mage', min:8, place:'head', def:2, mdef:3, stats:{int:1}},
  angelguard:{name:'Protección angelical', job:'novice', min:7, place:'body', hp:24, def:4, mdef:6, stats:{vit:1}},
  guard:{name:'Escudo de mano', min:3, place:'shield', def:4},
  boots:{name:'Botas', min:4, place:'feet', def:3, stats:{agi:1}},
  muffler:{name:'Bufanda', min:6, place:'cloak', def:2, mdef:3},
  clip:{name:'Broche', min:5, place:'ring', stats:{int:1}}
};
const extraDrops = {
  picky:['sandals','glove'],
  desert_wolf_b:['leather'],
  muka:['gladius','katar','arcwand','shoes'],
  scorpion:['crossbow','staff','assassindagger','whip'],
  pecopeco:['stiletto','crossbow','composite'],
  hode:['buckler','angeldagger'],
  sand_man:['muffler','katar','skullstaff','earring'],
  golem:['mail','survivalrod','orcbow','mirror','fullplate','buckler'],
  phreeoni:['firekatar','excalibur','gakkung','gladius','criticalring','goldring','rosewhip'],
  desert_wolf:['gladius','gakkung','katana','staff','assassindagger','claymore'],
  kobold_2:['saber','boots'],
  kobold_3:['brooch','criticalring'],
  kobold_archer:['elvenbow','glove'],
  orc_skeleton:['mirror','skullstaff'],
  steel_chonchon:['muffler','clip'],
  argos:['boots','glove'],
  argiope:['fullplate','mirror'],
  poison_toad:['muffler','clip'],
  hunter_fly:['firekatar','gladius'],
  ghoul:['rosary','saber'],
  nightmare:['survivalrod','silkrobe'],
  orc_baby:['leather'],
  kobold_1:['stiletto','boots','criticalring','brooch'],
  ork_warrior:['claymore','buckler'],
  orc_lady:['muffler','clip','silkrobe','rosewhip'],
  orc_archer:['elvenbow','glove'],
  orc_zombie:['skullstaff','rosary'],
  high_orc:['orcbow','lance','gakkung','fullplate','saber'],
  ork_hero:['angelguard','survivalrod','orcbow','firekatar','claymore','goldring'],
  orc_lord:['firekatar','excalibur','survivalrod','orcbow','gladius','fullplate','saber','muffler','criticalring','boots'],
  kobold_leader:['staff','lance','gakkung','criticalring','assassindagger','mirror'],
  rocker:['composite','glove','violin'],
  roda_frog:['tidal','sandals'],
  creamy:['tidal','clip','stiletto','earring'],
  vocal:['boots','katana','crossbow','staff','harp'],
  smokie:['brooch'],
  yoyo:['katar','muffler','goldring','whip'],
  zombie:['firekatar','lance','rosary','skullstaff'],
  vagabond_wolf:['gakkung','survivalrod','lance','gladius','elvenbow','leather'],
  mimic:['guard','gladius','boots','criticalring','poringpack','harp'],
  poring:['guard','clip','angelguard','sandals','poringpack'],
  fabre:['katana','boots','gladius','hood','saber'],
  lunatic:['muffler','wand','dagger','leather'],
  hornet:['crossbow','glove'],
  wilow:['wand','staff','earring','arcwand'],
  spore:['clip','boots','shoes','silkrobe'],
  poporing:['muffler','guard','brooch'],
  wolf:['katana','gakkung','leather','saber'],
  mastering:['angelguard','gladius','poringpack'],
  eclipse:['crossbow','composite'],
  angeling:['angelguard','staff','angeldagger'],
  king:['excalibur','katana','gakkung','criticalring'],
  poison_spore:['gakkung','orcbow','silkrobe'],
  elder_wilow:['grimoire','survivalrod','staff','arcwand'],
  bigfoot:['lance','boots','tidal','mirror'],
  eddga:['excalibur','orcbow','survivalrod','lance','elvenbow','shoes']
};

// Kafra ofrece una selección. Otros modelos son exclusivos del taller y las rutas.
// Los dos candidatos dan acceso al mismo equipo de tramo.
for(const region of Object.values(regions))for(const {boss,alternate} of region.sectors)
  if(alternate)extraDrops[alternate]=extraDrops[boss];
const drawGear={
  normal:['poringpack','saber','composite','arcwand',
    'angeldagger','stiletto','leather','silkrobe','mail','buckler','hood','muffler','sandals','shoes',
    'boots','brooch','earring','glove','rosary','goldring'],
  rare:['angelingcap','devilingcap','witchcap','urielwings','bluewings','fallenwings','fairywings',
    'claymore','elvenbow','skullstaff','assassindagger','fullplate','mirror','tidal','criticalring']
};

// Efectos clásicos a escala de expedición. Los efectos únicos no se acumulan.
const cardTable = {
  drops:{stats:{dex:1},text:'DEX +1'},
  andre:{stats:{str:2},text:'STR +2'},
  piere:{stats:{agi:2},text:'AGI +2'},
  deniro:{stats:{vit:2},text:'VIT +2'},
  vitata:{stats:{int:2},text:'INT +2'},
  ant_egg:{hp:28,text:'HP +28'},
  frilldora:{stats:{agi:3},text:'AGI +3'},
  metaller:{sp:14,text:'SP +14'},
  side_winder:{crit:3,text:'CRIT +3 %'},
  mummy:{stats:{dex:3},text:'DEX +3'},
  verit:{hp:35,text:'HP +35'},
  ancient_mummy:{stats:{vit:4},text:'VIT +4'},
  maya:{hp:58,text:'HP +58'},
  scorpion_king:{crit:5,text:'CRIT +5 %'},
  picky:{stats:{str:1},attack:2,text:'STR +1 · daño físico +2 %'},
  desert_wolf_b:{stats:{int:2},text:'INT +2'},
  muka:{hp:18,stats:{vit:1},text:'HP +18 · VIT +1'},
  scorpion:{skill:'tf_invenom',text:'Concede Envenom 1'},
  pecopeco:{hp:25,text:'HP +25'},
  hode:{stats:{vit:2},sp:5,text:'VIT +2 · SP +5'},
  sand_man:{stats:{int:2},sp:8,text:'INT +2 · SP +8'},
  golem:{stats:{vit:3},hp:16,text:'VIT +3 · HP +16'},
  phreeoni:{stats:{dex:6},crit:3,text:'DEX +6 · crítico +3 %'},
  desert_wolf:{attack:7,stats:{str:1},text:'Daño físico +7 % · STR +1'},
  kobold_2:{hp:35,stats:{vit:1},text:'HP +35 · VIT +1'},
  kobold_3:{crit:3,stats:{agi:1},text:'Crítico +3 % · AGI +1'},
  kobold_archer:{stats:{dex:2},hp:15,text:'DEX +2 · HP +15'},
  orc_skeleton:{stats:{vit:2},hp:20,text:'VIT +2 · HP +20'},
  steel_chonchon:{dodge:2,stats:{agi:1},text:'Esquiva perfecta +2 % · AGI +1'},
  argos:{stats:{dex:1,agi:2},text:'DEX +1 · AGI +2'},
  argiope:{hp:50,stats:{vit:1},text:'HP +50 · VIT +1'},
  poison_toad:{stats:{int:2,vit:1},text:'INT +2 · VIT +1'},
  hunter_fly:{attack:4,stats:{agi:1},text:'Daño físico +4 % · AGI +1'},
  ghoul:{hp:35,stats:{str:1},text:'HP +35 · STR +1'},
  nightmare:{stats:{int:2,agi:1},text:'INT +2 · AGI +1'},
  orc_baby:{dodge:3,hp:10,text:'Esquiva perfecta +3 % · HP +10'},
  kobold_1:{crit:4,stats:{str:1},text:'Crítico +4 % · STR +1'},
  ork_warrior:{stats:{str:2,vit:1},text:'STR +2 · VIT +1'},
  orc_lady:{attack:5,stats:{agi:1},text:'Daño físico +5 % · AGI +1'},
  orc_archer:{stats:{dex:3},text:'DEX +3'},
  orc_zombie:{skill:'detox',text:'Concede Detoxify'},
  high_orc:{skill:'sm_magnum',text:'Concede Magnum Break 1'},
  ork_hero:{stats:{vit:4},dodge:3,text:'VIT +4 · esquiva perfecta +3 %'},
  orc_lord:{stats:{str:3},attack:9,text:'STR +3 · daño físico +9 %'},
  kobold_leader:{pair:'kobold_1',crit:5,text:'Crítico +5 % · con Kobold, FLEE +18'},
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
  toad:{hp:18,text:'HP +18'},
  dragon_fly:{stats:{agi:2},text:'AGI +2'},
  deviling:{stats:{int:2},sp:8,text:'INT +2 · SP +8'},
  choco:{stats:{dex:2},text:'DEX +2'},
  savage:{stats:{vit:2},text:'VIT +2'},
  cat_o_nine_tail:{crit:3,text:'Crítico +3'},
  mastering:{stats:{luck:1},pair:'poring',text:'LUK +1 · con Poring, FLEE +18'},
  eclipse:{stats:{vit:1},pair:'lunatic',text:'VIT +1 · con Lunatic, FLEE +18'},
  angeling:{text:'Daño mágico recibido −25 %'},
  king:{text:'Corte real · +12 % de daño contra jefes'},
  poison_spore:{skill:'tf_invenom',text:'Concede Envenom 1 · si ya lo tienes, +1 rango'},
  elder_wilow:{stats:{int:2},text:'INT +2'},
  bigfoot:{text:'−30 % de daño de insectos'},
  eddga:{text:'Endure permanente · inmune a ralentización · HP −20 %'},
  mimic:{text:'0,4 % base por baja de encontrar una caja de materiales'}
};
