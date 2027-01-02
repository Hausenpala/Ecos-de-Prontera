# Guía de mantenimiento para IA

Raíz de trabajo **data/Survivors**. Comprobar la rama con `git status -sb`. La rama de desarrollo es arenas. Respetar cambios locales y dejar main intacta salvo autorización.

[Procedimientos por tarea](FLUJOS.md) · [Clases, objetos, sprites y combate](CONTENIDO.md) · [Escenarios](MAPAS.md) · [Sistemas](SISTEMAS.md)

1. Leer [BACKLOG](../BACKLOG.md) y [diseño](../DISENO.md) para distinguir propuestas de reglas aplicadas.
2. Abrir [index.html](../index.html). Los scripts clásicos comparten nombres y se cargan con defer en el orden indicado. Para una función o ID concreto buscar en [REFERENCIA](REFERENCIA.md), que enlaza a la línea de declaración. Ejemplo práctico con `rg -n "sampleDirector|directorPace" -g "*.js" -g "!*/**"`.
3. Editar el archivo fuente en UTF-8. Al añadir un módulo, registrarlo en el HTML, la VM de tests.cjs si corresponde y docs/guia.cjs. Comprobar primero la suite del área y después `node tests.cjs`.
4. Al cambiar balance ejecutar `node dps.cjs --actualizar` y `node experiencia.cjs`. Al tocar oficios comprobar `node docs/verificar-catalogo.cjs`. Regenerar ambos índices con `node docs/indice.cjs --actualizar` y comprobar con `node docs/indice.cjs`. Las páginas generadas se sobrescriben.

## Carpetas y fuentes

- [docs](MANTENIMIENTO.md) contiene procedimientos y diseño técnico. [COMBATE](COMBATE.md), [DPS](DPS.md), [DATOS](DATOS.md) y [CUENTAS](CUENTAS.md) cubren las reglas transversales. Los documentos por sprint son históricos.
- [ASSETS.md](../ASSETS.md) identifica los originales. assets/ contiene hojas, audio y metadatos. Usar los exportadores de recursos/ y el [visor](../recursos/index.html). BGM/ contiene música. No editar coordenadas generadas a mano.
- supabase/ separa migraciones SQL, funciones de servidor y pruebas. vendor/ contiene dependencias. No desplegar cambios para probar localmente.
- propuestas/, luafiles514/, skill.cpp y battle.cpp son referencias externas al bucle de ejecución.

## Bucle, entrada y sonido

| Fuente | Carga | Responsabilidad |
|---|---:|---|
| [game.js](../game.js) | 62 | Inicio, movimiento, daño y aplicación de EXP. El orquestador decide el avance. Seguir update y damageMob antes de tocar efectos. |
| [controls.js](../controls.js) | 24 | Teclas y reasignación. Registrar la acción y respetar diálogos y foco. |
| [bars.js](../bars.js) | 53 | Posición de barras y zonas de HUD. Medir en móvil y escritorio. |
| [menus.js](../menus.js) | 38 | Paneles, mapa de Ur, bestiario, pausa y resumen. Seguir data-* hasta el manejador. |
| [music.js](../music.js) | 55 | Selección y reproducción de BGM. Comprobar transiciones y silencio. |
| [playlist.js](../playlist.js) | 54 | Lista de reproducción. Regenerar mediante indexar-bgm.cjs. |
| [ambience.js](../ambience.js) | 56 | Sonido ambiental. Conservar el reloj separado del azar de combate. |

## Mundo y encuentros

| Fuente | Carga | Responsabilidad |
|---|---:|---|
| [catalog.js](../catalog.js) | 12 | Tablas compartidas. Editar modes, routeFloors, pressure y challenges antes de cambiar fórmulas. |
| [orchestrator.js](../orchestrator.js) | 26 | journeys, itinerario por semilla, relojes, pisos, ciclos, condiciones de victoria y extracción. Probar aventuras.cjs. |
| [director.js](../director.js) | 27 | Presión y respiración, intensidad de oleadas, presupuesto de ataques y EXP. Contrastar calibracion.cjs y experiencia.cjs. |
| [world.js](../world.js) | 46 | loadSector, fieldWaves, portales, radar, objetivos y mapa ampliado. Para escenarios leer MAPAS.md, comprobar recursos/pisos.cjs --revisar y probar recursos/comprobar-mapas.cjs. |
| [oleadas.js](../oleadas.js) | 34 | Peso de cada especie y rotación por banda. Conservar totales por población. |
| [expedition.js](../expedition.js) | 28 | Reloj de eventos, ofertas, aceptación, rutas de Migración y premios. Probar sprint21 y sprint22. |
| [ramas.js](../ramas.js) | 45 | Dead y Bloody Branch, visitantes, premios y cierre. Excluir el MVP activo. |
| [landscape.js](../landscape.js) | 15 | Generación por semilla. Mantener el mismo trazado en toda la partida. |
| [rivers.js](../rivers.js) | 14 | Ríos y puentes. Revisar con landscape y navigation. |
| [terrain.js](../terrain.js) | 16 | Pintado de terreno y relieve. Separar el dibujo de las colisiones. |
| [navigation.js](../navigation.js) | 17 | Rejilla, rutas y puntos transitables. Ejecutar geografia.cjs con todas las plantillas. |

