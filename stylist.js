'use strict';

// Cada familia conserva un aspecto. Los identificadores de corte son los del SPR.
const defaultLook={sex:'m',hair:salonFrames.cuts[0]};
const avatarAtlases=Object.fromEntries(Object.entries(salonFrames.actors).map(([sex,actor])=>[sex,{
  boxes:salonFrames.boxes,heads:actor.heads,
  clips:{...actor.clips,hyper:actor.clips.super,stylist:{idle:salonFrames.stylist}}
}]));
function normalizeLook(input){
  return {sex:input?.sex==='f'?'f':'m',hair:salonFrames.cuts.includes(input?.hair)?input.hair:defaultLook.hair};
}
function appearanceOf(job){
  return career(profile,job).look;
}
// Mantener solo las poses de la profesión actual en la ruta de dibujo del mapa.
// Alternar los dos atlas completos con el terreno podía forzar subidas de 53 MiB.
let fieldAvatar=null;
function prepareFieldAvatar(job){
  if(!images.salon2||!images.salon||!jobs[job])return;
  const look=appearanceOf(job),atlas=avatarAtlases[look.sex];
  const key=job+'_'+look.sex+'_'+look.hair;
  if(fieldAvatar?.key===key)return;
  const ids=new Set();
  for(const sequence of Object.values(atlas.clips[job])){
    for(const [body,,,action,,,weapon] of sequence){
      ids.add(body);
      if(weapon)ids.add(weapon[0]);
      for(const [head] of atlas.heads[look.hair][action]||[])ids.add(head);
    }
  }
  if(job==='alchemist'||job==='creator'){
    for(const pet of Object.values(salonFrames.companions))
      for(const sequence of Object.values(pet))for(const [id] of sequence)ids.add(id);
  }
  const {width,height,boxes}=packFrames(ids,salonFrames.boxes,1024);
  const sheet=document.createElement('canvas');
  sheet.width=width;sheet.height=height;
  const g=sheet.getContext('2d');
  if(!g)return;
  for(const [id,[x,y]] of boxes){
    const [sx,sy,w,h,page]=salonFrames.boxes[id];
    g.drawImage(page?images.salon2:images.salon,sx,sy,w,h,x,y,w,h);
  }
  fieldAvatar={key,job,sheet,boxes};
}
function drawSalonTile(context,[id,dx,dy],x,y,scale){
  const [sx,sy,w,h,page]=salonFrames.boxes[id];
  const tile=zone==='field'&&fieldAvatar?.boxes.get(id);
  context.drawImage(tile?fieldAvatar.sheet:page?images.salon2:images.salon,tile?tile[0]:sx,tile?tile[1]:sy,w,h,Math.round((x+dx)*scale),Math.round((y+dy)*scale),
    Math.round(w*scale),Math.round(h*scale));
}

function stylistMenu(){
  if(!atService('stylist'))return;
  const family=jobs[hero.job].family,look={...appearanceOf(family)};
  const models=[family,...descendants(family)];
  let face=0;
  showDialog('stylist',`
    ${heading('Prontera · '+jobs[family].name,'Estilista')}
    <div class="salon">
      <section class="mirror">
        <select id="tryJob" aria-label="Vista previa de profesión">${models.map(id=>
          `<option value="${id}">${jobs[id].name}${profile.unlocked.includes(id)?'':' · Vista previa'}</option>`).join('')}</select>
        <canvas id="tryLook" width="244" height="224" aria-label="Vista previa del personaje"></canvas>
        <div class="turn">
          <button type="button" data-turn="-1" aria-label="Girar a la izquierda">↶</button>
          <label><input id="tryGear" type="checkbox"> Ver equipo</label>
          <button type="button" data-turn="1" aria-label="Girar a la derecha">↷</button>
        </div>
      </section>
      <section class="hairOptions">
        <div class="tag">Sexo</div>
        <div class="sexOptions"><button data-sex="m">Hombre</button><button data-sex="f">Mujer</button></div>
        <div class="tag">Peinado</div>
        <div class="cuts">${salonFrames.cuts.map((cut,i)=>
          `<button data-cut="${cut}" aria-label="Peinado ${i+1}"><canvas width="70" height="72"></canvas>${String(i+1).padStart(2,'0')}</button>`).join('')}</div>
      </section>
    </div>
    <p class="record">El cambio es gratis y se aplica a ${jobs[family].name} y sus evoluciones. Puedes volver cuando quieras.</p>
    <div class="actions">${action('close','Cancelar')}<button id="saveLook" class="primary">Guardar aspecto</button></div>`,true);
  const root=$('dialog'),stage=$('tryLook'),job=$('tryJob'),gear=$('tryGear');
  function preview(){
    const context=stage.getContext('2d');
    context.clearRect(0,0,stage.width,stage.height);
    sprite(context,job.value,'idle'+face,0,stage.width/2,198,1.8,false,{look,hideGear:!gear.checked});
  }
  function refresh(){
    for(const button of root.querySelectorAll('[data-sex]'))button.setAttribute('aria-pressed',button.dataset.sex===look.sex);
    for(const button of root.querySelectorAll('[data-cut]')){
      const cut=Number(button.dataset.cut);
      button.setAttribute('aria-pressed',cut===look.hair);
      const canvas=button.querySelector('canvas'),context=canvas.getContext('2d');
      context.clearRect(0,0,canvas.width,canvas.height);
      context.imageSmoothingEnabled=false;
      drawSalonTile(context,avatarAtlases[look.sex].heads[cut][0][0],18,30,2);
    }
    preview();
  }
  job.onchange=gear.onchange=preview;
  for(const btn of root.querySelectorAll('[data-turn]'))btn.onclick=()=>{face=(face+Number(btn.dataset.turn)+8)%8;preview()};
  for(const btn of root.querySelectorAll('[data-sex]'))btn.onclick=()=>{look.sex=btn.dataset.sex;refresh()};
  for(const btn of root.querySelectorAll('[data-cut]'))btn.onclick=()=>{look.hair=Number(btn.dataset.cut);refresh()};
  $('saveLook').onclick=()=>{
    if(!atService('stylist')||dialog!=='stylist')return;
    career(profile,family).look=normalizeLook(look);
    saveInventory();
    updateCharacter();
    closeDialog();
    notify('Nuevo aspecto de '+jobs[family].name);
  };
  refresh();
}
