# Ecos de Prontera · Manual de ingeniería

## Sprint 3 · Piloto de exploración en `arenas`

Puerta sur tiene un río y un único puente por aventura. Los accesos de tierra se pierden en la pradera. En el atlas, la semilla **2177** muestra el puente de madera de Geffen y la **42** el de piedra de Izlude. Ambos proceden de [modelos RSM locales](ASSETS.md#puerta-sur--sprint-3).

En Puerta sur, primer tramo de Campos de Prontera, el mapa cambia al iniciar una aventura y se mantiene estable durante la partida. Pulsa **Esc** para consultar la semilla. En el [atlas](recursos/tramos.html) ingrésala y pulsa **Ver** para reproducir el terreno o **Otro trazado** para explorar variantes. [Diseño](DISENO.md#mapas-y-presión) · [Pruebas del jugador](BACKLOG.md) · [Navegación](docs/MOTOR.md#movimiento-y-dibujo).

Desde la raíz de este repositorio, abre [index.html](index.html) para jugar. Para verificar solo la geometría y el atlas ejecuta `node geografia.cjs` y `node navegador.cjs --atlas`. En los comandos históricos, `Survivors/` representa la carpeta del repositorio. Omite ese prefijo si ya estás dentro.

## v0.1.0 · Archer y el regreso a Prontera

Primera versión etiquetada de la rama `arenas`. Conserva los mapas clásicos ampliados y el guardado local v2.

- El Gremio de Prontera ofrece los sellos de Bard → Clown y Dancer → Gypsy. Las dos ramas conservan sus propias armas, auras y trajes. [Cómo ascender y usar las actuaciones](DISENO.md).
- El Warp de entrada, cambio de tramo y regreso usa el efecto breve de teletransporte. Al volver a la plaza se reinicia Theme of Prontera.
- Incluye el HUD de ruta, el botín visible, los cambios de equipo en campo y las categorías de Kafra del sprint anterior.

Juego local para una persona en HTML, JavaScript clásico y Canvas 2D. Este es el punto de entrada técnico del proyecto. Hay cuatro rutas de dificultad creciente, con cuatro tramos cada una. Prontera, Payon, Morroc y Geffen se eligen en la plaza. Las ideas para el próximo sprint están [separadas de las reglas vigentes](docs/MANTENIMIENTO.md#trabajo-pendiente).

## Arranque en cinco minutos

1. Desde la carpeta **data**, abrir [Survivors/index.html](index.html) en un navegador moderno con Canvas 2D, Image.decode, Pointer Events, localStorage y audio MP3/WAV. Mantener las rutas relativas. Si el navegador bloquea el inicio de Theme of Prontera, hacer clic o pulsar una tecla para habilitar el sonido.
2. Un perfil nuevo tiene Warrior y el sello de Knight. El jugador puede ascender desde Job 15. En Prontera usar **P** para elegir personaje, **L** para cambiar gratis el sexo y el peinado, **O** para elegir la interfaz, **E** para abrir Kafra y su almacén, **J** para reclamar clases y sellos y **Enter** para preparar la aventura. Elegir zona, modo e iniciar. Mover con WASD, flechas o arrastre. El ataque es automático. Con R viajas al derrotar al minijefe. V abre el bestiario, **I** la mochila para cambiar de equipo incluso durante la aventura y T la sombrerería con gorros y alas en ciudad. **Esc** pausa en el campo.
3. Para trabajar en el código, usar Node 24 (verificado en 24.24.0). Los comandos del manual se ejecutan desde **data**, un directorio por encima de este README. Para jugar basta el navegador. No hay instalación npm, compilación, backend ni servicio de cuentas.
4. Ejecutar la verificación de abajo. Para probar cambios que toquen el guardado usar un perfil de navegador de prueba y leer [Datos](docs/DATOS.md#respaldo-y-recuperación) primero. El arranque puede reescribir el perfil.

```powershell
node Survivors/balance.cjs
node Survivors/evaluar.cjs
node Survivors/docs/indice.cjs
```

La suite de simulación y las partidas de prueba quedan a cargo del jugador. Para reproducir el bloqueo de los lobos en Payon o tocar el dibujo de mapas, ejecutar también `node Survivors/navegador.cjs`. Abre el HTML local en un perfil temporal de Edge o Chrome y prueba las cuatro rutas. Ver [alcance de la prueba](docs/MANTENIMIENTO.md#qué-se-está-probando).

## Dónde buscar

| Necesito… | Abrir primero |
| --- | --- |
| Encontrar una habilidad, enemigo, carta, icono, objeto o función concreta | [Índice generado con enlaces a las definiciones](docs/REFERENCIA.md) |
| Entender el arranque, la simulación, entradas, cámara, HUD, diálogos y audio | [Motor](docs/MOTOR.md) |
| Cambiar daño, niveles, elecciones, jefes, recorrido o recompensas | [Combate y progresión](docs/COMBATE.md) |
| Interpretar una partida guardada, migrar perfiles o corregir equipo, gacha y economía | [Datos y persistencia](docs/DATOS.md) |
| Añadir contenido, reproducir un fallo, probar y distribuir una versión | [Mantenimiento](docs/MANTENIMIENTO.md) |
| Entender qué experiencia busca el juego y sus referencias | [Diseño](DISENO.md) |
| Identificar archivos originales, formatos y material reutilizable | [Recursos](ASSETS.md) · [Visor local](recursos/index.html) |
| Revisar prioridades, pruebas de juego e historia de las decisiones | [Backlog](BACKLOG.md) · [Análisis histórico](PLAN.md) · [Propuesta original](propuestas/ECOS_DE_PRONTERA_FINAL.md) |

## Mapa del código

El HTML determina el orden real. Los scripts comparten identificadores globales y se llaman entre sí. Los nombres de la derecha sirven como términos de búsqueda exactos. El [directorio de funciones](docs/REFERENCIA.md#funciones) apunta a las líneas de código.

| Archivo | Responsabilidad y punto de modificación |
| --- | --- |
| [index.html](index.html) | Orden de scripts y estilos, lienzos, controles fijos y contenedor del diálogo. |
| [assets/frames.js](assets/frames.js), [assets/advanced.js](assets/advanced.js) | Rectángulos y secuencias de animación. Consumidos por sprite. |
| [catalog.js](catalog.js) | IDs estables y tablas compartidas. regions, modes, jobs, gates, signatures, draws, monsters, enemyBook, rewards, equipment, extraDrops, cardTable. |
| [elements.js](elements.js) | Tabla de daño por propiedad, afinidades de especies, cartas, armas y habilidades. |
| [adventure.js](adventure.js) | statsFor, costes de nivel, CL de familia, atributos iniciales, emptyProfile, loadProfile, mochila, consumos y rollLoot. |
| [equipment.js](equipment.js) | Amplía supplies, normaliza piezas, resuelve propietarios y bonificaciones, genera equipo, valida forja, venta y recetas. |
| [skills.js](skills.js) | Registro privado book, paths, elecciones, guardias, pasivas, rotación, campos y golpes diferidos. |
| [enemies.js](enemies.js) | spawn, movimiento, ataques, casteos y dibujo de peligros y enemigos. |
| [menus.js](menus.js) | Preparación, Kafra, guía, atributos, álbum, pausa, resultado, navegación y despacho onMenuClick. |
| [inventory.js](inventory.js) | Pestañas, catálogo, maniquí, drag and drop, sombrerería, herrería y conexión de la UI con la economía. |
| [progression.js](progression.js) | initRoster, mejoras permanentes, gacha, selección y ascensos de profesión. |
| [stylist.js](stylist.js) y [assets/salon.js](assets/salon.js) | Estilista, normalización del aspecto y atlas por sexo. El cuerpo, la cabeza y el arma se combinan en sprite de game.js. |
| [cities.js](cities.js) | Prontera, límites y obstáculos, distritos, habitantes y radar. [Cómo añadir otra ciudad](docs/MANTENIMIENTO.md#preparar-una-ciudad). |
| [town.js](town.js) | Servicios de la plaza, progreso de misiones (J), entregas y registro de Job. |
| [terrain.js](terrain.js), [assets/terrain.js](assets/terrain.js) | Fondo por sector a partir de [terrenos.cjs](recursos/terrenos.cjs) y terrain.png. |
| [landscape.js](landscape.js), [rivers.js](rivers.js), [navigation.js](navigation.js) | Trazado por semilla, dibujo, colisiones y rutas de Puerta sur. [Verificación geométrica](geografia.cjs). |
| [world.js](world.js) | itinerary, patrullas, control de densidad, crossMap, cofres, radar. |
| [playlist.js](playlist.js), [music.js](music.js) | Catálogo musical generado, reproductor radio, listas por escena y opciones del juego. |
| [effects.js](effects.js) | Representación de efectos especiales. Seguir también drawEffect y drawSkillEffects. |
| [drops.js](drops.js) | Separación de recompensa inmediata y botín físico, recogida, curación y potenciadores temporales. |
| [game.js](game.js) | Composición final. Estado global, guardado, inicio, entradas, reloj, daño, cámara, sprites y HUD. |
| [style.css](style.css) → [equipment.css](equipment.css) → [skills.css](skills.css) → [journey.css](journey.css) → [sprint.css](sprint.css) → [basic.css](basic.css) | Cascada de estilos. Localizar la regla ganadora en el inspector antes de modificar la base. |
| [tests.cjs](tests.cjs), [evaluar.cjs](evaluar.cjs) | Contexto aislado, pruebas por aserción y simulaciones de balance. |
| [indexar-bgm.cjs](indexar-bgm.cjs), [recursos/](recursos/) | Herramientas de producción de recursos, separadas del arranque. |
| [docs/indice.cjs](docs/indice.cjs) | Verifica o reconstruye solo el índice técnico. |

## Contratos que cruzan archivos

- **Una identidad por ámbito.** Familia base en `profile.selected`, profesión de esta aventura en `hero.job`. El aspecto se guarda en `profile.characters[family].look`. El equipo se identifica por copia (UID) y se describe por modelo (ID). Los IDs también se guardan y se usan en rutas de imagen.
- **Tres niveles.** Base (BL) y Job (JL) pertenecen a la aventura. Character Level (CL) pertenece a la familia y persiste. El CL que habilita equipo se fija al partir. [Reglas](docs/COMBATE.md#tres-progresiones).
- **Dos coordenadas de aventura.** `run.route` identifica la ruta de salida. `mapId` mantiene la región elegida. Cada región tiene cuatro sectores. `run.sector` es el índice dentro de la ruta. [Ver atlas](recursos/tramos.html).
- **Un reloj de simulación.** Los tiempos de combate están en segundos de juego. Un diálogo abierto detiene la simulación. La música tiene su propio reloj.
- **Un perfil local.** Las recompensas recogidas se guardan entre aventuras. El mundo en curso se descarta al recargar la página. No hay sincronización entre pestañas ni dispositivos.

## Mantener vigente el manual

Al cambiar una regla, actualizar el capítulo técnico y la [guía de diseño](DISENO.md) si afecta al jugador. Al mover símbolos o tablas, ejecutar `node Survivors/docs/indice.cjs --actualizar` y repetir el comando sin argumentos. El generador revisa el contenido que presenta. La lógica dentro de funciones, los procedimientos, los diagramas y las pruebas manuales requieren revisión humana. La implementación que carga index.html y las pruebas reproducibles tienen prioridad ante discrepancias con documentos históricos.
