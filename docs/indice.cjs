'use strict';
// Genera REFERENCIA.md y GUIA_IA.md con --actualizar. No se carga en el juego.
const fs=require('node:fs'), path=require('node:path'), vm=require('node:vm');
const assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8').replace(/\r\n/g,'\n');
const get=code=>vm.runInContext(code,require('../tests.cjs'));
const entries=Object.entries, keys=Object.keys;
const html=read('index.html');
const files=[...html.matchAll(/script defer src="(.+?)"/g)].map(m=>m[1]);
const src=Object.fromEntries(files.filter(f=>!f.startsWith('assets/') && f!=='playlist.js').map(f=>[f,read(f)]));
const {jobs,gates,jobLimit,signatures,monsters,enemyBook,enemySpells,fieldSpells,meleeProcs,enemyCycles,rewards,cardTable,equipment,supplies,regions,gearSources,gearIcon,starterWeapons,hatRecipes,baseQuests,guildQuests,cardPosition,cardGrowth}=
  get('({jobs,gates,jobLimit,signatures,monsters,enemyBook,enemySpells,fieldSpells,meleeProcs,enemyCycles,rewards,cardTable,equipment,supplies,regions,gearSources,gearIcon,starterWeapons,hatRecipes,baseQuests,guildQuests,cardPosition,cardGrowth})');
// Extraer el catálogo privado con sus ajustes finales sin exponer otra API en el navegador.
const skills=src['skills.js'], start=skills.indexOf('const book ='), end=skills.indexOf('function grantSignature(');
assert(start>=0 && end>start,'Revisar límites del catálogo de habilidades');
const {book,paths}=get('(()=>{'+skills.slice(start,end)+';return {book,paths}})()');
const {elements,mobElements,skillElements,enemyElements,pickups}=get('({elements,mobElements,skillElements,enemyElements,pickups})');
const out=[];
const write=(...lines)=>out.push(...lines);
const title=name=>write('','## '+name,'');
const compact=obj=>entries(obj).map(([k,v])=>k+' '+(typeof v==='object'?JSON.stringify(v):v)).join(', ');
const row=a=>'| '+a.map(v=>String(v??'—').replaceAll('|','\\|').replace(/\s+/g,' ').trim()||'—').join(' | ')+' |';
const table=(head,rows)=>write(row(head),row(head.map(()=>'---')),...rows.map(row),'');
const ref=(s,f,n)=>'['+s+'](../'+f+'#L'+n+')';
const icon=id=>{
  const file='assets/'+id+'.png';
  assert(fs.existsSync(path.join(root,file)),file);
  return '['+id+'](../'+file+')';
};
write('# Índice técnico de Ecos de Prontera','',
  '[Manual](../README.md) · [Mantenimiento](MANTENIMIENTO.md) · Generado por [indice.cjs](indice.cjs).',
  '', 'Regenerar con node Survivors/docs/indice.cjs --actualizar desde data. Sin argumento comprueba si hay diferencias. Buscar por identificador si el editor ignora los números de línea.',
  '',keys(jobs).length+' profesiones, '+keys(book).length+' habilidades definidas, '+keys(monsters).length+' enemigos, '+keys(equipment).length+' modelos y '+keys(supplies).length+' suministros.',
  '', '[Profesiones](#profesiones) · [Habilidades](#habilidades) · [Regiones](#regiones) · [Enemigos](#enemigos) · [RO](#fichas-de-referencia-de-ro) · [Hechizos enemigos](#hechizos-enemigos) · [Equipo](#equipo) · [Suministros](#suministros) · [Animaciones](#animaciones) · [DOM](#dom) · [Funciones](#funciones)');
