# Ecos de Prontera — Diseño final del alcance inicial

## 1. Alcance y loop

Roguelite de 20 minutos: combate automático de Survivors, profesiones y objetos de Ragnarok Online, afijos y farmeo dirigido inspirados en Path of Exile. Prontera → personaje → equipo → bestiario → región/dificultad → expedición → botín → mejora. Rush de 10 minutos queda para después del balance normal. Se conservan WASD sin dash universal, ataque básico gratuito, HP/SP, cofres físicos, Mimics, Kafra y botín al morir. No hay sorteo obligatorio de profesión.

| Familia seleccionable | Evolución 1 | Evolución 2 | Identidad |
|---|---|---|---|
| Novice | Super Novice | Expanded Super Novice | Híbrido, adaptación y supervivencia |
| Swordsman | Knight | Lord Knight | Melee, espada o lanza |
| Archer | Hunter | Sniper | Distancia, halcón o trampas |
| Mage | Wizard | High Wizard | Elementos, control y casteo |

Solo estas cuatro líneas y doce estados. Expanded Super Novice es una evolución expandida, no una trascendencia oficial; se utiliza para igualar los dos hitos. Crusader, Sage, Bard, Dancer, Hyper Novice y demás profesiones quedan fuera. No se reproduce el renacimiento literal. Cada familia tiene su equipo y CL; comienza siempre en su propia clase base.

## 2. Progresión y matemática

Tres niveles: Character Level (CL, permanente individual, máximo 100), Base Level (BL, temporal, máximo 99), Job Level (JL, temporal por etapa). Zeny, almas, almacén y desbloqueos compartidos; equipo asignado exclusivamente a un personaje, no se presta durante la expedición. CL desbloquea equipo y refinamiento, no concede daño plano automáticamente. Se reinician BL/JL, habilidades y atributos adquiridos.

### Curvas iniciales reproducibles

- Base EXP acumulada: `round(10*(BL-1)^2.2)`.
- Job EXP acumulada por etapa: `round(40*s*(JL-1)^1.6)`, s = 1, 1.25, 1.50.
- Character EXP acumulada: `round(100*(CL-1)^1.8)`.
- Puntos de atributo por subida desde nivel n: `3+floor(n/20)`; coste desde atributo v: `2+floor((v-1)/10)`. Mantener 48 puntos iniciales. Tope inicial de atributo 99.
- Un punto de skill por JL ganado; el primer skill de clase base es gratuito. Cada evolución otorga un skill de firma de rango 1 gratuito, no recupera puntos sacrificados. JL vuelve a 1, BL no cambia. El jugador puede aplazar el cambio desde K. No hay requisitos de atributos para cambiar.

| Etapa | JL mínimo | JL máximo | Puntos adquiridos al mínimo / máximo |
|---|---:|---:|---:|
| Base | 10 | 20 | 9 / 19 |
| Segunda | 10 | 20 | 9 / 19 |
| Final | — | 20 | — / 19 |

Cambiar temprano permite desarrollar antes la siguiente etapa; cambiar tarde conserva más puntos básicos. Los puntos sin gastar siguen disponibles pero etiquetados por etapa; pueden gastarse en habilidades de esa etapa o anteriores, nunca en una futura. Ofertas de tres habilidades elegibles cada dos puntos o bajo demanda desde K; selección dirigida siempre disponible, sin perder puntos por azar. Pausa durante decisiones. No se fuerza a cambiar.

| BL | EXP acumulada |
|---:|---:|
| 10 | 1,257 |
| 20 | 6,505 |
| 40 | 31,648 |
| 60 | 78,682 |
| 75 | 129,512 |
| 85 | 171,165 |
| 99 | 240,269 |

| Minuto | BL débil / medio / fuerte | Hito Job medio |
|---:|---|---|
| 2 | 8 / 13 / 18 | Desarrollo base |
| 5 | 18 / 28 / 38 | Primera evolución disponible |
| 10 | 34 / 52 / 68 | Segunda evolución disponible o preparación |
| 15 | 48 / 72 / 88 | Consolidación final |
| 20 | 60 / 85 / 99 | MVP |

Para calibrar, fijar EXP base acumulada objetivo en esos minutos y distribuir su incremento entre presupuesto de bajas esperado de cada tramo. Job: objetivo acumulado para cambio temprano doble = `round(40*9^1.6)+round(50*9^1.6)`; repartir por tramos y dar bono al primer miniboss. Si el jugador está rezagado, bonus Job de hasta 30% por debajo del objetivo temporal, sin superar el cap. EXP por monstruo se normaliza por región y dificultad: no multiplicar automáticamente por HP; una zona difícil no debe garantizar BL99. CL: objetivo inicial 30–50 h al máximo del primer personaje, secundarios hasta +50% de EXP según brecha con el máximo de cuenta. Calibrar ingresos con telemetría, no asumir que la fórmula fija horas por sí sola.

## 3. Contrato común de habilidades

