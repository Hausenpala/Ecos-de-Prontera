'use strict';
// Comprobar las rutas locales y los ejemplos antes de confiar en un procedimiento.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.join(__dirname,'..');
const guides=['FLUJOS.md','CONTENIDO.md','SISTEMAS.md','MAPAS.md'];
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
const entry=read(guides[0]);
let links=0,commands=0;
for(const guide of guides){
  const md=read(guide);
  for(const [,href] of md.matchAll(/\]\(([^)]+)\)/g)){
    if(/^https?:/.test(href))continue;
    const [dest,section]=href.split('#'),file=dest||guide;
    assert(fs.existsSync(path.resolve(__dirname,file)),guide+' enlace roto '+href);
    if(section){
      const sections=[...read(file).matchAll(/^## (.+)$/gm)].map(m=>m[1].trim().toLowerCase().replaceAll(' ','-'));
      assert(sections.includes(section),guide+' sección ausente '+href);
    }
    links++;
  }
  for(const [,tool] of md.matchAll(/\bnode ([\w./-]+\.cjs)\b/g)){
    assert(fs.existsSync(path.join(root,tool)),guide+' herramienta ausente '+tool);
    commands++;
  }
  if(guide==='CONTENIDO.md'||guide==='SISTEMAS.md')for(const [,head] of md.matchAll(/^## (.+)$/gm)){
    assert(entry.includes('('+guide+'#'+head.trim().toLowerCase().replaceAll(' ','-')+')'),'Añadir a FLUJOS.md '+head);
  }
}
const {book,paths}=require('../tests.cjs').lab;
for(const id of ['mo_finger','mo_spheres','mo_triple','pr_magnus','al_holylight'])assert(book[id],id);
assert(paths.monk.includes('mo_finger'));
const exporter=read('../recursos/profesiones.cjs');
for(const [,flag] of entry.matchAll(/node recursos\/profesiones\.cjs (--\w+)/g))
  assert(exporter.includes("'"+flag+"'"),'Opción retirada '+flag);
console.log('Procedimientos OK ·',links,'enlaces locales y',commands,'referencias a herramientas');
