'use strict';

// Un nodo por casilla del GAT. El mapa ya sólo contiene la componente de llegada.
// Las sumas por rectángulo evitan barrer los vecinos para cada radio de aparición.
function gatMesh(grid){
  const {cols,rows,walk,frame:[left,top,width,height]}=grid;
  const dx=width*arenaScale/cols,dy=height*arenaScale/rows,x0=left*arenaScale,y0=top*arenaScale;
  const cells=new Uint8Array(cols*rows),stride=cols+1,sums=new Uint32Array(stride*(rows+1));
  for(const [y,a,b] of walk)cells.fill(1,y*cols+a,y*cols+b);
  for(let y=0;y<rows;y++){
    let n=0;
    for(let x=0;x<cols;x++){
      n+=cells[y*cols+x];
      sums[(y+1)*stride+x+1]=n+sums[y*stride+x+1];
    }
  }
  function blocked(x,y,r=0){
    const a=Math.floor((x-r-x0)/dx),b=Math.floor((y-r-y0)/dy);
    if(a<0||b<0||a>=cols||b>=rows)return true;
    if(!r)return !cells[b*cols+a];
    const c=1+Math.floor((x+r-x0)/dx),d=1+Math.floor((y+r-y0)/dy);
    if(c>cols||d>rows)return true;
    return sums[d*stride+c]-sums[d*stride+a]-sums[b*stride+c]+sums[b*stride+a]<(c-a)*(d-b);
  }
  const index=(x,y)=>clamp(Math.floor((x-x0)/dx),0,cols-1)+cols*clamp(Math.floor((y-y0)/dy),0,rows-1);
  function node(i){
    if(cells[i])return {x:x0+(i%cols+.5)*dx,y:y0+(Math.floor(i/cols)+.5)*dy};
  }
  return {blocked,index,node,step:Math.min(dx,dy),cols,rows};
}

