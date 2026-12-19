'use strict';

// Coordenadas del arte. La física y el atlas usan los mismos dos bordes que el dibujo.
function riverBanks({course},y){
  let i=1;
  while(i<course.length-1 && course[i][0]<y)i++;
  const [a,x1,w1]=course[i-1],[b,x2,w2]=course[i];
  const t=Math.min(1,Math.max(0,(y-a)/(b-a))),k=t*t*(3-2*t);
  const x=x1+(x2-x1)*k+5*Math.sin(y*.026);
  const w=w1+(w2-w1)*k+4*Math.sin(y*.05)+2*Math.sin(y*.13);
  return [x-w,x+w];
}

function riverPath(g,river,from,to,inset=0){
  g.beginPath();
  for(let y=from;y<to;y+=5)g.lineTo(riverBanks(river,y)[0]+inset,y);
  const [left,right]=riverBanks(river,to);
  g.lineTo(left+inset,to);
  for(let y=to;y>from;y-=5)g.lineTo(riverBanks(river,y)[1]-inset,y);
  g.lineTo(riverBanks(river,from)[1]-inset,from);
  g.closePath();
}

// El mismo eje inclinado define el dibujo, el paso entre barandas y el atlas.
function bridgeSpans(river,scale=1){
  return river.bridges.map(([y,half,slope,type])=>{
    const [a,b]=riverBanks(river,y),center=(a+b)/2;
    const height=x=>y+slope*(x-center);
    let left=a,right=b;
    for(let row=0;row<=2484;row+=2){
      const [lo,hi]=riverBanks(river,row);
      if(Math.abs(row-height(lo))<=half)left=Math.min(left,lo);
      if(Math.abs(row-height(hi))<=half)right=Math.max(right,hi);
    }
    return {left:(left-26)*scale,right:(right+26)*scale,half:half*scale,slope,type,
      at:x=>height(x/scale)*scale};
  });
}

function drawRiverLimits(g,area){
  g.save();
  g.strokeStyle='#95faff';g.fillStyle='#093b6966';
  for(const river of area.rivers){
    const spans=bridgeSpans(river);
    g.save();g.beginPath();g.rect(0,0,3168,2484);
    for(const {left,right,at,half} of spans){
      g.moveTo(left,at(left)-half);g.lineTo(right,at(right)-half);
      g.lineTo(right,at(right)+half);g.lineTo(left,at(left)+half);g.closePath();
    }
    g.clip('evenodd');
    riverPath(g,river,0,2484);
    g.fill();g.stroke();g.restore();
    for(const {left,right,at,half} of spans)for(const side of [-half,half]){
      g.beginPath();g.moveTo(left,at(left)+side);g.lineTo(right,at(right)+side);g.stroke();
    }
  }
  g.strokeStyle='#fff';
  for(const [x,y] of area.sites){
    g.strokeRect(x-18,y-18,36,36);
  }
  g.restore();
}

// Los senderos toman su textura de un claro de tierra del mismo fondo.
function paintTrails(g,trails,base,random){
  const tile=document.createElement('canvas');
  tile.width=126;tile.height=104;
  tile.getContext('2d').drawImage(base,1440,944,126,104,0,0,126,104);
  const dirt=g.createPattern(tile,'repeat');
  g.save();
  g.lineJoin=g.lineCap='round';
  g.beginPath();
  for(const trail of trails){
    g.moveTo(...trail[0]);
    for(let i=1;i<trail.length-1;i++){
      const [x,y]=trail[i],[nx,ny]=trail[i+1];
      g.quadraticCurveTo(x,y,(x+nx)/2,(y+ny)/2);
    }
    g.lineTo(...trail.at(-1));
  }
  for(const [w,alpha] of [[142,.13],[120,.24],[104,.4],[87,.54],[68,.6]]){
    g.lineWidth=w;g.globalAlpha=alpha;g.strokeStyle=dirt;g.stroke();
  }
  g.globalAlpha=1;
  g.lineWidth=84;g.strokeStyle='#a8693229';g.stroke();
  g.lineWidth=49;g.strokeStyle='#ffe5a124';g.stroke();
  for(const trail of trails){
    let [px,py]=trail[0];
    for(let i=1;i<trail.length;i++){
      const [x,y]=trail[i],[nx,ny]=trail[i+1]||trail[i];
      const ex=(x+nx)/2,ey=(y+ny)/2;
      for(let t=0;t<1;t+=.015){
        const u=1-t,a=u*u*px+2*u*t*x+t*t*ex,b=u*u*py+2*u*t*y+t*t*ey;
        const w=1+random()*5;
        g.fillStyle=random()<.5?'#73462951':'#fff2af88';
        g.beginPath();g.ellipse(a+random()*108-54,b+random()*100-50,w,w*.56,0,0,Math.PI*2);g.fill();
      }
      px=ex;py=ey;
    }
  }
  g.restore();
}

