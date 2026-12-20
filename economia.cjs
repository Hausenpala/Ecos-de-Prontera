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
vm.runInContext('('+study.toString()+')()',env);
