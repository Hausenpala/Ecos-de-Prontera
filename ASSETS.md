# Archivo local de Ecos de Prontera

## Suelos de aventuras

[Procedimiento vigente](docs/MAPAS.md) · [Catálogo de códigos](docs/MAPAS_LOCALES.md) · [Otros procedimientos](docs/FLUJOS.md)

La escena se prepara fuera del juego con los recursos locales. Desde Survivors, ejecutar primero `node recursos/pisos.cjs --revisar iz_dun00`, después `node recursos/pisos.cjs --preparar iz_dun00` y cotejar con `node recursos/pisos.cjs --verificar iz_dun00`. Cada piso utiliza una panorámica PNG, una hoja de objetos de primer plano si corresponde, sectores WebP y los datos de paso de `assets/pisos.js`. Conservar los archivos del mismo lote. Validar `node recursos/comprobar-mapas.cjs` y `node navegador.cjs --aventuras`.

## Acolyte, Monk y Priest

Asura combina los caracteres locales `asura1–6.tga` con sus máscaras difusas `asura11–16.tga` en las celdas 20–25 de la misma hoja. El contorno negro se calcula durante la exportación. En combate aparece un carácter cada 85 ms y la animación dura 0,92 s. El tamaño se adapta al ancho visible. El impacto conserva su instante original.

[conjuros.png](assets/conjuros.png) mide 640 × 1664. La misma celda 54 de round_sphere, lord_blast_b_small y pika02 representa la carga en órbita y en vuelo. Las celdas 55–58 contienen el destello, espada y balanza de Lex y niebla. Las 59–60 forman los suelos de Magnus y Sanctuary. Las 61–64 aportan Pneuma, Palm, el halo y los rayos de combo. Los dos suelos se preparan una vez a partir de la misma máscara que detecta impactos.

Reconstruir con `node recursos/conjuros.cjs` y comprobar con `node recursos/conjuros.cjs --verificar`. Verifica también el borde transparente de las once celdas nuevas. El proceso exporta siete WAV locales para Ruwach, Lex, Magnus, Sanctuary, Chain, Finish y Finger.

## Holy Light · Corrección en Survivors

La versión de 640 × 1408 conserva las primeras 50 celdas y añade ring_b, freeze_ice_part, pokjuk_a y lens_r en 50–53. [drawHolyLight](effects.js) combina estas texturas con la cruz y el aro existentes. Se usan las fases de holyhit.str con muestreo interior y mezcla aditiva de los brillos. El efecto se dibuja antes de los actores. Ver [fuentes y criterios de contraste](docs/EFECTOS_RO.md) y [prueba en Payon](sprint26-ui.cjs).

## Sprint 26 · Oficios y hoja inicial

`node recursos/conjuros.cjs --verificar` contrasta la hoja vigente (640 × 1280 en el sprint 26) y el audio con las fuentes locales. Las celdas 35–39 contienen anillo de Envenom, humo, cruz, destello y anillo de luz. Las 40–44 animan monedas y las 45–49 la campana de Angelus. Se reutilizan las posiciones 0–34. La nueva selección en `wav/effect` incluye `ef_angelus`, `ef_magnumbreak`, `thief_invenom`, `ef_coin`, `merch_maemor` y `ab_duplelight`. Estos tres últimos se adaptan a Cart Revolution, Mammonite y Holy Light. No se cargan hojas por personaje.

[Manual de ingeniería](README.md) · [Índice de código y contenido](docs/REFERENCIA.md)

[Abrir catálogo visual](recursos/index.html) · [Candidatos de la propuesta por habilidad](recursos/habilidades.json) · [Plan de integración](PLAN.md)

## Sprint 24 · Taller y habilidades

Con el cliente local contiguo, ejecutar desde la raíz del juego `node recursos/profesiones.cjs --taller` para reconstruir accesorios y anclas en ambas variantes. `node recursos/profesiones.cjs --tecnicas` importa los BMP del diccionario `professionIcons`. Las técnicas propias usan iconos temáticos. `node recursos/conjuros.cjs` conserva los índices 0–19 y suma caracteres de Asura, impactos y tajos en el mismo atlas. También copia el audio local de Asura y disparo. Verificar los cambios binarios antes de publicar. No se descargan mezclas ni se incorpora un reproductor externo.

