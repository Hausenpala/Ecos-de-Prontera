# Procedimientos de sistemas

[Índice](FLUJOS.md) · [Contenido](CONTENIDO.md) · [Mapas](MAPAS.md)

## Rutas

1. Elegir entre un suelo adicional, una nueva aventura con anfitrión y una región que altera la progresión. Usar `prt_fild08` para el primer caso, `journeys.izlude` para el segundo y `regions.geffen` para el tercero.
2. Para una variante de campo conservar su ID regional, elegir el terreno al comenzar y fijarlo para el tramo. Si sustituye a un río, no pintar la capa procedural encima. Cambiar de un fondo por sectores a un lienzo exige descartar la hoja anterior. Revisar `loadSector`, `prepareFloor`, `enterSector` y el retorno de `enterVault`.
3. Para una aventura con anfitrión definir `journeys` en [orchestrator.js](../orchestrator.js), `need`, `maps`, `objective` y un identificador de récord propio. Resolver las hojas de todas las especies en `travelSheets`. Implementar el criterio de final en `objectiveTick` o `tickAdventure`, y vincularlo a una única ejecución de `resolveBoss`. Probar `objectiveText`, `goalMarkers`, radar, Tab, viaje, resumen y extracción.
4. Para una región de pasaporte revisar [midgard.js](../midgard.js), `routes`, `routeOpen`, `initPassport`, sorteos de álbumes, archivo, última elección y sellos. Hay límites literales de cuatro victorias. Buscar `rg -n 'wins.{0,8}4|stamps.length|routes.length|routeFloors' -g '*.js' -g '!assets/**'`. Resolver las cuentas que ya terminaron Geffen antes de ampliar el límite.
5. Completar `regions`, `fieldWavesByRoute`, banda de EXP, especie, botín, BGM, vista del destino y desbloqueo. Probar la rama nueva con todas las anteriores cerradas y después abiertas. No usar `wins` como contador de jefes opcionales o pisos de Tower.

**Cierre**. `node viajes.cjs`, `node aventuras.cjs`, `node geografia.cjs` y `node navegador.cjs --aventuras`. En regiones nuevas añadir al menos un caso para el jugador que termina el antiguo último mapa.

## Director

Para ajustar los encuentros al correr, revisar `fieldFront` en director.js y `frontier` en navigation.js. Usan la cola de navegación compartida. Mantener el filtro `distantCommon` de enemies.js y ensayar giros, esquinas y pasillos al límite de población. Para el final revisar `openDuel` en orchestrator.js, `insideDuel`, `drawDuel` y `updateEscorts` en guardianes.js. Probar salto, carga, empuje, ala y liberación al vencer.

**Ejemplo**. Para un pico de enemigos resistentes comenzar en la composición de [oleadas.js](../oleadas.js). Para un problema general de ritmo empezar en `pressure` y `challenges` de [catalog.js](../catalog.js).

1. Fijar clase, familia, nivel, atributos, equipo, dificultad, modo, semilla y duración. Tomar una muestra de referencia antes de cambiar números. Registrar bajas, tiempo sin actividad, vida mínima, recursos, enemigos próximos y alivio después de cada pico.
2. Separar la amenaza de una especie, la composición de la banda, el ritmo temporal y la respuesta al jugador. [director.js](../director.js) usa `sampleDirector`, `directorPace`, `rhythm`, `threatLevel` y `objectiveBudget`. El orquestador decide cuándo se cierra el piso. Revisar `refreshThreat` y `fieldWaves` en [world.js](../world.js).
3. Cambiar una familia de valores por iteración. Para una mazmorra validar pasillos, distancia caminable y cantidad realmente alcanzable antes de tocar HP. Para un área abierta revisar reposición y densidad visible. Evitar escalar dos veces por dificultad en el director y en `spawn`.
4. Probar cada modo con perfiles quietos y móviles. `node calibracion.cjs` usa bajas sintéticas. `node calibracion.cjs --combate` y `node calibracion.cjs --combate --equipado` simulan combate. `node experiencia.cjs` mide progresión. `node densidad.cjs --combate` ayuda a separar cantidad de enemigos y tiempo de cálculo. Las simulaciones de campos no validan una mazmorra por sí solas.
5. Comparar con [DPS](DPS.md), `node dps.cjs` y `node duelos26.cjs`. Ver maestrías, SP, críticos, elemento y tiempo efectivo de ataque. Un objetivo quieto no mide esquiva, interrupciones ni decisiones del jugador. Actualizar `node dps.cjs --actualizar` solo si cambió la referencia esperada. Guardar la comparación y el motivo del ajuste.

## Eventos

**Ejemplos**. Seguir `migration` para unidades con trayecto, `sacrifice` para una condición de muerte dentro del área y `shop` para una decisión económica.

