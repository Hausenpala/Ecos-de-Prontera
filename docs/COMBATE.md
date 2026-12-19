# Combate, decisiones y mundo

[Manual](../README.md) · [Tablas de contenido](REFERENCIA.md) · [Perfil y recompensas](DATOS.md) · [Orden de simulación](MOTOR.md#un-cuadro)

## Tres progresiones

[adventure.js](../adventure.js) define umbrales acumulados. [game.js](../game.js) entrega EXP en earnExperience y consume las diferencias entre umbrales en progress. Para BL y JL la barra muestra solo el excedente desde el último nivel. El coste al alcanzar el máximo es Infinity y se limpia el excedente.

| Nivel | EXP acumulada para nivel n, redondeada | Tope | Reinicio |
| --- | --- | --- | --- |
| Base, BL | 10 × (n−1)^2,2 | 99 | Nueva aventura |
| Oficio, JL | 40 × factor de etapa × (n−1)^1,6 | 20 | Nueva aventura y cada ascenso |
| Personaje, CL | 100 × (n−1)^1,8 | 100 | Persiste en characters por familia |

El factor de etapa es 1, 1,25 o 1,5 según la longitud de lineage. JL15 inicial requiere 2728 EXP, BL99 requiere 240269 y CL100 requiere 390970. Una cuarta etapa exige ampliar la tabla de factores tanto en producción como en el simulador.

### De una baja a la siguiente decisión

`damageMob` solo procesa una muerte si el objetivo seguía vivo. Suma una baja, invoca earnExperience y después collectLoot. La EXP se paga directamente. Sea p el menor entre 1 y run.time / run.duration. La tasa es 1 en Clásico o 2 en Rush, multiplicada por 3 para élite.

- **Base.** Redondear rewards[kind].base × tasa × tramo. El tramo vale 3 antes del 10 %, 8 hasta el 25 %, 13 hasta el 50 %, 9 hasta el 75 % y 6 después.
- **Job.** Redondear rewards[kind].job × tasa × ayuda × etapa. Sumar 300 por el jefe de etapa 1. Ayuda vale 1,25 si JL va por debajo de min(10, 1 + piso(40 × segundos desde ascenso / duración)), o 1 en el resto. La primera profesión usa 2,5 antes del 6 %, luego 1,4 hasta el 25 % y después 1. Las posteriores usan 0,86.
- **CL.** Por baja se pagan los segundos enteros desde la baja anterior, máximo 12, más 1 en bajas pares, 150 por jefe y 250 extra por el cuarto. Al salir se fija catchUp = 1 + min(0,5, (CL mayor − CL de salida) / 100). gainCharacterXP redondea el producto, limita la XP acumulada y actualiza run.clEarned. Estar quieto sin derrotar enemigos no produce pagos periódicos.

progress usa bucles mientras alcance la EXP, por lo que una sola baja puede cruzar varios hitos. Recalcula estadísticas y notifica puntos una vez por lote. Procesa las ofertas de habilidades antes del ascenso. El final por cuatro jefes se comprueba antes de progress en el mismo paso.

### Atributos y equipo

Se parte de 48 puntos. startingStats asigna 9 a tres atributos y 1 a los otros tres. Novice usa DEX, AGI y VIT, Swordsman STR, VIT y DEX, Thief STR, AGI y DEX, Archer DEX, AGI e INT, Mage INT, DEX y AGI. Subir v a v+1 cuesta 2 + piso((v−1)/10). remainingPoints valida enteros de 1 a 99 y devuelve −1 ante valores inválidos.

Cada índice i del presupuesto aporta 3 + piso(i/20). earnedPoints paga hasta 5 × piso(BL/5), con excepción del BL99 que paga hasta i=98. BL5 entrega 15 puntos. El presupuesto total a BL99 es 538, incluidos los 48 iniciales. La entrega cura 5 % del máximo redondeado hacia arriba salvo Berserk. [editStats y applyStats](../menus.js) editan un borrador. En ciudad se puede redistribuir y persistir. En campo solo se puede deshacer lo que aún no se ha confirmado.

`statsFor` combina hero.powers, gearModifiers y skillBonuses. `recalculate` conserva la proporción de HP redondeada hacia abajo y deja al menos 1 HP si se estaba vivo. El SP cambia por la diferencia de máximos y se limita al rango válido. Actualiza hero.stats, máximos y syncSkills. Al modificar una fuente de atributos llamar a recalculate y refrescar la UI, evitando sumar dos veces sobre hero.stats.

## Ataques del personaje

En las fórmulas siguientes, piso redondea hacia abajo. Los nombres coinciden con [statsFor](../adventure.js). Estas reglas son específicas del prototipo.

| Magnitud | Cálculo |
| --- | --- |
| Atributo ofensivo suavizado f(x) | x hasta 40. Después 40 + 0,68 × (x−40). |
| Principal y secundario | Arco, instrumento y látigo usan f(DEX) y STR. Otras armas usan f(STR) y DEX. La vara tiene golpe básico físico. |
| Base física | principal + piso((f(10 × piso(atributo principal real/10))/10)²) + piso(secundario/5) + piso(LUK/5) |
| Arma mínima | min(ATK del equipo, ATK del refinado + piso(DEX × (0,8 + 0,2 × nivel de arma))) |
| powerLow y power | (base física + arma mínima o ATK completo) × bonus.power × (1 + gear.damage/100) |
| magicLow y magic | Con I = f(INT), usar (I + piso(I/7)²) o (I + piso(I/5)²). Multiplicar por bonus.magic y, con vara o grimorio, por 1 + ATK/65. |
| Aprendizaje a | Solo novice usa max(0,(15−BL)/14). Resta 12a a la base de HP y 24a al rango de arco, añade 0,23a al retraso y reduce recuperación. |
| Intervalo de ataque | max(0,2 s, (job.delay + 0,23a) × arma × (1 − 4 AGI/1000) × bonus.interval). Lanza 1,13, espada de dos manos 1,09, daga 0,87, katar 0,95, resto 1. ASPD mostrado = piso(200 − 50 × intervalo). |
| Crecimiento g | min(24, (BL−1) × 0,30). HIT = 1 + piso(g) + DEX + bonos. FLEE usa AGI, equipo y bonos. |
| HP | piso(((job.hp − 12a + g × factor) × (1 + VIT/100) + gear.hp) × bonus.hp × modificador de Eddga). Familia sword usa 4,25, demás 3,8. Eddga multiplica por 0,8. |
| SP | gear.sp + piso((job.sp + g × factor) × (1 + INT/100) × bonus.sp). Vara o grimorio usan 2,4, demás 1,55. |
| Regeneración de SP/s | 3,4 con vara o grimorio, 2,65 para familia archer sin vara y 2,15 para el resto. Sumar piso(INT/6) × 0,42, SP máximo / 100 y bonus.regen. |
| Alcance | Puño 40, daga 47, una mano 55, dos manos 70 y lanza 82. Látigo 84 + piso(bonus.range/5) con barrido inicial de 126°. Dominio a dos manos añade 3 por rango a la espada. Arco, instrumento, vara y grimorio usan job.range, bonus.range y el aprendizaje aplicable. Cada 10 AGI suman 2 de alcance, hasta 20. |
| Crítico | min(0,75, (1 + gear.crit + piso(LUK × 0,3))/100 + bonus.crit). Con LUK efectiva ≥ 15 se habilita una quinta alternativa. |
| Velocidad y cast | Velocidad de marcha 123 × bonus.speed. Multiplicador de cast max(0,2, 1 − DEX/150). |

Cada nivel ganado de Job aporta +0,4 % al daño y cada tres niveles +1 HIT. pastJob conserva lo acumulado al ascender. Perfect Dodge suma piso(LUK/10) puntos porcentuales a la esquiva de cartas con tope del 20 %. Perfect Crit se tira en básicos físicos antes de CRIT con piso(LUK/12) puntos hasta el 8 %. Añade 0,35 al multiplicador crítico. Los [atributos de almas](DATOS.md#desbloqueos-permanentes) se aplican sobre estas reglas.

### Resolución física y mágica

autoAttack descuenta cooldown y retira la animación al llegar a min(0,284 s, intervalo). updateSkills tiene prioridad. Si no ocupa el paso y se cumplen los tiempos, nearestMonster usa distancia al borde, da preferencia al jefe en alcance salvo amenaza a 36 unidades o menos. swing orienta la animación. Arco, vara y grimorio impactan de inmediato sobre un objetivo. El básico melee anuncia durante 115 ms el sector del golpe, con ángulo total de 118° para daga y 154° para el resto, más 5° por decena de STR hasta 50° adicionales. La dirección se fija al iniciar y el centro sigue al héroe. El contacto se comprueba al impactar. Después se llama a skillOnBasic y se fija el próximo intervalo.

`damageMob(mob,base,force,magic,skill,allowCrit,element)` recibe daño ya multiplicado por el coeficiente de la habilidad. El valor por defecto de skill es verdadero.

1. Puede haber crítico físico en un básico o si se permite explícitamente. La probabilidad de impacto normal es 80 + HIT − FLEE del blanco + 10 para habilidad, limitada a 52…100 % o 58…100 % contra jefe. Magia y crítico omiten esa tirada.
2. Escoge una proporción uniforme entre mínimo/máximo y 1 del tipo de ataque. Multiplica base por esa proporción y por 1 − DEF/100 o 1 − MDEF/100. El crítico usa máximo, ignora defensa y multiplica por 1,4. Aura Blade modifica básicos. La carta king añade un factor 1,12 contra jefes.
3. Redondea con mínimo 1. Aplica impulso salvo jefe o Endure, muestra un número por impacto, alternando columnas, y procesa la muerte una vez. La animación de un proyectil no garantiza que el daño ocurra al final de su vuelo. Revisar la llamada real a hit o damageMob.

### Propiedades elementales

[elements.js](../elements.js) usa los diez tipos de la [tabla clásica de RateMyServer](https://ratemyserver.net/index.php?page=misc_table_attr) con defensa de nivel 1. La fila es el ataque y la columna es el objetivo. Los porcentajes negativos se convierten en inmunidad. La afinidad multiplica el daño saliente antes de redondear y el entrante tras DEF/MDEF y defensa blanda. Un cero impide el daño. Los números verdes indican ventaja y los grises resistencia.

- mobElements indexa todas las especies. enemyElements cubre acciones activas y golpes especiales. Los contactos comunes son neutrales.
- weaponCards y armorCards controlan qué cartas cambian la propiedad de una pieza. Una carta válida sustituye la propiedad del modelo. Enchant Poison sustituye temporalmente la del arma. Los críticos conservan las afinidades.
- release aplica skillElements o la propiedad del arma. withElement restaura el contexto al retornar. later y field capturan el elemento para proyectiles, impactos y pulsos. Un efecto dañino fuera de esa ruta debe indicar su propiedad a damageMob o usar el valor por defecto. El segundo golpe de Soul Breaker usa MATK neutral.
- El álbum muestra elementSummary, Atributos muestra arma y armadura, y K identifica el elemento fijo de la técnica.

## Auras de Archer

En [skills.js](../skills.js), grantSignature añade jobs[id].aura además de la firma de Bard y Dancer. syncSkills incluye auras en la barra, pero updateSkills las salta en la cola ofensiva. tickAuras descuenta el coste completo cada 3 s usando run.time, sin exigir objetivo. Apagar una técnica retira el efecto inmediatamente y respeta el resto del periodo pagado. Service for You no descuenta el mantenimiento.

auraRanksFor recibe al destinatario, la lista de intérpretes aliados y el instante. Usa distancia en el mundo, radio 148 y máximo por ID. Ignora fuentes muertas y actuaciones desactivadas o vencidas. refreshAuras pasa solo al héroe en esta versión. Para implementar grupos habrá que aportar las entidades aliadas y reevaluar por movimiento, muerte o desconexión en cada destinatario. El modo actual sigue siendo individual.

skillBonuses consume los rangos recibidos. Bragi multiplica el tiempo restante de recarga física y mágica y el casteo con mínimo 0,2. Idun añade recuperación cada 5 s. Los modificadores de defensa entran por skillGuard. El coste de los ataques se redondea una vez. Arrow Vulcan programa nueve disparos a intervalos de 140 ms mediante shoot. Cada flecha comprueba que el objetivo siga vivo al disparar y al llegar.

## Árbol, ofertas y promoción

Novice solo ofrece nv_basic (10 rangos, +2 VIT y +4 % de ATQ y MATK por rango) y nv_firstaid. Las cartas conservan su función de prestar técnicas. Super Novice abre Play Dead y Recovery. Los rangos se conservan al cambiar. Si las dos técnicas se completan antes de Job 20, sigue acumulando Job para el ascenso.

Thief inicia con Double Attack y daga. El sello de Assassin equipa un katar en su conjunto avanzado. Es de dos manos y duplica la probabilidad de crítico antes del tope del 75 %. Las dos maestrías requieren katar. Sonic Blow admite daga o katar y separa ocho impactos. Assassin Cross aporta Soul Breaker, Enchant Deadly Poison, Meteor Assault y Advanced Katar Mastery. Ver [árbol y requisitos generados](REFERENCIA.md#habilidades).

En [skills.js](../skills.js), book registra active y passive. paths contiene IDs propios por profesión. sections combina ancestros y descendientes y trees aplana sus listas. Algunas condiciones need se sustituyen **después** de definir las habilidades. Consultar [la tabla efectiva](REFERENCIA.md#habilidades). tier busca la primera sección que contiene el ID. currentTier restringe el aprendizaje a la línea ya alcanzada.

Job llega a 20 por etapa. Cada nivel par da un punto y Job 20 da dos, para un total de 11. No hay límite de técnicas distintas. Se ofrecen hasta cuatro alternativas o cinco con LUK efectiva de 15. Las firmas son gratuitas.

1. progress incrementa hero.offers según jobChoices, con dos al alcanzar el tope. chooseSkill conserva draftOptions al consultar K. Si ya no existen opciones legales, pone offers en cero.
2. canLearn exige estar en campo, pertenecer al árbol, rango disponible, arma compatible, ausencia de exclusión y desbloqueo. unlocked acepta un rango efectivo existente o todos los requisitos need cumplidos en una etapa alcanzada. rank suma el aprendido y un rango si cardSkills contiene el ID, hasta max.
3. drawOptions intenta asegurar acceso ofensivo inicial, especialización del oficio recién alcanzado, mejora y técnica nueva en ese orden mientras queden plazas. Completa con candidatos al azar sin repetir. El texto «Abre paso a» indica que se cruza un requisito individual. Otros requisitos pueden seguir pendientes.
4. resolveChoice valida la tarjeta y vuelve a comprobar canLearn. rollSkillRanks sortea por opción +1 (95,8 %), +2 (4 %) o +3 (0,2 %). draftRanks conserva el resultado al consultar K. El marco indica la ganancia efectiva hasta el máximo. Renovar repite la tirada y Excluir solo reemplaza la opción descartada. Se descuenta una oferta, se borra el borrador y se llama de nuevo a progress.
5. Renovar parte con dos cargas, Excluir y Saltar con una cada uno, más [talentos](DATOS.md#desbloqueos-permanentes). replaceDraft evita las tarjetas anteriores si puede, gasta solo si consigue novedad y excluye únicamente técnicas sin rango. Saltar consume una elección y recupera 25 % de HP y SP con bloqueo de curación durante Berserk.

[promotionOptions](../progression.js) comprueba los sucesores directos de jobs.from, desbloqueo del perfil y JL mínimo de gates, actualmente 15. Se puede aplazar en delayPromotion y retomar desde K. promote valida el destino y el diálogo, conserva Base, atributos y habilidades, cancela ataque y cast, reinicia JL a 1 y Job XP a cero, registra stepAt, concede firma, aplica 0,85 s de invencibilidad, recalcula y repone SP. Al ascender se reinicia Job sin puntos adicionales. El historial jobPeak por oficio habilita misiones en Prontera.

### Bifurcaciones de Warrior y Thief

Warrior puede elegir Knight o Crusader. El sello de Crusader reserva crossguard. activeGear descarta el escudo mientras haya un arma a dos manos. weaponNeeded filtra las técnicas que requieren escudo al elegirlas y al usarlas. skillGuard comprueba el equipo antes de bloquear o reflejar daño físico. Holy Cross impacta dos veces y Grand Cross recalcula el centro de la cruz en cada uno de sus tres pulsos, separados por 360 ms. Paladin recibe Shield Chain con escudo (cinco impactos) o Pressure sin él. Gospel usa el mantenimiento de auras. Sacrifice requiere un enemigo próximo y más HP que el coste del 8 % redondeado hacia arriba.

Thief puede elegir Assassin o Rogue. El sello de Rogue reserva damascus. Raid y Close Confine usan cc. Back Stab gana un 40 % contra enemigos aturdidos, expuestos o durante Chase Walk. Strip Armor y Full Strip aplican durante cinco segundos el mayor valor por efecto. damageMob consulta armorLoss para daño físico y hurt aplica attackLoss al daño entrante.

Plagiarism guarda en hero.imprint el elemento del último hechizo que atravesó las defensas. skillOnBasic programa un impacto mágico adicional contra el mismo blanco cada cuatro básicos. Preserve impide que un elemento neutral sustituya la copia de otro elemento y reduce el ciclo a tres básicos. El eco no dispara otro básico ni consume SP. La copia dura esa aventura.

### Bifurcación de Mage

Mage muestra Wizard y Sage en K. Una vez elegido destino, sections excluye la rama hermana. Con dos sellos disponibles se requiere un destino explícito en promote. Sage hereda el equipo de Mage y prepara el grimorio en su conjunto. Professor hereda Mage y Sage. La vara del superviviente sigue reservada a Wizard y High Wizard.

- Free Cast reduce progresivamente la penalización de movimiento del 22 % hasta eliminarla en rango 3. Magic Rod devuelve 2 SP por rango al ejecutar un básico con vara o libro. Auto Spell usa básicos para disparar entre uno y tres impactos de un Bolt conocido y habilitado. Usa su propiedad y no vuelve a activar el básico.
- Spell Breaker busca un enemigo vivo en lanzamiento que no sea jefe. Anula mob.cast antes de que se libere la marca. Volcano, Deluge y Violent Gale aplican de tres a seis pulsos de fuego, agua o viento. Los dos primeros se fijan en el objetivo y el viento en la posición de lanzamiento.
- Double Casting se evalúa en release solo para los tres Bolt de Mage que consumen SP. Si se activa, later programa una repetición después de la ráfaga y conserva el elemento. Llama a use directamente para evitar recursión, costes o recargas adicionales. Si el primer objetivo murió busca otro en alcance. Memorize resta 8 % del tiempo por rango. Wall of Fog reduce el daño recibido dentro de su radio y Spider Web usa cc con las resistencias habituales.

## Rotación, estados y repeticiones

cooldownFor aplica al lanzar la reducción de ataques físicos de physicalAttacks (0,2 % por AGI, máximo 20 %) o la de conjuros (0,25 % por DEX y 1 % por decena, máximo 32 %). El resto conserva la recarga base. skillCooldown guarda el denominador de la barra y skillReady el instante de disponibilidad. La duración de lanzamiento se calcula aparte.

- syncSkills reúne técnicas aprendidas y las prestadas por cartas, filtra las activas y mantiene un cursor circular. toggleSkill cancela el cast de la técnica desactivada. Pasivas participan en skillBonuses, skillOnBasic o skillGuard. Play Dead y Berserk son manuales. F intenta la primera manual conocida. El HUD permite seleccionar una concreta.
- updateSkills procesa strikes, fields, caducidad de pared y buffs, coste periódico de furia y recuperación. Berserk deja pasar básicos y bloquea nuevos lanzamientos. Un cast pendiente consume el paso y al completarse puede buscar un sustituto para un blanco muerto.
- La cola omite manuales, desactivadas, incompatibles, en espera, de coste mayor al SP máximo, sin objetivo o con ready falso. Si existe objetivo pero falta SP, reserva ese turno para la técnica y permite básicos. costFor considera fabricación de flechas y castTime escala por DEX.
- targetFor distingue autocuidado, prioridades de élite o jefe en Spiral Pierce y Falcon Assault, rango explícito y predeterminado. Los prefijos mg_ y wz_ usan 204 por defecto. release valida de nuevo, descuenta SP, fija skillReady, invoca use y dispara sonido y efecto. La amplificación mágica se consume en el lanzamiento elegible y se captura para los pulsos.
- later agenda funciones con fecha de run.time en hero.strikes. tickStrikes retira la cola anterior antes de ejecutarlas para conservar eventos nuevos. barrage separa impactos físicos 0,155 s y mágicos 0,175 s, descarta muertos y usa el empuje final en el último. perHitSound evita duplicar el sonido de salida.
- field captura posición y MATK, programa siguiente pulso, caduca en ocho segundos y admite hasta cuatro trampas simultáneas. tickFields exige presencia para activar una trampa. **Storm Gust** de rango r produce r ráfagas cada 0,47 s con radio 92 + 12r. Cada una recibe MATK × (2,8 + 0,4r) / r. A rango 5 el total teórico sobre un blanco que permanece dentro es 4,8 × MATK antes de tiradas y defensas. Verificar el número de daños separados y el total.
- drawSkillEffects, [effects.js](../effects.js) y drawEffect representan el resultado. Un efecto dibujado por sí solo no provoca daño. Las zonas y sus instantes de aplicación deben coincidir con lo que ve el jugador.

## Enemigos

[spawn](../enemies.js) copia las estadísticas de enemyBook. enemyStats deriva flee = nivel + AGI y hitRate = nivel + DEX. La especie proporciona dimensiones y HP ordinario. Cada enemigo conserva en route la región en que nació. El primer 7 % del tiempo usa las tres primeras especies para el sorteo corriente. Las apariciones forzadas y jefes siguen otras reglas.

### Patrullas en los campos abiertos

En Prontera se conservan la población inicial, el tope y el reloj. Las patrullas de reposición se ubican alrededor del jugador. Cada medio segundo recyclePatrols puede reubicar hasta cuatro enemigos a más de 2240 unidades, fuera del radar incluso con el zoom mínimo. Conserva su vida e identidad. Excluye al jefe, la cacería completa, los Mimics, invocaciones, enemigos muertos y acciones en curso. El sistema se detiene en el combate de jefe y cuando hay Warp. Las formaciones y los encuentros especiales mantienen sus reglas de proximidad.

Cada tramo sortea doce lugares de interés alrededor del punto de entrada. Los cofres posteriores gastan el mismo presupuesto y se ubican cerca del recorrido actual. Ir y volver por el mismo terreno no repone premios. El líder de cacería conserva su posición hasta despertar.

### Cacerías opcionales

seedHunt elige un lugar alejado entre los sitios de tesoro libres en cada tramo. run.quarry apunta al objetivo. Vocal, Vagabond Wolf, Desert Wolf y Kobold Leader aparecen con cuatro escoltas de su región. Comparten hunt.awake y se activan al entrar a 255 unidades de cualquier miembro o dañarlo. La estrella violeta del radar marca al líder hasta su muerte. huntLeader habilita enemyCycles y premios propios. No modifica run.boss, run.stage, run.cleared ni abre portales. crossMap renueva el encuentro.

### Escalado y densidad

Sea t = max(0, 2p−1). HP ordinario antes de factores = HP de especie + 46 × p^1,34 + 35 × t². Un jefe usa 410, 805, 1630 o 3600 según etapa. Multiplicar por el factor territorial y por variante, luego redondear. Estos valores se fijan al nacer.

Prontera usa 1 + 0,045 × run.sector. Payon usa 1,34, Morroc 1,51 y Geffen 1,68. Ver [multiplicadores regionales](REFERENCIA.md#regiones). El grupo de aparición combina mobs de la región con featured de cada tramo, lo que añade peso a las especies destacadas.

Cada orden de aparición múltiplo de 19 después de 12 puede ser élite si la aparición es normal y sin especie forzada. HP élite × (2,4 + 0,6t). Para ordinarios tras los primeros ocho, una tirada bajo 0,08 + 0,08p produce sturdy, con HP × (1,55 + 0,45t). Si no, bajo 0,15 + 0,12p produce swift. La velocidad de base de los comunes se multiplica por 0,92 + 0,27p y luego por 1,09 para élite o 1,24 para swift. Los jefes reciben persecución adicional de hasta 100 unidades/s al rezagarse.

[seedField y fieldWaves](../world.js) distribuyen patrullas en 6 × 5 celdas, excluyendo un radio inicial de 480. Se reponen desde el segundo 36, cada 18 − 9p s. La patrulla marcha al 13 % hasta acercarse, recibir daño o alcanzar wake. El límite es redondeo(54 + 226p^1,2). La tasa base es 0,4 + 1,55p + 1,42p⁴, modulada por oleada y densidad regional. Los lanzadores ordinarios tiran 1,12 veces su probabilidad de habilidad, con tope de 1.

enemyFormation intenta anillo abierto, cuña y flancos alternos desde el segundo 55 del primer tramo o 26 del resto, cada 34 − 16p s. Omite el intento si hay jefe o poco espacio. Toma índices 0, 2 y 3 de la lista regional. Un líder puede tener apertura especial.

### Movimiento, impacto y zonas

moveEnemies opera con posiciones y radios continuos. Separa vecinos mediante celdas de 128 con paso de fila 32 y las ocho adyacentes. El rango espacial depende de esas constantes. Los límites son X 150…3020, Y 148…2288. El aturdimiento cancela attack y cast salvo la salva real. El alcance inicial es radio + 22, o radio + 43 para King Poring. La ralentización aplica factor 0,45. Un golpe cuerpo a cuerpo comprueba alcance al iniciar y de nuevo en windup con margen 13. Solo impacta una vez. recovery completa la animación y delay programa el siguiente ataque desde su inicio. meleeImpact resuelve los ataques de contacto.

pickEnemySkill usa fieldSpells, distancia, probabilidad y recarga para comunes. run.nextCaster separa inicios comunes por al menos 3,4 s. Para jefes recorre enemyCycles, con excepciones de rango, curación de Angeling y furia de Eddga al bajar del 30 %. [Tablas por especie](REFERENCIA.md#enemigos).

`markGround` convierte enemySpells[key] en una marca con zonas, multiplicador y age negativo. Los comunes multiplican el cast base por fieldSpells[kind].cast. El fuego de Eddga es instantáneo. La marca queda vinculada a mob.cast. updateMarks la descarta si el lanzador muere o el cast se interrumpe antes de liberar. Al cruzar cero llama una vez a releaseSpell. Después actualiza proyectiles o anillos y comprueba arming, linger y nextCheck. insideThreat evalúa geometría. Las marcas breves comprueban una vez, oil, mist y venom pueden repetir al segundo. Mantener drawThreats y la colisión coordinados.

`enemyDamage` sortea ATK entre min y max. Para comunes usa 4,2 + 0,73 × raíz(ATK) + 2,85p. Para jefe usa (10 + 3 × etapa) × 2 ATK / (min + max). Aplica multiplicador de técnica, región (regions[mob.route].attack), élite (1,5) y furia (1,32). hurt ignora daño durante invencibilidad. Un físico evitable pasa esquiva perfecta y precisión limitada al 15…98 %. Tras cartas, aplica DEF o MDEF porcentual sin resta fija. Cada 10 VIT dan 1 punto de DEF, cada 10 INT dan 1 de MDEF o 2 en Mage. Los topes con equipo son 55 y 50 %. La recuperación pasiva usa piso(VIT/7). skillGuard resuelve pared, contraataque, Endure, evasión y modificadores. Un bloqueo puede dar 0,16 s de invencibilidad. Un daño efectivo da 0,24 s. enemyHit aplica estados y drenaje solo si el HP bajó.

King Poring abre con jellyFan de agua, cinco proyectiles o siete por debajo del 40 % de HP. El abanico queda fijado al iniciar el aviso, se mueve a 310 unidades/s y solo conecta una vez por salva. Alcance de activación 540, daño ×1,10 y casteos ×0,8. La recarga entre inicios es 2,42–2,78 s o 1,85–2,21 s al entrar en la última fase.

## Rutas y jefes

Cada jefe aparece tras 5 min de tramo en Clásico o 2 min 30 s en Rush. run.stage cuenta apariciones. run.cleared cuenta muertes. run.boss apunta al jefe destacado. La siguiente aparición espera a que concluya la transición del anterior. Al vencer uno se repone SP y, salvo Berserk, se cura el 38 % del HP máximo y se concede protección. La victoria exige cuatro muertes. El reloj puede superar la duración indicada.

Ver [tramos, poblaciones y jefes](REFERENCIA.md#regiones). itinerary lee regions[id].sectors. run.sector inicia en cero. update permite la aparición si run.stage coincide con run.sector y se alcanzó el tiempo. El golpe letal abre openPortal para los tres primeros jefes. El portal se acepta con R o el botón Warp listo. sectorTime resta sectorStart a run.time y se limita a sectorLength. routeTime suma los tramos terminados y rige dificultad y progresión. run.time sigue avanzando para estados y tiempo total. Las oleadas se detienen al aparecer el jefe. Sus invocaciones no dan EXP ni botín. Mientras el portal está listo no se generan enemigos y los cofres de Mimic dan suministros.

crossMap consume el portal una sola vez, recupera el botín especial, conserva Mimics vivos, limpia ataques, casteos, campos, impactos pendientes y amenazas. Centra al héroe con dos segundos de protección, actualiza el terreno con loadSector y genera patrullas y cofres. Se conservan habilidades y estadísticas.

Cada siembra inicia cuatro cofres y una lista de ubicaciones. Se intenta reponer uno cada duración/12 antes del final, con menos de cinco presentes y ubicaciones disponibles. checkTreasure usa distancia menor de 48. Un Mimic aparece junto al jugador, un sorteo gratuito abre la recompensa, y las provisiones dan materiales, 18 % de HP salvo Berserk y 12 SP. El radar y el HUD consultan los cofres del tramo actual.
