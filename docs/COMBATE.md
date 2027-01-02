# Combate, decisiones y mundo

Consultar [Aventuras](AVENTURAS.md) para los nuevos formatos, asedios, ventanas sin ofertas y límites de progresión.

[Manual](../README.md) · [Tablas de contenido](REFERENCIA.md) · [Perfil y recompensas](DATOS.md) · [Orden de simulación](MOTOR.md#un-cuadro)

## Reservas de SP y encuentros

- `hero.spReservations` conserva hasta tres ID de automáticas durante la aventura. Clic derecho y K comparten la misma lista. Eliminar un ID compacta los puestos. Perder una habilidad prestada quita su reserva.
- Cada habilidad respeta solo los puestos anteriores al suyo. Las otras automáticas y el mantenimiento de auras respetan todos. Con 12 SP en el puesto 1 y 8 en el 2, una tercera técnica de 5 necesita al menos 25 disponibles. El SP se descuenta al iniciar el lanzamiento. Se reserva también en recarga si se cumplen objetivo, recurso, equipo y mínimo de enemigos. Una desactivada no retiene SP. Los controles manuales siguen siendo del jugador.
- La barra marca el orden en la esquina izquierda. El borde recorre el icono mientras la reserva está activada. Con movimiento reducido queda fijo. El arrastre modifica la cola de autocast. Solo una técnica comienza por turno de la cola.
- El reloj realiza una tirada por segundo hasta el 90 % del tramo. Los fallos acumulados se reinician con cada éxito. Una curva cuadrática de hasta +20 % se combina con el ajuste a la ventana más corta. Las ofertas se filtran según los segundos restantes. El Acolyte conserva su propio reloj. Los avisos se desplazan hacia el objetivo o su flecha evitando los paneles medidos por bars.js.
- Warp Portal admite 65 s. Diez y veinte guardias incluyen uno y dos élites. Maldición admite 35 s. Siete y diez enemigos incluyen un portador por tanda. Mientras vive, reduce la velocidad un 20 % antes de resistencias. Se aplica el mayor freno presente. Solo se cuentan los rivales del encuentro.
- Ambos usan dos especies por región. Al aceptar, el presupuesto de amenazas limita la tanda y los rivales simultáneos. Las bajas naturales de los últimos 20 s, el nivel, el tramo y la amenaza ajustan la cadencia entre ×0,85 y ×1,15. El ajuste permanece fijo durante el encuentro.
- Los refuerzos ordinarios de guardianes reponen de dos en dos hasta un objetivo de 5, 7 u 8 según dificultad, con una pausa base de 4 s. Las formaciones conservan sus reglas. Las invocaciones no dan EXP ni botín ordinario.
- El pozo de Phreeoni en fase 3 da 2,05 s de aviso. El radio es 185. Atrae a 58 unidades/s y lanza cuatro pulsos separados 0,6 s. El primer contacto con el centro añade un 8 % de HP máximo, sujeto a protección. Gravitation Field atrae en sus cinco pulsos sin desplazar jefes ni líderes.

Comprobar con `node acolyte.cjs`, `node sprint21.cjs`, `node sprint22.cjs`, `node piloto.cjs` y `node docs/verificar-catalogo.cjs`. Quedan para evaluación de juego el contraste de los efectos, los avisos en pantallas pequeñas y el balance entre oficios.

## Director compartido y calibración

La configuración de [catalog.js](../catalog.js) agrupa en `pressure` las bandas, límites, ritmos y modificadores de los MVP. `attackDirector` conserva el presupuesto de ataques simultáneos. Una vez por segundo, `sampleDirector` compara las bajas remuneradas de 20 s con la frecuencia base, sin volver a contar el ajuste anterior. Añade el nivel relativo a la amenaza y limita la corrección a ±15 %. Se reinicia al cambiar de tramo. Los encuentros en recinto separado vacían la muestra.

El mismo factor regula refuerzos, probabilidad de evento y pausas de las tandas. Una presión baja reduce también el límite de enemigos. La presión alta respeta el tope de rendimiento. El temporizador de Acolyte sigue independiente.

En [disciplines.js](../disciplines.js), `clergyScale` aplica ×0,85 a daño de técnicas y ×0,90 a curas de Priest y High Priest. Sanctuary usa ×1,10 en ambos casos, también en pulsos diferidos. Las pociones, la regeneración natural y los básicos quedan fuera.

El [banco de DPS](DPS.md) conserva el equipo, la prioridad, las semillas y las limitaciones de la prueba. King Poring gana 12 % de vida y 4 % de velocidad. Eddga gana 2 % de velocidad y descansa 5 % menos. Phreeoni gana 5 % de vida y descansa 4 % menos. Orc Lord pierde 6 % de vida y descansa 3 % más. Solo se ajusta la pausa entre secuencias completas.

## Esquiva y afijos

[relics.js](../relics.js) sigue el cruce a pie del interior al exterior de un aviso visible. Al resolverse se comprueban todas sus zonas una vez. Un fallo por FLEE, un ataque cancelado, Play Dead, el ala o un salto de tramo quedan fuera. Dos esquivas o un minijefe sin golpes recibidos en el encuentro dan una oportunidad por tramo I–II de subir un grado de calidad con probabilidad del 15 % en la próxima pieza de un enemigo distinto al MVP. El bono queda oculto. Los excedentes se pagan a 10 Zeny en victoria o derrota.

La Liebre y el Vigía recalculan las estadísticas al entrar y salir del efecto. Movimiento adicional hasta 25 % e intervalo hasta −15 % con mínimo 0,20 s, incluidos los potenciadores de campo. Se limita el daño adicional conjunto a 12 % en habilidades y 25 % en básicos. Para el Escorpión, un impacto de veneno marca al objetivo durante 2 s. El Duelista sigue el blanco de tres básicos y el lanzamiento que consume el bono, incluidos sus impactos diferidos contra ese blanco.

## Tres progresiones

[adventure.js](../adventure.js) define umbrales acumulados. [game.js](../game.js) entrega EXP en earnExperience y consume las diferencias entre umbrales en progress. Para BL y JL la barra muestra solo el excedente desde el último nivel. El coste al alcanzar el máximo es Infinity y se limpia el excedente.

| Nivel | EXP acumulada para nivel n, redondeada | Tope | Reinicio |
| --- | --- | --- | --- |
| Base, BL | 10 × (n−1)^2,2 | 99 | Nueva aventura |
| Oficio, JL | 40 × factor de etapa × (n−1)^1,6 | 10 / 20 / 20 / 30 · Super Novice 40 | Nueva aventura y cada ascenso |
| Personaje, CL | 100 × (n−1)^1,8 hasta 18, luego 45 % del incremento | 50 | Persiste en characters por familia |

El factor de etapa es 1, 1,25 o 1,5 según la longitud de lineage. Novice alcanza JL10 con 1345 EXP. En la primera etapa normal, JL15 requiere 2728 EXP y JL20 requiere 4447. En la segunda son 3410 y 5559. La tercera alcanza JL30 con 13122. BL99 requiere 240269 y CL100 requiere 390970. Una cuarta etapa exige ampliar la tabla de factores tanto en producción como en el simulador.

### De una baja a la siguiente decisión

`damageMob` solo procesa una muerte si el objetivo seguía vivo. Suma una baja, invoca earnExperience y después collectLoot. La EXP se paga directamente. El progreso p es routeTime() / run.duration. La tasa es 1,35 en Clásico o 2,25 en Rush, multiplicada por 3 para élite y por la mejora permanente de EXP de Kafra.

Las oleadas, incluidas élites, aplican una sola corrección a Base y Job. Se descuenta 10 % y en Prontera se multiplica por 1,05 / 1,11 / 1,03 según tramo. En Prontera se ajusta además Job por 2,03 para alcanzar [la referencia de Knight](ECONOMIA.md#sprint-16). Se excluyen jefes, ★, escoltas y Mimic. Las fracciones se acumulan por aventura, reiniciando la de Job al ascender.

- **Base.** Aplicar la corrección a rewards[kind].base × tasa × tramo × baseWaveFactor(mob). El tramo vale 3 antes del 10 %, 8 hasta el 25 %, 13 hasta el 50 %, 9 hasta el 75 % y 6 después. Desde el segundo piso la referencia de Base avanza linealmente según el reloj del piso entre los hitos 28, 58 y 85. Con cero adelanto se recibe el 100 %. Con 7 niveles de adelanto se recibe el 67,5 % y con 14 o más el 35 %. Jefes de piso y líderes de cacería conservan la recompensa completa.
- **Job.** Aplicar la corrección a rewards[kind].job × tasa × ayuda × etapa. Sumar 300 por el jefe de etapa 1. Ayuda vale 1,25 si JL va por debajo de min(10, 1 + piso(40 × segundos desde ascenso / duración)), o 1 en el resto. La primera profesión usa 2,5 antes del 6 %, luego 1,4 hasta el 25 % y después 1. Las posteriores usan 0,86. Aplicar luego los coeficientes regionales de primera y segunda profesión de [director.js](../director.js). Los pisos por objetivo tienen una política propia y no reciben ayuda por reloj.
- **CL.** Por baja se pagan los segundos enteros desde la baja anterior, máximo 12, más 1 en bajas pares, 150 por jefe y 250 extra por el MVP. Al salir se fija catchUp = 1 + min(0,5, (CL mayor − CL de salida) / 100). gainCharacterXP redondea el producto, limita la XP acumulada y actualiza run.clEarned. Estar quieto sin derrotar enemigos no produce pagos periódicos.

progress usa bucles mientras alcance la EXP, por lo que una sola baja puede cruzar varios hitos. Recalcula estadísticas y notifica puntos una vez por lote. Procesa las ofertas de habilidades antes del ascenso. El final por tres jefes se comprueba antes de progress en el mismo paso.

### Atributos y equipo

Se parte de 48 puntos. startingStats asigna 9 a tres atributos y 1 a los otros tres. Novice usa DEX, AGI y VIT, Swordsman STR, VIT y DEX, Thief STR, AGI y DEX, Archer DEX, AGI e INT, Mage INT, DEX y AGI. Subir v a v+1 cuesta 2 + piso((v−1)/10). remainingPoints valida enteros de 1 a 99 y devuelve −1 ante valores inválidos.

Al subir de Base n a n+1 se conceden `3 + piso(n/5)` puntos. [La tabla de RO clásico](https://irowiki.org/classic/Stats#Leveling_Up) suma 1225 entre Base 1 y 99. Con los 48 de creación son 1273. Cada incremento desde v cuesta `2 + piso((v−1)/10)`. Subir un atributo de 1 a 99 cuesta 628. Dos al máximo dejan 17 si los otros cuatro siguen en 1. La evolución de oficio conserva el nivel Base y sus puntos.

[earnedPoints](../adventure.js) usa el acumulado hasta el nivel actual. Si se ganan varios niveles a la vez, progress entrega la diferencia completa. La curación del 5 % del máximo redondeada hacia arriba y el sonido se activan una sola vez por lote al pasar un múltiplo de cinco o llegar al 99. Berserk impide la curación. En C, [editStats y applyStats](../menus.js) permiten cambiar uno o hasta diez niveles por clic. En ciudad se redistribuyen y guardan los 48 iniciales. En campo solo se puede deshacer lo que aún no se ha confirmado.

`statsFor` combina hero.powers, gearModifiers y skillBonuses. `recalculate` conserva la proporción de HP redondeada hacia abajo y deja al menos 1 HP si se estaba vivo. El SP cambia por la diferencia de máximos y se limita al rango válido. Actualiza hero.stats, máximos y syncSkills. Al modificar una fuente de atributos llamar a recalculate y refrescar la UI, evitando sumar dos veces sobre hero.stats.

## Ataques del personaje

En las fórmulas siguientes, piso redondea hacia abajo. Los nombres coinciden con [statsFor](../adventure.js). Estas reglas son específicas del prototipo.

| Magnitud | Cálculo |
| --- | --- |
| Atributo ofensivo suavizado f(x) | x hasta 40. Después 40 + 0,68 × (x−40). |
| Atributo principal P | DEX para arco, instrumento y látigo. STR para el resto. La vara tiene golpe básico físico. |
| Base física B | f(P) + piso((f(10 × piso(P/10))/10)²) + piso(LUK/5) |
| Precisión p | DEX / (DEX + 6 × (0,8 + 0,2 × nivel del arma)). A es el ATQ total del equipo, R la parte de refinado. |
| powerLow | B × (0,8 + 0,2p) + R + (A − R) × p. |
| power | B + A, más 0,25 × STR si P es DEX. Ambos extremos se multiplican por bonus.power × (1 + gear.damage/100). |
| magic | Con I = f(INT), máximo (I + piso(I/5)²) × foco. Foco es bonus.magic, multiplicado por 1 + A/65 con vara o grimorio. |
| magicLow | 0,9 × (I + piso(I/7)²) × foco + 0,0025 × niveles de Job ganados × magic, limitado a magic. |
| Aprendizaje a | Solo novice usa max(0,(15−BL)/14). Resta 12a a la base de HP y 24a al rango de arco, añade 0,23a al retraso y reduce recuperación. |
| Intervalo de ataque | Intervalo del oficio y aprendizaje × factor del arma, ajustado por AGI, habilidades, equipo, mejoras y poción. Mínimo 0,2 s. Daga ×0,87, espada ×1, espadón y hacha a dos manos ×1,16, hacha simple ×1,07, lanza ×1,13 y katar ×0,95. ASPD mostrado = piso(200 − 50 × intervalo). |
| Crecimiento g | min(24, (BL−1) × 0,30). HIT = 1 + piso(g) + DEX + bonos. FLEE usa AGI, equipo y bonos. |
| HP | piso(((job.hp − 12a + g × factor) × (1 + VIT/100) + gear.hp) × bonus.hp × modificador de Eddga). Familia sword usa 4,25, demás 3,8. Eddga multiplica por 0,8. |
| SP | gear.sp + piso((job.sp + g × factor) × (1 + INT/100) × bonus.sp). Vara o grimorio usan 2,4, demás 1,55. |
| Regeneración de SP/s | 3,4 con vara o grimorio, 2,65 para familia archer sin vara y 2,15 para el resto. Sumar piso(INT/6) × 0,42, SP máximo / 100 y bonus.regen. |
| Alcance | Hasta el borde del objetivo. Sin arma 40, daga 47, nudillos, maza y hacha 55, espada 60, katar 70, espadón y hacha doble 76, lanza 82. Látigo 84 + piso(bonus.range/5). Dominio a dos manos suma 3 por rango con espadón. Arco, instrumento, vara y grimorio parten del alcance del oficio. Los arcos de la familia Thief toman el de Archer. Cada 10 AGI suman 2 de alcance, hasta 20. [Perfiles de armas](SPRINT_27.md). |
| Crítico | min(0,75, (1 + gear.crit + piso(LUK × 0,3))/100 + bonus.crit). |
| Velocidad y cast | Velocidad de marcha 123 × bonus.speed. Multiplicador de cast max(0,2, 1 − DEX/150). |

Cada nivel ganado de Job aporta +0,4 % al daño y cada tres niveles +1 HIT. pastJob conserva lo acumulado al ascender. Perfect Dodge suma piso(LUK/10) puntos porcentuales a la esquiva de cartas con tope del 20 %. Perfect Crit se tira en básicos físicos antes de CRIT con piso(LUK/12) puntos hasta el 8 %. Añade 0,35 al multiplicador crítico. Los [atributos permanentes de Kafra](DATOS.md#desbloqueos-permanentes) se aplican sobre estas reglas. Puntería suma de 0 a 8 HIT a la precisión física según los rangos de la familia del atacante.

### Resolución física y mágica

autoAttack avanza el reloj del básico independientemente de updateSkills. El lanzamiento usa skillPose y conserva la prioridad visual sin reemplazar el arco pendiente. La falta de SP y el silencio permiten básicos. El aturdimiento interrumpe ambos. Solo se arrastra una fracción del cuadro al vencer el intervalo, sin acumular ataques cuando falta objetivo. Tras resolver las habilidades, nearestMonster busca un objetivo vivo en alcance por distancia al borde y da preferencia al jefe salvo amenaza a 36 unidades o menos. swing orienta la animación. Arco, vara y grimorio impactan de inmediato sobre un objetivo. El básico melee anuncia durante 115 ms el sector del golpe, con ángulo total de 118° para daga y 154° para el resto, más 5° por decena de STR hasta 50° adicionales. La dirección se fija al iniciar y el centro sigue al héroe. El contacto se comprueba al impactar. Después se llama a skillOnBasic y se fija el próximo intervalo.

`damageMob(mob,base,force,magic,skill,allowCrit,element)` admite un valor para básicos o un intervalo `{low, high}` con los coeficientes ya aplicados. Las técnicas registradas con `offensive` calculan ambos extremos al lanzar y los conservan para ráfagas, campos y trampas. Las técnicas híbridas suman las contribuciones de cada fuente. Soul Breaker separa los golpes físico y mágico. El menú K y las ofertas consultan la misma función para el rango mostrado y C muestra el básico. El valor por defecto de skill es verdadero.

1. Puede haber crítico físico en un básico o si se permite explícitamente. La probabilidad de impacto normal es 80 + HIT − FLEE del blanco + 10 para habilidad, limitada a 52…100 % o 58…100 % contra jefe. Magia y crítico omiten esa tirada.
2. Cada impacto sortea un valor uniforme dentro del intervalo. Para una entrada numérica usa la proporción del mínimo al máximo físico o mágico. Se aplican maestría y mejoras, afinidad elemental, 1 − DEF/100 o 1 − MDEF/100 y bonos contra jefes. El crítico físico toma el máximo, ignora defensa y multiplica por el factor crítico (base 1,4). Aura Blade solo modifica básicos.
3. Redondea con mínimo 1. Aplica impulso salvo jefe o Endure, muestra un número por impacto, alternando columnas, y procesa la muerte una vez. La animación de un proyectil no garantiza que el daño ocurra al final de su vuelo. Revisar la llamada real a hit o damageMob.

### Congelación

`freezeMob` interrumpe ataques y casteos, anula el impulso y bloquea el movimiento. Frost Joke puede congelar sin dañar. Jack Frost Nova, Freezing Trap y Storm Gust necesitan causar daño. Cada impacto válido rompe el hielo anterior antes de aplicar su propio estado. Fallos e inmunidad elemental conservan el bloque. El vencimiento y Endure también inician la [ruptura](../ASSETS.md#congelación).

La duración se multiplica por 0,67 en élites y por 0,18 en minijefes. El MVP del tercer tramo, los muertos vivientes y quienes tienen Endure activo resisten el estado. El hielo conserva el elemento del enemigo. Cold Bolt mantiene la ralentización y Scream el aturdimiento.

### Propiedades elementales

[elements.js](../elements.js) usa los diez porcentajes del grado defensivo de cada especie en [mob-data.js](../mob-data.js). King Poring conserva Agua I. Si el valor es cero o negativo, se aplica 20 % a básicos y 10 % a técnicas. No se convierten estados ni se atraviesa una transición invulnerable. Contra el jugador se conserva la [tabla clásica](https://ratemyserver.net/index.php?page=misc_table_attr) de armadura I con sus inmunidades. El color verde señala ventaja y el gris resistencia.

- mobElements indexa todas las especies. enemyElements cubre acciones activas y golpes especiales. Los contactos comunes son neutrales.
- weaponCards y armorCards controlan qué cartas cambian la propiedad de una pieza. Una carta activa en una pieza con ranura sustituye la propiedad del modelo. Enchant Poison sustituye temporalmente la del arma. Los críticos conservan las afinidades.
- release aplica skillElements o la propiedad del arma. withElement restaura el contexto al retornar. later y field capturan el elemento para proyectiles, impactos y pulsos. Un efecto dañino fuera de esa ruta debe indicar su propiedad a damageMob o usar el valor por defecto. El segundo golpe de Soul Breaker usa MATK neutral.
- El álbum muestra elementSummary, Atributos muestra arma y armadura, y K identifica el elemento fijo de la técnica.

## Auras de Archer

En [skills.js](../skills.js), grantSignature añade jobs[id].aura además de la firma de Bard y Dancer. syncSkills incluye auras en la barra, pero updateSkills las salta en la cola ofensiva. tickAuras descuenta el coste completo cada 3 s usando run.time, sin exigir objetivo. Apagar una técnica retira el efecto inmediatamente y respeta el resto del periodo pagado. Service for You no descuenta el mantenimiento.

auraRanksFor recibe al destinatario, la lista de intérpretes aliados y el instante. Usa distancia en el mundo, radio 148 y máximo por ID. Ignora fuentes muertas y actuaciones desactivadas o vencidas. refreshAuras pasa solo al héroe en esta versión. Para implementar grupos habrá que aportar las entidades aliadas y reevaluar por movimiento, muerte o desconexión en cada destinatario. El modo actual sigue siendo individual.

skillBonuses consume los rangos recibidos. Bragi multiplica el tiempo restante de recarga física y mágica y el casteo con mínimo 0,2. Idun añade recuperación cada 5 s. Los modificadores de defensa entran por skillGuard. El coste de los ataques se redondea una vez. Arrow Vulcan programa nueve disparos a intervalos de 140 ms mediante shoot. Cada flecha comprueba que el objetivo siga vivo al disparar y al llegar.

## Árbol, ofertas y promoción

Novice tiene First Aid gratuito de rango 1. Basic Skill suma un rango por nivel ganado hasta 9, con +1 VIT y +2 % de ATQ y MATK por rango. El resto de técnicas de principiante se aprende en Super Novice, que incorpora también las 57 técnicas de los seis oficios iniciales. Ver [sprint 26](SPRINT_26.md).

Thief inicia con Double Attack y daga. El sello de Assassin equipa un katar en su conjunto avanzado. Es de dos manos y duplica la probabilidad de crítico antes del tope del 75 %. Las dos maestrías requieren katar. Sonic Blow admite daga o katar y separa ocho impactos. Assassin Cross aporta Soul Breaker, Enchant Deadly Poison, Meteor Assault y Advanced Katar Mastery. Ver [árbol y requisitos generados](REFERENCIA.md#habilidades).

En [skills.js](../skills.js), book registra active, offensive, aura y passive. paths contiene IDs propios por profesión. sections combina ancestros y descendientes y trees aplana sus listas. Algunas condiciones need se sustituyen **después** de definir las habilidades. Consultar [la tabla efectiva](REFERENCIA.md#habilidades). tier busca la primera sección que contiene el ID. currentTier restringe el aprendizaje a la línea ya alcanzada.

Los topes de Job son 10 en Novice, 40 en Super Novice, 25 en las etapas ordinarias y 35 en las terminales. Cada etapa comienza en 1. Los puntos disponibles son respectivamente 9 automáticos, 39, 24 y 34. Las firmas son gratuitas.

Cada oferta sortea una sola vez el número de opciones. Para LUK efectiva, incluidos bonos por encima de 99, se usa `x = max(0, LUK − 1)²` y `f = x / (x + 6400)`. La probabilidad de quinta opción es `0,75 × f` (2,23 % con 15 y 45,01 % con 99). Consultar K, renovar o excluir conserva el cupo. El menú agrupa las reglas en una ayuda desplegable.

Las tiradas de poción curativa y miel por baja se multiplican por `1 + 0,5 × f`. El efecto es relativo y conserva la roja de la tercera baja, la exclusión de pociones en jefes y la distribución de grados. Las cajas y la probabilidad de +2 o +3 rangos conservan sus tablas.

1. Salvo en Novice, progress incrementa hero.offers una vez por cada nivel ganado y descarta la EXP sobrante al tope. chooseSkill conserva draftOptions al consultar K. Si ya no existen opciones legales, pone offers en cero.
2. canLearn exige estar en campo, pertenecer al árbol, rango disponible, ausencia de exclusión y desbloqueo. unlocked acepta un rango efectivo existente o todos los requisitos need cumplidos en una etapa alcanzada. rank suma el aprendido y un rango si cardSkills contiene el ID, hasta max.
3. drawOptions intenta asegurar acceso ofensivo inicial, especialización del oficio recién alcanzado, mejora y técnica nueva en ese orden mientras queden plazas. Completa con candidatos al azar sin repetir. El texto «Abre paso a» indica que se cruza un requisito individual. Otros requisitos pueden seguir pendientes.
4. resolveChoice valida la tarjeta y vuelve a comprobar canLearn. Fuera de Novice, rollSkillRanks sortea por opción +1 (95,8 %), +2 (4 %) o +3 (0,2 %). draftRanks conserva el resultado al consultar K. El marco indica la ganancia efectiva hasta el máximo. Renovar repite la tirada y Excluir solo reemplaza la opción descartada. Se descuenta una oferta, se borra el borrador y se llama de nuevo a progress.
5. Renovar parte con dos cargas, Excluir y Recuperar con una cada uno, más [talentos](DATOS.md#desbloqueos-permanentes). replaceDraft evita las tarjetas anteriores si puede, gasta solo si consigue novedad y excluye únicamente técnicas sin rango. Recuperar consume una elección y una carga para restaurar todo el HP y SP, incluso durante Berserk.

[promotionOptions](../progression.js) comprueba sello y ventana de Job. Las ofertas se resuelven antes del ascenso. Novice debe cambiar en 10 si puede. Super Novice solo puede pasar a Expanded en 40. En los demás oficios con sucesores solo se ofrece en 15 o 20. delayPromotion guarda el nivel rechazado. K permite volver al cambio en el tope. Si una recompensa cruza varias ventanas, la EXP excedente se aplica al seguir o se reinicia al ascender. Se conservan Base, atributos y habilidades, se reinicia Job a 1 y se repone SP. Los requisitos de misión de Job Changer son independientes del ascenso en aventura.

### Bifurcación de Mage

Mage muestra Wizard y Sage en K. Una vez elegido destino, sections excluye la rama hermana. Con dos sellos disponibles se requiere un destino explícito en promote. Sage hereda el equipo de Mage y prepara el grimorio en su conjunto. Professor hereda Mage y Sage. La vara del superviviente sigue reservada a Wizard y High Wizard.

- Free Cast reduce progresivamente la penalización de movimiento del 22 % hasta eliminarla en rango 3. Magic Rod devuelve 2 SP por rango al ejecutar un básico con vara o libro. Auto Spell usa básicos para disparar entre uno y tres impactos de un Bolt conocido y habilitado. Usa su propiedad y no vuelve a activar el básico.
- Spell Breaker busca un enemigo vivo en lanzamiento que no sea jefe. Anula mob.cast antes de que se libere la marca. Volcano, Deluge y Violent Gale aplican de tres a seis pulsos de fuego, agua o viento. Los dos primeros se fijan en el objetivo y el viento en la posición de lanzamiento.
- Double Casting se evalúa en release solo para los tres Bolt de Mage que consumen SP. Si se activa, later programa una repetición después de la ráfaga y conserva el elemento. Llama a use directamente para evitar recursión, costes o recargas adicionales. Si el primer objetivo murió busca otro en alcance. Memorize resta 8 % del tiempo por rango. Wall of Fog reduce el daño recibido dentro de su radio y Spider Web usa cc con las resistencias habituales.

## Rotación, estados y repeticiones

cooldownFor aplica al lanzar la reducción de ataques físicos de physicalAttacks (0,2 % por AGI, máximo 20 %) o la de conjuros (0,25 % por DEX y 1 % por decena, máximo 32 %). El resto conserva la recarga base. skillCooldown guarda el denominador de la barra y skillReady el instante de disponibilidad. La duración de lanzamiento se calcula aparte.

- syncSkills reúne técnicas aprendidas y las prestadas por cartas, filtra las activas y mantiene un cursor circular. toggleSkill cancela el cast de la técnica desactivada. Pasivas participan en skillBonuses, skillOnBasic o skillGuard. Play Dead y Berserk son manuales. Q intenta la primera manual conocida. F consume un ala recogida durante la aventura. El HUD permite seleccionar una concreta.
- updateSkills procesa strikes, fields, caducidad de pared y buffs, coste periódico de furia y recuperación. Berserk deja pasar básicos y bloquea nuevos lanzamientos. Un cast pendiente consume el paso y al completarse puede buscar un sustituto para un blanco muerto.
- La cola omite manuales, desactivadas, incompatibles, en espera, de coste mayor al SP máximo, sin objetivo o con ready falso. Si existe objetivo pero falta SP, reserva ese turno para la técnica y permite básicos. costFor considera fabricación de flechas y castTime escala por DEX.
- targetFor distingue autocuidado, prioridades de élite o jefe en Spiral Pierce y Falcon Assault, rango explícito y predeterminado. Los prefijos mg_ y wz_ usan 204 por defecto. release valida de nuevo, descuenta SP, fija skillReady, invoca use y dispara sonido y efecto. La amplificación mágica se consume en el lanzamiento elegible y se captura para los pulsos.
- later agenda funciones con fecha de run.time en hero.strikes. tickStrikes retira la cola anterior antes de ejecutarlas para conservar eventos nuevos. barrage separa impactos físicos 0,155 s y mágicos 0,175 s, descarta muertos y usa el empuje final en el último. perHitSound evita duplicar el sonido de salida.
- field captura posición y MATK, programa siguiente pulso, caduca en ocho segundos y admite hasta cuatro trampas simultáneas. tickFields exige presencia para activar una trampa. **Storm Gust** de rango r produce r ráfagas cada 0,47 s con radio 92 + 12r. Cada una recibe MATK × (2,8 + 0,4r) / r. A rango 5 el total teórico sobre un blanco que permanece dentro es 4,8 × MATK antes de tiradas y defensas. Verificar el número de daños separados y el total.
- drawSkillEffects, [effects.js](../effects.js) y drawEffect representan el resultado. Un efecto dibujado por sí solo no provoca daño. Las zonas y sus instantes de aplicación deben coincidir con lo que ve el jugador.

## Enemigos

[spawn](../enemies.js) copia las estadísticas de enemyBook. enemyStats deriva flee = nivel + AGI y hitRate = nivel + DEX. La especie proporciona dimensiones y HP ordinario. Cada enemigo conserva en route la región en que nació. El primer 7 % del tiempo usa las tres primeras especies para el sorteo corriente. Las apariciones forzadas y jefes siguen otras reglas.

### Referencia y combate

Las [76 fichas de referencia](REFERENCIA.md#fichas-de-referencia-de-ro) provienen de mob-data.js. enemyBook conserva los niveles y valores adaptados. Personajes y monstruos usan rollAttack, physicalChance y defenseFactor con límites propios. mobAffinity mantiene el grado 1 como base y promedia con la afinidad del grado superior cuando coincide la propiedad, limitando absorciones a cero antes de promediar. King Poring conserva Agua. El bestiario muestra la afinidad efectiva. Los ejemplos de botín original se mantienen separados de rewards.

### Cacerías opcionales

seedHunt elige un lugar alejado entre los sitios de tesoro libres en cada tramo. run.quarry apunta al objetivo. huntDeck reserva tres oportunidades de Dead Branch por expedición entre las regiones abiertas. Si hay menos de tres, permite repeticiones. Llegan con cuatro escoltas de la región visitada. El primero aparece al entrar. El siguiente requiere que haya transcurrido un 15 % del tramo desde la baja anterior, sitio libre y cinco plazas de población. Comparten hunt.awake y se activan al entrar a 255 unidades de cualquier miembro o dañarlo. La estrella violeta del radar marca al líder hasta su muerte. huntLeader habilita enemyCycles y premios propios. No modifica run.boss, run.stage, run.cleared ni abre portales. crossMap solo inicia otra cacería si quedan oportunidades.

### Escalado y densidad

La tabla base de **Media** está en [enemyDifficulty](../catalog.js). [Fácil y Difícil](SPRINT_24.md) aplican además los factores de la expedición. Cada fila se aplica al tramo donde nació el enemigo. Los factores de vida y daño se multiplican antes del redondeo. En jefes de dos fases se ajusta una sola vez la vida total antes de dividirla.

| Tramo | Vida común, élite y cacería | Vida de minijefe o MVP | Daño enemigo | Acierto físico |
| --- | --- | --- | --- | --- |
| 1 | ×1,10 | ×1,20 | ×1,03 | Sin cambio |
| 2 | ×1,15 | ×1,25 | ×1,04 | Sin cambio |
| 3 | ×1,28 | ×1,35 | ×1,08 | +5 puntos |

Sea t = max(0, 2p−1). HP ordinario antes de factores = HP de especie + 46 × p^1,34 + 35 × t². Un jefe usa 410, 1220 o 4140 según etapa. Multiplicar por el factor territorial y por variante, luego redondear. Esta base se fija al nacer. El MVP tiene 12 % más de velocidad base y suma 16 unidades al alcance de contacto. Se amplía el inicio de sus técnicas a distancia sin extender los arcos fuera del aviso.

Prontera usa 1 + 0,045 × combatBand(). Payon usa 1,34, Morroc 1,51 y Geffen 1,68. Ver [multiplicadores regionales](REFERENCIA.md#regiones). La amenaza ☠ avanza al 0, 10, 25, 40, 60 y 80 % de routeTime/duration, con independencia de la presión continua. [oleadas.js](../oleadas.js) define la mezcla por tramo. Cada 30 s rota el énfasis local. Desde el segundo tramo se reserva un 20 % de refuerzos de los anteriores de esa región. Las formaciones usan el mismo sorteo. Los primeros tres exploradores muestran especies locales.

Cada nivel de amenaza posterior al desbloqueo suma 3 % de la vida inicial y 1 a HIT y FLEE de la especie. refreshThreat ajusta también los enemigos vivos manteniendo su proporción de vida. Jefes, Mimic y líderes de ★ quedan fuera. El primer tramo de cada especie determina el nivel de referencia (1, 3, 4 o 5). El HUD anuncia el nivel activo con ☠.

Cada orden de aparición múltiplo de 19 después de 12 puede ser élite si la aparición es normal y sin especie forzada. HP élite × (2,4 + 0,6t). Para ordinarios tras los primeros ocho, una tirada bajo 0,08 + 0,08p produce sturdy, con HP × (1,55 + 0,45t). Si no, bajo 0,15 + 0,12p produce swift. La velocidad de base de los comunes se multiplica por 0,92 × (0,92 + 0,27p) y luego por 1,09 para élite o 1,24 para swift. Los jefes reciben persecución adicional de hasta 100 unidades/s al rezagarse.

[seedField y fieldWaves](../world.js) interpolan la tabla pressure de catalog.js con el reloj local. Los tramos recorren 1→3, 3→5 y 5→6 en ambos modos. El multiplicador density de la región se aplica a la tasa. La vida y el daño conservan el progreso global de la ruta.

| Nivel | Refuerzos/s antes del multiplicador | Tope ordinario | Detección |
|---|---|---|---|
| 1 | 0,6 | 55 | 600 |
| 2 | 1 | 80 | 640 |
| 3 | 1,6 | 120 | 690 |
| 4 | 2,4 | 175 | 750 |
| 5 | 3,6 | 270 | 810 |
| 6 | 5 | 400 | 870 |

scatterPatrols separa las patrullas al menos 145, 135 o 125 unidades según el tramo. Evita cofres y árboles. Tres exploradores se acercan al entrar. Las patrullas arrancan 60 unidades más allá de la distancia de detección y marchan al 13 % hasta acercarse, sufrir daño o alcanzar wake. Hay reposición lejana desde el segundo 36, cada 18 − 9p s. Las oleadas ordinarias prueban doce ángulos fuera de cámara. Si ninguno sirve, reinforcementPoint busca en el perímetro exterior con la misma distancia mínima y separación de obstáculos y enemigos. [Dead Branch](../ramas.js) reserva un sitio por tramo. El tiempo de sector controla aparición y cierre. El reloj de aventura controla las oleadas y la persecución. `endBranch` retira las unidades y sus marcas, acredita una única victoria con líder si corresponde y deja un premio físico. Ver [reglas](PLAN_COMBATE.md#183--dead-branch-y-objetivos).

enemyFormation intenta anillo abierto, cuña y flancos alternos desde el segundo 55 del primer tramo o 26 del resto, cada 34 − 16p s. Omite el intento si hay jefe o poco espacio. Toma índices 0, 2 y 3 módulo la longitud de la lista activa. Un líder puede tener apertura especial.

### Movimiento, impacto y zonas

El aro sobre el tirador precede al proyectil. La flecha tenue señala el sentido de una carga y su ancho visual es menor que el área real. El pulso de campo es visual, independiente del intervalo de daño. Los básicos se leen solo en la animación.

**Oleadas desde 18.1.** [roles.js](../roles.js) define perfiles, avisos e impactos de las 32 especies comunes. [patrones.js](../patrones.js) dirige los flancos, líneas, apoyos, teletransportes y charcos. `stepRole` inicia el ataque y `tickRoleAttack` ejecuta la marca de `mob.intent`. Los especiales también ocupan `mob.cast`. Solo el charco de muerte avanza por `updateMarks` de forma independiente. Jefes, escoltas e invocaciones conservan patrones clásicos. [Criterios del motor](PLAN_COMBATE.md#181--primer-tramo-de-prontera).

**Reglas clásicas**

moveEnemies opera con posiciones y radios continuos. Separa vecinos mediante celdas de 128 con paso de fila 64 y las ocho adyacentes. Los límites los dan fieldX y fieldY según región. El aturdimiento cancela attack y cast salvo la salva real. Los comunes y élites inician el golpe a radio + 36 y priorizan el contacto disponible sobre empezar a lanzar una técnica. Su preparación máxima es 140 ms o 70 ms a radio + 8. Los líderes de ★ y jefes conservan sus tiempos y radio + 22, o radio + 43 para King Poring, más 16 para los MVP. La ralentización aplica factor 0,45. Un golpe cuerpo a cuerpo comprueba alcance al iniciar y de nuevo en windup con margen 13. Élites, líderes ★ y jefes avisan con ×2 cada cinco segundos como máximo. El segundo golpe vuelve a comprobar alcance y precisión 190 ms después con factor 0,55. Pisotón, Golpe al suelo, Aplastamiento real y stun pueden interrumpir durante hasta 0,4 s. La VIT reduce ese tiempo y quedan 2 s de protección frente a otro stagger. recovery completa la animación y delay programa el siguiente ataque desde su inicio. meleeImpact resuelve los ataques de contacto.

pickEnemySkill usa fieldSpells, distancia, probabilidad y recarga para comunes. run.nextCaster separa inicios comunes por al menos 3,4 s. En el piloto usa chooseBossSkill. Los demás jefes y líderes de cacería siguen enemyCycles. [Tablas por especie](REFERENCIA.md#enemigos).

`markGround` convierte enemySpells[key] en una marca con zonas, multiplicador y age negativo. Los comunes multiplican el cast base por fieldSpells[kind].cast. La marca queda vinculada a mob.cast. updateMarks la descarta si el lanzador muere o el cast se interrumpe antes de liberar. Al cruzar cero llama una vez a releaseSpell. Después actualiza proyectiles o anillos y comprueba arming, linger y nextCheck. insideThreat evalúa geometría. Las marcas breves comprueban una vez, oil, mist y venom pueden repetir al segundo. Mantener drawThreats y la colisión coordinados.

`enemyDamage` sortea ATK entre min y max. Para comunes usa 4,2 + 0,73 × raíz(ATK) + 2,85p. Para jefe usa (10 + 3 × etapa) × 2 ATK / (min + max). Multiplicar por 1 + 0,1 × log₂(ATK medio / referencia), limitado al intervalo 0,87–1,14. Las referencias son 50, 90, 160 y 800 por etapa. Aplica multiplicador de técnica, región (regions[mob.route].attack), élite (1,5), segunda fase del piloto (1,12) o furia de Phreeoni y Orc Lord (1,32). hurt ignora daño durante invencibilidad. Un físico evitable pasa esquiva perfecta y una tirada de acierto de 80 + HIT − FLEE con piso de 15 %, más el bono del tramo y techo de 98 %. Tras cartas, aplica DEF o MDEF porcentual sin resta fija. Cada 10 VIT dan 1 punto de DEF, cada 10 INT dan 1 de MDEF o 2 en Mage. Los topes con equipo son 55 y 50 %. La recuperación pasiva usa piso(VIT/7). skillGuard resuelve pared, contraataque, Endure, evasión y modificadores. Un bloqueo puede dar 0,16 s de invencibilidad. Un daño efectivo da 0,16 s. enemyHit aplica estados y drenaje solo si el HP bajó.

### Piloto de Prontera y Payon

[El itinerario](../world.js) usa una secuencia independiente derivada de la semilla de la aventura. Prontera elige entre boss y alternate por tramo (8 itinerarios). Payon tiene dos guardianes por aventura. El tramo central alterna el terreno y su guardián. El tercer tramo conserva su MVP. El HUD, las apariciones y el registro de la aventura deben consultar la selección de esa partida. Ver [perfiles y técnicas](REFERENCIA.md#jefes-del-piloto).

[prepareBoss](../bosses.js) separa el radio de contacto de la escala del sprite. Salvo King Poring, Eddga, Phreeoni y Orc Lord, la primera barra recibe el 55 % redondeado de la vida del encuentro y la segunda recibe el resto. El golpe que rompe la primera se limita a la vida restante. secondBar cancela el ataque y sus marcas, limpia el control, cambia el patrón y protege al jefe durante 0,85 s. Solo al agotar la segunda barra se resuelven la baja, el botín y el avance.

[guardianes.js](../guardianes.js) gestiona los encuentros de Prontera. Las escoltas iniciales dependen de cada jefe. Los refuerzos periódicos se describen en [encuentros](#reservas-de-sp-y-encuentros). Los absorbidos y retirados desaparecen sin crédito. La prioridad del autoataque durante la absorción usa la distancia al borde del objetivo. Los ataques encadenados tienen pausas de 0,4 s y dejan 1,7 s de recuperación (2 s para King Poring). King Poring conserva una barra. `royalThreshold` limita el daño en las transiciones al 65 % y 30 %. `royalTransition` cancela el combo y protege durante 0,5 s sin pasar por la baja. Ver [fases y patrones](PLAN_COMBATE.md#182--prontera-completa).

Orc Hero lucha sin escoltas. Break Armor y Break Shield aumentan un 8 % el daño recibido durante 3 s sin acumularse. Orc Lord cambia de fase al 65 % y al 30 %. En la segunda forma dos filas de hasta cuatro unidades en total. Cada arquero vivo al iniciar Cold Bolt añade un círculo lateral. Una vez anunciada, la descarga se mantiene. Al entrar en la última fase se retiran las escoltas.

Phreeoni cambia de fase al 65 % y 30 % de vida. Regeneración tarda 2,8 s y recupera un 4 % de la vida máxima. Recibir un 2,2 % de la vida máxima en daño efectivo durante el lanzamiento interrumpe la cura y lo deja expuesto 2 s.

En Payon los guardianes usan dos fases y Eddga comparte la barra continua de King Poring. Su fase final deja una recuperación de 2,4 s. Los avisos de salto usan `landingCue`. El radio interior crece según el tiempo completo hasta el impacto, incluido el vuelo. El contraste de campos y flechas se regula por separado.

| Estado | Duración base | Resistencia | Efecto |
|---|---|---|---|
| Aturdimiento | 0,4 s | VIT | Interrumpe ataque y lanzamiento. Permite moverse. |
| Sangrado | 4 s | VIT | Suspende la recuperación pasiva. Resta 1,5 % de HP máximo por pulso sin bajar de 1 HP. |
| Silencio | 1,5 s | INT | Interrumpe el lanzamiento y bloquea habilidades. |
| Confusión | 3 s | INT | −10 de precisión y velocidad de lanzamiento ×0,75. |
| Ceguera | 4 s | LUK | −18 de precisión. Prevalece sobre Confusión en la tirada de acierto. |
| Maldición | 4 s | LUK | −20 % de daño infligido. |

Cada punto del atributo indicado acorta el estado en 0,6 % hasta un 55 %. Reaplicarlo mientras está activo no prolonga la duración. Los seis estados se limpian al cruzar el Warp. Veneno y lentitud mantienen sus reglas propias.

## Rutas y jefes

En las cuatro regiones, la aparición de enemigos, los cofres, la cacería y el Warp buscan tierra firme. Patrullas, escoltas, Mimics y jefes comparten la [navegación](MOTOR.md#movimiento-y-dibujo). El alcance y la detección se siguen midiendo en línea recta. La colisión con orillas y desniveles se aplica a desplazamientos, empujes y cargas. Los proyectiles y efectos de área conservan sus reglas. Prontera prioriza patrullas cercanas en cuatro de cada cinco intentos. A más de 1150 unidades y fuera de cámara, los comunes sin combate acumulan pasos de 100–142 ms. Pasadas 1550 unidades a espaldas de un personaje en marcha, hasta cuatro por segundo pueden regresar por el lado contrario, fuera de la vista y el radar, en suelo accesible. Se conserva la unidad con su HP, sin generar bajas ni premios. Se excluyen élites, invocaciones, Mimics, cacerías, jefes, objetivos y unidades en combate.

Cada jefe aparece tras 5 min de tramo en Clásico o 3 min en Rush. run.stage cuenta apariciones. run.cleared cuenta muertes. run.boss apunta al jefe destacado. La siguiente aparición espera a que concluya la transición del anterior. Al vencer uno se repone SP y, salvo Berserk, se cura el 38 % del HP máximo y se concede protección. La victoria exige tres encuentros resueltos y el MVP regional. El rango de combate mob.stage del MVP sigue siendo 4 para conservar fases, botín e inmunidad al hielo. El reloj puede superar la duración indicada.

Ver [tramos, poblaciones y jefes](REFERENCIA.md#regiones). itinerary lee regions[id].sectors. run.sector inicia en cero. update permite la aparición si run.stage coincide con run.sector y se alcanzó el tiempo. El golpe letal abre openPortal para los dos guardianes. El portal se acepta con R o el botón Warp listo. Si pasan 30 s de simulación, update llama a useWarp automáticamente. sectorTime resta sectorStart a run.time y se limita a sectorLength. routeTime suma los tramos terminados y rige dificultad y progresión. run.time sigue avanzando para estados y tiempo total. Las oleadas se detienen al aparecer el jefe. Sus invocaciones no dan EXP ni botín. Mientras el portal está listo no se generan enemigos y los cofres de Mimic dan suministros.

crossMap consume el portal una sola vez, recupera el botín especial, conserva Mimics vivos, limpia ataques, casteos, campos, impactos pendientes y amenazas. Centra al héroe con dos segundos de protección, actualiza el lienzo con paintSector y genera patrullas, una ★ y sitios de tesoro. Se conservan habilidades y estadísticas.

Cada tramo empieza sin cofres. Primer intento entre el 11 y el 19 % del tramo, siguientes cada 15–21,5 %. Se conservan hasta cinco a la vez sin caducar durante el tramo. El lugar necesita más de 450 unidades de separación del jugador y al menos 80 de los enemigos. checkTreasure usa distancia menor de 48. Un Mimic aparece junto al jugador, el sorteo gratuito suelta su premio y el cofre de provisiones dispersa material, miel, una poción de grado variable y, ocasionalmente, hierba verde o ala. El botín vuela 0,42 s y admite recogida desde los 0,55 s. Los premios del cofre que queden en el suelo al cambiar de tramo se pierden. El radar y el HUD consultan los cofres del tramo actual.

En las cuatro regiones el ala busca un destino válido con rivales a menos de 420 unidades. Si faltan, `wingLanding` acerca comunes disponibles desde más de 720 unidades hasta un anillo de 190–395. Conserva sus HP y tiempos de ataque. El objetivo escala con la población y tiene un máximo de 18. Respeta `distantCommon`, las rutas transitables, los campos de daño y los cofres. Nunca genera bajas ni enemigos nuevos.
