// Uso local y opcional desde las herramientas de desarrollo. No se incluye en index.html.
// Pegar en cualquier tramo. El informe se entrega tras 30 s activos o al salir del tramo.
(()=>{
  const director=run?.director;
  if(zone!=='field'||!director||director.audit)return;
  const frames=[],memory=[],seen=new WeakSet();
  const data={starts:0,blocked:0,cancelled:0,jumps:0,impacts:0,repeated:0,peakCost:0};
  director.audit=(event,mark)=>{
    if(event==='blocked')data.blocked++;
    if(event==='cancel')data.cancelled++;
    if(event==='start'){
      data.starts++;
      if(mark.pattern.shape==='jump')data.jumps++;
      data.peakCost=Math.max(data.peakCost,threatLoad(run.marks));
    }
    if(event==='impact'){
      data.impacts++;
      if(seen.has(mark)&&mark.hits>mark.pattern.maxHits)data.repeated++;
      seen.add(mark);
    }
  };
  const began=run.time;
  let last=0,measureAt=0;
  function sample(now){
    if(director!==run.director||run.finished||run.time-began>=30){
      delete director.audit;
      frames.sort((a,b)=>a-b);
      const percentile=n=>frames[Math.floor((frames.length-1)*n)]?.toFixed(2);
      console.table({...data,frames:frames.length,p50ms:percentile(.5),p95ms:percentile(.95),
        peakHeapMiB:memory.length?Math.max(...memory).toFixed(1):'No disponible'});
      return;
    }
    if(dialog||document.hidden)last=0;
    else{
      if(last)frames.push(now-last);
      last=now;
      if(now>=measureAt&&performance.memory){
        memory.push(performance.memory.usedJSHeapSize/1048576);
        measureAt=now+1000;
      }
    }
    requestAnimationFrame(sample);
  }
  requestAnimationFrame(sample);
})();
