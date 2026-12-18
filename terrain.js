'use strict';

// Una superficie por tramo. El lienzo se reutiliza entre mapas y en el radar.
function paintSector(canvas,atlas,sector) {
  const {cols,rows,tileSize,stride,first,grounds}=terrainAtlas;
  const {grid}=grounds[sector.code];
  canvas.width=3168;
  canvas.height=2484;
  const g=canvas.getContext('2d');
  g.imageSmoothingEnabled=false;
  for(let i=0;i<cols*rows;i++){
    const tile=grid[i];
    g.drawImage(atlas,tile%stride*tileSize,Math.floor(tile/stride)*tileSize,tileSize,tileSize,
      i%cols*72,Math.floor(i/cols)*69,72,69);
  }
  // La decoración nunca altera la secuencia de tiradas de combate.
  let seed=sector.code.startsWith('pay')?103:59;
  seed+=Number(sector.code.slice(-2));
  function random(){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return seed/4294967296;
  }
  const forest=sector.code.startsWith('pay');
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
  function tree(x,y,scale){
    g.save();g.translate(x,y);g.scale(scale,scale);
    shade(22,-16,138,63,.68);
    g.drawImage(atlas,518,first+48,208,194,-14,-128,28,130);
    for(let k=0;k<5;k++){
      const a=k*2.4;
      bush(Math.cos(a)*37,-109+Math.sin(a)*32,102+random()*30,forest||k%2);
    }
    bush(0,-156,146,forest);
    if(forest)g.drawImage(atlas,768,first,130,256,-58,-118,124,120);
    g.restore();
  }
  for(let i=0;i<155;i++){
    const x=random()*canvas.width,y=random()*canvas.height;
    shade(x,y,28,13,.24);
    bush(x,y,15+19*random(),true);
  }
  // Enmarcar el área caminable. El dibujo de los troncos coincide con la colisión.
  for(let x=45;x<canvas.width+160;x+=85){
    tree(x,112+random()*45,1+random()*.38);
    tree(x,2540+random()*57,1.25+random()*.17);
  }
  for(let y=160;y<canvas.height+180;y+=84) {
    tree(52+35*random(),y,1.25);
    tree(3090+36*random(),y,1.22);
  }
  for(const [x,y] of [...sector.trees].sort((a,b)=>a[1]-b[1]))tree(x,y,.85+random()*.24);
  g.fillStyle=sector.tint;
  g.fillRect(0,0,canvas.width,canvas.height);
  return canvas;
}
