# Procedimientos de contenido

[Volver al índice](FLUJOS.md) · [Localizador de símbolos](REFERENCIA.md) · [Generar un escenario](MAPAS.md)

Abrir la carpeta `data/Survivors`. Buscar un ejemplo por su ID en todo el código antes de editarlo. Para filtrar las hojas generadas en PowerShell usar `rg -n 'mo_finger' -g '*.js' -g '!assets/**' -g '!recursos/**'`. Repetir con el ID en `recursos` cuando se trate de una imagen. Las tablas antiguas de los sprints describen la intención de su época. Comprobar siempre el registro cargado por `index.html`.

## Profesiones

**Ejemplo de una rama**. Acolyte → Monk → Champion. Buscar `monk`, `mo_triple` y `mo_spheres`. Para una familia completa partir de `acolyte`. Registrar por separado qué se desbloquea en la ciudad, qué se aprende en la aventura y qué se comparte por familia.

1. En [catalog.js](../catalog.js) revisar `jobs` y `newCareers`. Elegir un solo sitio de alta. En la segunda tabla el orden es ID, nombre, origen, alcance, intervalo, HP, SP, estilo y firma. Registrar el padre antes que sus hijos. La familia se hereda de `from`. Comprobar `baseJobs`, `heirs`, `lineage`, `signatures`, `limits` y `gates`. Un ID ya presente en partidas necesita migración si se renombra.
2. Declarar `baseQuests` para una familia nueva o `guildQuests` para una evolución. Ver [town.js](../town.js), `questState` y `completeQuest`. Probar con ingredientes repartidos entre mochila y Kafra, sin visitar la ciudad de origen del material. El mejor Job exigido por el encargo y la ventana de cambio durante el combate son reglas distintas.
3. Para una familia nueva revisar `defenseProfiles`, `starterWeapons`, `startingStats` e `initRoster`. Revisar acceso y reserva en [armory.js](../armory.js) y [equipment.js](../equipment.js). Equipar al menos una combinación capaz de usar la firma al partir. Verificar `clRanks` y la restauración de un perfil anterior.
4. Dar de alta las técnicas siguiendo el apartado siguiente. `grantSignature` entrega la firma gratis. Reutilizar las excepciones existentes solo si la rama las necesita. Monk también recibe esferas y Knight adapta la firma a la lanza. Si la clase introduce un recurso, definir gasto, recuperación, máximo, HUD y limpieza en transición, muerte y nueva aventura.
5. Para el cuerpo buscar ambos pares SPR/ACT en `../sprite/Main Hands` y registrar el nombre coreano en `bodies` de [profesiones.cjs](../recursos/profesiones.cjs). Revisar `costume` y [salon.cjs](../recursos/salon.cjs). Probar el atlas con `--salon`. Revisar también `--taller` si hay ropa o anclajes compartidos. Comprobar [stylist.js](../stylist.js), vista de equipo y carga en [game.js](../game.js).
6. Revisar [progression.js](../progression.js) y `promotionOptions`. Las etapas ordinarias alcanzan Job 20, 25 y 30 con ofertas al 15 y 20 y una última al 25 en segunda. Revisar `rollSkillRanks` y `dryDrafts` en `skills.js`. Novice y Super Novice llegan a 10 y 40. Ensayar aplazar, ganar otro nivel, volver a elegir y tener ramas bloqueadas.

**Cierre**. Ejecutar `node oficios.cjs`, `node sprint26.cjs`, `node sprint27.cjs`, `node docs/verificar-catalogo.cjs` y `node navegador.cjs --equipo27`. Probar ambos aspectos, caminar en ocho direcciones, recibir daño, atacar, cambiar de oficio y volver al pueblo. Si una prueba cuenta clases o técnicas, justificar primero la nueva cantidad y conservar los controles de cobertura.

## Habilidades

**Ejemplos**. `al_holylight` usa una definición directa. `mo_finger` usa el registro externo. `pr_magnus` sirve para un campo con impactos sucesivos. Decidir si el cambio afecta solo la presentación o también objetivo, daño, coste y ritmo.

