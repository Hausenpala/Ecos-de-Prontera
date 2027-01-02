# Cómo preparar un mapa jugable

[Índice de procedimientos](FLUJOS.md) · [Catálogo local por código de viaje](MAPAS_LOCALES.md) · [Pruebas de aventura](AVENTURAS.md)

El punto de partida es una decisión de diseño. El código de viaje identifica una escena. El objetivo, los monstruos, la música, los premios y los puntos de viaje pertenecen al juego y necesitan una revisión aparte. La herramienta prepara los archivos repetitivos después de elegirlos.

## 1. Elegir el recorrido

1. Anotar nombre en el menú, código `@warp`, versión del cliente, entrada, destino, alternativa y formato. Para un campo elegir qué tramo se reemplaza y qué pasa con ríos y eventos. Para una mazmorra elegir objetivo, jefe, condición de salida y extracción.
2. Buscar el código en [el catálogo](MAPAS_LOCALES.md) y en `../mapNameTable.txt`. Leer esta tabla como EUC-KR. Los nombres físicos del disco conservan los bytes originales y pueden verse mal en Windows. No renombrarlos.
3. Contrastar la zona y los portales de ida **y vuelta** con [RateMyServer](https://ratemyserver.net/npc_shop_warp.php?map=iz_dun01&small=1) e [iRO Wiki](https://ftp.irowiki.org/wiki/Undersea_Tunnel). El punto de aparición del destino puede quedar a varias casillas del disparador del regreso. Por ejemplo, para subir de Byalan 2 a 3, se usa como sello el desembarco de vuelta `118,165` y como llegada al tercero `236,204`. Una referencia en `118,180` está bloqueada en este cliente.
4. Partir por un solo piso. No trasladar los tres dominios de Guild al mapa nuevo ni abrir caminos para hacer caber al director.

| Referencia local | Uso en esta entrega | Coordenadas de diseño en casillas |
|---|---|---|
| `iz_dun00` | Byalan 1 | 168,168 → 352,337. Alternativa de referencia 39,46 |
| `iz_dun01` | Byalan 2 | 253,258 → 118,165. Alternativa de referencia 41,42 |
| `iz_dun02` | Byalan 3 | 236,204 → 339,328 |
| `pay_dun00` | [Payon 1](https://ratemyserver.net/npc_shop_warp.php?map=pay_dun00&small=1) | 21,183 → 181,33 |
| `pay_dun01` | [Payon 2](https://ratemyserver.net/npc_shop_warp.php?map=pay_dun01&small=1) | 19,33 → 283,28 |
| `pay_dun02` | [Payon 3](https://ratemyserver.net/npc_shop_warp.php?map=pay_dun02&small=1) | 19,63 → 137,126 |
| `gld_dun01` | [Greenwood Lake](https://ratemyserver.net/index.php?map=gld_dun01&page=npc_shop_warp&s_block=mob_block) | Centro accesible 120,108 y tres salas independientes |
| `prt_fild08` | [Salida sur de Prontera](https://ratemyserver.net/npc_shop_warp.php?map=prt_fild08&small=1) | Llegada de juego 170,369 y referencia oriental 367,212. Sigue siendo un campo cronometrado |

## 2. Revisar la fuente sin alterar el juego

Desde `data/Survivors` usar Node 24. Para preparar gráficos también se necesita Python con Pillow y soporte WebP. La variable `PYTHON` permite elegir el ejecutable. El navegador solo carga el resultado. No necesita tener instalado el cliente. Los originales están un directorio más arriba.

```powershell
git status -sb
node -v
python -c "from PIL import features; print(features.check('webp'))"
node recursos/pisos.cjs --catalogo --verificar
node recursos/pisos.cjs --revisar iz_dun00
```

El catálogo compara cabeceras de 821 conjuntos locales. 819 comparten las versiones ensayadas. Para regenerar el índice tras cambiar de cliente o de recetas ejecutar `node recursos/pisos.cjs --catalogo`. Los nombres sin traducción conservan el texto local. La compatibilidad de cabeceras por sí sola no prueba que se pueda jugar un mapa.

- [escena.cjs](../recursos/escena.cjs) lee RSW 2.1, GND 1.7, GAT 1.2, RSM 1.4, JPEG del agua y BMP de 8 o 24 bits. Rechaza versiones, tamaños y materiales desconocidos. Los documentos de [GND](https://github.com/rdw-archive/RagnarokFileFormats/blob/master/GND.MD), [RSW](https://github.com/rdw-archive/RagnarokFileFormats/blob/master/RSW.MD) y [RSM](https://github.com/rdw-archive/RagnarokFileFormats/blob/master/RSM.MD) sirven para ampliar lectores. Para casos dudosos, comparar en [BrowEdit](https://github.com/Borf/BrowEdit3) con los mismos datos.
- Añadir una receta en [trazado.cjs](../recursos/trazado.cjs), inicialmente con `study:true`. Ejemplo de forma para una prueba aislada, sustituyendo los puntos por los del escenario elegido.

```js
iz_dun00:{entry:[168,168],exit:[352,337],via:[[39,46]],style:'sea',study:true}
```

- `entry` y `exit` usan origen suroeste. `via` verifica alternativas sin crear varios portales de combate. `sea` y `cave` eligen la atmósfera. `meadow` propone sitios para recompensas. `guild` exige tres salas y requiere revisar manualmente sus centros y radios.
- `--revisar` comprueba la escena y calcula la mayor componente transitable de tipos 0 y 3. No se abren casillas bloqueadas. Se restringen islas inaccesibles. El buscador corrige el margen de los puntos y muestra los puntos finales. Si el portal de referencia queda a más de cuatro casillas transitables de distancia, revisar versión, ejes y destino. Una entrada en una componente menor requiere especificar otro criterio de componente y nuevas pruebas, nunca rellenar el vacío.
- Si falta un BMP, hay un modelo animado imprescindible, una textura TGA, un formato nuevo o se supera el atlas, detener la promoción del escenario. Documentar la excepción y ampliar el lector con un caso reproducible. No sustituir árboles, muros ni puertas por decoración manual.

## 3. Generar y revisar las capas

```powershell
node recursos/pisos.cjs --preparar iz_dun00
node recursos/pisos.cjs --verificar iz_dun00
```

Con `study:true` el resultado de ese código se guarda en `recursos/estudios/` y queda fuera del índice del juego. Al aprobarlo, retirar `study:true`, repetir ambos comandos y comprobar el cambio en `assets/pisos.js`. Para reconstrucción total omitir el código. Una compilación parcial conserva las otras recetas activas del índice local. Tras eliminar una receta o cambiar las dimensiones, revisar los archivos obsoletos por nombre antes de retirarlos. Si falla a mitad, no mezclar una generación parcial con la aprobada.

1. [proyeccion.cjs](../recursos/proyeccion.cjs) proyecta suelo, caras visibles y objetos con profundidad. Lee UV, luz, color de vértices, material de agua y pose estática. Usa una altura local de referencia para mantener los pies sobre la malla. La cámara es fija. La cara este se ve de canto. No reproduce la rotación de cámara, oleaje en movimiento, partículas, sonido ambiental ni animación de los nodos del cliente.
2. Revisar la vista de llegada, la zona más angosta, los límites de agua y el paso detrás de columnas y árboles. Para las tapas negras de algunas cuevas se toma la piedra de la propia pieza. Limitar esa excepción a las texturas identificadas. Ante cuadrados de luz revisar interpolación de vértices y bordes del mapa de luz antes de cambiar la paleta.
3. [capas.cjs](../recursos/capas.cjs) separa el suelo panorámico `código.png` de las piezas que pueden tapar actores en `código-objetos.png`. Genera 16 o 25 sectores `código-N.webp` con un píxel de margen. Las sombras de la panorámica sin el atlas pueden parecer objetos faltantes. Evaluar las capas reunidas en el juego.
4. [world.js](../world.js) prepara los planos y conserva un mapa pequeño para radar, Tab y respaldo mientras se decodifican los sectores cercanos. [game.js](../game.js) ordena los objetos por los pies y reduce la opacidad si cubren al jugador. En el regreso a la ciudad se liberan las referencias a las hojas de los pisos. La caché propia de sectores y la de imágenes del navegador son distintas.

## 4. Integrar y recorrer

- **Mazmorra**. En [orchestrator.js](../orchestrator.js) revisar `journeys`, `travelSheets`, `journeyTerrain`, `objectiveTick`, `resolveBoss` y `victoryEligible`. Definir anfitrión, requisitos, orden, cuota por piso, jefe y récord. El piloto finito presupone **tres pisos**. Una ruta de otra longitud exige adaptar la cuota, el progreso, el HUD y el criterio de victoria. Una sola escena repetible de Tower usa otra regla.
- **Campo**. Conservar la región y sus reglas en [catalog.js](../catalog.js). La variante de Puerta sur usa `gateSelected`, `run.originalGate` y `loadSector`. Comparar el primer tramo con el variable. Revisar los sitios de cofres, ramas, el refugio, la vuelta al segundo terreno y la repetición tras el MVP. No aplicar ríos generados encima del escenario fijo.
- **Fauna y ritmo**. Ver [procedimientos de contenido](CONTENIDO.md#monstruos) y [sistemas](SISTEMAS.md#director). Comprobar la hoja de cada criatura y cada jefe. En Byalan, `journeys.izlude.seconds` y `journeySeconds` definen el reloj aunque el terreno sea de mazmorra. Byalan conserva el conjunto costero provisional y la economía de Payon. Los códigos de mapa no proporcionan la lógica de las oleadas.
- **Navegación**. [navigation.js](../navigation.js) transforma las franjas GAT con `gatMesh`. Comparte el recorrido desde el héroe entre perseguidores. `approach` elige apariciones según distancia caminable, espacio y separación. El director debe adaptarse al pasillo. No aumentar la superficie transitable para obtener más apariciones.

```powershell
node recursos/comprobar-mapas.cjs
node aventuras.cjs
node geografia.cjs
node navegador.cjs --aventuras
node navegador.cjs --aventuras --muestras
```

El último comando es opcional y renueva las capturas de referencia en `docs/` con un invitado temporal. El comprobador recorre las casillas del índice publicado, coteja el grafo y simula los trayectos con el movimiento del juego. Para contrastar además con el cliente original ejecutar `node recursos/pisos.cjs --verificar`. Las pruebas de navegador aceleran objetivos y jefes. No miden el equilibrio de una partida humana.

## 5. Cuándo aprobar

Aprobar solo si los destinos están conectados, los archivos coinciden tras regenerar, el jugador no se oculta tras decoración opaca, aparecen enemigos alcanzables, se ve el sello en Tab y la salida permite avanzar o extraer sin duplicar premios. Probar zoom, esquinas, alas, muerte y vuelta al pueblo. Repetir en móvil antes de evaluar el presupuesto final de memoria. Conservar los originales locales fuera del juego distribuible y revisar permisos antes de publicar.

## Referencias del piloto en arenas

Capturas en Edge con perfil temporal. Las pruebas aceleran las bajas para llegar a los siguientes pisos. Los niveles visibles no representan una curva normal de EXP.

| Área | Escena en juego | Casillas conectadas |
|---|---|---:|
| Byalan | [Piso 1](iz_dun00.jpg) · [Piso 2](iz_dun01.jpg) · [Piso 3](iz_dun02.jpg) | 57.225 / 26.901 / 37.129 |
| Cuevas de Payon | [Primer piso](pay_dun00.jpg) | 7.886 / 25.667 / 18.511 |
| Sala de gremio | [Centro de Greenwood Lake](gld_dun01.jpg) | 27.208 |
| Prontera | [Puerta sur original](prt_fild08.jpg) | 89.586 |

Se prepararon 19 escenas. Los cuatro campos usan terrenos del cliente en sus tres tramos. El generador anterior queda reservado para Nightmare. En `recursos/trazado.cjs`, `window` recorta una sala de 1@tower y `division` controla el detalle del terreno de gremio. Geffen acaba en [Villa Orca](https://ratemyserver.net/mapinfo.php?map=gef_fild10&re_mob=0). Regenerar visitantes con `node recursos/profesiones.cjs --expedicion`. No se descargan todos al iniciar. Cada destino prepara las panorámicas y los atlas de objetos que corresponden a sus pisos. La vista detallada carga sectores visibles con margen y libera las referencias al abandonarlos.

Para repetir la medición, usar `node navegador.cjs --aventuras --rendimiento` sin capturas simultáneas. Edge a 1366 × 768 con aceleración en una RTX 4080. Se desplazó la cámara sobre la ruta hacia la salida, con la simulación pausada. Tras 30 cuadros iniciales se midieron 120. El tiempo de trabajo incluye la búsqueda de ruta y el envío de las órdenes de dibujo. El intervalo entre cuadros incluye también el navegador.

| Ruta | Sectores visitados | Máximo en la caché de detalle | Trabajo p95 | Intervalo p95 | Intervalos sobre 25 ms |
|---|---:|---:|---:|---:|---:|
| Byalan 1 | 17 | 6 | 1,2 ms | 10,1 ms | 1 |
| Puerta sur | 10 | 6 | 2,1 ms | 10,1 ms | 1 |

Para investigar un tirón distinguir lectura de sectores, movimiento y presión de combate. Estos números son una referencia local de cámara y navegación. No cubren una partida con todas las habilidades activas ni un dispositivo móvil. En la prueba de regreso se verificó que el juego soltó las referencias a los atlas de piso.