title('Profesiones');
write('Valores antes de equipo y atributos. El orden de las habilidades sigue paths. Knight con lanza recibe kn_pierce en lugar de la firma predeterminada.','');
table(['ID','Nombre','Anterior','Cambio en Job','Tope Job','HP / SP','Rango / intervalo','Firma','Arma inicial de familia'],entries(jobs).map(([id,j])=>{
  assert(paths[id]?.includes(signatures[id])&&book[signatures[id]],id);
  const familySkills=get('lineage('+JSON.stringify(id)+')').flatMap(job=>paths[job]);
  for(const skill of paths[id])for(const [need,n] of entries(book[skill].need))
    assert(familySkills.includes(need)&&n<=book[need].max,id+' '+skill+' requiere '+need);
  if(j.aura)assert(paths[id].includes(j.aura)&&book[j.aura].aura);
  return [id,j.name,j.from,j.from?jobs[j.from].windows.join(' / '):null,jobLimit(id),j.hp+' / '+j.sp,j.range+' / '+j.delay,[signatures[id],j.aura].filter(Boolean).join(' + '),starterWeapons[j.family]];
}));
title('Habilidades');
write('El ID enlaza al registro. Costes y tiempos base del rango 1 al máximo, antes de modificadores. Arma, alcance y objetivos se resuelven aparte. Ver [Combate](COMBATE.md).','');
function ends(v,max){
  if(typeof v!=='function') return v;
  if(String(v).includes('hero.')) return String(v);
  const a=v(1), b=v(max);
  return a===b?a:[a,b].map(x=>Number(x.toFixed(3))).join(' → ');
}
const other=keys(book).filter(id=>!Object.values(paths).flat().includes(id));
for(const [job,ids] of [...entries(paths),['other',other]]){
  if(!ids.length)continue;
  write('### '+(jobs[job]?jobs[job].name+' ('+job+')':'Fuera de paths'),'');
  table(['ID','Nombre','Uso','Máx.','Elemento fijo','Requiere','SP','Recarga s','Cast s','Icono'],ids.map(id=>{
    const s=book[id];
    assert(s,id);
    const n=skills.split('\n').findIndex(l=>new RegExp("(active|offensive|passive|aura)\\(\\s*['\"]"+id+"['\"]").test(l))+1;
    const type=s.aura?'Aura · SP por periodo':s.manual?'Manual':s.use?'Auto':'Pasiva';
    return [n?ref(id,'skills.js',n):id,s.name,type+(signatures[job]===id?' · firma':''),s.max,elements[skillElements[id]],compact(s.need),...[s.cost,s.delay,s.cast].map(v=>ends(v,s.max)),icon(s.icon)];
  }));
}

title('Revisión visual de habilidades');
const iconsByImage=new Map();
const active=Object.values(book).filter(s=>s.use);
for(const s of Object.values(book)){
  const data=fs.readFileSync(path.join(root,'assets',s.icon+'.png')).toString('base64');
  if(!iconsByImage.has(data))iconsByImage.set(data,[]);
  iconsByImage.get(data).push(s);
}
const shared=[...iconsByImage.values()].filter(g=>g.length>1);
write(keys(book).length+' técnicas comprobadas, '+iconsByImage.size+' iconos distintos por contenido del PNG. '+shared.length+' imágenes compartidas. Una coincidencia puede ser intencional.','');
if(shared.length)table(['Imagen','Técnicas con el mismo PNG'],shared.map(g=>[icon(g[0].icon),g.map(s=>s.id).join(', ')]));
const dedicated=new Set(['nv_firstaid','sm_bash','sm_magnum','tf_invenom','as_sonicblow','ac_double','ac_shower','mg_firebolt','mg_coldbolt','mg_lightningbolt','wz_stormgust','mc_mammonite','mc_revolution','al_holylight','al_angelus','cr_charge','cr_holycross','cr_grandcross','cr_boomerang','mg_earth','wz_drive','pa_chain','mo_asura','gs_track','gs_buster','gs_suppress','gs_pierce','gs_volley','gs_dust','gs_spread','gs_desperado','gs_rapid','gs_magic']);
write('Pendientes de contraste visual. Agrupación por patrón de combate, sin afirmar que falte arte cuando hay efectos indirectos. Las técnicas con tratamiento específico de los sprints 22, 24 y 26 se excluyen de la cola.','');
const pending=Object.groupBy(active.filter(s=>!dedicated.has(s.id)),s=>s.pattern||(s.damage?'Daño con función propia':'Otros usos'));
table(['Patrón','Cantidad','Técnicas por contrastar'],entries(pending).map(([name,g])=>[name,g.length,g.map(s=>s.id).join(', ')]));
title('Regiones');
table(['Ruta','Dificultad','HP inicial','HP extra por tramo','Daño','Densidad','Botín','Cacería + 4 escoltas','BGM'],
  entries(regions).map(([id,r])=>[id,r.difficulty,r.hp,r.sectorHp||0,r.attack,r.density,r.loot,'Dead Branch + '+r.hunt.guard,r.music.join(', ')]));