Todas las cifras siguientes son semillas de balance, no valores oficiales. A = ataque físico calculado antes de defensa; M = MATK antes de MDEF. En las tablas, `2A/3s/6SP` significa 200% A, cooldown base 3 segundos y coste 6 SP. Rango 1–5 por defecto; pasivas de utilidad y F pueden tener máximo 1–3. Cada rango adicional aumenta daño base 12% del rango 1 (no compuesto), o la propiedad indicada; coste SP +5% por rango en activas. Cooldown empieza al finalizar casteo. Objetivo automático: enemigo cercano para melee, prioridad a grupo para área, élite para ataques de precisión; no disparar sin objetivo válido. Un casteo a la vez, ataques básicos se suspenden durante él. Buffs no se acumulan consigo mismos. Radio en unidades de mundo equivalentes a una celda RO, a convertir al tamaño real del prototipo. Todas las habilidades anteriores se conservan, pueden desactivarse y no se reemplazan automáticamente. Los requisitos de rango se comprimen respecto a RO.

F solo en Novice y Swordsman: Play Dead y Berserk respectivamente; Archer y Mage compensan con alcance/control automático. Una sola habilidad manual equipada; no autocastea. Presupuesto inicial de SP: 30–50% del gasto máximo sostenible con todas las activas encendidas; se busca elegir prioridades, no mantener todo activo sin coste. Recuperación inicial orientativa 2 SP/s + INT/30; validar con las rotaciones.

## 4. Catálogo de skills: adaptación y recursos

Leyenda de assets: **B** = sprite/ACT del cuerpo y arma de la profesión; **I** = icono de skill original; **E** = efecto visual original a localizar por skill o evento; **S** = WAV original a localizar; **P** = recurso procedural sencillo (círculo, cono, trayectoria, aviso). Todos usan I; B/E/S son candidatos, no archivos verificados. Los IDs simbólicos permiten buscar en catálogos, no garantizan nombres de archivo. Las tablas contienen las habilidades candidatas a implementar, con firma gratuita marcada ★. Las pasivas no necesitan efectos continuos.

### 4.1 Novice → Super Novice → Expanded Super Novice

RO permite al Super Novice combinar habilidades de primeros oficios; aquí se transforma en una familia híbrida real, no una copia debilitada. Su ventaja es alternar daño físico, mágico y apoyo; su coste es dividir atributos y SP. No recibe las especialidades de Knight, Hunter o Wizard. Expanded utiliza habilidades seleccionadas de segundos oficios, adaptación deliberada de su identidad.

| Etapa / skill (ID de búsqueda) | Original → adaptación | Parámetros rango 1 / requisito | Assets candidatos |
|---|---|---|---|
| N Basic Skill (NV_BASIC) ★ | Acciones básicas → pasiva de aprendizaje híbrido | +5% eficacia del atributo secundario; R1 | B, I |
| N First Aid (NV_FIRSTAID) | Curación pequeña → autocura bajo 65% HP | 4% HP/10s/5SP | E curación, S |
| N Play Dead (NV_TRICKDEAD) | Fingir muerte → F defensiva | 1.5s sin atacar ni moverse, 25s CD, 8SP; no evita suelo persistente; R1 | B muerte/caída, P |
| N Throw Stone (TF_THROWSTONE) | Piedra de Thief → proyectil débil | 0.8A/2s/2SP, pequeño stun | P piedra, E impacto |
| N Double Attack (TF_DOUBLE) | Doble golpe con daga → pasiva | 12% de segundo golpe con daga; proc no recursivo | B ataque, E impacto |
| N Improve Dodge (TF_MISS) | FLEE → pasiva | +8 FLEE | I |
| N Increase HP Recovery (SM_RECOVERY) | Recuperación → regeneración | +0.25% HP/s fuera de daño reciente | I |
| N Envenom (TF_POISON) | Golpe venenoso → ataque cercano | 1A/4s/4SP, veneno 0.15A/s por 3s | E veneno |
| SN Heal (AL_HEAL) ★ | Curar / dañar undead → autocura | 6% HP + 0.3M/8s/10SP; contra undead cercano si HP lleno | E luz, S |
| SN Blessing (AL_BLESSING) | Buff STR/INT/DEX → eficacia híbrida | +8% eficacia de esos atributos, 8s/14s/8SP | E aura |
| SN Increase AGI (AL_INCAGI) | AGI y movimiento → buff | +8% movimiento y ASPD, 6s/12s/7SP | E aura |
| SN Fire Bolt (MG_FIREBOLT) | Bolt de fuego → proyectiles | 1.6M/3s/7SP; casteo 0.6s | E bolt fuego |
| SN Cold Bolt (MG_COLDBOLT) | Bolt agua → proyectiles | 1.6M/3s/7SP; casteo 0.6s | E hielo |
| SN Bash (SM_BASH) | Golpe fuerte → melee | 2A/3s/5SP | B golpe, E impacto |
| SN Holy Light (AL_HOLYLIGHT) | Magia sagrada → proyectil | 1.5M/3s/6SP; Heal 1 | E luz |
| SN Mammonite (MC_MAMMONITE) | Daño pagando Zeny → gasto temporal | 2.8A/5s/4SP + 5 Zeny de la run; nunca saldo meta | E monedas, S |
| ESN Bowling Bash (KN_BOWLINGBASH) | Golpes en cadena → barrido híbrido | 2.2A/5s/10SP; Bash 2 | B, E impacto, P cono |
| ESN Storm Gust (WZ_STORMGUST) | Tormenta de hielo → zona reducida | 2.8M total/9s/16SP; Cold Bolt 2 | E hielo, P zona |
| ESN Sanctuary (PR_SANCTUARY) ★ | Área de curación → zona propia | 4% HP/s por 3s/18s/16SP; daño sagrado moderado a undead | E suelo sagrado |
| ESN Fire Wall (MG_FIREWALL) | Muro de fuego → barrera | 2M total/7s/10SP; Fire Bolt 2 | E llamas, P muro |
| ESN Back Stab (RG_BACKSTAP) | Ataque posterior → golpe a enemigo alejado de su frente | 2.5A/5s/8SP; Double Attack 2; sin teletransporte | B, E impacto |
| ESN Impositio Manus (PR_IMPOSITIO) | ATK buff → alternancia híbrida | +10% daño físico tras magia, +10% mágico tras físico durante 3s, no acumulable; pasiva | E aura breve |

