# Motor, interfaz y ciclo de vida

[Manual](../README.md) · [Funciones y DOM](REFERENCIA.md#dom) · [Reglas de combate](COMBATE.md) · [Datos](DATOS.md)

## Caminata y menús personales

Para teclado y arrastre, moveHero compara la distancia recorrida con 3,6 unidades por segundo multiplicadas por la duración del subpaso. Así un último paso muy breve mantiene la marcha. La animación conserva una pose cada 12 unidades. El desplazamiento por clic en calles usa stepOnStreet. Ejecutar `node tests.cjs` para comprobar los tiempos de cuadro entre 8,33 y 50 ms y la vuelta al reposo.

mountMenuTips muestra la ayuda al pasar el ratón, enfocar con teclado o mantener pulsado 420 ms. La pulsación larga consume el toque. `node navegador.cjs --plaza` comprueba la barra, la ayuda táctil y el cambio de personaje con Boya en un perfil temporal.

## Composición del proceso

Una pestaña aloja toda la aplicación. El HTML contiene el HUD y dos canvas principales, `scene` y `map`. Los paneles montan su propio HTML y lienzos de previsualización. Los archivos de ejecución son scripts clásicos con `defer`. El navegador los ejecuta después de analizar el HTML y en orden de documento. Las constantes y variables de nivel superior comparten entorno léxico. En consola se puede consultar `hero` directamente aunque `window.hero` no esté definido.

```text
index.html
  frames.js → advanced.js → workshop.js → salon.js → regional.js → assets/terrain.js → assets/falls.js → catalog.js → elements.js
  → rivers.js → landscape.js → terrain.js → navigation.js → adventure.js → equipment.js → cards.js
  → skills.js → bosses.js → enemies.js → menus.js → inventory.js → progression.js
  → stylist.js → cities.js → streets.js → town.js → world.js → bars.js → playlist.js → music.js → ambience.js → effects.js → drops.js → online-config.js → profiles.js → accounts.js → game.js
                                                                     ↓
                  entradas del DOM ← inicio y perfil → init → start('town')
                                                              ↓
                                               animate → update → draw
```

El diagrama muestra ejecución inicial. Durante la partida hay referencias en ambos sentidos. Una función declarada en adventure.js puede consultar hero y llamar a skillBonuses al ejecutarse. Leer hero en el cuerpo superior de ese archivo fallaría antes de que game.js lo inicialice. Evitar nombres globales duplicados. equipment.js amplía supplies al cargarse. skills.js publica funciones mediante desestructuración del resultado de una clausura. music.js publica la fachada radio. Las tablas privadas requieren puntos de interrupción dentro de la clausura o el [índice generado](REFERENCIA.md).

## Inicio y reinicio

1. [game.js](../game.js) obtiene los nodos existentes, crea contextos 2D, define los auxiliares y lee el perfil. [initRoster](../progression.js) normaliza el contenido. Los escuchadores de teclado y puntero consultan ready. Los botones fijos se conectan al evaluar el archivo.
2. `init` arma una lista fija de imágenes y la extiende con card, los iconos de townServices, todos los suministros y gearIcon de cada modelo. Elimina duplicados y decodifica en cuatro colas con hasta tres intentos por archivo. La clave en images es el segmento anterior al primer punto del archivo. Evitar dos nombres con la misma base.
3. Tras decodificar, pone ready a verdadero, guarda el perfil si puede, monta radio, refleja las preferencias y llama a `start('town')`. Dibuja el Poring del HUD, oculta la carga, escucha resize y solicita el primer cuadro. El catch de init muestra un error general. Mirar la primera excepción de consola, incluso si parece faltar una textura. Un error de sintaxis o de perfil anterior a init queda fuera de ese catch.
4. `start` sirve para la primera carga, cambio de personaje, partida, reintento y regreso. Al venir del campo recupera mapId desde run.route. Cierra el diálogo, ajusta la clase de #game, música y etiqueta accesible. Sustituye hero, run y las listas de entidades, efectos y números. Cualquier referencia externa a los objetos anteriores queda obsoleta.
5. Copia los atributos iniciales de la familia, calcula puntos, CL inicial y factor de recuperación de CL. Inicializa habilidades y enemigos. Solo en campo concede la firma y siembra el terreno. Recalcula atributos, ajusta cámara, personaje y HUD. La siembra incluye tres enemigos cercanos. El inicio notifica la ruta, reproduce warp y comprueba progress.

## Estado en memoria

| Propietario | Campos, unidades e invariantes |
| --- | --- |
| Sesión de pestaña | profile persistible, persistent y unsavedLoot. ready controla inicio. muted controla sonido. mapId y modeId son selección de ruta y modo. elapsed acumula segundos simulados de ciudad y campo. |
| Navegación | zone vale town o field. dialog vacío permite simular. keys es un Set de códigos físicos. joy conserva el puntero capturado y su desplazamiento. |
| Posición de hero | x,y en coordenadas del fondo, vx,vy en unidades por segundo. face de 0 a 7, step para marcha, moving para animación y oleadas. Nace en (816,600) o (1584,1242). |
| Progreso de hero | level y xp, job, jobLevel y jobXp, powers, points, stats derivadas. hp, sp, maxHp y maxSp son valores actuales y máximos. |
| Combate de hero | attack, cast, cooldown, invincible, poison, poisonTick, slow, potionReady. initSkills completa rangos, ofertas, rotación, buffs, campos y golpes. Ver [Combate](COMBATE.md). |
| run | route, duration, time, order, spawn, sector, sectorStart, tally, portal, background, trees, stage, bosses, boss, cleared, kills. También drops, loot, chests, sites, marks, temporizadores de oleada y botín. startCL, clLevel, clEarned, lastActive, catchUp y stepAt describen el progreso. |
| Listas globales | enemies contiene objetos mutables. effects y numbers contienen efectos efímeros con vida restante. Los golpes pendientes pueden conservar referencias a enemigos retirados. |
| Vista | view.x,y es la esquina superior izquierda. w,h son dimensiones visibles en unidades del mundo. scale convierte mundo a píxeles CSS. ratio adapta al dispositivo. images y sounds sobreviven a start. |

Los consumos y reglas del reloj se expresan en segundos. Hay tres formas de medir el tiempo. Un valor como invincible disminuye con dt. Una fecha como potionReady se compara con run.time. La vida de un efecto se agota por su propio contador. No intercambiar las tres representaciones. Para temporizadores jugables, seguir update en vez de setTimeout.

## Un cuadro

`requestAnimationFrame(animate)` recibe milisegundos. Recorta la diferencia a 0,1 s, la subdivide en pasos de hasta 1/60 s y procesa el resto fraccional. Descarta el exceso. A muy pocos cuadros por segundo el tiempo jugado avanza más lento que el real. Mientras dialog tenga valor se actualiza lastFrame y se sigue dibujando. Al cerrar no se recupera el tiempo perdido.

Orden de `update(dt)` en [game.js](../game.js), relevante para depurar eventos simultáneos:

1. Incrementar elapsed, mover, seguir con la cámara y descontar el aviso. En ciudad, actualizar el ambiente, los vecinos, el servicio al alcance, el saldo y el distrito. Terminar aquí.
2. Incrementar run.time, recoger botín, reducir sacudida e invencibilidad, regenerar SP. El veneno resta 2 HP por pulso con suelo de 1. Cada 5 s se aplica recuperación de HP salvo Berserk.
3. Envejecer y filtrar efectos y números. Comprobar si corresponde generar al siguiente jefe. El jugador activa useWarp con R o el botón. update lo activa al vencer run.portal.deadline tras 30 s de simulación. El reloj de tramo se reinicia al viajar. El siguiente jefe requiere estar ya en su tramo.
4. Procesar cofres. Si se abrió un diálogo, devolver control. Actualizar oleadas, enemigos y marcas. Si HP se agotó, terminar en derrota antes del turno ofensivo.
5. Ejecutar autoAttack, retirar enemigos muertos, comprobar los dos guardianes y el MVP vencidos y terminar en victoria si corresponde. Actualizar ambiente musical y progress. Una elección puede detener los subpasos restantes.
6. Una vez por cuadro, draw y, en campo, updateHUD. Solicitar el siguiente cuadro.

`finish` en [menus.js](../menus.js) guarda una vez el récord por ruta y modo y abre tally. Al continuar, showSummary abre end sin repetir premios. La retirada confirmada toma la acción town, guarda y reconstruye la ciudad. El botón de reintento usa start. Ver [transición y botín](COMBATE.md#rutas-y-jefes).

## Entrada y navegación

| Control | Efecto y contexto |
| --- | --- |
| WASD, flechas, arrastre | Movimiento. El joystick supera un umbral de 9 píxeles, cuantiza el ángulo y toma prioridad. Se libera al perder la captura. |
| R | Viaje manual en campo cuando el Warp está disponible. |
| P en la plaza | Personajes. |
| Espacio o Enter en la plaza | Hablar con el NPC al alcance. Enter respeta el foco de los botones. |
| C, K, I o Alt+E | Atributos, habilidades, mochila. K permite consultar el árbol durante una elección y volver a la oferta pendiente. |
| Q | Habilidad manual de clase. |
| F | Gasta un ala de mosca recogida en la aventura para trasladarse dentro del tramo. |
| 1 a 6 | Pulsa el botón .choice de ese índice si existe en el diálogo level. La cantidad de teclas admitidas no determina la cantidad de ofertas. |
| Esc | Pausa en campo o navegación atrás. La elección obligatoria y el resultado final tienen reglas especiales. |
| O, N, B, M | Opciones desde juego o pausa, canción siguiente, pausa de música y silencio general. En opciones se preserva la edición del buscador y los controles de rango. |

El teclado usa event.code salvo números de elección. Las repeticiones mantienen movimiento. blur limpia la entrada y solicita pausa. visibilitychange solicita pausa si la página se oculta. Un toque o clic sobre el lienzo con desplazamiento de hasta 9 px se convierte a mundo al soltar mediante `clientX / view.scale + view.x` y su equivalente vertical. En ciudad, `walkTo` comprueba el sprite y el nombre, y solo llama a `speak` si ya estás cerca. Una pulsación lejana calcula una ruta. El arrastre o el teclado recuperan el control manual.

**Ruta de un clic.** Un botón fijo usa onclick en game.js o radio.mount. Los diálogos se reconstruyen con showDialog. El listener permanente de #dialog llama a [onMenuClick](../menus.js), obtiene el botón más cercano y despacha su dataset. Primero procesa acciones específicas de mochila, talento, vale, habilidades, equipo, personaje, atributos y ruta. Luego el switch de data-action. Una acción que vuelva a generar HTML invalida los nodos interiores. El arrastre se vuelve a enlazar con bindGearDrag.

`showDialog` limpia entrada, marca inert los elementos hermanos del overlay, reemplaza innerHTML, reinicia scroll y enfoca el primer botón habilitado. Incluir al menos un botón en cada panel. Usar datos controlados y escapar textos de origen externo. `closeDialog` vacía el contenedor, restaura interacción y limpia entrada. No hay una pila general de ventanas. [back](../menus.js) resuelve los retornos explícitos.

| Panel | Al volver |
| --- | --- |
| tally | Esc y Ver resumen pasan al balance final. |
| level, end | level obliga a resolver la elección. Esc se ignora en end. |
| skills con ofertas | chooseSkill reutiliza el borrador. |
| bag | I abre la mochila personal. cardDesk muestra las posiciones y changeCard confirma la asignación con selectCard y saveGear. Solo los dos accesos de Misty habilitan `withKafra` para guardar o retirar. Volver desde ellos regresa a Kafra. |
| guide, gacha, upgrades | Vuelven al menú de Misty. Personajes (P) reúne la selección de clase y su línea de evolución. |
| catalog | Vuelve a la pestaña y selección de la mochila. En campo se mantiene la pausa del panel. |
| stylist | El Príncipe Shammi mantiene un borrador en el cierre de stylistMenu. La vista previa elige profesión, orientación y equipo. Esc o Cancelar descartan el borrador. Se mantienen las teclas nativas del selector. |
| hats | Separa cabeza y capa. Al consultar el bestiario conserva workshopTab para el regreso. |
| draw | En ciudad vuelve a gacha. En campo cierra el premio y reanuda la aventura. |
| V, album | El bestiario pausa el combate y vuelve al origen al cerrar. habitats cruza regiones, tramos, cacerías, cofres e invocaciones. |
| promotion | Marca delayPromotion, cierra y vuelve a evaluar progress. |
| retreat, music desde pausa | Regresan a pause. |
| Demás paneles | Cierre y reanudación. |

## Movimiento y dibujo

`moveHero` normaliza la dirección para que las diagonales no aporten velocidad, interpola velocidad con `1 − exp(−dt × k)`, k=21 al caminar y 29 al soltar. En ciudad usa 155. En campo usa stats.speed, factor 0,78 durante cast y 0,72 bajo ralentización. No hay dash.

- En ciudad, moveInCity y cityWalkable combinan contorno, obstáculos y puestos. [cityPath](../streets.js) busca en anchura con ocho vecinos a 16 px, comprueba los segmentos cada 4 px y suprime rodeos por línea de visión. Para un NPC busca una casilla que satisface canTalk, evitando entrar en su radio sólido de 30 px. La llegada habilita el diálogo. El jugador decide cuándo abrirlo. [Preparar una ciudad](MANTENIMIENTO.md#preparar-una-ciudad).
- sizeArena fija el espacio de juego al cargar cada tramo. Prontera usa 4990 × 3912 y las demás regiones 3696 × 2898. El fondo se rasteriza siempre a 3696 × 2898. Cámara, radar y copas aplican el mismo zoom de 1,35 en Prontera. Los cruces y los obstáculos usan arenaScale, con radio de árbol 45 × arenaScale. El motor no interpreta el GAT en ejecución.
- Al entrar al primer tramo fluvial, loadSector toma una semilla de 32 bits por aventura. [buildLandscape](../landscape.js) combina la semilla con la variante regional, elige el lado del río, genera las orillas y reserva un tramo para el único puente. Los dos accesos siguen el ángulo del tablero y se pierden en la hierba. Cuatro destinos se sitúan en la margen exterior y ocho en el campo principal. Los 24 árboles se agrupan sin bloquear el centro, el paso ni los destinos. run.landscape conserva el resultado hasta el cambio de tramo. La semilla controla el terreno y los sitios posibles, sin determinar las tiradas de cofres, combate o botín.
- [drawCrossing](../rivers.js) sitúa la proyección completa del modelo al pintar el fondo. drawField superpone la baranda delantera al terminar de dibujar los actores. El dibujo a escala 7/6 y la colisión utilizan el mismo eje. Ver [modelos y texturas](../ASSETS.md#puerta-sur--sprint-3).
- [riverBanks](../rivers.js) da las orillas por altura. [createNavigation](../navigation.js) las muestrea al cargar el tramo, distingue los tableros y agrupa obstáculos por fila. move subdivide los desplazamientos largos y permite deslizarse por la ribera. El atlas dibuja los límites con las mismas curvas y el radar toma el fondo ya compuesto.
- Los enemigos comparten una cuadrícula de 43 unidades en Prontera y 32 en el resto, con ocho vecinos y sin diagonales entre esquinas bloqueadas. routeTo recorre la cuadrícula en anchura al cambiar la celda de destino. aim busca un punto visible hasta siete pasos por delante. En cada tramo se descartan de la búsqueda las celdas sin ruta a la llegada. Los enemigos rodean también las arboledas de los tramos secos. Al cambiar de mapa se reemplaza la navegación y se recolocan los Mimics en suelo accesible.
- [reliefTest](../terrain.js) consulta franjas GAT de 36 × 34,5 unidades de autoría por celda. El atlas colorea las mismas franjas. Los desniveles bloquean tanto el movimiento normal como las cargas y empujes. [Criterios de extracción y excepciones](RIBERAS.md).
- resize limita devicePixelRatio a 2 y calcula zoom por zona. follow suaviza el seguimiento y restringe la vista al tamaño del fondo. En ciudad usa max(ancho/1310, alto/862) y sigue al héroe con un desfase vertical de 74 píxeles. En campo el centro vertical va 35 unidades por encima del héroe.
- loadSector pide a paintSector una capa por árbol transitable alrededor del tronco. drawField ordena los actores y estas capas por Y. Si el objeto cubre al héroe o a un enemigo se dibuja al 50 % de opacidad. Así sigue visible la base con colisión. El radar recompone las capas. El borde y los árboles ya impresos en el fondo de Payon quedan detrás. El atlas sin capas opcionales sigue mostrando el mapa completo.
- Los efectos `defeat` se dibujan debajo de los actores durante 210 ms o 320 ms para jefes. El grupo ACT 4 ofrece hasta cuatro poses por orientación. La caída es visual y se distingue del efecto de hechizo `fall`. Se muestran hasta 24 cifras de daño simultáneas.
- draw transforma el contexto a escala física y aplica sacudida opcional. Suaviza el fondo y desactiva el suavizado para sprites. drawField pinta cofres, portal, amenazas, campos de habilidad, actores por Y, efectos, botín y textos. lootIcon en drops.js comparte el mismo marco con drawRadar. El radar limita a un icono por celda de 15 px y prioriza cartas, equipo, premios de cofre y luego suministros cercanos. El joystick se pinta en pantalla. miniMap usa cityRadar y el fondo real en ciudad y [drawRadar](../world.js) centrado en el héroe en campo. HUD y paneles usan DOM. El eje horizontal de #shortcuts es el centro del viewport en style.css. sprint.css ubica la barra bajo el título en ciudad y encima de #skills en combate. bars.css reserva espacio en #deck para la región y el tramo, y coloca #warp sobre #shortcuts. updateHUD actualiza el progreso, los cofres y la cuenta atrás en #goal. Revisar los cortes de ancho y altura al añadir accesos.
- `sprite(context,name,clip,tick,x,y,scale,mirror,preview)` usa spriteAtlas. Para personajes selecciona avatarAtlases por sexo y para el Estilista usa su secuencia idle. Para otros actores consulta regionalFrames, advancedFrames y atlasFrames en ese orden. En reposo drawEnemy busca idle por orientación y, si falta, la secuencia común idle. Resuelve `clips[name][clip][floor(tick) % longitud]` a `[index,dx,dy,action,anchorX,anchorY]`. La caja `[sx,sy,w,h,extra]` corresponde a regional.png si extra=3, advanced.png si extra=2, field.png si es otro valor verdadero y sprites.png en el resto. action permite buscar un sombrero activo en `atlasFrames.headgear[id][action][frame]`. Su tupla es `[left,width,height,ox,oy,flip]`. Los gorros del taller exportados desde SPR usan workshopFrames.hats y workshop.png con desplazamientos relativos al ancla del cuerpo. Mantener PNG, cajas y anclas de la misma exportación.
- [stylist.js](../stylist.js) crea la vista de salonFrames para cada sexo y asigna a hyper la secuencia de super. Para personajes, el fotograma tiene seis valores de cuerpo y una séptima entrada opcional de arma. drawSalonTile interpreta cada capa como [índice,dx,dy] en salon.png. Cuerpo y arma usan el origen del actor. El corte procede de heads[hair][action] y suma el ancla corporal. El arma se dibuja detrás en direcciones 3 a 5 y delante en las demás. El retrato del HUD centra esa ancla en lugar de usar una altura fija.
- Para las capas visibles, sprite obtiene el equipo activo una vez. workshopFrames.cloaks[modelo][profesión][acción] referencia índices de poses. Cada pose tiene recorte, dx y dy. Si falta el fotograma usa el primero de esa acción. drawCloak dibuja delante del cuerpo cuando el personaje da la espalda, en las orientaciones 3 a 5, y detrás en las restantes. El gorro va al final. Las alas de hada usan escala 0,77. Las claves femeninas de gorro y cuerpo de capa llevan el sufijo _f. Para Bard, Clown, Dancer y Gypsy ambas tablas de capa apuntan a las poses del traje propio de cada oficio. El parámetro opcional preview admite head, cloak, look y hideGear sin cambiar el perfil. Los NPC con modelos de oficio usan un aspecto propio y hideGear.

### Rendimiento en campo

- moveEnemies reutiliza los grupos de la cuadrícula de colisión de 128 px. Conserva el orden de los nueve vecinos y vacía al final solo las celdas ocupadas. Un enemigo que ya está en alcance y no patrulla omite la consulta de ruta. Los empujes y el deslizamiento se siguen resolviendo.
- drawField conserva los márgenes originales, descarta enemigos y copas fuera de vista antes de ordenar por Y y mantiene el orden estable de los empates. El radar, el bestiario y la comprobación de cobertura siguen consultando la población completa.
- Para los monstruos, drawMobFrame usa directamente el recorte, la escala y los desplazamientos redondeados del sprite. tintedFrames empaqueta las poses de una especie a resolución original. Se prepara como máximo una hoja de color nueva por cuadro. Cada hoja se reutiliza durante la aventura y las pendientes mantienen el filtro directo. run.tintBytes limita los píxeles RGBA de las hojas a 48 MiB. Si exceden el límite, son demasiado altas o falta contexto 2D se conserva el filtro por cuadro.
- prepareFalls reúne a escala nativa los recortes ACT de la ruta, cacería, invocaciones y Mimic en una hoja al cargar el primer tramo. drawEffect conserva tiempos, anclas, tamaños y transparencia. Si falta un recorte o el navegador no admite la hoja, usa falls.png directamente. El atlas preparado se descarta con run.
- El bucle de juego no registra intervalos de fotograma. El [banco de rendimiento](RENDIMIENTO.md) toma las muestras en un perfil temporal.

## Apariencias de la interfaz

[Basic Skin](../basic.css) se activa con data-skin=basic en #game. El valor ecos mantiene el diseño anterior. display en music.js lee la selección de O y persist la conserva en prontera-player. showDialog construye una barra con el texto de #heading, un botón de cierre cuando se permite y el contenido en .skinBody. La opción de cierre usa el mismo back que Esc. Los paneles de recompensa obligatoria conservan su flujo.

O → Apariencia guarda basic, ecos, night o compact. Clásica compacta añade data-compact a la apariencia básica. [square.css](../square.css) ajusta la barra, el retrato, los paneles y el minimapa. Noche reutiliza data-skin=basic y añade data-night en #game para la paleta oscura al final de basic.css. Para otra apariencia registrar su valor y selector en music.js y limitar sus reglas al tema correspondiente. Mantener los atributos data-* de las acciones, el foco, la lectura de #heading y las teclas nativas de búsqueda y selección. Los recursos de [basic](../assets/basic) se regeneran con la [receta local](../ASSETS.md#basic-skin).

## Música y efectos sonoros

[radio](../music.js) usa un reproductor BGM. El volumen inicial es 16 % salvo preferencia guardada. Si el navegador lo bloquea, reintenta tras un gesto. Respeta la pausa, el silencio y la visibilidad. Por zona, el regreso del campo reinicia la pista de la ciudad. `musicByArea` se activa salvo preferencia explícita en contrario. El modo manual permite elegir Tranquila, Acción o Biblioteca. Las pistas fallidas se excluyen durante la sesión.

Las [listas por escena](../DISENO.md#opciones-y-música-local) se resuelven con los nombres de archivo de playlist.js. Editar `songs` y `returnSong` en cities.js, `regions[id].music` en catalog.js y `scores` en music.js. Para añadir MP3 ver [Mantenimiento](MANTENIMIENTO.md). El cambio de escena baja la pista saliente en 300 ms y sube la nueva en 500 ms. Un cambio posterior cancela el fundido en curso.

[soundscape](../ambience.js) mide la presión tras los primeros 20 s. Acumula segundos con al menos 12 enemigos cercanos y resta el doble al dispersarse. Con 5 s acumulados activa la selección intensa durante 55 s. El jefe tiene prioridad y el Warp limpia la presión. La fuente, el mercado, aves y campanas usan distancia y hasta dos sonidos ambientales simultáneos. El campo usa viento regional. El aviso de ataque es visual. El Warp conserva teleport.wav y las cajas warp.wav.

`play` en game.js crea un Audio por nombre de WAV y lo guarda en sounds. Reutiliza el canal desde cero y suprime repeticiones dentro de 90 ms de la misma muestra en reproducción. El volumen efectivo multiplica la ganancia de la llamada por radio.fx o radio.ambience según el canal. Las promesas fallidas se silencian. Si falta un efecto revisar la ruta y la consola de red antes de cambiar el ataque.
