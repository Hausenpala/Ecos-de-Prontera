'use strict';

// Solo al pulsar el suelo o un vecino. Muestrear también entre nodos para respetar esquinas.
const streetOpen=(x,y)=>cityWalkable(townMap,x,y,townServices);
function streetLine(from,to,stop=0){
  const distance=dist(from,to);
  for(let d=0;d<distance-stop;d+=4){
    const t=d/distance;
    if(!streetOpen(from.x+(to.x-from.x)*t,from.y+(to.y-from.y)*t))return false;
  }
  return stop>0||streetOpen(to.x,to.y);
}
function cityPath(from,to,npc=false){
  if(!npc && streetLine(from,to))return [to];
  const step=16,cols=Math.ceil(townMap.width/step),seen=new Set(),pending=[];
  const start={x:from.x,y:from.y};
  function visit(prev,x,y){
    const key=x+cols*y;
    if(seen.has(key))return;
    const p={x:x*step,y:y*step,prev};
    if(!streetOpen(p.x,p.y)){seen.add(key);return}
    if(!streetLine(prev,p))return;
    seen.add(key);pending.push(p);
  }
  function expand(p){
    const x=Math.round(p.x/step),y=Math.round(p.y/step);
    for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)visit(p,x+i,y+j);
  }
  expand(start);
  let best=null,gap=Infinity;
  for(let i=0;i<pending.length;i++){
    const p=pending[i],d=dist(p,to);
    if(npc && canTalk(to,p)){best=p;break}
    if(!npc && d<gap){
      best=p;gap=d;
      if(d<=step && streetLine(p,to)){best={...to,prev:p};break}
    }
    expand(p);
  }
  if(!best || (!npc && gap>90))return [];
  const path=[];
  while(best!==start){
    path.push(best);
    let next=best.prev;
    while(next.prev && streetLine(best,next.prev))next=next.prev;
    best=next;
  }
  return path.reverse();
}
let walking=[],townFocus=null;
function walkTo(point){
  const npc=townServices.find(n=>{
    const dx=point.x-n.x,dy=point.y-n.y,top=point.y-serviceLabel(n);
    const half=Math.max(n.name.length,n.role.length)*4.9;
    return Math.abs(dx)<34 && dy>-110 && dy<16 ||
      top>-23 && top<22 && dx>=-half-26 && dx<=half+5;
  });
  if(npc && canTalk(npc))return speak(npc);
  townFocus=npc||null;
  walking=cityPath(hero,npc||point,!!npc);
  if(!walking.length){townFocus=null;notify('Elige un punto de la calle.',1.4)}
}
function stepOnStreet(dt){
  const next=walking[0];
  if(!next)return;
  const d=dist(hero,next),step=Math.min(d,155*dt);
  hero.vx=hero.vy=0;
  if(d>0){
    hero.face=direction(next.x-hero.x,next.y-hero.y);
    hero.x+=(next.x-hero.x)*step/d;hero.y+=(next.y-hero.y)*step/d;
    hero.step+=step/12;
  }
  if(step===d)walking.shift();
  hero.moving=step>0;
}
