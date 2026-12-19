'use strict';

// La semilla del terreno es independiente del orden de dibujo y del combate.
function openMeadow(atlas,sector,stage,seed){
  const size=768,cell=size/2,phase=(seed>>>0)/4294967296*Math.PI*2;
  const textures=[],screen=new Map(),radar=new Map();
  function randomAt(x,y,salt=0){
    let n=seed^Math.imul(x,0x9e3779b1)^Math.imul(y,0x85ebca77)^salt;
    n=Math.imul(n^(n>>>16),0x7feb352d);
    n=Math.imul(n^(n>>>15),0x846ca68b);
    n^=n>>>16;
    return ()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);
  }
  // El eje de cada sendero se evalúa en coordenadas del mundo, también en el radar.
  const bend=(v,k)=>Math.sin(v/515+phase+k*2.7)*165+Math.sin(v/185-k+phase)*43;
  const pathY=(x,k)=>1242+k*1910+bend(x,k);
  const pathX=(y,k)=>1584+k*2820+bend(y,k+4);
  function nearRoad(x,y){
    const row=Math.round((y-1242)/1910),col=Math.round((x-1584)/2820);
    return Math.abs(y-pathY(x,row))<112||Math.abs(x-pathX(y,col))<97;
  }
  // El mismo muestreo alimenta la colisión, las copas, el radar y los puntos libres.
  function trees(x,y,w,h){
    const inside=([tx,ty])=>tx>=x&&tx<=x+w&&ty>=y&&ty<=y+h;
    const result=sector.trees.filter(inside);
    for(let j=Math.floor(y/cell);j<=Math.floor((y+h)/cell);j++){
      for(let i=Math.floor(x/cell);i<=Math.floor((x+w)/cell);i++){
        const rng=randomAt(i,j,31);
        if(rng()>[.18,.27,.37,.28][stage])continue;
        const tx=Math.floor(i*cell+64+rng()*(cell-128)),ty=Math.floor(j*cell+64+rng()*(cell-128));
        if(!inside([tx,ty])||nearRoad(tx,ty)||Math.hypot(tx-1584,ty-1242)<330)continue;
        if(!sector.trees.some(([a,b])=>Math.hypot(a-tx,b-ty)<140))result.push([tx,ty]);
      }
    }
    return result;
  }
  function pattern(g,i){
    if(!textures[i]){
      const tile=document.createElement('canvas');
      tile.width=tile.height=256;
      tile.getContext('2d').drawImage(atlas,256*(terrainAtlas.foliage.length+i),terrainAtlas.first,256,256,0,0,256,256);
      textures[i]=tile;
    }
    return g.createPattern(textures[i],'repeat');
  }
  function paint(canvas,i,j,mini){
    const x=i*size,y=j*size,scale=mini?1/8:1;
    // Margen solapado para que el filtrado al reducir no deje líneas entre bloques.
    const margin=2/scale,span=size+2*margin;
    const g=canvas.getContext('2d');
    g.setTransform(scale,0,0,scale,2-x*scale,2-y*scale);
    g.fillStyle=mini?'#88a65a':pattern(g,0);
    g.fillRect(x-margin,y-margin,span,span);
    if(!mini){
      const grass=[pattern(g,1),pattern(g,2)];
      for(let v=j-1;v<=j+1;v++)for(let u=i-1;u<=i+1;u++){
        const rng=randomAt(u,v,942);
        for(let n=0;n<8;n++){
          const a=(u+rng())*size,b=(v+rng())*size,r=35+rng()*146;
          if(a<x-r-margin||a>x+size+r+margin||b<y-r-margin||b>y+size+r+margin)continue;
          g.globalAlpha=.42;g.fillStyle=grass[n%2];
          g.beginPath();g.ellipse(a,b,r,r*.67,n,0,TAU);g.fill();
        }
      }
      g.globalAlpha=1;
    }
    const dirt=mini?'#d9bc88':pattern(g,3);
    function road(vertical,k){
      const start=vertical?y:x;
      g.beginPath();g.lineJoin='round';
      for(let v=start-192;v<=start+size+192;v+=32){
        if(vertical)g.lineTo(pathX(v,k),v);else g.lineTo(v,pathY(v,k));
      }
      g.strokeStyle=dirt;
      for(const [extra,alpha] of [[34,.2],[13,.35],[0,.87]]){
        g.lineWidth=(vertical?76:104)+extra+(stage===3?30:0);
        g.globalAlpha=alpha;g.stroke();
      }
      g.globalAlpha=1;
    }
    const row=Math.round((y+cell-1242)/1910),col=Math.round((x+cell-1584)/2820);
    road(false,row);road(true,col);
    if(!mini){
      const rng=randomAt(i,j,544);
      const brush=terrainBrushes(g,atlas,sector,rng);
      for(let n=0;n<14;n++){
        const tx=x+44+rng()*(size-88),ty=y+44+rng()*(size-88);
        if(nearRoad(tx,ty))continue;
        brush.shade(tx,ty,22,11,.19);
        brush.bush(tx,ty,15+rng()*23,n%4!==0);
      }
    }
    const nearby=trees(x-220,y-108,size+440,size+440).sort((a,b)=>a[1]-b[1]);
    for(const [a,b] of nearby){
      if(mini){
        g.fillStyle='#42713b';g.beginPath();g.arc(a,b,64,0,TAU);g.fill();
      }else{
        const rng=randomAt(a,b,778);
        terrainBrushes(g,atlas,sector,rng).tree(a,b,.83+rng()*.26);
      }
    }
    if(sector.tint){g.fillStyle=sector.tint;g.fillRect(x-margin,y-margin,span,span)}
  }
  function draw(g,x,y,w,h,mini=false){
    const cache=mini?radar:screen,scale=mini?1/8:1,margin=2/scale;
    const left=Math.floor(x/size),right=Math.floor((x+w)/size);
    const top=Math.floor(y/size),bottom=Math.floor((y+h)/size);
    const free=[];
    for(const [key,entry] of cache){
      if(entry.i<left||entry.i>right||entry.j<top||entry.j>bottom){
        cache.delete(key);free.push(entry.canvas);
      }
    }
    for(let j=top;j<=bottom;j++)for(let i=left;i<=right;i++){
      const key=i+','+j;
      if(!cache.has(key)){
        let canvas=free.pop();
        if(!canvas){
          canvas=document.createElement('canvas');
          canvas.width=canvas.height=size*scale+4;
        }
        paint(canvas,i,j,mini);
        cache.set(key,{i,j,canvas});
      }
      g.drawImage(cache.get(key).canvas,i*size-margin,j*size-margin,size+margin*2,size+margin*2);
    }
    for(const c of free)c.width=c.height=0;
  }
  return {trees,draw,counts:()=>[screen.size,radar.size]};
}
