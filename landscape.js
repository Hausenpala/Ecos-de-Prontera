'use strict';

// El terreno tiene su propia secuencia, independiente de las tiradas de combate.
function landscapeRandom(seed){
  let state=seed>>>0;
  return ()=>{
    state=(state+0x6d2b79f5)>>>0;
    let n=Math.imul(state^(state>>>15),state|1);
    n^=n+Math.imul(n^(n>>>7),n|61);
    return ((n^(n>>>14))>>>0)/4294967296;
  };
}

function buildLandscape(source,seed){
  const {model,salt,east:fixedEast}=source.river;
  const random=landscapeRandom(seed^salt),pick=(min,max)=>Math.round(min+random()*(max-min));
  const wood=model?model==='wood':random()<.5,x=pick(785,985),y=pick(665,1815),tilt=random()<.5?-1:1;
  const east=fixedEast??(random()<.5),worldX=u=>east?3168-u:u;
  const bridge={x:worldX(x),y,type:wood?'wood':'stone',slope:tilt*(wood?.16:.21),half:wood?48:58};
  // Los estribos quedan sobre terreno firme. Lejos del cruce el río se ensancha
  // y serpentea sin invadir el claro de llegada ni cerrar la orilla exterior.
  const course=[];
  for(const [start,end] of [[0,y-174],[y+174,2484]]){
    const n=Math.ceil((end-start)/380);
    let center=x;
    for(let i=0;i<=n;i++){
      const h=Math.round(start+(end-start)*i/n);
      const near=Math.abs(h-y)<=175;
      center=near?x:Math.max(666,Math.min(1120,center+pick(-202,202)));
      course.push([h,worldX(center),near?165:pick(100,173)]);
    }
  }
  const river={course,bridges:[bridge]};
  const trees=[],sites=[];
  const area={...source,seed,bridge,rivers:[river],trees,sites};
  const blocked=reliefTest(source);
  const clear=(u,v,r)=>{
    if(blocked(u,v,r))return false;
    const [a,b]=riverBanks(river,v);
    if(u>a-r && u<b+r)return false;
    return Math.abs(u-bridge.x)>365 || Math.abs(v-bridge.y-bridge.slope*(u-bridge.x))>150;
  };
  const far=(points,u,v,r)=>points.every(([px,py])=>(px-u)**2+(py-v)**2>=r*r);
  // Cuatro destinos en la orilla exterior. El resto se reparte por el campo
  // abierto. La distancia entre destinos no depende de los senderos.
  for(let i=0;i<12;i++){
    const outer=i<4;
    for(let j=0;j<500;j++){
      const u=worldX(outer?pick(280,815):pick(1150,2890)),v=pick(275,2150);
      if(!clear(u,v,161) || Math.hypot(u-1584,v-1242)<405)continue;
      if(!far(sites,u,v,j<120?330:205))continue;
      sites.push([u,v]);break;
    }
  }
  // Los huecos amplios sirven para maniobrar. Agrupar parte del arbolado.
  const candidates=[];
  for(let j=0;j<500 && candidates.length<28;j++){
    const nearby=trees.length && random()<.47?trees[pick(0,trees.length-1)]:null;
    const u=nearby?nearby[0]+pick(-175,175):pick(258,2900);
    const v=nearby?nearby[1]+pick(-150,150):pick(290,2160);
    if(u<250 || u>2910 || v<268 || v>2160 || !clear(u,v,102))continue;
    if(Math.hypot(u-1584,v-1242)<310 || !far(sites,u,v,147) || !far(candidates,u,v,118))continue;
    const point=[u,v];
    candidates.push(point);
    // Mantener despejados los antiguos lugares de las rocas sin alterar la semilla.
    if(candidates.length%6!==0)trees.push(point);
  }
  // Solo las huellas de entrada y salida. Se pierden en la hierba.
  area.trails=[-1,1].map(side=>{
    let run=pick(230,side===(east?1:-1)?405:825);
    const bend=pick(-225,225);
    // Acortar la huella antes de un risco, con margen para el borde difuminado.
    for(let d=345;d<340+run;d+=30){
      if(blocked(bridge.x+d*side,y+side*302*bridge.slope+bend*(d-315)/(run+25),120)){
        run=d-340;break;
      }
    }
    return [155,245,315,345+run*.5,340+run].map((d,i)=>{
      const u=bridge.x+d*side;
      const v=y+side*Math.min(d,302)*bridge.slope+(i<2?0:bend*(i-1)/3+pick(-55,55));
      return [u,v];
    });
  });
  return area;
}
