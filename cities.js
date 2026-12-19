'use strict';

// Coordenadas en píxeles del fondo. La posición del actor corresponde a sus pies.
const cities={
  prontera:{
    name:'Prontera',image:'prontera',file:'prontera.webp',width:1632,height:1058,
    spawn:[816,600],fountain:[816,403,166,115],
    // Contorno en orden horario, con entradas laterales para los dos mercados.
    streets:[[694,171],[940,171],[1010,184],[1220,220],[1235,325],[1180,334],
      [1180,381],[1246,382],[1252,420],[1460,386],[1510,436],[1575,469],
      [1575,560],[1522,566],[1488,510],[1380,493],[1310,584],[1194,612],
      [1122,660],[1105,711],[1030,731],[1050,770],[1033,833],[995,880],
      [985,924],[654,924],[628,890],[596,837],[582,780],[604,739],
      [523,706],[513,654],[453,618],[320,589],[236,508],[129,508],
      [98,551],[54,529],[54,464],[113,450],[164,386],[200,362],
      [345,381],[365,390],[453,385],[450,328],[391,324],[354,231],
      [526,185]],
    // Rectángulos de bancos y estandartes, elipses para faroles y jardineras.
    boxes:[[418,424,557,487],[1075,424,1214,487],[586,757,642,835],[989,757,1045,835]],
    ellipses:[[396,538,25,21],[1236,538,25,21],[471,235,22,16],[1161,235,22,16]],
    beds:[
      [[422,333],[430,268],[507,203],[615,163],[687,151],[686,250],[606,267],[568,333]],
      [[946,151],[1017,163],[1125,203],[1202,268],[1210,333],[1064,333],[1026,267],[946,250]]
    ],
    districts:[[0,0,400,1058,'Mercado oeste'],[1232,0,1632,1058,'Mercado este'],
      [0,0,1632,310,'Jardines del norte'],[0,711,1632,1058,'Paseo de los estandartes']],
    landmarks:[[816,189],[215,454],[1420,447],[816,883]],
    locals:[['child',1286,439,1.35,9],['cat',455,525,1.28,9],['poring',1190,560,1.24,5]]
  }
};
const townMap=cities.prontera;
function districtAt(city,x,y){
  return city.districts.find(([l,t,r,b])=>x>=l&&x<=r&&y>=t&&y<=b)?.[4]||'Plaza central';
}
function inStreet(points,x,y){
  let inside=false;
  for(let i=0,j=points.length-1;i<points.length;j=i++){
    const [a,b]=points[i],[c,d]=points[j];
    if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)inside=!inside;
  }
  return inside;
}
function cityWalkable(city,x,y,services){
  const within=([cx,cy,rx,ry])=>((x-cx)/rx)**2+((y-cy)/ry)**2<=1;
  return inStreet(city.streets,x,y)&&!(city.fountain&&within(city.fountain))
    &&!city.ellipses.some(within)&&!city.beds.some(points=>inStreet(points,x,y))
    &&!city.boxes.some(([l,t,r,b])=>x>=l&&x<=r&&y>=t&&y<=b)
    &&!services.some(npc=>Math.hypot(x-npc.x,y-npc.y)<37)
    &&!city.locals.some(([,a,b])=>Math.hypot(x-a,y-b)<25);
}
function moveInCity(unit,oldX,oldY){
  // Deslizar por el eje libre. Dividir el paso para no saltar colisiones delgadas.
  const count=Math.max(1,Math.ceil(Math.hypot(unit.x-oldX,unit.y-oldY)/6));
  const dx=(unit.x-oldX)/count,dy=(unit.y-oldY)/count;
  let x=oldX,y=oldY;
  for(let i=0;i<count;i++){
    if(dx&&cityWalkable(townMap,x+dx,y,townServices))x+=dx;
    if(dy&&cityWalkable(townMap,x,y+dy,townServices))y+=dy;
  }
  unit.x=x;unit.y=y;
}
function cityRadar(size,zoom=1){
  const {width,height,image}=townMap;
  const scale=(size-16)*zoom/Math.max(width,height);
  const offset=(p,length)=>length*scale<=size?(size-length*scale)/2:clamp(size/2-p*scale,size-length*scale,0);
  const left=offset(hero.x,width),top=offset(hero.y,height);
  map.fillStyle='#233a51';
  map.fillRect(0,0,size,size);
  map.drawImage(images[image],left,top,width*scale,height*scale);
  map.strokeStyle='#fff7bd';
  map.lineWidth=1.5;
  map.strokeRect(left+view.x*scale,top+view.y*scale,view.w*scale,view.h*scale);
  map.textAlign='center';
  map.font='bold 17px sans-serif';
  for(const npc of townServices){
    const x=left+npc.x*scale,y=top+npc.y*scale;
    map.fillStyle='#163755';
    map.beginPath();map.arc(x,y,12,0,TAU);map.fill();
    map.fillStyle='#ffed9e';
    map.fillText(npc.key,x,y+6);
  }
  return [left+hero.x*scale,top+hero.y*scale];
}