## Sprint 21 · Encuentros

`node recursos/profesiones.cjs --expedicion` usa los SPR y ACT locales de `sprite/Monstruos y Pjs` para agrupar Pupa, Archer Skeleton, Rideword e Isis en `assets/encounters.png` y `assets/encounters.js`. Incluye muerte y evita cargar la hoja de otra región. También convierte los BMP locales de las dos ramas y Butterfly Wing. No hay descarga en tiempo de ejecución.

Al revisar `texture` no se identificó una tira completa de dígitos de daño. El juego genera y reutiliza un atlas por color y una sola superficie de tintado. Conserva la transparencia del sprite y el destello de impacto tiene prioridad sobre el veneno.

## Congelación

Desde `data`, `node Survivors/recursos/profesiones.cjs --hielo` lee `sprite/Efectos/¾óÀ½¶¯.spr` y su ACT (얼음땡). La primera acción aporta el bloque y la segunda los 22 fotogramas de ruptura. Se conserva una instancia de cada forma por fotograma para limitar el trabajo al romper varios bloques. El exportador une las siete formas en [freeze.png](assets/freeze.png) de 256 × 128 y guarda recortes, posiciones y reflejos en [freeze.js](assets/freeze.js). Con `--hielo --verificar` compara ambos archivos sin escribir.

