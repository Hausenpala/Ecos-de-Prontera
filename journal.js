'use strict';

// Los ID forman parte del guardado. Cada puesto rota sin esperar a los demás.
const orderDelay=30*60*1000;
const orderSlots={
  gather:{name:'Recolección',rotation:['samples','lining']},
  hunt:{name:'Caza',rotation:['wings','garden']},
  travel:{name:'Exploración',rotation:['letters','provisions']}
};
const orderBook={
  samples:{title:'El primer pedido',type:'item',target:'jelly',goal:5,prize:{zeny:60,feather:2}},
  lining:{title:'Forro para las botas',type:'item',target:'fluff',goal:4,prize:{zeny:70,shell:1}},
  wings:{title:'Una molestia alada',type:'kill',target:'hornet',goal:20,prize:{zeny:100,wingDust:1}},
  garden:{title:'Huerto en peligro',type:'kill',target:'lunatic',goal:25,prize:{zeny:100,phracon:1}},
  letters:{title:'Cartas de viaje',type:'area',goal:3,prize:{zeny:120,elunium:1}},
  provisions:{title:'Inventario de campo',type:'supply',goal:2,prize:{zeny:100,iron:2}}
};
const orderPrizes={
  zeny:{icon:'zenybag',label:n=>n+' Zeny',grant:(p,n)=>{p.zeny+=n}}
};
for(const key of new Set(Object.values(orderBook).flatMap(q=>Object.keys(q.prize)))){
  if(!orderPrizes[key])orderPrizes[key]={
    icon:key,label:n=>n+' × '+supplies[key].name,grant:(p,n)=>receive(p,key,n)
  };
}
const orderText={
  item:q=>'Entrega '+q.goal+' × '+supplies[q.target].name,
  kill:q=>'Derrota a '+q.goal+' '+monsters[q.target].name,
  area:q=>'Visita '+q.goal+' zonas distintas',
  supply:q=>'Abre '+q.goal+' cofres de provisiones'
};
const orderReward=q=>Object.entries(q.prize).map(([key,n])=>orderPrizes[key].label(n)).join(' + ');
const journalZones=new Set(Object.values(regions).flatMap(r=>r.sectors.map(s=>s.code)));
const speciesMaterials=Object.fromEntries(Object.entries(rewards).map(([id,r])=>
  [id,[...new Set([r.misc,r.special].filter(Boolean))]]));
const journalMaterials=new Set(Object.values(speciesMaterials).flat());

function initJournal(p){
  const old=p.journal;
  const materials={},orders={};
  for(const id of journalMaterials){
    if(old?.materials?.[id]===true||materialBalance(p,id).total>0)materials[id]=true;
  }
  for(const [slot,{rotation}] of Object.entries(orderSlots)){
    const saved=old?.orders?.[slot];
    const valid=rotation.includes(saved?.id);
    const id=valid?saved.id:rotation[0],q=orderBook[id];
    const until=valid&&Number.isSafeInteger(saved.until)&&saved.until>0?saved.until:0;
    const active=valid&&saved.active===true&&!until;
    const zones=active&&q.type==='area'&&Array.isArray(saved.zones)?
      [...new Set(saved.zones.filter(code=>journalZones.has(code)))].slice(0,q.goal):[];
    const count=active&&['kill','supply'].includes(q.type)&&Number.isSafeInteger(saved.count)?
      clamp(saved.count,0,q.goal):0;
    orders[slot]={id,active,count,zones,until};
  }
  p.journal={materials,orders,notice:old?old.notice===true:p.version===2};
}
function orderState(p,slot,now=Date.now()){
  const entry=p.journal.orders[slot],q=orderBook[entry.id];
  const stock=q.type==='item'?materialBalance(p,q.target):null;
  const total=stock?stock.total:q.type==='area'?entry.zones.length:entry.count;
  const wait=Math.max(0,entry.until-now);
  const ready=entry.active&&total>=q.goal;
  return {slot,entry,q,stock,total,wait,ready};
}
function activeOrders(p){
  return Object.keys(orderSlots).filter(slot=>p.journal.orders[slot].active).map(slot=>orderState(p,slot));
}
// El reloj pertenece al puesto. Consultarlo nunca concede un premio ni genera varios pedidos.
function acceptOrder(p,slot,id,now=Date.now()){
  if(!Object.hasOwn(orderSlots,slot))return false;
  const {entry,wait}=orderState(p,slot,now);
  if(entry.id!==id||entry.active||wait)return false;
  entry.active=true;entry.until=0;
  return true;
}
function settleOrder(p,slot,id,now=Date.now()){
  if(!Object.hasOwn(orderSlots,slot))return false;
  const {entry,q,ready}=orderState(p,slot,now);
  if(!ready||entry.id!==id)return false;
  if(q.type==='item'&&!spendMaterials(p,{[q.target]:q.goal}))return false;
  const {rotation}=orderSlots[slot];
  p.journal.orders[slot]={id:rotation[(rotation.indexOf(id)+1)%rotation.length],
    active:false,count:0,zones:[],until:now+orderDelay};
  for(const [key,n] of Object.entries(q.prize))orderPrizes[key].grant(p,n);
  return true;
}
function creditOrder(p,type,value){
  let changed=false;
  for(const slot in orderSlots){
    const entry=p.journal.orders[slot];
    if(!entry.active)continue;
    const q=orderBook[entry.id];
    if(q.type!==type||q.type==='item')continue;
    if(type==='area'){
      if(!journalZones.has(value)||entry.zones.includes(value)||entry.zones.length>=q.goal)continue;
      entry.zones.push(value);
    }else{
      if(entry.count>=q.goal||q.target&&q.target!==value)continue;
      entry.count++;
    }
    changed=true;
  }
  if(changed&&p===profile)unsavedLoot=true;
  return changed;
}
function journalSnapshot(p){
  return {
    unlocked:new Set(p.unlocked),
    species:new Set(Object.keys(p.bestiary)),
    materials:new Set(Object.keys(p.journal.materials)),
    counts:Object.fromEntries(activeOrders(p).map(({entry,total})=>[entry.id,total]))
  };
}