const {miniPool,branchLeaders,roMonsters}=get('({miniPool,branchLeaders,roMonsters})');
const obstacles=get('sectorObstacles');
const relief=get('reliefSpans');
const floors=get('routeFloors');
table(['Ruta','Tramo','Terreno','Postal de Ur','Mapa','Jefe','Población','Mayor frecuencia','Obstáculos','Celdas de relieve','Puente'],entries(regions).flatMap(([id,r])=>r.sectors.map((s,i)=>[
  id,floors.findIndex(g=>g.includes(i))+1,s.name,s.postcard||s.name,s.code,s.alternate?(id==='campo'?[s.boss,s.alternate]:miniPool(r)).join(' / '):s.boss,r.mobs.join(', '),s.featured.join(', '),s.river?'24 por semilla':obstacles(s).length,
  relief(s).reduce((n,[,a,b])=>n+b-a,0),s.river?({wood:'Madera',stone:'Piedra'}[s.river.model]||'Variable'):'—'
])));
write('Cada aventura elige un solo terreno del segundo tramo. Prontera sortea un guardián por terreno y Payon lo fija según el terreno. Dead Branch usa las tablas de ramas.js. La vida de jefes se calcula por etapa en spawn.');
const {routes,qualityOdds,newAffixes,traitLabels,albumGroups,albumWeight,albumOdds,mysticalChance,chestOdds,fieldOdds,fieldItem}=
  get('({routes,qualityOdds,newAffixes,traitLabels,albumGroups,albumWeight,albumOdds,mysticalChance,chestOdds,fieldOdds,fieldItem})');
title('Los caminos de Midgard');
table(['Piloto','Victorias requeridas','Terrenos','Objetivo'],entries(get('journeys')).map(([id,j])=>[
  j.title+' ('+id+')',j.need,j.maps.join(', '),j.hint]));
write('Ver [Aventuras](AVENTURAS.md) para ciclos, objetivos y riesgos. Las cifras de álbum de la tabla siguiente se aplican a la primera vuelta de las rutas originales.','');
table(['Destino','OCA del MVP','Místico del MVP'],routes.map(id=>[
  regions[id].origin,
  100*albumOdds[id]+' %',id==='geffen'?100*mysticalChance+' %':'—']));
write('La primera victoria en Geffen sustituye el sorteo por un OCA y habilita el archivo de Boya. Las otras victorias usan una sola tirada de álbum. La carta directa tiene su propia tirada.','');
table(['Álbum','Grupo','Peso del grupo','Especies y peso individual'],entries(albumGroups).flatMap(([key,groups])=>groups.map(g=>[
  key==='oca'?'Old':'Mystical',g.label,g.weight,g.ids.map(id=>monsters[id].name+' ×'+(key==='oca'?albumWeight(id):1)).join(', ')])));
const pct=weights=>Array.from({length:4},(_,i)=>(weights[i]||0)+' %').join(' / ');
write('Cada celda de calidad sigue el orden I / II / III / IV. Las columnas de encuentro prevalecen sobre las de tramo.','');
table(['Región','I–II','III–IV','Minijefe o ★','MVP'],routes.map(id=>[regions[id].origin,...qualityOdds[id].map(pct)]));
write('Q1 sin afijo. Q2, Q3 y Q4 determinan su valor. El 70 % procede de la región y el resto de las demás regiones compatibles. El asterisco permite cualquier posición.','');
table(['Afijo','Origen','Posiciones','Peso','Efecto','Q2','Q3','Q4'],newAffixes.map(a=>[
  a.name,a.route.split(' ').map(k=>regions[k].origin).join(' / '),a.slots.join(', '),a.weight,traitLabels[a.effect],...a.values]));
