'use strict';

const validNickname=name=>typeof name==='string'&&/^[a-zA-Z0-9ÁÉÍÓÚÜÑáéíóúüñ_-]{3,20}$/.test(name);

// Límite común para archivos y nube. Los datos de juego solo usan IDs, enteros y booleanos.
function restoreProfile(data){
  const object=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
  const count=v=>Number.isSafeInteger(v)&&v>=0;
  const validId=s=>typeof s==='string'&&/^[a-zA-Z0-9_-]{1,96}$/.test(s)&&s!=='prototype'&&!Object.hasOwn(Object.prototype,s);
  function check(ok){
    if(!ok)throw Error('Perfil inválido o de otra versión.');
  }
  function inspect(value,depth=0){
    check(depth<10);
    if(value===null||typeof value==='boolean'||count(value)||validId(value))return;
    check(typeof value==='object');
    for(const [key,item] of Object.entries(value)){
      check(validId(key)||(key==='prototype'&&value===data.records));
      if(value===data&&key==='publicName')check(validNickname(item));
      else inspect(item,depth+1);
    }
  }
  check(object(data)&&data.version===2&&Array.isArray(data.unlocked)&&data.unlocked.includes(data.selected));
  check(baseJobs.includes(data.selected)&&data.unlocked.every(id=>Object.hasOwn(jobs,id)));
  inspect(data);
  for(const k of ['skillOrder','skillMinimum'])if(k in data){
    check(object(data[k]));
    for(const v of Object.values(data[k]))check(k==='skillOrder'?Array.isArray(v)&&v.every(validId):object(v)&&Object.values(v).every(n=>count(n)&&n<=8));
  }
  if(data.obtained!==undefined)check(object(data.obtained)&&count(data.obtained.seq)&&Object.values(data.obtained).every(count));
  for(const key of ['storage','gear','cards','records','characters','initialStats','loadouts','starters','cardSets'])check(object(data[key]));
  for(const key of ['nextUid',...Object.keys(supplies)])if(key in data)check(count(data[key]));
  for(const key of ['zeny','soul'])check(count(data[key]));
  for(const key of ['storage','records','cards'])check(Object.values(data[key]).every(count));
  for(const item of Object.values(data.gear))check(object(item)&&Object.hasOwn(equipment,item.id)&&count(item.plus));
  for(const [job,slots] of Object.entries(data.loadouts)){
    check(Object.hasOwn(jobs,job)&&object(slots));
    for(const uid of Object.values(slots))check(validId(uid)&&Object.hasOwn(data.gear,uid));
  }
  for(const [family,stats] of Object.entries(data.initialStats))
    check(baseJobs.includes(family)&&object(stats)&&remainingPoints(stats,1)>=0);
  // Un premio de expedición sin valor se serializaba como xp:null en perfiles v2.
  // Recuperar el mínimo que respaldan los puntos de CL, sin tocar el original.
  const missing=baseJobs.filter(k=>data.characters[k]?.xp===null);
  if(missing.length){
    data=structuredClone(data);
    for(const k of missing){
      const doubled=data.pointsPerCL===2;
      const ranks=normalizeTalents(data.clRanks?.[k],!doubled);
      const floor=Math.max(1,Math.ceil(Object.values(ranks).reduce((n,v)=>n+v,0)/(doubled?2:1)));
      check(floor<=limits.character);
      data.characters[k].xp=characterXP(floor);
    }
  }
  for(const family of baseJobs){
    if(['merchant','acolyte'].includes(family)&&!data.unlocked.includes(family)&&!(family in data.characters))continue;
    check(object(data.characters[family])&&count(data.characters[family].xp));
  }
  check(Array.isArray(data.transfers)&&data.transfers.every(t=>object(t)&&baseJobs.includes(t.from)&&baseJobs.includes(t.to)&&validId(t.uid)));
  for(const uid of Object.values(data.starters))check(validId(uid));
  const p=initRoster(loadProfile(structuredClone(data)));
  gearModifiers(p,p.selected,1);
  return p;
}
