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
function paintSector(canvas,atlas,sector,scale=1,base=null,sources={},layers=null) {
  const {cols,rows,tileSize,stride,first,grounds}=terrainAtlas;
  const grid=grounds[sector.code]?.grid;
  const width=3168,height=2484;
  canvas.width=Math.round(width*scale);
  canvas.height=Math.round(height*scale);
  let g=canvas.getContext('2d');
  g.imageSmoothingEnabled=scale<1;
  if(base)g.drawImage(base,0,0,canvas.width,canvas.height);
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
  function texture(name,sx,sy,sw,sh,x,y,w,h){
    const slot=terrainAtlas.foliage.indexOf(name);
    g.drawImage(atlas,slot*256+sx,first+sy,sw,sh,x,y,w,h);
  }
  function shade(x,y,w,h,strength){
    g.save();
    g.translate(x,y);g.scale(w,h);
    const grad=g.createRadialGradient(0,0,.2,0,0,1);
    grad.addColorStop(0,'rgba(14,31,23,'+strength+')');
    grad.addColorStop(1,'rgba(14,31,23,0)');
    g.fillStyle=grad;g.fillRect(-1,-1,2,2);
    g.restore();
  }
  function bush(x,y,w,variant){
    g.drawImage(atlas,variant?268:14,first+(variant?0:16),variant?230:228,variant?139:211,
      x-w/2,y-w*.41,w,w*(variant?.61:.87));
  }
  // El centro de cada tronco o roca es también el centro de colisión.
  function stone(x,y,w){
    g.save();g.translate(x,y);g.scale(w,w*.77);
    g.beginPath();g.moveTo(-.56,-.16);g.lineTo(-.36,-.71);g.lineTo(.08,-.93);
    g.lineTo(.44,-.6);g.lineTo(.58,-.12);g.lineTo(.22,.14);g.lineTo(-.39,.07);
    g.closePath();g.clip();
    texture('rachel_rock01',6,1,118,108,-.6,-1,1.2,1.2);
    g.fillStyle='#57291866';g.beginPath();g.moveTo(-.58,-.37);g.lineTo(.1,-.16);
    g.lineTo(.34,-.66);g.lineTo(.65,-.48);g.lineTo(.6,.2);g.lineTo(-.57,.2);g.fill();
    g.restore();
  }
  function cactus(x,y,size){
    g.save();g.translate(x,y);g.scale(size,size);
    function stem(x,y,w,h){
      g.save();g.translate(x,y);g.beginPath();g.roundRect(-w/2,-h,w,h,w/2);g.clip();
      texture('des_cactus',4,2,106,124,-w/2,-h,w,h);
      g.fillStyle='#35582188';g.fillRect(0,-h,w/2,h);g.restore();
    }
    stem(-20,-39,34,14);stem(-32,-39,15,42);
    stem(19,-25,32,13);stem(30,-25,13,38);stem(0,6,24,118);
    texture('des_cactus',0,137,36,36,-14,-120,21,21);
    g.restore();
  }
  function dryLand(x,y,size){
    g.save();g.translate(x,y);g.scale(size,size);
    const variant=random();
    shade(13,0,85,34,.5);
    if(variant<.33){
      stone(5,0,91);stone(-37,9,45);stone(42,12,26);
    }else if(variant<.74){
      cactus(0,0,1.06);cactus(-35,10,.55);stone(30,6,29);
    }else{
      texture('desert_tree02',25,8,120,232,-11,-136,22,140);
      for(let i=0;i<10;i++){
        g.save();g.translate(0,-123);g.scale(1,.72);g.rotate(i*Math.PI/5);
        texture('moro_tree1_01',3,1,250,254,-29,-106,58,117);
        g.restore();
      }
      stone(-9,3,35);
    }
    g.restore();
  }
  function tree(x,y,scale){
    if(desert)return dryLand(x,y,scale);
    g.save();g.translate(x,y);g.scale(scale,scale);
    shade(22,-16,138,63,.68);

    g.drawImage(atlas,518,first+48,208,194,-14,-128,28,130);
    if(geffen){
      const flowers=random()>.45;
      for(let k=0;k<5;k++){
        const a=2.4*k;
        const dx=Math.cos(a)*37-63,dy=-194+Math.sin(a)*34;
        texture('gl_di_tree.01',17,16,220,217,dx,dy,125,130);
        if(flowers)texture('newtree_02',2,1,117,130,dx+11,dy,93,101);
      }
      texture('mo-leaves3',30,7,195,115,-53,-220,108,68);
      g.restore();return;
    }
    for(let k=0;k<5;k++){
      const a=k*2.4;
      bush(Math.cos(a)*37,-109+Math.sin(a)*32,102+random()*30,forest||k%2);
    }
    bush(0,-156,146,forest);
    if(forest)g.drawImage(atlas,768,first,130,256,-58,-118,124,120);
    g.restore();
  }
  // El atlas y las miniaturas siguen siendo planos. En campo basta una
  // superficie pequeña por árbol para ordenar las copas por los pies.
  function canopy(x,y,paint){
    if(!layers)return paint(g);
    const sheet=document.createElement('canvas'),left=x-166,top=y-286;
    sheet.width=Math.ceil(344*scale);sheet.height=Math.ceil(368*scale);
    const previous=g;
    g=sheet.getContext('2d');
    g.imageSmoothingEnabled=!!sector.rivers;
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
  if(base){
    for(const [x,y] of [...(sector.groves||[])].sort((a,b)=>a[1]-b[1]))plantTree(x,y,.84+random()*.18);
    return canvas;
  }
  const blocked=reliefTest(sector);
  for(let i=0;i<155;i++){
    const x=random()*width,y=random()*height;
    if(blocked(x,y,32)){
      if(!desert || i%4!==0)random(); // Mantener las variantes de los demás obstáculos.
      continue;
    }
    if(desert){
      shade(x,y,23,11,.19);
      if(i%4===0)texture('desert_branches',2,19,130,227,x-12,y-29,25,32);
      else stone(x,y,10+random()*17);
      continue;
    }
    shade(x,y,28,13,.24);
    bush(x,y,15+19*random(),true);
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
