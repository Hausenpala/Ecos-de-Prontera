'use strict';
// Muestra de entregas sin iniciar aventuras ni leer partidas del jugador.
const vm=require('node:vm'),env=require('./tests.cjs');
function study(){
  profile=initRoster(emptyProfile());
  const kills=1500,trials=1000;
  let seed=2177;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const pick=list=>list[Math.floor(rand()*list.length)];
  const rate=dropRates;
  const mean=sectorLoot.reduce((a,b)=>a+b)/4;
  console.log('Por',kills,'bajas · fichas', (rate.soul*kills*mean).toFixed(1),'· cartas', (rate.card*kills*mean).toFixed(3),
    '· P(≥1 carta)',(100*(1-sectorLoot.reduce((p,x)=>p*(1-rate.card*x)**(kills/4),1))).toFixed(2)+' %');
  function collect(route,bag){
    const r=regions[route];
    for(const [sector,s] of r.sectors.entries()){
      const pool=r.mobs.concat(s.featured);
      for(let i=0;i<=kills/4;i++){
        const king=i===kills/4;
        const kind=king?s.boss:pick(!sector&&i<kills*.07?pool.slice(0,3):pool);
        const loot=rollLoot({kind,route,sector,king,stage:king?sector+1:0,elite:!king&&i%19===18},rand);
        bag.iron+=loot.iron;bag.ore+=loot.ore;
        for(const key of loot.items)bag[key]=(bag[key]||0)+1;
      }
    }
  }
  const ids=Object.keys(guildQuests).filter(id=>Object.keys(guildQuests[id].items).every(key=>
    ['iron','ore'].includes(key)||materialSources(key).some(k=>['campo','payon'].some(r=>regions[r].mobs.includes(k)))));
  const rows=Object.fromEntries(ids.map(id=>[id,[0,0,0]]));
  for(let i=0;i<trials;i++){
    const bag={iron:0,ore:0};
    for(const [step,route] of ['campo','payon',i%2?'payon':'campo'].entries()){
      collect(route,bag);
      if(!step)continue;
      for(const id of ids)if(canPay(bag,guildQuests[id].items))rows[id][step===1?0:1+i%2]++;
    }
  }
  console.log('Materiales suficientes (%) · sin Job, clase previa, cofres ni gastos');
  console.table(Object.fromEntries(ids.map(id=>[id,Object.fromEntries(['Prontera + Payon','+ Prontera','+ Payon'].map((k,i)=>
    [k,Math.round(100*rows[id][i]*(i?2:1)/trials)]))])));
}
// Comparamos la misma cantidad de bajas, sin inferir la supervivencia del jugador.
function regionStudy(){
  profile=initRoster(emptyProfile());
  const trials=500,levels=[1,10],rows=[],sectors=[];
  for(const [route,r] of Object.entries(regions)){
    let seed=2177,total=0,repeats=0;
    const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    const first=levels.map(()=>[]),bySector=r.sectors.map(()=>0);
    const pools=r.sectors.map(s=>r.mobs.concat(s.featured));
    for(let i=0;i<trials;i++){
      const seen=new Set(),found=[];
      let kills=0;
      for(const [sector,s] of r.sectors.entries()){
        const pool=pools[sector];
        for(let j=0;j<=375;j++){
          const king=j===375,stage=king?sector+1:0;
          const kind=king?s.boss:pool[Math.floor(rand()*(!sector&&j<105?3:pool.length))];
          const {gear}=rollLoot({route,sector,kind,king,stage,elite:!king&&j%19===18},rand);
          kills++;
          if(!gear)continue;
          total++;bySector[sector]++;
          if(seen.has(gear))repeats++;
          seen.add(gear);
          const info=equipment[gear];
          if(!fitsJob(info,'sword'))continue;
          levels.forEach((cl,k)=>{
            if(found[k]||info.min>cl)return;
            first[k].push(kills);
            found[k]=true;
          });
        }
      }
    }
    const row={route,piezas:total/trials,repetidas:(100*repeats/total).toFixed(1)};
    first.forEach((list,k)=>{
      list.sort((a,b)=>a-b);
      row['% CL'+levels[k]]=100*list.length/trials;
      row['mediana CL'+levels[k]]=list.length?list[Math.floor(list.length/2)]:'—';
    });
    rows.push(row);
    for(const [k,[lo,hi]] of pressure.stages.entries()){
      const rate=n=>(pressure.rate[n-1]*r.density).toFixed(2);
      sectors.push({route,tramo:k+1,oleada:rate(lo)+'–'+rate(hi),HP:+(r.hp+k*(r.sectorHp||0)).toFixed(3),
        ATQ:r.attack,botín:+(r.loot*sectorLoot[k]).toFixed(3),piezas:bySector[k]/trials});
    }
  }
  console.table(sectors);
  console.log(trials,'muestras por ruta · Warrior · 1.500 bajas + 4 jefes · primera pieza compatible por oficio y CL, mediana solo con éxito');
  console.table(rows);
}
const selectedStudy=process.argv.includes('--regiones')?regionStudy:study;
vm.runInContext('('+selectedStudy.toString()+')()',env);
