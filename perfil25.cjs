'use strict';
// Pruebas sintéticas, solo en el navegador temporal de navegador.cjs.
async function setup(){
  const raf=requestAnimationFrame.bind(window);
  window.requestAnimationFrame=f=>f===animate?0:raf(f);
  await new Promise(raf);
  let seed=2177;
  Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  await Promise.all(Object.values(routeSheets).map(loadRouteSheet));
  persistent=false;zone='field';$('game').className=zone;
  run.route=mapId='campo';run.landSeed=2177;run.time=22;run.chests=[];
  beginExpedition();loadSector();seedField();enemies=[];
  [hero.x,hero.y]=arrival;hero.invincible=10000;resize();follow(1);
  hudBars.layout();updateCharacter();
  window.nextFrame=()=>new Promise(raf);
  window.sampleSummary=values=>{
    values.sort((a,b)=>a-b);
    return [.5,.95,.99].map(q=>+values[Math.ceil(values.length*q)-1].toFixed(2));
  };
  return [scene.width,scene.height];
}
async function loot(count,crowd){
  const start=await nextFrame(),times=[],frames=[];
  let last=start,cold;
  run.drops=Array.from({length:count},(_,i)=>{
    const id=['iron','ore','potion','clover','badge','concentration'][i%6];
    const a=2.4*i,r=crowd?Math.sqrt(i/count)*36:Math.sqrt(i/count)*450;
    return {kind:'supply',id,icon:id,n:1,x:hero.x+r*Math.cos(a),y:hero.y+r*Math.sin(a),
      name:fieldItem(id,1)?.name||supplies[id].name,color:'#eee',grade:1,at:0};
  });
  for(let i=0;i<54;i++){
    run.time=22+i/60;
    const began=performance.now();draw();updateHUD();
    const work=performance.now()-began,stamp=await nextFrame();
    if(!i)cold=+work.toFixed(2);
    if(i>=6){times.push(work);frames.push(stamp-last)}
    last=stamp;
  }
  return {cold,cpu:sampleSummary(times),frame:sampleSummary(frames),long:frames.filter(n=>n>33).length,cache:run.lootSheet?.width||0};
}
function inventory(){
  for(let i=0;i<500;i++){
    const id=storeEquipment(profile,i%2?'shirt':'boots','campo',{quality:1,itemLevel:i%65+1});
    if(i%5===0)receipt('gear',id);
  }
  const save=[],order=[],labels=[];
  for(let i=0;i<45;i++){
    let t=performance.now();
    const bytes=JSON.stringify(bankedProfile()).length;
    save.push(performance.now()-t);
    t=performance.now();bagOrder=i%2?'level':'smart';
    const items=inventorySlots('gear');order.push(performance.now()-t);
    t=performance.now();bagGrid(items,0);labels.push(performance.now()-t);
    if(!bytes||items.length<500)throw Error('Perfil incompleto');
  }
  return {save:sampleSummary(save),sort:sampleSummary(order),grid:sampleSummary(labels)};
}
async function travel(){
  const sample=[];
  for(const route of routes){
    run.route=mapId=route;run.sector=0;run.landSeed=2177;
    const start=performance.now();loadSector();
    sample.push(+(performance.now()-start).toFixed(2));
    [hero.x,hero.y]=arrival;run.drops=[];follow(1);draw();
    await nextFrame();
  }
  return sample;
}
module.exports=async({js,call,assert})=>{
  const exec=(fn,...args)=>js('('+fn.toString()+')('+args.join(',')+')');
  const memory=async()=>{
    await call('HeapProfiler.collectGarbage');
    const {usedSize,backingStorageSize}=await call('Runtime.getHeapUsage'),{nodes,jsEventListeners}=await call('Memory.getDOMCounters');
    return {MiB:+(usedSize/1048576).toFixed(1),external:+(backingStorageSize/1048576).toFixed(1),nodes,jsEventListeners};
  };
  console.log('Vista',await exec(setup));
  if(!process.argv.includes('--viajes25'))for(const args of [[0,0],[100,0],[100,1],[400,0],[400,1]]){
    for(let i=0;i<3;i++)console.log('Botín',...args,i,JSON.stringify(await exec(loot,...args)));
  }
  if(process.argv.includes('--suelo25'))return;
  console.log('Perfil',JSON.stringify(await exec(inventory)));
  for(let i=1;i<=10;i++){
    const times=await exec(travel);
    if([1,5,10].includes(i))console.log('Viaje',i,JSON.stringify(times),JSON.stringify(await memory()));
  }
  assert(await js('run.route==="geffen"&&run.landSeed===2177'));
};
