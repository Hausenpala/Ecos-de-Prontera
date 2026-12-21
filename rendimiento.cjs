'use strict';
// Se ejecuta solo desde navegador.cjs, dentro de un perfil temporal.
// Se reemplaza el bucle normal sin jugar, guardar ni conceder recompensas.
async function prepare(light){
  const raf=window.requestAnimationFrame.bind(window);
  window.requestAnimationFrame=f=>f===animate?0:raf(f);
  await new Promise(raf);
  if(light)return;
  zone='field';$('game').className=zone;hudBars.layout();
  run.route='campo';run.sector=run.stage=3;run.landSeed=2177;
  run.time=sectorLength()*.99;run.chests=[];
  loadSector();resize();updateCharacter();
  return {resolucion:scene.width+' × '+scene.height,region:currentSector().name,radar:radio.map};
}

async function measure(count,burst){
  const step=1/60,warmup=45,total=180;
  let seed=2177;
  Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  enemies=[];run.order=0;run.timing=null;
  const start=run.navigation.safePoint(...arrival);
  Object.assign(hero,start);
  const origin=sectorLength()*.99;
  run.time=origin;
  for(let i=0;i<count;i++){
    const angle=i*2.4,r=50+Math.sqrt(Math.random())*470;
    const m=spawn(0,angle,r);
    m.nextHit=m.nextSkill=Infinity;
    if(i%3===0)m.hp--;
    if(burst&&i%32===0)m.cast={max:1,age:-.45,name:'Fire Bolt'};
  }
  run.drops=enemies.filter((_,i)=>i%4===0).map(m=>({
    x:m.x,y:m.y,kind:'supply',id:'iron',icon:'iron',name:'Hierro',color:'#aaddff',n:1,at:0
  }));
  numbers=[];effects=[];
  if(burst){
    for(const [i,m] of enemies.slice(0,24).entries()){
      floatText(187+i,m.x,m.y-57,'#fff',21);
      if(i<12)effects.push({type:'defeat',x:m.x,y:m.y,scale:m.scale,poses:falls.deaths[m.kind][0],life:.12,max:.21});
      if(i<4)effects.push({type:'fire',x:m.x,y:m.y,radius:130,life:.23,max:.42});
    }
  }
  const cold=[];
  const samples={ia:[],dibujo:[],hud:[],trabajo:[],intervalo:[]};
  const frame=()=>new Promise(requestAnimationFrame);
  let last=await frame();
  for(let i=0;i<warmup+total;i++){
    const t0=performance.now();
    recordFrame(run,last,enemies.length);
    elapsed=i*step;run.time=origin+elapsed;
    hero.x=start.x+Math.sin(i*.022)*120;hero.y=start.y+Math.sin(i*.032)*56;follow(i?step:1);
    moveEnemies(step);
    if(burst)for(const e of effects)e.life=e.max*(1-i%25/25);
    const t1=performance.now();
    draw();
    const t2=performance.now();
    updateHUD();
    const t3=performance.now(),stamp=await frame();
    if(i<warmup)cold.push(stamp-last);
    else{
      samples.ia.push(t1-t0);samples.dibujo.push(t2-t1);
      samples.hud.push(t3-t2);samples.trabajo.push(t3-t0);samples.intervalo.push(stamp-last);
    }
    last=stamp;
  }
  function summary(values){
    values.sort((a,b)=>a-b);
    return [.5,.95,.99,1].map(q=>+values[Math.ceil(q*values.length)-1].toFixed(2)).join(' / ');
  }
  return {enemigos:count,efectos:burst,inicio:cold.slice(0,5).map(Math.round),calentamiento:summary(cold),tintes:enemies.filter(m=>m.elite||m.variant).length,
    ...Object.fromEntries(Object.entries(samples).map(([k,v])=>[k,summary(v)])),
    memoriaTintesMiB:+((run.tintBytes||0)/1048576).toFixed(1),
    sobre25ms:samples.intervalo.filter(v=>v>25).length,
    posicion:enemies.reduce((sum,m)=>sum+Math.round(100*m.x)+Math.round(100*m.y),0)};
}

