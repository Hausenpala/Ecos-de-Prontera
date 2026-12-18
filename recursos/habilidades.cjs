'use strict';
// Inventario de candidatos del documento. No cambia los archivos fuente ni el juego.
const fs=require('node:fs'),path=require('node:path');
const dir=path.join(__dirname,'..');
const read=f=>fs.readFileSync(path.join(dir,f),'utf8');
const proposal=read('../propuestas/ECOS_DE_PRONTERA_FINAL.md');
const defined=new Set(Array.from(read('skills.js').matchAll(/(?:active|passive)\('(\w+)'/g),m=>m[1]));
const aliases={tf_poison:'tf_invenom',wz_meteor:'wz_meteorstorm'};
const symbols=new Map();
let family;
for(const line of proposal.split('\n')){
  if(line.startsWith('### 4.'))family=line.split(' → ')[0].slice(8);
  const match=line.match(/^\| (\w+) ([^|]+?) \(([A-Z_0-9]+)\) (★ )?\|/);
  if(!match)continue;
  const [,step,name,id,signature]=match;
  const key=id.toLowerCase();
  if(!symbols.has(key)){
    const engine=aliases[key]||key;
    const bitmap='texture/À¯ÀúÀÎÅÍÆäÀÌ½º/item/'+key+'.bmp';
    const source=path.join(dir,'..',bitmap);
    const png=[engine,key].find(k=>fs.existsSync(path.join(dir,'assets',k+'.png')));
    const verified=fs.existsSync(source)&&fs.readFileSync(source).toString('ascii',0,2)==='BM';
    symbols.set(key,{
      id,name,sourceArchive:bitmap,icon:png?'assets/'+png+'.png':null,iconVerified:verified,
      currentDefinition:defined.has(engine)?engine:null,stages:[],
      bodyAction:null,effect:null,sound:null,fallback:null,verified:false
    });
  }
  symbols.get(key).stages.push({family,step,signature:!!signature});
}
const skills=[...symbols.values()];
if(!skills.length)throw Error('No se encontraron habilidades');
fs.writeFileSync(path.join(__dirname,'habilidades.json'),JSON.stringify(skills,null,2)+'\n');
console.log({ids:skills.length,stages:skills.flatMap(s=>s.stages).length,
  icons:skills.filter(s=>s.iconVerified).length,prepared:skills.filter(s=>s.icon).length,
  current:skills.filter(s=>s.currentDefinition).length});
