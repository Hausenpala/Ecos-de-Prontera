# Archivo local de Ecos de Prontera

[Manual de ingeniería](README.md) · [Índice de código y contenido](docs/REFERENCIA.md)

[Abrir catálogo visual](recursos/index.html) · [Candidatos de la propuesta por habilidad](recursos/habilidades.json) · [Plan de integración](PLAN.md)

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

Se encontraron SPR con ACT de 104 acciones en ambos géneros para Novice, Super Novice, Swordman, Knight, Lord Knight, Archer, Hunter, Sniper, Mage, Wizard y High Wizard. Expanded usa la variante de Super del prototipo. El segundo atlas reúne 2672 fotogramas para Lord Knight, Sniper, High Wizard, Thief, Assassin, Assassin Cross y ocho enemigos. La daga se compone desde la acción 80 y el katar desde la 88. El compilador usa los cuerpos 도둑_남, 어세신_남 y 어쌔신크로스_남 de Main Hands. Los monstruos rocker, creamy, roda_frog, vocal, smokie, yoyo, zombie y vagabond_wolf usan las acciones 0, 8, 16 y 24 de Monstruos y Pjs. El medallón usa 마패 y la poción de concentración usa 집중포션 en la carpeta de iconos de objetos. Se compusieron las capas masculinas de cuerpo, cabeza y arma a partir de los pares SPR y ACT. Se reutilizan las armas de Knight, Hunter y Wizard. Hay archivos adicionales de Professor, Sage, Bard, Dancer y Gypsy, fuera de la primera entrega propuesta.

El taller usa las carpetas de la extracción local. Regenerar [workshop.png](assets/workshop.png), [workshop.js](assets/workshop.js) y sus iconos con `node Survivors/recursos/profesiones.cjs --taller` desde data.

- `sprite/Dorams/남` contiene los SPR/ACT de gorros con ancla de cabeza. Se exportan 15 modelos y otros cinco vienen de headgear.png. La tabla de recetas incluye 17 gorros. Los tres restantes se encuentran como equipo de oficio.
- `sprite/Accesorios/<modelo>/남` contiene animaciones de espalda por cuerpo. Se empaquetan Mochila de Poring, Alas de Angeling azul, Alas de hada, Alas de ángel caído y Alas de Uriel. Se usan los SPR indexados y los ACT de 14 cuerpos. Expanded Super Novice usa el mismo gesto que Super Novice. Los grupos de acción 0, 1, 10, 11 y 12 cubren todas las orientaciones de las poses que dibuja el juego.
- Las coordenadas de cada capa se normalizan respecto al ancla ACT de ese cuerpo. Las poses comparten recortes por contenido de píxel, dimensiones y orientación. La clave de búsqueda parte del modelo de equipo, luego profesión, acción y fotograma. Las texturas de iconos proceden de los BMP de la carpeta item. Un archivo SPR con cero imágenes indexadas requiere otro recurso compatible o ampliar el lector antes de usarlo.

Para regenerar [advanced.png](assets/advanced.png), [advanced.js](assets/advanced.js) y los iconos de profesiones, armas y potenciadores, ejecutar `node Survivors/recursos/profesiones.cjs` desde data con Node 24. El compilador espera los SPR indexados y ACT 2.3 a 2.5 de esta instalación. El cuerpo aporta la posición de la cabeza y el juego superpone los sombreros según la acción. Regenerar después el manifiesto con `node Survivors/recursos/habilidades.cjs`.

### Criaturas regionales

`node Survivors/recursos/profesiones.cjs --regiones` genera [regional.png](assets/regional.png) y [regional.js](assets/regional.js) sin tocar el atlas avanzado. Son 1216 cajas compartidas entre las animaciones de 20 especies, con `extra=3`. Las secuencias de reposo, marcha, ataque e impacto se extraen del par SPR/ACT del mismo nombre en `sprite/Monstruos y Pjs`. Las especies antiguas pueden tener una sola secuencia de reposo, como Wolf. [Índice de clips](docs/REFERENCIA.md#animaciones).

### Tramos de las cuatro regiones

[Atlas interactivo](recursos/tramos.html). Se mantienen los dos WebP iniciales. Las continuaciones de Prontera usan prt_fild07, 06 y 05. Payon usa pay_fild02, 03 y 06. Los cuatro tramos de Morroc usan moc_fild11, 07, 14 y 17. Los de Geffen usan gef_fild07, 05, 12 y 10. Ejecutar `node Survivors/recursos/terrenos.cjs` para generar assets/terrain.png y assets/terrain.js juntos. El compilador toma 44 × 36 celdas de suelo GND 1.7, coordenadas UV y texturas BMP del cliente. Registra la mayor área conexa del GAT como referencia. terrain.js compone un plano 2D de 3168 × 2484 con árboles, rocas, cactus y palmeras. La tabla trees de cada tramo da los centros de colisión. Las 2724 baldosas de 64 × 64 se reutilizan en catorce recortes. Las texturas de decoración van debajo de la cuadrícula en la misma imagen. El GAT completo y modelos RSW no se cargan en ejecución.

### Evaluación inicial de zonas candidatas

| Región | Entrada existente | Continuación candidata | Alternativa |
|---|---|---|---|
| Prontera | prt_fild08 · 400 × 400 · 57 % | prt_fild07 · 400 × 400 · 47 % | prt_fild06 · 380 × 340 · 35 % |
| Payon | pay_fild01 · 400 × 400 · 42 % | pay_fild02 · 300 × 404 · 35 % | pay_fild03 · 416 × 300 · 27 % |

El porcentaje mide celdas tipo 0 o 3 en GAT. Antes de elegir un tramo comprobar superficie conexa, pasos para enemigos grandes, agua, árboles y si es posible atravesar el mapa con una horda. El minimapa BMP sirve de referencia visual. Los sectores de inicio usan dos fondos WebP y obstáculos simplificados. La existencia de archivos no implica que haya navegación ni escenarios listos.

## Mantenimiento

Desde la carpeta de datos, `node Survivors/recursos/indexar.cjs` reconstruye el índice y las hojas de miniaturas con Node 24. `node Survivors/recursos/habilidades.cjs` actualiza el inventario preliminar a partir del documento de la propuesta. Guardar cualquier ajuste manual en una tabla separada antes de regenerarlo. Ninguno de estos archivos se carga al iniciar el juego.

Para llevar un sprite al juego, comprobar la pareja SPR/ACT, la acción de reposo, marcha y ataque, las ocho orientaciones, las capas y el punto de apoyo. Componer un atlas adicional con su tabla de fotogramas y referenciarlo desde el dibujado en [game.js](game.js). El atlas actual está declarado en [frames.js](assets/frames.js). El archivo `field.png` ya aporta cofre y Mimic. Probar frente, espalda, diagonales y equipo puesto. Para los golpes nuevos se prepararon `_hit_arrow`, `_enemy_hit_fire1`, `_enemy_hit_wind2`, `_enemy_hit_normal2` y `jack_frost` desde los WAV locales.

## BGM del juego

La colección en [BGM](BGM) está dentro de Survivors y se contabiliza aparte del archivo fuente. Son 174 MP3. Se extrajeron 172 títulos de los metadatos ID3. Se muestran 01b y 02b por identificador, ambas duran 10 segundos. Edge reconoció la duración de las 174 pistas. El [índice](playlist.js) permite reproducirlas sin servidor ni copias. Para regenerarlo usar `node Survivors/indexar-bgm.cjs` desde la carpeta de datos.