// Nueve blancos sin oleadas. Assassin usa el campo real con HP controlados.
async function payon(sector,poison,fallsOn){
  let seed=2177;
  Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  zone='field';$('game').className=zone;hudBars.layout();
  profile=initRoster(loadProfile({unlocked:['thief','assassin'],selected:'thief'}));
  run.route=mapId='payon';run.sector=run.stage=sector;run.kills=run.order=0;
  run.bosses=itinerary(mapId);run.landSeed=2177;
  run.chests=[];run.drops=[];run.marks=[];run.portal=run.boss=null;
  run.time=run.lastActive=140;run.sectorStart=0;run.clLevel=1;run.catchUp=1;
  run.fallAtlas=null;
  loadSector();
  Object.assign(hero,{job:'assassin',level:40,jobLevel:15,attack:null,cast:null,x:arrival[0],y:arrival[1]});
  initSkills();
  if(poison)hero.skills.tf_invenom=5;
  recalculate();hero.sp=hero.maxSp;
  enemies=[];effects=[];numbers=[];
  const near=(x,y,kind)=>spawn(0,0,0,kind,{x:hero.x+x,y:hero.y+y});
  for(let i=0;i<(sector===2?5:6);i++)near(220*Math.sin(i),220*Math.cos(i),regions.payon.mobs[i]);
  if(sector===2)spawn(3,0,160,'bigfoot',{x:hero.x-164,y:hero.y});
  resize();updateCharacter();follow(1);
  const frame=()=>new Promise(requestAnimationFrame);
  for(let i=0;i<32;i++){draw();updateHUD();await frame()}
  let last=await frame();
  const gaps={base:0,baja:0,caida:0,recogida:0},stalls=[];
  let animated=0;
  for(let i=0;i<216;i++){
    const begin=performance.now(),t=i%72;
    run.time=140+i/60;elapsed=i/60;
    for(const e of effects)e.life-=1/60;
    effects=effects.filter(e=>e.life>0);
    for(const n of numbers){n.life-=1/60;n.y-=1}
    numbers=numbers.filter(n=>n.life>0);
    const prev=run.drops.length,kills=run.kills;
    updateDrops();
    if(t===8){
      const k=Math.floor(i/72);
      for(let j=0;j<3;j++){
        const m=near(28+8*j,8*j,['wolf','spore','smokie','yoyo','wilow'][(j+k)%5]);
        m.hp=1;m.flee=-500;
      }
      hero.sp=hero.maxSp;
      if(poison)hero.skillReady.tf_invenom=0;
    }
    if(hero.attack&&(hero.attack.age+=1/60)>.25)hero.attack=null;
    if(poison)updateSkills(1/60);
    else if(t===9)for(const m of enemies.slice(-3))damageMob(m,500,0,false,true,false,'neutral');
    enemies=enemies.filter(m=>m.hp>0);
    const dying=effects.some(e=>e.type==='defeat');
    if(run.kills!==kills){
      if(poison&&!hero.fields.length)throw Error('Baja fuera de Envenom');
      if(!dying)throw Error('Sin pose de caída');
    }
    if(!fallsOn)effects=effects.filter(e=>e.type!=='defeat');
    else if(dying)animated++;
    const kind=run.kills!==kills?'baja':dying?'caida':prev>run.drops.length?'recogida':'base';
    const mid=performance.now();
    draw();updateHUD();
    const end=performance.now(),stamp=await frame();
    const gap=+(stamp-last).toFixed(1);
    gaps[kind]=Math.max(gaps[kind],gap);
    if(gap>35||kind==='baja')stalls.push([i,kind,gap,+(mid-begin).toFixed(1),+(end-mid).toFixed(1)]);
    last=stamp;
  }
  if(run.kills!==9)throw Error('Bajas en Payon '+run.kills+' de 9');
  return {payon:sector+1,poison,fallsOn,animated,bajas:run.kills,gaps,picos:stalls.slice(0,10)};
}

module.exports=async (js,capture)=>{
  if(process.argv.includes('--payon')){
    await js('('+prepare.toString()+')(true)');
    for(const args of [[0,true,true],[0,true,false],[0,false,true],[2,true,true]]){
      const data=await js('('+payon.toString()+')('+args.join(',')+')');
      console.log(JSON.stringify(data));
    }
    return;
  }
  console.log(await js('('+prepare.toString()+')()'));
  console.log('Milisegundos · mediana / p95 / p99 / máximo · 180 cuadros tras 45 de calentamiento');
  const cases=process.argv.includes('--carga')?[[320,true]]:[[55,false],[175,false],[320,false],[320,true]];
  for(const args of cases)console.log(await js('('+measure.toString()+')('+args.join(',')+')'));
  await capture({x:0,y:0,width:1920,height:1080,scale:1});
  const report=await js("pause();document.querySelector('#dialog details:last-of-type')?.textContent");
  if(!report?.includes('176 o más')||!report.includes('FPS')||!report.includes('320 enemigos · 80 objetos'))throw Error('Falta la medición de la oleada en pausa');
  await js("document.querySelector('#dialog details:last-of-type summary').click()");
  await capture({x:650,y:140,width:620,height:800,scale:1});
};

// Consultar únicamente el navegador temporal recién iniciado.
module.exports.gpu=async url=>{
  const ws=new WebSocket(url);
  try{
    const gpu=await new Promise((resolve,reject)=>{
      const timer=setTimeout(()=>reject(Error('Tiempo de GPU agotado')),5000);
      ws.onopen=()=>ws.send(JSON.stringify({id:1,method:'SystemInfo.getInfo'}));
      ws.onerror=()=>{clearTimeout(timer);reject(Error('Sin información GPU'))};
      ws.onmessage=event=>{
        const data=JSON.parse(event.data);
        if(data.id!==1)return;
        clearTimeout(timer);resolve(data.result?.gpu);
      };
    });
    const flags=gpu?.featureStatus;
    console.log({canvas:flags?.['2d_canvas']??flags?.canvas,composicion:flags?.gpu_compositing,raster:flags?.rasterization,
      adaptador:gpu?.devices?.[0]?.deviceString});
  }catch(e){console.log(e.message)}
  finally{ws.close()}
};
