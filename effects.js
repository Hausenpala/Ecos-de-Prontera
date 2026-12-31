'use strict';

// La flecha SPR apunta hacia abajo. El extremo coincide con la colisión.
function isArcher(m){return m.model==='skel_archer'||m.kind==='kobold_archer'||m.kind==='orc_archer'}
function drawArrow(x,y,angle){
  ctx.save();ctx.translate(x,y);ctx.rotate(angle-Math.PI/2);
  ctx.drawImage(images.flecha,-4,-55,8,55);
  ctx.restore();
}
function spellTile(id,x,y,w,h=w){
  ctx.drawImage(images.conjuros,id%5*128,Math.floor(id/5)*128,128,128,x-w/2,y-h/2,w,h);
}
// 32 fases compartidas por todos los lanzadores, 2 MiB, sin filtros por cuadro.
let castFrames;
function prepareCastFrames(){
  castFrames=document.createElement('canvas');
  castFrames.width=1024;castFrames.height=512;
  const g=castFrames.getContext('2d');
  for(let i=0;i<32;i++){
    g.save();g.translate(i%8*128+64,Math.floor(i/8)*128+64);g.rotate(i*TAU/32);
    g.drawImage(images.cast,-64,-64,128,128);g.restore();
  }
}
function castCircle(x,y,r,aspect=.57){
  if(!castFrames)return;
  const i=Math.floor(run.time*10)%32;
  ctx.drawImage(castFrames,i%8*128,Math.floor(i/8)*128,128,128,x-r,y-r*aspect,r*2,r*2*aspect);
}
function drawBlizzard(f){
  const age=run.time-f.start,r=f.r;
  ctx.save();ctx.translate(f.x,f.y);ctx.scale(1,.83);
  const fade=clamp((f.expiry-run.time)/.35,0,1);
  ctx.globalAlpha=.36*fade;spellTile(5,0,0,r*2);
  ctx.rotate(-age*2);
  ctx.globalAlpha=.58*fade;spellTile(6,0,0,r*2.1);
  for(let i=0;i<8;i++){
    const a=i*2.4,phase=(age*1.7+i*.37)%1;
    const x=Math.cos(a)*r*.6,y=Math.sin(a)*r*.6;
    ctx.globalAlpha=fade*(.5+.42*Math.sin(phase*Math.PI));
    spellTile(2+i%2,x+phase*20-10,y+phase*36-18,r*.86);
  }
  ctx.restore();
}
function launchProjectile(target,type='tracer',speed=650,offset=0,tile=15){
  const x=hero.x,y=hero.y-38+offset,tx=target.x,ty=target.y-25;
  const flight=Math.max(.08,Math.hypot(tx-x,ty-y)/speed);
  effects.push({type,x,y,tx,ty,target:target.hp!=null?target:null,tile,life:flight,max:flight});
  return flight;
}
function flash(type,x,y,radius=55,life=.42) {
  effects.push({type,x,y,radius,life,max:life});
}
function skillVisual(id,target) {
  const {x,y}=target;
  if(id==='nv_firstaid')flash('aid',hero.x,hero.y,33,.55);
  else if(id==='al_angelus')flash('angelus',hero.x,hero.y,58,.72);
  else if(id==='sm_bash')flash('bashHit',x,y-16,66,.23);
  else if(id==='sm_magnum')return;
  else if(/lightning|thunderstorm|jupitel|vermilion/.test(id)) {
    flash('lightning',x,y,id==='wz_vermilion'?145:id==='mg_thunderstorm'?95:38,.61);
  } else if(/freezing|nova/.test(id)) {
    flash('frost',x,y,119,.75);
  } else if(/meteorstorm|^buster$/.test(id)) flash('meteor',x,y,126,1.12);
  else if(/heal|firstaid|blessing|incagi|detox/.test(id)) flash('leaves',hero.x,hero.y,42,.86);
  else if(/bash|pierce|magnum|kn_brandish/.test(id)) flash('impact',x,y-18,65,.25);
}
function monsterVisual(mark) {
  const {mob,key,zones}=mark;
  if(['holy','water','stun','bash','coins','roots'].includes(key))flash('impact',mob.x,mob.y-28,mob.radius+28,.32);
  if(['heal','wall','angels'].includes(key))flash('leaves',mob.x,mob.y,60,.94);
  if(key==='bolt')for(const z of zones)flash('meteor',z.x,z.y,z.r,.45);
  if(key==='spray')ring(mob.x,mob.y,154,'#ffd04a',.6);
}
function drawIce(unit,pose,alpha){
  const scale=clamp(unit.radius/26,.56,1.45);
  ctx.save();
  ctx.globalAlpha*=alpha;
  ctx.translate(Math.round(unit.x),Math.round(unit.y));
  ctx.scale(scale,scale);
  for(const [id,x,y,flip] of pose){
    const [sx,sy,w,h]=freezeFrames.boxes[id];
    if(flip)ctx.scale(-1,1);
    ctx.drawImage(images.freeze,sx,sy,w,h,(flip?-x:x)-w/2,y-h/2,w,h);
    if(flip)ctx.scale(-1,1);
  }
  ctx.restore();
}
function drawSpell(e,t) {
  const r=e.radius;
  if(e.type==='angelus'){
    const frame=Math.min(8,Math.floor(t*9));
    spellTile(45+(frame<5?frame:8-frame),e.x,e.y-68-14*t,r);
    ctx.globalAlpha*=.46;
    spellTile(39,e.x,e.y-4,r*(1+1.6*t),r*(.5+.75*t));
    return true;
  }
  if(e.type==='coinHit'){
    if(t<.46)spellTile(34,e.x,e.y,r*1.5);
    for(let i=-1;i<=1;i++){
      const f=Math.floor(t*12)+i+1,k=f%8;
      spellTile(40+(k<5?k:8-k),e.x+i*r*t,e.y-r*(Math.sin(t*Math.PI)+(.36-.3*Math.abs(i))*t),30);
    }
    return true;
  }
  if(e.type==='cartSweep'||e.type==='venomPulse'||e.type==='flameWave'){
    const size=2*r*(.5+.5*Math.sin(t*Math.PI/2));
    ctx.translate(e.x,e.y);
    ctx.globalAlpha*=e.type==='venomPulse'?.29:.62;
    if(e.type==='flameWave'){
      spellTile(19,0,0,size);
      for(let i=0;i<6;i++){
        ctx.rotate(TAU/6);
        spellTile(16,0,-size*.37,r*.5,r*.65);
      }
    }else{
      if(e.type==='cartSweep'){
        ctx.rotate(t*Math.PI);
        spellTile(38,0,0,size,size*.46);
      }
      spellTile(35,0,0,size);
    }
    return true;
  }
  if(e.type==='bashHit'){
    spellTile(34,e.x,e.y,r*(1+.45*t));return true;
  }
  if(e.type==='aid'||e.type==='holyRay'){
    const aid=e.type==='aid';
    if(!aid){
      ctx.globalAlpha*=.7;spellTile(39,e.x,e.y,r*2,r*1.6);
      ctx.drawImage(images.glow01,e.x-23,e.y-140,46,150);
    }
    spellTile(37,e.x,e.y-(aid?36+38*t:48),r*(aid?1:.9));
    return true;
  }
  if(e.type==='asura'){
    const r=42+Math.min(1,t*3)*68;
    if(t<.55)spellTile(27,e.x,e.y,r);
    for(let i=0;i<6;i++){
      const f=clamp((t-i*.047)*6,0,1);
      if(f)spellTile(20+i,e.x+(i-2.5)*23,e.y-36-f*12,24*f);
    }
    return true;
  }
  if(e.type==='cut'||e.type==='shadowCut'||e.type==='gunBurst'){
    ctx.translate(e.x,e.y);
    const r=e.radius*(.65+.65*t);
    ctx.rotate((e.type==='gunBurst'?1.1:2.1)*t);
    spellTile(e.type==='cut'?33:e.type==='shadowCut'?32:34,0,0,r);
    return true;
  }
  if(e.type==='spinningShield'){
    ctx.translate(e.x+t*((e.target?.x??e.tx)-e.x),e.y+t*((e.target?e.target.y-25:e.ty)-e.y));
    ctx.rotate(t*TAU*2);
    ctx.drawImage(images.shield_boomerang,-27,-28,54,56);
    return true;
  }
  if(e.type==='holyStar'||e.type==='grandLight'){
    const grand=e.type==='grandLight',r=e.radius,light=Math.sin(Math.PI*t);
    ctx.translate(e.x,e.y);
    ctx.globalCompositeOperation='lighter';
    ctx.globalAlpha=light*.88;
    if(grand){
      const w=r*(.8+.35*light);
      ctx.drawImage(images.glow01,-1.6*r,-w/2,3.2*r,w);
      ctx.drawImage(images.glow01,-w/2,-1.6*r,w,3.2*r);
      ctx.drawImage(images.star01,-r,-r*(1+t),2*r,2*r);
      ctx.translate(0,-r*(.26+.31*t));
    }else{
      ctx.drawImage(images.glow01,-r,-r,2*r,2*r);
      ctx.rotate(Math.PI*.25);
      ctx.drawImage(images.cross1,-r*.65,-r*.65,r*1.3,r*1.3);
      ctx.rotate(-Math.PI*.25);
    }
    const size=r*(.58+.42*light);
    ctx.drawImage(images.cross1,-size,-size,2*size,2*size);
    return true;
  }
  if(e.type==='flameBolt'||e.type==='iceBolt'){
    ctx.translate(e.target.x,e.target.y-(1-t)*167-14);ctx.rotate(Math.PI/2+.12);
    spellTile(e.type==='iceBolt'?14:13,0,0,83,44);
    return true;
  }
  if(e.type==='missile'){
    const dx=(e.target?.x??e.tx)-e.x,dy=(e.target?e.target.y-25:e.ty)-e.y;
    ctx.translate(e.x+dx*t,e.y+dy*t);ctx.rotate(Math.atan2(dy,dx));
    spellTile(e.tile,0,0,e.tile===9?15:34,e.tile===9?16:19);
    return true;
  }
  if(e.type==='fireball'||e.type==='tracer'){
    const x=e.x+t*(e.tx-e.x),y=e.y+t*(e.ty-e.y);
    ctx.translate(x,y);ctx.rotate(Math.atan2(e.ty-e.y,e.tx-e.x));
    if(e.type==='tracer')spellTile(15,0,0,22,7);
    else{spellTile(13,-24,0,90,60);spellTile(15,0,0,42)}
    return true;
  }
  if(e.type==='detonate'||e.type==='napalm'){
    const r=e.radius*(.55+1.2*t);
    spellTile(e.type==='napalm'?12:19,e.x,e.y-16,r);
    if(e.type==='detonate')spellTile(16,e.x,e.y-r*.34,r,r*1.12);
    return true;
  }
  if(e.type==='spike'){
    const h=86*Math.min(1,t*3);
    spellTile(8,e.x,e.y-h/2,37,h);
    spellTile(10,e.x,e.y-6,56,31);
    return true;
  }
  if(e.type==='sonic'){
    const u=e.target,x=u.x,y=u.y-30,r=52+Math.sin(t*Math.PI*8)*3;
    ctx.strokeStyle='#ffdc58';ctx.lineWidth=2;
    ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.stroke();
    spellTile(t<.28?0:1,x,y,70);
    return true;
  }
  if(e.type==='iceBreak'){
    const frames=freezeFrames.shards;
    drawIce(e,frames[Math.min(frames.length-1,Math.floor(t*frames.length))],.9);
    return true;
  }
  const {x,y}=e;
  if(e.type==='lightning'||e.type==='frost') {
    const bolt=e.type==='lightning';
    ctx.globalCompositeOperation='lighter';
    ctx.translate(x,y);
    const n=r>80?7:1;
    for(let i=0;i<n;i++) {
      const a=i*2.4,dx=i?Math.cos(a)*r*.78:0,dy=i?Math.sin(a)*r*.71:0;
      const f=t*1.68-i/n;
      if(f<0||f>1)continue;
      ctx.globalAlpha=Math.max(0,1-f);
      ctx.drawImage(bolt?images.bolt:images.icicle,dx-40,dy-(bolt?218:157)+f*18,80,bolt?222:161);
      spark(dx,dy-14,22*(1-f),bolt?'#ffed90':'#b6ebff');
    }
    if(!bolt) {
      ctx.globalAlpha=(1-t)*.74;
      ctx.drawImage(images.ice,-r,-r*1.5,2*r,1.7*r);
    }
  } else if(e.type==='leaves') {
    for(let i=0;i<11;i++)spark(x+r*Math.sin(i*2.4),y-111*t-(i%3)*16,8,'#acfca7');
  } else if(e.type==='impact') {
    const size=r*(.65+t);
    spellTile(34,x,y,size);
  } else if(e.type==='fall') {
    const ox=x+105*(1-t),oy=y-220*(1-t);
    ctx.strokeStyle='#ff9a40b5';
    ctx.lineWidth=2;
    ctx.beginPath();ctx.arc(x,y,r*(1-.55*t),0,TAU);ctx.stroke();
    ctx.lineWidth=13;
    ctx.beginPath();ctx.moveTo(ox+26,oy-54);ctx.lineTo(ox,oy);ctx.stroke();
    ellipse(ox,oy,13,13,'#fff7a0');spark(ox,oy,20,'#ffb442');
  } else if(e.type==='meteor') {
    for(let i=0;i<5;i++) {
      const f=t*2-i*.26;
      if(f<0||f>1)continue;
      const dx=x+Math.cos(i*2.4)*r*.71,dy=y+Math.sin(i*2.4)*r*.62;
      const ox=dx+100*(1-f),oy=dy-205*(1-f);
      ctx.strokeStyle='#ff782cbd';ctx.lineWidth=11;
      ctx.beginPath();ctx.moveTo(ox+22,oy-45);ctx.lineTo(ox,oy);ctx.stroke();
      ellipse(ox,oy,11,11,'#fff7a0');spark(ox,oy,17,'#ffb442');
    }
  } else return false;
  return true;
}