function paintBridge(g,span,random,bush,rock){
  const {left,right,at,slope,half,type}=span;
  if(type==='islet'){
    const x=(left+right)/2,y=at(x);
    // Los dos tramos terminan en una ribera irregular con un sendero de losas.
    g.save();g.translate(x,y);
    for(const [r,color] of [[15,'#18546199'],[9,'#c4d5a5'],[4,'#947546'],[0,'#899946']]){
      g.beginPath();
      for(let i=0;i<80;i++){
        const a=i*Math.PI/40,u=(89+r+5*Math.sin(5*a))*Math.cos(a);
        g.lineTo(u,slope*u+(half+r+6*Math.sin(7*a))*Math.sin(a));
      }
      g.closePath();g.fillStyle=color;g.fill();
    }
    for(let i=0;i<690;i++){
      const a=random()*Math.PI*2,r=Math.sqrt(random()),u=85*r*Math.cos(a);
      g.fillStyle=i%2?'#30462659':'#fff7ac56';
      g.fillRect(u,slope*u+79*r*Math.sin(a),4,3);
    }
    for(let i=-3;i<=3;i++)for(let j=-1;j<=1;j++){
      const u=i*23+random()*6,v=slope*u+j*19+random()*5;
      g.fillStyle='#63583d';g.beginPath();g.ellipse(u,v+2,12,8,0,0,Math.PI*2);g.fill();
      g.fillStyle='#cec39a';g.beginPath();g.ellipse(u,v,12,8,0,0,Math.PI*2);g.fill();
    }
    for(let i=-3;i<=3;i++)for(const side of [-1,1]){
      const u=i*19,v=slope*u+side*(84-i*i*2);
      if(i%2)bush(u,v,34,true);else rock(u,v,23+random()*15);
    }
    g.restore();
    paintBridge(g,{...span,right:x-68,type:'timber'},random);
    paintBridge(g,{...span,left:x+68,type:'timber'},random);
    return;
  }
  g.save();
  g.transform(1,slope,0,1,left,at(left));
  const length=right-left,count=Math.round(length/19),step=length/count;
  const stone=type==='gate'||type==='ruins',marsh=type==='marsh';
  for(let i=1;i<=4;i++){
    g.fillStyle='#10333315';g.fillRect(6,half,length,9*i);
  }
  g.fillStyle='#16332566';g.fillRect(5,12-half,length,half*2+9);
  if(stone){
    const royal=type==='gate';
    g.fillStyle='#948976';g.fillRect(0,-half,length,2*half);
    const rows=royal?13:9;
    for(let j=0;j<rows;j++){
      const h=2*half/rows,y=-half+j*h;
      let x=0;
      while(x<length){
        const w=Math.min(length-x,13+random()*(royal?13:21));
        g.fillStyle=['#c8b89c','#c1b59b','#d0c4a6','#bcb59d'][Math.floor(random()*4)];
        g.beginPath();g.roundRect(x,y,w-.3,h-.6,Math.min(4,w/3));g.fill();
        g.fillStyle='#fff2c95c';g.fillRect(x+1,y+1,Math.max(0,w-3),2);
        for(let i=0;i<5;i++){
          g.fillStyle=i%2?'#67604a4d':'#ffedb961';
          g.fillRect(x+random()*w,y+random()*h,1.6,1.2);
        }
        if(!royal && random()<.36){
          g.fillStyle='#73803862';g.fillRect(x,y+h-4,w*.7,5);
        }
        x+=w;
      }
    }
    for(const side of [-1,1]){
      const y=side*(half-24);
      g.fillStyle='#5c4c375e';g.fillRect(0,y-6,length,12);
      g.fillStyle=royal?'#e1be6f':'#acb170';g.fillRect(0,y-3,length,5);
    }
    if(royal){
      g.save();g.translate(length/2,0);
      for(const [r,color] of [[42,'#73604a'],[39,'#e9c580'],[35,'#88785c']]){
        g.fillStyle=color;g.beginPath();g.arc(0,0,r,0,Math.PI*2);g.fill();
      }
      g.fillStyle='#efd99a';g.beginPath();
      for(let j=0;j<16;j++){
        const a=j*Math.PI/8,r=j%2?10:j%4?21:32;
        g.lineTo(r*Math.cos(a),r*Math.sin(a));
      }
      g.closePath();g.fill();g.restore();
    }
    for(const edge of [-half,half]){
      g.fillStyle='#564e42';g.fillRect(0,edge-13,length,18);
      for(let x=0;x<length;x+=42){
        const w=Math.min(40,length-x);
        g.fillStyle='#c7bfa5';g.fillRect(x,edge-14,w,11);
        g.fillStyle='#eee6c9';g.fillRect(x,edge-15,w,3);
      }
    }
    for(const side of [-half,half])for(const x of [5,length-5]){
      g.fillStyle='#675c4b';g.fillRect(x-11,side-27,22,32);
      g.fillStyle='#ac9f7e';g.fillRect(x-10,side-25,15,27);
      g.fillStyle='#877c63';g.fillRect(x-14,side-31,28,10);
      g.fillStyle='#ede1bc';g.fillRect(x-14,side-33,28,7);
    }
    g.restore();return;
  }
  g.fillStyle='#472e23';g.fillRect(0,-half,length,half*2+5);
  const boards=marsh?['#75684b','#95906a','#988061','#7e7752']:['#c08a52','#ce9b62','#b78149','#d4a46b'];
  for(let i=0;i<count;i++){
    const x=i*step,top=-half+random()*(marsh?10:3);
    g.fillStyle=boards[Math.floor(random()*4)];
    g.fillRect(x,top,step-1.5,half*2-2);
    g.fillStyle='#ffe7a791';g.fillRect(x,top,2,half*2-2);
    g.fillStyle='#63371759';g.fillRect(x+step-4,top,2,half*2-2);
    for(let n=0;n<12;n++){
      g.fillStyle=n%2?'#6f3a1e42':'#ffe5ab52';
      g.fillRect(x+3+random()*(step-6),top+random()*(2*half-45),1,5+random()*37);
    }
    for(const side of [-1,1]){
      g.fillStyle='#5c3928';g.fillRect(x+step/2-2,side*(half-12),4,3);
    }
  }
  for(const side of [-1,1]){
    const edge=side*half;
    for(let i=1;i<=3;i++){
      g.fillStyle='#60341b1e';g.fillRect(0,edge-(side>0?8*i:0),length,8*i);
    }
    g.fillStyle='#523425';g.fillRect(-7,edge-4,length+14,10);
    g.fillStyle='#e5ab63';g.fillRect(-7,edge-5,length+14,4);
    for(let j=0;j<=4;j++){
      const x=length*j/4;
      if(j<4 && !marsh){
        g.beginPath();g.moveTo(x,edge-21);g.quadraticCurveTo(x+length/8,edge-7,x+length/4,edge-21);
        g.lineWidth=5;g.strokeStyle='#57331d';g.stroke();
        g.lineWidth=2;g.strokeStyle='#ffda8d';g.stroke();
      }
      g.fillStyle='#573823';g.fillRect(x-6,edge-29,13,34);
      g.fillStyle='#a66c3d';g.fillRect(x-5,edge-27,7,29);
      g.fillStyle='#f0bb75';g.fillRect(x-6,edge-30,13,6);
      g.fillStyle='#e3cf95';g.fillRect(x-7,edge-22,15,4);
    }
  }
  g.restore();
}

