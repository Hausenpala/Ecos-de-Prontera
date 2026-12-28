'use strict';
// Usar con node recursos/profesiones.cjs --plaza [--verificar].
const path=require('node:path'),fs=require('node:fs'),vm=require('node:vm');
const output=require('./exportar.cjs');
module.exports=({files,read,paint,boxes,png,icon,exportBitmap,itemsDir,root,out,buf,width})=>{
  icon('kafraCoin','카프라코인');
  for(const id of ['ico_destination','ico_location','icon_list_npc']){
    exportBitmap(id,path.join(itemsDir,'..','navigation_interface3',id+'.bmp'));
  }
  for(const [name,icon] of [['roster','party'],['account','info']]){
    exportBitmap(name,path.join(itemsDir,'..','ro_menu_icon',icon+'_1.bmp'));
  }
  const audio=['se_prtbird_01','se_prtbird_05','se_prtchbell_03','se_prtmarket01','se_prtmarket_04',
    'se_prtthewaterofabrook','se_field_wind_02','se_field_wind_05','se_moc_wind_little','se_moc_wind_middle',
    'se_get_coin'];
  for(const name of audio)output(out,name+'.wav',fs.readFileSync(path.join(root,'wav',name+'.wav')));
  // Grupo ACT 4 de monstruos, entre una y cuatro poses por orientación.
  const catalog=fs.readFileSync(path.join(out,'../catalog.js'),'utf8');
  const deaths={};
  for(const id of Object.keys(vm.runInNewContext(catalog+';monsters'))){
    if(require('./morroc.cjs').sources[id])continue;
    files.set(id,path.join(root,'sprite','Monstruos y Pjs',(id==='king'?'king_poring':id)+'.spr'));
    const actions=read(id),cache=new Map();
    deaths[id]=Array.from({length:8},(_,d)=>{
      const seq=(actions[32+d]||[]).filter(f=>f.layers.length);
      const count=Math.min(4,seq.length);
      return Array.from({length:count},(_,j)=>{
        const {layers}=seq[Math.round(j*(seq.length-1)/Math.max(count-1,1))];
        const key=JSON.stringify(layers.map(l=>[l.frame.frameId,l.x,l.y,l.flip]));
        if(!cache.has(key))cache.set(key,paint(layers.map(l=>({...l,x:l.x-(l.frame.w>>1),y:l.y-(l.frame.h>>1)}))));
        return cache.get(key);
      });
    });
  }
  const height=1+Math.max(...boxes.map(([,y,,h])=>y+h));
  png('falls',width,height,buf);
  output(out,'falls.js','const falls='+JSON.stringify({boxes:boxes.map(b=>b.slice(0,4)),deaths})+';\n');
  console.log(Object.keys(deaths).length,'especies,',boxes.length,'poses,',audio.length,'sonidos');
};