La firma Sanctuary se adapta para autocuración y no exige aliados. Builds: daga/AGI con Bash y Bowling Bash; vara/INT con bolts y Storm Gust; híbrido STR/INT con Heal, Blessing e Impositio; fortuna con Mammonite y afijos económicos. Impositio alternante es una adaptación nueva, no efecto oficial. Para evitar doble escalado, cada golpe usa A o M, nunca suma ambos completos.

### 4.2 Swordsman → Knight → Lord Knight

| Etapa / skill | Original → adaptación | Parámetros rango 1 / requisito | Assets candidatos |
|---|---|---|---|
| S Bash (SM_BASH) ★ | Golpe potente → objetivo cercano | 2.2A/3s/5SP | B, E impacto |
| S Sword Mastery (SM_SWORD) | Dominio espada/daga → pasiva | +6% daño con espada/daga | I |
| S Two-Handed Sword Mastery (SM_TWOHAND) | Dominio espada 2 manos | +8% daño con 2H; Sword Mastery 1 | I |
| S Magnum Break (SM_MAGNUM) | Explosión fuego → círculo propio | 1.5A/5s/8SP, radio 2.5, empuje; Bash 2 | E fuego, P círculo |
| S Provoke (SM_PROVOKE) | Reduce DEF, aumenta ATK enemigo → marca élite | -12% DEF y +8% daño enemigo por 4s/8s/4SP | E provocación |
| S Endure (SM_ENDURE) | Evita interrupciones → buff automático | 3s sin hitstun/12s/5SP; Provoke 1 | E aura |
| S Increase HP Recovery (SM_RECOVERY) | Recuperación pasiva | +0.3% HP/s fuera de daño reciente | I |
| S Fatal Blow (SM_FATALBLOW) | Bash puede aturdir → pasiva | 15% stun 0.6s; Bash 2 | E stun |
| K Bowling Bash (KN_BOWLINGBASH) ★ | Colisiones → barrido y onda secundaria | 2.5A/4s/9SP; espada; onda 0.5A una vez por objetivo | B, E impacto, P cono |
| K Pierce (KN_PIERCE) | Más golpes según tamaño → estocada | 0.9A por golpe, 1/2/3 golpes S/M/L, 3s/6SP; lanza | B lanza, E estocada |
| K Spear Mastery (KN_SPEARMASTERY) | Dominio lanza → pasiva | +8% daño con lanza | I |
| K Brandish Spear (KN_BRANDISHSPEAR) | Barrido lanza → cono amplio | 2A/5s/10SP; Pierce 1 | B lanza, P cono |
| K Spear Boomerang (KN_SPEARBOOMERANG) | Lanza a distancia → proyectil | 1.8A/4s/7SP; Pierce 1 | P lanza, E impacto |
| K Two-Hand Quicken (KN_TWOHANDQUICKEN) | ASPD con 2H → buff | +20 rating ASPD, 8s/12s/8SP | E aura |
| K Auto Counter (KN_AUTOCOUNTER) | Contraataque → reacción automática | 1.8A al recibir melee, CD 4s/4SP; no activa otro counter | B defensa/ataque |
| LK Aura Blade (LK_AURABLADE) ★ | Daño extra → componente fijo | +0.15A por ataque básico, 8s/12s/10SP; sin proc propio | E aura espada |
| LK Concentration (LK_CONCENTRATION) | ATK/HIT a cambio de DEF → buff | +15% daño, +15 HIT, -15% DEF, 6s/12s/10SP | E aura |
| LK Spiral Pierce (LK_SPIRALPIERCE) | Estocada múltiple ligada a peso → ataque élite | 3A total + peso arma normalizado hasta 0.5A; 6s/15SP; Pierce 2 | B lanza, E espiral |
| LK Head Crush (LK_HEADCRUSH) | Sangrado → golpe | 1.8A + 0.25A/s por 4s, 5s/9SP | E impacto/sangrado |
| LK Joint Beat (LK_JOINTBEAT) | Lesiones → debuff | 1.5A/5s/8SP; -15% velocidad enemigo 3s | E impacto |
| LK Berserk (LK_BERSERK) | Frenesí con restricciones → F | 6s +30 rating ASPD, +20% daño, pierde 2% HP/s, bloquea curación y skills; CD 35s, consume 20% SP máximo; R1 | E aura roja, B |