table(['Tramo','Grado 1','Grado 2','Grado 3','Grado 4'],fieldOdds.map((row,i)=>[i+1,...row.map(n=>n+' %')]));
table(['Grado','Curación','Intervalo','Movimiento'],[1,2,3,4].map(n=>[n,...['potion','concentration','badge'].map(k=>{
  const it=fieldItem(k,n);
  return icon(it.icon)+' '+it.name+' · '+it.bonus;
})]));
table(['Suelo','Al recoger','Cofre de provisiones'],[
  [icon('honey')+' Miel','5 % HP y 12 % SP','Una'],
  [icon('greenHerb')+' Hierba verde','Solo cura veneno',chestOdds.greenHerb*100+' %'],
  [icon('flywing')+' Ala de mosca','Acumula una carga de F durante esta aventura',chestOdds.flywing*100+' %']
]);
title('Misiones y comercio');
const {draws,drawGear,workshopFrames,hatHunts}=get('({draws,drawGear,workshopFrames,hatHunts})');
table(['Caja','Zeny','Normal','Raro','Clase','Old Card Album','Cantidades de Zeny'],[
  ['Kafra',draws.weights,draws.coins],['Campo',draws.field,draws.fieldCoins]
].map(([name,w,coins])=>[name,...['zeny','normal','rare','job','card'].map(k=>w[k]+' %'),coins.join(' / ')]));
write('Sin clases elegibles, su probabilidad pasa a equipo raro. Novice queda reservado a la misión. Cada caja contiene un premio.','');
write('Warrior empieza con el sello de Knight. Las misiones de clase se acumulan sin inscripción. Las de ascenso requieren el Job previo y los materiales indicados.','');
const {orderSlots,orderBook,orderText,orderReward}=get('({orderSlots,orderBook,orderText,orderReward})');
table(['Puesto','ID','Búsqueda','Objetivo','Premio piloto'],Object.values(orderSlots).flatMap(slot=>slot.rotation.map(id=>{
  const q=orderBook[id];
  return [slot.name,id,q.title,orderText[q.type](q),orderReward(q)];
})));
table(['Clase base','Misión','Objetivo','Cantidad'],entries(baseQuests).map(([id,q])=>[id,q.title,q.objective,q.goal]));
table(['Sello','Profesión previa','Job histórico','Entrega','Arma recibida'],entries(guildQuests).map(([id,q])=>[id,jobs[id].from,q.job,compact(q.items),q.weapon]));
table(['Sombrerería','Cacería','Materiales de mochila y Kafra'],entries(hatRecipes).map(([id,cost])=>{
  const [kind,n]=hatHunts[id]||[];
  return [equipment[id].name,kind&&monsters[kind].name+' × '+n,compact(cost)];
}));
const {soulStats,dropRates,sectorLoot}=get('({soulStats,dropRates,sectorLoot})');
table(['Mejora permanente','Bonificación por rango'],Object.values(soulStats).map(([name,n,unit='%'])=>[name,n+' '+unit]));
title('Enemigos');
write('Probabilidades base en [catalog.js](../catalog.js). Las excepciones se detallan en [Datos](DATOS.md#de-la-baja-a-la-mochila). Factores de tramo · '+get('pressure.bands').map(i=>sectorLoot[i]).join(' / ')+'.','');
table(['Premio','Probabilidad base'],entries(dropRates).map(([id,p])=>[id,Number((p*100).toFixed(4))+' %']));
write('Valores previos a spawn. Tiempos en segundos. Las recompensas son candidatas. La carta usa el ID del enemigo.','');
table(['ID','Nombre','Propiedad','Nv.','HP','Vel.','HIT / FLEE','ATK','DEF / MDEF','Intervalo / preparación / recuperación','Contacto','Hechizo o ciclo'],entries(monsters).map(([id,m])=>{
  const b=enemyBook[id], s=fieldSpells[id];
  return [id,m.name,elements[mobElements[id]],b.level,m.hp??'por etapa',b.speed,b.hitRate+' / '+b.flee,b.min+'–'+b.max,b.def+' / '+b.mdef,[b.delay,b.windup,b.recovery].join(' / '),meleeProcs[id],s?compact(s):enemyCycles[id]?.join(' → ')];
}));
const physique=get('physique');
write('Ajustes de campo tras aplicar la dificultad. Los aumentos de DEF, MDEF y FLEE son puntos. Guardianes, eventos y formas alternativas tienen ajustes adicionales en [Sprint 22](SPRINT_22.md).','');
table(['Especie','HP ×','DEF +','MDEF +','FLEE +'],[...new Set(routes.flatMap(r=>regions[r].mobs))].map(id=>[id,...physique(id).map(v=>+v.toFixed(4))]));
table(['ID','Base / Job','Material','Exclusivo','Recuperación','Equipo','Carta +0','Posición','Mejora','Efectos'],entries(rewards).map(([id,r])=>{
  const {text,...effects}=cardTable[id];
  return [id,r.base+' / '+r.job,r.misc,r.special,r.food,gearSources(id).join(', '),text,cardPosition(id),cardGrowth(id),compact(effects)];
}));
title('Fichas de referencia de RO');
write('Cada ID enlaza a RateMyServer Pre-Renewal salvo King Poring (Renewal). Los valores jugables están en [Enemigos](#enemigos). Las habilidades y el botín son ejemplos de referencia. Un asterisco marca un objeto sin icono vinculado en este catálogo.','',
  'Afinidades originales en % contra Neutral, Agua, Tierra, Fuego, Viento, Veneno, Sagrado, Sombra, Fantasma y Muerto viviente, en ese orden. El combate adapta los grados altos y mantiene Agua para King Poring.','');