1. Registrar oferta y riesgo en [expedition.js](../expedition.js). Revisar `offers`, `createOffer`, `eventClock`, `rollEvent` y `addEncounter`. Respetar el incremento de probabilidad entre apariciones, la ventana de cierre y el presupuesto del director. Los mapas por objetivo entran por `seedObjective` y no heredan automáticamente eventos de campo.
2. Elegir un lugar transitable mediante `siteForEvent`. Distinguir posición del evento, objetivo actual y flecha. Actualizar `eventTarget`, `visibleEvents`, `eventSignal` y `showFieldMap`. Verificar las cuatro esquinas, HUD estrecho y dos ofertas simultáneas.
3. Definir aceptación, pausa, cancelación y regreso en `acceptEvent`, `tickOffer`, `resolveEvent` y `closeEncounters`. Un traslado temporal tiene que guardar y restaurar navegación, capas, actores, botín y cámara. Revisar `enterVault` y `leaveVault`.
4. Usar `eventPrize` o el pago concreto de la acción. Marcar invocados y evitar premios por enemigos de relleno. Probar muerte del último objetivo en el instante límite y llegada del jefe durante una oferta. Una rama opcional usa [ramas.js](../ramas.js). El crédito por líder requiere su muerte.
5. Ejecutar `node sprint21.cjs`, `node sprint22.cjs` y `node aventuras.cjs`. Probar eventos largos en Clásico y Rush y comprobar que no resten tiempo indebidamente durante una pausa.

## Ciudad

1. Revisar [cities.js](../cities.js), `townMap` y la tabla de servicios. Para un NPC nuevo registrar ID, nombre, función, sprite, posición, icono y saludo. Elegir un punto con espacio de aproximación. Usar un ejemplo como `smith`.
2. Comprobar la ruta en [streets.js](../streets.js) y enlazar `serviceDialogs`, `canTalk`, `atService` y `speak` en [town.js](../town.js). Mantener las acciones sensibles condicionadas por presencia junto al NPC. No confiar solo en que el botón esté oculto.
3. Añadir panel y acción en [menus.js](../menus.js) y la hoja de estilo del área. Probar interacción a pie, clic desde lejos, cancelación de ruta, toque móvil, salida con Escape, tooltip y foco al cerrar. Para otra ciudad revisar también calles, distritos, radar, música, cámara y llegada. La plaza actual no garantiza soporte automático para varias ciudades.
4. Ejecutar `node tests.cjs` y `node navegador.cjs --plaza`. Comprobar que los servicios personales siguen accesibles durante una aventura y que los de ciudad no se abren allí por accidente.

## Encargos

1. Distinguir un sello permanente de profesión, un encargo rotativo y un resultado de aventura. Para sellos revisar `baseQuests` o `guildQuests` y `completeQuest`. Para encargos ver `orderSlots`, `orderBook`, `orderPrizes` y `orderText` en [journal.js](../journal.js).
2. Definir el suceso que acredita una unidad, el alcance de la cuenta o personaje y el límite. Usar `creditOrder` en el punto donde se confirma la acción. `journalZones` se deriva de regiones. Las mazmorras independientes requieren ampliar esa lista si se permite un pedido allí.
3. Revisar `initJournal`, `acceptOrder` y `settleOrder`. Validar progreso tras guardar y restaurar, vencimiento, requisito exacto, falta de materiales, doble clic, inventario lleno y recompensa única. Los pedidos deben decir qué entregar sin revelar automáticamente la ubicación.
4. Para otro tipo de recompensa probar primero una operación pequeña y reversible en un perfil sintético. Usar `node sprint21.cjs`, `node viajes.cjs` y `node tests.cjs`. Añadir pruebas específicas de la condición nueva.

## Progresión

1. Definir la escala. Nivel Base y Job pertenecen a la expedición. CL y sus puntos se conservan por familia. Ver `limits`, `statCost`, `startingStats`, `statsFor`, `gainCharacterXP`, `promotionOptions`, `freeCL` y `soulRank`.
2. Medir la curva en primera partida y con equipo. Probar alcanzar dos niveles en el mismo golpe, los topes, las ventanas de ascenso y un personaje sin rama abierta. Conservar el comportamiento especial de Novice.
3. Para alterar el coste de mejoras o añadir el árbol futuro, simular perfiles de CL bajo, máximo y anterior a la reforma. Mantener separados `clRanks` y las inversiones históricas. Calcular la devolución a partir de compras demostrables y registrar su aplicación para impedir pagos repetidos. Ver [plan pendiente](PROXIMO_SPRINT.md). La compensación no se ejecuta en estas pruebas.
4. Probar `node experiencia.cjs`, `node calibracion.cjs`, `node sprint26.cjs` y `node aventuras.cjs`. Documentar cualquier cambio en coste, nivel o atribución del recurso.