function paintRivers(g,area,base,random,bush,stone,shade){
  // Suelo de bosque, ladera seca y humedal. Mantener el claro inicial luminoso.
  for(const [x,y,w,h,tint] of [[910,475,655,426,'#234820a6'],[2440,575,662,452,'#d5b465b0'],
    [766,1915,585,510,'#496335bf'],[2490,2020,505,368,'#b59854a3']]){
    g.save();g.translate(x,y);g.scale(w,h);
    const light=g.createRadialGradient(0,0,.22,0,0,1);
    light.addColorStop(0,tint);light.addColorStop(1,tint.slice(0,7)+'00');
    g.fillStyle=light;g.fillRect(-1,-1,2,2);g.restore();
  }
  paintTrails(g,area.trails,base,random);
  for(const river of area.rivers){
    const spans=bridgeSpans(river);
    const marsh=spans.find(b=>b.type==='marsh');
    g.save();
    // Tierra húmeda, espuma de orilla, aguas someras y canal profundo.
    for(const [inset,color] of [[-19,'#44382349'],[-10,'#846a40'],[-4,'#d5bd82'],[0,'#b3e6ca'],
      [4,'#60bba9'],[12,'#42a6a4'],[23,'#3997a2'],[38,'#328da0']]){
      riverPath(g,river,0,2484,inset);
      g.fillStyle=color;g.fill();
    }
    g.save();
    riverPath(g,river,0,2484);
    g.clip();
    g.globalAlpha=.12;
    g.drawImage(base,0,0,3168,2484);
    g.globalAlpha=1;
    for(let i=0;i<1550;i++){
      const y=random()*2484,[a,b]=riverBanks(river,y);
      const x=a+random()*(b-a),w=4+random()*26;
      g.fillStyle=i%5===0?'#ffffff7d':i%2?'#bafafa45':'#16447531';
      g.beginPath();g.ellipse(x,y,w,1+random()*1.4,random()*.25-.12,0,Math.PI*2);g.fill();
    }
    g.restore();
    for(let y=0;y<2484;y+=10+random()*14){
      for(const side of [0,1]){
        const sign=side?1:-1,x=riverBanks(river,y)[side]+sign*(random()*21-7);
        if(spans.some(s=>Math.abs(s.at(x)-y)<s.half+23))continue;
        const wet=marsh && Math.abs(marsh.at(x)-y)<330;
        shade(x,y,31,13,.35);
        if(wet){
          for(let i=0;i<14;i++){
            const dx=x+sign*random()*44;
            g.beginPath();g.moveTo(dx,y);g.lineTo(dx+random()*22-11,y-12-random()*37);
            g.lineWidth=3;g.strokeStyle=i%2?'#485622':'#b6b94e';g.stroke();
          }
        }
        if(random()<.68){
          bush(x,y,24+random()*31,true);
          if(random()<.22){
            for(let i=0;i<5;i++){
              g.fillStyle=i%2?'#fff6c0':'#ffd261';
              g.fillRect(x+random()*20-10,y-random()*10,4,4);
            }
          }
        }else stone(x,y,12+random()*25);
        if(random()<(wet?.7:.13)){
          for(let i=0;i<4;i++){
            const px=x-sign*(21+random()*26),py=y+random()*26;
            g.fillStyle=i%2?'#94c85c':'#6fa945';
            g.beginPath();g.ellipse(px,py,9,6,0,.4,Math.PI*2);g.lineTo(px,py);g.fill();
            if(!i){g.fillStyle='#ffd3ec';g.fillRect(px-3,py-4,7,5)}
          }
        }
      }
    }
    for(const span of spans)paintBridge(g,span,random,bush,stone);
    g.restore();
  }
  paintLandmarks(g,area.landmarks,bush,stone,shade);
}