const art={'Large Jellopy':'largejelly',Jellopy:'jelly',Clover:'clover','Tree Root':'root','Sticky Mucus':'mucus','Wolf Claw':'claw','Animal Skin':'hide','Orc Helm':'orchelm',Iron:'iron',Elunium:'elunium','Orcish Voucher':'orcMark','Orc Claw':'orcNail'};
for(const id of Object.values(art))assert(supplies[id]||equipment[id],id);
table(['ID RO','Especie','Nv.','HP','STR AGI VIT INT DEX LUK','ATQ','DEF / MDEF','Alcance','Raza / tamaño','Propiedad','Afinidades','Habilidades','Botín'],keys(monsters).map(id=>{
  const b=roMonsters[id];
  const url='https://ratemyserver.net/index.php?mob_id='+b.id+'&page='+(id==='king'?'re_':'')+'mob_db';
  return ['['+b.id+']('+url+')',monsters[id].name,b.level,b.hp,[b.str,b.agi,b.vit,b.int,b.dex,b.luk].join(' '),b.min+'–'+b.max,b.def+' / '+b.mdef,b.reach,b.race+' / '+b.size,elements[b.element]+' '+b.grade,b.affinity.join(' '),b.skills.join(', '),b.drops.map(d=>d+(art[d]?' ('+art[d]+')':'&#42;')).join(', ')];
}));
title('Jefes del piloto');
const {bossStyles,bossArts}=get('({bossStyles,bossArts})');
const turns=phase=>phase.map(x=>Array.isArray(x)?x.join(' + '):x).join(' → ');
table(['Especie','Movimiento','Fase I','Fase II','Fase III','Escolta'],entries(bossStyles).map(([id,b])=>[id,b.move,turns(b.first),turns(b.second),b.third?turns(b.third):'—',b.escort||'—']));
title('Hechizos enemigos');
table(['ID','Nombre','Cast base','Factor','Propiedad'],entries(enemySpells).map(([id,s])=>[id,...s,elements[bossArts[id]?.element||enemyElements[id]||'neutral']]));
title('Equipo');
table(['Básico','Tipo','Alcance base (px)','Intervalo ×'],entries(get('meleeProfiles')).map(([id,p])=>[id,p.name,p.reach,p.delay]));
write('Cada profesión indicada incluye a sus descendientes. Fuentes por monstruo según gearSources.','');
table(['Modelo','Nombre','Lugar','CL','Profesión','Propiedades del modelo','Fuente','Icono'],entries(equipment).map(([id,item])=>{
  const {name,min,job,icon:ignored,id:key,place:slot,requires,occupies,refineProfile,effects,roles,...stats}=item;
  const place=occupies.join(' + ');
  const sources=keys(rewards).filter(k=>gearSources(k).includes(id));
  if(hatRecipes[id]) sources.push(hatHunts[id]?'encargo':'receta');
  if(drawGear.normal.includes(id)||drawGear.rare.includes(id))sources.push('gacha');
  if(Object.values(guildQuests).some(q=>q.weapon===id))sources.push('gremio');
  if(Object.values(starterWeapons).includes(id)||id==='shirt') sources.push('inicial');
  return [id,name,place,min,get(`gearJobs("${id}")`),compact(stats)+' · '+get(`modelText(newGear("${id}"))`),sources.join(', '),icon(gearIcon({id}))];
}));
title('Suministros');
table(['ID e icono','Nombre','Precio de venta','Propiedades'],entries(supplies).map(([id,s])=>{
  const {name,price,...rest}=s;
  return [icon(id),name,price,compact(rest)];
}));
table(['Recogida inmediata','Nombre','Efecto'],entries(pickups).map(([id,{name,...rest}])=>[icon(id),name,compact(rest)]));
title('Animaciones');
write('Grupos de clips por atlas. Los intervalos de fotogramas indican el mínimo y máximo entre orientaciones, el multiplicador indica cuántas variantes existen.','');
const {atlasFrames,advancedFrames,regionalFrames,desertFrames,geffenFrames,salonFrames,avatarAtlases}=get('({atlasFrames,advancedFrames,regionalFrames,desertFrames,geffenFrames,salonFrames,avatarAtlases})');
write('Para los personajes jugables prevalece salon.js. Los cuerpos m y f usan los cortes SPR '+salonFrames.cuts.join(', ')+'. Expanded Super Novice comparte el cuerpo de Super Novice.','');
for(const [f,atlas,label] of [['salon.js',avatarAtlases.m,'Hombre'],['salon.js',avatarAtlases.f,'Mujer'],
  ['frames.js',atlasFrames],['advanced.js',advancedFrames],['regional.js',regionalFrames],['desierto.js',desertFrames],['geffen.js',geffenFrames]]){
  write('### '+(label?label+' · ':'')+'[assets/'+f+'](../assets/'+f+') · '+atlas.boxes.length+' cajas','');
  table(['ID','Clips y fotogramas'],entries(atlas.clips).map(([id,clips])=>{
    const groups=new Map();
    for(const [key,seq] of entries(clips)){
      const group=key.replace(/[0-7]$/,'');
      if(!groups.has(group))groups.set(group,[]);
      groups.get(group).push(seq.length);
      for(const [index] of seq)assert(atlas.boxes[index],id+' '+key+' caja '+index);
    }
    return [id,[...groups].map(([key,counts])=>{
      const a=Math.min(...counts), b=Math.max(...counts);
      return key+' ×'+counts.length+' ('+a+(a===b?'':'–'+b)+')';
    }).join(', ')];
  }));
}
write('Sombreros con anclas · '+keys(atlasFrames.headgear).join(', ')+'.');
write('Taller (sufijo _f para mujer) · '+keys(workshopFrames.hats).join(', ')+'.','',
  'Espalda · '+keys(workshopFrames.cloaks).join(', ')+'. Expanded Super Novice comparte las poses de Super Novice.');
