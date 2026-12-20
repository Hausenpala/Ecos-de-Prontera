'use strict';

// Coordenadas de autoría compartidas por el campo, la navegación y el atlas.
function riverBanks({course},y){
  let i=1;
  while(i<course.length-1 && course[i][0]<y)i++;
  const [a,x1,w1]=course[i-1],[b,x2,w2]=course[i];
  const t=Math.min(1,Math.max(0,(y-a)/(b-a))),k=t*t*(3-2*t);
  const x=x1+(x2-x1)*k+7*Math.sin(y*.026);
  const w=w1+(w2-w1)*k+5*Math.sin(y*.05)+2*Math.sin(y*.13);
  return [x-w,x+w];
}
function bridgeSpans(river,scale=1){
  return river.bridges.map(({x,y,slope,half})=>({
    left:(x-240)*scale,right:(x+240)*scale,half:half*scale,
    at:u=>y*scale+slope*(u-x*scale)
  }));
}
function riverPath(g,river){
  g.beginPath();
  for(let y=0;y<=2484;y+=3)g.lineTo(riverBanks(river,y)[0],y);
  for(let y=2484;y>=0;y-=3)g.lineTo(riverBanks(river,y)[1],y);
  g.closePath();
}
function drawRiverLimits(g,area){
  const river=area.rivers[0],[span]=bridgeSpans(river);
  const {left,right,at,half}=span;
  g.save();
  g.strokeStyle='#95faff';g.fillStyle='#093b6966';
  g.save();g.beginPath();g.rect(0,0,3168,2484);
  g.moveTo(left,at(left)-half);g.lineTo(right,at(right)-half);
  g.lineTo(right,at(right)+half);g.lineTo(left,at(left)+half);g.closePath();
  g.clip('evenodd');
  riverPath(g,river);g.fill();g.stroke();g.restore();
  for(const dy of [-half,half]){
    g.beginPath();g.moveTo(left,at(left)+dy);g.lineTo(right,at(right)+dy);g.stroke();
  }
  g.strokeStyle='#fff';
  for(const [x,y] of area.sites)g.strokeRect(x-18,y-18,36,36);
  g.restore();
}

// Proyecciones del RSM completo y de su baranda delantera. La segunda pasada
// coloca la baranda delante de los pies sin ocultar el botín ni los avisos.
function drawCrossing(g,sheet,bridge,front=false,scale=1){
  const {x,y,slope,type}=bridge,h=front?320:448;
  g.save();g.translate(x*scale,y*scale);g.scale(Math.sign(slope)*scale,scale);
  g.imageSmoothingEnabled=true;
  // Dejar un píxel de guarda frente al filtrado de la fila de suelo contigua.
  g.drawImage(sheet,type==='wood'?641:1,front?705:257,638,h-2,-319,-184,638,h-2);
  g.restore();
}
function fieldPattern(g,sheet,index){
  const tile=document.createElement('canvas');
  tile.width=tile.height=256;
  tile.getContext('2d').drawImage(sheet,index*256,0,256,256,0,0,256,256);
  return g.createPattern(tile,'repeat');
}
function paintTrails(g,trails,sheet,random){
  const dirt=fieldPattern(g,sheet,1);
  g.save();g.fillStyle=dirt;
  for(const path of trails){
    let [x,y]=path[0];
    for(let i=1;i<path.length;i++){
      const [u,v]=path[i],[a,b]=path[i+1]||path[i],endX=(u+a)/2,endY=(v+b)/2;
      const steps=Math.ceil(Math.hypot(x-endX,y-endY)/7);
      for(let j=0;j<steps;j++){
        const t=j/steps,k=1-t;
        const px=k*k*x+2*k*t*u+t*t*endX,py=k*k*y+2*k*t*v+t*t*endY;
        const fade=1-((i-1+t)/(path.length-1))**2;
        const r=(40+random()*30)*(.5+.5*fade);
        g.globalAlpha=.11*fade;
        g.beginPath();g.ellipse(px+random()*25-12,py+random()*32-16,r,r*.84,0,0,Math.PI*2);g.fill();
      }
      x=endX;y=endY;
    }
  }
  g.restore();
}

