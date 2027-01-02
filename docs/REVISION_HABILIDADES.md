# Revisión de habilidades, equipo y encuentros

[Inventario de 321 técnicas](CATALOGO_HABILIDADES.md) · [Fuentes y animaciones](EFECTOS_RO.md) · [Propuestas del catálogo v2](PROPUESTAS_HABILIDADES.md) · [Backlog](../BACKLOG.md)

## Piloto local

Integrado en `Survivors/index.html` sobre `arenas`. La tabla de diagnóstico posterior conserva los datos **anteriores** al piloto. El [catálogo](CATALOGO_HABILIDADES.md) refleja la ejecución nueva.

| Prueba de juego | Qué observar |
| --- | --- |
| Acolyte | Pneuma sigue al personaje. Heal se adelanta bajo 10 % de HP, o 15 % con veneno, incluso si hay un aliado peor herido. Respeta la reserva de SP y el lanzamiento en curso. |
| Monk | Triple Attack y la generación de esferas son gratuitos. Se suma una cada 3 básicos acertados y otra cada 10 s con enemigos en combate. Se conservan hasta cinco al cambiar de tramo y se reinicia el intervalo. |
| Finger Offensive | Sale la última esfera visible. Viaja en línea recta a 580 unidades/s, golpea al primer rival y lo frena 80 ms. Los jefes y líderes reciben solo la reacción visual. |
| Combo | Triple abre Chain → Finish. Champion puede continuar con Tiger → Crush. Si Finish falta o está desactivado, Tiger puede seguir a Chain. Ventana de 1,5 s y separación mínima de 0,35 s. Palm muestra el cono y baja de 3,6 a 3,2 de ATQ máximo. |
| Priest | Magnus usa 33 casillas, 1–5 golpes por ráfaga y 0,75 s entre ráfagas por enemigo. El suelo dura 3,75 s. Sanctuary, compartido con Expanded Super Novice, cura a aliados y rivales vivos en seis pulsos durante 3 s. Solo daña a no muertos. |
| Turn Undead y Lex | Turn tiene 75 % contra no muertos, 50 % y medio daño contra vivos. En fallo muestra MISS violeta. Lex prioriza jefe, élite y luego HP. Duplica los siguientes 1–3 impactos directos en 6 s. El veneno periódico conserva las cargas. |

Controles locales con `node acolyte.cjs`, `node oficios.cjs` y `node recursos/conjuros.cjs --verificar`. Falta la valoración de ritmo, contraste y audio durante una partida real.

## Diagnóstico anterior al piloto

Empezar por Acolyte, Monk y Priest sobre un mismo encuentro controlado de Payon. La pregunta es si se distingue el ataque antes de leer el nombre, si el círculo corresponde al peligro y si las decisiones de cada rama se sienten distintas. Luego probar el director de eventos y equipamiento por separado, para que las métricas de combate tengan una referencia estable.

Se examinó **Survivors/index.html**, rama arenas, base 5938db4. La copia vecina Ecos de Prontera contiene el trabajo local del sprint 28 y la planificación online. Esta revisión no traslada la migración, el botón de jefe ni el registro de cuentas a Survivors. Antes de integrar futuras entregas hay que comparar ambas copias y mantener una sola fuente de publicación. Se conserva la prioridad del bloque online. Solo se corrigió Holy Light y se amplió su prueba.

### Evidencia y límites