Knight con lanza recibe Pierce como firma alternativa en vez de Bowling Bash; si usa otra arma, Bash sigue disponible. Berserk no permite invulnerabilidad ni curación por cartas durante su duración. El poder automático de LK se calibra 5–10% por debajo del objetivo si Berserk equipado; sin F se puede escoger una pasiva alternativa de resistencia en el mismo nodo (no una habilidad oficial adicional).

### 4.3 Archer → Hunter → Sniper

| Etapa / skill | Original → adaptación | Parámetros rango 1 / requisito | Assets candidatos |
|---|---|---|---|
| A Double Strafe (AC_DOUBLE) ★ | Dos flechas → dos impactos | 2.2A total/2.8s/6SP | B arco, P flechas |
| A Owl’s Eye (AC_OWL) | DEX → eficacia | +5% eficacia DEX | I |
| A Vulture’s Eye (AC_VULTURE) | Alcance/HIT → pasiva | +0.5 alcance y +6 HIT; Owl 1 | I |
| A Arrow Shower (AC_SHOWER) | Lluvia y empuje → área | 1.5A/4s/8SP, radio 2.5 | E lluvia, P zona |
| A Improve Concentration (AC_CONCENTRATION) | DEX/AGI → buff | +8% eficacia DEX/AGI, 8s/14s/8SP | E aura |
| A Charge Arrow (AC_CHARGEARROW) | Flecha de repulsión → defensa automática | 1.2A/5s/5SP cuando enemigo a <2 celdas | P flecha, E golpe |
| A Arrow Crafting (AC_MAKINGARROW) | Fabricación de flechas → elección de munición | Pasiva R1; elemento elegido en K, 10s bloqueo de cambio; sin consumo de materiales | I |
| H Falconry Mastery (HT_FALCON) ★ | Halcón → compañero visual | Habilita halcón; sin daño por sí solo | sprite/ACT halcón |
| H Blitz Beat (HT_BLITZBEAT) | Ataque de halcón, auto por LUK → proc | 0.8A + 0.3M, prob. 5% + LUK/500 por básico, CD interno 0.7s; sin SP | halcón, E golpe |
| H Steel Crow (HT_STEELCROW) | Daño halcón → pasiva | +12% daño halcón; Blitz 1 | I |
| H Land Mine (HT_LANDMINE) | Trampa tierra → colocación automática | 2.2A/5s/8SP; activa por proximidad | sprite trampa, E explosión |
| H Claymore Trap (HT_CLAYMORETRAP) | Trampa fuego → área | 2.4A/7s/12SP; Land Mine 2 | trampa, E fuego |
| H Ankle Snare (HT_ANKLESNARE) | Inmovilización → trampa | 1.5s root/7s/7SP; MVP slow parcial | trampa, P aviso |
| H Freezing Trap (HT_FREEZINGTRAP) | Congelación → zona | 1.2A/7s/9SP, freeze 1s | trampa, E hielo |
| S True Sight (SN_SIGHT) ★ | Mejora estadísticas y precisión → buff | +10% daño, +10 HIT, +8 CRIT, 8s/14s/12SP | E aura |
| S Falcon Assault (SN_FALCONASSAULT) | Ataque fuerte de halcón → élite | 2.8A + 0.5M/6s/14SP; Blitz 2 | halcón, E golpe |
| S Sharp Shooting (SN_SHARPSHOOTING) | Disparo penetrante → línea | 2.4A/5s/12SP, hasta 8 objetivos, crítico permitido | B arco, P línea |
| S Wind Walk (SN_WINDWALK) | Movimiento/FLEE → buff | +12% movimiento y +10 FLEE, 8s/14s/8SP | E viento |

El halcón no hereda multiplicadores de proyectil ni genera procs recursivos. Trampas: máximo 4 activas, duran 8s, no disparan otras trampas. Falconry gratuita no obliga a invertir en halcón: ruta trampas plenamente viable. Archer no tiene F, Charge Arrow automático cubre su emergencia. Munición elemental simplificada no reproduce crafting original; elección limitada a Neutral/Fire/Water/Wind/Earth, sin cambiar durante casteo.

### 4.4 Mage → Wizard → High Wizard