## Combate

| Fuente | Carga | Responsabilidad |
|---|---:|---|
| [mob-data.js](../mob-data.js) | 11 | Datos base por especie. Contrastar con enemyBook y el identificador en catalog. |
| [enemies.js](../enemies.js) | 37 | spawn, daño enemigo, desplazamiento, ataques y avisos. Revisar rango de combate y fase. |
| [roles.js](../roles.js) | 35 | Perfiles y presupuesto de ataques de los enemigos comunes. |
| [patrones.js](../patrones.js) | 36 | Patrones especiales de oleada, anticipación y áreas activas. |
| [bosses.js](../bosses.js) | 33 | Estilos, habilidades, transiciones y movimiento de jefes. |
| [guardianes.js](../guardianes.js) | 32 | Fases reales, escoltas, saltos y geometría de zonas. |
| [combat.js](../combat.js) | 23 | Estados, veneno, órbitas y modificadores contra especies. |
| [elements.js](../elements.js) | 13 | Afinidades, grados y elementos de técnicas. Ejecutar sprint26.cjs. |
| [skills.js](../skills.js) | 31 | Registro book, paths, aprendizaje, prioridad, reserva de SP, casteos y campos. |
| [professions.js](../professions.js) | 29 | Registro externo de habilidades. Coordinar ID, requisitos, icono y especialidad. |
| [disciplines.js](../disciplines.js) | 30 | Ejecución de técnicas por profesión. Revisar before, factor, clergyScale y onImpact. |
| [effects.js](../effects.js) | 57 | Dibujo de efectos. Mantener fuera del cálculo de golpes y comprobar transparencia. |

## Personajes, ciudad y economía

| Fuente | Carga | Responsabilidad |
|---|---:|---|
| [adventure.js](../adventure.js) | 18 | Perfil inicial, statsFor, costes, characterLevel y tiradas de botín. |
| [progression.js](../progression.js) | 40 | Rangos Kafra por familia, precios, migración, progresión de Job y sorteos. |
| [profiles.js](../profiles.js) | 60 | Validación al restaurar perfiles. Comprobar compatibilidad con guardados anteriores. |
| [accounts.js](../accounts.js) | 61 | Acceso, sesión, sincronización, conflictos y notas de versión. Usar datos sintéticos. |
| [online-config.js](../online-config.js) | 59 | Configuración pública del cliente. Nunca incluir claves privadas. |
| [town.js](../town.js) | 44 | Servicios de NPC, encargos y requisitos de ascenso. |
| [cities.js](../cities.js) | 42 | Distritos, calles, movimiento y radar de ciudad. |
| [streets.js](../streets.js) | 43 | Rutas a pie en ciudad y acercamiento al pulsar. |
| [stylist.js](../stylist.js) | 41 | Apariencia, peluquería y composición del personaje. |
| [journal.js](../journal.js) | 47 | Encargos, progreso y cobro. Verificar que una recompensa se cobre una sola vez. |
| [midgard.js](../midgard.js) | 48 | Pasaporte, victoria válida, álbumes y archivo. |
| [inventory.js](../inventory.js) | 39 | Mochila, Kafra, venta, filtros y orden. Reutilizar las reglas de compatibilidad. |
| [equipment.js](../equipment.js) | 19 | Equipar, reservar por Job, fabricar, refinar y sumar atributos de equipo. |
| [armory.js](../armory.js) | 50 | Familias compatibles, tipos de armas, alcance y demora. |
| [relics.js](../relics.js) | 49 | Calidades, afijos y bonificación de esquivas. Ajustar makePrize y cashMarks. |
| [gear-effects.js](../gear-effects.js) | 51 | Disparadores de rasgos, daño diferido y límites por tiempo. |
| [cards.js](../cards.js) | 21 | Colección, niveles y asignación de cartas. |
| [drops.js](../drops.js) | 58 | Recogida, cofres y entrega de botín. Probar muerte, extracción y victoria. |
| [provisions.js](../provisions.js) | 52 | Consumibles temporales, alas y efecto de objetos en campo. |

## Estilos

| Fuente | Carga | Responsabilidad |
|---|---:|---|
| [style.css](../style.css) | — | Estilo común |
| [accounts.css](../accounts.css) | — | Acceso y cuenta |
| [bars.css](../bars.css) | — | Barras |
| [basic.css](../basic.css) | — | Información básica |
| [equipment.css](../equipment.css) | — | Equipo e inventario |
| [journal.css](../journal.css) | — | Encargos |
| [journey.css](../journey.css) | — | Aventura y selección |
| [skills.css](../skills.css) | — | Técnicas y reservas |
| [sprint.css](../sprint.css) | — | Paneles de progreso |
| [square.css](../square.css) | — | Ciudad |
| [travel.css](../travel.css) | — | Mapa y viajes |