// Se construye una vez por tramo. Los límites de paso usan unidades de juego.
function createNavigation(area,obstacles){
  const gat=area.grid&&gatMesh(area.grid);
  const relief=reliefTest(area);
  const blocked=gat?gat.blocked:reliefSpans(area).length?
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
      if(run?.duel&&!insideDuel(unit.x,unit.y)){
        const c=run.duel,k=c.r/dist(unit,c);
        unit.x=c.x+(unit.x-c.x)*k;unit.y=c.y+(unit.y-c.y)*k;
        if(!walkable(unit.x,unit.y)){unit.x=oldX;unit.y=oldY}
      }
      let pushed=false;
      for(const [x,y] of nearby[Math.round(unit.y)]){
        if(Math.abs(unit.x-x)<radius && Math.abs(unit.y-y)<radius){
          pushFrom(unit,x,y,radius);
          pushed=true;
        }
      }
      if(pushed && (!walkable(unit.x,unit.y,-.001)||!insideDuel(unit.x,unit.y))){unit.x=oldX;unit.y=oldY}
    }
  }

  // Una búsqueda en anchura desde la celda del héroe sirve a todos los enemigos.
  // El margen deja espacio para redondear curvas sin cortar las esquinas.
  // Misma densidad de nodos por sector, sin multiplicar la cola y el grafo por el área.
  const step=gat?.step||Math.round(32*arena.zoom),cols=gat?.cols||Math.ceil(arena.width/step);
  const size=cols*(gat?.rows||Math.ceil(arena.height/step));
  const nodes=new Array(size),next=new Int32Array(size),queue=new Int32Array(size);
  // Ocho vecinos por celda. Misma prioridad de pasos que antes, sin un array por nodo.
  const links=new Int32Array(size*8),degree=new Uint8Array(size);
  const sides=[-1,1,-cols,cols];
  for(let i=0;i<size;i++){
    if(gat){nodes[i]=gat.node(i);continue}
    const x=(i%cols)*step,y=Math.floor(i/cols)*step;
    if(fieldX(x,150)===x && fieldY(y,148,196)===y && walkable(x,y,16))nodes[i]={x,y};
  }
  for(let i=0;i<size;i++)if(nodes[i]){
    let n=i*8;
    for(const d of sides)if(nodes[i+d]&&(Math.abs(d)>1||Math.floor(i/cols)===Math.floor((i+d)/cols)))links[n++]=i+d;
    for(let h=-1;h<=1;h+=2)for(let v=-cols;v<=cols;v+=2*cols){
      if(Math.floor(i/cols)!==Math.floor((i+h)/cols))continue;
      if(nodes[i+h]&&nodes[i+v]&&nodes[i+h+v])links[n++]=i+h+v;
    }
    degree[i]=n-i*8;
  }
  function nearest(x,y,land=false){
    const center=gat?gat.index(x,y):Math.round(x/step)+cols*Math.round(y/step);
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
  let goal=-1,tail=0;
  const hops=new Uint16Array(size);
  function routeTo(target){
    const nearestId=nearest(target.x,target.y);
    const id=nearestId<0?home:nearestId;
    if(id===goal)return;
    goal=id;next.fill(-1);
    next[goal]=goal;queue[0]=goal;
    let end=1;
    hops[goal]=0;
    for(let i=0;i<end;i++){
      const at=queue[i];
      const stop=at*8+degree[at];
      for(let j=at*8;j<stop;j++){
        const n=links[j];
        if(next[n]<0){
          next[n]=at;queue[end++]=n;
          hops[n]=hops[at]+1;
        }
      }
    }
    tail=end;
  }
  // Reutilizar la cola ordenada por pasos. Un enemigo tras una pared puede
  // estar cerca en línea recta y tardar varios minutos en alcanzar al héroe.
  function approach(origin,angle,radius,others){
    if(!gat)return;
    routeTo(origin);
    const tx=origin.x+radius*Math.cos(angle),ty=origin.y+radius*Math.sin(angle);
    let best=null,score=Infinity;
    for(let i=1;i<tail;i++){
      const key=queue[i],p=nodes[key];
      const steps=hops[key]*step;
      if(steps>radius*1.65)break;
      const distance=Math.hypot(p.x-origin.x,p.y-origin.y);
      if(distance<Math.min(230,.7*radius)||distance>1.35*radius)continue;
      let cost=Math.abs(distance-radius)*2+Math.hypot(p.x-tx,p.y-ty)*.34+steps*.12;
      if(cost>=score)continue;
      if(blocked(p.x,p.y,19))cost+=100;
      for(const m of others)if(Math.abs(m.x-p.x)<96&&Math.abs(m.y-p.y)<96)cost+=200;
      if(cost<score){score=cost;best=p}
    }
    return best;
  }
  // Medidas aproximadas en pasos de la misma malla, sin una búsqueda por rival.
  function distanceTo(unit){
    const id=nearest(unit.x,unit.y);
    return id<0||next[id]<0?Infinity:hops[id]*step;
  }
  function frontier(origin,angle,far=false){
    routeTo(origin);
    const dx=Math.cos(angle),dy=Math.sin(angle);
    const radius=far?410:216;
    const max=Math.max(view.w,view.h,900)*1.45+radius;
    let best,score=Infinity;
    const stride=Math.max(1,Math.floor(100/step));
    for(let i=1+Math.floor(Math.random()*stride);i<tail;i+=stride){
      const id=queue[i],cost=hops[id]*step;
      if(cost>max)break;
      if(cost<360)continue;
      const p=nodes[id],x=p.x,y=p.y;
      const edge=Math.max(view.x-x,x-view.x-view.w,view.y-y-45,y-view.y-view.h-45);
      if(edge<205)continue;
      const a=x-origin.x,b=y-origin.y,d=Math.sqrt(a*a+b*b);
      if(d<410)continue;
      const weight=cost*.6+Math.abs(edge-radius)*.9+(d-a*dx-b*dy)*1.1+Math.random()*120;
      if(weight>=score||!ground(x,y,13)||!walkable(x,y,10))continue;
      if(enemies.some(m=>m.hp>0&&(m.x-x)**2+(m.y-y)**2<82**2))continue;
      if(run.chests.some(c=>(c.x-x)**2+(c.y-y)**2<88**2)||hero.fields.some(f=>dist(p,f)<f.r+90))continue;
      best=p;score=weight;
    }
    return best;
  }
  // Muestreo acotado en la componente de llegada para cofres y recintos.
  function plots(count,pad,gap,random=Math.random){
    const result=[];
    for(let i=0;i<count*36&&result.length<count;i++){
      const p=nodes[queue[Math.floor(random()*tail)]];
      if(fieldX(p.x)!==p.x||fieldY(p.y)!==p.y||!ground(p.x,p.y,pad)||!walkable(p.x,p.y,pad))continue;
      if(result.every(q=>dist(q,p)>=gap))result.push(p);
    }
    return result;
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
    if(at<0 || at===goal || next[at]<0)return target;
    if(Math.abs(unit.x-target.x)<300 && Math.abs(unit.y-target.y)<300 && straight(unit,target))return target;
    // Mirar varios pasos por delante para evitar el zigzag de una cuadrícula.
    const near=next[at],mid=next[next[near]];
    let far=mid;
    for(let i=0;i<4;i++)far=next[far];
    if(straight(unit,nodes[far]))return nodes[far];
    if(mid!==far&&straight(unit,nodes[mid]))return nodes[mid];
    if(near!==mid&&straight(unit,nodes[near]))return nodes[near];
    return gat?nodes[near]:nodes[at];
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
  return {trail,dry,walkable:(x,y,pad=0)=>insideDuel(x,y,pad)&&walkable(x,y,pad),move,safePoint,routeTo,aim,reachable,straight,approach,frontier,distanceTo,plots};
}