function paintRivers(g,area,sources,random,shade,canopy){
  const sheet=sources.riberas,river=area.rivers[0],bridge=area.bridge;
  const grass=fieldPattern(g,sheet,0);
  g.save();g.imageSmoothingEnabled=true;g.fillStyle=grass;
  // Conservar los suelos GND de Payon y Geffen y el perímetro de campo.webp.
  const regional=!!terrainAtlas.grounds[area.code];
  const blocked=reliefTest(area);
  if(!regional)for(let i=0;i<10;i++){
    const m=85+i*8;
    g.globalAlpha=i===9?1:.23;
    g.fillRect(m,m-17,3168-2*m,2484-2*m+17);
  }
  for(let i=0;i<155;i++){
    const x=180+random()*2808,y=168+random()*2090;
    shade(x,y,65+random()*188,42+random()*85,.21);
    if(!regional && i%6===0){
      g.globalAlpha=.18+random()*.19;
      g.drawImage(sheet,768,0,256,256,x-140,y-146,280,292);
      g.globalAlpha=1;
    }
  }
  paintTrails(g,area.trails,sheet,random);
  // El corte de la ribera usa la textura de desnivel de gef_fild07.
  g.save();riverPath(g,river);g.clip();
  g.fillStyle=sources.water000?g.createPattern(sources.water000,'repeat'):grass;
  g.fillRect(0,0,3168,2484);
  g.fillStyle='#143f36a3';g.fillRect(0,0,3168,2484);
  for(const side of [-1,1]){
    g.save();g.transform(0,1,side,0,0,0);
    for(let y=0;y<2484;y+=2){
      const x=riverBanks(river,y)[side===1?0:1]*side;
      const ledge=55+16*Math.sin(y*.018+side)+12*Math.sin(y*.037)+17*Math.cos(y*.007);
      const w=Math.max(24,ledge);
      g.drawImage(sheet,1024+y%256,0,2,256,y,x-2,2.5,w+2);
      for(let n=0;n<4;n++){
        g.fillStyle='#0a211f32';g.fillRect(y,x+w*.56,2,w*.44+n*7);
      }
    }
    g.restore();
  }
  // Proyectar la silueta del modelo sobre el agua y el desnivel.
  g.shadowColor='#04110fb8';g.shadowBlur=38;g.shadowOffsetY=78*(g.canvas?.width/3168||1);
  drawCrossing(g,sheet,bridge);
  g.restore();

  // Recortes de modelos del campo. Las matas pequeñas son decorativas.
  function plant(index,x,y,size,target=g){
    const w=256*size;
    target.drawImage(sheet,index*256,1024,256,320,x-w/2,y-232*size,w,320*size);
  }
  const oak=area.code==='pay_fild02'?.14:area.code==='gef_fild12'?.88:.64;
  if(regional){
    const edge=(x,y)=>{
      shade(x+16,y-9,125,54,.6);
      plant(random()<oak?0:1,x,y,1.12+random()*.3);
    };
    for(let x=0;x<3280;x+=96){
      for(const y of [90+random()*62,2540+random()*62]){
        const [a,b]=riverBanks(river,y);
        if(x<a-72 || x>b+72)edge(x,y);
      }
    }
    for(let y=160;y<2600;y+=88){
      edge(44+35*random(),y);edge(3090+35*random(),y);
    }
  }
  for(let i=0;i<145;i++){
    const x=206+random()*2760,y=166+random()*2112,[a,b]=riverBanks(river,y);
    if((x>a-50 && x<b+50) || blocked(x,y,66))continue;
    if(Math.abs(x-bridge.x)<356 && Math.abs(y-bridge.y)<190)continue;
    for(let j=0;j<1+i%4;j++)plant(j===2?3:2,x+random()*52,y+random()*35,j===2?.1:.09+random()*.17);
  }
  for(const side of [-1,1]){
    for(let y=10;y<2484;y+=7+random()*31){
      const x=riverBanks(river,y)[side===1?1:0]+side*(random()*18-4);
      if(Math.abs(y-bridge.y-bridge.slope*(x-bridge.x))<95)continue;
      const size=.12+random()**2*.36;
      shade(x,y,110*size,45*size,.55);
      plant(random()<.5?2:4,x,y,size);
    }
  }
  g.save();g.shadowColor='#26190288';g.shadowBlur=12;g.shadowOffsetY=7;
  drawCrossing(g,sheet,bridge);g.restore();
  for(const [x,y] of [...area.trees].sort((a,b)=>a[1]-b[1])){
    const scale=.82+random()*.32;
    shade(x+22,y-10,128*scale,58*scale,.68);
    canopy(x,y,target=>{
      plant(random()<oak?0:1,x,y,scale,target);
      if(random()<.6)plant(4,x-35,y+7,.31,target);
    });
  }
  if(regional){
    g.fillStyle=area.tint;g.fillRect(0,0,3168,2484);
  }
  g.restore();
}