- En la carga real hay **123 definiciones de skills.js y 198 de professions.js**. El catálogo recibido enumera 166 ID únicos contando las cuatro variantes. La revisión añade las 155 entradas restantes. Las 37 profesiones tienen una ruta y firma identificadas. Una técnica compartida, como Arrow Vulcan, conserva un ID.
- [El catálogo por oficio](CATALOGO_HABILIDADES.md) separa icono, pose, comportamiento y candidato visual. Se consultaron títulos y redirecciones de iRO Wiki. Hay 318 filas con enlace Renewal y 277 con Classic, contando analogías. 76 filas se marcaron como variantes o comparaciones. Una página confirma la referencia mecánica, no qué archivos se mostraban en cada parche.
- Se contrastaron las tablas Lua, las dos fuentes C++ locales, los módulos JavaScript y 140 secuencias STR seleccionadas. La asociación exacta entre cada STR y la ejecución dentro del cliente original sigue parcial. No hay metraje comparativo de las 321 técnicas. [El anexo](EFECTOS_RO.md) identifica las incertidumbres y los recursos con dependencias incompletas.
- [skills.js](../skills.js) registra el libro y maneja casteo y recarga. [professions.js](../professions.js) registra el resto de las ramas. [disciplines.js](../disciplines.js) completa reglas y llega a sustituir comportamientos ya registrados. Es el caso de Heal y Sanctuary. [effects.js](../effects.js) presenta los efectos. [game.js](../game.js) controla capas, básicos y recompensas. Mantener estos puntos de extensión.
- Criterio de trabajo. **Visual** conserva blancos, reloj, impactos, gasto y daño. **Regla** modifica alguna de esas propiedades. **Mixto** se prueba en dos cambios separados. Los porcentajes y tiempos propuestos son de ensayo salvo las dos decisiones expresas de Turn Undead y tienda.

## Qué dibujaba el juego antes del piloto

