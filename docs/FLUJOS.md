# Procedimientos de desarrollo de Ecos de Prontera

Punto de entrada para una persona o una IA. **Trabajar en `data/Survivors`, rama `arenas`.** Empezar por una fila, localizar el ejemplo en [REFERENCIA.md](REFERENCIA.md) y abrir solo los archivos de ese procedimiento. [GUIA_IA.md](GUIA_IA.md) explica la responsabilidad y el orden de carga de cada módulo. [BACKLOG.md](../BACKLOG.md) distingue entregas y pendientes.

## Elegir el cambio

| Necesidad | Procedimiento y ejemplo real | Primera comprobación |
|---|---|---|
| Clase, rama o ascenso | [Profesiones](CONTENIDO.md#profesiones) · Acolyte → Monk → Champion | `node oficios.cjs` |
| Técnica, pasiva, combo, aura o proyectil | [Habilidades](CONTENIDO.md#habilidades) · `mo_finger` y `al_holylight` | `node docs/verificar-catalogo.cjs` |
| Icono, pose, animación, efecto o transparencia | [Sprites](CONTENIDO.md#sprites) · Holy Light y Asura | `node recursos/conjuros.cjs --verificar` |
| Arma, armadura, calidad, afijo o reserva | [Equipo](CONTENIDO.md#equipo) · `knife` | `node armory.cjs` |
| Sombrero, receta, refinado o ranura | [Taller](CONTENIDO.md#taller) · `lunacap` | `node sprint27.cjs` |
| Carta, rango, elemento o álbum | [Cartas](CONTENIDO.md#cartas) · `andre` | `node viajes.cjs` |
| Material, poción, alas o cofre | [Botín](CONTENIDO.md#botín) · `greenHerb` | `node sprint21.cjs` |
| Monstruo, IA o ataque | [Monstruos](CONTENIDO.md#monstruos) · `roda_frog` y `pupa` | `node piloto.cjs` |
| Guardián, MVP o invocación | [Jefes](CONTENIDO.md#jefes) · `mastering` y `king` | `node duelos26.cjs` |
| Preparar un escenario desde sus fuentes | [Mapas](MAPAS.md) · `iz_dun00` y `prt_fild08` | `node recursos/comprobar-mapas.cjs` |
| Región, pasaporte, dungeon, Tower o ciclos | [Rutas](SISTEMAS.md#rutas) · `journeys.izlude` | `node aventuras.cjs` |
| Dificultad, oleadas, DPS y EXP | [Director](SISTEMAS.md#director) · `objectiveBudget` | `node calibracion.cjs` |
| Evento, tienda de campo o rama | [Eventos](SISTEMAS.md#eventos) · `sacrifice` | `node sprint22.cjs` |
| Ciudad, NPC o servicio | [Ciudad](SISTEMAS.md#ciudad) · `smith` | `node navegador.cjs --plaza` |
| Encargo, requisito o recompensa | [Encargos](SISTEMAS.md#encargos) · `orderBook` | `node tests.cjs` |
| CL, Kafra, atributos o progreso de Job | [Progresión](SISTEMAS.md#progresión) · `freeCL` | `node experiencia.cjs` |
| Perfil, migración, cuenta o conflicto | [Guardados](SISTEMAS.md#guardados) · `bankedProfile` | `node navegador.cjs --cuentas` |
| Efectos sonoros o BGM | [Audio](SISTEMAS.md#audio) · `mon_finger` | Comparar con y sin el canal activo |
| HUD, menú, controles o móvil | [Interfaz](SISTEMAS.md#interfaz) · Puerta sur | `node navegador.cjs --aventuras` |
| Caídas de cuadros, RAM o cachés | [Rendimiento](SISTEMAS.md#rendimiento) · veneno de Payon | `node navegador.cjs --rendimiento` |
| Módulo, revisión y entrega | [Cierre](#cierre) · `docs/indice.cjs` | `node docs/indice.cjs` |

## Antes de editar

1. Ejecutar `git status -sb` y revisar la lista de archivos existentes, incluidos los que todavía no sigue Git. Una copia vecina del proyecto puede pertenecer a otro sprint. No deshacer cambios ajenos ni copiar entre ramas por suposición.
2. Acordar el resultado observable, dos casos límite y qué quedará fuera. Elegir una entidad parecida. Buscar su ID en las definiciones, ejecución, dibujo, guardados y pruebas. Separar el cambio de arte del de reglas para poder compararlos.
3. Ejecutar la prueba de referencia de la fila elegida. Reproducir el fallo primero si es un arreglo. Registrar semilla, mapa, nivel y equipo. Usar invitado y perfiles de prueba. Los scripts `.cjs` se ejecutan desde la carpeta del juego con Node 24.
4. Editar la fuente en UTF-8. Las hojas y las tablas de coordenadas se generan juntas. Comprobar versiones y dependencias antes de sobrescribir recursos. Si un artista o un usuario cambió una imagen generada, conservar la diferencia y resolverla en la fuente primero.

## Exportadores

Los archivos originales de este equipo se leen desde `../sprite`, `../texture`, `../model`, `../wav` y los mapas de `../`. El navegador usa `assets/`, no los archivos brutos. Para cada grupo probar primero `--verificar`. Al añadir material nuevo es normal que detecte un archivo ausente o una diferencia. Revisar el motivo, generar el grupo sin esa opción y repetir la verificación.

| Orden de ejemplo | Recurso | Cuidado |
|---|---|---|
| `node recursos/profesiones.cjs --tecnicas --verificar` | Iconos de `professionIcons` | Las técnicas clásicas pueden tener otro origen |
| `node recursos/profesiones.cjs --salon --verificar` | Cuerpos, cabellos, páginas de salón y dos sonidos | Comprobar referencias entre páginas |
| `node recursos/profesiones.cjs --taller --verificar` | Accesorios, capas y poses | Verificar varias orientaciones |
| `node recursos/profesiones.cjs --viaje --verificar` | Objetos recogibles y álbumes | No altera probabilidades |
| `node recursos/profesiones.cjs --expedicion --verificar` | Visitantes, ramas y Butterfly Wing | Comprobar la muerte del visitante |
| `node recursos/profesiones.cjs --plaza --verificar` | Ciudad, iconos y caídas | Comprobar que la especie está en la hoja adecuada |
| `node recursos/profesiones.cjs --regiones --verificar` | Criaturas regionales | Revisar el ID y el alias del modelo |
| `node recursos/profesiones.cjs --morroc --verificar` | Atlas del desierto | No cargarlo en todos los campos |
| `node recursos/profesiones.cjs --geffen --verificar` | Atlas de Geffen | Exportar PNG y JS juntos |
| `node recursos/profesiones.cjs --hielo --verificar` | Congelación | Revisar ancla y desaparición |
| `node recursos/profesiones.cjs --piel --verificar` | Interfaz clásica | Revisar tamaño y contraste |
| `node recursos/profesiones.cjs --portada --verificar` | Pantallas de carga, sonidos y efectos | No confundir con la portada web del repositorio |
| `node recursos/conjuros.cjs --verificar` | Atlas de hechizos y sonidos | Conservar los índices de las celdas anteriores |
| `node recursos/riberas.cjs --verificar` | Puentes, vegetación y agua procedurales | No usar como segunda decoración en el GAT original |
| `node recursos/terrenos.cjs --verificar` | Recortes de los campos clásicos | El área se define en `selections` |
| `node recursos/pisos.cjs --revisar iz_dun00` | Dependencias completas y anclas | Ver [preparación por etapas](MAPAS.md) antes de generar |

Usar un solo grupo de `profesiones.cjs` por ejecución. Varios modos terminan al completar la primera rama. El visor en [recursos/index.html](../recursos/index.html) es para inspección. `node recursos/indexar.cjs` reescribe miniaturas y su índice. `node recursos/habilidades.cjs` inventaría candidatos de una propuesta antigua. Para el juego efectivo usar `require('./tests.cjs').lab` y el catálogo vigente.

## Cierre

1. Si se agrega un módulo raíz, revisar `index.html`, el orden de scripts clásicos, las dependencias y `docs/guia.cjs`. `tests.cjs` lee los scripts con `defer` del HTML. Los lectores de recursos y las utilidades de diagnóstico se quedan fuera del navegador del jugador.
2. Ejecutar la prueba de la fila, una prueba del sistema vecino y `node tests.cjs`. Para interfaz y rendimiento usar [navegador.cjs](../navegador.cjs) con Edge o Chrome y un perfil temporal. Si hace falta, `BROWSER_EXE` indica la ruta del ejecutable. Una prueba de navegador sin capturas no requiere publicar. Separar el resultado automatizado de la valoración humana.
3. Actualizar este índice y la receta vinculada en el mismo cambio que modifica un procedimiento. Añadir ejemplos que existan en disco. Ajustar [ASSETS.md](../ASSETS.md), [DISENO.md](../DISENO.md) y [BACKLOG.md](../BACKLOG.md) cuando cambien los recursos, reglas o estado. Renovar el catálogo manual si cambian líneas de habilidades.
4. Ejecutar en orden los controles siguientes.

```powershell
node docs/verificar-catalogo.cjs
node docs/indice.cjs --actualizar
node docs/indice.cjs
git diff --check
git status -sb
```

5. El índice automático comprueba enlaces y rutas locales de estos procedimientos. No valida el sentido del texto ni sustituye la prueba de juego. Revisar los archivos nuevos junto a los cambios de código. Un archivo sin seguimiento no viaja con un commit si no se incluye expresamente.
6. Si la entrega requiere publicar, confirmar la autorización vigente para `main`, revisar los recursos redistribuibles, comparar el cambio completo desde producción y comprobar compatibilidad de la nube. Anotar la revisión recuperable y preparar notas por categoría. Probar la página publicada y el arranque con caché anterior. Para revertir, restaurar código y atlas de la misma revisión sin borrar perfiles. Una migración de datos requiere su propio plan de reversión.

## Trabajo futuro

Estos son puntos de partida, no sistemas implementados.

- **Nueva ciudad**. Extraer configuración de `townMap`, crear una segunda instancia con una sola calle y un NPC, comprobar la ida y el regreso con guardados antiguos y después trasladar servicios.
- **Nueva regla de victoria**. Crear una aventura de prueba aislada, fijar victoria, pérdida y extracción, verificar una única liquidación y después conectar monstruos y recompensas.
- **Árbol de CL**. Separar definición, inversión, coste de devolución y presentación. Probar la migración dos veces con la misma cuenta sintética antes de tocar compras reales.
- **Ranking y cooperativo**. Definir autoridad de la partida, identificador de sesión, elegibilidad, versión de reglas, reconexión y validación de resultados. La presencia de cuentas por sí sola no verifica una victoria. Usar un proyecto de prueba aislado antes de conectar el cliente público.
