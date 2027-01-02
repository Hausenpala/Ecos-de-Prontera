# Guía de mantenimiento y pruebas

[Manual](../README.md) · [Índice generado](REFERENCIA.md) · [Motor](MOTOR.md) · [Combate](COMBATE.md) · [Perfil](DATOS.md)

Todos los comandos parten del directorio **data**. Usar Node 24. Los archivos .cjs son herramientas locales de Node. El navegador solo carga los scripts indicados por [index.html](../index.html). Mantener los archivos de texto en UTF-8 y respetar la ortografía de los nombres de archivo originales.

## Actualizar la guía para IA

Desde `Survivors`, ejecutar `node docs/indice.cjs --actualizar` para reconstruir [GUIA_IA.md](GUIA_IA.md) y [REFERENCIA.md](REFERENCIA.md). Comprobar con `node docs/indice.cjs`. Si cambia la responsabilidad de un módulo, editar el descriptor en [guia.cjs](guia.cjs). El generador contrasta la lista con la carpeta y la carga de index.html.

## Qué ejecutar

| Objetivo | Comando | Alcance |
| --- | --- | --- |
| [Armas compartidas](SPRINT_27.md) | `node Survivors/sprint27.cjs` y `node Survivors/navegador.cjs --equipo27` | Cruces de oficios y equipo, préstamos, ascensos, pedidos, afijos y mochila en cuatro tamaños. |
| [Encuentros y combate](SPRINT_22.md) | `node Survivors/sprint22.cjs` | Simula llegadas y comprueba las rondas, la metamorfosis y las ráfagas. |
| Portada, mapa y barra | `node Survivors/navegador.cjs --encuentros` | Prueba cinco tamaños, 24 habilidades, radar, caché y presencia simulada. Añadir `--rendimiento --muestra` para medir los tres NPC. |
| [Caídas de Payon](RENDIMIENTO.md#payon-con-pocos-enemigos) | `node Survivors/navegador.cjs --rendimiento --payon` | Perfil temporal. Compara Envenom con y sin caída y un golpe directo. Comprueba Assassin con Bigfoot presente y consulta las capacidades gráficas del proceso de prueba. |
| [Oficios y elementos](SPRINT_26.md) | `node Survivors/sprint26.cjs` y `node Survivors/navegador.cjs --oficios26` | Verifica árboles, ascensos, daño y botones. Para comparar duelos entrar primero en la raíz de la versión y ejecutar `node duelos26.cjs`. |
| [Botín y memoria](RENDIMIENTO.md#sprint-25) | `node Survivors/sprint25.cjs` y `node Survivors/navegador.cjs --rendimiento --perfil25` | Comprueba etiquetas, objetos y reservas. Mide suelo, mochila y diez vueltas a las cuatro regiones. |
| [Rendimiento con hordas](RENDIMIENTO.md) | `node Survivors/navegador.cjs --rendimiento` | Perfil temporal. Cuatro escenas sintéticas a 1080p. Añadir `--4k --carga` para medir solo 320 enemigos con efectos a 3840 × 2160. |
| Geometría de los 16 tramos | `node Survivors/geografia.cjs` | Comprueba los cruces, el agua, los obstáculos, los sitios y la conectividad sin iniciar una partida. |
| Plaza y dibujo | `node Survivors/navegador.cjs --plaza` | En un perfil temporal, comprueba tres resoluciones, accesos a los seis servicios, mezcla, interfaz compacta y composición estática de campos y caídas. Con `--capturas` emite seis JPEG en base64. No inicia aventuras. |
| Compras y equipo | `node Survivors/navegador.cjs --plaza --equipo` | Compra Puntería en Warrior y Renovar en Mage con un perfil temporal. Comprueba saldo, herencia, recarga del guardado, Usable, bloqueo de lotes, ancho móvil y los cuatro órdenes de forja. Con `--capturas` añade tres vistas a las de plaza. |
| Muestra regional | `node Survivors/economia.cjs --regiones` | Compara presión y equipo en 500 muestras de botín por región. Sin argumentos comprueba entregas y tasas de cartas comunes. [Método](ECONOMIA.md). |
| Juntas de Morroc | `node Survivors/navegador.cjs --atlas --morroc` | Comprueba los bordes de las 1584 baldosas de Ruta de las caravanas a escala 7/6 y ambas máscaras de arena. Añadir `--capturas` para ver el mapa y el pozo en detalle. |
| Solo atlas | `node Survivors/navegador.cjs --atlas` | Revisa los 16 tramos con colisiones en un perfil temporal, sin abrir el juego. Añadir `--capturas` para obtener las cuatro vistas de los cruces en JPEG base64. |
| Datos sin partidas | `node Survivors/balance.cjs` | Perfil inicial, migración, precios por personaje, filtro de equipo, tasas de cartas, materiales, recetas, anclas de espalda y las 20.000 posibilidades de las dos tablas del gacha. No inicia el juego. |
| Regresión funcional | `node Survivors/tests.cjs` | Aserciones con perfil, DOM, reloj y lienzos simulados. Un error de aserción detiene el proceso. |
| Navegador | `node Survivors/navegador.cjs` | Abre el juego local con Edge o Chrome en un perfil temporal. |
| Curvas y probabilidades | `node Survivors/evaluar.cjs` | Verifica umbrales y muestra presupuestos de EXP y economía. |
| Comparar inicio con y sin movimiento | `node Survivors/evaluar.cjs --inicio` | Novice sin mejoras, seis semillas por condición, hasta 180 segundos. |
| Comparar familias | `node Survivors/evaluar.cjs --partidas` | Cuatro familias con equipo mejorado y CL20, ruta campo en Clásico. Se pueden combinar ambas banderas. |
| Detectar índice desactualizado | `node Survivors/docs/indice.cjs` | Lee tablas, verifica referencias de iconos y cajas y compara el Markdown generado. |
| Actualizar índice tras cambios | `node Survivors/docs/indice.cjs --actualizar` | Reemplaza exclusivamente [REFERENCIA.md](REFERENCIA.md). Revisar las diferencias. |

### Qué se está probando

[navegador.cjs](../navegador.cjs) usa el protocolo de depuración en un puerto local aleatorio. Define `BROWSER_EXE` si el ejecutable está en una ruta distinta de las detectadas. Con el héroe invulnerable deja pasar 12 s en Payon al lado de los lobos en reposo. Adelanta el reloj a los jefes de las cuatro rutas y les asesta un golpe letal para comprobar el viaje manual, el recuento, el cierre de la partida, el álbum, el selector móvil y el atlas con colisiones. Detecta excepciones de ejecución. La prueba de navegación no evalúa el balance de una partida completa. El parámetro `--capturas` envía imágenes JPEG en base64 a la salida estándar.

[tests.cjs](../tests.cjs) extrae con una expresión regular las etiquetas que siguen exactamente la convención `script defer src="archivo"`. Ejecuta en orden en una única VM. Recorta game.js desde la cadena literal `init().catch`. Una modificación de ese patrón, del orden de atributos o del sistema de módulos requiere adaptar el cargador. Al importar tests.cjs se obtiene el contexto sin ejecutar checks. Al invocarlo directamente se ejecutan las aserciones dentro de ese contexto.

La suite ejercita perfiles antiguos, equipo, habilidades y linajes, acciones manuales, daño por impacto, enemigos, botín, mochila, forja, progresión, cambio de mapa y ambos modos. La VM usa nodos simulados, métodos vacíos, canvas de prueba, almacenamiento sin persistencia y dimensiones sintéticas. No comprueba el foco real, disposición visual, arrastre nativo, carga de imágenes, reproducción ni persistencia real entre recargas.

[docs/indice.cjs](indice.cjs) reutiliza esa VM y vuelve a evaluar el fragmento de registro privado de skills entre `const book =` y `function grantSignature(`. Cambiar los delimitadores si se reorganiza el archivo. Los costes por rango se evalúan en sus extremos salvo los dependientes de hero, que se imprimen como expresión. Los enlaces de DOM son coincidencias de texto, no un análisis de flujo. El índice puede seguir al día aunque haya cambiado el cuerpo de una función. Revisar siempre el capítulo correspondiente.

### Reproducir una elección sin tocar el perfil del jugador

Desde data ejecutar `node` y pegar estas líneas en el intérprete. Usar un proceso nuevo para una prueba independiente. Los objetos no pasan por localStorage del navegador.

```js
const vm = require('node:vm')
const env = require('./Survivors/tests.cjs')
const runJS = code => vm.runInContext(code, env)
runJS("ready=muted=true;for(const key of ['prontera','campo','payon'])images[key]={width:3168,height:2484};start('field')")
runJS("hero.jobXp=jobXP(2,0);progress();[dialog,hero.jobLevel,hero.offers,hero.draftOptions]")
runJS("handleSkillMenu({learn:hero.draftOptions[0]});[dialog,hero.offers,hero.skills]")
```

La primera consulta devuelve level, 2, 1 y las alternativas. La segunda debe cerrar el panel, agotar la oferta y mostrar los rangos. El conjunto concreto de alternativas es aleatorio. Para reproducir una tirada económica pasar una función constante como argumento random de rollLoot, forge o awardDraw, o aplicar el generador con semilla de trial antes de iniciar. No interpolar entradas ajenas en vm.runInContext.

### Cómo interpretar el laboratorio

[evaluar.cjs](../evaluar.cjs) exporta baseXP, characterXP, jobXP y simulate(job, gear=true, move=true, seed=2177). Por ejemplo, `node -e "console.log(require('./Survivors/evaluar.cjs').simulate('archer'))"`. Las tres curvas se vuelven a declarar allí. Al cambiar una fórmula en adventure.js, contrastar los dos archivos y los umbrales de tests.cjs.

trial fija una secuencia pseudoaleatoria, reemplaza temporalmente earnExperience para medir EXP, reconstruye el perfil, equipa al jugador, concede atributos, elige técnicas por prioridad y acepta ascensos. El desplazamiento intenta seguir un círculo de radio 430. Avanza en pasos de 0,05 s, más grandes que los subpasos del navegador. La prueba mejorada se detiene al final o 140 s después del tiempo nominal. La opción sin equipo corta a los tres minutos. simulate fija campo y normal. Para otra ruta o modo hay que parametrizar esa llamada al trial y ajustar los hitos del informe.

**Referencia histórica del sprint 5.** Node 24.24.0, --partidas, semilla 2177. Los tiempos de ascenso del informe se expresan en minutos decimales. La siguiente tabla usa segundos enteros de duración.

| Familia | Segundos simulados | Bajas | Jefes derrotados |
| --- | ---: | ---: | ---: |
| novice | 1340 | 2692 | 3 |
| sword | 1263 | 2736 | 4 |
| archer | 1246 | 2913 | 4 |
| mage | 1213 | 2591 | 4 |

Novice alcanzó el corte. El laboratorio no demuestra que fuera a perder. En --inicio las semillas 2177, 14, 370, 651, 4 y 52 alcanzaron en movimiento 180, 103, 180, 180, 180 y 180 s. Sin movimiento alcanzaron 23, 28, 24, 42, 23 y 42 s. Sirven como referencia para detectar cambios y repetirlos, sin convertir estos valores en objetivos obligatorios de balance. Un cambio en el orden de llamadas aleatorias puede alterar toda la trayectoria.

## Diagnóstico rápido

En el navegador abrir las herramientas de desarrollo sobre index.html. Las expresiones siguientes solo leen estado. Usar puntos de interrupción dentro de las funciones para observar los valores previos a la mutación.

| Síntoma | Primera comprobación | Seguir en orden |
| --- | --- | --- |
| Reloj detenido al acercarse a una escolta | Ver la primera excepción en drawEnemy → sprite. Wolf comparte idle entre las ocho direcciones. Solicitar idleN solo cuando exista. | enemies.js, assets/frames.js, navegador.cjs |
| Pantalla de carga fija | Primera excepción, rutas relativas y archivos faltantes | index.html, inicialización de profile, initRoster, init, Promise.all de imágenes, radio.mount |
| Parece congelado | `({ready,zone,dialog,tiempo:run?.time})` | showDialog, back, animate. Verificar el foco al ocultar una pestaña. |
| No aparece la elección | `[hero.job,hero.jobLevel,hero.offers,hero.draftOptions,hero.skills]` | earnExperience, progress, jobCost, jobLimit, canLearn, drawOptions, chooseSkill |
| No puede ascender | `[profile.unlocked,hero.delayPromotion,promotionOptions(hero.job)]` | from, gates, ofertas pendientes, destino del botón y promoción |
| La técnica no sale | `[hero.sp,hero.maxSp,hero.cast,hero.disabledSkills,hero.skillReady,hero.skillCursor]` | syncSkills, weaponNeeded, costFor, targetFor, ready, updateSkills, release |
| El daño parece duplicado | `[hero.stats,hero.strikes.length,hero.fields.length]` | skillOnBasic, later, barrage, tickFields, damageMob. Separar números dibujados de pérdidas de HP. |
| La pieza figura pero no da bonos | `[outfit(profile,hero.job),activeGear(profile,hero.job),run.startCL]` | gearInfo, owner, fitsJob, tipo de arma, CL al salir, pieceStats, recalculate |
| Falta un premio | `[run.drops,run.loot,bagLoad(profile),profile.storage]` | rollLoot, collectLoot, updateDrops, takeDrop, recoverDrops, saveWarning |
| El jefe o mapa no coincide | `[run.route,mapId,run.stage,run.cleared,run.bosses,enemies.filter(m=>m.king)]` | itinerary, spawn, crossMap, finish |
| Hay una amenaza invisible | `run.marks.map(m=>[m.key,m.age,m.zones,m.released])` | markGround, releaseSpell, insideThreat, drawThreats y drawSpell |
| Falta música | `[muted,playlist.length,document.hidden]` | Permiso de audio o gesto inicial, BGM/08.mp3 y evento error de Audio. La lista por zona es opcional. |
| Bajos cuadros por segundo | `[enemies.length,run.drops.length,run.marks.length,effects.length,numbers.length,view.ratio]` | Comparar Pausa → Rendimiento y la [prueba sintética](RENDIMIENTO.md). Revisar moveEnemies, drawField, run.tintBytes y HUD con Performance. |

## Recetas de extensión

Para empezar por una tarea, abrir [el índice de procedimientos vigente](FLUJOS.md). Para un escenario completo seguir [Mapas](MAPAS.md). Las notas siguientes complementan esos procedimientos.

Los pasos indican dependencias y verificaciones para desarrollo futuro. Consultar primero el [índice de funciones](REFERENCIA.md#funciones) y buscar el ID de un caso similar.

### Añadir una familia o una rama

1. Registrar ID estable, name, family, from, range, delay, hp, sp, sound y style en [catalog.js](../catalog.js). La raíz tiene family igual a su ID y carece de from. Verificar que el grafo sea acíclico y que todos los ancestros existan. Comprobar heirs, descendants, lineage, gates y signatures.
2. Para familia nueva completar starterWeapons, modelo del arma, startingStats en adventure.js, apertura de drawOptions, crecimiento y atributos del bot. Revisar initRoster, starterWeapon y ensureEquipment con un perfil v2 existente y uno nuevo.
3. Definir paths y técnicas alcanzables. Probar firma gratuita, ranuras llenas, cambio de oficio y conservación de rangos. Una rama hermana puede compartir técnicas. Revisar la primera coincidencia de tier y la aparición de duplicados al aplanar trees. Si hay varios ascensos disponibles, el jugador elige un destino y el bot de evaluar.cjs selecciona el primero disponible. Mage tiene dos ramas y Archer tiene tres.
4. Añadir el cuerpo en recursos/profesiones.cjs y las armas en recursos/salon.cjs. Regenerar --salon y --taller. Preparar ambos sexos con idle, walk, cast y attack en ocho orientaciones. drawHero busca primero una animación con nombre de arma y cae a attack. El puño usa cast. Probar vistas de roster, menú de ascenso, maniquí y sombreros.
5. Toda clase base adicional necesita una entrada en baseQuests con title, objective, goal y matches. El gacha toma sus candidatas de esa misma tabla. Las avanzadas nuevas necesitan una entrega en guildQuests y una profesión previa en jobs. Revisar restricciones de equipo, pruebas que enumeren familias y textos que supongan tres etapas. Cambiar solo el sprite no crea una profesión jugable.

### Preparar una ciudad

1. Partir de un fondo en vista oblicua con el suelo y los objetos ya dibujados. Para Prontera reutilicé [prontera.webp](../assets/prontera.webp), de 1632 × 1058 píxeles. El mapa recorre la plaza y sus calles inmediatas. Los archivos GAT de la ciudad completa tienen otra escala y proyección. La geometría de la plaza se trazó sobre esta imagen.
2. En [cities.js](../cities.js) copiar la ficha prontera. Indicar name, image (clave sin extensión), file (en assets), width, height y spawn. Medir desde arriba a la izquierda, X a la derecha e Y hacia abajo. Usar los pies como punto de contacto. Para preparar otro centro de operaciones cambiar townMap al nuevo ID antes de init. Una selección en caliente necesitaría precargar los fondos y cambiar servicios y aparición juntos.
3. Recorrer el borde transitable en orden y poner sus vértices en streets. inStreet usa cruces de rayo. Dejar margen para los pies al trazar fachadas. Recortar zonas interiores con boxes [izquierda,arriba,derecha,abajo], ellipses [centroX,centroY,radioX,radioY] y polígonos beds. fountain puede ser null. La fuente de Prontera usa una elipse y su animación en drawFountain. moveInCity divide el movimiento en pasos de hasta seis píxeles y prueba cada eje.
4. En la ficha de ciudad, ajustar `scale` (0,78) y `reach` (64). Situar figurantes sólidos en `locals` con [sprite, x, y, escala, fps]. En `walkers` indicar [sprite, velocidad, recorrido cerrado de puntos]. Los paseantes descansan entre tramos, miran al jugador y ceden el paso. Conservar los ejes e identificar barrios en `districts`, donde cuenta el primer rectángulo coincidente.
5. Definir cada puesto en `services` como [id, nombre, oficio, sprite, x, y, icono, saludo]. Conservar los seis ID de Prontera para reutilizar los menús. [town.js](../town.js) los enlaza con `serviceDialogs`. Los centros son sólidos en un radio de 30 px. Reservar un tramo de calle entre 30 px y el alcance de conversación. El minimapa toma la posición y el icono de la misma ficha. [streets.js](../streets.js) calcula rutas al pulsar. Hablar requiere distancia y paso libre incluso con teclado.
6. Elegir números de la biblioteca para `songs` y `returnSong`. Cada fuente de `ambience` indica [x, y, alcance, intervalo en segundos, lista de nombres WAV sin extensión]. Incluir las muestras en assets y su receta en [plaza.cjs](../recursos/plaza.cjs).
7. Añadir puntos transitables a `landmarks`. Adaptar las aserciones de obstáculos al fondo. Desde data, ejecutar `node Survivors/balance.cjs` para comprobar recorridos, proximidad y paseantes. Ejecutar `node Survivors/navegador.cjs --plaza` para la interfaz. El jugador revisa bordes, tiempos de marcha y sonido. Usar looks en la ficha de ciudad para variar sexo y peinado de los cuerpos por capas. La ficha sirve para preparar otra ciudad al cargar. Un selector de ciudades sigue pendiente.

### Añadir o ajustar una habilidad

1. En [skills.js](../skills.js) registrar passive(id,name,max,describe,need) o active(id,name,max,describe,cost,delay,cast,use,options). describe recibe el rango. use recibe objetivo y rango. cost y cast pueden depender del rango. delay se usa numéricamente. Para ataques usar offensive con una función damage(r) antes de use. Devolver ambos extremos con bounds y pasar el intervalo recibido en use(objetivo,rango,daño) a los impactos. K consulta la misma fórmula. Añadir icono por ID o alias de icon.
2. Incluir el ID en paths o definir otra fuente explícita, como la carta de Poporing para detox. Declarar need y revisar reasignaciones posteriores. Resolver arma en weaponNeeded, blanco en targetFor, condiciones en ready y la marca manual si procede. Una pasiva necesita además un consumidor real.
3. Para golpes múltiples decidir si el coeficiente indicado es total o por impacto y distribuir el daño de acuerdo con ello. Usar later, barrage, field o meteors. Mantener sincronizados interrupción, muerte del objetivo, efecto, sonido y devolución de control. Añadir representación en effects.js o drawSkillEffects según corresponda.
4. Probar rango 1 y máximo, botón de activación, SP justo e insuficiente, falta de arma, ascenso, préstamo por carta, interrupción, cambio de mapa y baja única. Para cambiar la cantidad de alternativas revisar drawOptions, replaceDraft, chooseSkill, CSS de .skillDraft y teclas numéricas juntos.

### Añadir una especie o un ataque enemigo

- Para un minijefe alternativo, indicar alternate en el tramo de catalog.js. Añadir sus poses a regionalMobs y regenerar con `--regiones` y `--plaza`. El radio debe mantener el diámetro dentro de la celda de separación de 128. Verificar atlas de caídas, afinidades, cartas y bestiario.
- En [bosses.js](../bosses.js) definir movimiento, escala y acciones de cada fase en bossStyles. Un grupo de acciones consecutivas forma un combo. bossArts define la forma, la anticipación, el daño y los estados. Verificar las dos barras, cancelaciones y recompensas con tests.cjs, y el paso por las cuatro rutas con navegador.cjs.

- Compartir el mismo ID en monsters, enemyBook, rewards, cardTable y regions. Revisar equipo base y extraDrops. Mantener únicos los IDs internos aunque la etiqueta tenga una ortografía distinta, como wilow. Revisar los grupos de álbumes en midgard.js. La caja entrega un OCA. Las especies comunes que también son minijefes quedan en el álbum místico. Ejecutar `node viajes.cjs`.
- Preparar walk y hit por orientación. drawEnemy consulta attack si existe. Las previsualizaciones pueden solicitar idle. spriteAtlas resuelve el atlas en drawEnemy, sprite y el álbum. Añadir la propiedad en mobElements de elements.js y decidir si la carta cambia el arma o la armadura. Las pruebas comprueban las afinidades y que ninguna carta deje al jugador sin daño básico contra un jefe de ruta.
- Para comunes, revisar meleeProcs, meleeImpact, fieldSpells y pickEnemySkill. Para jefes definir enemyCycles. Una acción nueva necesita nombre, cast y potencia en enemySpells, zonas en markGround, ejecución en releaseSpell o updateMarks, clasificación de daño y visual en drawThreats o monsterVisual. Verificar qué pasa al morir o quedar aturdido el emisor.
- Probar contra un héroe inmóvil y uno que abandona el área durante windup. Comprobar contacto una sola vez y comparar alcance visual con insideThreat. Validar recompensa, carta y efecto de la variante.

### Añadir región, fondo o ruta

Crear una entrada en `regions` con nombre, dificultad, consejo, origen de equipo, prefijo, música, multiplicadores de HP, daño, densidad y botín, población y cacería. Ver [valores por región](REFERENCIA.md#regiones). Para los fondos de atlas añadir el código y la esquina del recorte en `selections` de terrenos.cjs, comprobar la conexión en GAT y regenerar los dos archivos de terreno. Usar el mismo código en el catálogo. Las miniaturas se pintan directamente en Canvas para que funcionen al abrir el HTML como archivo local. Evitar leer los píxeles con toDataURL.

Mantener las zonas de regions[id].sectors en [catalog.js](../catalog.js). Cada una aporta code, name, boss, featured, trees y, para fondos nuevos, tint. La ruta tiene cuatro hitos y requiere al menos cuatro especies para las formaciones. [Recursos](../ASSETS.md) explica el compilador. Verificar zonas de llegada y colisión en el [atlas](../recursos/tramos.html).

Para cambiar el viaje seguir openPortal, update, crossMap, fieldImage, paintSector y drawRadar. El identificador de región rige música, dificultad y objetos. La posición del tramo es run.sector. Las coordenadas de autoría siguen en 3168 × 2484. El campo se pinta a 3696 × 2898 con arenaScale en world.js. En Puerta sur, run.trees contiene solo los árboles generados. En la entrada de Payon, sectorObstacles reúne los árboles ya pintados y los de groves.

### Editar los cruces y el relieve

1. Seguir la [receta de creación y reconstrucción](RIBERAS.md). `river` en [catalog.js](../catalog.js) activa el cruce exclusivamente en `prt_fild08`, `pay_fild02` y `gef_fild12`. Usar `--verificar` con los exportadores para detectar diferencias sin escribir en assets.
2. Seleccionar región y tramo en el [atlas](../recursos/tramos.html). Reproducir la semilla de **Esc**. Activar **Ver colisiones** y comparar las franjas rojas con los riscos visibles. `node navegador.cjs --atlas --capturas --terrenos` incluye vistas de los 16 tramos con y sin colisiones. `--puentes` en lugar de `--terrenos` acerca los cruces.
3. Desde la raíz del repositorio ejecutar `node geografia.cjs`, `node navegador.cjs --atlas` y `node docs/indice.cjs`. Si cambian las definiciones actualizar el índice con `--actualizar`. La prueba del jugador figura en el [backlog](../BACKLOG.md).

### Añadir equipo, suministros o cartas

- Registrar un modelo en equipment con name, place, min y opcionalmente job, icon, stats, def, hp o mdef. Un arma requiere type, weapon y attack. Revisar twoHanded, fitsJob, gearIcon, pieceStats y restricciones de habilidades. Añadir una fuente a rewards, extraDrops o hatRecipes. Para equipo raro usar rare true y revisar que los monstruos tengan alternativas normales. Para incluirlo en el gacha añadir el ID en drawGear.normal o drawGear.rare. Si el modelo tiene capa visible seguir [las notas de exportación](../ASSETS.md). Probar dos copias con refinados distintos.
- Para un suministro usar una clave libre en la raíz de profile, definir precio, icono y efecto. Para un material exclusivo asignar rewards.special a una única especie. Actualizar la fuente y las vistas de inventorySlots y slotDetails. Comprobar envío a Kafra y retiro parcial.
- Añadir la especie a cardTable y cardPlaces en [cards.js](../cards.js) o a las afinidades que alimentan esa lista. Revisar cardPowers, cardGrowth, cardEffect, gearModifiers y el consumidor. Una técnica necesita entrada en book. Verificar +0, +1, +10, +100, parejas, traslado entre familias, pérdida temporal de ranura y recarga con perfil anterior.
- Desde data, ejecutar `node Survivors/balance.cjs` para las reglas y `node Survivors/navegador.cjs --plaza --cartas` para el panel en un perfil temporal. Con `node Survivors/economia.cjs` se reproduce la [muestra de entregas](ECONOMIA.md). Regenerar el índice al cambiar recetas o posiciones.

### Añadir un NPC, botón o preferencia

Registrar el puesto en `cities.js` y su función en `serviceDialogs` siguiendo [Preparar una ciudad](#preparar-una-ciudad). Proteger la apertura con `atService(id)`. Usar el botón contextual de conversación y reservar los atajos fijos para acciones personales. Usar showDialog, heading y botones con dataset. Conectar onMenuClick o un despachador específico. Definir back, foco y retorno al origen. Antes de una transacción validar zona, diálogo, cantidad y saldo. Guardar una vez y refrescar el panel.

Para una opción revisar valores iniciales, normalización del valor leído, persist, display, open y la fachada de radio en music.js. Conectar el lector en el punto de dibujo o audio. Probar valor por omisión, persistencia al recargar y uso desde pausa. Verificar las reglas CSS al final de la cascada, con teclado, pantalla angosta y zoom.

## Recursos y regeneración

Los originales viven en data, como carpetas hermanas de Survivors. Ver [inventario de formatos](../ASSETS.md), [visor de recursos](../recursos/index.html) e [índice de clips efectivos](REFERENCIA.md#animaciones). Los comandos de esta tabla **escriben archivos**. Ejecutar solo el productor del recurso cambiado, conservar una copia previa y validar su salida en conjunto.

| Comando desde data | Entrada y salida |
| --- | --- |
| `node Survivors/recursos/indexar.cjs` | Recorre data, omite entradas ocultas por nombre, enlaces simbólicos y Survivors. Escribe recursos/indice.js y hojas spr-N.png para el visor. Usa nombres originales, decodificación de latin1 a euc-kr y lectura parcial de formatos. Una miniatura no valida toda la animación. |
| `node Survivors/recursos/habilidades.cjs` | Cruza las tablas Markdown de propuestas/ECOS_DE_PRONTERA_FINAL.md con definiciones de skills.js, BMP y PNG. Escribe recursos/habilidades.json, un inventario de candidatos. Depende del formato del documento y alias propios. |
| `node Survivors/recursos/profesiones.cjs` | Lee sprite/Main Hands y bitmaps de texture. Combina cuerpo, pelo y arma según acción y dirección para lord, sniper, high, thief, assassin y cross, además de las ocho criaturas del atlas avanzado. Escribe assets/advanced.png, advanced.js e iconos. Requiere zlib.crc32. |
| `node Survivors/recursos/profesiones.cjs --hielo` | [Congelación](../ASSETS.md#congelación). Añadir `--verificar` para comparar el PNG y la tabla JS sin escribir. |
| `node Survivors/recursos/profesiones.cjs --plaza` | [Iconos, sonidos y caídas](../ASSETS.md#sprint-4--prontera). Añadir `--verificar` para comparar byte a byte sin escribir. |
| `node Survivors/recursos/profesiones.cjs --salon` | Exporta salon.png, salon.js, Estilista, peinados, cuerpos, armas e iconos. Ver [recursos](../ASSETS.md#cuerpos-y-peinados). |
| `node Survivors/recursos/profesiones.cjs --taller` | Exporta workshop.png y workshop.js con 15 gorros masculinos, 20 femeninos y 5 modelos de espalda en ambos sexos. Incluye iconos, materiales y Zeny. |
| `node Survivors/recursos/profesiones.cjs --regiones` | Compone las 26 especies regionales, incluidas las seis nuevas del piloto en assets/regional.png y regional.js a partir de sus SPR y ACT. |
| `node Survivors/recursos/terrenos.cjs` | Regenera assets/terrain.js y terrain.png con GND, GAT y texturas de las cuatro rutas. |
| `node Survivors/recursos/riberas.cjs` | Proyecta los RSM del campo con sus texturas, compone assets/riberas.png y copia water000.jpg. Requiere model y texture. |
| `node Survivors/indexar-bgm.cjs` | Lee MP3 de Survivors/BGM, ordena numéricamente e intenta obtener TIT2 en los primeros 65536 bytes. Si falta usa BGM y el nombre base. Reemplaza playlist.js. Revisar títulos y los archivos esperados por scores. |

**Conservar los archivos sin productor local identificado.** Los scripts disponibles no reconstruyen el atlas base completo, headgear, todos los fondos WebP ni los WAV originales de ejecución. Preservar frames.js, sprites.png, field.png y headgear.png juntos. El atlas avanzado tiene su propia pareja de PNG y JS. No renombrar archivos de data al corregir sus etiquetas visibles. En nombres con codificación histórica la comparación debe respetar el nombre real en disco.

### Publicación en GitHub Pages

La raíz de [Ecos de Prontera](https://github.com/Hausenpala/Ecos-de-Prontera) es la carpeta `Survivors`. El material fuente de la carpeta superior queda fuera del repositorio. Todo lo que se envía a las ramas públicas es visible, incluidos los archivos de `develop`.

1. Trabajar en `arenas` para los mapas clásicos. Conservar el prototipo de terreno ilimitado en `develop` hasta nuevo aviso. Revisar los cambios y las altas de archivos con `git -C Survivors status`. Incluir los PNG y sus tablas JS en el mismo commit.
2. Enviar la revisión a `origin/arenas`. El jugador realiza las pruebas de juego. Para publicar la revisión elegida, integrar esos cambios en `main` conservando el historial. Volver a `arenas` para el siguiente sprint.
3. Verificar el despliegue en [Actions](https://github.com/Hausenpala/Ecos-de-Prontera/actions) y comprobar [el sitio público](https://hausenpala.github.io/Ecos-de-Prontera/). Conservar el archivo vacío `.nojekyll` en la raíz para que Pages incluya también sonidos como `assets/_heal_effect.wav`. Usar rutas relativas y respetar las mayúsculas de los nombres.

### Distribución local

Una copia jugable incluye index.html, todos los JS de ejecución y CSS que enlaza, assets completo, BGM y vendor junto a ellos. Para la conexión opcional revisar [cuentas y presencia](CUENTAS.md). En la revisión inicial hay 187 archivos en assets (164 PNG, 17 WAV, 3 WebP y 3 JS) y 174 MP3 en BGM. Los originales, propuestas, visor, documentos y herramientas de Node pueden permanecer en desarrollo. Entregar el conjunto de scripts, índices e imágenes de la misma versión. Abrir una copia en otra ruta puede usar otro almacén. No copiar perfiles de usuario con la distribución.

## Verificación antes de entregar cambios de juego

1. Guardar una copia recuperable del perfil de prueba. Ejecutar tests, informe y verificación de índice. Si se alteró combate, ejecutar muestras de inicio y partidas. Registrar semilla, ruta, modo, CL inicial, equipo, elecciones y cambio observado.
2. Abrir en navegador con consola visible. Comprobar carga sin errores, primer gesto de audio, foco, teclado y arrastre. Revisar ventanas grandes y pequeñas, minimapa, brillo y canción al cambiar de escena.
3. Probar selección, atributos, inventario, una reserva, venta, ranura, carta y refinado. Recargar, comparar saldos y propietarios. Repetir con perfil antiguo aislado si hubo migración.
4. En campo probar elección, K y vuelta a las mismas tarjetas, promoción aplazada y aceptada, SP, cura, golpe múltiple, recogida y cofre. Revisar que pausa y cambio de pestaña detengan la simulación.
5. Verificar transición con un jefe vivo, fin en victoria y derrota, retirada y reintento. Comprobar ruta, recompensas, récord y que no reaparezcan proyectiles del tramo anterior. Conservar capturas o pasos reproducibles del fallo.

## Trabajo pendiente

Se han incorporado el Estilista, Sage → Professor, el minimapa y las dos ramas musicales de Archer. La versión v0.1.0 queda identificada por una etiqueta de Git sobre arenas. Consultar el [backlog](../BACKLOG.md) antes de continuar. Antes de generar más cuerpos revisar la capacidad de [salon.png](../ASSETS.md#cuerpos-y-peinados). El sprint 5 deja la [muestra económica](ECONOMIA.md) para contrastarla con partidas del jugador. Quedan por evaluar las auras, la dificultad por región y la mezcla durante partidas largas. Consultar la [tabla de contenido](REFERENCIA.md).