title('DOM');
write('ID literales en index.html. Las coincidencias de cadenas en JS son pistas, pueden incluir homónimos. Seguir data-* para los paneles dinámicos.','');
table(['ID','Etiqueta','Coincidencias JS'],[...html.matchAll(/<(\w+)\b[^>]*\bid="([^"]+)"/g)].map(m=>{
  const id=m[2], refs=[];
  for(const [f,body] of entries(src)){
    const rx=new RegExp("['\"]#?"+id+"['\"]");
    body.split('\n').forEach((s,i)=>{if(rx.test(s)) refs.push(ref(f+':'+(i+1),f,i+1));});
  }
  return [ref(id,'index.html',html.slice(0,m.index).split('\n').length),m[1],refs.join(', ')];
}));
title('Funciones');
write('En orden de carga y declaración. Funciones con nombre, constantes y variables de primer nivel, incluidas las constantes de las clausuras de skills y music. Buscar los manejadores anónimos por evento o ID de DOM.','');
for(const f of [...keys(src),'dps.cjs','acolyte.cjs','experiencia.cjs','tests.cjs','geografia.cjs','balance.cjs','navegador.cjs','sprint22.cjs','sprint22-ui.cjs','sprint27.cjs','sprint27-ui.cjs','evaluar.cjs','economia.cjs','indexar-bgm.cjs','recursos/indexar.cjs','recursos/profesiones.cjs','recursos/terrenos.cjs','recursos/riberas.cjs','recursos/habilidades.cjs','recursos/pisos.cjs','recursos/escena.cjs','recursos/trazado.cjs','recursos/proyeccion.cjs','recursos/capas.cjs','recursos/comprobar-mapas.cjs']){
  write('### ['+f+'](../'+f+')','');
  const list=[];
  read(f).split('\n').forEach((s,i)=>{
    const m=s.match(/^\s*(?:async )?function\s+(\w+)\s*\(/) || s.match(/^(?:const|let)\s+(\w+)\s*=/) || (['skills.js','music.js'].includes(f)&&s.match(/^  const\s+(\w+)\s*=/));
    if(m)list.push(ref(m[1]+' '+(i+1),f,i+1));
  });
  write(list.join(' · ')||'Ejecución directa del archivo.','');
}
const dest=path.join(__dirname,'REFERENCIA.md');
const content=out.join('\n').trim()+'\n';
if(process.argv[2]==='--actualizar') fs.writeFileSync(dest,content);
else assert(fs.existsSync(dest)&&read('docs/REFERENCIA.md')===content,'Índice desactualizado. Ejecutar con --actualizar.');
console.log('REFERENCIA.md OK');
require('./guia.cjs');
require('./verificar-flujos.cjs');
