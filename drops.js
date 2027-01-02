'use strict';

// Los objetos no existen en el perfil hasta que se recogen. Solo las monedas son automáticas.
function dropFear(mob,random=Math.random){
  if(mob.king||mob.summoned||mob.event||mob.hunt||mob.hp>0||run.boss||run.portal||resolved()||
     run.activeEvent?.outside||run.time<(run.reliefAt??18)||!run.director?.fearChance||
     random()>=run.director.fearChance||run.drops.some(d=>d.kind==='fear'))return;
  run.drops.push({x:mob.x,y:mob.y,kind:'fear',id:'fear',icon:'badge',name:'Grito de guerra',color:'#f1b966',at:run.time,n:1});
  run.reliefAt=run.time+65;
}
function collectLoot(mob,loot=rollLoot(mob,Math.random,run.paidKills===3,hero.stats.stats.luck)){
  for(const key of ['zeny','soul']){
    profile[key]+=loot[key];
    run.loot[key]+=loot[key];
  }
  if(loot.soul || (mob.king&&loot.zeny))soundscape.coin();
  unsavedLoot=true;
  // El guardado periódico reúne las bajas comunes sin clonar el inventario por enemigo.
  const items=[...loot.items];
  if(hero.skills.tf_steal && Math.random()<.004*hero.skills.tf_steal*lootFactor(mob))items.push(rewards[mob.kind].misc);
  if(loot.iron)items.push('iron');
  if(loot.ore)items.push('ore');
  let index=0;
  function drop(kind,id,n=1){
    const angle=(run.kills+index)*2.4,r=15+index++*6;
    let x=fieldX(mob.x+Math.cos(angle)*r,185);
    let y=fieldY(mob.y+Math.sin(angle)*r,175,228);
    if(run.navigation)({x,y}=run.navigation.safePoint(x,y));
    const color=kind==='card'?'#ffaaff':kind==='gear'?(equipment[id].rare?'#deb0ff':'#ffdc68'):id==='potion'?'#ff9992':id==='honey'?'#ffcf59':pickups[id]?.duration?'#b8ff83':'#c4fcff';
    const grade=fieldItems[id]?rollGrade(mob,id,Math.random,run.paidKills===3||loot.redOnly):1;
    const field=fieldItem(id,grade);
    const name=kind==='card'?'Carta de '+monsters[id].name:kind==='gear'?(equipment[id].rare?'★ ':'')+equipment[id].name:(field||supplies[id]).name;
    const icon=kind==='card'?'card':kind==='gear'?gearIcon({id}):field?.icon||id;
    run.drops.push({kind,id,n,x,y,grade,icon,name,color,route:mob.route,boss:mob.king,at:run.time});
  }
  for(const key of items)drop('supply',key);
  if(mob.kind==='mimic'||hero.stats.treasure&&Math.random()<hero.stats.treasure*lootFactor(mob))drop('supply',...randomMaterials());
  if(loot.gear){
    if(mob.stage===4&&run.route==='geffen'&&mainRoute()&&run.cycle===1)run.prizeOptions=geffenOptions(loot.gear,mob);
    else{
      drop('gear',loot.gear);
      const d=run.drops.at(-1);
      d.piece=makePrize(loot.gear,mob,run);
      d.name=gearName(d.piece);
    }
  }
  if(run.receipts&&mob.king&&Math.random()<.35)butterfly(mob);
  if(loot.card)drop('card',loot.card);
  dropFear(mob);
}
// El cofre sortea al abrirse. Su contenido se acredita solo al recogerlo.
const chestOdds={flywing:.04,greenHerb:.20};
function scatterChest(chest,random=Math.random){
  const loot=[];
  if(chest.kind==='draw'){
    const prize=rollDraw(profile,true,random,run.route);
    const name=prize.kind==='zeny'?zenyLabel(prize.zeny):prize.kind==='card'?albumNames.oca:
      prize.kind==='job'?jobs[prize.id].name:equipment[prize.id].name;
    loot.push({kind:'treasure',prize,icon:prize.icon,name,n:1,color:'#ffdc68'});
  }else{
    const add=(id,n=1,grade=1)=>{
      const item=fieldItem(id,grade)||supplies[id];
      loot.push({kind:'supply',id,n,grade,icon:item.icon||id,name:item.name,
        color:id==='potion'?'#ff9992':id==='honey'?'#ffcf59':id==='greenHerb'?'#aaffac':'#c4fcff'});
    };
    add(...randomMaterials(random));
    add('honey');
    add('potion',1,rollGrade({sector:run.sector},'potion',random));
    if(random()<chestOdds.greenHerb)add('greenHerb');
    if(random()<chestOdds.flywing*(objectiveMode()?.5:1))add('flywing');
  }
  if(run.receipts&&random()<.035)butterfly(chest);
  const start=Math.atan2(chest.y-hero.y,chest.x-hero.x);
  for(const [i,d] of loot.entries()){
    let point;
    for(let j=0;j<18;j++){
      const a=start+i*TAU/loot.length+j*2.4,r=j<12?96:56;
      const pos={x:fieldX(chest.x+r*Math.cos(a)),y:fieldY(chest.y+r*Math.sin(a))};
      if(run.navigation&&(!run.navigation.walkable(pos.x,pos.y,8)||!run.navigation.dry(pos.x,pos.y,8)||!run.navigation.straight(chest,pos)))continue;
      if((j<12&&dist(pos,hero)<80)||loot.some(other=>other.x!=null&&dist(pos,other)<42))continue;
      point=pos;break;
    }
    const {x,y}=point||run.navigation?.safePoint(chest.x,chest.y)||chest;
    Object.assign(d,{x,y,at:run.time,chest,route:run.route});
    run.drops.push(d);
  }
}
function takeTreasure(d){
  let prize=d.prize;
  // Otra caja puede haber desbloqueado la misma profesión mientras esta seguía en el suelo.
  if(prize.kind==='job'&&profile.unlocked.includes(prize.id)){
    const id=drawGear.rare[Math.floor(Math.random()*drawGear.rare.length)];
    prize={kind:'rare',id,quality:rollQuality(d.route,run.sector,'chest')};
  }
  const reward=grantDraw(profile,prize,d.route);
  if(reward.zeny)run.loot.zeny+=reward.zeny;
  if(reward.kind==='card')run.loot.books.push('oca');
  if(reward.uid)receipt('gear',reward.uid);
  if(reward.uid)run.loot.gear.push(profile.gear[reward.uid]);
  floatText((reward.kind==='job'?'Clase desbloqueada · ':'+')+reward.label,d.x,d.y-30,d.color,15);
  play('warp',.14);
}
function recordMaterial(id,n,stored){
  receipt('supply',id,n);
  run.loot.materials[id]=(run.loot.materials[id]||0)+n;
  run.loot.items+=n;
  run.loot.stored+=stored;
}
function takeDrop(d,quiet=false){
  const {id,n,kind}=d;
  if(d.taken)return;
  if(kind==='fear'){
    d.taken=true;
    if(!quiet){run.fearUntil=run.time+3.5;notify('¡Los monstruos se asustan por tu sed de sangre!',3)}
    return;
  }
  if(kind==='butterfly'){d.taken=true;run.butterflies=(run.butterflies||0)+1;if(!quiet)notify('Butterfly Wing · Puedes extraer');return}
  if(kind==='treasure'){d.taken=true;return takeTreasure(d)}
  if(kind==='album'){
    d.taken=true;profile.passport[id]++;run.loot.books.push(id);
    if(!quiet)notify('+'+d.name,2);
    return;
  }
  if(kind==='coin'){
    d.taken=true;profile.zeny+=n;run.loot.zeny+=n;
    if(!quiet)floatText('+'+n+' z',d.x,d.y-24,d.color,14);
    return;
  }
  if(kind==='supply'&&pickups[id])return takeFieldItem(d,quiet);
  if(kind==='gear'){
    const uid=storeEquipment(profile,id,d.route,d.piece);
    const item=profile.gear[uid];
    receipt('gear',uid);run.loot.gear.push(item);
    if(!quiet)notify(d.name+' · '+pieceLabel(item,false),3);
  }else if(kind==='card'){
    const rank=collectCard(profile,id);
    if(hero.stats.cards.has(id))recalculate();
    run.loot.cards.push(id);
    if(!quiet){foundCard(id,rank);notify('★ '+d.name+(rank?' · +'+rank:' · Nueva'),4);play('st_job_level_up',.16)}
  }else{
    const stored=n-receive(profile,id,n);
    if(stored&&!run.loot.stored&&!quiet)notify('Mochila llena · Kafra guarda el excedente',4);
    recordMaterial(id,n,stored);
  }
  d.taken=true;
  if(!quiet)floatText('+'+n+' '+d.name,d.x,d.y-30,d.color,15);
}
function updateDrops(){
  if(!run.drops.length)return;
  const radius=hero.stats.pickup+24*(hero.skills.tf_pickstone||0),radius2=radius*radius;
  let kept=0,important=false;
  for(const d of run.drops){
    if(d.kind==='fear'&&run.time-d.at>12)continue;
    if(d.carrier||run.time-d.at<(d.chest ? .55 : .28)||(d.x-hero.x)**2+(d.y-hero.y)**2>radius2||takeDrop(d)===false)run.drops[kept++]=d;
    else{
      gearReward('findMana',4);
      if(d.kind==='supply'&&!pickups[d.id]||d.kind==='coin')unsavedLoot=true;
      else if(['card','album','gear','treasure'].includes(d.kind))important=true;
    }
  }
  run.drops.length=kept;
  if(important)saveInventory();
}
// Al viajar o confirmar el resumen se conservan las cartas, equipos y materiales del jefe pendientes.
function recoverDrops(){
  for(const d of run.drops)if(d.carrier||!d.chest&&(d.kind!=='supply'||(d.boss&&!pickups[d.id])))takeDrop(d,true);
  run.drops=[];
  saveInventory();
}
// El marco oscuro separa el icono del pasto, la arena y las animaciones.
function lootIcon(g,d,x,y,size){
  const r=size*.58;
  g.fillStyle='#0c172ce6';
  g.beginPath();g.arc(x,y,r+1,0,TAU);g.fill();
  g.strokeStyle=d.color;g.lineWidth=size>=18?1.6:1.2;
  g.beginPath();g.arc(x,y,r,0,TAU);g.stroke();
  if(d.piece?.affix){
    g.fillStyle='#fff2a0';g.strokeStyle='#492756';g.lineWidth=2;
    g.strokeText('◆',x+size*.45,y-size*.28);g.fillText('◆',x+size*.45,y-size*.28);
  }
  const image=images[d.icon];
  if(image)g.drawImage(image,Math.round(x-size/2),Math.round(y-size/2),size,size);
  else {g.fillStyle=d.color;g.fillRect(x-2,y-2,4,4)}
  if(d.id==='badge'||d.id==='concentration'){
    g.save();
    g.font='bold '+Math.max(12,Math.round(size*.56))+'px sans-serif';
    g.textAlign='center';g.lineWidth=3;g.strokeStyle='#101c31';g.fillStyle='#fff6b0';
    const tag=d.id==='badge'?'◆'.repeat(d.grade):'⚔ '+d.grade;
    g.strokeText(tag,x,y+size*.73);g.fillText(tag,x,y+size*.73);
    g.restore();
  }
}
// Una etiqueta tapa como máximo dos filas candidatas. Marcar ambas evita
// volver a recorrer todos los nombres cada vez que se sube 18 px.
function dropLabelTop(state,x,top,width){
  const rows=state.rows,stamp=++state.stamp;
  for(let i=0;i<state.used;i++){
    const prev=state.labels[i];
    if(Math.abs(x-prev.x)>=width+prev.width)continue;
    const delta=top-prev.top,k=Math.floor(delta/18);
    if(k>=0&&delta-18*k<17)rows[k]=stamp;
    if(k>=-1&&18*(k+1)-delta<17)rows[k+1]=stamp;
  }
  let row=0;
  while(rows[row]===stamp)row++;
  return top-18*row;
}
// El atlas vive en la expedición. Compartir los marcos e insignias ya compuestos.
// Si la escala supera el presupuesto o se llena la hoja se usa el dibujo directo.
function groundIcon(d,x,y,size){
  const scale=Math.max(1,Math.ceil(view.scale*(view.ratio||1)));
  if(scale>3||!images[d.icon]||run.drops.length<12)return lootIcon(ctx,d,x,y,size);
  const key=d.icon+'|'+d.color+'|'+size+'|'+scale+'|'+(d.grade||0)+(d.piece?.affix?'a':'');
  if(!run.lootSheet){
    const sheet=run.lootSheet=document.createElement('canvas');
    sheet.width=sheet.height=768;
    run.lootTiles=new Map();
    run.lootPen={x:0,y:0,h:0};
  }
  const sheet=run.lootSheet,tiles=run.lootTiles;
  let tile=tiles.get(key);
  if(!tile){
    const p=run.lootPen;
    const tag=d.id==='badge'||d.id==='concentration',r=Math.ceil(size*.65)+3;
    const w=tag?Math.max(84,r*2):r*2,h=tag?2*r+20:r*2;
    if(p.x+w*scale>sheet.width){p.y+=p.h;p.x=p.h=0}
    if(p.y+h*scale>sheet.height)return lootIcon(ctx,d,x,y,size);
    const g=sheet.getContext('2d');
    g.save();g.imageSmoothingEnabled=false;g.translate(p.x,p.y);g.scale(scale,scale);
    g.textAlign='center';g.font='bold 12px sans-serif';
    lootIcon(g,d,w/2,r,size);
    g.restore();
    tile={x:p.x,y:p.y,w,h,r};tiles.set(key,tile);
    p.x+=w*scale+1;p.h=Math.max(p.h,h*scale+1);
  }
  ctx.drawImage(sheet,tile.x,tile.y,tile.w*scale,tile.h*scale,x-tile.w/2,y-tile.r,tile.w,tile.h);
}
function drawDrops(){
  if(!run.drops.length)return;
  const state=run.labelLayout??={rows:[],labels:[],stamp:0};
  const {labels}=state,unit=clamp(1/(view.scale||1),.7,1.5);
  state.used=0;
  ctx.save();
  for(const d of run.drops){
    if(d.carrier||d.x<view.x-50||d.x>view.x+view.w+50||d.y<view.y-40||d.y>view.y+view.h+80)continue;
    const age=run.time-d.at,rare=d.kind!=='supply'||!!pickups[d.id]?.duration;
    const size=Math.round((rare?24:20)*unit),bob=Math.sin(age*4+d.x)*1.6;
    const t=Math.min(1,age/(d.chest ? .42 : .28)),k=d.chest?(1-t)**2:0;
    const x=d.x+((d.chest?.x??d.x)-d.x)*k,base=d.y+((d.chest?.y??d.y)-d.y)*k;
    const y=base-16*unit-(t<1?Math.sin(Math.PI*t)*(d.chest?42:24):bob);
    shadow(x,base,14*unit);
    groundIcon(d,x,y,size);
    if(t<1)continue;
    if(rare)spark(x+size*.42,y-size*.42,(4+bob*.55)*unit,d.color);
    if((hero.x-d.x)**2+(hero.y-d.y)**2<(rare?195:116)**2){
      const value=d.name+(d.n>1?' ×'+d.n:'');
      const width=value.length*4+6;
      const top=dropLabelTop(state,d.x,y-size*.66-10,width);
      if(top<view.y-32)continue;
      const row=labels[state.used]??={};
      row.value=value;row.width=width;row.x=d.x;row.top=top;row.color=d.color;
      state.used++;
    }
  }
  for(let i=0;i<state.used;i++){
    const l=labels[i];label(l.value,l.x,l.top,14,l.color);
  }
  ctx.restore();
}
