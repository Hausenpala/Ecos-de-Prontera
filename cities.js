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
    scale:.78,reach:64,songs:[8,4,154,101],returnSong:8,
    // Solo los oficios usan cabeza separada. Los demás NPC traen su propio peinado.
    looks:{guild:{sex:'f',hair:17},expedition:{sex:'m',hair:8},
      archer:{sex:'f',hair:23},knight:{sex:'m',hair:12},mage:{sex:'f',hair:29}},
    services:[
      ['kafra','Misty','Kafra','kafra',605,500,'kafraCoin','¿Guardamos tus hallazgos o revisamos tus fichas?'],
      ['smith','Hollgrehenn','Herrero','smith',1027,500,'anvil','Muéstrame la pieza que quieres mejorar.'],
      ['hats','Alora','Sombrerería','vendor',1328,531,'poringhat','¿Buscas algo para completar tu atuendo?'],
      ['stylist','Príncipe Shammi','Estilista','stylist',329,516,'comb','¿Probamos otro peinado? Es gratis.'],
      ['guild','Boya','Job Changer','knight',921,845,'skills','Clases y encargos.'],
      ['tower','Capitán Janssen','Torre infinita','archer',706,296,'bow','¿Listo para subir a la torre?'],
      ['fair','Lumi','Bazar de la Fortuna','vendor',585,624,'card','Cartas y cajas de Midgard.'],
      ['expedition','Ur','Teletransporte','sword',744,783,'bow','Los caminos están abiertos. ¿Adónde partimos hoy?']
    ],
    locals:[['child',1455,461,1,9],['cat',455,525,1,9],['vendor',253,412,.96,7]],
    // Los vecinos en movimiento ceden el paso. Los puestos fijos sí son sólidos.
    walkers:[
      ['archer',49,[[225,450],[380,495],[512,502],[532,563],[716,570],[532,563],[512,502],[380,495]]],
      ['knight',42,[[744,216],[823,205],[904,216],[823,205]]],
      ['mage',54,[[1098,552],[949,607],[843,744],[949,607]]],
      ['poring',35,[[665,679],[790,626],[861,677],[770,705]]]
    ],
    ambience:[
      [816,403,430,8,['se_prtthewaterofabrook']],
      [250,412,300,12,['se_prtmarket01','se_prtmarket_04']],
      [1328,484,300,12,['se_prtmarket_04','se_prtmarket01']],
      [816,242,620,15,['se_prtbird_01','se_prtbird_05']],
      [816,180,820,95,['se_prtchbell_03']]
    ]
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
    &&!services.some(npc=>Math.hypot(x-npc.x,y-npc.y)<30)
    &&!city.locals.some(([,a,b])=>Math.hypot(x-a,y-b)<20);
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
function cityRadar(size){
  const {width,height,image}=townMap;
  const scale=(size-12)/Math.max(width,height),left=(size-width*scale)/2,top=(size-height*scale)/2;
  map.fillStyle='#233a51';
  map.fillRect(0,0,size,size);
  map.drawImage(images[image],left,top,width*scale,height*scale);
  map.strokeStyle='#fff7bd';
  map.lineWidth=1.5;
  map.strokeRect(left+view.x*scale,top+view.y*scale,view.w*scale,view.h*scale);
  map.textAlign='center';
  map.font='bold 12px sans-serif';
  for(const npc of townServices){
    const x=left+npc.x*scale,y=top+npc.y*scale;
    map.drawImage(images[npc.icon],x-9,y-9,18,18);
    if(npc===townFocus)map.drawImage(images.ico_destination,x-8,y-27,16,22);
    if(npc.id==='guild' && guildReady){
      map.fillStyle='#ffe958';map.fillText('!',x+9,y-6);
    }
  }
  return [left+hero.x*scale,top+hero.y*scale];
}
