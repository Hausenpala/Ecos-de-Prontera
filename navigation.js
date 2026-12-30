'use strict';

// Se construye una vez por tramo. Los límites de paso usan unidades de juego.
function createNavigation(area,obstacles){
  const relief=reliefTest(area);
  const blocked=reliefSpans(area).length?
    (x,y,pad=0)=>relief(x/arenaScale,y/arenaScale,Math.max(0,pad)/arenaScale):()=>false;
  const radius=45*arenaScale;
  const nearby=Array.from({length:arena.height+1},()=>[]);
  for(const obstacle of obstacles){
    const reach=Math.ceil(radius+16);
    const row=Math.round(obstacle[1]);
    for(let y=row-reach;y<=row+reach;y++)nearby[y].push(obstacle);
  }
  const banks=(area.rivers||[]).map(river=>{
    const spans=bridgeSpans(river,arenaScale);
    const rows=[];
    for(let y=0;y<=arena.height;y++){
      const v=y/arenaScale,[a,b]=riverBanks(river,v);
      rows.push({left:a*arenaScale,right:b*arenaScale});
    }
    return {rows,spans};
  });
  function deckAt(spans,x,y,pad=0){
    for(const span of spans){
      if(x>=span.left && x<=span.right && Math.abs(y-span.at(x))<=span.half-pad+1e-6)return span;
    }
  }
  // Las apariciones se reservan para tierra firme. El tránsito sí admite tableros.
  function ground(x,y,pad=0){
    if(blocked(x,y,pad))return false;
    for(const {rows} of banks){
      const {left,right}=rows[Math.round(y)];
      if(x>left-pad && x<right+pad)return false;
    }
    return true;
  }
  function walkable(x,y,pad=0){
    if(blocked(x,y,pad))return false;
    const row=Math.round(y);
    for(const {rows,spans} of banks){
      const {left,right}=rows[row];
      if(x>left-pad && x<right+pad && !deckAt(spans,x,y,pad))return false;
    }
    const r=radius+pad;
    for(const [a,b] of nearby[row]){
      if(Math.abs(a-x)<r && (a-x)**2+(b-y)**2<r*r)return false;
    }
    return true;
  }

  // Subdividir también las cargas y los empujes. En la orilla se desliza
  // siguiendo el cauce. Dentro del puente se conserva el avance longitudinal.
  function move(unit,dx,dy){
    const steps=Math.ceil(Math.max(Math.abs(dx),Math.abs(dy))/10)||1;
    for(let i=0;i<steps;i++){
      const oldX=unit.x,oldY=unit.y;
      unit.x=fieldX(oldX+dx/steps,150);unit.y=fieldY(oldY+dy/steps,148,196);
      for(const {rows,spans} of banks){
        const {left,right}=rows[Math.round(unit.y)];
        if(unit.x<=left || unit.x>=right || deckAt(spans,unit.x,unit.y))continue;
        const bridge=deckAt(spans,oldX,oldY);
        if(bridge){
          const center=bridge.at(unit.x);
          unit.y=clamp(unit.y,center-bridge.half,center+bridge.half);
        }else unit.x=unit.x<(left+right)/2?left:right;
      }
      // Deslizar por el talud sin saltar esquinas al empujar en diagonal.
      if(blocked(unit.x,unit.y) || (dx && dy && blocked(oldX,unit.y) && blocked(unit.x,oldY))){
        if(!blocked(oldX,unit.y))unit.x=oldX;
        else if(!blocked(unit.x,oldY))unit.y=oldY;
        else {unit.x=oldX;unit.y=oldY}
      }
      let pushed=false;
      for(const [x,y] of nearby[Math.round(unit.y)]){
        if(Math.abs(unit.x-x)<radius && Math.abs(unit.y-y)<radius){
          pushFrom(unit,x,y,radius);
          pushed=true;
        }
      }
      if(pushed && !walkable(unit.x,unit.y,-.001)){unit.x=oldX;unit.y=oldY}
    }
  }

  // Una búsqueda en anchura desde la celda del héroe sirve a todos los enemigos.
  // El margen deja espacio para redondear curvas sin cortar las esquinas.
  // Misma densidad de nodos por sector, sin multiplicar la cola y el grafo por el área.
  const step=Math.round(32*arena.zoom),cols=Math.ceil(arena.width/step),size=cols*Math.ceil(arena.height/step);
  const nodes=new Array(size),next=new Int32Array(size),queue=new Int32Array(size);
  // Ocho vecinos por celda. Misma prioridad de pasos que antes, sin un array por nodo.
  const links=new Int32Array(size*8),degree=new Uint8Array(size);
  const sides=[-1,1,-cols,cols];
  for(let i=0;i<size;i++){
    const x=(i%cols)*step,y=Math.floor(i/cols)*step;
    if(fieldX(x,150)===x && fieldY(y,148,196)===y && walkable(x,y,16))nodes[i]={x,y};
  }
  for(let i=0;i<size;i++)if(nodes[i]){
    let n=i*8;
    for(const d of sides)if(nodes[i+d])links[n++]=i+d;
    for(let h=-1;h<=1;h+=2)for(let v=-cols;v<=cols;v+=2*cols){
      if(nodes[i+h]&&nodes[i+v]&&nodes[i+h+v])links[n++]=i+h+v;
    }
    degree[i]=n-i*8;
  }
  function nearest(x,y,land=false){
    const center=Math.round(x/step)+cols*Math.round(y/step);
    if(!land && nodes[center])return center;
    let best=-1,distance=Infinity;
    for(let r=land?0:1;r<=10 && (r-.5)*step<distance;r++){
      for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++){
        if(Math.max(Math.abs(a),Math.abs(b))!==r)continue;
        const i=center+a+cols*b,p=nodes[i];
        if(!p || (land && !ground(p.x,p.y,20)))continue;
        const d=Math.hypot(p.x-x,p.y-y);
        if(d<distance){distance=d;best=i}
      }
    }
    return best;
  }
  function accessible(x,y){
    const p=nodes[nearest(x,y)];
    return !!p && Math.abs(x-p.x)<=step*2 && Math.abs(y-p.y)<=step*2 && straight({x,y},p,0);
  }
  function dry(x,y,pad=0){
    return ground(x,y,pad) && accessible(x,y);
  }
  function safePoint(x,y,land=false){
    if(walkable(x,y) && (!land || ground(x,y,12)) && accessible(x,y))return {x,y};
    let p=nodes[nearest(x,y,land)];
    // Algunos riscos son más anchos que las diez celdas de búsqueda local.
    if(!p){
      let best=Infinity;
      for(const node of nodes){
        if(!node)continue;
        const d=(node.x-x)**2+(node.y-y)**2;
        if(d<best && (!land || ground(node.x,node.y,20))){p=node;best=d}
      }
    }
    return {x:p.x,y:p.y};
  }
  let goal=-1;
  function routeTo(target){
    const nearestId=nearest(target.x,target.y);
    const id=nearestId<0?home:nearestId;
    if(id===goal)return;
    goal=id;next.fill(-1);
    next[goal]=goal;queue[0]=goal;
    let end=1;
    for(let i=0;i<end;i++){
      const at=queue[i];
      const stop=at*8+degree[at];
      for(let j=at*8;j<stop;j++){
        const n=links[j];
        if(next[n]<0){next[n]=at;queue[end++]=n}
      }
    }
  }
  // Descartar islas cerradas por el borde del recorte antes de repartir objetos.
  const home=nearest(...arrival);
  if(home<0 || !walkable(...arrival))throw Error('Llegada bloqueada en '+area.code);
  routeTo({x:arrival[0],y:arrival[1]});
  for(let i=0;i<size;i++)if(next[i]<0)nodes[i]=undefined;
  function straight(a,b,pad=6){
    const dx=b.x-a.x,dy=b.y-a.y;
    const n=Math.ceil(Math.max(Math.abs(dx),Math.abs(dy))/12);
    // Holgura entre muestras para no apuntar a través de la esquina del tablero.
    for(let i=1;i<n;i++)if(!walkable(a.x+dx*i/n,a.y+dy*i/n,pad))return false;
    return true;
  }
  function aim(unit,target){
    let at=nearest(unit.x,unit.y);
    if(at===goal || next[at]<0)return target;
    if(Math.abs(unit.x-target.x)<300 && Math.abs(unit.y-target.y)<300 && straight(unit,target))return target;
    // Mirar varios pasos por delante para evitar el zigzag de una cuadrícula.
    const near=next[at],mid=next[next[near]];
    let far=mid;
    for(let i=0;i<4;i++)far=next[far];
    if(straight(unit,nodes[far]))return nodes[far];
    if(mid!==far&&straight(unit,nodes[mid]))return nodes[mid];
    if(near!==mid&&straight(unit,nodes[near]))return nodes[near];
    return nodes[at];
  }
  // Guardar la ruta de cada viajero al aparecer. El campo de los perseguidores
  // vuelve al jugador al principio del siguiente paso de movimiento.
  function trail(origin,exit){
    const target=safePoint(exit.x,exit.y);
    routeTo(target);
    let at=nearest(origin.x,origin.y);
    const path=[];
    while(at>=0&&nodes[at]&&path.length<nodes.length){
      path.push(nodes[at]);
      if(at===goal)break;
      at=next[at];
    }
    path.push(target);
    return path;
  }
  function reachable(x,y){
    return goal>=0 && walkable(x,y) && accessible(x,y) && next[nearest(x,y)]>=0;
  }
  return {trail,dry,walkable,move,safePoint,routeTo,aim,reachable,straight};
}