| Etapa / skill | Original → adaptación | Parámetros rango 1 / requisito | Assets candidatos |
|---|---|---|---|
| M Fire Bolt (MG_FIREBOLT) ★ | Bolts fuego → objetivo | 2M/3s/7SP, casteo 0.7s | E fuego |
| M Cold Bolt (MG_COLDBOLT) | Bolts agua → objetivo | 2M/3s/7SP, casteo 0.7s | E hielo |
| M Lightning Bolt (MG_LIGHTNINGBOLT) | Bolts viento → objetivo | 2M/3s/7SP, casteo 0.7s | E rayo |
| M Fire Ball (MG_FIREBALL) | Explosión fuego → área | 1.7M/4s/8SP, radio 2, Fire Bolt 1 | E bola/explosión |
| M Fire Wall (MG_FIREWALL) | Muro → control direccional | 2M total/6s/10SP; Fire Ball 2 | E llamas, P muro |
| M Frost Diver (MG_FROSTDIVER) | Daño agua y freeze → control | 1.2M/5s/8SP; freeze 1s; Cold Bolt 2 | E hielo |
| M Thunderstorm (MG_THUNDERSTORM) | Área viento → grupo | 2.2M/5s/10SP; Lightning Bolt 2 | E rayos, P zona |
| M Napalm Beat (MG_NAPALMBEAT) | Magia Ghost de área → explosión | 1.4M/3s/6SP | E ghost |
| M Soul Strike (MG_SOULSTRIKE) | Proyectiles Ghost → objetivo | 2M/3s/7SP; Napalm 1 | E almas |
| M Increase SP Recovery (MG_SRECOVERY) | Recuperación SP → pasiva | +0.5 SP/s | I |
| M Energy Coat (MG_ENERGYCOAT) | Reduce daño a costa de SP → pasiva activable | 15% reducción, consume 1 SP por 3% HP evitado, CD interno 0.3s | E aura |
| W Jupitel Thunder (WZ_JUPITEL) ★ | Rayos y empuje → objetivo | 2.8M/4s/10SP, casteo 0.8s | E rayos |
| W Lord of Vermilion (WZ_VERMILION) | Tormenta viento → zona | 3.4M total/8s/18SP; Jupitel 2 + Thunderstorm 1 | E rayos, P zona |
| W Storm Gust (WZ_STORMGUST) | Tormenta agua/freeze → zona | 3.2M total/8s/18SP; Cold Bolt 2 | E hielo |
| W Meteor Storm (WZ_METEOR) | Meteoros fuego → impactos anunciados | 4M total/9s/20SP; Fire Ball 2 | E meteoros, P impactos |
| W Heaven’s Drive (WZ_HEAVENDRIVE) | Tierra área → erupción | 2.6M/6s/12SP | E tierra |
| W Quagmire (WZ_QUAGMIRE) | Reduce AGI/DEX → suelo lento | -25% movimiento, 4s/10s/9SP; Heaven 1 | E suelo, P zona |
| W Safety Wall (MG_SAFETYWALL) | Protege golpes melee → escudo automático | absorbe 2 golpes, máximo 15% HP por golpe, 12s/12SP; Napalm 2 | E muro |
| HW Amplify Magic Power (HW_MAGICPOWER) ★ | Amplifica siguiente hechizo → buff de carga | +25% al siguiente hechizo de daño, 8s CD/10SP; no por tick | E aura |
| HW Napalm Vulcan (HW_NAPALMVULCAN) | Ghost multiimpacto → área compacta | 3M total/5s/13SP; Napalm 2 | E ghost |
| HW Gravitation Field (HW_GRAVITATION) | Campo gravedad → zona sostenida | 3.5M total/10s/20SP, slow 20%; canaliza 1s; Quagmire 1 | E campo, P zona |
| HW Ganbantein (HW_GANBANTEIN) | Elimina efectos de suelo → disipación automática | elimina un área hostil disipable cercana/15s/12SP; no elimina mecánica principal MVP | E disipación |

Wizard recibe Jupitel como firma sin requisito para garantizar acceso; Vermilion sí exige inversión. El casteo usa DEX y no ASPD. Freeze y stun no encadenan indefinidamente: MVP convierte a slow 15% máximo durante 1s, inmunidad temporal 4s. Los daños totales de zonas se dividen por ticks, no se aplican completos en cada tick. Mage no tiene F; Safety Wall y Energy Coat son defensas automáticas costosas.

## 5. Assets y adaptación técnica

| Recurso | Ubicación habitual a inspeccionar | Uso |
|---|---|---|
| Cuerpo/arma/halcón | `data/sprite/` (subcarpetas humanas, armas y accesorios; nombres CP949) | SPR + ACT, 8 direcciones, idle/walk/attack/cast/hit/death según disponibilidad |
| Iconos | `data/texture/` (interfaz/skill) | BMP/TGA, transparencia y tooltip |
| Efectos | `data/effect/`, `data/texture/` | STR, texturas, sprites o efectos internos del cliente |
| Sonidos | `data/wav/` | WAV de impacto, casteo, buff |
| IDs y textos | `data/luafiles514/`, `System/`, tablas TXT antiguas | localizar iconos, nombres, descripciones; varía por cliente |
| Mecánicas | rAthena `db/pre-re/skill_db.yml`, `skill_tree.yml`, `db/re/` | requisitos, elemento, tipo, coste, rango; no importar balance literalmente |

