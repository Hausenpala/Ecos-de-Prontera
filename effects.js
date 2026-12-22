'use strict';

function flash(type,x,y,radius=55,life=.42) {
  effects.push({type,x,y,radius,life,max:life});
}
function skillVisual(id,target) {
  const {x,y}=target;
  if(/lightning|thunderstorm|jupitel|vermilion/.test(id)) {
    flash('lightning',x,y,id==='wz_vermilion'?145:id==='mg_thunderstorm'?95:38,.61);
  } else if(/coldbolt|freezing|stormgust|nova/.test(id)) {
    flash('frost',x,y,id==='mg_coldbolt'?41:119,.75);
  } else if(/meteorstorm|buster/.test(id)) flash('meteor',x,y,126,1.12);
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
  if(e.type==='iceBreak'){
    const frames=freezeFrames.shards;
    drawIce(e,frames[Math.min(frames.length-1,Math.floor(t*frames.length))],.9);
    return true;
  }
  const {x,y,radius:r}=e;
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
    for(let i=0;i<9;i++) {
      const a=i*TAU/9,s=r*t;
      ctx.lineWidth=5*(1-t)+1;
      ctx.strokeStyle=i%2?'#fffde3':'#ffad54';
      ctx.beginPath();
      ctx.moveTo(x+Math.cos(a)*s*.45,y+Math.sin(a)*s*.45);
      ctx.lineTo(x+Math.cos(a)*s,y+Math.sin(a)*s);
      ctx.stroke();
    }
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
