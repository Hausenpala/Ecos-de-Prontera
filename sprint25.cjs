'use strict';
const vm=require('node:vm'),env=require('./tests.cjs');
function verify(){
  ready=muted=true;images.terrain={};
  for(const k of ['campo','payon','prontera','morroc','geffen'])images[k]={width:3168,height:2484};
  let seed=2197;
  Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  start('town');start('field');
  const state={rows:[],labels:[],used:0,stamp:0};
  // Comparar con el algoritmo anterior, incluidos los límites de 17 y 18 px.
  for(let pass=0;pass<10;pass++){
    state.labels.length=state.used=0;
    for(let i=0;i<120;i++){
      const x=Math.floor(Math.random()*240),width=6+4*Math.floor(Math.random()*18);
      const origin=pass===0?i%19:Math.floor(Math.random()*180)/2;
      let top=origin;
      while(state.labels.some(l=>Math.abs(l.x-x)<width+l.width&&Math.abs(l.top-top)<17))top-=18;
      assert.equal(dropLabelTop(state,x,origin,width),top);
      state.labels[state.used++]={x,width,top};
    }
  }
  beginExpedition();
  const uid=storeEquipment(profile,'blade');
  profile.loadouts.sword.weapon=uid;refreshOwners(profile);
  receipt('gear',uid);
  const live=JSON.stringify(profile),saved=bankedProfile();
  assert(!saved.gear[uid]&&saved.loadouts.sword.weapon!==uid);
  assert.equal(JSON.stringify(profile),live);
  assert.equal(JSON.stringify(bankedProfile()),JSON.stringify(saved));
  images.iron={};view.scale=view.ratio=1;
  view.x=hero.x-400;view.y=hero.y-300;view.w=800;view.h=600;
  run.drops=Array.from({length:400},(_,i)=>({id:'iron',kind:'supply',name:'Hierro',icon:'iron',color:'#eee',n:1,at:run.time-1,x:hero.x+i%4,y:hero.y+i%8}));
  const drops=JSON.stringify(run.drops);
  drawDrops();drawDrops();
  assert.equal(run.lootTiles.size,1);
  assert.equal(JSON.stringify(run.drops),drops);
  assert(run.labelLayout.used>0&&run.labelLayout.used<30);
  for(let i=0;i<1000;i++)groundIcon({...run.drops[0],color:'#'+String(i).padStart(6,'0')},0,0,24);
  assert(run.lootTiles.size>1&&run.lootTiles.size<1000);
  assert.equal(run.lootSheet.width*run.lootSheet.height,768**2);
  const before=profile.iron||0;
  for(const drop of run.drops)takeDrop(drop,true);
  assert.equal(profile.iron,before+400);
}
vm.runInContext('('+verify.toString()+')()',env,{filename:'sprint25'});
console.log('OK · Etiquetas, atlas acotado, recogida y guardado de equipo en riesgo');