## Guardados

1. Definir dueño y duración del dato. Para un valor de expedición inicializar en `start`, `initSkills` o `beginExpedition` según corresponda. No persistir imágenes, rutas de navegación, actores ni referencias circulares.
2. Para un valor permanente revisar `emptyProfile`, `loadProfile` y `initRoster`. Actualizar [profiles.js](../profiles.js), `restoreProfile` y las normalizaciones pertinentes. Especificar valor ausente, límites, tipo, ID desconocido y versión futura. Probar dos restauraciones sucesivas. No reemplazar silenciosamente un archivo ilegible por una cuenta vacía.
3. Si el dato puede perderse, registrar el recibo en [expedition.js](../expedition.js). Seguir `receipt`, `bankedProfile`, `subtractRisk` y `settleRun`. Probar compra entre ciclos, derrota, abandono, extracción y cierre repetido. Preservar lo obtenido antes de la aventura. En campo un ciclo completado asegura lo recogido. En Tower subir de piso mantiene el riesgo.
4. Revisar `saveInventory`, `autosave`, `accounts.save`, `flush`, `checkpoint` y `logout`. En el navegador una recarga no reanuda el combate exacto. Comparar progreso local y nube, versión atrasada, escritura concurrente, pérdida de red y perfil invitado. No usar las cuentas reales para probar una migración.
5. Ejecutar `node tests.cjs`, `node aventuras.cjs` y `node navegador.cjs --cuentas`. Para SQL usar `node supabase/pruebas.cjs` con la dependencia descrita en [CUENTAS.md](CUENTAS.md). Es una prueba local distinta de aplicar migraciones. Si producción y desarrollo comparten nube, verificar el comportamiento del cliente instalado antes de escribir en un formato nuevo.

## Audio

1. Para un sonido puntual localizar la muestra local, su ID de juego, categoría y momento. Seguir `mon_finger` desde [conjuros.cjs](../recursos/conjuros.cjs) a `book.mo_finger.sound`. Para efectos de ciudad revisar `--plaza`. No disparar una muestra cada cuadro de dibujo.
2. Para música revisar `BGM/`, `playlist.js`, [music.js](../music.js), el campo `music` de cada región y `radio.environment`. `node indexar-bgm.cjs` reescribe la lista. Revisar el cambio y las referencias por número antes de aceptarlo.
3. Comprobar portada, gesto inicial del navegador, entrada en ciudad, campo, jefe, pausa, cambio de mapa, regreso y silencio por canal. Para entorno revisar [ambience.js](../ambience.js). Probar una ráfaga de 20 impactos y evitar duplicados por reinicio de animación o reapertura de menú.

## Interfaz

1. Seguir la acción desde `index.html` o el panel de `menus.js` hasta el manejador, el cambio de estado y el refresco. Para HUD revisar [bars.js](../bars.js), [controls.js](../controls.js), `updateHUD` y `updateSkillHUD`. Usar la hoja CSS del componente.
2. Verificar ratón, teclado y táctil, abrir/cerrar varias veces, tamaño mínimo y máximo, texto largo, panel sobre el mapa, manejo del foco y teclas al escribir. Un control alternable debe exponer su estado. Las acciones destructivas deben validar el estado en la operación.
3. Probar una barra llena, una notificación simultánea, un marcador en cada extremo y cambio de tamaño. Usar `node navegador.cjs --aventuras` y el caso del panel, por ejemplo `--equipo27` o `--cuentas`. Renovar muestras solo tras verificar qué muestran.

## Rendimiento

1. Registrar ruta, actor, equipo, estado, tamaño, aceleración, enemigos visibles y qué acción inicia o termina el tirón. Separar arranque frío de repetición. Evitar comparar una prueba con captura de cada cuadro y otra sin captura.
2. Aislar primero una única causa. Para el lobo de Payon fijar el veneno y comprobar la reutilización de la hoja en `aventuras.cjs`. Para mapas registrar sectores visibles, cambios de cámara, liberación de referencias y retorno a ciudad. Para oleadas medir cálculo y renderizado por separado.
3. Ejecutar `node navegador.cjs --rendimiento` y, en otra pasada, `node navegador.cjs --rendimiento --software`. Usar `node densidad.cjs --combate` para CPU y `node navegador.cjs --aventuras` para navegación y referencias. Comparar mediana, p95, intervalos largos y memoria con la misma ventana. La prueba del lobo no certifica todas las escenas.
4. Optimizar el origen medido. Reservar las hojas compactas para poses repetidas, reutilizar máscaras y evitar reconstruir superficies por enemigo. Si hay demasiados nodos inspeccionar la frecuencia del recorrido compartido antes de reducir precisión de colisiones. Revisar [mediciones previas](RENDIMIENTO.md).