// Las bases de las construcciones son también los centros de colisión.
function paintLandmarks(g,{logs,mill,ruins,gate},bush,stone,shade){
  function rect(x,y,w,h,color){
    g.fillStyle=color;g.fillRect(x,y,w,h);
  }
  function oval(x,y,w,h,color){
    g.fillStyle=color;g.beginPath();g.ellipse(x,y,w,h,0,0,Math.PI*2);g.fill();
  }
  function roof(x,y,w,h,colors){
    g.save();g.translate(x,y);
    for(let i=0;i<7;i++){
      const r=w*(1-i/8);
      rect(-r,-i*h/7,r*2,1+h/7,colors[0]);
      for(let j=-r;j<r;j+=12)rect(j,1-i*h/7,Math.min(r-j,11),h/7-3,colors[1+(j%3===0?1:0)]);
      rect(-r,-i*h/7,r*2,2,'#ffe5b04d');
    }
    g.restore();
  }
  for(const [x,y] of logs){
    shade(x+10,y,93,35,.7);
    g.save();g.translate(x,y);g.rotate(-.16);
    for(let i=0;i<5;i++){
      const v=-i*13;
      rect(-47,v-9,89,17,'#54321e');rect(-46,v-8,88,11,'#955b2d');
      rect(-42,v-6,76,2,'#c38b4b');
      oval(42,v,8,9,'#5b361e');oval(42,v,6,7,'#efc783');oval(42,v,3,4,'#ac703a');
    }
    for(const dx of [-29,25])rect(dx,-61,5,69,'#ceb17d');
    g.restore();bush(x-42,y+4,48,true);
  }
  for(const [i,[x,y]] of ruins.entries()){
    const h=i?52:117;
    shade(x+18,y,90,36,.65);
    rect(x-39,y-18,78,27,'#695e47');rect(x-39,y-22,78,22,'#bbae8e');
    rect(x-27,y-h,54,h-15,'#8f8168');rect(x-24,y-h,37,h-15,'#d6c8a4');
    for(let j=-18;j<20;j+=9)rect(x+j,y-h,3,h-16,'#6554404f');
    if(!i){
      rect(x-35,y-h-12,70,20,'#96866e');rect(x-34,y-h-11,59,12,'#cdbf9e');
      bush(x-14,y-h,45,true);
    }else stone(x+27,y+6,45);
    oval(x,y-h-11,34,9,'#e5d8b2');bush(x-28,y-8,43,true);
  }
  for(const [x,y] of gate){
    shade(x+7,y,94,32,.66);
    for(let i=0;i<7;i++){
      const v=y-15*i;
      rect(x-36,v-14,72,17,'#5d5749');rect(x-35,v-14,70,14,'#c3b79c');
      rect(x+17,v-14,18,14,'#95876c');rect(x-15+20*(i%2),v-14,2,14,'#7e705a');
    }
    rect(x-12,y-83,20,43,'#74604b');rect(x-10,y-80,16,37,'#31343c');
    rect(x-5,y-74,6,25,'#ffc85e');
    roof(x,y-115,53,65,['#273e4e','#426374','#517989']);
    oval(x,y-171,6,8,'#e0b45d');bush(x+22,y-3,61,true);
  }
  const [x,y]=mill[0],[wheelX,wheelY]=mill[1];
  shade(x+53,y,165,53,.76);
  rect(x-59,y-114,135,121,'#583727');rect(x-54,y-111,123,99,'#ead5a6');
  for(const u of [-52,6,60])rect(x+u,y-112,7,109,'#72452b');
  rect(x-55,y-57,122,6,'#885433');rect(x-37,y-48,31,47,'#73472e');
  for(const u of [-34,25]){
    rect(x+u,y-93,23,30,'#60442e');rect(x+u+3,y-90,17,23,'#f9c064');
    rect(x+u+10,y-91,3,25,'#704525');rect(x+u,y-80,23,3,'#704525');
  }
  rect(x+43,y-175,19,65,'#8e694e');rect(x+39,y-181,27,12,'#c0a481');
  roof(x+7,y-119,84,68,['#693121','#b65332','#cb7041']);
  g.save();g.translate(wheelX,wheelY-48);
  oval(4,6,64,61,'#291b126b');
  for(let i=0;i<14;i++){
    g.rotate(Math.PI/7);
    rect(-4,0,8,60,'#60391e');rect(-2,0,3,55,'#cb9051');
    rect(-12,46,25,13,'#4d2a1d');rect(-11,49,22,7,'#ab6a36');
  }
  oval(0,0,16,16,'#513526');oval(0,0,11,11,'#ca9254');oval(0,0,6,6,'#534333');
  g.restore();bush(x-48,y+3,40,true);bush(x+41,y,50,true);
}
