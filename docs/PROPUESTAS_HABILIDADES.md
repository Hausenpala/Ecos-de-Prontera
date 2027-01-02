# Propuestas de habilidades · Decisiones por técnica

[Visión de conjunto](REVISION_HABILIDADES.md) · [Catálogo por profesión](CATALOGO_HABILIDADES.md) · [Material gráfico](EFECTOS_RO.md)

Contraste de las secciones A–D del catálogo v2 con las definiciones cargadas en Survivors. Las decisiones describen prototipos posibles. Ninguna de estas filas se activó en el juego. Los enlaces de iRO Wiki sirven de referencia para el nombre y la idea de origen. Los cambios de balance se plantean para este juego.

## A. Las 24 adiciones

Las altas nuevas necesitan además entrada en la rama correspondiente de skills.js o professions.js, icono y control de requisitos. Conservar la estructura de [registro](../disciplines.js#L288). Una incorporación a primera clase también llega a Super Novice, por lo que conviene medir si diluye sus elecciones.


| Técnica y fuente | Decisión | Archivos y arte | Riesgo o condición |
| --- | --- | --- | --- |
| [Thief · Back Slide](https://irowiki.org/wiki/Back_Slide) | Ensayar manual. Esquiva con dirección elegida, diferenciada de Hiding. Una recarga independiente. | skills.js, game.js, world.js · pose de retirada y estela de invincibleoff2 | Validar destino y trayectoria contra obstáculos. Nunca decidir el salto automático por el jugador. |
| [Thief · Sand Attack](https://irowiki.org/wiki/Sand_Attack) | Alternativa defensiva. Reducir HIT en cono corto. No superponer otro veneno. | skills.js, disciplines.js, game.js · dust.str | Conservar suelo de acierto. Evitar inmunidad por FLEE contra élites. |
| [Swordman · HP Recovery While Moving](https://irowiki.org/wiki/HP_Recovery_While_Moving) | Probar como mejora de sm_recovery. sm_moving ya reduce empuje en marcha y no cura. | skills.js, professions.js · recovery.str | Media recuperación al moverse. Conservar ventaja por parar y vigilar curación pasiva acumulada. |
| [Mage · Frost Diver](https://irowiki.org/wiki/Frost_Diver) | Ensayar control de un blanco. Distinguir ralentización de Cold Bolt y petrificación de Stone Curse. | skills.js, combat.js, effects.js · icearrow.tga y freeze.str | Los golpes siguientes rompen el hielo. Respetar Endure y límites de jefes. El icono actual de nova usa Frost Diver. |
| [Mage · Soul Strike](https://irowiki.org/wiki/Soul_Strike) | Ensayo de espíritu guiado a un blanco. Napalm Beat cubre ya la explosión pequeña. | skills.js, effects.js, elements.js · comparar el impacto de Napalm | Repartir el total entre proyectiles y evitar copiar la cadencia de Bolt. |
| [Mage · Sight](https://irowiki.org/wiki/Sight) | Posponer como técnica independiente. Integrar revelado al pasar a Sight Blaster si hay suficientes ocultos. | skills.js, combat.js, enemies.js · fireorb.bmp | Ruwach revela en órbita. Super Novice accedería a ambos y duplicaría la utilidad. |
| [Acolyte · Pneuma](https://irowiki.org/wiki/Pneuma) | Existe al_pneuma. Ensayar primero una nube personal, después una zona fija como variante. | professions.js, disciplines.js, effects.js · pneuma1–3.str | Distinguir disparos físicos, hechizos y golpes. No sumar invulnerabilidad a Safety Wall. |
| [Acolyte · Decrease AGI](https://irowiki.org/wiki/Decrease_AGI) | Ensayar soporte contra el enemigo veloz con mayor riesgo de contacto. | professions.js, disciplines.js, enemies.js · slowp.str | Penalización limitada y resistencia de jefes. Evitar multiplicar slows cada cuadro. |
| [Merchant · Crazy Uproar](https://irowiki.org/wiki/Crazy_Uproar) | Ya está bajo mc_loud, Loud Exclamation. Enlazar STR temporal con el siguiente gasto de carro. | professions.js, disciplines.js · loud.str | Contabilizar una única vez el bono de STR y la carga de carro. |
| [Assassin · Venom Splasher](https://irowiki.org/wiki/Venom_Splasher) | Piloto recomendado. Marcar un blanco, estallar al morir o vencer el plazo. Entrada alternativa a daño de masas. | skills.js, disciplines.js, effects.js · venomsplasher.str y venomsplasherafter.str | Una detonación por marca, sin contagio en la primera prueba. Venom Catalyst ya propaga veneno. |
| [Assassin · Poison React](https://irowiki.org/wiki/Poison_React) | Existe as_react en guard. Comparar activación por evasión en evade con la actual al recibir presión. | professions.js, disciplines.js, game.js · poisonreact.str | Compartir los 5 s actuales para evitar dos respuestas al mismo ataque. Medir con AGI alta. |
| [Wizard · Sight Blaster](https://irowiki.org/wiki/Sight_Blaster) | Probar una sola carga de empuje defensivo. Ruwach es contacto sostenido. | skills.js, combat.js, effects.js · fireorb.bmp y shockwave.str | Evitar expulsar jefes, objetivos de misión o encadenar empujes. |
| [Wizard · Water Ball](https://irowiki.org/wiki/Water_Ball) | Probar una descarga enfocada que reasigne los golpes restantes al morir el blanco. | skills.js, effects.js, elements.js · bubble_a.bmp | Deluge está en Sage, rama hermana. No exigir una combinación inaccesible en solitario. |
| [Wizard · Fire Pillar](https://irowiki.org/wiki/Fire_Pillar) | Trampa con detonación retardada, diferenciada del contacto repetido de Fire Wall. | skills.js, effects.js · firepillar.str y firepillarbomb.str | Limitar columnas vivas y no sumar una instancia por cada criatura. |
| [Sage · Hocus-pocus](https://irowiki.org/wiki/Hocus-pocus) | Ensayar selección entre tres efectos conocidos con peso fijo. El icono actual ilustra nv_jack. | skills.js, disciplines.js, professions.js · spell.str | Excluir premios, ejecución, copia y autocasteo recursivo. Usar azar de juego reproducible. |
| [Sage · Dispell](https://irowiki.org/wiki/Dispell) | Aplazar hasta catalogar buffs enemigos removibles. Spell Breaker interrumpe casteos y Ganbantein limpia terreno. | skills.js, bosses.js, enemies.js · 디스펠.str | Separar protecciones de fase y mejoras opcionales. No gastar SP si no hay objetivo. |
| [Professor · Indulge](https://irowiki.org/wiki/Indulge) | Rediseño opcional de pf_exchange. Ya regenera SP al quedar bajo 35 %. Probar intercambio HP por SP solo con reserva segura. | professions.js, disciplines.js · recovery.str y texto de recurso | El coste va antes de restaurar. Evitar muerte accidental, curación recursiva y convivencia con otro generador gratuito. |
| [Hunter · Blast Mine](https://irowiki.org/wiki/Blast_Mine) | Comparar con Land Mine, Claymore y sn_detonate. Priorizar empuje táctico o la evolución Mine Network, no ambas a la vez. | skills.js, disciplines.js, effects.js · blastmine.str | Limitar una propagación por trampa y resolver el préstamo de icono de sn_detonate. |
| [Hunter · Shockwave Trap](https://irowiki.org/wiki/Shockwave_Trap) | Ofrecer retraso breve de la siguiente habilidad menor en lugar de drenar un SP enemigo inexistente. | skills.js, roles.js, guardianes.js · hunter_shockwave_blue.str | No interrumpir acciones telegráficas ya iniciadas ni permitir bloqueo permanente. |
| [Hunter · Detect](https://irowiki.org/wiki/Detect) | Integrar marca para el halcón en ht_falcon. Ajustar el préstamo de icono a ac_precise si se independiza. | skills.js, professions.js · sprite falcon y marca de foco | Evitar bono universal de daño, otro compañero o una tirada de Blitz duplicada. |
| [Lord Knight · Parrying](https://irowiki.org/wiki/Parry) | Ya existe lk_parry con condición de espada a dos manos. Probar una carga de respuesta tras una parada real. | professions.js, disciplines.js, equipment.js · autocounter.str | Consumir una sola vez. No desencadenar reflejos mutuos ni eclipsar la rama de escudo. |
| [Bard · A Whistle](https://irowiki.org/wiki/Perfect_Tablature) | Comparar una nueva aura de FLEE con las auras actuales. Hacer que suene una nota al esquivar. | skills.js, disciplines.js, professions.js · note_1.str | Respetar límite de intérpretes, dos auras por personaje y recarga interna. El icono está en ba_rhythm. |
| [Dancer · Wink of Charm](https://irowiki.org/wiki/Charming_Wink) | Posponer hasta disponer de facciones y propiedad de las bajas. Controlar un común temporalmente. | skills.js, enemies.js, combat.js, professions.js · marca de estado | Excluir líderes, objetivos de evento y élites. Resolver colisión y botín sin duplicarlo. Icono prestado a dc_momentum. |
| [Bard y Dancer · Loki’s Wail](https://irowiki.org/wiki/Classical_Pluck) | Reservar para cooperación. Zona coordinada que bloquea solo el inicio de técnicas menores. | skills.js, roles.js, combat.js · note_1.str y silence.str | Bard y Dancer son ramas excluyentes. Evitar una habilidad sin uso en solitario o anular jefes. |

## B. Los 19 cambios


| Técnica | Tipo | Criterio | Archivos, arte y riesgo |
| --- | --- | --- | --- |
| [kn_spearboomerang](CATALOGO_HABILIDADES.md#kn_spearboomerang) | Mixto · piloto | Hoy golpe lineal. Probar lanza de ida y vuelta con presupuesto inicial 50/50. Máximo un impacto por blanco y trayecto. | skills.js, effects.js · spearboomerang.str. Validar retorno con jugador en movimiento y objetivo muerto. |
| [hw_gravitation](CATALOGO_HABILIDADES.md#hw_gravitation) | Mixto · piloto | Cinco pulsos con slow. Añadir atracción gradual compartida con Phreeoni conservando el total. | skills.js, combat.js, bosses.js · twirl_soft.bmp. Limitar desplazamiento, no mover anclados. |
| [cg_tarotcard](CATALOGO_HABILIDADES.md#cg_tarotcard) | Mixto · piloto | Hoy pulsa daño con 35 % de aturdimiento o lentitud. Mostrar resultado. Probar luego daño, debuff, control y protección con pesos explícitos. | skills.js, effects.js · icono y estados existentes. Medir utilidad media y evitar cartas ilegibles en hordas. |
| [as_venomdust](CATALOGO_HABILIDADES.md#as_venomdust) | Regla · integrar | Conservar el campo. Vincular su propagación a asc_catalyst, que ya alcanza tres vecinos con espera interna. | skills.js, disciplines.js · venomdust.str. Evitar heredar una muerte varias veces. |
| [lk_headcrush](CATALOGO_HABILIDADES.md#lk_headcrush) | Regla · condicional | Contagiar sangrado a un solo vecino al morir. Confirmar antes que el sangrado conserve dueño. | skills.js, game.js, disciplines.js · cwound.str. No activar contagio desde la copia. |
| [as_grimtooth](CATALOGO_HABILIDADES.md#as_grimtooth) | Mixto · probar | Añadir dos ramas en rangos altos repartiendo potencia entre líneas. | skills.js, effects.js · earthhit.str. Identificar blancos repetidos en la bifurcación. |
| [as_cloaking](CATALOGO_HABILIDADES.md#as_cloaking) | Regla · probar | Armar una emboscada al salir del sigilo, con consumo al primer ataque directo. | skills.js, disciplines.js · brillo breve de slash01.tga. No consumir con veneno previo ni reactivar al refrescar. |
| [wz_quagmire](CATALOGO_HABILIDADES.md#wz_quagmire) | Regla · reservar | Ensayar una sola vulnerabilidad mientras el objetivo siga dentro. Evaluar primero las interacciones elementales actuales. | skills.js, elements.js · quagmire.str. Evitar acumular múltiples zonas y amplificar además Lex. |
| [ht_falcon](CATALOGO_HABILIDADES.md#ht_falcon) | Visual · ya cubierto | drawSkillEffects ya mantiene el ave en vuelo y usa dive. Conservar el disparador por LUK. Revisar solo lectura de la picada. | skills.js · clips falcon. No crear un segundo ataque autónomo. |
| [cg_moonlit](CATALOGO_HABILIDADES.md#cg_moonlit) | Mixto · prueba posterior | Convertir el empuje radial en ventana protectora móvil de duración breve. | skills.js, effects.js · moonlight_1.str. Un empuje por enemigo y activación. |
| [pf_doublecasting](CATALOGO_HABILIDADES.md#pf_doublecasting) | Regla · ya cubierto | release ya redirige al morir el blanco mediante targetFor. Añadir una prueba con muerte durante la espera. | skills.js · proyectiles Bolt actuales. Verificar que la copia conserve dueño y no se replique. |
| [lk_berserk](CATALOGO_HABILIDADES.md#lk_berserk) | Regla · reservar | Bajas naturales prolongan la duración dentro de un máximo por uso. | skills.js, game.js · 버서크.str. Conservar coste de HP, excluir invocaciones y evitar renovación indefinida. |
| [sm_bash](CATALOGO_HABILIDADES.md#sm_bash) | Regla · variante | La onda y Fatal Blow ya existen. Probar un premio por empujar contra obstáculo real. | skills.js, enemies.js, world.js · bashHit. Una bonificación por colisión, sin doble aturdimiento. |
| [sm_provoke](CATALOGO_HABILIDADES.md#sm_provoke) | Mixto · futuro | Ampliar su intercambio de daño con marca que atraiga comunes cercanos al tanque. | skills.js, enemies.js · provoke.str. Evitar cambiar aggro de un jefe en plena carga. Mayor valor con party. |
| [ac_chargearrow](CATALOGO_HABILIDADES.md#ac_chargearrow) | Regla · probar | Primer objetivo empujado golpea a un vecino una sola vez. | skills.js, combat.js, enemies.js · flecha actual. No comprobar todos contra todos por cuadro. |
| [mg_energycoat](CATALOGO_HABILIDADES.md#mg_energycoat) | Regla · probar | Cambiar mitigación temporal fija por una curva de SP con suelo de seguridad. | skills.js, disciplines.js · energycoat.str. Probar con Indulge y reserva de Heal, evitando bucles. |
| [mg_coldbolt](CATALOGO_HABILIDADES.md#mg_coldbolt) | Regla · condicional | Control adicional solo si el objetivo tiene estado mojado verificable. Usar estímulo que Mage pueda obtener. | skills.js, elements.js, combat.js · icearrow.tga. Limitar duración. Agua como elemento defensivo no significa mojado. |
| [al_heal](CATALOGO_HABILIDADES.md#al_heal) | Regla · ajustar | Ya apunta al aliado más herido. Incorporar la prioridad de emergencia propia definida en la revisión. | skills.js, disciplines.js · cure.str. Evitar gastar dos veces o romper el orden tras la emergencia. |
| [tf_pickstone](CATALOGO_HABILIDADES.md#tf_pickstone) | Visual · opcional | Conservar radio y efecto sobre pociones. Mostrar solo una breve atracción de los objetos próximos. | drops.js, effects.js · brillo compartido. Evitar una partícula por objeto en pantalla. |

## C. Las 14 evoluciones propias

Las catorce parejas pertenecen a una misma trayectoria posible según el catálogo actual. Esto verifica el acceso por linaje, no que se puedan maximizar siempre en una expedición. El orden aleatorio de elecciones y los requisitos consumen puntos. Una primera prueba debería ofrecer una sola evolución opcional al completar los dos máximos efectivos y conservar la posibilidad de seguir con la configuración actual. Mostrar el resultado antes de elegirlo. Probar con las estructuras de la expedición y evitar añadir datos persistentes durante el piloto.


| Evolución | Pareja y rangos reales | Decisión | Archivos, arte y límite |
| --- | --- | --- | --- |
| Deadly Epidemic | [as_venomdust](CATALOGO_HABILIDADES.md#as_venomdust) ×5 + [asc_edp](CATALOGO_HABILIDADES.md#asc_edp) ×5 | Unificar con Venom Catalyst o Splasher. No activar los tres mecanismos de propagación. | disciplines.js, skills.js · venomdust.str. Límite global de cadenas por muerte. |
| Spiral Barrage | [kn_spearboomerang](CATALOGO_HABILIDADES.md#kn_spearboomerang) ×4 + [lk_spiralpierce](CATALOGO_HABILIDADES.md#lk_spiralpierce) ×5 | Probar tras verificar el retorno. Penetrar por trayecto y concentrar una fracción del daño al volver. | skills.js, effects.js · spearboomerang.str y pierce.str. Una sola lanza activa por lanzamiento. |
| Cataclysm | [wz_meteorstorm](CATALOGO_HABILIDADES.md#wz_meteorstorm) ×5 + [hw_gravitation](CATALOGO_HABILIDADES.md#hw_gravitation) ×5 | Probar tras estabilizar la atracción. Concentrar meteoros sobre el área durante una ventana breve. | skills.js, combat.js · meteor1.str y remolino. No duplicar el daño íntegro del campo. |
| Falcon Frenzy | [ht_blitzbeat](CATALOGO_HABILIDADES.md#ht_blitzbeat) ×5 + [sn_falconassault](CATALOGO_HABILIDADES.md#sn_falconassault) ×5 | Encadenar blancos con el mismo compañero. Aprovechar INT y DEX del halcón. | skills.js · fly y dive. Excluir procs de procs. En jefe solitario no multiplicar impactos. |
| Mine Network | [ht_landmine](CATALOGO_HABILIDADES.md#ht_landmine) ×5 + [ht_claymoretrap](CATALOGO_HABILIDADES.md#ht_claymoretrap) ×5 | Primer piloto recomendado. Un par de trampas vecinas puede enlazarse una vez por colocación. | skills.js, disciplines.js · landmine.str y claymore.str. Compartir bloqueo con sn_detonate para impedir ciclos. |
| Arcane Cascade | [sa_autospell](CATALOGO_HABILIDADES.md#sa_autospell) ×5 + [pf_doublecasting](CATALOGO_HABILIDADES.md#pf_doublecasting) ×5 | Permitir un eco con propiedad explícita en el Bolt original. Ver antes la redirección de Double Casting. | skills.js, disciplines.js · Bolt existente. El eco no activa otro eco ni Auto Spell. |
| Blade Vortex | [as_sonicblow](CATALOGO_HABILIDADES.md#as_sonicblow) ×5 + [asc_katar](CATALOGO_HABILIDADES.md#asc_katar) ×5 | Opción de área a cambio de parte de la potencia del impacto concentrado. | skills.js, effects.js · sonicblow.str y slash01.tga. Una ráfaga visual por lanzamiento. |
| Harmonic Wave | [ba_dissonance](CATALOGO_HABILIDADES.md#ba_dissonance) ×4 + [ba_poembragi](CATALOGO_HABILIDADES.md#ba_poembragi) ×3 | Sincronizar una onda con el pago periódico de la canción. | skills.js · note_1.str. Una fuente activa, sin duplicar el pulso por aliado. |
| Glacial Resonance | [ba_frostjoke](CATALOGO_HABILIDADES.md#ba_frostjoke) ×3 + [ba_dissonance](CATALOGO_HABILIDADES.md#ba_dissonance) ×4 | Pulso adicional limitado a blancos congelados. Compite con Harmonic Wave por el mismo componente. | skills.js, combat.js · freeze.str. Definir si rompe el hielo una sola vez. |
| Critical Dance | [dc_uglydance](CATALOGO_HABILIDADES.md#dc_uglydance) ×4 + [dc_fortunekiss](CATALOGO_HABILIDADES.md#dc_fortunekiss) ×4 | Aplicar tirada crítica acotada a un barrido por pulso. | skills.js, disciplines.js · notas de Dancer. Evitar dos multiplicadores de LUK. |
| Burning Web | [pf_spiderweb](CATALOGO_HABILIDADES.md#pf_spiderweb) ×3 + [sa_volcano](CATALOGO_HABILIDADES.md#sa_volcano) ×5 | Candidato de control. Consumir la red ante fuego y convertirla en una quemadura breve. | skills.js, elements.js · spiderweb.tga y firehit.str. Distinguir encierro y detonación. |
| Thunder Blizzard | [wz_stormgust](CATALOGO_HABILIDADES.md#wz_stormgust) ×5 + [wz_jupitel](CATALOGO_HABILIDADES.md#wz_jupitel) ×5 | Ventana de descarga que consume el hielo. Comparar contra la ventaja elemental existente. | skills.js, combat.js · stormgust.str y lightning.str. No congelar otra vez en la misma cadena. |
| Counter Rush | [kn_autocounter](CATALOGO_HABILIDADES.md#kn_autocounter) ×3 + [kn_twohandquicken](CATALOGO_HABILIDADES.md#kn_twohandquicken) ×5 | Recompensar parada real con un contraataque acelerado de dos manos. | skills.js, disciplines.js · autocounter.str y twohand.str. Arbitar con Parry y evitar reflejos recursivos. |
| Elemental Cataclysm | [nova](CATALOGO_HABILIDADES.md#nova) ×5 + [buster](CATALOGO_HABILIDADES.md#buster) ×5 | Reservar para Expanded Super Novice. Alternar ambos elementos conservando las dos ventanas de lectura. | skills.js, effects.js · freeze.str y meteor2.str. Diferenciarlo de Cataclysm y no saturar el suelo. |

## D. Identidad por rama

| Familia | Decisión de diseño |
| --- | --- |
| Novice, Super y Expanded | Mantener el inicio breve. Las opciones especiales deben premiar combinaciones entre ramas, sin añadir pasivas obligatorias. |
| Swordman, Knight y Lord Knight | Separar la distancia de lanza, la velocidad de espada y la respuesta defensiva de dos manos. El retorno aprovecha el posicionamiento. |
| Crusader y Paladin | Auto Guard, Reflect Shield y devolución de escudo ya están registrados. Revisar el coste de sacrificio y el momento de bloquear antes de ampliar. |
| Thief, Assassin y Cross | Distinguir FLEE como fuente de contraataque, daño de katar y detonación dirigida. Un solo propietario de cada propagación. |
| Rogue y Stalker | Existen copia, desarme y preservación. Restringir la lista de técnicas copiables para que no dependan de cargas imposibles de obtener. |
| Archer, Hunter y Sniper | La penetración ya existe. Diferenciar control de espacio mediante trampas y escala INT, DEX y LUK para el halcón. |
| Bard, Dancer, Clown y Gypsy | Elegir entre pulso de apoyo y control, diferenciar Tarot de la secuencia musical. Reservar ensambles obligatorios para party. |
| Mage, Wizard y High Wizard | Separar proyectil, zona, impacto y control. El coste de la gravedad es posicionarse. Medir si solapa Storm Gust. |
| Sage y Professor | Elegir entre disipación, conversión HP/SP y ecos. Toda copia hereda el identificador de lanzamiento. |
| Acolyte, Priest y High Priest | Soporte de emergencia, control del espacio y selección de blancos. Aplicar primero las distinciones de no muertos y la variante de Lex de la revisión. |
| Monk y Champion | Elegir entre golpes continuos que habilitan combo, gasto a distancia o reserva de esferas para Asura. |
| Merchant, Blacksmith y Whitesmith | Carro, Weapon Perfection y Over Thrust Max ya existen. Separar economía de ciudad del gasto de recursos durante el combate. |
| Alchemist y Creator | Call Homunculus, apoyo de pociones y explosiones ya existen. Reforzar la elección entre mascota y químicos con recursos y señales diferenciadas. |
| Ninja | Distinguir cargas, lanzamientos, magia elemental y emboscada. El segundo pase de Huuma es un antecedente de balance para la lanza. |
| Gunslinger | Conservar las cinco familias de arma, la economía de monedas y sus ventanas de recarga. Señales breves para ráfagas y proyectiles legibles para granadas. |

## E. Primera prueba por valor de diseño

1. Verificar la referencia gráfica y la compatibilidad del icono. Extraer solo los recursos utilizados. Registrar el momento del daño por separado del efecto.
2. Probar Spear Boomerang con daño repartido, Venom Splasher sin contagio y la indicación visual del resultado de Tarot. Repetir con un jefe y una horda sin activar varias novedades a la vez.
3. Añadir la prueba de atracción y la variante de conversión de SP solo cuando se haya medido el grupo de referencia. Comparar con las técnicas disponibles en la misma rama.
4. Si la selección de trampas es viable, ofrecer Mine Network como única evolución de prueba. Los máximos reales se toman de la técnica, con el equipo y las condiciones bloqueados durante cada medición. Revisar economía, rendimiento y composición con Super Novice donde corresponda.