[effects.js](effects.js) centra el bloque en los pies, ajusta la escala al radio del enemigo y muestra las esquirlas durante 0,32 s. [enemies.js](enemies.js) usa la pose de reposo mientras dure el estado. Ver [condiciones de ruptura](docs/COMBATE.md#congelación).

## Sprint 6 · Hojas de animación durante el combate

El cliente prepara en memoria los recortes de `falls.png` que corresponden a la región al cargarla. [prepareFalls](enemies.js) conserva cada ancla y orientación de `falls.js`. Al añadir una invocación exclusiva de otra región, incorporarla al conjunto de especies de la ruta y a las comprobaciones de `balance.cjs`. Las hojas de élites y variantes se obtienen de los atlas existentes con el mismo filtro. El proceso de exportación sigue igual. [Mediciones en Payon](docs/RENDIMIENTO.md#payon-con-pocos-enemigos).

## Sprint 18 · Recursos de viaje

`node recursos/profesiones.cjs --viaje --verificar` compara nueve PNG con los BMP de la carpeta local de objetos de la interfaz. Sin `--verificar` regenera exclusivamente esos iconos. Incluyen `flywing`, `oca`, `mystic`, `orangePot`, `yellowPot`, `whitePot`, `greenHerb`, `awakening` y `fury`. El álbum místico usa la variante oscura y un sello violeta. Los medallones usan el ala de `badge` y una a cuatro marcas. Furia superior comparte `fury` y se distingue por el grado.

## Sprint 4 · Prontera

La plaza reutiliza `prontera.webp`, los personajes e iconos disponibles y los modelos de oficio de la carpeta local. Los nombres y los puestos se definen en [cities.js](cities.js). Son adaptaciones para esta plaza. El cliente local incluye referencias a Misty, Hollgrehenn y Boya en `luafiles514/lua files/navigation/navi_npc_krpri.lub`. Otras referencias de nombres son [Alora y Boya](https://irowiki.org/wiki/Eden_Group), [Ur](https://irowiki.org/wiki/Eden_Group_Equipments_Quests), [Príncipe Shammi](https://irowiki.org/wiki/Hair_Styling) y [Hollgrehenn](https://roggh.com/refinement-system/). Se conservaron los sprites del proyecto y se adaptaron los servicios y ubicaciones.

Desde `data`, ejecutar `node Survivors/recursos/profesiones.cjs --plaza`. [plaza.cjs](recursos/plaza.cjs) comparte el lector SPR/ACT, el exportador BMP y el empaquetado de profesiones. Para reconstruir en memoria y cotejar los archivos sin reemplazarlos, añadir `--verificar`.

| Original local | Archivos de ejecución |
|---|---|
| `texture`, interfaz del cliente, `item/카프라코인.bmp` y `navigation_interface3` | `kafraCoin.png`, `ico_location.png`, `ico_destination.png`, `icon_list_npc.png` |
| `sprite/Monstruos y Pjs`, pares SPR y ACT de las 51 especies de catalog.js | `falls.png` y `falls.js`. La especie king usa king_poring. Del grupo ACT 4 se muestrean hasta cuatro fotogramas por dirección, con sus desplazamientos. La tabla referencia 766 poses. |
| `wav`, 11 archivos enumerados en plaza.cjs | Copias WAV de agua, aves, mercado, campana, viento y moneda. |

La [selección musical](DISENO.md#opciones-y-música-local) procede de los 174 MP3 existentes. Las pistas 15, 58, 84 y 147 permanecen disponibles para selección manual.

## Qué hay en data

El inventario contiene 83.181 archivos ajenos a la carpeta del juego. Incluye los archivos fuente del usuario, sin depender de un servidor ni de un GRF externo. Las cuentas se refieren a archivos y no a personajes únicos.

| Recurso | Cantidad verificada | Uso y límites |
|---|---:|---|
| Sprites SPR | 20.329 | 20.321 con ACT homónimo. 20.179 tienen miniatura indexada. El resto sigue en el buscador. |
| Animaciones ACT | 20.368 | Acciones, fotogramas, capas y anclajes. No inferir la duración de un golpe por el número de dibujos. |
| Cuerpos y cabezas | 378 y 62 SPR | Incluye atuendos y monturas. Hay 31 juegos de cabeza por género. |
| Criaturas y NPC | 1.135 y 1.109 SPR | En `sprite/Monstruos y Pjs` y `sprite/npc`. La primera carpeta también contiene otras entidades. |
| Accesorios y efectos | 7.077 y 184 SPR | En `sprite/Accesorios` y `sprite/Efectos`. Comprobar anclajes antes de incorporar un sombrero. |
| Paletas | 1.606 PAL | `palette`. Emparejar por modelo, parte y variante. |
| Texturas e interfaz | 26.938 BMP, 1.136 TGA, 342 JPG | 5.538 imágenes en la categoría Iconos. También hay ilustraciones, ventanas y minimapas. |
| Modelos y efectos | 6.747 RSM y 391 STR | Revisar los modelos desde `model` y las texturas en `texture`. Buscar STR por extensión. Hay subcarpetas de Meteor Storm, Lord of Vermilion y Quagmire en `texture/effect`. |
| Sonidos | 2.213 WAV | 2.208 en `wav`. Los efectos del juego usan una selección en `assets`. |
| Escenarios | 821 tríos GAT, GND y RSW | Las tres extensiones están presentes para cada nombre base. GAT permite analizar el suelo, GND las superficies y RSW los objetos de escena. |

### Cómo usar el catálogo

Busca por ruta, nombre o profesión. Los botones Prontera y Payon filtran mapas. Selecciona una ficha para ver la ruta original y ampliar la vista previa o escuchar el WAV. Los SPR muestran un fotograma sin composición de cabeza, arma ni accesorios. Los formatos sin vista previa conservan la ruta. Las miniaturas son una ayuda para identificar el contenido, no material de juego.

Para mantener enlaces válidos se conservan exactamente los nombres originales del disco. Por ejemplo, `sprite/Main Hands/¸öÅë` contiene cuerpos y `sprite/Main Hands/¸Ó¸®Åë` las cabezas. En ambos aparecen `³²` y `¿©`. El catálogo intenta recuperar el nombre coreano con la codificación del cliente y ofrece alias en inglés para las profesiones. No renombrar las carpetas en origen.

### Cruce con la propuesta

El [manifiesto preliminar](recursos/habilidades.json) cubre las 83 entradas de etapa y sus 76 identificadores únicos. Se comprobó la cabecera BMP de los 76 iconos en la ruta local de interfaz. Hay PNG preparados para 72 y funciones de habilidad con nombre coincidente o equivalente para 69. Los dos alias considerados son TF_POISON → tf_invenom y WZ_METEOR → wz_meteorstorm. Que coincida el nombre no implica que estén adaptados los parámetros o el comportamiento. Cada registro conserva la familia, etapa y condición de firma.

`iconVerified` solo verifica el BMP. `verified` queda pendiente hasta asociar y probar animación, sonido y efecto en contexto. Un valor nulo señala una decisión pendiente. Para una pasiva puede ser correcto prescindir de efecto. Comprobar en particular que el efecto no multiplique los impactos del motor.

### Teletransporte y cajas

Los viajes usan [teleport.wav](assets/teleport.wav), copia de `wav/effect/ef_teleportation.wav` (1,24 s, mono, PCM de 16 bits a 22.050 Hz). [warp.wav](assets/warp.wav) conserva los 5,69 s del archivo `wav/jupe_warp.wav` para la apertura de cajas.

### Cuerpos y peinados

En el sprint 5, `townMap.looks` asigna a Boya, Ur y tres paseantes cinco cortes de los atlas del salón. Los NPC con la cabeza integrada en el sprite conservan su aspecto. Se retiró `party_alarm.wav` de la exportación de la plaza y del juego. La campana ambiental sigue vinculada a la distancia.

Desde data, `node Survivors/recursos/profesiones.cjs --salon` genera [salon.png](assets/salon.png), [salon2.png](assets/salon2.png), [salon.js](assets/salon.js), el peine, el grimorio, los 11 iconos de Sage y Professor, 22 técnicas musicales, cuatro armas y los sonidos guitar y attack_whip. El exportador [salon.cjs](recursos/salon.cjs) comparte el lector de SPR/ACT de profesiones.cjs. Requiere el árbol original de recursos del usuario.

- `sprite/Main Hands` aporta los cuerpos para las 37 etapas. Expanded comparte los clips de Super. Los peinados 1, 3, 5, 8, 12, 17, 23 y 29 se extraen de cada sexo y se presentan del 01 al 08. `sprite/npc/2_m_dyeinger.spr` y su ACT dan la animación del Estilista.
- El atlas guarda partes por separado en 10 641 recortes. Se comparten los recortes repetidos y se empaquetan por altura. La tabla conserva sus índices originales. La cara usa el ancla ACT y cada arma usa la acción 80 u 88 según la primera secuencia con capas para ese sexo. Los libros de Sage y Professor tienen clip book. Novice usa el arco de Archer. La espada a dos manos para Warrior mujer usa la animación de arma de Knight porque el fichero de Warrior mujer tiene solo 40 acciones.
- En Archer, la extracción trae 바드 y 클라운 en 남 y 무희 y 집시 en 여. El diccionario costume de profesiones.cjs fija el traje, el arco y los accesorios de espalda al oficio. El sexo y corte del Estilista eligen la cabeza de manera independiente. El clip attack superpone 바드_남_악기 para Bard y Clown o 무희_여_채찍 para Dancer y Gypsy. El clip bow sirve si heredan un arco. Los modelos de espalda usan el mismo cuerpo que el personaje.
- Las dos hojas del salón miden 4096 × 4052 y 4096 × 3635. El quinto valor de cada recorte indica la hoja (cero por defecto). El límite es 4096 × 4096 por hoja. Ambas suman unos 120,1 MiB a cuatro bytes por píxel antes de copias y mipmaps. Incluyen cuatro homúnculos de `sprite/homun`. Monk y Champion usan el puño del cuerpo porque la capa de nudilleras carece de las acciones 80/88.
- Tras `--salon`, ejecutar `node Survivors/recursos/profesiones.cjs --taller` para las poses y `node Survivors/recursos/profesiones.cjs --tecnicas` para los iconos de `professionIcons`. Se usan los BMP locales de item. Las técnicas sin equivalencia comparten un icono de familia.
- Para animaciones nuevas, preparar una hoja compacta por actor activo con `packFrames` y conservar los anclajes y la escala nativa. `prepareFieldAvatar` la reutiliza por profesión, sexo y corte. Incluir cuerpo, cabeza, arma y compañeros. La acción ACT 48–55 conserva un cuadro por dirección para el golpe recibido. Regenerar `--salon` y `--taller`. Revisar el cambio de hoja en combate, con enemigos y durante el cambio de profesión.
- `node Survivors/recursos/conjuros.cjs` genera `conjuros.png`, `flecha.png` y los nueve sonidos desde las texturas locales, el SPR skel_archer_arrow y los WAV. `--verificar` contrasta los archivos publicados. [Fuentes y criterios](docs/SPRINT_20.md).
- Para añadir un corte incluir su identificador en cuts y regenerar salon. Para un cuerpo nuevo extender bodies, attacks y las armas alternativas, y regenerar también taller. Revisar límites y orientaciones con balance.cjs.

El atlas anterior advanced conserva sus personajes precompuestos y ocho criaturas. La ruta de dibujo de personajes usa salon. Los monstruos rocker, creamy, roda_frog, vocal, smokie, yoyo, zombie y vagabond_wolf usan las acciones 0, 8, 16 y 24 de Monstruos y Pjs. El medallón usa 마패 y la poción de concentración usa 집중포션 en la carpeta de iconos de objetos.

### Gorros y accesorios

El taller usa las carpetas de la extracción local. Regenerar [workshop.png](assets/workshop.png), [workshop.js](assets/workshop.js) y sus iconos con `node Survivors/recursos/profesiones.cjs --taller` desde data.

- `sprite/Dorams/남` y `sprite/Dorams/여` contienen los SPR/ACT de gorros con ancla de cabeza. Se exportan 25 modelos masculinos y 30 femeninos. Otros cinco masculinos vienen de headgear.png. Hay 28 recetas, incluida la mochila de Poring. Los gorros de Angeling, Deviling y bruja y los cuatro pares de alas son exclusivos del gacha.
- `sprite/Accesorios/<modelo>/` tiene subcarpetas 남 y 여 y contiene animaciones de espalda por cuerpo. Se empaquetan Mochila de Poring, Alas de Angeling azul, Alas de hada, Alas de ángel caído y Alas de Uriel. Se usan los SPR indexados y los ACT de 16 cuerpos por sexo. Expanded Super Novice usa el mismo gesto que Super Novice. Los grupos de acción 0, 1, 10, 11 y 12 cubren todas las orientaciones de las poses que dibuja el juego.
- Las coordenadas de cada capa se normalizan respecto al ancla ACT de ese cuerpo. Las poses comparten recortes por contenido de píxel, dimensiones y orientación. La clave de búsqueda parte del modelo de equipo, luego profesión, acción y fotograma. Las texturas de iconos proceden de los BMP de la carpeta item. Un archivo SPR con cero imágenes indexadas requiere otro recurso compatible o ampliar el lector antes de usarlo.

Para regenerar [advanced.png](assets/advanced.png), [advanced.js](assets/advanced.js) y los iconos de profesiones, armas y potenciadores, ejecutar `node Survivors/recursos/profesiones.cjs` desde data con Node 24. El compilador espera los SPR indexados y ACT 2.3 a 2.5 de esta instalación. El cuerpo aporta la posición de la cabeza y el juego superpone los sombreros según la acción. Regenerar después el manifiesto con `node Survivors/recursos/habilidades.cjs`.

### Basic Skin

Desde data, `node Survivors/recursos/profesiones.cjs --piel` convierte nueve BMP de `texture/À¯ÀúÀÎÅÍÆäÀÌ½º/basic_interface` a PNG en [assets/basic](assets/basic). titlebar_mid se repite por la barra, sys_base_off y sys_close_* indican el menú y el cierre, gzeblue_mid, gzered_mid y gze_bg forman las barras, itemwin_mid marca los huecos y btnbar_mid aporta el rayado. Los textos y posiciones se componen en HTML y [basic.css](basic.css) para admitir traducciones y distintos anchos.

### Prontera recorrible

[Cómo preparar una ciudad](docs/MANTENIMIENTO.md#preparar-una-ciudad). El fondo prontera.webp se reutiliza también en el radar, con el mismo espacio de coordenadas que [cities.js](cities.js). prontera-map.png muestra la ciudad completa y se conserva como referencia.

### Equipamiento · 18.7

En 27, `--taller` también exporta `pupcap`, `leafhelm`, `plumecap`, `wizardhat`, `snakehat` y `royalcap` para ambos modelos y el icono `crossshield`. Las fuentes son los SPR/ACT e iconos BMP locales. Guardar los siete PNG junto con `assets/workshop.js` y `assets/workshop.png`. [Lista de recetas y verificación](docs/SPRINT_27.md).

El taller ya incluye los diez accesorios regionales con sus propios SPR/ACT e iconos y el icono de protección de forja (`무기제련권`). Las alas conservan el anclaje de espalda aunque se equipan en cabeza. Para comprobar el atlas local usar `node recursos/profesiones.cjs --taller --verificar` desde la raíz del juego.

### Geffen · 18.4c

Generar con `node recursos/profesiones.cjs --geffen` y repetir con `--verificar`. El exportador compartido en `recursos/morroc.cjs` incluye las caídas. Versionar `assets/geffen.js` y `assets/geffen.png` juntos. Se usan 11 pares SPR/ACT locales, incluido `steel_chocho` para Steel Chonchon. El PNG se solicita al entrar o consultar un retrato. Las fichas usan [rAthena pre-Renewal](https://github.com/rathena/rathena/tree/master/db/pre-re) y el combate conserva los niveles adaptados del manual.

### Morroc · 18.4b

Ejecutar `node recursos/profesiones.cjs --morroc` y repetir con `--verificar`. Versionar juntos `assets/desierto.js` y `assets/desierto.png`. La imagen se carga al entrar en Morroc o solicitar un retrato. Las animaciones incluyen las caídas. La caché de color recicla las variantes menos recientes para respetar 48 MiB.

Los pares SPR/ACT locales incluyen `piere` para Pierre. Verit usa `mutant_verit` y Scorpion King adapta la escala y el color de Scorpion. Sus fichas usan [datos pre-Renewal de rAthena](https://github.com/rathena/rathena/tree/master/db/pre-re). Scorpion King comparte el ID de Scorpion. El balance de combate y las recompensas se ajustan localmente.

### Criaturas regionales

Eclipse usa sus poses originales. `prepareEclipse` y `prepareFalls` en [enemies.js](enemies.js) reúnen sus recortes, multiplican por `#87d5ff` y restauran la transparencia. Combate y bestiario comparten la hoja celeste. La de caída se prepara al cargar la región. No modificar el atlas compartido con Lunatic. Al regenerar, comprobar con `node piloto.cjs` los encuadres y revisar el color en el juego.

El piloto añade `toad`, `dragon_fly`, `deviling`, `choco`, `savage` y `cat_o_nine_tail`. Regenerar primero con `--regiones` y después con `--plaza` para las caídas. Los parámetros scale y radius de [bosses.js](bosses.js) se ajustan por separado. El ataque de King Poring ocupa hasta 437 px en el archivo fuente. Su escala en el piloto es 0,54.

`node Survivors/recursos/profesiones.cjs --regiones` genera [regional.png](assets/regional.png) y [regional.js](assets/regional.js) sin tocar el atlas avanzado. Son 1617 cajas compartidas entre las animaciones de 26 especies, con `extra=3`. Las secuencias de reposo, marcha, ataque e impacto se extraen del par SPR/ACT del mismo nombre en `sprite/Monstruos y Pjs`. Las especies antiguas pueden tener una sola secuencia de reposo, como Wolf. [Índice de clips](docs/REFERENCIA.md#animaciones).

### Tramos de las cuatro regiones

[Atlas interactivo](recursos/tramos.html). Se mantienen los dos WebP iniciales. Las continuaciones de Prontera usan prt_fild07, 06 y 05. Payon usa pay_fild02, 03 y 06. Los cuatro tramos de Morroc usan moc_fild11, 07, 14 y 17. Los de Geffen usan gef_fild07, 05, 12 y 10. Ejecutar `node Survivors/recursos/terrenos.cjs` para generar assets/terrain.png y assets/terrain.js juntos. El compilador toma 44 × 36 celdas de suelo GND 1.7, coordenadas UV y texturas BMP del cliente. Exporta el porcentaje conexo del GAT original y las franjas de relieve con colisión. [Criterios y verificación](docs/RIBERAS.md). terrain.js compone un plano 2D de 3168 × 2484 con árboles, rocas, cactus y palmeras. En combate se escala el plano por 7/6. trees contiene los centros de los obstáculos originales y groves añade arboledas en la entrada de Payon. Los tres usos, atlas de referencia, radar y campo, conservan la misma geometría. Las 2724 baldosas de 64 × 64 se reutilizan en catorce recortes. Las texturas de decoración van debajo de la cuadrícula en la misma imagen. El GAT completo y modelos RSW no se cargan en ejecución.

### Puerta sur · sprint 3

Desde la raíz del repositorio, `node recursos/riberas.cjs` reconstruye [riberas.png](assets/riberas.png) y copia [water000.jpg](assets/water000.jpg). Requiere los originales de `data/model` y `data/texture`. El exportador lee las caras, las coordenadas UV y los materiales de los RSM 1.4 de un nodo seleccionados. Usa proyección ortográfica, búfer de profundidad y muestreo a doble resolución. La escala y el ángulo se adaptan a la cámara del juego. Los archivos originales se conservan intactos. Para reproducir el [piloto aprobado](docs/RIBERAS.md), consultar las semillas, el orden de composición y las comprobaciones de los exportadores.

| Recurso | Procedencia local y uso |
| --- | --- |
| Madera | `gef_fild07.rsw` y `gef_fild12.rsw` usan 나무다리.rsm. Dos mitades enfrentadas forman el paso con sus postes, tablas y cuerdas. |
| Piedra | `prt_fild08.rsw` usa 이즈루드다리.rsm. El tablero, las balaustradas, el arco y el apoyo comparten las texturas izld-br1, izld-br2 e izld-br3. |
| Campo | Árboles 나무01 y 나무02, arbustos 덤불01 y 덤불02 y seta 버섯01. Suelo de Prontera, desnivel de Geffen y agua water000. El perímetro conserva campo.webp. |

La hoja de 1280 × 1984 contiene cuatro muestras de suelo en la fila superior, con la tercera celda libre, los dos puentes completos desde Y 256, sus barandas delanteras desde Y 704 y los modelos de campo desde Y 1024. Los objetos de los tramos secos también salen de esta hoja. Morroc usa los RSM de tres cactus, dos palmeras y una roca de arenisca. Los demás tramos combinan árboles y arbustos según la región. [Distribución de celdas y anclaje](docs/RIBERAS.md). La segunda pasada de dibujo coloca la baranda delante de los actores. El juego usa las proyecciones ya exportadas y funciona sin el cliente original.

Referencias visuales de [Geffen](https://ratemyserver.net/index.php?map=gef_fild07&page=npc_shop_warp), [Prontera](https://ratemyserver.net/index.php?map=prt_fild08&page=npc_shop_warp) y [puente de madera](https://ragnarokonline.gungho.jp/special/anniversary031201/ss023.html). Las imágenes de referencia no se incorporan al atlas.

### Evaluación inicial de zonas candidatas

| Región | Entrada existente | Continuación candidata | Alternativa |
|---|---|---|---|
| Prontera | prt_fild08 · 400 × 400 · 57 % | prt_fild07 · 400 × 400 · 47 % | prt_fild06 · 380 × 340 · 35 % |
| Payon | pay_fild01 · 400 × 400 · 42 % | pay_fild02 · 300 × 404 · 35 % | pay_fild03 · 416 × 300 · 27 % |

El porcentaje mide celdas tipo 0 o 3 en GAT. Antes de elegir un tramo comprobar superficie conexa, pasos para enemigos grandes, agua, árboles y si es posible atravesar el mapa con una horda. El minimapa BMP sirve de referencia visual. Los sectores de inicio usan dos fondos WebP y obstáculos simplificados. La existencia de archivos no implica que haya navegación ni escenarios listos.

### Arena de Ruta de las caravanas

En `moc_fild11`, [terrenos.cjs](recursos/terrenos.cjs) extrae arena clara y oscura de `moc_맨땅05.bmp` y `moc_맨땅08.bmp`. Solapa 16 píxeles en cada eje para repetir las texturas sin cortes. El tono medio del suelo GND determina dos máscaras suavizadas de 308 × 252. El centro del pozo se conserva en la celda GAT (32, 14). Las máscaras y muestras se guardan en la franja libre de terrain.png. [terrain.js](terrain.js) las aplica al preparar el fondo, sin cambiar las colisiones.

Desde data, ejecutar `node Survivors/recursos/terrenos.cjs` para regenerar terrain.png y terrain.js juntos, o añadir `--verificar` para cotejarlos. Para revisar el resultado usar `node Survivors/navegador.cjs --atlas --morroc --capturas`.

## Mantenimiento

Desde la carpeta de datos, `node Survivors/recursos/indexar.cjs` reconstruye el índice y las hojas de miniaturas con Node 24. `node Survivors/recursos/habilidades.cjs` actualiza el inventario preliminar a partir del documento de la propuesta. Guardar cualquier ajuste manual en una tabla separada antes de regenerarlo. Ninguno de estos archivos se carga al iniciar el juego.

Para llevar un sprite al juego, comprobar la pareja SPR/ACT, la acción de reposo, marcha y ataque, las ocho orientaciones, las capas y el punto de apoyo. Componer un atlas adicional con su tabla de fotogramas y referenciarlo desde el dibujado en [game.js](game.js). El atlas actual está declarado en [frames.js](assets/frames.js). El archivo `field.png` ya aporta cofre y Mimic. Probar frente, espalda, diagonales y equipo puesto. Para los golpes nuevos se prepararon `_hit_arrow`, `_enemy_hit_fire1`, `_enemy_hit_wind2`, `_enemy_hit_normal2` y `jack_frost` desde los WAV locales.

## BGM del juego

La colección en [BGM](BGM) está dentro de Survivors y se contabiliza aparte del archivo fuente. Son 174 MP3. Se extrajeron 172 títulos de los metadatos ID3. Se muestran 01b y 02b por identificador, ambas duran 10 segundos. Edge reconoció la duración de las 174 pistas. El [índice](playlist.js) permite reproducirlas sin servidor ni copias. Para regenerarlo usar `node Survivors/indexar-bgm.cjs` desde la carpeta de datos.


## Sprint 22 · Portada, señales y Crusader

Desde la carpeta del juego, `node recursos/profesiones.cjs --portada` toma del árbol local de datos las cargas 00, 03 y 05, los efectos `cross1`, `shield_boomerang`, `glow01` y `star01`, tres WAV de Crusader y cuatro iconos. Heaven’s Drive reutiliza su PNG existente. La portada elige una de dos ilustraciones tras la carga inicial. No se consulta una galería externa.

Al arrancar, `encounterTile` compone una vez los recortes de Acolyte, Merchant, Novice y el círculo estático. Cuatro superficies de 140 × 150 píxeles, unos 328 KiB RGBA en total. Se dibujan solo en cámara. Los casteos reales mantienen su atlas de fases. Para revisar imágenes compartidas ejecutar `node docs/indice.cjs --actualizar` y consultar la [lista automática](docs/REFERENCIA.md#revisión-visual-de-habilidades).
