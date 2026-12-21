# Cómo reproducir los cruces y el relieve

[Manual](../README.md) · [Atlas](../recursos/tramos.html) · [Recursos originales](../ASSETS.md#puerta-sur--sprint-3) · [Pruebas del jugador](../BACKLOG.md)

## Recuperar el piloto aprobado

La referencia de Puerta sur sin rocas sueltas es [2055f72](https://github.com/Hausenpala/Ecos-de-Prontera/commit/2055f724a0e46126a139983f3de3bf1f860d9b79). Para abrir exactamente esa versión sin mover la rama de trabajo, ejecutar desde la raíz del repositorio con la carpeta de destino libre.

```powershell
git worktree add --detach "../Prontera-2055f72" 2055f724a0e46126a139983f3de3bf1f860d9b79
```

Abrir `../Prontera-2055f72/recursos/tramos.html` y seleccionar Puerta sur. La semilla **2177** da madera y **42** da piedra. Para comparar, abrir el atlas de la revisión actual con la misma semilla. Ambas versiones incluyen las proyecciones terminadas y se pueden consultar sin el cliente fuente.

## Rehacer los recursos desde los originales

Usar Node 24 desde la raíz del repositorio en `data/Survivors` o una carpeta hermana. El exportador busca los originales un nivel más arriba. Conservar los nombres de archivo del cliente extraído, incluso cuando el explorador muestre caracteres extraños. Hacen falta `data/model`, `data/texture` y los GND y GAT enumerados en [selections](../recursos/terrenos.cjs). Los RSW permiten identificar modelos por escena. Los puentes proceden de modelos RSM con materiales, no de la carpeta de sprites de los actores.

Primero verificar en la rama actual. Estos comandos reconstruyen los archivos en memoria y comparan los binarios byte a byte y el JS normalizando saltos de línea. Una diferencia detiene la comprobación sin sobrescribir el original. El piloto histórico es anterior a la opción `--verificar`.

```powershell
node recursos/riberas.cjs --verificar
node recursos/terrenos.cjs --verificar
```

Para regenerar de forma intencional, ejecutar los mismos comandos sin `--verificar`. Revisar juntos `assets/riberas.png`, `assets/water000.jpg`, `assets/terrain.png` y `assets/terrain.js`. Mantener los archivos fuente del cliente fuera de Git. El juego carga los cuatro recursos compilados y los fondos WebP.

## Proyectar y colocar el cruce

1. [riberas.cjs](../recursos/riberas.cjs) lee los RSM 1.4 de un nodo, sus triángulos, los índices de materiales y las UV. Para madera usa dos mitades enfrentadas de 나무다리, presente en Geffen. Para piedra usa 이즈루드다리 de prt_fild08. Conservar los BMP asociados, las proporciones y la orientación en profundidad. Las funciones `model`, `bridge` y `render` contienen las transformaciones y la rasterización ortográfica con búfer de profundidad a doble resolución.
2. La hoja mide 1280 × 1984. En Y 0 van hierba, tierra, una celda transparente, mezcla de pradera y talud de Geffen. En Y 256 van piedra a la izquierda y madera a la derecha, cada una de 640 × 448. En Y 704 van las barandas delanteras de 640 × 320. En Y 1024 van los dos árboles, arbusto, seta y segundo arbusto. Mantener libre la celda que ocupaba la roca con fondo en Y 0. Las dos filas nuevas son exclusivas del campo seco.
   - En Y 1344 se proyectan 선인장01 a 03 y 야자수01 a 02 para Morroc. En Y 1664 se proyectan 거대암석01 de Morroc, 나무03, 페이욘-나무01 y 나무07. La quinta celda queda libre.
   - Usar `scenery(col,file,size,row)` con celdas de 256 × 320. El índice de `plant` es 5 × fila + columna, desde cero en Y 1024. En [terrain.js](../terrain.js), el pie queda en (128, 232) salvo el ajuste horizontal de los cactus (121, 85 y 121). Las sombras van bajo el modelo. Colocar el pie sobre el centro de colisión. En el borde usar el mismo modelo sin crear obstáculos interiores.
   - Verificar `node recursos/riberas.cjs --verificar` desde la raíz. Abrir Ruta de las caravanas en el atlas con y sin colisiones. Verificar también las copas en Geffen y las arboledas de Payon. Los fondos ya impresos conservan su aspecto.
3. [buildLandscape](../landscape.js) trabaja en 3168 × 2484. El eje del tablero se extiende 240 unidades por lado desde el centro. Madera usa pendiente ±0,16 y semiancho útil 48. Piedra usa ±0,21 y 58. El signo refleja el modelo completo. Reservar el cauce recto a ambos lados del cruce y dejar los estribos sobre tierra. Las dos huellas de acceso se desvanecen antes de los riscos y no enlazan los destinos.
4. [paintSector](../terrain.js) conserva el perímetro de campo.webp en Prontera y el suelo GND regional en Payon y Geffen. [paintRivers](../rivers.js) compone huellas, agua, cortes de ribera, sombras, vegetación original y puente. En [game.js](../game.js), volver a dibujar la baranda frontal sobre los actores. Mantener el mismo eje y el mismo factor 7/6 en arte y colisión. El radar reutiliza el fondo.
5. En [catalog.js](../catalog.js) solo los tramos de esta tabla tienen `river`. La semilla de 32 bits se combina con `salt` para separar las variantes. Mantener el orden de las tiradas en Prontera, incluidos los cuatro huecos reservados entre 28 candidatos a árbol. Cada cruce deja 24 árboles, 12 destinos posibles y la llegada central despejada. La semilla reproduce el terreno. Las tiradas de combate y botín siguen su propia secuencia.

| Tramo | Perfil | Suelo y posición |
| --- | --- | --- |
| Puerta sur · prt_fild08 | salt 0, modelo variable | Pradera, este u oeste |
| Sendero de sauces · pay_fild02 | 0x70617902, piedra | Suelo boscoso, este u oeste |
| Bosque del héroe · gef_fild12 | 0x67656612, madera | Este para dejar libre el risco occidental |

## Convertir el relieve en límites de paso

- Para los catorce recortes de 44 × 36 baldosas, [terrenos.cjs](../recursos/terrenos.cjs) aplica las UV del GND 1.7 y toma las mismas coordenadas en el GAT a resolución doble. La mayor componente de tipos 0 y 3 debe ocupar al menos el 80 % del recorte. Ese porcentaje describe el original.
- Cruzar las superficies de talud visibles de la lista `ledge` con celdas GAT intransitables. Descartar grupos de menos de seis celdas y bloqueos sobre hierba plana asociados a objetos ausentes. Conservar transitables las pendientes suaves, los fósiles y las piedras decorativas pequeñas.
- En Mar de arena, interpolar las cuatro alturas GND de la roca `moc_맨땅04` y bloquear su parte elevada desde 1,5 unidades sobre el suelo local. En los tres pozos de Morroc, reservar el núcleo oscuro con radio de 3,6 celdas. Son excepciones locales al GAT. En Linde del bosque, las dos esquinas rocosas de payon.webp tienen franjas medidas sobre la propia imagen en el catálogo.
- Exportar cada franja como `[fila, inicio, fin exclusivo]`. Una celda mide 36 × 34,5 en el plano. [reliefTest](../terrain.js) impide colocar árboles dentro de los cortes. [createNavigation](../navigation.js) limita el movimiento, divide las cargas en pasos de hasta 10 y conserva la red conectada con la llegada. Los cofres, la cacería, los enemigos y el Warp requieren tierra accesible. El botín también admite el tablero.
- Para revisar otro recorte, cambiar su origen en `selections`, regenerar, comparar en el atlas con y sin **Ver colisiones** y revisar las excepciones locales. El rojo marca desniveles, el amarillo obstáculos y límites, el celeste agua y el blanco posibles destinos. Un contorno sobre hierba despejada o un paso cerrado exige revisar la máscara antes de aceptar el mapa.

## Comprobaciones sin partida

```powershell
node geografia.cjs
node navegador.cjs --atlas
node docs/indice.cjs --actualizar
node docs/indice.cjs
```

La prueba geométrica recorre los 16 tramos, valida 64 semillas por cruce y comprueba impactos, reubicaciones y rutas. El atlas permite cambiar de semilla conservando el tramo elegido. Añadir `--capturas --puentes` a la orden del navegador para inspeccionar los cuatro acercamientos o `--capturas --terrenos` para obtener los mapas y las dos vistas generales. La salida contiene JPEG en base64. El jugador evalúa persecución, retirada, visibilidad y ritmo en Clásico y Rush.
