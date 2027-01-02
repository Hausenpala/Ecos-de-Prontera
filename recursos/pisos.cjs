'use strict';
// Herramienta editorial. Procedimiento y condiciones de descarte en docs/MAPAS.md.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {catalog,scene}=require('./escena.cjs'),{recipes,layout}=require('./trazado.cjs');
const bake=require('./proyeccion.cjs'),pack=require('./capas.cjs'),write=require('./exportar.cjs');
const root=path.resolve(__dirname,'..'),assets=path.join(root,'assets');
const args=process.argv.slice(2),wanted=args.filter(s=>!s.startsWith('--'));
if(args.includes('--catalogo')){
  const data=catalog();
  const table=['# Catálogo local de escenarios','','Código de viaje, nombre del cliente y cabeceras RSW/GND/GAT. La coincidencia de versiones permite iniciar la inspección. No garantiza texturas, modelos ni portales. Ver [procedimiento](MAPAS.md).','','| Código | Nombre local | Versiones | Receta |','|---|---|---|'];
  for(const {code,label,versions,compatible} of data){
    const recipe=recipes[code];
    table.push('| '+code+' | '+label.replaceAll('|','/')+' | '+versions+' | '+(recipe?.study?'Estudio':recipe?'Preparado':compatible?'Sin revisar':'Otra versión')+' |');
  }
  write(path.join(root,'docs'),'MAPAS_LOCALES.md',table.join('\n')+'\n');
  console.log(data.length,'escenas ·',data.filter(c=>c.compatible).length,'cabeceras compatibles');
  return;
}
if(!args.some(s=>['--revisar','--preparar','--verificar'].includes(s)))throw Error('Elige --catalogo, --revisar, --preparar o --verificar. Ver docs/MAPAS.md.');
const keys=Object.keys(recipes).filter(k=>!recipes[k].study);
const list=wanted.length?wanted:keys;
for(const id of list)assert(Object.hasOwn(recipes,id),'Definir entrada y objetivos en trazado.cjs para '+id);
const maps={};
const index=path.join(assets,'pisos.js'),head='const adventureGrounds=';
if(wanted.length&&fs.existsSync(index))Object.assign(maps,JSON.parse(fs.readFileSync(index,'utf8').trim().slice(head.length,-1)));
for(const id of list){
  const config=recipes[id],s=scene(id),plan=layout(s,config);
  console.log(id,s.objects.length,'instancias ·',...s.resources,'modelos y texturas');
  if(args.includes('--revisar'))continue;
  const division=config.division||(plan.cols>320?5:4);
  const dir=config.study?path.join(root,'recursos','estudios'):assets;
  if(!fs.existsSync(dir)&&!args.includes('--verificar'))fs.mkdirSync(dir,{recursive:true});
  pack(dir,plan,bake(s,plan,config.style,division),division);
  if(!config.study)maps[id]=plan.map;
}
if(!args.includes('--revisar')&&list.some(k=>!recipes[k].study)){
  const ordered=Object.fromEntries(keys.filter(k=>maps[k]).map(k=>[k,maps[k]]));
  write(assets,'pisos.js',head+JSON.stringify(ordered)+';\n');
}
