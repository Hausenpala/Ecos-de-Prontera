'use strict';
// Verificación de documentación y experimento aislado. Nunca modifica la partida.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const env=require('../tests.cjs'),{book,paths}=env.lab;
const {jobs,signatures,lineage,eventClock,rollEvent}=vm.runInContext('({jobs,signatures,lineage,eventClock,rollEvent})',env);
const read=name=>fs.readFileSync(path.join(__dirname,name),'utf8');
const catalog=read('CATALOGO_HABILIDADES.md'),proposal=read('PROPUESTAS_HABILIDADES.md');
const rows=catalog.split('\n').filter(line=>line.startsWith('| <a id='));
assert.equal(rows.length,Object.keys(book).length);
for(const s of Object.values(book)){
  const sig='['+s.id+'](../',row=rows.find(line=>line.includes(sig));
  assert(row&&row.includes('(../assets/'+s.icon+'.png) ×'+s.max+'<br>'),s.id);
  assert(row.includes('https://irowiki.org/'),s.id);
  const [,file,line]=row.match(/\(\.\.\/(\w+\.js)#L(\d+)\)/);
  const code=read('../'+file).split('\n')[line-1];
  assert(code.includes("'"+s.id+"'")||code.includes("'"+s.name+"'"),s.id+' en '+file);
}
for(const job of Object.keys(jobs)){
  assert(catalog.includes('<a id="'+job+'"></a>'));
  assert(book[signatures[job]]);
  for(const id of paths[job])assert(book[id],job+' '+id);
}
const allowed=Object.keys(jobs).map(k=>new Set(lineage(k).flatMap(x=>paths[x])));
const combos=proposal.split('## C.')[1].split('## D.')[0].split('\n').filter(l=>l.includes(' ×'));
assert.equal(combos.length,14);
for(const line of combos){
  const ids=[...line.matchAll(/\[(\w+)\]\([^)]+\) ×(\d+)/g)];
  assert.equal(ids.length,2);
  assert(allowed.some(branch=>ids.every(([,id])=>branch.has(id))),line);
  for(const [,id,max] of ids)assert.equal(book[id].max,Number(max));
}
for(const name of ['REVISION_HABILIDADES','CATALOGO_HABILIDADES','PROPUESTAS_HABILIDADES','EFECTOS_RO']){
  const md=read(name+'.md');
  for(const [,target] of md.matchAll(/\]\(([^)#]+)(?:#[^)]+)?\)/g)){
    if(!target.startsWith('https:'))assert(fs.existsSync(path.resolve(__dirname,target)),target);
  }
}
console.log('OK',rows.length,'técnicas,',Object.keys(jobs).length,'oficios,',combos.length,'parejas y enlaces locales');
function sample(seconds,proposal){
  const runs=30000;
  let total=0,early=0,late=0;
  for(let seed=1;seed<=runs;seed++){
    let value=seed*101+2177,tail=false;
    const clock=eventClock(seconds,()=>.25);
    // Secuencia idéntica para las tiradas de ambos relojes.
    clock.random=()=>((value=Math.imul(1664525,value)+1013904223>>>0)/4294967296);
    let misses=0;
    for(let t=1;t<=seconds;t++){
      const hit=proposal?rollEvent(clock):clock.random()<++misses*.00026*(300/seconds)**2;
      if(hit){
        misses=0;
        total++;
        if(t<=seconds*.6)early++;
        if(t>seconds*.9)tail=true;
      }
    }
    if(tail)late++;
  }
  return [total/runs,early/runs,100*late/runs];
}
for(const seconds of [300,150]){
  const prior=sample(seconds,false),trial=sample(seconds,true);
  assert(trial[0]>=3&&trial[0]<=4&&trial[1]>prior[1]&&trial[2]===0);
  console.log(seconds,'s · media, antes del 60 %, % de tramos con al menos un aviso tardío',prior,trial);
}
