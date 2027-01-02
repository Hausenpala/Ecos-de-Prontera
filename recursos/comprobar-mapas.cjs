'use strict';
// Verificación del resultado distribuible, sin cliente, sin conexión ni perfil real.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const env=require('../tests.cjs');
env.assetBytes=name=>fs.readFileSync(path.join(__dirname,'../assets',name));
function check(){
  let sum=0;
  for(const area of Object.values(adventureGrounds)){
    const {grid,entry,exit,zoom,layers,division,code}=area;
    sizeArena('payon',zoom);arrival.splice(0,2,...arenaPoint(entry));
    const nav=createNavigation(area,[]);
    const {cols,rows,frame:[l,t,w,h]}=grid;
    const cells=new Uint8Array(rows*cols);
    for(const [y,a,b] of grid.walk){
      assert(a>=0&&a<b&&b<=cols&&y>=0&&y<rows);
      cells.fill(1,y*cols+a,y*cols+b);
    }
    let count=0;
    for(let i=0;i<cells.length;i++){
      const [x,y]=arenaPoint([l+(i%cols+.5)*w/cols,t+(Math.floor(i/cols)+.5)*h/rows]);
      const pass=!!cells[i];
      assert.equal(nav.walkable(x,y),pass,code+' casilla '+i);
      if(pass){count++;assert(nav.reachable(x,y),code+' aislada '+i)}
    }
    for(const goal of area.courts||[exit]){
      const [x,y]=arenaPoint(goal),body={x:arrival[0],y:arrival[1]};
      assert(nav.reachable(x,y),code+' destino');
      const route=nav.trail(body,{x,y});
      for(const p of route){
        nav.move(body,p.x-body.x,p.y-body.y);
        assert(dist(body,p)<.01,code+' paso bloqueado '+JSON.stringify(p));
      }
      assert(dist(body,{x,y})<.01);
    }
    const png=assetBytes(code+'.png');
    assert.equal(png.readUInt32BE(16),1056);assert.equal(png.readUInt32BE(20),828);
    if(layers.length){
      const atlas=assetBytes(code+'-objetos.png');
      const W=atlas.readUInt32BE(16),H=atlas.readUInt32BE(20);
      for(const [x,y,w,h] of layers)assert(x>=0&&y>=0&&w>0&&h>0&&x+w<=W&&y+h<=H);
    }
    for(let i=0;i<division**2;i++){
      const b=assetBytes(code+'-'+i+'.webp');
      assert.equal(b.toString('ascii',8,12),'WEBP');
      assert.equal(b.readUInt32LE(4)+8,b.length);
    }
    sum+=count;
    console.log('OK',code,count,'casillas,',layers.length,'objetos en primer plano');
  }
  console.log('OK ·',sum,'casillas transitables. Recorridos completos sin teletransporte.');
}
vm.runInContext('('+check.toString()+')()',env,{filename:'comprobar-mapas',timeout:60000});
