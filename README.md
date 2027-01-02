# Ecos de Prontera · Manual de ingeniería

[Procedimientos de desarrollo](docs/FLUJOS.md) · [Guía rápida para IA](docs/GUIA_IA.md) · [Índice de funciones](docs/REFERENCIA.md) · [Banco de DPS](docs/DPS.md)

## Aventuras en arenas

[Informe de la entrega y pruebas](docs/AVENTURAS.md). Ur abre la cueva de Payon, Byalan y la sala de gremio según el pasaporte. En campo, R abre el resumen o viaja por el portal. Tras el MVP, el botón Continuar abre un nuevo ciclo en la misma región.

Novice termina en Job 10 y los demás oficios en Job 20. Kafra asigna 2 puntos por CL desde CL 1 hasta CL 50 (100 puntos por familia). La [temporada 1](docs/CUENTAS.md#temporada-1) reinicia CL, mejoras y mapas. Las cuentas existentes reciben 2.000 fichas, 30 Oridecon y 30 Elunium.

Ur abre **Teletransporte** con terrenos del cliente. El Capitán Janssen lleva a la torre y Lumi reúne álbumes y cajas en el Bazar de la Fortuna. Byalan se abre tras Geffen y usa tres pisos de campo de 6 min o 4 en Rush. [Cómo preparar y probar escenarios](docs/MAPAS.md).

## Rutas de tres tramos

Clásico dura 3 × 5 min y Rush 3 × 3 min, más el combate con cada jefe. Cada región alterna dos terrenos centrales por semilla y sortea dos guardianes distintos y un MVP. El Merchant puede aparecer en II y III con una Yggdrasil Berry de consumo inmediato por 5.000 Zeny. En Migración, busca la banda en el radar e intercepta a tres viajeros.

Desde esta carpeta, `node docs/indice.cjs --actualizar` regenera las dos guías. `node docs/indice.cjs` detecta archivos sin clasificar e índices desactualizados. Para medir cambios de combate, `node dps.cjs --actualizar` reconstruye el informe sin abrir una partida.

## 27 · Armas compartidas y Sombrerería

Las fichas muestran las familias compatibles. Compara el alcance y el ritmo del arma, mueve una pieza desde Otros conjuntos y reservas o elige una rama para después del ascenso. Boya entrega materiales de taller. [Reglas, fuentes y pruebas](docs/SPRINT_27.md) · [Catálogo](docs/REFERENCIA.md#equipo).

## 26 · Oficios y elementos

Novice aprende Basic Skill automáticamente y cambia en Job 10 si tiene un sello. Super Novice reúne las seis primeras clases y puede pasar a Expanded en Job 40. Los ascensos ordinarios se ofrecen ahora en Job 15 y 20, y también en 25 durante la segunda profesión. [Cambios, pruebas y decisiones](docs/SPRINT_26.md).

## 25 · Rendimiento

Se reutilizan iconos, sombras y superficies del escenario. Las etiquetas del suelo buscan un espacio libre por filas. La cantidad de objetos y las reglas de extracción se mantienen. [Mediciones y pruebas](docs/RENDIMIENTO.md#sprint-25).

## 24 · Equipo, dificultad y habilidades

Elige **Fácil, Media o Difícil** junto al modo de aventura. Media conserva los récords anteriores. **Opciones → Música** permite elegir una lista o pausar solo la música. [Reglas, equipo y pruebas](docs/SPRINT_24.md).

## 22.2 · Infestación y boletín acumulado

Tras elegir cuenta o invitado verás las novedades. El apartado **Versiones 18.6–22.2** agrupa los seis sprints anteriores por categoría. Puedes volver a abrirlas desde **Opciones → Novedades**. El apodo de cuenta siempre es visible y puedes cambiarlo desde **Opciones → Cuenta y progreso**. Se revisan los cambios locales cada cinco segundos. **Salir del juego** y **Cerrar sesión** vuelven a la portada. En una aventura, salir equivale a abandonar. Para conservar el botín, extrae antes.

[Diseño de las rutas después de Geffen](docs/RUTAS_POST_GEFFEN.md) · Solo propuesta.

## Sprint 22 · Encuentros y exploración

[Reglas y pruebas](docs/SPRINT_22.md) · [Cuenta, invitado y sincronización](docs/CUENTAS.md) · [Iconos compartidos y efectos por revisar](docs/REFERENCIA.md#revisión-visual-de-habilidades)

Al abrir el juego elige una cuenta o entra como invitado local. **Menús** bajo Información básica despliega los accesos personales. **Tab** o el botón del radar abre el mapa del tramo y pausa la acción. **M** conserva su función de sonido. Los encuentros aparecen de forma gradual y puedes hacer varios hasta la llegada del jefe. La ayuda del Acolyte es automática al acercarte.

## Sprint 21 · Expediciones en arenas

[Reglas, controles y pruebas](docs/SPRINT_21.md). **T** compara los encuentros disponibles y permite aceptar uno al llegar. **X** extrae el botín con una Butterfly Wing o con el portal abierto tras un guardián. **R** conserva su función de avanzar o cerrar la victoria. Morir o abandonar arriesga una parte de lo recogido en la salida actual. El inventario anterior queda a salvo.

Arrastra las habilidades según la prioridad deseada o usa **K** para ordenarlas y fijar un mínimo de enemigos. **O** permite cambiar las teclas y el límite de cuadros. Las definitivas quedan pendientes.

## Sprint 20 · Combate y animación

[Decisiones y comprobaciones](docs/SPRINT_20.md). Una firma gratis al empezar y al ascender. En **K** puedes consultar la última recibida. En combate usa **1–9**, **Alt + 1–9** y **Mayús + 1–9** según la fila, o toca los iconos. El orden **Obtenido ↓** muestra primero las adquisiciones más recientes en mochila, Kafra y forja.

## Sprint 19 · Profesiones y habilidades

[Guía de las siete familias, controles y pruebas](docs/PROFESIONES.md). El Job Changer ofrece Acolyte y Merchant. En aventura, usa **clic derecho** sobre una automática o **K** para reservar SP. Puedes marcar hasta tres en orden de prioridad. Repite el gesto para liberar una. K también permite administrar dos auras y elegir homúnculo.

## Sprint 18.7 · Mochila y equipo

Pulsa una pieza en el panel del personaje para verla o retirarla. Las piezas equipadas salen de la cuadrícula. En la plaza, «Otros conjuntos y reservas» permite consultar las que usan otros personajes. [Distribución y cambios del sprint](docs/EQUIPAMIENTO.md).

## Sprint 18.6 · Equipamiento

Cada modelo tiene un rasgo. El símbolo ◆ distingue las piezas con afijo. La forja admite protección y la mochila separa las tres posiciones de cabeza. [Reglas, compatibilidad y pruebas](docs/EQUIPAMIENTO.md).

## Sprint 18.4c · Geffen

Kobold Leader abre la ruta. El segundo guardián es High Orc u Orc Hero. Orc Lord forma dos filas con un pasillo central. Cada arquero que derrotes antes del aviso elimina un círculo de la siguiente descarga de Cold Bolt.

## Sprint 18.4b · Morroc

Desert Wolf abre la ruta. En el segundo tramo puedes encontrar a Maya o, en la otra variante, a Ancient Mummy o Scorpion King. En la fase final de Phreeoni, sigue atacando durante Regeneración para interrumpirla.

## Sprint 18.4 · Payon

Vagabond Wolf abre la ruta, Choco o Cat O’ Nine Tail protegen el paso y Eddga cierra la región. En los saltos el círculo interior toca el borde al caer. [Encuentros y pendientes](docs/PLAN_COMBATE.md#184--regiones-y-recursos).

## Sprint 18.3 · Dead Branch

Acércate a la ★ morada y mantente allí un segundo. El objetivo y el tiempo restante aparecen arriba. Recoge el premio en el suelo. Solo las victorias contra líderes cuentan para Thief y Boya. [Encuentros y premios](docs/PLAN_COMBATE.md#183--dead-branch-y-objetivos).

## Sprint 18.2 · Guardianes de Prontera

Los golpes básicos de oleada se leen en la animación. Las habilidades especiales conservan sus avisos. En Prontera cada tramo sortea uno de dos guardianes. King Poring tiene una barra y tres fases. Durante la absorción, acércate a los Porings marcados con ◆ para que el autoataque los priorice. [Encuentros](docs/PLAN_COMBATE.md#182--prontera-completa).

## Sprint 18.1 · Oleadas en las cuatro regiones

Los 16 terrenos usan perfiles para las 28 especies comunes. Fabre rodea y ataca de frente. El salto de Lunatic es más rápido y deja una señal más tenue. Las nuevas apariciones cambian de proporción cada 30 s. [Diseño y comprobaciones](docs/PLAN_COMBATE.md#181--primer-tramo-de-prontera).

## Sprint 18 · Los caminos de Midgard en `arenas`

**La primera carga reinicia solo el acceso regional.** Conservas personajes, objetos, mejoras, misiones y récords. Vence al MVP de cada región para abrir el siguiente destino con todo el perfil.

Los consumibles se recogen en el mapa y duran solo esa aventura. Usa **Q** para la habilidad manual, **F** para gastar un ala recogida y **R** para el Warp. Tras vencer al último MVP puedes recorrer el mapa sin límite de tiempo. Pulsa **Ver resumen** o **R** cuando termines de recoger el botín. En **Mochila → Cartas** se abren los álbumes. [Reglas de viaje](DISENO.md#los-caminos-de-midgard) · [Tablas](docs/REFERENCIA.md#los-caminos-de-midgard) · [Pruebas del jugador](BACKLOG.md#sprint-18--regiones-clases-y-valor-del-botín).

## Sprint 17 · El diario del aventurero en `arenas`

Habla con **Boya → Búsquedas** para aceptar hasta tres encargos. Las **Misiones de personajes** avanzan aunque salgas sin encargos. Ur presenta los destinos sin adelantar los rivales. Abre el **Bestiario (V)** para consultar los materiales descubiertos y revisa al volver qué puedes reclamar. [Reglas](DISENO.md#búsquedas-y-descubrimientos) · [Configuración de encargos](docs/DATOS.md#diario-del-aventurero).

## Sprint 11 · Prontera en `arenas`

**Cuenta (U)** y **Personajes (P)** están en la barra personal. Pasa el cursor, usa Tab o mantén pulsado un icono para ver su función. También puedes hablar con **Boya · Job Changer** y elegir una clase desbloqueada arriba de las misiones. [Plan y pruebas pendientes](BACKLOG.md#próximos-sprints-de-arenas).

## Sprint 10 · Cuenta y progreso en `arenas`

En Prontera abre **Opciones → Cuenta y progreso**. Para cambiar de dispositivo puedes descargar una copia y abrirla en el otro navegador. Comprueba el resumen antes de importar. El perfil anterior se puede restaurar desde el mismo panel.

En **Opciones → Cuenta y progreso**, crea tu cuenta con usuario o correo y contraseña. El juego inicia la sesión y guarda tu perfil sin enviar correos. [Detalles y límites](docs/CUENTAS.md).

## Sprint 9 · Piloto de jefes y atributos en `arenas`

Elige ruta con Ur. El reloj indica cuánto falta para el jefe. Su identidad se revela al aparecer. La segunda barra cambia la forma de atacar. El botín y el Warp se conceden al ganar el combate.

Prontera prueba campos un 35 % más grandes por eje. Los básicos siguen el ritmo de ASPD al lanzar habilidades. Los enemigos comunes reaccionan más rápido si intentas atravesarlos.

☠ marca la amenaza (1–6). Las oleadas incorporan especies y refuerzan las anteriores. ◆ cuenta los tesoros que aparecen mientras exploras. ★ señala una rama opcional cuando aparece. El bestiario permite comparar los valores de combate con las [76 fichas de referencia](docs/REFERENCIA.md#fichas-de-referencia-de-ro).

**C** permite repartir hasta diez niveles por clic. Base concede puntos al subir cada nivel, con 1225 ganados hasta 99 y 48 iniciales. [Diseño](DISENO.md#atributos-experiencia-y-daño) · [Jefes](docs/COMBATE.md#piloto-de-prontera-y-payon) · [Pruebas del jugador](BACKLOG.md#sprint-9--jefes-y-música).

## Sprint 8 · Profesiones y combate en `arenas`

Novice llega a Job 10, Super Novice a 40, las etapas ordinarias a 20 y las terminales a 30. Cada nivel ganado aporta un punto. Novice lo invierte automáticamente en Basic Skill. **C** muestra el intervalo del ataque básico y **K** el de cada técnica, el coste de las auras y las reglas del hielo.

[Pruebas del jugador](BACKLOG.md#sprint-8--profesiones-y-ramas-de-evolución) · [Cálculos de combate](docs/COMBATE.md) · [Hielo del cliente](ASSETS.md#congelación)

## Sprint 7 · Balance regional y equipamiento en `arenas`

Habla con **Misty → Mejoras permanentes**. Las compras nuevas se aplican al personaje elegido y sus evoluciones. Los rangos antiguos pasan a cada familia. En **I → Todo** o **Equipo**, marca **Usable** para ver qué puedes equipar ahora. **Hollgrehenn → Ordenar** conserva la pieza seleccionada.

[Guía y pruebas del jugador](BACKLOG.md#sprint-7--balance-regional-y-equipamiento) · [Precios, cartas y botín regional](docs/ECONOMIA.md) · [Migración](docs/DATOS.md#desbloqueos-permanentes).

## Sprint 6 · Rendimiento en campo

El juego se ejecuta sin el medidor de fotogramas. Las [pruebas técnicas de rendimiento](docs/RENDIMIENTO.md) se hacen aparte con un perfil temporal.

## Sprint 5 · Cartas y encargos en `arenas`

Abre **I → Cartas**, elige una posición y selecciona una especie. Cada repetida mejora la misma carta. Hollgrehenn abre la ranura y Boya muestra cuánto falta para cada sello. [Reglas y migración](docs/DATOS.md#colección-de-cartas) · [Medición de entregas](docs/ECONOMIA.md) · [Pruebas del jugador](BACKLOG.md#sprint-5--misiones-y-economía-de-progresión).

## Sprint 4 · Prontera, interfaz y sonido en `arenas`

Abre [index.html](index.html). Para salir, busca a **Ur** al sur de la fuente, entre los estandartes. Pulsa sobre él para acercarte y vuelve a pulsar, usa **Hablar** o presiona **Espacio**. El resto de los servicios funciona igual. [Guía de la plaza](DISENO.md#plaza-de-prontera) · [Preparar otra ciudad](docs/MANTENIMIENTO.md#preparar-una-ciudad) · [Pruebas del jugador](BACKLOG.md#sprint-4--legibilidad-interfaz-y-sonido).

El indicador de Zeny y fichas de Kafra muestra el saldo en ciudad y las ganancias en campo. Consulta el detalle de lo recogido en pausa o en el resultado. **O** permite ajustar la apariencia y los tres volúmenes. Para verificar solo la interfaz y el dibujo, ejecuta `node navegador.cjs --plaza` desde la raíz del repositorio. Los recursos se verifican con `node recursos/profesiones.cjs --plaza --verificar` si tienes las fuentes locales.

## Sprint 3 · Exploración en `arenas`

Solo tres de los 16 terrenos tienen un río y un puente por aventura. **Puerta sur** alterna madera y piedra. **Sendero de sauces** usa piedra sobre el bosque de Payon. En **Bosque del héroe**, el puente de madera queda al este de los riscos de Geffen. Morroc conserva el desierto.

Pulsa **Esc** en uno de esos tramos para leer la semilla. Elige la región y el tramo en el [atlas](recursos/tramos.html), escribe la semilla y pulsa **Ver**. **Ver colisiones** muestra los desniveles bloqueados en rojo. En Puerta sur, 2177 da madera y 42 da piedra. [Cómo reconstruir la versión aprobada y sus variantes](docs/RIBERAS.md) · [Pruebas del jugador](BACKLOG.md) · [Diseño](DISENO.md#mapas-y-presión).

Desde la raíz de este repositorio, abre [index.html](index.html) para jugar. Para verificar solo la geometría y el atlas ejecuta `node geografia.cjs` y `node navegador.cjs --atlas`. En los comandos históricos, `Survivors/` representa la carpeta del repositorio. Omite ese prefijo si ya estás dentro.

## v0.1.0 · Archer y el regreso a Prontera

Primera versión etiquetada de la rama `arenas`. Conserva los mapas clásicos ampliados y el guardado local v2.

- Job Changer en Prontera ofrece los sellos de Bard → Clown y Dancer → Gypsy. Las dos ramas conservan sus propias armas, auras y trajes. [Cómo ascender y usar las actuaciones](DISENO.md).
- El Warp de entrada, cambio de tramo y regreso usa el efecto breve de teletransporte. Al volver a la plaza se reinicia Theme of Prontera.
- Incluye el HUD de ruta, el botín visible, los cambios de equipo en campo y las categorías de Kafra del sprint anterior.

Juego local para una persona en HTML, JavaScript clásico y Canvas 2D. Este es el punto de entrada técnico del proyecto. Hay cuatro rutas de dificultad creciente, con tres tramos cada una. Prontera, Payon, Morroc y Geffen se eligen en la plaza. Las ideas para el próximo sprint están [separadas de las reglas vigentes](docs/MANTENIMIENTO.md#trabajo-pendiente).

## Arranque en cinco minutos

1. Desde la carpeta **data**, abrir [Survivors/index.html](index.html) en un navegador moderno con Canvas 2D, Image.decode, Pointer Events, localStorage y audio MP3/WAV. Mantener las rutas relativas. Si el navegador bloquea el inicio de Theme of Prontera, hacer clic o pulsar una tecla para habilitar el sonido.
2. Un perfil nuevo tiene Warrior y el sello de Knight. En Prontera, **P** permite elegir personaje. Muévete con WASD, flechas o arrastre. En ciudad también puedes tocar el suelo. **C** abre atributos, **K** habilidades, **V** bestiario e **I** la mochila. Habla con Ur para elegir ruta y modo. El ataque es automático y puedes ascender desde Job 15 o en Job 10 con Novice. Tras vencer al minijefe, viaja con **R**. **Esc** pausa en campo.
3. Para trabajar en el código, usar Node 24 (verificado en 24.24.0). Los comandos del manual se ejecutan desde **data**, un directorio por encima de este README. Para jugar basta el navegador. El modo local funciona sin instalar paquetes. Las cuentas usan un servicio externo opcional.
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
| [cards.js](cards.js) | Colección, migración, niveles, asignación por familia y panel de cartas. |
| [skills.js](skills.js) | Registro privado book, paths, elecciones, guardias, pasivas, rotación, campos y golpes diferidos. |
| [enemies.js](enemies.js) | spawn, movimiento, ataques, casteos y dibujo de peligros y enemigos. |
| [menus.js](menus.js) | Preparación, Kafra, guía, atributos, álbum, pausa, resultado, navegación y despacho onMenuClick. |
| [inventory.js](inventory.js) | Pestañas, catálogo, maniquí, drag and drop, sombrerería, herrería y conexión de la UI con la economía. |
| [progression.js](progression.js) | initRoster, mejoras permanentes, gacha, selección y ascensos de profesión. |
| [stylist.js](stylist.js) y [assets/salon.js](assets/salon.js) | Estilista, normalización del aspecto y atlas por sexo. El cuerpo, la cabeza y el arma se combinan en sprite de game.js. |
| [cities.js](cities.js) | Prontera, límites y obstáculos, distritos, habitantes y radar. [Cómo añadir otra ciudad](docs/MANTENIMIENTO.md#preparar-una-ciudad). |
| [midgard.js](midgard.js), [relics.js](relics.js), [provisions.js](provisions.js), [travel.css](travel.css) | Pasaporte y álbumes, calidad y afijos, consumibles del campo y controles. Validar con `node viajes.cjs`. |
| [journal.js](journal.js), [journal.css](journal.css) | Encargos, premios, renovación, descubrimientos y presentación del diario. |
| [town.js](town.js), [streets.js](streets.js), [square.css](square.css) | Servicios, vecinos, recorridos, interfaz de la plaza, misiones y registro de Job. |
| [terrain.js](terrain.js), [assets/terrain.js](assets/terrain.js) | Fondo por sector a partir de [terrenos.cjs](recursos/terrenos.cjs) y terrain.png. |
| [landscape.js](landscape.js), [rivers.js](rivers.js), [navigation.js](navigation.js) | Trazado por semilla, dibujo, colisiones y rutas de los 16 terrenos. [Verificación geométrica](geografia.cjs). |
| [bosses.js](bosses.js) | Fases, patrones, movimiento, estados y geometrías de los jefes del piloto. |
| [world.js](world.js) | itinerary, patrullas, control de densidad, crossMap, cofres, radar. |
| [playlist.js](playlist.js), [music.js](music.js), [ambience.js](ambience.js) | Catálogo musical, reproductor, música por escena y fuentes ambientales. |
| [effects.js](effects.js) | Representación de efectos especiales. Seguir también drawEffect y drawSkillEffects. |
| [drops.js](drops.js) | Separación de recompensa inmediata y botín físico, recogida, curación y potenciadores temporales. |
| [profiles.js](profiles.js) y [accounts.js](accounts.js) | Validación, copia portátil, sesión, guardado de cuenta y presencia con apodo público. |
| [game.js](game.js) | Composición final. Estado global, guardado, inicio, entradas, reloj, daño, cámara, sprites y HUD. |
| [style.css](style.css) → [equipment.css](equipment.css) → [skills.css](skills.css) → [journey.css](journey.css) → [sprint.css](sprint.css) → [basic.css](basic.css) → [square.css](square.css) | Cascada de estilos. Localizar la regla ganadora en el inspector antes de modificar la base. |
| [tests.cjs](tests.cjs), [evaluar.cjs](evaluar.cjs) | Contexto aislado, pruebas por aserción y simulaciones de balance. |
| [indexar-bgm.cjs](indexar-bgm.cjs), [recursos/](recursos/) | Herramientas de producción de recursos, separadas del arranque. |
| [docs/indice.cjs](docs/indice.cjs) | Verifica o reconstruye solo el índice técnico. |

## Contratos que cruzan archivos

- **Una identidad por ámbito.** Familia base en `profile.selected`, profesión de esta aventura en `hero.job`. El aspecto se guarda en `profile.characters[family].look`. El equipo se identifica por copia (UID) y se describe por modelo (ID). Los IDs también se guardan y se usan en rutas de imagen.
- **Tres niveles.** Base (BL) y Job (JL) pertenecen a la aventura. Character Level (CL) pertenece a la familia y persiste. El CL que habilita equipo se fija al partir. [Reglas](docs/COMBATE.md#tres-progresiones).
- **Dos coordenadas de aventura.** `run.route` identifica la ruta de salida. `mapId` mantiene la región elegida. Cada región tiene cuatro plantillas de terreno para tres tramos. `run.sector` es el índice dentro de la ruta. [Ver atlas](recursos/tramos.html).
- **Un reloj de simulación.** Los tiempos de combate están en segundos de juego. Un diálogo abierto detiene la simulación. La música tiene su propio reloj.
- **Un perfil local.** Las recompensas recogidas se guardan entre aventuras. El mundo en curso se descarta al recargar la página. No hay sincronización entre pestañas ni dispositivos.

## Mantener vigente el manual

Al cambiar una regla, actualizar el capítulo técnico y la [guía de diseño](DISENO.md) si afecta al jugador. Al mover símbolos o tablas, ejecutar `node Survivors/docs/indice.cjs --actualizar` y repetir el comando sin argumentos. El generador revisa el contenido que presenta. La lógica dentro de funciones, los procedimientos, los diagramas y las pruebas manuales requieren revisión humana. La implementación que carga index.html y las pruebas reproducibles tienen prioridad ante discrepancias con documentos históricos.
