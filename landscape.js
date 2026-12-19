'use strict';

// Las tiradas de terreno son reproducibles e independientes de las de combate.
function landscapeRandom(seed){
  let state=seed>>>0;
  return ()=>{
    state=(state+0x6d2b79f5)>>>0;
    let n=Math.imul(state^(state>>>15),state|1);
    n^=n+Math.imul(n^(n>>>7),n|61);
    return ((n^(n>>>14))>>>0)/4294967296;
  };
}

// Reordenar las dos riberas y deformar cada una por zonas. Las referencias
// locales, los accesos y la vegetación viajan juntos. El claro permanece fijo.
function buildLandscape(source,seed){
  const random=landscapeRandom(seed),offset=r=>Math.round((2*random()-1)*r);
  const mirror=random()<.5;
  function bank(range){
    const flip=random()<.5;
    const knots=[0,520,1220,1920,2484].map((y,i)=>({
      y,dx:offset((i===2?170:135)*range),dy:i===0||i===4?0:offset(145*range)
    }));
    function point([x,y]){
      let i=1;
      while(i<knots.length-1 && knots[i].y<y)i++;
      const a=knots[i-1],b=knots[i],t=(y-a.y)/(b.y-a.y);
      const strength=Math.min(1,Math.abs(1584-x)/420,x/540,(3168-x)/540);
      const u=x+(a.dx+(b.dx-a.dx)*t)*strength;
      const v=y+(a.dy+(b.dy-a.dy)*t)*strength;
      return [Math.round(mirror?3168-u:u),Math.round(flip?2484-v:v)];
    }
    return {point,flip};
  }
  for(let attempt=0;attempt<40;attempt++){
    const range=attempt<10?1:attempt<20?.55:attempt<32?.2:.025;
    const sides=[bank(range),bank(range)];
    function point([x,y]){
      if(x===1584 && y===1242)return [x,y];
      return sides[Number(x>1584)].point([x,y]);
    }
    const rivers=source.rivers.map((river,i)=>{
      const {point,flip}=sides[i];
      const course=river.course.map(([y,x,w])=>{
        const [u,v]=point([x,y]);
        return [v,u,w+offset(12*range)];
      });
      const bridges=river.bridges.map(([y,half,slope,type])=>{
        const [a,b]=riverBanks(river,y);
        return [point([(a+b)/2,y])[1],half+offset(6),(mirror===flip?1:-1)*slope,type];
      });
      if(flip){course.reverse();bridges.reverse()}
      return {course,bridges};
    });
    const landmarks={};
    for(const [kind,group] of Object.entries(source.landmarks)){
      const [x,y]=group[0],[u,v]=point(group[0]);
      const flip=sides[Number(x>1584)].flip;
      landmarks[kind]=group.map(([a,b])=>[u+(mirror?x-a:a-x),v+(flip?y-b:b-y)]);
    }
    const area={...source,seed,rivers,landmarks,trees:source.trees.map(point),
      groves:source.groves.map(point),rocks:source.rocks.map(point),sites:source.sites.map(point),
      trails:source.trails.map(path=>path.map(point))};
    if(landscapeClear(area))return area;
  }
  // Respaldo conocido si una futura edición del catálogo no deja espacio.
  return {...source,seed};
}

function landscapeClear(area){
  const obstacles=sectorObstacles(area);
  const clear=(x,y,r)=>area.rivers.every(river=>{
    const [lo,hi]=riverBanks(river,y);
    return x<=lo-r || x>=hi+r;
  });
  if(!clear(1584,1242,345))return false;
  for(const [x,y] of area.sites){
    if(x<240 || x>2928 || y<255 || y>2175 || !clear(x,y,135) || Math.hypot(x-1584,y-1242)<390)return false;
    if(obstacles.some(([a,b])=>Math.hypot(x-a,y-b)<135))return false;
  }
  for(let i=0;i<obstacles.length;i++){
    const [x,y]=obstacles[i];
    if(!clear(x,y,59) || Math.hypot(x-1584,y-1242)<265)return false;
    for(let j=0;j<i;j++){
      const [a,b]=obstacles[j];
      if(Math.hypot(x-a,y-b)<94)return false;
    }
  }
  for(const river of area.rivers)for(const {left,right,half,at} of bridgeSpans(river)){
    for(const x of [left,right]){
      const y=at(x);
      if(y-half<183 || y+half>2250 || obstacles.some(([a,b])=>Math.hypot(x-a,y-b)<85))return false;
    }
  }
  return true;
}