Buscar por ID simbólico y nombre localizado; no asumir que existe un STR homónimo: algunos efectos son hardcodeados. Exportar SPR/ACT a atlas PNG + JSON de frames, pivotes, duración y dirección; convertir WAV a formato web si conviene. Mantener lógica de hitbox separada del efecto visual. Reusar efectos por elemento, recolorear solo si es necesario; P procedural para telegraph, flechas, conos y zonas. Prioridad de extracción: cuerpos de 12 estados (reusar Super Novice si Expanded comparte sprite), armas espada/lanza/daga/arco/vara, halcón, iconos, cinco familias elementales, impactos y buffs. Manifest por skill con `icon`, `bodyAction`, `effect`, `sound`, `fallback`, `sourceArchive`, `verified`. No se ha inspeccionado ningún GRF: rutas y disponibilidad son orientativas. Los assets originales están sujetos a derechos de sus titulares; verificar licencia antes de distribuir.

## 6. Combate y afijos

Mantener fórmulas del prototipo de ATK/MATK, HIT/FLEE, ASPD y coste de atributos como base; recalibrar al BL99. Completar matriz elemental RO, raza y tamaño. No aplicar dos veces el mismo modificador por usar una habilidad multigolpe. Fórmula: `daño = baseSkill * (1 + sumaAumentosAplicables) * multiplicadorEspecial * elemento * tamaño * mitigación`. Daño contra raza/tamaño de afijos entra en sumaAumentos, distinto de penalización inherente del arma. Crítico básico 1.4× e ignora DEF según prototipo; skills solo critican si explícitamente permitido. DEF/MDEF y FLEE se calibran contra estadísticas de monstruos por amenaza; FLEE máximo 85%, mitigación 80%, casteo mínimo 20% del base, reducción SP máxima 65%, cooldown máximo 60%, ASPD máximo 5 básicos/s. Para ratings nuevos usar `cap*x/(x+K)` (K inicial 100), sin aplicar dos veces la reducción. El intervalo de ASPD se divide por `1+bonusASPD`; no se resta indefinidamente.

| Familia de afijo | Aplicación | Interacción y límite |
|---|---|---|
| Vicious / Arcane | +% daño físico/mágico | Aditivo con otros aumentos; no afecta Heal |
| Hurricane | rating ASPD | Básicos, Double Attack, Blitz; no cooldown ni casteo |
| of Concentration | rating casteo | Mage, bolts SN, Spiral Pierce si casteo; no reduce cooldown |
| of Preservation | rating ahorro SP | Costes ordinarios; no reduce coste porcentual de Berserk |
| of Mastery | Job EXP | Aditivo, máximo +25%; no concede puntos directos |
| of Wisdom | Base EXP | Máximo +25%; no afecta CL |
| Bloody / Titanic | daño raza/tamaño | Aditivo; Pierce ya tiene multiplicidad por tamaño |
| of Falconry | daño halcón | Solo Blitz/Falcon Assault; no aumenta probabilidad |
| of Trapping | daño trampas | No aumenta cantidad de trampas ni duración de root |
| of the Guardian | eficacia de curación/escudos | Heal/Sanctuary/Safety Wall, no invulnerabilidad |
| of Elements | daño elemental específico | Solo elemento final del golpe, no todos los bolts |
| Mighty / Spiritual | eficacia STR / INT | Multiplica contribución del atributo a su fórmula, no puntos adquiridos ni cuadrado del atributo |
| Fortune / Prosperity | botín / Zeny | No altera cartas MVP ni recompensas garantizadas; máximo +30% |

Ejemplo: Bash 2.2A con +20% físico y +15% contra raza = 2.97A antes de defensa, no 3.036A. Meteor Storm 4M con +20% mágico y +15% fuego = 5.4M total por objetivo, repartido entre impactos. Blitz 5% + LUK/500: con LUK 50, probabilidad 15%; a 5 ataques/s máximo teórico 0.75 activaciones/s antes de CD. Para efectos de cartas usar coeficiente de proc: básico 1, multiimpacto 1/n por golpe, área 0.3 repartido entre objetivos hasta presupuesto 1 por lanzamiento, DOT 0.1 por tick con presupuesto 1; proc generado no genera otro proc. Cartas de curación respetan límite de robo de vida inicial 3% HP/s. F no recibe reducción de cooldown ordinaria. Evaluar DPS sostenido, burst, supervivencia y gasto SP por separado.

## 7. Equipo permanente y fabricación