## Herramientas locales

| Fuente | Carga | Responsabilidad |
|---|---:|---|
| [acolyte.cjs](../acolyte.cjs) | — | Acolyte, Monk, Priest |
| [armory.cjs](../armory.cjs) | — | Armas |
| [aventuras-ui.cjs](../aventuras-ui.cjs) | — | Pruebas de objetivos, Sacrificio, ciclos y liquidación. --aventuras en navegador.cjs para verificar la interfaz y el lobo. · navegador |
| [aventuras.cjs](../aventuras.cjs) | — | Pruebas de objetivos, Sacrificio, ciclos y liquidación. --aventuras en navegador.cjs para verificar la interfaz y el lobo. |
| [balance.cjs](../balance.cjs) | — | Tablas y atlas |
| [calibracion.cjs](../calibracion.cjs) | — | Matriz de bajas por región, familia, Wisdom y ritmo. No simula daño. |
| [curva.cjs](../curva.cjs) | — | Simula el Job de Archer en Difícil en cada región, con dos ritmos y sin invertir atributos. |
| [densidad.cjs](../densidad.cjs) | — | Población y movimiento |
| [dps.cjs](../dps.cjs) | — | Rotaciones, MVP y experimento CL |
| [duelos26.cjs](../duelos26.cjs) | — | Afinidad elemental |
| [economia.cjs](../economia.cjs) | — | Botín y costes |
| [evaluar.cjs](../evaluar.cjs) | — | Evaluación histórica |
| [experiencia.cjs](../experiencia.cjs) | — | Curva Base y Job |
| [geografia.cjs](../geografia.cjs) | — | Ríos y colisiones |
| [indexar-bgm.cjs](../indexar-bgm.cjs) | — | Generador de lista musical |
| [navegador.cjs](../navegador.cjs) | — | Pruebas visuales bajo petición |
| [oficios.cjs](../oficios.cjs) | — | Barrido de técnicas |
| [patrullas.cjs](../patrullas.cjs) | — | Densidad al avanzar, campamentos y huecos con y sin bajas en cuatro mapas. |
| [perfil25.cjs](../perfil25.cjs) | — | Perfil de rendimiento |
| [piloto.cjs](../piloto.cjs) | — | IA, guardianes y ramas |
| [rendimiento.cjs](../rendimiento.cjs) | — | Medición de cuadros |
| [sprint21.cjs](../sprint21.cjs) | — | Extracción y eventos |
| [sprint22-ui.cjs](../sprint22-ui.cjs) | — | Oleadas y migración · navegador |
| [sprint22.cjs](../sprint22.cjs) | — | Oleadas y migración |
| [sprint24.cjs](../sprint24.cjs) | — | Dificultades |
| [sprint25.cjs](../sprint25.cjs) | — | Rendimiento |
| [sprint26-ui.cjs](../sprint26-ui.cjs) | — | Elementos y Job · navegador |
| [sprint26.cjs](../sprint26.cjs) | — | Elementos y Job |
| [sprint27-ui.cjs](../sprint27-ui.cjs) | — | Equipo y oficios · navegador |
| [sprint27.cjs](../sprint27.cjs) | — | Equipo y oficios |
| [tests.cjs](../tests.cjs) | — | VM compartida y regresión general |
| [viajes.cjs](../viajes.cjs) | — | Pasaporte, recompensas y afijos |

## Exportadores y utilidades por carpeta

- recursos/ · [capas.cjs](../recursos/capas.cjs), [cartas.cjs](../recursos/cartas.cjs), [comprobar-mapas.cjs](../recursos/comprobar-mapas.cjs), [conjuros.cjs](../recursos/conjuros.cjs), [escena.cjs](../recursos/escena.cjs), [exportar.cjs](../recursos/exportar.cjs), [habilidades.cjs](../recursos/habilidades.cjs), [indexar.cjs](../recursos/indexar.cjs), [morroc.cjs](../recursos/morroc.cjs), [pisos.cjs](../recursos/pisos.cjs), [plaza.cjs](../recursos/plaza.cjs), [png.cjs](../recursos/png.cjs), [profesiones.cjs](../recursos/profesiones.cjs), [proyeccion.cjs](../recursos/proyeccion.cjs), [riberas.cjs](../recursos/riberas.cjs), [salon.cjs](../recursos/salon.cjs), [terrenos.cjs](../recursos/terrenos.cjs), [trazado.cjs](../recursos/trazado.cjs)
- docs/ · [guia.cjs](../docs/guia.cjs), [indice.cjs](../docs/indice.cjs), [verificar-catalogo.cjs](../docs/verificar-catalogo.cjs), [verificar-flujos.cjs](../docs/verificar-flujos.cjs)
- supabase/ · [navegador.cjs](../supabase/navegador.cjs), [pruebas.cjs](../supabase/pruebas.cjs), [temporada.cjs](../supabase/temporada.cjs)
