'use strict';
const fs=require('node:fs'),path=require('node:path');

// Permite comprobar una reconstrucción completa sin sobrescribir el arte aprobado.
module.exports=function output(dir,name,data){
  const file=path.join(dir,name);
  if(!process.argv.includes('--verificar'))return fs.writeFileSync(file,data);
  const saved=fs.readFileSync(file);
  const equal=typeof data==='string'?saved.toString('utf8').replaceAll('\r\n','\n')===data:saved.equals(data);
  if(!equal)throw Error(name+' difiere del recurso versionado');
  console.log(name+' verificado');
};
