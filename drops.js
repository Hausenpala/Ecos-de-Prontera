'use strict';

// Los objetos no existen en el perfil hasta que se recogen. Solo las monedas son automáticas.
function collectLoot(mob,loot=rollLoot(mob)){
  for(const key of ['zeny','soul']){
    profile[key]+=loot[key];
    run.loot[key]+=loot[key];
  }
  unsavedLoot=true;
  if(run.kills%10===0)saveInventory();
  const items=[...loot.items];
  if(run.kills===3&&!items.includes('potion'))items.push('potion');
  const steal=(hero.skills.tf_steal||0)+(hero.skills.rg_snatcher||0);
  if(steal&&Math.random()<.004*steal*lootFactor(mob))items.push(rewards[mob.kind].misc);
  if(loot.iron)items.push('iron');
  if(loot.ore)items.push('ore');
  let index=0;
  function drop(kind,id,n=1){
    const angle=(run.kills+index)*2.4,r=15+index++*6;
    const x=fieldBound(mob.x+Math.cos(angle)*r,185,2983);
    const y=fieldBound(mob.y+Math.sin(angle)*r,175,2256);
    const color=kind==='card'?'#ffaaff':kind==='gear'?(equipment[id].rare?'#deb0ff':'#ffdc68'):id==='potion'?'#ff9992':id==='honey'?'#ffcf59':pickups[id]?.duration?'#b8ff83':'#c4fcff';
    const name=kind==='card'?'Carta de '+monsters[id].name:kind==='gear'?(equipment[id].rare?'★ ':'')+equipment[id].name:(pickups[id]||supplies[id]).name;
    const icon=kind==='card'?'card':kind==='gear'?gearIcon({id}):id;
    run.drops.push({kind,id,n,x,y,icon,name,color,source:mob.kind,route:mob.route,boss:mob.king,at:run.time});
  }
  for(const key of items)drop('supply',key);
  if(mob.kind==='mimic'||hero.stats.cards.has('mimic')&&Math.random()<.004*lootFactor(mob))drop('supply',...randomMaterials());
  if(loot.gear)drop('gear',loot.gear);
  if(loot.card)drop('card',loot.card);
}
function takeDrop(d,quiet=false){
  const {id,n,kind}=d;
  if(d.source&&(kind==='gear'||(kind==='supply'&&rewards[d.source]?.special===id))){
    (profile.finds[d.source]??={})[id]=true;
  }
  if(kind==='supply' && pickups[id]){
    const item=pickups[id];
    if(item.duration){
      hero.buffs[id]=run.time+item.duration;
      recalculate();
      ring(hero.x,hero.y,55,'#b8ff83');
      floatText(item.bonus+' · '+item.duration+' s',hero.x,hero.y-60,'#b8ff83',16);
      play('levelup',.08);
      return;
    }
    const heal=item.hp??Math.ceil(hero.maxHp*(item.hpPercent+3*(hero.skills.tf_pickstone||0))/100);
    const hp=berserk()?0:Math.min(hero.maxHp-hero.hp,heal);
    const sp=Math.min(hero.maxSp-hero.sp,item.sp||0);
    hero.hp+=hp;
    hero.sp+=sp;
    if(!quiet && (hp||sp)){
      play('_heal_effect',.16);
      floatText([hp?'+'+hp+' HP':'',sp?'+'+sp+' SP':''].filter(Boolean).join(' · '),d.x,d.y-30,'#aaffac',15);
    }
    return;
  }
  if(kind==='gear'){
    storeEquipment(profile,id,d.route);
    run.loot.gear.push(id);
    if(!quiet)notify(d.name+' · '+gearJobs(id),3);
  }else if(kind==='card'){
    profile.cards[id]=(profile.cards[id]||0)+1;
    run.loot.cards.push(id);
    if(!quiet){notify('★ '+d.name,4);play('st_job_level_up',.16)}
  }else{
    const stored=n-receive(profile,id,n);
    if(stored&&!run.loot.stored&&!quiet)notify('Mochila llena · Kafra guarda el excedente',4);
    run.loot.stored+=stored;
    if(id==='iron'||id==='ore')run.loot[id]+=n;
    else run.loot.items+=n;
  }
  if(!quiet)floatText('+'+n+' '+d.name,d.x,d.y-30,d.color,15);
}
function updateDrops(){
  if(!run.drops.length)return;
  const radius=hero.stats.pickup+24*(hero.skills.tf_pickstone||0);
  let kept=0;
  for(const d of run.drops){
    if(run.time-d.at>=.28&&dist(hero,d)<=radius)takeDrop(d);
    else run.drops[kept++]=d;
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
function drawDrops(){
  const labels=[];
  for(const d of run.drops){
    if(d.x<view.x-100||d.x>view.x+view.w+100||d.y<view.y-40||d.y>view.y+view.h+80)continue;
    const age=run.time-d.at,rare=d.kind!=='supply'||!!pickups[d.id]?.duration,size=rare?38:31;
    const bob=Math.sin(age*4+d.x)*2;
    const y=d.y-19-(age<.28?Math.sin(Math.PI*age/.28)*29:bob);
    shadow(d.x,d.y,15);
    ellipse(d.x,d.y,17,6,d.color+'80');
    if(rare) {
      ctx.fillStyle=d.color+'55';
      ctx.fillRect(d.x-4,y-40,8,52);
      spark(d.x,y-33,7+bob,d.color);
    }
    ctx.drawImage(images[d.icon],Math.round(d.x-size/2),Math.round(y-size/2),size,size);
    if(rare||dist(hero,d)<116){
      const value=d.name+(d.n>1?' ×'+d.n:'');
      const width=value.length*4+6;
      let top=y-(rare?47:19);
      while(labels.some(l=>Math.abs(l.x-d.x)<width+l.width&&Math.abs(l.top-top)<17))top-=18;
      labels.push({value,width,x:d.x,top,color:d.color});
    }
  }
  for(const l of labels)label(l.value,l.x,l.top,14,l.color);
}