1. Buscar ID interno, nombre mostrado y alias de RO en [catálogo de técnicas](CATALOGO_HABILIDADES.md), `skills.js`, `professions.js` y `disciplines.js`. Para consultar las definiciones efectivas sin abrir una cuenta usar `node -e "const {book,paths}=require('./tests.cjs').lab; console.log(paths.monk,book.mo_finger)"`. Si la técnica ya existe, ampliar su alcance mediante `share` o la ruta correspondiente. Evitar una segunda entrada para la traducción del mismo ataque.
2. En [skills.js](../skills.js) las técnicas clásicas definen la operación y el acceso en `paths`. En [professions.js](../professions.js) usar `professionCatalog` con el oficio correcto, el tipo de ataque, pasiva, apoyo o aura. En [disciplines.js](../disciplines.js) revisar la operación final, recursos y modificadores posteriores. Comprobar los rangos efectivos, pues hay ajustes después del registro.
3. Declarar requisitos alcanzables, máximo, coste, elemento, arma y selección de objetivo. Revisar `skillElements` en [elements.js](../elements.js), `weaponNeeded`, `targetFor`, `castTime`, `canSpendSP` y `release`. Probar automático, manual, SP escaso, prioridades 1–3, arma incorrecta, ausencia de objetivo y enemigo muy resistente.
4. Elegir la geometría antes de la animación. Para proyectiles que tardan en llegar, aplicar el golpe en el contacto. `fireSphere` y `spherePosition` muestran cómo compartir el punto de origen. Para áreas persistentes revisar `field` y `tickFields`. Para secuencias con retardo usar `later` y `tickStrikes`. Limpiar las acciones pendientes al cruzar el portal. El número de cuadros de una animación no debe decidir cuántas veces se cobra SP o se daña.
5. Conectar [recursos visuales](#sprites) y sonido. Verificar el tiempo de aparición, viaje, impacto, duración, desaparición y fallo. Si el cambio es gráfico comparar el DPS antes y después con la misma rotación, objetivo y equipo.
6. Añadir o actualizar la fila de [CATALOGO_HABILIDADES.md](CATALOGO_HABILIDADES.md) con enlace al ID en el archivo y línea correctos, iRO Wiki, PNG y rango real. Si al insertar líneas cambian otros enlaces, corregirlos también. `docs/indice.cjs` genera una referencia distinta y no reescribe este catálogo manual.

**Cierre**. `node docs/verificar-catalogo.cjs` comprueba registro, rutas, firmas y referencias. `node oficios.cjs` y `node acolyte.cjs` prueban ejecución. `node dps.cjs` contrasta rotaciones. Probar rango 1 y máximo contra un enemigo, un grupo y un jefe. Comprobar que la descripción en K refleja la acción efectiva.

## Sprites

**Ejemplo**. Finger Offensive usa el alias `mo_fingeroffensive` para el icono. El proyectil nace en la esfera de Monk, no en la imagen de otro ataque. Para Holy Light revisar `drawHolyLight` con fondo claro y oscuro. Para Asura revisar la secuencia de glifos y el audio de impacto.

1. Documentar ID, nombre alternativo, origen, URL de la habilidad y evidencia visual. Consultar [efectos locales](EFECTOS_RO.md) y [visor de recursos](../recursos/index.html). Buscar por código en `../luafiles514` y, si están presentes, en `skill.cpp` y `battle.cpp`. Contrastar la variante del juego con la descripción. Un nombre coincidente es un candidato.
2. Distinguir icono BMP de interfaz, cuerpo SPR con acciones ACT, texturas BMP/TGA de efectos, secuencia STR y audio WAV. Un archivo de icono no describe trayectoria ni sincronización. Conservar el nombre físico del cliente. `TextDecoder('euc-kr')` se usa para resolver el nombre lógico.
3. Registrar alias de icono en `professionIcons`. Si el icono se genera fuera de ese grupo, localizar el `icon` o `exportBitmap` que lo produce. Para efectos ver [conjuros.cjs](../recursos/conjuros.cjs) y [effects.js](../effects.js). Reutilizar la secuencia exacta o registrar una aproximación como pendiente. No dibujar reemplazos sobre la hoja generada.
4. Preparar capas y cuadros compactos. Comprobar recorte, ancla en los pies, giro, orientación, paleta y mezcla por textura. Un rectángulo negro exige revisar el canal alfa y el modo de mezcla de esa capa. No borrar todos los negros, se perderían contornos y sombras. Restaurar `globalAlpha` y `globalCompositeOperation` después de dibujar.
5. Generar el grupo necesario con [las órdenes del índice](FLUJOS.md#exportadores). Añadir la hoja y los metadatos a la misma carga. Los recursos regionales se solicitan bajo demanda. Evitar recortar una hoja entera cada cuadro. Enlazar `skillVisual`, `drawSpell` u otro camino ya existente y probar con decenas de actores. Para la pose de daño comprobar retorno a caminar sin congelar la animación.
6. Repetir con `--verificar`, comprobar diferencias de archivos y probar en Edge. Un PNG byte a byte correcto no certifica que el juego esté usando el cuadro o el instante correcto.

## Equipo

**Ejemplos**. Rastrear `knife` para un arma inicial, `lunacap` para un gorro de fabricación y `knuckle` para una categoría de arma.

1. En [catalog.js](../catalog.js) registrar un modelo en `equipment` con posición, nivel, estadísticas propias y tipo. Distinguir el ID de modelo del UID de la pieza obtenida. El UID lleva calidades, afijos, refinamiento y propietario. No reutilizarlo entre dos hallazgos.
2. En [armory.js](../armory.js) revisar `weaponProfiles`, `families`, `modelAccess`, `meleeProfiles` y `slotBudget`. Expresar compatibilidad por familia cuando sea general. En [equipment.js](../equipment.js) revisar `fitsJob`, `occupies`, `activeGear`, `pieceStats` y `gearModifiers`. Probar equipo de dos manos con escudo y accesorios de varias posiciones.
3. Elegir fuentes concretas en `rewards`, `extraDrops`, `drawGear` o `hatRecipes`. Probar con `rollEquipment` y `storeEquipment`. Un objeto solo en el catálogo puede ser imposible de conseguir. Conectar icono, vista equipada y filtro Usable en [inventory.js](../inventory.js).
4. Para calidad o afijos revisar [relics.js](../relics.js), `affixCatalog`, `newAffixes`, `makePrize` y [gear-effects.js](../gear-effects.js). Comparar dos copias del mismo modelo con diferente calidad y sin afijos. Separar el bono propio, refinado y disparadores. Probar límites de acumulación y evitar que un daño adicional vuelva a dispararse a sí mismo.
5. Verificar `prepareWeapon`, `protectedWeapon`, `sellGear`, `forge` y `breakWeapon`. Probar cambiar a una rama con equipo reservado, vender un duplicado, romper la última arma alternativa y volver a cargar. La pieza equipada no debe ocupar otra celda visual en la mochila.

**Cierre**. `node armory.cjs`, `node economia.cjs`, `node sprint27.cjs` y `node navegador.cjs --equipo27`. Si un bono no cambia, seguir la pieza desde su UID a `statsFor` antes de cambiar el texto de interfaz.

## Taller

1. Buscar `lunacap` en el catálogo y `hatRecipes`. Comprobar que los materiales existen en `supplies` y que al menos una fuente está disponible antes del premio. Para una meta de caza revisar `hatHunts` y `huntProgress`.
2. Resolver el icono y los SPR/ACT en [profesiones.cjs](../recursos/profesiones.cjs), rama `--taller`. Revisar el ajuste con pelo y traje de ambos aspectos, además de las vistas frontal, posterior y lateral. Un adorno visible en la espalda puede ocupar Mid o Low según `occupies`.
3. Seguir `craftHat`, `materialBalance` y `spendMaterials`. Probar una unidad menos, cantidad exacta repartida con Kafra, falta de Zeny, repetición y cancelación. Para nuevas acciones de forja revisar `smithCost` y `refineChance`.
4. Repetir `node recursos/profesiones.cjs --taller --verificar` y la batería de equipo. Si el atlas se llena, separar páginas y revisar consumidor y exportador juntos.

## Cartas

1. Usar `andre` para seguir la relación especie → `cardTable` → posición en [cards.js](../cards.js). Comprobar `cardPlaces` y `cardFits`. Si la carta imbuye elemento revisar `weaponCards` y `armorCards`.
2. Definir efecto base, crecimiento y comportamiento al máximo con `cardPowers`. Una carta por especie, rango máximo 100. Probar primera obtención, repetición y selección por otro personaje. Verificar `activeCard` sin ranura, tras abrirla y al reemplazar la pieza.
3. Ajustar `cardChance` en [adventure.js](../adventure.js) y los grupos de álbumes en [midgard.js](../midgard.js) solo cuando cambie la fuente. Verificar obtención directa, álbum normal, místico, propiedad y restauración. Probar `node viajes.cjs`, `node sprint26.cjs` y `node tests.cjs`.

## Botín

1. Decidir si el recurso es permanente, de campo o una moneda. Para material permanente revisar `supplies`, `rewards` y `recordMaterial`. Para `greenHerb` o alas revisar [provisions.js](../provisions.js), `fieldItems`, `takeFieldItem` y `wingLanding`. Verificar el icono real y su carga en `init`.
2. Seguir [drops.js](../drops.js) desde `collectLoot` o `scatterChest` hasta `takeDrop`. Los cofres dejan los objetos en el suelo. Un mensaje al abrir no cuenta como recogida. Definir expresamente si hay recuperación al viajar mediante `recoverDrops`.
3. Comprobar inventario lleno, curación al máximo, final de la expedición, extracción, derrota y compra durante un ciclo. Para cambios persistentes continuar en [guardados](SISTEMAS.md#guardados). Probar `node sprint21.cjs` y `node aventuras.cjs`. No convertir consumibles temporales en existencias permanentes al guardar.

## Monstruos

1. Rastrear `roda_frog` como atacante móvil y `pupa` como unidad estacionaria. Localizar recurso y secuencias de reposo, caminar, ataque, golpe y muerte. Identificar la hoja regional, el modelo y los alias. Revisar `visitorFrames` y [morroc.cjs](../recursos/morroc.cjs) antes de agregar otra hoja.
2. Reconciliar `monsters`, `enemyBook`, `rewards` y, si corresponde, `cardTable` en [catalog.js](../catalog.js) con [mob-data.js](../mob-data.js) y `mobElements`. Mantener separadas la referencia de la especie y las cifras adaptadas. Verificar HP, golpe, esquiva, velocidad, resistencia y grado elemental. Una especie sin fuente de datos identificada queda en revisión.
3. En [roles.js](../roles.js) configurar `fieldRoles`, movimiento, básico y especial. En [patrones.js](../patrones.js) y [enemies.js](../enemies.js) coordinar intención, anticipación, impacto, recuperación y muerte. Los básicos usan la pose. Para un proyectil revisar el origen y la colisión real. Las unidades fijas no deben impedir completar la cuota de una mazmorra.
4. Añadir la especie a [oleadas.js](../oleadas.js) con peso y banda. Comprobar `refreshThreat`, `spawn`, la ficha del bestiario y las hojas precargadas por ruta. Las invocaciones necesitan reglas explícitas para EXP, misiones y botín.
5. Ejecutar `node piloto.cjs`, `node balance.cjs`, `node duelos26.cjs` y `node densidad.cjs --combate`. Observar muerte, veneno, congelación, ataques simultáneos y movimiento en pasillos. Usar el lobo de Payon como referencia de reutilización de hojas.

## Jefes

1. Preparar la especie antes del encuentro. Para un guardián seguir `mastering` y para una fase de MVP seguir `king`. Verificar `bossStyles`, `bossArts`, `prepareBoss` y `chooseBossSkill` en [bosses.js](../bosses.js). Coordinar fases y escoltas con [guardianes.js](../guardianes.js).
2. Describir señal previa, instante de daño, área, inmunidades, periodo de recuperación y retirada del efecto. La geometría del aviso debe corresponder al daño efectivo. Probar caída del héroe, salto, desplazamiento, retirada y transición durante un ataque.
3. Dar de alta el jefe en el sorteo correcto. `rollBosses` para campos, `journeyTerrain` para rutas especiales y [ramas.js](../ramas.js) para encuentros opcionales. Verificar carga del modelo aunque la ruta anfitriona sea otra. Solo el jefe obligatorio avanza `resolveBoss`.
4. Probar semilla repetida, guardianes distintos, identidad oculta antes del encuentro, MVP final, doble notificación de muerte, aparición de un único portal y liquidación única. Ejecutar `node aventuras.cjs` y comparar supervivencia y DPS antes de tocar defensas.
