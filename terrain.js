'use strict';

// Cada baldosa GND cubre 2 × 2 celdas GAT. Las franjas [fila,inicio,fin)
// conservan la orientación y la escala del suelo en el atlas y en el campo.
const reliefWidth=3168/(terrainAtlas.cols*2),reliefHeight=2484/(terrainAtlas.rows*2);
const reliefSpans=area=>area.relief||terrainAtlas.grounds[area.code]?.relief||[];
function reliefTest(area){
  const rows=[];
  for(const [y,a,b] of reliefSpans(area))(rows[y]??=[]).push([a*reliefWidth,b*reliefWidth]);
  return (x,y,r=0)=>{
    const last=Math.floor((y+r)/reliefHeight);
    for(let j=Math.floor((y-r)/reliefHeight);j<=last;j++){
      if(!rows[j])continue;
      for(const [a,b] of rows[j])if(x+r>=a && x-r<b)return true;
    }
    return false;
  };
}
function sectorObstacles(area){
  const blocked=reliefTest(area);
  return [...area.trees,...(area.groves||[])].filter(([x,y])=>!blocked(x,y,48));
}

// Una superficie por tramo. El lienzo se reutiliza entre mapas y en el radar.
function paintSector(canvas,atlas,sector,scale=1,base=null,sources={},layers=null,reuse=null) {
  const {cols,rows,tileSize,stride,first,grounds}=terrainAtlas;
  const grid=grounds[sector.code]?.grid;
  const width=3168,height=2484;
  // Al cambiar de mapa hay que descartar el búfer pendiente en la GPU.
  canvas.width=Math.round(width*scale);
  canvas.height=Math.round(height*scale);
  let g=canvas.getContext('2d');
  g.imageSmoothingEnabled=scale<1;
  if(base||sector.entry){g.imageSmoothingEnabled=true;if(base)g.drawImage(base,0,0,canvas.width,canvas.height)}
  else {
    // A 7/6 cada fila mide 80,5 px. Compartir el borde entero evita líneas entre baldosas.
    const xs=Array.from({length:cols+1},(_,i)=>Math.round(i*canvas.width/cols));
    const ys=Array.from({length:rows+1},(_,i)=>Math.round(i*canvas.height/rows));
    for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
      const tile=grid[y*cols+x];
      g.drawImage(atlas,tile%stride*tileSize,Math.floor(tile/stride)*tileSize,tileSize,tileSize,
        xs[x],ys[y],xs[x+1]-xs[x],ys[y+1]-ys[y]);
    }
  }
  // Reponer la arena con texturas continuas del cliente. El pozo y el risco conservan el GND.
  for(const [left,n,mask,mw,mh] of grounds[sector.code]?.sand||[]){
    g.save();
    g.globalCompositeOperation='destination-out';
    g.imageSmoothingEnabled=true;
    g.drawImage(atlas,mask,first,mw,mh,0,0,canvas.width,canvas.height);
    g.globalCompositeOperation='destination-over';
    g.imageSmoothingEnabled=false;
    const w=Math.max(1,Math.round(n*canvas.width/(cols*tileSize)));
    const h=Math.max(1,Math.round(n*canvas.height/(rows*tileSize)));
    for(let y=0;y<canvas.height;y+=h)for(let x=0;x<canvas.width;x+=w){
      g.drawImage(atlas,left,first,n,n,x,y,w,h);
    }
    g.restore();
  }
  g.scale(canvas.width/width,canvas.height/height);
  // La decoración nunca altera la secuencia de tiradas de combate.
  let seed=sector.code.startsWith('pay')?103:59;
  seed+=Number(sector.code.slice(-2));
  if(sector.seed!==undefined)seed=sector.seed;
  function random(){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return seed/4294967296;
  }
  const forest=sector.code.startsWith('pay');
  const desert=sector.code.startsWith('moc'),geffen=sector.code.startsWith('gef');
  function shade(x,y,w,h,strength){
    g.save();
    g.translate(x,y);g.scale(w,h);
    const grad=g.createRadialGradient(0,0,.2,0,0,1);
    grad.addColorStop(0,'rgba(14,31,23,'+strength+')');
    grad.addColorStop(1,'rgba(14,31,23,0)');
    g.fillStyle=grad;g.fillRect(-1,-1,2,2);
    g.restore();
  }
  // Hojas RSM con el pie en (128,232). Solo se corrige el eje de troncos asimétricos.
  function plant(index,x,y,size,anchor=128){
    const sx=index%5*256,sy=1024+320*Math.floor(index/5);
    g.drawImage(sources.riberas,sx,sy,256,320,x-anchor*size,y-232*size,256*size,320*size);
  }
  function tree(x,y,size){
    const pick=random();
    if(desert){
      if(pick<.17){
        shade(x+7,y,85*size,34*size,.55);
        plant(10,x,y,.59*size);
      }else if(pick<.65){
        const id=pick<.33?5:pick<.46?6:7;
        shade(x+6,y,59*size,24*size,.48);
        plant(id,x,y,.72*size,id===6?85:121);
      }else{
        shade(x+12,y,91*size,32*size,.46);
        plant(pick<.83?8:9,x,y,size);
      }
      return;
    }
    const id=geffen?(pick<.55?13:sector.code==='gef_fild10'?1:11):forest?(pick<.55?12:1):(pick<.55?0:11);
    shade(x+20,y-11,127*size,56*size,.62);
    plant(id,x,y,size);
  }
  // El atlas y las miniaturas siguen siendo planos. En campo basta una
  // superficie pequeña por árbol para ordenar las copas por los pies.
  function canopy(x,y,paint){
    if(!layers)return paint(g);
    const sheet=reuse?.pop()?.sheet||document.createElement('canvas'),left=x-166,top=y-286;
    sheet.width=Math.ceil(344*scale);sheet.height=Math.ceil(368*scale);
    const previous=g;
    g=sheet.getContext('2d');
    g.imageSmoothingEnabled=true;
    g.scale(scale,scale);g.translate(-left,-top);
    paint(g);
    g=previous;
    layers.push({x:x*scale,y:y*scale,left:left*scale,top:top*scale,sheet});
  }
  function plantTree(x,y,size){canopy(x,y,()=>tree(x,y,size))}
  if(sector.rivers){
    paintRivers(g,sector,sources,random,shade,canopy);
    return canvas;
  }
  if(sector.entry){
    // Mantener la decoración contra los muros. Toda la capa se compone al cambiar de piso.
    if(!sources?.riberas)return canvas;
    const wall=reliefTest(sector);
    const cave=sector.code.startsWith('pay'),island=sector.code.startsWith('iz');
    for(let i=0;i<2600;i++){
      const x=160+random()*2848,y=135+random()*2150;
      if(wall(x,y,1)||!wall(x,y,32))continue;
      const size=(cave?.09:.13)+random()*.16;
      shade(x,y,114*size,46*size,.55);
      plant(cave&&random()<.58?3:random()<.5?2:4,x,y,size);
      if(!cave&&random()<.10&&wall(x,y-36)&&wall(x,y-72)){
        const height=.6+.25*random();
        plant(island?(random()<.5?8:9):12,x,y-40,height);
      }
    }
    return canvas;
  }
  if(base){
    for(const [x,y] of [...(sector.groves||[])].sort((a,b)=>a[1]-b[1]))plantTree(x,y,.84+random()*.18);
    return canvas;
  }
  const blocked=reliefTest(sector);
  g.imageSmoothingEnabled=true;
  for(let i=0;!desert&&i<155;i++){
    const x=random()*width,y=random()*height;
    if(blocked(x,y,32))continue;
    const size=.09+.12*random();
    shade(x,y,110*size,45*size,.35);
    plant(i%2?2:4,x,y,size);
  }
  // Enmarcar el área caminable. El dibujo de los troncos coincide con la colisión.
  for(let x=45;x<width+160;x+=85){
    tree(x,112+random()*45,1+random()*.38);
    tree(x,2540+random()*57,1.25+random()*.17);
  }
  for(let y=160;y<height+180;y+=84) {
    tree(52+35*random(),y,1.25);
    tree(3090+36*random(),y,1.22);
  }
  for(const [x,y] of sectorObstacles(sector).sort((a,b)=>a[1]-b[1]))plantTree(x,y,.85+random()*.24);
  g.fillStyle=sector.tint;
  g.fillRect(0,0,width,height);
  return canvas;
}
