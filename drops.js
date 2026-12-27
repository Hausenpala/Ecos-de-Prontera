'use strict';

// Los objetos no existen en el perfil hasta que se recogen. Solo las monedas son automáticas.
function collectLoot(mob,loot=rollLoot(mob,Math.random,run.paidKills===3)){
  for(const key of ['zeny','soul']){
    profile[key]+=loot[key];
    run.loot[key]+=loot[key];
  }
  if(loot.soul || (mob.king&&loot.zeny))soundscape.coin();
  unsavedLoot=true;
  if(run.kills%10===0)saveInventory();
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
    const grade=fieldItems[id]?rollGrade(mob,id,Math.random,run.paidKills===3):1;
    const field=fieldItem(id,grade);
    const name=kind==='card'?'Carta de '+monsters[id].name:kind==='gear'?(equipment[id].rare?'★ ':'')+equipment[id].name:(field||supplies[id]).name;
    const icon=kind==='card'?'card':kind==='gear'?gearIcon({id}):field?.icon||id;
    run.drops.push({kind,id,n,x,y,grade,icon,name,color,route:mob.route,boss:mob.king,at:run.time});
  }
  for(const key of items)drop('supply',key);
  if(mob.kind==='mimic'||hero.stats.treasure&&Math.random()<hero.stats.treasure*lootFactor(mob))drop('supply',...randomMaterials());
  if(loot.gear){
    if(mob.stage===4&&run.route==='geffen')run.prizeOptions=geffenOptions(loot.gear,mob);
    else{
      drop('gear',loot.gear);
      run.drops.at(-1).piece=makePrize(loot.gear,mob,run);
    }
  }
  if(loot.card)drop('card',loot.card);
}
function recordMaterial(id,n,stored){
  run.loot.materials[id]=(run.loot.materials[id]||0)+n;
  run.loot.items+=n;
  run.loot.stored+=stored;
}
function takeDrop(d,quiet=false){
  const {id,n,kind}=d;
  if(kind==='supply'&&pickups[id])return takeFieldItem(d,quiet);
  if(kind==='gear'){
    const uid=storeEquipment(profile,id,d.route,d.piece);
    const item=profile.gear[uid];
    run.loot.gear.push(item);
    if(!quiet)notify(d.name+' · '+pieceLabel(item,false),3);
  }else if(kind==='card'){
    const rank=collectCard(profile,id);
    if(hero.stats.cards.has(id))recalculate();
    run.loot.cards.push(id);
    if(!quiet){notify('★ '+d.name+(rank?' · +'+rank:' · Nueva'),4);play('st_job_level_up',.16)}
  }else{
    const stored=n-receive(profile,id,n);
    if(stored&&!run.loot.stored&&!quiet)notify('Mochila llena · Kafra guarda el excedente',4);
    recordMaterial(id,n,stored);
  }
  if(!quiet)floatText('+'+n+' '+d.name,d.x,d.y-30,d.color,15);
}
function updateDrops(){
  if(!run.drops.length)return;
  const radius=hero.stats.pickup+24*(hero.skills.tf_pickstone||0);
  let kept=0;
  for(const d of run.drops){
    if(run.time-d.at<.28||dist(hero,d)>radius||takeDrop(d)===false)run.drops[kept++]=d;
  }
  if(kept!==run.drops.length){
    run.drops.length=kept;
    saveInventory();
  }
}
// La transición y la victoria son automáticas y pueden cortar el camino al premio.
function recoverDrops(){
  for(const d of run.drops)if(d.kind!=='supply'||(d.boss&&!pickups[d.id]))takeDrop(d,true);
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
function drawDrops(){
  const labels=[],unit=clamp(1/(view.scale||1),.7,1.5);
  ctx.save();
  for(const d of run.drops){
    if(d.x<view.x-50||d.x>view.x+view.w+50||d.y<view.y-40||d.y>view.y+view.h+80)continue;
    const age=run.time-d.at,rare=d.kind!=='supply'||!!pickups[d.id]?.duration;
    const size=Math.round((rare?24:20)*unit),bob=Math.sin(age*4+d.x)*1.6;
    const y=d.y-16*unit-(age<.28?Math.sin(Math.PI*age/.28)*24:bob);
    shadow(d.x,d.y,14*unit);
    lootIcon(ctx,d,d.x,y,size);
    if(rare)spark(d.x+size*.42,y-size*.42,(4+bob*.55)*unit,d.color);
    if(dist(hero,d)<(rare?195:116)){
      const value=d.name+(d.n>1?' ×'+d.n:'');
      const width=value.length*4+6;
      let top=y-size*.66-10;
      while(labels.some(l=>Math.abs(l.x-d.x)<width+l.width&&Math.abs(l.top-top)<17))top-=18;
      labels.push({value,width,x:d.x,top,color:d.color});
    }
  }
  for(const l of labels)label(l.value,l.x,l.top,14,l.color);
  ctx.restore();
}
