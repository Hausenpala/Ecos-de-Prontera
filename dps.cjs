'use strict';
// Banco aislado. El reloj y los ataques avanzan como en partida, sin render ni perfil real.
const env=require('./tests.cjs');
function measure(){
  ready=muted=true;zone='field';
  const builds=[
    ['priest','highpriest','int','al_holylight pr_magnus pr_turn pr_lex','hp_purity hp_exorcist'],
    ['monk','champion','str','mo_triple mo_chain mo_spheres mo_finger mo_investigate','ch_palm'],
    ['wizard','high','int','mg_firebolt mg_coldbolt wz_jupitel wz_stormgust mg_srecovery','hw_napalmvulcan'],
    ['knight','lord','str','sm_bash sm_magnum sm_sword kn_bowlingbash','lk_headcrush lk_jointbeat'],
    ['assassin','cross','agi','as_sonicblow as_katar tf_invenom as_venomdust as_venomknife','asc_breaker asc_meteorassault'],
    ['rogue','stalker','agi','tf_double tf_invenom rg_backstab rg_raid','st_shadow'],
    ['rogue','stalker','agi','tf_double tf_invenom rg_weapon rg_armor','st_shadow st_strip'],
    ['hunter','sniper','dex','ac_double ac_owl ac_shower ht_falcon ht_blitzbeat','sn_falconassault sn_sharpshooting']
  ];
  function sample(route,build,level,reverse,seed,cl=10,invest=false){
    const [base,advanced,main,list,extra]=build,job=level>=80?advanced:base,family=jobs[job].family;
    const weapon={priest:'staff',monk:'knuckle',wizard:'staff',knight:'katana',assassin:'katar',rogue:'stiletto',hunter:'crossbow'}[base];
    const order=(list+(job===advanced?' '+extra:'')).split(' ');
    if(reverse)order.reverse();
    Math.random=landscapeRandom(seed);
    profile=initRoster({...emptyProfile(),selected:family,unlocked:Object.keys(jobs)});
    const familyData=career(profile,job);
    familyData.xp=characterXP(cl);
    let points=invest?clBudget(profile,job):0;
    for(const id of ['force','haste','critical',...talentIds.filter(k=>!['force','haste','critical'].includes(k))]){
      const n=Math.min(talentLimit(id),points);
      profile.clRanks[family][id]=n;points-=n;
    }
    run={time:900,sectorStart:600,duration:900,route,sector:2,stage:3,bosses:itinerary(route),marks:[],order:0,startCL:characterLevel(profile,job),challenge:'medium'};
    assert(equipGear(profile,job,run.startCL,storeEquipment(profile,weapon,'campo'),'weapon',true),weapon);
    const powers={str:1,agi:1,int:1,vit:1,dex:1,luck:1};
    for(const key of [main,'dex',main==='agi'?'str':'agi','vit'])powers[key]=Math.round(level*(key===main?.87:key==='vit'?.22:.42));
    hero={x:500,y:500,vx:0,vy:0,face:0,traits:{},powers,job,level,pastJob:level===85?33:14,jobLevel:level===45?10:20,cooldown:0,invincible:0};
    effects=[];numbers=[];enemies=[];
    initSkills();
    hero.skills={};
    for(const id of order)hero.skills[id]=Math.min(lab.book[id].max,level===45?3:5);
    const s=hero.stats=statsFor(hero,profile);
    hero.hp=hero.maxHp=s.hp;hero.sp=hero.maxSp=s.sp;
    syncSkills();
    hero.autoSkills.sort((a,b)=>order.indexOf(a)-order.indexOf(b));
    const m=spawn(3,0,0,null,{x:540,y:500});
    assert.equal(m.stage,4);
    const hp=m.totalHp||m.hp;
    m.style=null;m.phase=0;m.hp=m.maxHp=1e8;
    const seconds=30,dt=1/30;
    for(let tick=0;tick<seconds*30;tick++){
      run.time+=dt;
      hero.sp=Math.min(hero.maxSp,hero.sp+hero.stats.regen*dt);
      m.x=540;m.y=500;
      autoAttack(dt);
      tickGearVenom(m);tickGear(dt);
      tickVisuals(effects,dt,false);tickVisuals(numbers,dt,true);
    }
    const dps=(1e8-m.hp)/seconds;
    assert(Number.isFinite(dps)&&dps>0,job+' '+route);
    return {job,hp,dps};
  }
  const rows=[];
  for(const route of routes)for(const level of [45,65,85])for(const build of builds){
    const orders=[false,true].map(reverse=>{
      const series=[17,28,39].map(seed=>sample(route,build,level,reverse,seed));
      return series.sort((a,b)=>a.dps-b.dps)[1];
    });
    rows.push({route,level,job:orders[0].job+(build[0]==='rogue'?(build[3].includes('rg_weapon')?' · Strip':' · emboscada'):''),hp:orders[0].hp,dps:orders.map(o=>Math.round(o.dps))});
  }
  const progression=[];
  for(const cl of [1,10,20,30,40,50]){
    const pairs=builds.map(build=>{
      const control=[false,true].map(invest=>{
        const values=Array.from({length:11},(_,i)=>17+11*i).map(seed=>sample('campo',build,85,false,seed,cl,invest).dps);
        return values.sort((a,b)=>a-b)[5];
      });
      return 100*(control[1]/control[0]-1);
    });
    progression.push([cl,2*cl,...pairs.map(n=>n.toFixed(1)+' %')]);
  }
  return {builds,rows,progression};
}
const {builds,rows,progression}=require('node:vm').runInContext('('+measure.toString()+')()',env);
const report=['# DPS de referencia','','Generar desde la raíz con `node dps.cjs --actualizar`. Cada celda muestra DPS con prioridad directa e inversa, mediana de tres semillas por orden. Ataques básicos, SP, tiempos de casteo, campos y defensas reales durante 30 s a 30 Hz. Armas sin refinar por familia, en orden de la tabla de prioridades, Báculo, Knuckle Duster, Báculo, Katana, Katar, dos Stiletto y Ballesta. Rogue y Stalker se comparan con y sin Strip. Intimidate queda fuera de la rotación automática. Sin mejoras permanentes. Nivel 45 con rangos hasta 3, niveles 65 y 85 hasta 5. A 85 se añade la especialización avanzada. Se cuenta la maestría de 14 puntos previos o 33 en trascendidos. CL 10 en la tabla general. Atributo principal al 87 % del nivel, secundarios al 42 % y VIT al 22 %.','','MVP inmóvil en Media, siempre a alcance, sin fases, curación propia del jefe ni interrupciones. El tiempo teórico divide HP por la mediana de los resultados a nivel 85. Sirve para comparar rotaciones, no predice la duración de una pelea. Las configuraciones son muestras sintéticas, sin simular las elecciones al subir de Job.','','| Región | HP | DPS central | Segundos teóricos |','|---|---:|---:|---:|'];
for(const route of new Set(rows.map(r=>r.route))){
  const all=rows.filter(r=>r.route===route&&r.level===85);
  const values=all.flatMap(r=>r.dps).sort((a,b)=>a-b);
  const median=(values[values.length/2-1]+values[values.length/2])/2;
  const line=[route,all[0].hp,median,(all[0].hp/median).toFixed(1)].join(' | ');
  console.log(line);report.push('| '+line+' |');
}
report.push('','| Región | Nivel | Profesión | Directa / inversa |','|---|---:|---|---:|');
for(const r of rows)report.push('| '+[r.route,r.level,r.job,r.dps.join(' / ')].join(' | ')+' |');
report.push('','## Prioridades','');
for(const [job,advanced,main,list,extra] of builds)report.push('- '+job+' → '+advanced+' ('+main+') `'+list+'` + `'+extra+'`');
report.push('','## CL y Kafra · puntos permanentes','','Dos puntos por CL desde CL 1 hasta 50. Se invierten primero 10 en Daño, 10 en Velocidad de ataque, 10 en Daño crítico y el resto en orden de catálogo. Se compara cada CL con su control sin rangos, mismo equipo, nivel base 85, orden directo y King Poring. Cada valor compara dos medianas de once semillas. No mide utilidad, supervivencia o ahorro de fichas.','','| CL | Puntos | '+builds.map(b=>b[1]+(b[0]==='rogue'?(b[3].includes('rg_weapon')?' Strip':' emboscada'):'')).join(' | ')+' |','|---:|---:|'+builds.map(()=>'---:|').join(''));
for(const row of progression)report.push('| '+row.join(' | ')+' |');
if(process.argv.includes('--actualizar'))require('node:fs').writeFileSync(__dirname+'/docs/DPS.md',report.join('\n')+'\n');
