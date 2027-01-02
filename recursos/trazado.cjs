'use strict';
// Todas las coordenadas de entrada son celdas @warp (origen suroeste).
const assert=require('node:assert/strict');
const recipes={
  prt_fild06:{entry:[161,281],exit:[207,103],style:'field'},
  pay_fild01:{entry:[164,318],exit:[220,80],style:'field'},
  pay_fild02:{entry:[99,323],exit:[164,82],style:'field'},
  moc_fild12:{entry:[134,311],exit:[177,80],style:'field'},
  moc_fild11:{entry:[160,320],exit:[223,78],style:'field'},
  iz_dun00:{entry:[168,168],exit:[352,337],via:[[39,46]],style:'sea'},
  iz_dun01:{entry:[253,258],exit:[118,165],via:[[41,42]],style:'sea'},
  iz_dun02:{entry:[236,204],exit:[339,328],style:'sea'},
  pay_dun00:{entry:[21,183],exit:[181,33],style:'cave'},
  pay_dun01:{entry:[19,33],exit:[283,28],style:'cave'},
  pay_dun02:{entry:[19,63],exit:[137,126],style:'cave'},
  gld_dun01:{entry:[120,120],style:'guild',zoom:3.25,division:7},
  '1@tower':{entry:[47,181],exit:[32,212],style:'cave',window:[2,172,54,54],zoom:1.1,division:3},
  gef_fild03:{entry:[306,16],exit:[146,344],style:'field'},
  gef_fild14:{entry:[134,219],exit:[299,151],style:'field'},
  gef_fild10:{entry:[111,176],exit:[248,367],style:'field'},
  pay_fild10:{entry:[123,242],exit:[93,258],style:'field'},
  moc_fild17:{entry:[108,263],exit:[246,344],style:'field'},
  pay_fild04:{entry:[90,240],exit:[250,250],style:'field'},
  prt_fild08:{entry:[170,369],exit:[367,212],style:'meadow'}
};
const frame=[216,216,2736,1998]; // márgenes del HUD y de la cámara en la base 3168 × 2484.
function layout({code,gat,w,h},recipe=recipes[code]){
  const cols=2*w,rows=2*h,N=cols*rows;
  // Una instancia de la torre ocupa una sala dentro de una lámina de pisos.
  const [ox,oy,cw,ch]=recipe.window||[0,0,cols,rows];
  const dx=frame[2]/cw,dy=frame[3]/ch;
  const left=frame[0]-ox*dx,top=frame[1]-(rows-oy-ch)*dy,width=cols*dx,height=rows*dy;
  const at=i=>[i%cols,Math.floor(i/cols)];
  const world=i=>{const [x,y]=at(i);return [left+(x+.5)*dx,top+(rows-y-.5)*dy]};
  const open=new Uint8Array(N);
  for(let i=0;i<N;i++)open[i]=+[0,3].includes(gat.readInt32LE(30+20*i));
  function around(i,fn){
    if(i%cols)fn(i-1);
    if(i%cols<cols-1)fn(i+1);
    if(i>=cols)fn(i-cols);
    if(i<N-cols)fn(i+cols);
  }
  const groups=[];
  for(let i=0;i<N;i++)if(open[i]){
    const group=[i];open[i]=0;
    for(const cell of group)around(cell,k=>{if(open[k]){open[k]=0;group.push(k)}});
    groups.push(group);
  }
  const main=groups.sort((a,b)=>b.length-a.length)[0];
  for(const i of main)open[i]=1;
  const nearest=new Int32Array(N).fill(-1),space=new Uint16Array(N),queue=[...main];
  for(const i of main)nearest[i]=i;
  for(const i of queue)around(i,k=>{if(nearest[k]<0){nearest[k]=nearest[i];queue.push(k)}});
  queue.length=0;
  for(let i=0;i<N;i++)if(!open[i])queue.push(i);
  for(const i of queue)around(i,k=>{if(open[k]&&!space[k]){space[k]=space[i]+1;queue.push(k)}});
  function pick([u,v],pad=1){
    let best,d=Infinity;
    for(const i of main){
      if(space[i]<pad)continue;
      const cost=(i%cols-u)**2+(Math.floor(i/cols)-v)**2;
      if(cost<d){d=cost;best=i}
    }
    assert(best!==undefined,'Sin sala abierta '+code);
    return best;
  }
  const guild=recipe.style==='guild';
  const entry=pick(recipe.entry,guild?8:2);
  const exit=recipe.exit?pick(recipe.exit,3):entry;
  if(!guild)for(const pos of [recipe.entry,recipe.exit,...recipe.via||[]]){
    const [x,y]=at(pick(pos));
    assert(Math.hypot(pos[0]-x,pos[1]-y)<=4,code+' revisar portal '+pos+' cerca de '+[x,y]);
  }
  const walk=[];
  for(let y=rows-1;y>=0;y--)for(let x=0;x<cols;){
    if(!open[x+y*cols]){x++;continue}
    const a=x;while(x<cols&&open[x+y*cols])x++;
    walk.push([rows-1-y,a,x]);
  }
  const zoom=recipe.zoom||Math.max(1.55,cols/160);
  const map={code,entry:world(entry),exit:world(exit),trees:[],sites:[],zoom,grid:{frame:[left,top,width,height],cols,rows,walk}};
  if(recipe.style==='meadow'){
    for(let y=50;y<rows;y+=60)for(let x=45;x<cols;x+=65){
      const p=world(pick([x,y],12));
      if(map.sites.every(q=>Math.hypot(q[0]-p[0],q[1]-p[1])>250))map.sites.push(p);
    }
    assert(map.sites.length>=12,'Sin espacio para los premios');
  }
  if(guild){
    map.courts=[[28,205],[204,203],[194,29]].map(t=>world(pick(t,10)));
    const radius=340/zoom;
    for(const a of map.courts)for(const b of [...map.courts,map.entry])if(a!==b)
      assert(Math.hypot(a[0]-b[0],a[1]-b[1])>2*radius,'Dominios solapados');
  }
  console.log(code,main.length,'celdas conectadas ·',at(entry),'→',at(exit), 'espacio',space[entry],space[exit]);
  return {map,open,nearest,space,entry,exit,world,main,cols,rows};
}
module.exports={recipes,layout};