Equipo preparado por familia; requisitos CL y compatibilidad, nunca BL. Conjunto condicionado a evolución permitido, sin cambiarlo en combate. Drops nuevos se guardan. Normal 0 afijos, Magic 1+1, Rare hasta 3+3, Unique efectos propios. Cartas y ranuras independientes. Mantener +10, fallo baja un nivel sin destruir; límites seguros por tipo de arma a definir. Refinamiento máximo CL10 +4, CL30 +6, CL50 +8, CL80 +10. Fórmula inicial arma `ATKbase*(1+0.025*r)+k*r`, k según nivel de arma (ejemplo k=2). Afijos no dan puntos BL directamente; modifican eficacia o propiedades. Tier depende de nivel de objeto y origen; CL determina acceso. Un objeto conserva pool regional al rerollear.

| Tier | Daño aumentado | rating ASPD/casteo orientativo | CL mínimo |
|---|---|---|---:|
| T6 | 2–3% | 2–4 | 1 |
| T5 | 4–5% | 4–6 | 10 |
| T4 | 6–8% | 6–9 | 20 |
| T3 | 9–11% | 9–13 | 35 |
| T2 | 12–15% | 13–18 | 50 |
| T1 | 16–20% | 18–25 | 75 |

Limitar pools por slot: arma daño, escudo defensa, armadura HP, garment evasión, calzado movilidad, headgear SP/casteo, accesorios especialización. No todos los slots pueden tirar daño. Materiales propuestos: Rough Enchant Stone (Normal→Magic), Enchant Stone (añadir Magic), Mystic Stone (reroll Magic), Ancient Enchant Stone (Magic→Rare), Chaos Crystal (reroll Rare), Golden Emperium (añadir Rare), Purification Stone (limpiar), Distorted Crystal (eliminar aleatorio), Perfect Enchant Stone (reroll valores), Blessed Enchant Stone (proteger afijo). Phracon/Emveretarcon/Oridecon/Elunium solo refinamiento. Implementar primero cuatro operaciones: convertir, añadir, reroll y limpiar.

## 8. Regiones, dificultad y farmeo dirigido

Índice de amenaza `D=1.65^(R+d)`; R índice regional, d dificultad 0–4. Para no contar dos veces la región, calibrar HP/daño normal de cada especie contra su presupuesto regional y aplicar solo `1.65^d` a sus estadísticas al subir modo. Objetivos relativos HP `D^0.70`, daño `D^0.35`, presión de aparición `D^0.25`; recompensa cuantitativa dentro de región `1.65^(0.45*d)`. D no es multiplicador literal. La densidad tiene cap técnico y se sustituye por élites cuando se alcanza. No escalar velocidad sin límite. Desbloqueo de dificultad por victoria anterior de esa región, compartido en cuenta; CL recomendado no bloquea entrada. Regiones por MVP/logros. En cada modo se mantienen especies y cartas; tiers y afijos exclusivos justifican volver.

| Región | R | MVP/jefe final | Botín dirigido propuesto |
|---|---:|---|---|
| Prontera Fields | 0 | Mastering (jefe adaptado) | Poring, fortuna |
| Payon Forest | 1 | Eddga | bestias, movilidad |
| Payon Cave | 2 | Moonlight Flower | undead, sagrado |
| Orc Village | 3 | Orc Lord | físico, tamaño |
| Ant Hell | 4 | Maya | insectos, defensa |
| Geffen Dungeon | 5 | Doppelganger | demonios, ASPD |
| Glast Heim | 6 | Dark Lord | magia oscura |

Implementar solo las dos primeras regiones inicialmente, reutilizando las especies existentes. Cuatro encuentros a 5/10/15/20 min; MVP final con hasta 90s de overtime, sin nuevas oleadas de EXP. Jefes y spawns adaptados, no necesariamente oficiales. Los otros mapas son backlog.

| Modo | Amenaza relativa | Botín cuantitativo | Tier máximo |
|---|---:|---:|---|
| Normal | 1.00 | 1.00 | T5 |
| Difícil | 1.65 | 1.25 | T4 |
| Experto | 2.72 | 1.57 | T3 |
| Pesadilla | 4.49 | 1.97 | T2 |
| Abismo | 7.41 | 2.46 | T1 |

Prontera Abismo equivale en índice a Ant Hell Normal; no necesariamente en dificultad real para cada build. Mejoras de calidad y exclusividad no son multiplicadores universales de drop. Conservar botín al morir; bonus de victoria y de hitos para que morir temprano no sea óptimo. Rentabilidad = recompensa esperada / tiempo esperado (incluye preparación). Comparar por objetivo específico, no solo Zeny.

## 9. Cartas, economía y bestiario

Cartas normales por baja: 0.030/0.040/0.055/0.075/0.100% según dificultad. Probabilidad por n bajas de especie `1-(1-p)^n`. Con 500 bajas de especie: 13.9% en Normal, 39.4% en Abismo. MVP: 0.1/0.25/0.5/1/2% por victoria y 1/2/3/5/8 fragmentos; 200 fragmentos del mismo MVP fabrican carta. Es una garantía de largo plazo, no objetivo obligatorio para progresar. Ajustar con duración real. Carta normal no se sustituye por una ajena a la especie. Mantener efectos RO cuando sean compatibles, con límites de proc; por ejemplo Hunter Fly cura bajo cap, Andre potencia arma, Skeleton Worker especializa Medium, cartas de skill conceden rango 1 o +1 hasta tope sin abrir profesiones. MVP no debe otorgar inmunidad universal permanente sin contrapartida.

