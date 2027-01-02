'use strict';
// Los nombres se validan contra el disco y el orden de ejecución de index.html.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8').replaceAll('\r\n','\n');
const areas={
 'Bucle, entrada y sonido':{
  game:'Inicio, movimiento, daño y aplicación de EXP. El orquestador decide el avance. Seguir update y damageMob antes de tocar efectos.',
  controls:'Teclas y reasignación. Registrar la acción y respetar diálogos y foco.',
  bars:'Posición de barras y zonas de HUD. Medir en móvil y escritorio.',
  menus:'Paneles, mapa de Ur, bestiario, pausa y resumen. Seguir data-* hasta el manejador.',
  music:'Selección y reproducción de BGM. Comprobar transiciones y silencio.',
  playlist:'Lista de reproducción. Regenerar mediante indexar-bgm.cjs.',
  ambience:'Sonido ambiental. Conservar el reloj separado del azar de combate.'},
 'Mundo y encuentros':{
  catalog:'Tablas compartidas. Editar modes, routeFloors, pressure y challenges antes de cambiar fórmulas.',
  orchestrator:'journeys, itinerario por semilla, relojes, pisos, ciclos, condiciones de victoria y extracción. Probar aventuras.cjs.',
  director:'Presión y respiración, intensidad de oleadas, presupuesto de ataques y EXP. Contrastar calibracion.cjs y experiencia.cjs.',
  world:'loadSector, fieldWaves, portales, radar, objetivos y mapa ampliado. Para escenarios leer MAPAS.md, comprobar recursos/pisos.cjs --revisar y probar recursos/comprobar-mapas.cjs.',
  oleadas:'Peso de cada especie y rotación por banda. Conservar totales por población.',
  expedition:'Reloj de eventos, ofertas, aceptación, rutas de Migración y premios. Probar sprint21 y sprint22.',
  ramas:'Dead y Bloody Branch, visitantes, premios y cierre. Excluir el MVP activo.',
  landscape:'Generación por semilla. Mantener el mismo trazado en toda la partida.',
  rivers:'Ríos y puentes. Revisar con landscape y navigation.',
  terrain:'Pintado de terreno y relieve. Separar el dibujo de las colisiones.',
  navigation:'Rejilla, rutas y puntos transitables. Ejecutar geografia.cjs con todas las plantillas.'},
 'Combate':{
  'mob-data':'Datos base por especie. Contrastar con enemyBook y el identificador en catalog.',
  enemies:'spawn, daño enemigo, desplazamiento, ataques y avisos. Revisar rango de combate y fase.',
  roles:'Perfiles y presupuesto de ataques de los enemigos comunes.',
  patrones:'Patrones especiales de oleada, anticipación y áreas activas.',
  bosses:'Estilos, habilidades, transiciones y movimiento de jefes.',
  guardianes:'Fases reales, escoltas, saltos y geometría de zonas.',
  combat:'Estados, veneno, órbitas y modificadores contra especies.',
  elements:'Afinidades, grados y elementos de técnicas. Ejecutar sprint26.cjs.',
  skills:'Registro book, paths, aprendizaje, prioridad, reserva de SP, casteos y campos.',
  professions:'Registro externo de habilidades. Coordinar ID, requisitos, icono y especialidad.',
  disciplines:'Ejecución de técnicas por profesión. Revisar before, factor, clergyScale y onImpact.',
  effects:'Dibujo de efectos. Mantener fuera del cálculo de golpes y comprobar transparencia.'},
 'Personajes, ciudad y economía':{
  adventure:'Perfil inicial, statsFor, costes, characterLevel y tiradas de botín.',
  progression:'Rangos Kafra por familia, precios, migración, progresión de Job y sorteos.',
  profiles:'Validación al restaurar perfiles. Comprobar compatibilidad con guardados anteriores.',
  accounts:'Acceso, sesión, sincronización, conflictos y notas de versión. Usar datos sintéticos.',
  'online-config':'Configuración pública del cliente. Nunca incluir claves privadas.',
  town:'Servicios de NPC, encargos y requisitos de ascenso.',
  cities:'Distritos, calles, movimiento y radar de ciudad.',
  streets:'Rutas a pie en ciudad y acercamiento al pulsar.',
  stylist:'Apariencia, peluquería y composición del personaje.',
  journal:'Encargos, progreso y cobro. Verificar que una recompensa se cobre una sola vez.',
  midgard:'Pasaporte, victoria válida, álbumes y archivo.',
  inventory:'Mochila, Kafra, venta, filtros y orden. Reutilizar las reglas de compatibilidad.',
  equipment:'Equipar, reservar por Job, fabricar, refinar y sumar atributos de equipo.',
  armory:'Familias compatibles, tipos de armas, alcance y demora.',
  relics:'Calidades, afijos y bonificación de esquivas. Ajustar makePrize y cashMarks.',
  'gear-effects':'Disparadores de rasgos, daño diferido y límites por tiempo.',
  cards:'Colección, niveles y asignación de cartas.',
  drops:'Recogida, cofres y entrega de botín. Probar muerte, extracción y victoria.',
  provisions:'Consumibles temporales, alas y efecto de objetos en campo.'}
};
const css={style:'Estilo común',accounts:'Acceso y cuenta',bars:'Barras',basic:'Información básica',equipment:'Equipo e inventario',journal:'Encargos',journey:'Aventura y selección',skills:'Técnicas y reservas',sprint:'Paneles de progreso',square:'Ciudad',travel:'Mapa y viajes'};
const tools={
 curva:'Simula el Job de Archer en Difícil en cada región, con dos ritmos y sin invertir atributos.',
 patrullas:'Densidad al avanzar, campamentos y huecos con y sin bajas en cuatro mapas.',
 aventuras:'Pruebas de objetivos, Sacrificio, ciclos y liquidación. --aventuras en navegador.cjs para verificar la interfaz y el lobo.',calibracion:'Matriz de bajas por región, familia, Wisdom y ritmo. No simula daño.',
 tests:'VM compartida y regresión general',acolyte:'Acolyte, Monk, Priest',oficios:'Barrido de técnicas',viajes:'Pasaporte, recompensas y afijos',piloto:'IA, guardianes y ramas',balance:'Tablas y atlas',experiencia:'Curva Base y Job',dps:'Rotaciones, MVP y experimento CL',densidad:'Población y movimiento',economia:'Botín y costes',evaluar:'Evaluación histórica',geografia:'Ríos y colisiones',armory:'Armas',duelos26:'Afinidad elemental',perfil25:'Perfil de rendimiento',rendimiento:'Medición de cuadros',navegador:'Pruebas visuales bajo petición','indexar-bgm':'Generador de lista musical',
 sprint21:'Extracción y eventos',sprint22:'Oleadas y migración',sprint24:'Dificultades',sprint25:'Rendimiento',sprint26:'Elementos y Job',sprint27:'Equipo y oficios'
};
const html=read('index.html'),scripts=[...html.matchAll(/script defer src="([^"]+)"/g)].map(m=>m[1]);
const src=fs.readdirSync(root).filter(f=>/\.(css|js|cjs)$/.test(f)).sort();
const out=['# Guía de mantenimiento para IA','','Raíz de trabajo **data/Survivors**. Comprobar la rama con `git status -sb`. La rama de desarrollo es arenas. Respetar cambios locales y dejar main intacta salvo autorización.','','[Procedimientos por tarea](FLUJOS.md) · [Clases, objetos, sprites y combate](CONTENIDO.md) · [Escenarios](MAPAS.md) · [Sistemas](SISTEMAS.md)','','1. Leer [BACKLOG](../BACKLOG.md) y [diseño](../DISENO.md) para distinguir propuestas de reglas aplicadas.',
'2. Abrir [index.html](../index.html). Los scripts clásicos comparten nombres y se cargan con defer en el orden indicado. Para una función o ID concreto buscar en [REFERENCIA](REFERENCIA.md), que enlaza a la línea de declaración. Ejemplo práctico con `rg -n "sampleDirector|directorPace" -g "*.js" -g "!*/**"`.',
'3. Editar el archivo fuente en UTF-8. Al añadir un módulo, registrarlo en el HTML, la VM de tests.cjs si corresponde y docs/guia.cjs. Comprobar primero la suite del área y después `node tests.cjs`.',
'4. Al cambiar balance ejecutar `node dps.cjs --actualizar` y `node experiencia.cjs`. Al tocar oficios comprobar `node docs/verificar-catalogo.cjs`. Regenerar ambos índices con `node docs/indice.cjs --actualizar` y comprobar con `node docs/indice.cjs`. Las páginas generadas se sobrescriben.',
'','## Carpetas y fuentes','',
'- [docs](MANTENIMIENTO.md) contiene procedimientos y diseño técnico. [COMBATE](COMBATE.md), [DPS](DPS.md), [DATOS](DATOS.md) y [CUENTAS](CUENTAS.md) cubren las reglas transversales. Los documentos por sprint son históricos.',
'- [ASSETS.md](../ASSETS.md) identifica los originales. assets/ contiene hojas, audio y metadatos. Usar los exportadores de recursos/ y el [visor](../recursos/index.html). BGM/ contiene música. No editar coordenadas generadas a mano.',
'- supabase/ separa migraciones SQL, funciones de servidor y pruebas. vendor/ contiene dependencias. No desplegar cambios para probar localmente.',
'- propuestas/, luafiles514/, skill.cpp y battle.cpp son referencias externas al bucle de ejecución.'];
const covered=new Set();
function section(title){out.push('','## '+title,'','| Fuente | Carga | Responsabilidad |','|---|---:|---|')}
function line(f,detail){
  assert(src.includes(f)&&detail,'Revisar inventario de '+f+' en docs/guia.cjs');
  const n=scripts.indexOf(f)+1;
  if(f.endsWith('.js'))assert(n,'Falta en index.html '+f);
  covered.add(f);
  out.push('| ['+f+'](../'+f+') | '+(n||'—')+' | '+detail+' |');
}
for(const [group,items] of Object.entries(areas)){
  section(group);
  for(const [id,info] of Object.entries(items))line(id+'.js',info);
}
section('Estilos');
for(const [id,info] of Object.entries(css))line(id+'.css',info);
section('Herramientas locales');
for(const f of src.filter(f=>f.endsWith('.cjs'))){
  const id=f.slice(0,-4);
  line(f,tools[id]||(id.endsWith('-ui')&&tools[id.slice(0,-3)]+' · navegador'));
}
assert.deepEqual(src.filter(f=>!covered.has(f)),[],'Falta documentar un módulo en docs/guia.cjs');
out.push('','## Exportadores y utilidades por carpeta','');
for(const dir of ['recursos','docs','supabase']){
  const list=fs.readdirSync(path.join(root,dir)).filter(f=>f.endsWith('.cjs')).sort();
  out.push('- '+dir+'/ · '+list.map(f=>'['+f+'](../'+dir+'/'+f+')').join(', '));
}
const file='docs/GUIA_IA.md',content=out.join('\n')+'\n';
if(process.argv.includes('--actualizar'))fs.writeFileSync(path.join(root,file),content);
else assert(read(file)===content,'Guía desactualizada. Ejecutar node docs/indice.cjs --actualizar');
console.log('GUIA_IA.md OK');
