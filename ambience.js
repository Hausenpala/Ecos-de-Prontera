'use strict';

// Reloj y secuencia independientes de las tiradas de combate.
const soundscape=(()=>{
  const playing=new Map(),clips=new Map();
  let schedule=[],checkAt=0,pressure=0,loudUntil=0,coinAt=0;
  function reset(){
    for(const audio of playing.values())audio.pause();
    playing.clear();
    pressure=loudUntil=coinAt=checkAt=0;
    const wind=mapId==='morroc'?['se_moc_wind_little','se_moc_wind_middle']:['se_field_wind_02','se_field_wind_05'];
    schedule=(zone==='town'?townMap.ambience:[[0,0,Infinity,13,wind]]).map(([x,y,r,period,list],i)=>
      ({x,y,r,period,list,at:elapsed+(period>60?38:1+i*1.5),index:0}));
  }
  function volume(source){
    const proximity=Math.max(0,1-dist(source,hero)/source.r);
    return muted||document.hidden?0:radio.ambience*proximity*(source.period>60 ? .18 : .32);
  }
  function sync(){
    for(const [s,a] of playing){
      a.volume=volume(s);
      if(a.paused||a.volume===0){a.pause();playing.delete(s)}
    }
  }
  function update(){
    if(muted||!radio.ambience||document.hidden||typeof Audio==='undefined'||elapsed<checkAt)return;
    checkAt=elapsed+.15;
    sync();
    for(const s of schedule){
      if(playing.size>=2||playing.has(s)||elapsed<s.at||volume(s)<.005)continue;
      const id=s.list[s.index++%s.list.length];
      let a=clips.get(id);
      if(!a){
        clips.set(id,a=new Audio('assets/'+id+'.wav'));
      }else if(a.paused)a.currentTime=0;
      else a=new Audio('assets/'+id+'.wav');
      s.at=elapsed+s.period;
      playing.set(s,a);a.volume=volume(s);
      a.play().catch(()=>playing.delete(s));
    }
  }
  function score(dt){
    if(run.boss){pressure=loudUntil=0;return radio.environment('boss')}
    // Entrar tras presión sostenida y evitar que cambie la pista en cada oleada.
    if(!run.portal && run.time>=loudUntil && run.time>20){
      let close=0;
      for(const m of enemies)if(Math.abs(m.x-hero.x)<310&&Math.abs(m.y-hero.y)<260&&++close===12)break;
      pressure=clamp(pressure+dt*(close>=12?1:-2),0,5);
      if(pressure>=5){loudUntil=run.time+55;pressure=0}
    }
    if(run.portal)pressure=loudUntil=0;
    radio.environment(loudUntil>run.time?'rush':mapId);
  }
  function coin(){
    if(elapsed>=coinAt){coinAt=elapsed+1.5;play('se_get_coin',.13)}
  }
  return {reset,update,score,sync,coin};
})();
document.addEventListener('visibilitychange',()=>soundscape.sync());