Almas y Zeny compartidos. Gacha inicial conserva garantía quinta caja de desbloqueo elegible, con alternativa por logro. Solo cuatro familias y sus sellos; no duplicados inútiles. Separar posteriormente Old Blue Box (material), Old Purple Box (equipo), Old Card Album (cartas normales), Enchant Box (fabricación). Objetivo 3–4 cajas comprables por partida media: si se mantienen 28 almas y 2000 bajas, tasa objetivo ~5% en vez del 15% actual. Cofres gratuitos adicionales se contabilizan aparte. Kafra, herrero y mochila se conservan; eliminar límite de dos copias por modelo para permitir afijos distintos, sustituir por capacidad total y filtros.

Bestiario generado del catálogo real: sprite, raza, elemento, tamaño, HP/daño por modo, skills, drops con tasa por baja/cofre/MVP, afijos y tiers exclusivos, requisitos de desbloqueo. Buscador inverso por carta/base/afijo, historial de bajas y drops, bajas por minuto de especie, probabilidad estimada por run y tiempo esperado. No ocultar fuentes necesarias para planificar. Para probabilidad por run usar historial de bajas o promedio explícitamente etiquetado; tiempo esperado = duración media / probabilidad estimada, no garantía.

## 10. Implementación y validación

| Fase | Entrega |
|---|---|
| 1 | Migrar guardado `prontera-inventory-v1`, CL individual, equipo asignado, conservar cartas y sellos existentes |
| 2 | Curvas BL/JL, cambio voluntario, árbol K, puntos por etapa y pruebas de ritmo |
| 3 | Cuatro líneas: primero firmas y dos builds por familia, después resto del catálogo; F y assets reutilizados |
| 4 | Elementos/razas/tamaños, scheduler de casteo, proc budget, SP y afijos básicos |
| 5 | Dos regiones × tres dificultades, drops dirigidos, bestiario y fabricación mínima |
| 6 | Validar balance y completar dificultades restantes; nuevos mapas solo después |

Integración orientativa según DISENO.md: `catalog.js` familias/equipo/mobs, `progression.js` CL/JL, `skills.js` árboles y ejecución, `equipment.js`/`inventory.js` afijos, `adventure.js`/`game.js` combate/economía, `world.js`/`enemies.js` dificultad, `effects.js` manifest visual. No se han inspeccionado esos archivos. Tests: requisitos alcanzables, ninguna oferta vacía, puntos no duplicados al cambiar, equipo incompatible no activo, afijos exclusivos no aparecen fuera de pool, procs no recursivos, SP no negativo, tasas bestiario idénticas a drops, migración sin pérdida de inventario.

Metas de playtest: primer cambio minuto 3–5, segundo 9–13 en ruta temprana; BL final medio 75–85, BL99 excepcional; victoria 60–80% en dificultad adecuada, 20–40% en superior; MVP 30–90s; diferencia de rendimiento entre builds viables <25%; carta normal dirigida 1–3 h según especie; muerte temprana no maximiza recursos/minuto. Medir por familia, ruta, CL, equipo, dificultad y semilla. Simular primero scheduler/SP y EXP con perfiles de bajas, luego combate con agentes de movimiento; comparar cambio temprano/tardío, afijos de EXP vs daño y F usada/no usada. No afirmar balance validado hasta ejecutar pruebas reales.

## 11. Referencias y límites

- Diseño original: DISENO.md; propuesta previa: ECOS_DE_PRONTERA_V3.md.
- rAthena, árbol pre-renewal: https://github.com/rathena/rathena/blob/master/db/pre-re/skill_tree.yml
- rAthena, árbol renewal (referencia de clases expandidas): https://github.com/rathena/rathena/blob/master/db/re/skill_tree.yml
- rAthena, datos de skills: https://github.com/rathena/rathena/tree/master/db/pre-re
- Referencia comunitaria de nombres de sprites: https://rathena.org/board/topic/141915-classes-sprite-bible/
- Referentes de diseño conceptual: Vampire Survivors (ritmo), Halls of Torment (equipo), Brotato (contrapartidas), Path of Exile (afijos y mapas), Risk of Rain 2 (presupuesto de amenaza). No se han reproducido sus fórmulas internas.

Los IDs y comportamientos originales son referencias de identificación; los valores, requisitos comprimidos, firmas, efectos híbridos y nombres de afijos son decisiones de adaptación. No se verificó cada asset ni cada skill contra una versión concreta del cliente. No se modificó código ni se ejecutó simulación de combate. Las curvas y ejemplos aritméticos son especificaciones iniciales reproducibles, sujetas a calibración.