El ensayo local `node oficios.cjs --efectos=1` registró 912 muestras con cinco blancos comunes sintéticos y ocho segundos de simulación. Al no intervenir el navegador, se verifican las órdenes de dibujo y el daño. Las señales visibles se validan aparte. La numeración de las celdas corresponde a [la hoja](../recursos/conjuros.cjs#L5). Estas son las primeras correcciones recomendadas, antes de cambiar cifras.

| Hallazgo reproducido | Intervención visual aislada |
| --- | --- |
| Finger Offensive usa la celda 9 de Throw Stone, también compartida por Acid Terror, Shuriken, Kunai y Throw Zeny. | Hacer que cada proyectil elija su imagen al salir. Conservar vuelo y colisión. La celda 9 debe seguir siendo una piedra para Thief. |
| Venom Knife y Spear Boomerang usan la celda 14 de la flecha de hielo. | Elegir el cuchillo y la lanza por ID. Aplazar el segundo impacto del retorno a una prueba de balance. |
| Turn Undead y varios eslabones de los combos de Monk y Champion comparten el corte genérico con ataques físicos. Lex emplea la misma combinación de proyectil e impacto que Beginner Magic. | Dar a Turn Undead su destello sagrado, a Lex su marca, a los combos sus líneas. Evitar sustituir el corte de las demás profesiones. |
| Palm alcanzó cinco de cinco blancos y no registró efecto de cono. | Dibujar el abanico que ya selecciona los blancos y comparar su alcance antes de tocar potencia. |
| Con cinco blancos, Magnus registró 25 impactos y Sanctuary 15 tanto a rango 1 como a 3 y 5. Ambos emitieron anillos. | Separar la prueba de apariencia de la de pulsos. Usar estos totales como referencia de trabajo, no como meta obligatoria de daño. |

## 1. Acolyte y especializaciones

### Acolyte

**Holy Light · visual, corregido.** La copia de Survivors pintaba todo el rectángulo de glow01 sobre el enemigo. Se adaptaron las fases de holyhit.str, corona, rayos y partículas a la duración existente de 0,47 s. Las celdas 37 y 39 se reutilizan junto a 50–53. La cruz se compone debajo de los actores y el muestreo deja un píxel de margen. [Prueba](../sprint26-ui.cjs) con Acolyte en Payon, objetivo Spore y 85 pasos de 1/60 s. Se observaron 34 pasos de preparación, 29 de impacto, cero usos indebidos de glow01 y retirada del efecto al final. También se revisa el modo de mezcla de Holy Cross y Grand Cross. El contador detecta esa regresión concreta. La inspección visual sigue siendo necesaria para otras texturas.

**Heal · regla.** [La redefinición](../disciplines.js#L55) apunta al aliado con menor vida y lo habilita por debajo de 70 % o por excedente específico. El orden de la barra puede gastarle el SP antes del turno. En [updateSkills](../skills.js#L1067), antes de tomar la siguiente técnica libre, priorizar al propio lanzador si HP < 10 %, o HP < 15 % con veneno. Respetar desactivación, silencio, coste, reserva válida y recarga. No cancelar una técnica ya pagada. Volver a la cola ordinaria tras curar. Reutilizar hojas y audio de Heal. Probar 9/10/11 % y 14/15/16 %, sin SP y con un aliado peor herido. Riesgo de que se agote el SP de la configuración ofensiva.

**Pneuma · visual primero.** Ya existe como protección temporal frente a proyectiles en [guard](../disciplines.js#L685). Comparar pneuma1–3.str con [Pneuma](https://irowiki.org/wiki/Pneuma). Mientras sea personal, anclar la nube al actor. Una zona fija y compartida cambia la táctica y necesita decisión aparte. Mantener diferenciada de Safety Wall, que consume cargas de protección. Para Ruwach conservar la órbita existente, probar su sonido ef_ruwach y una silueta distinta de las esferas de Monk.

### Monk y Champion

[Champion](https://irowiki.org/wiki/Champion) y [el código local de combos](../skill.cpp#L8423) distinguen los eslabones. [battle.cpp](../battle.cpp#L7267) reconoce Triple Attack durante un ataque normal. [Throw Spirit Sphere](https://irowiki.org/wiki/Throw_Spirit_Sphere) es el alias de Finger Offensive. [Raging Palm Strike](https://irowiki.org/wiki/Raging_Palm_Strike) ilustra el empuje de referencia. El cono es una adaptación a Survivors.

| Cambio y tipo | Implementación propuesta | Recursos y riesgo |
| --- | --- | --- |
| Esferas visibles · visual | En game.js y effects.js leer el contador de disciplines.js. Dibujar de cero a cinco, alternando la profundidad según la posición orbital. | round_sphere.bmp y el núcleo de la referencia. Preparar fases una vez. Evitar cinco lienzos o luces opacas sobre la cara. |
| Generación · regla | En disciplines.js conservar una esfera por cada tres básicos, sumar una cada 10 s de combate activo con tope cinco. Reiniciar el intervalo al llenar, sin créditos acumulados. Zen conserva su utilidad para recarga inmediata. | Reutilizar contador y buff actual. Comprobar gasto de Asura y Finger, cambio de mapa, pausa y AFK. |
| Firma y combo · regla | En catalog.js cambiar la firma de Monk de mo_spheres a mo_triple. Garantizar el generador básico al ascender, sin cobrar otro punto ni romper las técnicas que gastan esferas. En professions.js y disciplines.js abrir la ventana solo cuando se active el triple. | El código actual abre combo tras cualquier básico con esferas y corta la cadena al usar Finish. Conservar la ventana inicial de 1,5 s y separación mínima de 0,35 s. Probar Triple → Chain → Finish, luego Tiger o Crush solo en Champion. Confirmar que la cola automática no los salta. |
| Líneas de impacto · visual | En effects.js y recursos/conjuros.cjs sincronizar destellos con los golpes confirmados de Triple y Chain. | 연환.str, pika02.bmp y mon_연환.wav. Limitar destellos a una capa por golpe y el sonido al inicio de la ráfaga. Evitar sacudir la cámara. |
| Finger Offensive · mixto | [El patrón actual](../disciplines.js#L379) ya tiene vuelo, a 580 unidades/s y con una esfera. Cambiar su dibujo genérico por un orbe. Ensayar por separado trayectoria recta al punto previsto y reacción de 70–90 ms al primer contacto. | Reutilizar launchProjectile, round_sphere.bmp y mon_탄지신통.wav. Un único impacto por esfera. En jefes solo reacción visual. Evitar que afecte a toda la familia de proyectiles o deje aturdimiento continuo. |
| Palm Push Strike · mixto | [ch_palm](../professions.js#L179) ya usa cono y empuje 330. Mostrar apertura desde el puño. Probar coeficiente 3,2 frente a 3,6 con la misma anchura, comparado con un golpe a un solo objetivo. | shockwave.str y pose de ataque. En disciplines.js la condición de cono es compartida. No modificar los conos de Gunslinger o Merchant. |

### Priest y High Priest

| Técnica | Situación verificada y decisión | Archivos, arte y prueba |
| --- | --- | --- |
| [Magnus Exorcismus](https://irowiki.org/wiki/Magnus_Exorcismus) · mixto | Hoy es un campo circular de cinco pulsos separados 0,75 s. [La huella de rAthena](../skill.cpp#L14164) tiene 33 celdas en siete filas de 3, 3, 7, 7, 7, 3 y 3. Usar exactamente la misma máscara para dibujo y colisión. Por objetivo, una ráfaga al entrar y otra al vencer su espera si sigue dentro. Rangos 1–5 con 1–5 impactos. Conservar inicialmente el daño total por ventana repartido en esos impactos. | professions.js, disciplines.js, skills.js y effects.js. Comparar magnus.str, priest_magnus.wav y cruces pequeñas de Holy Light. Cachear la huella. Un enfriamiento por objetivo y campo impide obtener golpes dobles cruzando celdas. Probar superposición, salida y regreso, esquinas y muerte en mitad de ráfaga. |
| [Sanctuary](https://irowiki.org/wiki/Sanctuary) · mixto | [La función activa](../disciplines.js#L362) cura a aliados y daña a todos los enemigos en tres pulsos. Probar pulsos menores y frecuentes con el mismo presupuesto total. La propuesta del juego solo daña a no muertos y cura a los demás, incluso hostiles. iRO también distingue demonios. Separar las reglas para evitar clasificar automáticamente a todo Sombra como no muerto. | disciplines.js, elements.js, skills.js y effects.js. sanctuary.str y priest_sanctuary.wav. Baldosas verdes y niebla tenue, sin ocultar amenazas. Limitar la curación enemiga por cantidad fija derivada del lanzador. Probar jefe vivo, aliado, no muerto y demonio en el mismo campo. |
| [Turn Undead](https://irowiki.org/wiki/Turn_Undead) · regla acordada | Una tirada por lanzamiento. **75 %** de acierto contra no muertos por daño completo y **50 %** contra vivos por la mitad. En fallo, MISS de tono propio. El resultado esperado previo a defensas es 0,75 y 0,25 del daño base. Sustituir para esta técnica la bonificación y ejecución actuales de unholy. Sin 999 fijo. | professions.js, disciplines.js, elements.js y game.js. Reutilizar texto flotante y destello de holyhit. Verificar una sola tirada, gasto normal en fallo y que el acierto no active una ejecución oculta. Fijar por especie el criterio de no muerto. |
| [Lex Aeterna](https://irowiki.org/wiki/Lex_Aeterna) · regla | Hoy da +15/20/25 % al siguiente lanzamiento elegible, durante 6 s. Probar prioridad jefe, élite y común, mayor HP actual para desempatar. Duplicar 1/2/3 impactos válidos según rango. La referencia de iRO duplica un ataque. El escalado por golpes es propio. | disciplines.js, professions.js y effects.js. lexaeterna.str y priest_lexaeterna.wav. Separar gs_fling, que comparte el estado. Ni el lanzamiento de Lex, ni los fallos, ni el veneno residual consumen cargas. Probar Asura, básicos y una ráfaga de Magnus. |

La señal de alto riesgo es que una única función unholy incluye Sombra y excepciones concretas. Separar la comprobación de no muerto de las afinidades vigentes para evitar alterar Divine Protection y Demon Bane. Conservar el reloj de combate y la identidad del lanzador en cada efecto diferido.

## 2. Encuentros, jefes y progreso

**Integrado como piloto local.** Ver [reglas actuales y pruebas](COMBATE.md#reservas-de-sp-y-encuentros). Las propuestas de esta sección conservan la comparación previa. El filtro Usable del herrero también está implementado.

### Adelantar avisos y mantener la variedad

[El reloj](../expedition.js#L156) realiza una tirada por segundo simulado. La probabilidad aumenta con los segundos fallidos y vuelve al mínimo al acertar. Propongo conservar ese contador y el generador de azar de la expedición. Añadir una segunda curva suave que crezca con el tramo y cierre el sorteo con un margen útil. La ventana de inscripción no debería recortar la duración de las ofertas que ya están sobre el terreno.

- Sea T la duración normal del tramo en segundos y W = 0,90 × T. Al pasar W dejan de sortearse eventos ordinarios. En Clásico se conserva el último medio minuto y en Rush los últimos 15 segundos.
- Hasta W, probar p = mínimo de 1 y (fallos + 1) × 0,00026 × (300 / W)² × (1 + 0,20 × (t / W)²). Se mantiene una tirada por segundo y se reinicia únicamente el contador de fallos. No hay cupo de eventos por partida.
- Reservar para cada propuesta un tiempo mínimo de llegada y resolución. Antes de ofrecer la torre, exigir tiempo para sus cinco oleadas. Si ninguna cabe, no gastar la tirada en una oferta imposible. Mantener el Acolyte en su reloj propio y marcar las ramas por separado. Al integrar la llamada anticipada del sprint 28, respetar la confirmación de encuentros pendientes y el bloqueo por encuentro activo.

**Simulación aislada del reloj** con 30.000 semillas por caso. Se cuentan aciertos de reloj, incluidos los que pueden volverse rama. Se excluyen Acolyte, combates fuera del campo, interrupciones y trayectos. El ensayo no garantiza cuántos eventos termina un jugador.

| Modo | Media actual → propuesta | Aciertos al 60 % | Algún acierto en el último 10 % |
| --- | --- | --- | --- |
| Clásico | 3,52 → 3,66 | 1,97 → 2,27 | 37,5 % → 0 % |
| Rush | 3,54 → 3,70 | 1,98 → 2,30 | 37,3 % → 0 % |

### Propuestas de prueba

| Propuesta y tipo | Cambio, piezas que se conservan y archivos | Riesgos y criterio de aceptación |
| --- | --- | --- |
| Director de eventos · regla | expedition.js consulta al aceptar la oferta el tramo, amenaza, dificultad y presupuesto de [roles.js](../roles.js). Estimar la capacidad con nivel y bajas naturales recientes. Variar un solo factor entre 0,85 y 1,15 y fijarlo al inicio. Cada evento conserva su identidad. | La defensa y el daño del jugador sirven como control para detectar extremos. No compensar cada mejora de equipo añadiendo HP. Evitar doble escalado por dificultad. Comparar clases lentas y rápidas, mapas I y IV. |
| Maldición · regla | En expedition.js y bosses.js probar dos grupos con un portador marcado. Matarlo alivia una ralentización temporal. Separar oleadas y exigir bajas del encuentro. Reusar slowp.str y el indicador de estado. | Sustituir en la prueba el +30 % de daño recibido por un perjuicio que se pueda resolver. Evitar silencio o inmovilización permanente. Una sola área inicial no debería resolver ambas tandas. |
| Warp Portal · regla | En enterVault, eventWave y tickOffer de expedition.js probar dos especies regionales complementarias. Diez y veinte rivales por ronda, con uno y dos élites incluidos. Escalonar la entrada mediante el presupuesto activo, sin crear treinta al instante. | Los 32 s actuales se pensaron para cuatro. Medir primero sin endurecer el plazo. Verificar salida, muerte, vuelta segura, botín y limpieza de marcas al finalizar. |
| Avisos de eventos · visual | En expedition.js y world.js reutilizar el objetivo del radar. Anunciar nombre breve, animarlo hasta la flecha y reservar una zona libre calculada por bars.js también para controles táctiles. Al estar visible el destino, marcarlo allí. | Agrupar flechas próximas y excluir rectángulos de paneles y del radar. Recalcular al redimensionar o plegar menús. Probar escritorio, 390 × 844 y 844 × 390, con varios eventos y Migración. |
| Presión en duelo · regla | [world.js](../world.js) suspende el flujo ordinario con el jefe. Preferir escolta existente de guardianes.js, bosses.js y combat.js. Probar objetivo de siete asistentes contando supervivientes, cinco en Fácil y ocho en Difícil. Reponer de a dos, desde fuera del círculo inmediato y con aviso. Respetar las formaciones singulares. | Hay refuerzos de corte cada 12–14 s y tope de ocho en determinadas rutas. Compartir un contador y temporizador para impedir doble invocación. No dar experiencia, bajas de llamada ni botín repetible por invocaciones. Liberar espacio si el jefe prepara una técnica mayor. |
| Gravedad de Phreeoni · mixto | En bosses.js, guardianes.js y combat.js probar remolino en fase final. Partículas que convergen, aviso previo, cuatro pulsos y un único castigo inicial de ensayo del 8 % de HP máximo al tocar el núcleo. Definir un centro fijo y salida transitable. Compartir el cálculo de atracción con Gravitation Field de skills.js. | El empuje debe respetar colisión, pausa y límites. Poder escapar caminando con una clase lenta. Sin daño porcentual por cuadro, solapamiento con lengua ni arrastre de jefes por el jugador. Reutilizar twirl_soft.bmp y las marcas de piso, diferenciando peligro de área propia. |
| Job trascendido · regla | En game.js y adventure.js medir primero un factor 0,92 solo después del ascenso trascendido. Conservar Base EXP, bonificaciones, fracciones y profesiones especiales. Seguir por separado el momento de ascender y el de alcanzar el máximo. | Bajar la experiencia posterior al ascenso solo retrasa el máximo. Si el objetivo es empezar la profesión cerca del final del tercer tramo, ensayar después un ajuste al tramo anterior. No combinar ambos en la misma medición. |

## 3. Tienda y equipo

La tienda es un servicio de Prontera. El encuentro Merchant del campo ya vende una cura temporal, así que conviene mantener separadas ambas funciones. La referencia visual muestra dos listas, cantidades, coste, iconos y un botón de confirmación.

El riesgo principal de compra está en [storeEquipment](../equipment.js#L228). El primer ejemplar puede recibir el identificador del modelo. Si coincide con el de un arma inicial, [protectedWeapon](../equipment.js#L50) puede bloquear su venta y reponerla al romperse. Reservar esos identificadores, generar un UID comercial incluso para la primera copia y comprobar el ciclo comprar → refinar → vender o romper. [newLootCopy](../relics.js#L88) también debe distinguir una compra común del botín aleatorio.

| Propuesta | Archivos, reglas y recursos reutilizables | Riesgo y prueba |
| --- | --- | --- |
| Comprar armas básicas | town.js, menus.js, inventory.js, equipment.js y relics.js. Abrir Comprar o Vender cerca del NPC. Ofrecer al menos una base compatible por familia, con iconos actuales. Crear una instancia con UID propio, calidad común 1, +0, sin ranura ni afijo. No pasar por el sorteo de premio. Refinable como arma corriente. | Precio siempre por encima de reventa con bonificaciones. Mantener modelos avanzados y afijos exclusivos de otras fuentes. Probar rotura y compra con pocos Zeny. |
| Carrito de venta · acordado | En inventory.js reutilizar el arrastre de UID, el cálculo de precio de equipment.js y la selección táctil. Arrastrar de la mochila al carrito, editar cantidad, retirar filas, ver Zeny total y confirmar. La mochila cambia únicamente al confirmar. | Revalidar existencias, propiedad, venta permitida y valor de todas las filas antes de aplicar. Rechazar lote entero si hay cambios. Evitar doble clic, duplicar UID, vender objetos equipados o tirar cosas al suelo. |
| Reservas e invendibles | [protectedWeapon](../equipment.js#L50) cubre armas iniciales y reservas. Mostrar las reservas técnicas fuera del inventario vendible. Permitir vender las copias comerciales libres. Conservar un arma de emergencia de la familia que se active si queda sin arma ni dinero. | La compra por sí sola no basta si el jugador queda en cero. Evitar generar y revender infinitas reservas. Cubrir préstamo, rotura y recuperación en profiles.js y expedition.js. |
| Usable en herrero · interfaz | En [smithMenu](../inventory.js#L674) filtrar las filas antes de ordenar. Reutilizar usableNow para el oficio elegido, distinguiendo disponibilidad de materiales. Conservar la selección por UID o vaciar detalle si queda fuera. | Probar las dos manos, reservas, oficio futuro, equipo puesto y cambio de orden. El filtro no debe modificar costes ni estado de la mochila. |
| Equipo por profesión · interfaz primero | [activeGear](../equipment.js#L254) ya combina conjuntos por linaje. En inventory.js añadir pestañas del linaje y la opción Heredar. Solo guardar excepciones de Mage, Wizard o Sage. Etiquetar en forja Equipado, Reservado para… y Libre. Reutilizar UID, compatibilidad y refreshOwners. | Distinguir set de equipo de reparto de atributos. Monk de AGI y Priest de INT pueden diferenciarse por objetos. Guardar estadísticas base independientes alteraría el perfil y exige otra decisión. Probar cambiar de rama con el mismo UID, Kafra y una pieza a dos manos. |
| Sombreros · balance | En equipment.js y armory.js hay 40 recetas registradas. Probar +15 % en materiales abundantes, redondeo al entero más cercano y un mínimo de +1 solo cuando el ingrediente sea común y su coste actual sea al menos 4. Mantener piezas raras, misiones y Zeny en la primera comparación. | Medir aventuras por sombrero para cada región con perfiles tempranos y tardíos. Evitar subir de 1 a 2 un material escaso. Revisar economía con y sin botín mejorado. |

## 4. Orden propuesto de validación

1. **Visual**. Comparar una misma escena con y sin cada capa. Corregir fondos, anclajes y poses. Verificar que no se muevan los instantes de impacto. Priorizar esferas, Chain Combo y señales de los campos. Las áreas con forma nueva requieren activar a la vez su máscara de impacto.
2. **Reglas de clase**. Una variación por ensayo. Medir por separado Heal de emergencia, apertura de combos, Turn Undead, Lex, Sanctuary y Magnus. Confirmar con una horda, un jefe y una escena sin blanco válido. No gastar SP buscando un objetivo inexistente.
3. **Encuentros**. Primero el reloj y la legibilidad de avisos. Después, una variante de Maldición, el refugio y la escolta. Gravedad al final para no mezclar dificultad de movimiento con densidad.
4. **Economía**. Filtro y etiquetas antes de transacciones. Comprar, vender, refinar, romper y cargar la partida. Comparar las recetas una vez establecida la economía de la tienda.
5. **Expansión**. Elegir las pruebas de [habilidades y evoluciones](PROPUESTAS_HABILIDADES.md) según lo observado. Mantener el equipo, la semilla, el tramo, los rivales y el paso de simulación. Survivors 27 no incorpora el aislamiento del azar de 28. Verificar rivales y mapa antes de aceptar una comparación.
6. **Medición**. Registrar daño a objetivo y grupo, tiempo sin SP, daño recibido, control continuo, oportunidades de escapar, Zeny y materiales por minuto. En rendimiento registrar inicio en frío por separado, percentil 95 y cuadros >25 ms con y sin efectos. Repetir con 8, 80 y 320 enemigos, teclado y táctil. El grupo simulado no sustituye una futura prueba cooperativa.

Verificación local reproducible desde Survivors con `node docs/verificar-catalogo.cjs`, `node sprint26.cjs`, `node navegador.cjs --oficios26`, `node recursos/conjuros.cjs --verificar` y `node docs/indice.cjs`. El primer comando comprueba el inventario y repite la simulación del reloj. No toca perfiles reales.
