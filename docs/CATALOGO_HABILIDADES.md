# Habilidades de Survivors · Inventario en arenas

[Decisiones y pruebas](REVISION_HABILIDADES.md) · [Recursos locales](EFECTOS_RO.md) · [Índice técnico](REFERENCIA.md)

Base local 5938db4 con la corrección visual de Holy Light. Se leyó el registro de [tests.cjs](../tests.cjs) tras ejecutar [skills.js](../skills.js) y [professionCatalog](../professions.js#L40) mediante [createDisciplines](../disciplines.js). Hay **321 técnicas únicas y 37 oficios**. De ellas, 198 nacen en el módulo externo. El catálogo v2 contenía 162 ID en filas y cuatro adicionales en las variantes.

## Cómo leerlo

El ensayo `node oficios.cjs --efectos=1` ejecutó 911 muestras para el repertorio completo con rangos inicial, intermedio y máximo cuando difieren. Se observó qué entradas se emitieron en la lista de efectos durante ocho segundos. Un número tras # identifica una celda de conjuros.png. Se agrupan los nombres sin contar repeticiones. Si la emisión coincide exactamente con el patrón solo se muestra una vez. 185 técnicas registraron al menos un efecto. Las pasivas, auras, estados dibujados fuera de esa lista y las respuestas que requieren golpes entrantes pueden aparecer sin emisión. Esta traza no certifica la apariencia de todos los cuadros.

Cada registro enlaza al código y al PNG actual. El número y nombre de cliente corresponden al símbolo del icono o a su alias. Un icono prestado no confirma la animación. I indica presencia en SkillInfoList, T en SkillTreeView y A en SkillEffectInfoList. S y B indican mención en skill.cpp y battle.cpp. Se leyeron constantes de Lua 5.1 y asignaciones de SkillID sin ejecutar los archivos del cliente. Las menciones no acreditan equivalencia.

R y C enlazan páginas consultadas de iRO Wiki Renewal y Classic. ≈ señala una comparación o variante propia. La ausencia de una letra significa que esa versión no se verificó. El título corresponde a la página, aunque difiera del alias del juego. Cada oficio incluye sus técnicas directas. Las compartidas se documentan una vez. La herencia sigue la rama.

La columna SP incluye el coste de rango inicial a final y los tiempos de casteo y recarga en segundos antes de modificadores. La pareja daño/recarga corresponde a damageType y cooldownType. Se indican los requisitos declarados. Otras condiciones dependen de [weaponNeeded](../skills.js#L900), [allowed](../disciplines.js#L364), el objetivo y el estado en combate. Se distingue el audio asignado del sonido de oficio y del sonido por impacto.

La flecha → introduce material para comparar. La coincidencia del nombre no prueba qué recurso se usaba en el cliente. Las poses indican fotogramas de cast y attack por dirección en las hojas del juego. [drawHero](../game.js#L1113) puede elegir otra pose por arma. Expanded Super Novice utiliza Super Novice. El actor se ancla por los pies.

## Oficios

[Novice](#novice) · 2 entradas<br>
[Super Novice](#super) · 65 entradas<br>
[Expanded Super Novice](#hyper) · 9 entradas<br>
[Thief](#thief) · 9 entradas<br>
[Assassin](#assassin) · 8 entradas<br>
[Assassin Cross](#cross) · 6 entradas<br>
[Swordsman](#sword) · 9 entradas<br>
[Knight](#knight) · 8 entradas<br>
[Lord Knight](#lord) · 7 entradas<br>
[Archer](#archer) · 9 entradas<br>
[Hunter](#hunter) · 8 entradas<br>
[Sniper](#sniper) · 6 entradas<br>
[Bard](#bard) · 8 entradas<br>
[Clown](#clown) · 6 entradas<br>
[Dancer](#dancer) · 9 entradas<br>
[Gypsy](#gypsy) · 7 entradas<br>
[Mage](#mage) · 10 entradas<br>
[Wizard](#wizard) · 8 entradas<br>
[High Wizard](#high) · 6 entradas<br>
[Sage](#sage) · 8 entradas<br>
[Professor](#professor) · 7 entradas<br>
[Crusader](#crusader) · 9 entradas<br>
[Paladin](#paladin) · 7 entradas<br>
[Rogue](#rogue) · 8 entradas<br>
[Stalker](#stalker) · 6 entradas<br>
[Merchant](#merchant) · 10 entradas<br>
[Blacksmith](#blacksmith) · 8 entradas<br>
[Whitesmith](#whitesmith) · 7 entradas<br>
[Alchemist](#alchemist) · 9 entradas<br>
[Creator](#creator) · 7 entradas<br>
[Acolyte](#acolyte) · 10 entradas<br>
[Priest](#priest) · 9 entradas<br>
[High Priest](#highpriest) · 7 entradas<br>
[Monk](#monk) · 9 entradas<br>
[Champion](#champion) · 8 entradas<br>
[Ninja](#ninja) · 24 entradas<br>
[Gunslinger](#gunslinger) · 29 entradas<br>

<a id="novice"></a>
### Novice · [R](https://irowiki.org/wiki/Novice) [C](https://irowiki.org/classic/Novice)

Firma **nv_firstaid**. Pose masculina 6 · 9, femenina 6 · 9. Audio base attack_bow.

| ID, icono y máximo | Cliente y Wiki | Patrón, blanco y elemento | SP · casteo · recarga | Requisitos y etiquetas | Presentación o patrón y recurso sugerido |
| --- | --- | --- | --- | --- | --- |
| <a id="nv_basic"></a>[Basic Skill](../assets/nv_basic.png) ×9<br>[nv_basic](../skills.js#L206) | 1 NV_BASIC · IT<br>Basic Skill [R](https://irowiki.org/wiki/Basic_Skill) [C](https://irowiki.org/classic/Basic_Skill) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ joblvup.str |
| <a id="nv_firstaid"></a>[First Aid](../assets/nv_firstaid.png) ×1<br>[nv_firstaid](../skills.js#L207) | 142 NV_FIRSTAID · IT<br>First Aid [R](https://irowiki.org/wiki/First_Aid) [C](https://irowiki.org/classic/First_Aid) | Apoyo · self<br>utility/utility · weapon | 3 · 0 · 8 | — | aid · _heal_effect<br>Ensayo · ring, aid<br>→ cure_min.str |

<a id="super"></a>
### Super Novice · [R](https://irowiki.org/wiki/Super_Novice) [C](https://irowiki.org/classic/Super_Novice)

Firma **nv_plus**. Procede de Novice. Pose masculina 6 · 9, femenina 6 · 9. Audio base ef_bash.

Compartidas · [al_heal](#al_heal), [sm_recovery](#sm_recovery), [al_blessing](#al_blessing), [al_incagi](#al_incagi), [mg_firebolt](#mg_firebolt), [mg_coldbolt](#mg_coldbolt), [mg_srecovery](#mg_srecovery), [al_holylight](#al_holylight), [sm_bash](#sm_bash), [sm_magnum](#sm_magnum), [mg_lightningbolt](#mg_lightningbolt), [tf_double](#tf_double), [tf_invenom](#tf_invenom), [ac_double](#ac_double), [ac_owl](#ac_owl), [mc_revolution](#mc_revolution), [mc_loud](#mc_loud), [mg_napalmbeat](#mg_napalmbeat), [mg_safetywall](#mg_safetywall), [tf_miss](#tf_miss), [tf_steal](#tf_steal), [tf_hiding](#tf_hiding), [detox](#detox), [tf_pickstone](#tf_pickstone), [tf_throwstone](#tf_throwstone), [ricochet](#ricochet), [sm_sword](#sm_sword), [sm_provoke](#sm_provoke), [sm_endure](#sm_endure), [sm_fatalblow](#sm_fatalblow), [sm_twohand](#sm_twohand), [sm_moving](#sm_moving), [ac_shower](#ac_shower), [ac_vulture](#ac_vulture), [ac_concentration](#ac_concentration), [ac_chargearrow](#ac_chargearrow), [ac_makingarrow](#ac_makingarrow), [ht_phantasmic](#ht_phantasmic), [ac_precise](#ac_precise), [mg_thunderstorm](#mg_thunderstorm), [mg_fireball](#mg_fireball), [mg_energycoat](#mg_energycoat), [mg_stone](#mg_stone), [mg_earth](#mg_earth), [mc_cart](#mc_cart), [mc_mammonite](#mc_mammonite), [mc_mastery](#mc_mastery), [mc_over](#mc_over), [mc_discount](#mc_discount), [mc_appraisal](#mc_appraisal), [mc_ram](#mc_ram), [mc_scavenge](#mc_scavenge), [al_protection](#al_protection), [al_bane](#al_bane), [al_pneuma](#al_pneuma), [al_ruwach](#al_ruwach), [al_angelus](#al_angelus), [al_aqua](#al_aqua).

| ID, icono y máximo | Cliente y Wiki | Patrón, blanco y elemento | SP · casteo · recarga | Requisitos y etiquetas | Presentación o patrón y recurso sugerido |
| --- | --- | --- | --- | --- | --- |
| <a id="nv_trickdead"></a>[Play Dead](../assets/nv_trickdead.png) ×3<br>[nv_trickdead](../skills.js#L209) | 143 NV_TRICKDEAD · IT<br>Play Dead [R](https://irowiki.org/wiki/Play_Dead) [C](https://irowiki.org/classic/Play_Dead) | Apoyo · manual · self<br>utility/utility · weapon | 5 · 0 · 25 | — | anillo<br>Ensayo · ring<br>→ pose de oficio |
| <a id="nv_strike"></a>[Beginner Strike](../assets/mo_balkyoung.png) ×5<br>[nv_strike](../professions.js#L187) | 1016 MO_BALKYOUNG · IT<br>≈ Bash [R](https://irowiki.org/wiki/Bash) [C](https://irowiki.org/classic/Bash) | Golpe · nearest 130<br>physical/physical · weapon | 6 · 0 · 2.6 | physical | strike<br>Ensayo · cut<br>→ hit.str |
| <a id="nv_magic"></a>[Beginner Magic](../assets/hw_magiccrasher.png) ×5<br>[nv_magic](../professions.js#L188) | 365 HW_MAGICCRASHER · ITB<br>≈ Stave Crasher [R](https://irowiki.org/wiki/Magic_Crasher) [C](https://irowiki.org/classic/Magic_Crasher) | Proyectil · nearest 240<br>magic/magic · weapon | 7 · 0.47 · 2.8 | projectile | projectile<br>Ensayo · missile#4, napalm<br>→ explosive_1_128.bmp |
| <a id="nv_adapt"></a>[Adaptability](../assets/hp_manarecharge.png) ×3<br>[nv_adapt](../professions.js#L189) | 481 HP_MANARECHARGE · IT<br>≈ Basic Skill [R](https://irowiki.org/wiki/Basic_Skill) [C](https://irowiki.org/classic/Basic_Skill) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ icono |
| <a id="nv_lucky"></a>[Lucky Beginner](../assets/rl_richs_coin.png) ×3<br>[nv_lucky](../professions.js#L190) | 2552 RL_RICHS_COIN · ITAS<br>≈ Gloria [R](https://irowiki.org/wiki/Gloria) [C](https://irowiki.org/classic/Gloria) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ icono |
| <a id="nv_determination"></a>[Determination](../assets/lk_fury.png) ×1<br>[nv_determination](../professions.js#L191) | 360 LK_FURY · <br>≈ Endure [R](https://irowiki.org/wiki/Endure) [C](https://irowiki.org/classic/Endure) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ icono |
| <a id="nv_plus"></a>[Adaptability Plus](../assets/su_basic_skill.png) ×1<br>[nv_plus](../professions.js#L192) | 5018 SU_BASIC_SKILL · IT<br>≈ Basic Skill [R](https://irowiki.org/wiki/Basic_Skill) [C](https://irowiki.org/classic/Basic_Skill) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ icono |

<a id="hyper"></a>
### Expanded Super Novice · [R](https://irowiki.org/wiki/Expanded_Super_Novice)

Firma **nv_limit**. Procede de Super Novice. Pose masculina 6 · 9, femenina 6 · 9. Audio base ef_firearrow.

Compartidas · [sanctuary](#sanctuary).

| ID, icono y máximo | Cliente y Wiki | Patrón, blanco y elemento | SP · casteo · recarga | Requisitos y etiquetas | Presentación o patrón y recurso sugerido |
| --- | --- | --- | --- | --- | --- |
| <a id="doublebash"></a>[Double Bowling Bash](../assets/kn_onehand.png) ×5<br>[doubleBash](../skills.js#L282) | 495 KN_ONEHAND · IT<br>≈ Bowling Bash [R](https://irowiki.org/wiki/Bowling_Bash) [C](https://irowiki.org/classic/Bowling_Bash) | Ataque · nearest<br>physical/physical · weapon | 18 · 0.45 · 6 | nv_basic 3 · physical | Ataque · audio por golpe<br>Ensayo · impact, ring<br>→ bowling.str |
| <a id="buster"></a>[Meteor Storm Buster](../assets/wz_meteor.png) ×5<br>[buster](../skills.js#L289) | 83 WZ_METEOR · ITS<br>≈ Meteor Storm [R](https://irowiki.org/wiki/Meteor_Storm) [C](https://irowiki.org/classic/Meteor_Storm) | Ataque · densest 250<br>magic/magic · fire | 22 · 1.15 · 8 | mg_firebolt 1 | Ataque · audio por golpe<br>Ensayo · fall, fire<br>→ meteor1.str |
| <a id="nova"></a>[Jack Frost Nova](../assets/mg_frostdiver.png) ×5<br>[nova](../skills.js#L293) | 15 MG_FROSTDIVER · ITSB<br>≈ Jack Frost [R](https://irowiki.org/wiki/Jack_Frost) | Ataque · nearest 130<br>magic/magic · water | 15 · 0.43 · 7 | nv_basic 1 | Ataque<br>Ensayo · ring, frost<br>→ freeze.str, freezing.str |
| <a id="nv_limit"></a>[Limit Break](../assets/all_full_throttle.png) ×1<br>[nv_limit](../professions.js#L194) | 5014 ALL_FULL_THROTTLE · IT<br>≈ Full Throttle [R](https://irowiki.org/wiki/Full_Throttle) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ all_full_throttle.str |
| <a id="nv_harmony"></a>[Physical Harmony](../assets/ab_duplelight.png) ×3<br>[nv_harmony](../professions.js#L195) | 2054 AB_DUPLELIGHT · ITS<br>≈ Duple Light [R](https://irowiki.org/wiki/Duple_Light) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ icono |
| <a id="nv_diversity"></a>[Elemental Diversity](../assets/wl_tetravortex.png) ×3<br>[nv_diversity](../professions.js#L196) | 2217 WL_TETRAVORTEX · ITS<br>≈ Tetra Vortex [R](https://irowiki.org/wiki/Tetra_Vortex) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ icono |
| <a id="nv_wisdom"></a>[Adventurer’s Wisdom](../assets/sa_dragonology.png) ×3<br>[nv_wisdom](../professions.js#L197) | 284 SA_DRAGONOLOGY · IT<br>≈ Dragonology [R](https://irowiki.org/wiki/Dragonology) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ icono |
| <a id="nv_jack"></a>[Jack of All Trades](../assets/sa_abracadabra.png) ×3<br>[nv_jack](../professions.js#L198) | 290 SA_ABRACADABRA · ITS<br>≈ Hocus-pocus [R](https://irowiki.org/wiki/Hocus-pocus) [C](https://irowiki.org/classic/Hocus-pocus) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ icono |

<a id="thief"></a>
### Thief · [R](https://irowiki.org/wiki/Thief) [C](https://irowiki.org/classic/Thief)

Firma **tf_double**. Pose masculina 6 · 9, femenina 6 · 9. Audio base _hit_dagger.

| ID, icono y máximo | Cliente y Wiki | Patrón, blanco y elemento | SP · casteo · recarga | Requisitos y etiquetas | Presentación o patrón y recurso sugerido |
| --- | --- | --- | --- | --- | --- |
| <a id="tf_throwstone"></a>[Throw Stone](../assets/tf_throwstone.png) ×5<br>[tf_throwstone](../skills.js#L214) | 152 TF_THROWSTONE · ITB<br>Stone Fling [R](https://irowiki.org/wiki/Stone_Fling) [C](https://irowiki.org/classic/Stone_Fling) | Ataque · nearest 228<br>physical/physical · neutral | 2 · 0.2 · 2.7 | physical,projectile | Ataque<br>Ensayo · missile#9<br>→ stone-1.bmp |
| <a id="tf_miss"></a>[Improve Dodge](../assets/tf_miss.png) ×3<br>[tf_miss](../skills.js#L217) | 49 TF_MISS · IT<br>Improve Dodge [R](https://irowiki.org/wiki/Improve_Dodge) [C](https://irowiki.org/classic/Improve_Dodge) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ icono |
| <a id="tf_double"></a>[Double Attack](../assets/tf_double.png) ×5<br>[tf_double](../skills.js#L218) | 48 TF_DOUBLE · ITSB<br>Double Attack [R](https://irowiki.org/wiki/Double_Attack) [C](https://irowiki.org/classic/Double_Attack) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ icono |
| <a id="tf_invenom"></a>[Envenom](../assets/tf_invenom.png) ×5<br>[tf_invenom](../skills.js#L219) | 52 TF_POISON · ITB<br>Envenom [R](https://irowiki.org/wiki/Envenom) [C](https://irowiki.org/classic/Envenom) | Ataque · nearest<br>physical/physical · poison | 7 · 0 · 5 | physical,control | venomPulse · thief_invenom<br>Ensayo · venomPulse<br>→ thief_invenom.str, invenom.str |
| <a id="tf_steal"></a>[Steal](../assets/tf_steal.png) ×3<br>[tf_steal](../skills.js#L222) | 50 TF_STEAL · ITS<br>Steal [R](https://irowiki.org/wiki/Steal) [C](https://irowiki.org/classic/Steal) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ steal_coin.str |
| <a id="tf_hiding"></a>[Hiding](../assets/tf_hiding.png) ×3<br>[tf_hiding](../skills.js#L223) | 51 TF_HIDING · IT<br>Hiding [R](https://irowiki.org/wiki/Hiding) [C](https://irowiki.org/classic/Hiding) | Apoyo · self<br>utility/utility · weapon | 5 · 0 · 14 | — | ring<br>→ invincibleoff2.str |
| <a id="ricochet"></a>[Rebote](../assets/tf_throwstone_on.png) ×5<br>[ricochet](../skills.js#L265) | 152 TF_THROWSTONE · ITB<br>≈ Stone Fling [R](https://irowiki.org/wiki/Stone_Fling) [C](https://irowiki.org/classic/Stone_Fling) | Pasiva · self<br>utility/utility · weapon | — | tf_throwstone 1 | pasiva / disparador<br>→ stone-1.bmp |
| <a id="tf_pickstone"></a>[Recolector](../assets/tf_pickstone.png) ×3<br>[tf_pickstone](../skills.js#L267) | 151 TF_PICKSTONE · IT<br>≈ Find Stone [R](https://irowiki.org/wiki/Find_Stone) [C](https://irowiki.org/classic/Find_Stone) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ stone-1.bmp |
| <a id="detox"></a>[Detoxify](../assets/tf_detoxify.png) ×1<br>[detox](../skills.js#L487) | 53 TF_DETOXIFY · IT<br>Detoxify [R](https://irowiki.org/wiki/Detoxify) [C](https://irowiki.org/classic/Detoxify) | Apoyo · self<br>utility/utility · weapon | 4 · 0 · 6 | — | ring<br>Ensayo · ring, leaves<br>→ detoxication.str |

<a id="assassin"></a>
### Assassin · [R](https://irowiki.org/wiki/Assassin) [C](https://irowiki.org/classic/Assassin)

Firma **as_sonicblow**. Procede de Thief. Pose masculina 6 · 9, femenina 6 · 9. Audio base _hit_dagger.

| ID, icono y máximo | Cliente y Wiki | Patrón, blanco y elemento | SP · casteo · recarga | Requisitos y etiquetas | Presentación o patrón y recurso sugerido |
| --- | --- | --- | --- | --- | --- |
| <a id="as_katar"></a>[Katar Mastery](../assets/as_katar.png) ×5<br>[as_katar](../skills.js#L226) | 134 AS_KATAR · ITB<br>Katar Mastery [R](https://irowiki.org/wiki/Katar_Mastery) [C](https://irowiki.org/classic/Katar_Mastery) | Pasiva · self<br>utility/utility · weapon | — | katar | pasiva / disparador<br>→ icono |
| <a id="as_sonicblow"></a>[Sonic Blow](../assets/as_sonicblow.png) ×5<br>[as_sonicblow](../skills.js#L227) | 136 AS_SONICBLOW · ITSB<br>Sonic Blow [R](https://irowiki.org/wiki/Sonic_Blow) [C](https://irowiki.org/classic/Sonic_Blow) | Ataque · priority 103<br>physical/physical · weapon | 9–13 · 0 · 4.6 | katar · physical | sonic · audio por golpe<br>Ensayo · sonic, impact<br>→ sonicblow.str |
| <a id="as_grimtooth"></a>[Grimtooth](../assets/as_grimtooth.png) ×5<br>[as_grimtooth](../skills.js#L230) | 137 AS_GRIMTOOTH · ITSB<br>Grimtooth [R](https://irowiki.org/wiki/Grimtooth) [C](https://irowiki.org/classic/Grimtooth) | Ataque · lineMax 230<br>physical/physical · weapon | 9 · 0.18 · 3.9 | as_sonicblow 2 · tf_hiding 1 · physical | Ataque<br>Ensayo · impact<br>→ earthhit.str |
| <a id="as_enchantpoison"></a>[Enchant Poison](../assets/as_enchantpoison.png) ×3<br>[as_enchantpoison](../skills.js#L240) | 138 AS_ENCHANTPOISON · ITS<br>Enchant Poison [R](https://irowiki.org/wiki/Enchant_Poison) [C](https://irowiki.org/classic/Enchant_Poison) | Apoyo · self<br>utility/utility · weapon | 7 · 0 · 17 | tf_invenom 1 | as_enchantpoison<br>Ensayo · ring<br>→ poison.str |
| <a id="as_venomdust"></a>[Venom Dust](../assets/as_venomdust.png) ×5<br>[as_venomdust](../skills.js#L242) | 140 AS_VENOMDUST · ITS<br>Venom Dust [R](https://irowiki.org/wiki/Venom_Dust) [C](https://irowiki.org/classic/Venom_Dust) | Ataque · nearest 164<br>physical/physical · poison | 12 · 0.24 · 7 | tf_invenom 2 · physical,control | Ataque<br>Ensayo · ring<br>→ venomdust.str, poisonzone.str |
| <a id="as_venomknife"></a>[Venom Knife](../assets/as_venomknife.png) ×5<br>[as_venomknife](../skills.js#L246) | 1004 AS_VENOMKNIFE · ITB<br>Venom Knife [R](https://irowiki.org/wiki/Venom_Knife) [C](https://irowiki.org/classic/Venom_Knife) | Ataque · nearest 224<br>physical/physical · poison | 4 · 0 · 2.6 | physical,projectile | Ataque<br>Ensayo · missile#14, ring<br>→ poison.str |
| <a id="as_cloaking"></a>[Cloaking](../assets/as_cloaking.png) ×3<br>[as_cloaking](../skills.js#L249) | 135 AS_CLOAKING · ITS<br>Cloaking [R](https://irowiki.org/wiki/Cloaking) [C](https://irowiki.org/classic/Cloaking) | Apoyo · self<br>utility/utility · weapon | 8 · 0 · 15 | tf_hiding 1 | as_cloaking<br>Ensayo · ring<br>→ invincibleoff2.str |
| <a id="as_react"></a>[Poison React](../assets/as_poisonreact.png) ×3<br>[as_react](../professions.js#L82) | 139 AS_POISONREACT · ITB<br>Poison React [R](https://irowiki.org/wiki/Poison_React) [C](https://irowiki.org/classic/Poison_React) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ assasin_poisonreact.str, poisonreact.str |

<a id="cross"></a>
### Assassin Cross · [R](https://irowiki.org/wiki/Assassin_Cross) [C](https://irowiki.org/classic/Assassin_Cross)

Firma **asc_breaker**. Procede de Assassin. Pose masculina 6 · 9, femenina 6 · 9. Audio base _hit_dagger.

| ID, icono y máximo | Cliente y Wiki | Patrón, blanco y elemento | SP · casteo · recarga | Requisitos y etiquetas | Presentación o patrón y recurso sugerido |
| --- | --- | --- | --- | --- | --- |
| <a id="asc_breaker"></a>[Soul Breaker](../assets/asc_breaker.png) ×5<br>[asc_breaker](../skills.js#L251) | 379 ASC_BREAKER · ITSB<br>Soul Destroyer [R](https://irowiki.org/wiki/Soul_Destroyer) [C](https://irowiki.org/classic/Soul_Destroyer) | Ataque · nearest 230<br>magic/magic · weapon | 11–15 · 0.48 · 4.3 | — | Ataque<br>Ensayo · impact, ring<br>→ 소울번.str |
| <a id="asc_edp"></a>[Enchant Deadly Poison](../assets/asc_edp.png) ×5<br>[asc_edp](../skills.js#L258) | 378 ASC_EDP · ITS<br>Enchant Deadly Poison [R](https://irowiki.org/wiki/Enchant_Deadly_Poison) [C](https://irowiki.org/classic/Enchant_Deadly_Poison) | Apoyo · self<br>utility/utility · weapon | 16 · 0.24 · 17 | as_enchantpoison 1 | asc_edp<br>Ensayo · ring<br>→ poison_mist.str |
| <a id="asc_meteorassault"></a>[Meteor Assault](../assets/asc_meteorassault.png) ×5<br>[asc_meteorassault](../skills.js#L260) | 406 ASC_METEORASSAULT · ITB<br>Meteor Assault [R](https://irowiki.org/wiki/Meteor_Assault) [C](https://irowiki.org/classic/Meteor_Assault) | Ataque · nearest 140<br>physical/physical · weapon | 14 · 0.22 · 5 | as_sonicblow 2 · physical | Ataque<br>Ensayo · ring, impact<br>→ crash earth.str |
| <a id="asc_katar"></a>[Advanced Katar Mastery](../assets/asc_katar.png) ×5<br>[asc_katar](../skills.js#L264) | 376 ASC_KATAR · ITB<br>Advanced Katar Mastery [R](https://irowiki.org/wiki/Advanced_Katar_Mastery) [C](https://irowiki.org/classic/Advanced_Katar_Mastery) | Pasiva · self<br>utility/utility · weapon | — | katar · as_katar 2 | pasiva / disparador<br>→ icono |
| <a id="asc_catalyst"></a>[Venom Catalyst](../assets/asc_cdp.png) ×3<br>[asc_catalyst](../professions.js#L83) | 407 ASC_CDP · ITS<br>≈ Create Deadly Poison [R](https://irowiki.org/wiki/Create_Deadly_Poison) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ poison.str |
| <a id="asc_momentum"></a>[Critical Momentum](../assets/gc_crossimpact.png) ×3<br>[asc_momentum](../professions.js#L84) | 2022 GC_CROSSIMPACT · ITB<br>≈ Advanced Katar Mastery [R](https://irowiki.org/wiki/Advanced_Katar_Mastery) [C](https://irowiki.org/classic/Advanced_Katar_Mastery) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ icono |

<a id="sword"></a>
### Swordsman · [R](https://irowiki.org/wiki/Swordman) [C](https://irowiki.org/classic/Swordman)

Firma **sm_bash**. Pose masculina 6 · 9, femenina 6 · 9. Audio base ef_bash.

| ID, icono y máximo | Cliente y Wiki | Patrón, blanco y elemento | SP · casteo · recarga | Requisitos y etiquetas | Presentación o patrón y recurso sugerido |
| --- | --- | --- | --- | --- | --- |
| <a id="sm_sword"></a>[Sword Mastery](../assets/sm_sword.png) ×5<br>[sm_sword](../skills.js#L298) | 2 SM_SWORD · ITB<br>Sword Mastery [R](https://irowiki.org/wiki/Sword_Mastery) [C](https://irowiki.org/classic/Sword_Mastery) | Pasiva · self<br>utility/utility · weapon | — | espada o daga | pasiva / disparador<br>→ icono |
| <a id="sm_twohand"></a>[Two-Handed Sword Mastery](../assets/sm_twohand.png) ×3<br>[sm_twohand](../skills.js#L299) | 3 SM_TWOHAND · ITB<br>Two-Handed Sword Mastery [R](https://irowiki.org/wiki/Two-Handed_Sword_Mastery) [C](https://irowiki.org/classic/Two-Handed_Sword_Mastery) | Pasiva · self<br>utility/utility · weapon | — | 2 manos · sm_sword 1 | pasiva / disparador<br>→ icono |
| <a id="sm_recovery"></a>[Increase HP Recovery](../assets/sm_recovery.png) ×3<br>[sm_recovery](../skills.js#L300) | 4 SM_RECOVERY · IT<br>Increase HP Recovery [R](https://irowiki.org/wiki/Increase_HP_Recovery) [C](https://irowiki.org/classic/Increase_HP_Recovery) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ icono |
| <a id="sm_bash"></a>[Bash](../assets/sm_bash.png) ×5<br>[sm_bash](../skills.js#L301) | 5 SM_BASH · IT<br>Bash [R](https://irowiki.org/wiki/Bash) [C](https://irowiki.org/classic/Bash) | Ataque · nearest<br>physical/physical · weapon | 8 · 0 · 2 | physical | bashHit · ef_bash<br>Ensayo · ring, bashHit<br>→ vash00.str |
| <a id="sm_fatalblow"></a>[Fatal Blow](../assets/sm_fatalblow.png) ×1<br>[sm_fatalblow](../skills.js#L305) | 145 SM_FATALBLOW · IT<br>Fatal Blow [R](https://irowiki.org/wiki/Fatal_Blow) [C](https://irowiki.org/classic/Fatal_Blow) | Pasiva · self<br>utility/utility · weapon | — | sm_bash 2 | pasiva / disparador<br>→ stun.str |
| <a id="sm_magnum"></a>[Magnum Break](../assets/sm_magnum.png) ×5<br>[sm_magnum](../skills.js#L306) | 7 SM_MAGNUM · ITS<br>Magnum Break [R](https://irowiki.org/wiki/Magnum_Break) [C](https://irowiki.org/classic/Magnum_Break) | Ataque · nearest 126<br>physical/physical · fire | 14 · 0 · 4 | sm_bash 1 · physical | flameWave · ef_magnumbreak<br>Ensayo · flameWave<br>→ firehit.str |
| <a id="sm_provoke"></a>[Provoke](../assets/sm_provoke.png) ×3<br>[sm_provoke](../skills.js#L309) | 6 SM_PROVOKE · ITS<br>Provoke [R](https://irowiki.org/wiki/Provoke) [C](https://irowiki.org/classic/Provoke) | Apoyo · nearest 170<br>utility/utility · weapon | 5 · 0 · 10 | — | Apoyo<br>Ensayo · sin emisión directa<br>→ provoke.str, proboke.str |
| <a id="sm_endure"></a>[Endure](../assets/sm_endure.png) ×3<br>[sm_endure](../skills.js#L311) | 8 SM_ENDURE · IT<br>Endure [R](https://irowiki.org/wiki/Endure) [C](https://irowiki.org/classic/Endure) | Apoyo · self 100<br>utility/utility · weapon | 8 · 0 · 10 | sm_provoke 1 | sm_endure<br>Ensayo · ring<br>→ keeping.str |
| <a id="sm_moving"></a>[Moving Guard](../assets/cr_shrink.png) ×3<br>[sm_moving](../professions.js#L41) | 1002 CR_SHRINK · ITB<br>≈ Shrink [R](https://irowiki.org/wiki/Shrink) [C](https://irowiki.org/classic/Shrink) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ icono |

<a id="knight"></a>
### Knight · [R](https://irowiki.org/wiki/Knight) [C](https://irowiki.org/classic/Knight)

Firma **kn_bowlingbash**. Procede de Swordsman. Pose masculina 6 · 9, femenina 6 · 9. Audio base ef_bash.

| ID, icono y máximo | Cliente y Wiki | Patrón, blanco y elemento | SP · casteo · recarga | Requisitos y etiquetas | Presentación o patrón y recurso sugerido |
| --- | --- | --- | --- | --- | --- |
| <a id="kn_bowlingbash"></a>[Bowling Bash](../assets/kn_bowlingbash.png) ×5<br>[kn_bowlingbash](../skills.js#L313) | 62 KN_BOWLINGBASH · IT<br>Bowling Bash [R](https://irowiki.org/wiki/Bowling_Bash) [C](https://irowiki.org/classic/Bowling_Bash) | Ataque · nearest 125<br>physical/physical · weapon | 15 · 0.48 · 5 | physical | Ataque · ef_bash<br>Ensayo · impact, ring<br>→ bowling.str |
| <a id="kn_autocounter"></a>[Auto Counter](../assets/kn_autocounter.png) ×3<br>[kn_autocounter](../skills.js#L317) | 61 KN_AUTOCOUNTER · ITSB<br>Counter Attack [R](https://irowiki.org/wiki/Counter_Attack) [C](https://irowiki.org/classic/Counter_Attack) | Apoyo · nearest 69<br>utility/utility · weapon | 6 · 0 · 6 | sm_endure 1 | kn_autocounter<br>Ensayo · ring<br>→ autocounter.str |
| <a id="kn_twohandquicken"></a>[Two-Hand Quicken](../assets/kn_twohandquicken.png) ×5<br>[kn_twohandquicken](../skills.js#L319) | 60 KN_TWOHANDQUICKEN · IT<br>Twohand Quicken [R](https://irowiki.org/wiki/Twohand_Quicken) [C](https://irowiki.org/classic/Twohand_Quicken) | Apoyo · self<br>utility/utility · weapon | 12 · 0.2 · 14 | 2 manos · sm_twohand 1 | kn_twohandquicken<br>Ensayo · ring<br>→ twohand.str |
| <a id="kn_pierce"></a>[Pierce](../assets/kn_pierce.png) ×5<br>[kn_pierce](../skills.js#L322) | 56 KN_PIERCE · ITS<br>Pierce [R](https://irowiki.org/wiki/Pierce) [C](https://irowiki.org/classic/Pierce) | Ataque · priority 150<br>physical/physical · weapon | 7 · 0 · 2.8 | spear · physical | Ataque · audio por golpe<br>Ensayo · impact, ring<br>→ pierce.str |
| <a id="kn_brandishspear"></a>[Brandish Spear](../assets/kn_brandishspear.png) ×5<br>[kn_brandishspear](../skills.js#L326) | 57 KN_BRANDISHSPEAR · ITSB<br>Brandish Spear [R](https://irowiki.org/wiki/Brandish_Spear) [C](https://irowiki.org/classic/Brandish_Spear) | Ataque · nearest 175<br>physical/physical · weapon | 13 · 0.6 · 4 | spear · kn_pierce 1 · physical | Ataque<br>Ensayo · slash, impact<br>→ brandish.str, brandish2.str |
| <a id="kn_spearmastery"></a>[Spear Mastery](../assets/kn_spearmastery.png) ×3<br>[kn_spearmastery](../skills.js#L490) | 55 KN_SPEARMASTERY · ITB<br>Spear Mastery [R](https://irowiki.org/wiki/Spear_Mastery) [C](https://irowiki.org/classic/Spear_Mastery) | Pasiva · self<br>utility/utility · weapon | — | spear · kn_pierce 1 | pasiva / disparador<br>→ icono |
| <a id="kn_spearboomerang"></a>[Spear Boomerang](../assets/kn_spearboomerang.png) ×4<br>[kn_spearboomerang](../skills.js#L491) | 59 KN_SPEARBOOMERANG · IT<br>Spear Boomerang [C](https://irowiki.org/classic/Spear_Boomerang) | Ataque · nearest 290<br>physical/physical · weapon | 9 · 0.3 · 3.8 | spear · kn_pierce 1 · physical,projectile | Ataque<br>Ensayo · missile#14<br>→ spearboomerang.str |
| <a id="kn_charge"></a>[Charge Attack](../assets/kn_chargeatk.png) ×3<br>[kn_charge](../professions.js#L42) | 1001 KN_CHARGEATK · IT<br>Charge Attack [R](https://irowiki.org/wiki/Charge_Attack) [C](https://irowiki.org/classic/Charge_Attack) | Línea · lineMax 253<br>physical/physical · weapon | 12 · 0 · 4.5 | physical | line<br>Ensayo · sin emisión directa<br>→ spearstab.str |

<a id="lord"></a>
### Lord Knight · [R](https://irowiki.org/wiki/Lord_Knight) [C](https://irowiki.org/classic/Lord_Knight)

Firma **lk_spiralpierce**. Procede de Knight. Pose masculina 6 · 9, femenina 6 · 9. Audio base ef_bash.

| ID, icono y máximo | Cliente y Wiki | Patrón, blanco y elemento | SP · casteo · recarga | Requisitos y etiquetas | Presentación o patrón y recurso sugerido |
| --- | --- | --- | --- | --- | --- |
| <a id="lk_aurablade"></a>[Aura Blade](../assets/lk_aurablade.png) ×5<br>[lk_aurablade](../skills.js#L500) | 355 LK_AURABLADE · IT<br>Aura Blade [C](https://irowiki.org/classic/Aura_Blade) | Apoyo · self 158<br>utility/utility · weapon | 10 · 0 · 12 | — | lk_aurablade<br>Ensayo · ring<br>→ aura.str |
| <a id="lk_concentration"></a>[Concentration](../assets/lk_concentration.png) ×3<br>[lk_concentration](../skills.js#L502) | 357 LK_CONCENTRATION · IT<br>Spear Dynamo [R](https://irowiki.org/wiki/Spear_Dynamo) [C](https://irowiki.org/classic/Spear_Dynamo) | Apoyo · self 160<br>utility/utility · weapon | 10 · 0 · 12 | — | lk_concentration<br>Ensayo · ring<br>→ concentration.str |
| <a id="lk_spiralpierce"></a>[Spiral Pierce](../assets/lk_spiralpierce.png) ×5<br>[lk_spiralpierce](../skills.js#L504) | 397 LK_SPIRALPIERCE · ITSB<br>Clashing Spiral [R](https://irowiki.org/wiki/Clashing_Spiral) [C](https://irowiki.org/classic/Clashing_Spiral) | Ataque · priority 174<br>physical/physical · weapon | 15 · 0.45 · 6 | spear · kn_pierce 2 · physical | Ataque · audio por golpe<br>Ensayo · impact<br>→ spear_step.str, pierce.str |
| <a id="lk_headcrush"></a>[Head Crush](../assets/lk_headcrush.png) ×5<br>[lk_headcrush](../skills.js#L508) | 398 LK_HEADCRUSH · IT<br>Traumatic Blow [R](https://irowiki.org/wiki/Traumatic_Blow) [C](https://irowiki.org/classic/Traumatic_Blow) | Ataque · nearest<br>physical/physical · weapon | 9 · 0 · 5 | physical | Ataque<br>Ensayo · ring<br>→ cwound.str |
| <a id="lk_jointbeat"></a>[Joint Beat](../assets/lk_jointbeat.png) ×3<br>[lk_jointbeat](../skills.js#L515) | 399 LK_JOINTBEAT · IT<br>Vital Strike [R](https://irowiki.org/wiki/Vital_Strike) [C](https://irowiki.org/classic/Vital_Strike) | Ataque · nearest<br>physical/physical · weapon | 8 · 0 · 5 | physical | Ataque<br>Ensayo · impact<br>→ hit.str |
| <a id="lk_berserk"></a>[Berserk](../assets/lk_berserk.png) ×1<br>[lk_berserk](../skills.js#L518) | 359 LK_BERSERK · IT<br>Frenzy [R](https://irowiki.org/wiki/Frenzy) [C](https://irowiki.org/classic/Frenzy) | Apoyo · manual · self<br>utility/utility · weapon | 20% · 0 · 35 | — | lk_berserk<br>Ensayo · ring<br>→ 버서크.str |
| <a id="lk_parry"></a>[Sword Parry](../assets/lk_parrying.png) ×3<br>[lk_parry](../professions.js#L43) | 356 LK_PARRYING · ITB<br>Parry [R](https://irowiki.org/wiki/Parry) [C](https://irowiki.org/classic/Parry) | Pasiva · self<br>utility/utility · weapon | — | twoHandSword | pasiva / disparador<br>→ autocounter.str |

<a id="archer"></a>
### Archer · [R](https://irowiki.org/wiki/Archer) [C](https://irowiki.org/classic/Archer)

Firma **ac_double**. Pose masculina 6 · 9, femenina 6 · 9. Audio base attack_bow.

| ID, icono y máximo | Cliente y Wiki | Patrón, blanco y elemento | SP · casteo · recarga | Requisitos y etiquetas | Presentación o patrón y recurso sugerido |
| --- | --- | --- | --- | --- | --- |
| <a id="ac_double"></a>[Double Strafe](../assets/ac_double.png) ×5<br>[ac_double](../skills.js#L337) | 46 AC_DOUBLE · ITS<br>Double Strafe [R](https://irowiki.org/wiki/Double_Strafe) [C](https://irowiki.org/classic/Double_Strafe) | Ataque · nearest<br>physical/physical · weapon | 6–10 · 0 · 2.8 | arco · physical,projectile | flecha · audio por golpe<br>Ensayo · arrow#15, impact<br>→ arrowshot.str |
| <a id="ac_shower"></a>[Arrow Shower](../assets/ac_shower.png) ×5<br>[ac_shower](../skills.js#L348) | 47 AC_SHOWER · ITSB<br>Arrow Shower [R](https://irowiki.org/wiki/Arrow_Shower) [C](https://irowiki.org/classic/Arrow_Shower) | Ataque · densest<br>physical/physical · weapon | 15 · 0.38 · 4 | arco · ac_double 2 · physical,projectile | flechas · attack_bow<br>Ensayo · arrow, ring<br>→ arrowshot.str |
| <a id="ac_owl"></a>[Owl's Eye](../assets/ac_owl.png) ×5<br>[ac_owl](../skills.js#L358) | 43 AC_OWL · ITS<br>Owl's Eye [R](https://irowiki.org/wiki/Owl's_Eye) [C](https://irowiki.org/classic/Owl's_Eye) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ icono |
| <a id="ac_vulture"></a>[Vulture's Eye](../assets/ac_vulture.png) ×3<br>[ac_vulture](../skills.js#L359) | 44 AC_VULTURE · ITSB<br>Vulture's Eye [R](https://irowiki.org/wiki/Vulture's_Eye) [C](https://irowiki.org/classic/Vulture's_Eye) | Pasiva · self<br>utility/utility · weapon | — | ac_owl 1 | pasiva / disparador<br>→ icono |
| <a id="ac_concentration"></a>[Improve Concentration](../assets/ac_concentration.png) ×3<br>[ac_concentration](../skills.js#L360) | 45 AC_CONCENTRATION · IT<br>Improve Concentration [R](https://irowiki.org/wiki/Improve_Concentration) [C](https://irowiki.org/classic/Improve_Concentration) | Apoyo · self<br>utility/utility · weapon | 12 · 0.3 · 17 | ac_vulture 1 | ac_concentration<br>Ensayo · ring<br>→ ac_concentration.str |
| <a id="ac_chargearrow"></a>[Charge Arrow](../assets/ac_chargearrow.png) ×5<br>[ac_chargearrow](../skills.js#L362) | 148 AC_CHARGEARROW · IT<br>Arrow Repel [R](https://irowiki.org/wiki/Arrow_Repel) [C](https://irowiki.org/classic/Arrow_Repel) | Ataque · nearest 130<br>physical/physical · weapon | 9 · 0.36 · 3 | arco · physical,projectile | flecha<br>Ensayo · arrow#15<br>→ arrowshot.str |
| <a id="ac_makingarrow"></a>[Arrow Crafting](../assets/ac_makingarrow.png) ×4<br>[ac_makingarrow](../skills.js#L365) | 147 AC_MAKINGARROW · ITS<br>Arrow Crafting [R](https://irowiki.org/wiki/Arrow_Crafting) [C](https://irowiki.org/classic/Arrow_Crafting) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ icono |
| <a id="ht_phantasmic"></a>[Phantasmic Arrow](../assets/ht_phantasmic.png) ×5<br>[ht_phantasmic](../skills.js#L366) | 1009 HT_PHANTASMIC · ITSB<br>Phantasmic Arrow [R](https://irowiki.org/wiki/Phantasmic_Arrow) | Ataque · lineMax<br>physical/physical · weapon | 8 · 0.28 · 3.4 | arco · physical,projectile | flecha<br>Ensayo · arrow#15<br>→ arrowshot.str |
| <a id="ac_precise"></a>[Precise Shot](../assets/ht_detecting.png) ×3<br>[ac_precise](../professions.js#L72) | 130 HT_DETECTING · IT<br>≈ Owl's Eye [R](https://irowiki.org/wiki/Owl%27s_Eye) | Proyectil · priority 240<br>physical/physical · weapon | 7 · 0 · 2.8 | archery · physical,projectile | projectile<br>Ensayo · arrow#9, impact<br>→ aimed.str |

<a id="hunter"></a>
### Hunter · [R](https://irowiki.org/wiki/Hunter) [C](https://irowiki.org/classic/Hunter)

Firma **ht_falcon**. Procede de Archer. Pose masculina 6 · 8, femenina 6 · 8. Audio base attack_bow.

| ID, icono y máximo | Cliente y Wiki | Patrón, blanco y elemento | SP · casteo · recarga | Requisitos y etiquetas | Presentación o patrón y recurso sugerido |
| --- | --- | --- | --- | --- | --- |
| <a id="ht_falcon"></a>[Falconry Mastery](../assets/ht_falcon.png) ×1<br>[ht_falcon](../skills.js#L377) | 127 HT_FALCON · IT<br>Falconry Mastery [R](https://irowiki.org/wiki/Falconry_Mastery) [C](https://irowiki.org/classic/Falconry_Mastery) | Pasiva · self<br>utility/utility · weapon | — | arco | pasiva / disparador<br>→ icono |
| <a id="ht_steelcrow"></a>[Steel Crow](../assets/ht_steelcrow.png) ×5<br>[ht_steelcrow](../skills.js#L378) | 128 HT_STEELCROW · ITB<br>Steel Crow [R](https://irowiki.org/wiki/Steel_Crow) [C](https://irowiki.org/classic/Steel_Crow) | Pasiva · self<br>utility/utility · weapon | — | arco · ht_blitzbeat 1 | pasiva / disparador<br>→ hit.str |
| <a id="ht_blitzbeat"></a>[Blitz Beat](../assets/ht_blitzbeat.png) ×5<br>[ht_blitzbeat](../skills.js#L390) | 129 HT_BLITZBEAT · ITSB<br>Blitz Beat [R](https://irowiki.org/wiki/Blitz_Beat) [C](https://irowiki.org/classic/Blitz_Beat) | Ataque · nearest<br>physical/physical · weapon | 8–16 · 0.45 · 3.8 | arco · ht_falcon 1 · physical,summon | barrage · ring · audio por golpe<br>Ensayo · impact, ring<br>→ hit.str |
| <a id="ht_landmine"></a>[Land Mine](../assets/ht_landmine.png) ×5<br>[ht_landmine](../skills.js#L392) | 116 HT_LANDMINE · ITSB<br>Land Mine [R](https://irowiki.org/wiki/Land_Mine) [C](https://irowiki.org/classic/Land_Mine) | Ataque · predictedPath<br>physical/physical · earth | 9 · 0.18 · 4 | physical | Ataque<br>Ensayo · fire<br>→ landmine.str |
| <a id="ht_anklesnare"></a>[Ankle Snare](../assets/ht_anklesnare.png) ×3<br>[ht_anklesnare](../skills.js#L395) | 117 HT_ANKLESNARE · ITS<br>Ankle Snare [C](https://irowiki.org/classic/Ankle_Snare) | Apoyo · predictedPath<br>utility/utility · weapon | 6 · 0.1 · 5 | control | trap · pulse<br>Ensayo · ring<br>→ skidtrap.str |
| <a id="ht_freezingtrap"></a>[Freezing Trap](../assets/ht_freezingtrap.png) ×3<br>[ht_freezingtrap](../skills.js#L397) | 121 HT_FREEZINGTRAP · ITSB<br>Freezing Trap [R](https://irowiki.org/wiki/Freezing_Trap) [C](https://irowiki.org/classic/Freezing_Trap) | Ataque · predictedPath<br>physical/physical · water | 11 · 0.15 · 6 | ht_anklesnare 1 · physical,control | Ataque<br>Ensayo · frost, ring<br>→ freeze.str |
| <a id="ht_claymoretrap"></a>[Claymore Trap](../assets/ht_claymoretrap.png) ×5<br>[ht_claymoretrap](../skills.js#L401) | 123 HT_CLAYMORETRAP · ITSB<br>Claymore Trap [R](https://irowiki.org/wiki/Claymore_Trap) [C](https://irowiki.org/classic/Claymore_Trap) | Ataque · predictedPath<br>physical/physical · fire | 16 · 0.24 · 6 | ht_landmine 1 · physical | Ataque<br>Ensayo · fire<br>→ claymore.str |
| <a id="ht_expert"></a>[Trap Expertise](../assets/ht_power.png) ×3<br>[ht_expert](../professions.js#L73) | 499 HT_POWER · ITS<br>≈ Trap Research [R](https://irowiki.org/wiki/Trap_Research) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ icono |

<a id="sniper"></a>
### Sniper · [R](https://irowiki.org/wiki/Sniper) [C](https://irowiki.org/classic/Sniper)

Firma **sn_falconassault**. Procede de Hunter. Pose masculina 6 · 8, femenina 6 · 8. Audio base attack_bow.

| ID, icono y máximo | Cliente y Wiki | Patrón, blanco y elemento | SP · casteo · recarga | Requisitos y etiquetas | Presentación o patrón y recurso sugerido |
| --- | --- | --- | --- | --- | --- |
| <a id="sn_sight"></a>[True Sight](../assets/sn_sight.png) ×5<br>[sn_sight](../skills.js#L525) | 380 SN_SIGHT · IT<br>Falcon Eyes [R](https://irowiki.org/wiki/Falcon_Eyes) [C](https://irowiki.org/classic/Falcon_Eyes) | Apoyo · self 264<br>utility/utility · weapon | 12 · 0 · 14 | — | sn_sight<br>Ensayo · ring<br>→ concentration.str |
| <a id="sn_falconassault"></a>[Falcon Assault](../assets/sn_falconassault.png) ×5<br>[sn_falconassault](../skills.js#L527) | 381 SN_FALCONASSAULT · ITB<br>Falcon Assault [R](https://irowiki.org/wiki/Falcon_Assault) [C](https://irowiki.org/classic/Falcon_Assault) | Ataque · priority 305<br>physical/physical · weapon | 14 · 0.38 · 6 | ht_blitzbeat 2 · physical,summon | Ataque · audio por golpe<br>Ensayo · impact<br>→ hit.str |
| <a id="sn_sharpshooting"></a>[Sharp Shooting](../assets/sn_sharpshooting.png) ×5<br>[sn_sharpshooting](../skills.js#L533) | 382 SN_SHARPSHOOTING · ITB<br>Focused Arrow Strike [R](https://irowiki.org/wiki/Focused_Arrow_Strike) [C](https://irowiki.org/classic/Focused_Arrow_Strike) | Ataque · lineMax 253<br>physical/physical · weapon | 12 · 0.52 · 5 | physical,projectile | Ataque<br>Ensayo · arrow#15<br>→ aimed.str |
| <a id="sn_windwalk"></a>[Wind Walk](../assets/sn_windwalk.png) ×3<br>[sn_windwalk](../skills.js#L542) | 383 SN_WINDWALK · IT<br>Wind Walker [R](https://irowiki.org/wiki/Wind_Walk) [C](https://irowiki.org/classic/Wind_Walk) | Apoyo · self 255<br>utility/utility · weapon | 8 · 0 · 14 | — | sn_windwalk<br>Ensayo · ring<br>→ windhit.str |
| <a id="sn_focus"></a>[Focused Aim](../assets/ra_fearbreeze.png) ×3<br>[sn_focus](../professions.js#L74) | 2234 RA_FEARBREEZE · IT<br>≈ Falcon Eyes [R](https://irowiki.org/wiki/Falcon_Eyes) [C](https://irowiki.org/classic/Falcon_Eyes) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ icono |
| <a id="sn_detonate"></a>[Trap Detonation](../assets/ht_blastmine.png) ×3<br>[sn_detonate](../professions.js#L75) | 122 HT_BLASTMINE · ITSB<br>≈ Detonator [R](https://irowiki.org/wiki/Detonator) | Apoyo · self<br>utility/utility · weapon | 5 · 0 · 6 | — | support<br>Ensayo · ring<br>→ blastmine.str |

<a id="bard"></a>
### Bard · [C](https://irowiki.org/classic/Bard)

Firma **ba_musicalstrike**. Procede de Archer. Pose masculina 6 · 9, femenina 6 · 9. Audio base attack_bow.

| ID, icono y máximo | Cliente y Wiki | Patrón, blanco y elemento | SP · casteo · recarga | Requisitos y etiquetas | Presentación o patrón y recurso sugerido |
| --- | --- | --- | --- | --- | --- |
| <a id="ba_musicalstrike"></a>[Musical Strike](../assets/ba_musicalstrike.png) ×5<br>[ba_musicalstrike](../skills.js#L590) | 316 BA_MUSICALSTRIKE · IT<br>Melody Strike [R](https://irowiki.org/wiki/Musical_Strike) [C](https://irowiki.org/classic/Musical_Strike) | Ataque · nearest 202<br>physical/physical · weapon | 8 · 0.18 · 3.6 | instrumento · physical,projectile | Ataque · guitar<br>Ensayo · ring<br>→ note_1.str |
| <a id="ba_musicallesson"></a>[Music Lessons](../assets/ba_musicallesson.png) ×5<br>[ba_musicallesson](../skills.js#L593) | 315 BA_MUSICALLESSON · ITSB<br>Music Lessons [R](https://irowiki.org/wiki/Music_Lessons) | Pasiva · self<br>utility/utility · weapon | — | instrumento | pasiva / disparador<br>→ note_1.str |
| <a id="ba_dissonance"></a>[Dissonance](../assets/ba_dissonance.png) ×4<br>[ba_dissonance](../skills.js#L594) | 317 BA_DISSONANCE · ITSB<br>Unchained Serenade [R](https://irowiki.org/wiki/Dissonance) [C](https://irowiki.org/classic/Dissonance) | Ataque · nearest 136<br>physical/physical · weapon | 13 · 0.25 · 7 | physical | Ataque<br>Ensayo · ring, note<br>→ note_1.str |
| <a id="ba_frostjoke"></a>[Frost Joke](../assets/ba_frostjoke.png) ×3<br>[ba_frostjoke](../skills.js#L597) | 318 BA_FROSTJOKE · IT<br>Unbarring Octave [R](https://irowiki.org/wiki/Unbarring_Octave) [C](https://irowiki.org/classic/Unbarring_Octave) | Apoyo · nearest 128<br>utility/utility · weapon | 11 · 0.2 · 8 | control | pulse<br>Ensayo · ring<br>→ freeze.str |
| <a id="ba_poembragi"></a>[Poem of Bragi](../assets/ba_poembragi.png) ×3<br>[ba_poembragi](../skills.js#L599) | 321 BA_POEMBRAGI · ITS<br>Magic Strings [R](https://irowiki.org/wiki/Magic_Strings) [C](https://irowiki.org/classic/Magic_Strings) | Aura · self<br>utility/utility · weapon | 3 · 0 · 3 | — | aura<br>Ensayo · sin emisión directa<br>→ note_1.str |
| <a id="ba_appleidun"></a>[Apple of Idun](../assets/ba_appleidun.png) ×3<br>[ba_appleidun](../skills.js#L600) | 322 BA_APPLEIDUN · ITS<br>Song of Lutie [R](https://irowiki.org/wiki/Song_of_Lutie) [C](https://irowiki.org/classic/Song_of_Lutie) | Aura · self<br>utility/utility · weapon | 3 · 0 · 3 | — | aura<br>Ensayo · sin emisión directa<br>→ note_1.str |
| <a id="ba_assassincross"></a>[Assassin Cross of Sunset](../assets/ba_assassincross.png) ×3<br>[ba_assassincross](../skills.js#L601) | 320 BA_ASSASSINCROSS · ITS<br>Impressive Riff [R](https://irowiki.org/wiki/Impressive_Riff) [C](https://irowiki.org/classic/Impressive_Riff) | Aura · self<br>utility/utility · weapon | 3 · 0 · 3 | ba_musicallesson 1 | aura<br>Ensayo · sin emisión directa<br>→ note_1.str |
| <a id="ba_rhythm"></a>[Rhythm](../assets/ba_whistle.png) ×3<br>[ba_rhythm](../professions.js#L76) | 319 BA_WHISTLE · ITS<br>≈ Music Lessons [R](https://irowiki.org/wiki/Music_Lessons) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ note_1.str |

<a id="clown"></a>
### Clown · [R](https://irowiki.org/wiki/Minstrel) [C](https://irowiki.org/classic/Minstrel)

Firma **cg_arrowvulcan**. Procede de Bard. Pose masculina 6 · 9, femenina 6 · 9. Audio base attack_bow.

| ID, icono y máximo | Cliente y Wiki | Patrón, blanco y elemento | SP · casteo · recarga | Requisitos y etiquetas | Presentación o patrón y recurso sugerido |
| --- | --- | --- | --- | --- | --- |
| <a id="cg_arrowvulcan"></a>[Arrow Vulcan](../assets/cg_arrowvulcan.png) ×5<br>[cg_arrowvulcan](../skills.js#L618) | 394 CG_ARROWVULCAN · IT<br>Arrow Vulcan [R](https://irowiki.org/wiki/Arrow_Vulcan) [C](https://irowiki.org/classic/Arrow_Vulcan) | Ataque · priority 226<br>physical/physical · weapon | 18 · 0.46 · 7 | instrumento o látigo · physical | Ataque · audio por golpe<br>Ensayo · arrow#15, impact<br>→ arrowshot.str |
| <a id="bd_encore"></a>[Encore](../assets/bd_encore.png) ×3<br>[bd_encore](../skills.js#L622) | 305 BD_ENCORE · ITS<br>Encore [R](https://irowiki.org/wiki/Encore) [C](https://irowiki.org/classic/Encore) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ note_1.str |
| <a id="bd_drumbattlefield"></a>[Drum on the Battlefield](../assets/bd_drumbattlefield.png) ×3<br>[bd_drumbattlefield](../skills.js#L623) | 309 BD_DRUMBATTLEFIELD · ITS<br>Battle Theme [R](https://irowiki.org/wiki/Battle_Theme) [C](https://irowiki.org/classic/Battle_Theme) | Aura · self<br>utility/utility · weapon | 4 · 0 · 3 | — | aura<br>Ensayo · sin emisión directa<br>→ note_1.str |
| <a id="bd_lullaby"></a>[Lullaby](../assets/bd_lullaby.png) ×3<br>[bd_lullaby](../skills.js#L624) | 306 BD_LULLABY · ITS<br>Lullaby [R](https://irowiki.org/wiki/Lullaby) [C](https://irowiki.org/classic/Lullaby) | Apoyo · nearest 210<br>utility/utility · weapon | 14 · 0.28 · 8 | — | ring<br>→ sleep.str |
| <a id="cg_resonance"></a>[Resonance](../assets/wm_reverberation.png) ×5<br>[cg_resonance](../professions.js#L77) | 2414 WM_REVERBERATION · ITS<br>≈ Reverberation [R](https://irowiki.org/wiki/Reverberation) | Barrido · nearest 154<br>physical/physical · weapon | 12 · 0 · 4.8 | physical | radial<br>Ensayo · ring<br>→ note_1.str |
| <a id="cg_focus"></a>[Harmonic Focus](../assets/wm_lesson.png) ×3<br>[cg_focus](../professions.js#L78) | 2412 WM_LESSON · IT<br>≈ Music Lessons [R](https://irowiki.org/wiki/Music_Lessons) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ note_1.str |

<a id="dancer"></a>
### Dancer · [R](https://irowiki.org/wiki/Dancer) [C](https://irowiki.org/classic/Dancer)

Firma **dc_throwarrow**. Procede de Archer. Pose masculina 6 · 9, femenina 6 · 9. Audio base _hit_dagger.

| ID, icono y máximo | Cliente y Wiki | Patrón, blanco y elemento | SP · casteo · recarga | Requisitos y etiquetas | Presentación o patrón y recurso sugerido |
| --- | --- | --- | --- | --- | --- |
| <a id="dc_throwarrow"></a>[Throw Arrow](../assets/dc_throwarrow.png) ×5<br>[dc_throwarrow](../skills.js#L603) | 324 DC_THROWARROW · IT<br>Slinging Arrow [R](https://irowiki.org/wiki/Slinging_Arrow) [C](https://irowiki.org/classic/Slinging_Arrow) | Ataque · nearest 212<br>physical/physical · weapon | 7 · 0.12 · 3 | látigo · physical,projectile | Ataque · audio por golpe<br>Ensayo · arrow#15, impact<br>→ note_1.str |
| <a id="dc_dancinglesson"></a>[Dance Lessons](../assets/dc_dancinglesson.png) ×5<br>[dc_dancinglesson](../skills.js#L606) | 323 DC_DANCINGLESSON · ITSB<br>Dance Lessons [R](https://irowiki.org/wiki/Dance_Lessons) [C](https://irowiki.org/classic/Dance_Lessons) | Pasiva · self<br>utility/utility · weapon | — | látigo | pasiva / disparador<br>→ note_1.str |
| <a id="dc_uglydance"></a>[Ugly Dance](../assets/dc_uglydance.png) ×4<br>[dc_uglydance](../skills.js#L607) | 325 DC_UGLYDANCE · ITS<br>Hip Shaker [R](https://irowiki.org/wiki/Hip_Shaker) [C](https://irowiki.org/classic/Hip_Shaker) | Ataque · nearest 102<br>physical/physical · weapon | 12 · 0.12 · 6.8 | physical | Ataque<br>Ensayo · ring, note<br>→ note_1.str |
| <a id="dc_dontforgetme"></a>[Don't Forget Me](../assets/dc_dontforgetme.png) ×3<br>[dc_dontforgetme](../skills.js#L610) | 328 DC_DONTFORGETME · ITS<br>Slow Grace [R](https://irowiki.org/wiki/Please_Don't_Forget_Me) [C](https://irowiki.org/classic/Please_Don't_Forget_Me) | Apoyo · nearest 118<br>utility/utility · weapon | 10 · 0.15 · 7 | — | Apoyo<br>Ensayo · ring, note<br>→ note_1.str |
| <a id="dc_fortunekiss"></a>[Fortune's Kiss](../assets/dc_fortunekiss.png) ×4<br>[dc_fortunekiss](../skills.js#L612) | 329 DC_FORTUNEKISS · ITS<br>Lady Luck [R](https://irowiki.org/wiki/Lady_Luck) [C](https://irowiki.org/classic/Lady_Luck) | Aura · self<br>utility/utility · weapon | 3 · 0 · 3 | — | aura<br>Ensayo · sin emisión directa<br>→ note_1.str |
| <a id="dc_serviceforyou"></a>[Service for You](../assets/dc_serviceforyou.png) ×3<br>[dc_serviceforyou](../skills.js#L613) | 330 DC_SERVICEFORYOU · ITS<br>Gypsy's Kiss [R](https://irowiki.org/wiki/Gypsy's_Kiss) [C](https://irowiki.org/classic/Gypsy's_Kiss) | Aura · self<br>utility/utility · weapon | 3 · 0 · 3 | dc_dancinglesson 1 | aura<br>Ensayo · sin emisión directa<br>→ note_1.str |
| <a id="dc_humming"></a>[Humming](../assets/dc_humming.png) ×3<br>[dc_humming](../skills.js#L614) | 327 DC_HUMMING · ITS<br>Focus Ballet [R](https://irowiki.org/wiki/Humming) | Aura · self<br>utility/utility · weapon | 2 · 0 · 3 | — | aura<br>Ensayo · sin emisión directa<br>→ note_1.str |
| <a id="dc_scream"></a>[Scream](../assets/dc_scream.png) ×3<br>[dc_scream](../skills.js#L615) | 326 DC_SCREAM · ITS<br>Dazzler [R](https://irowiki.org/wiki/Dazzler) [C](https://irowiki.org/classic/Dazzler) | Apoyo · nearest 128<br>utility/utility · weapon | 12 · 0 · 8 | — | pulse<br>Ensayo · ring<br>→ stun.str |
| <a id="dc_momentum"></a>[Dance Momentum](../assets/dc_winkcharm.png) ×3<br>[dc_momentum](../professions.js#L79) | 1011 DC_WINKCHARM · ITS<br>≈ Dance Lessons [R](https://irowiki.org/wiki/Dance_Lessons) [C](https://irowiki.org/classic/Dance_Lessons) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ note_1.str |

<a id="gypsy"></a>
### Gypsy · [R](https://irowiki.org/wiki/Gypsy) [C](https://irowiki.org/classic/Gypsy)

Firma **cg_arrowvulcan**. Procede de Dancer. Pose masculina 6 · 9, femenina 6 · 9. Audio base _hit_dagger.

Compartidas · [cg_arrowvulcan](#cg_arrowvulcan), [bd_encore](#bd_encore).

| ID, icono y máximo | Cliente y Wiki | Patrón, blanco y elemento | SP · casteo · recarga | Requisitos y etiquetas | Presentación o patrón y recurso sugerido |
| --- | --- | --- | --- | --- | --- |
| <a id="cg_tarotcard"></a>[Tarot Card of Fate](../assets/cg_tarotcard.png) ×4<br>[cg_tarotcard](../skills.js#L632) | 489 CG_TAROTCARD · ITS<br>Tarot Card of Fate [R](https://irowiki.org/wiki/Tarot_Card_of_Fate) [C](https://irowiki.org/classic/Tarot_Card_of_Fate) | Ataque · nearest 196<br>physical/physical · weapon | 14 · 0.24 · 6 | physical | Ataque<br>Ensayo · ring<br>→ magical.str |
| <a id="cg_moonlit"></a>[Moonlit Water Mill](../assets/cg_moonlit.png) ×3<br>[cg_moonlit](../skills.js#L635) | 395 CG_MOONLIT · ITS<br>Sheltering Bliss [R](https://irowiki.org/wiki/Sheltering_Bliss) [C](https://irowiki.org/classic/Sheltering_Bliss) | Ataque · nearest 92<br>physical/physical · weapon | 13 · 0 · 6.5 | physical | Ataque<br>Ensayo · ring<br>→ moonlight_1.str |
| <a id="cg_hermode"></a>[Hermode's Rod](../assets/cg_hermode.png) ×3<br>[cg_hermode](../skills.js#L638) | 488 CG_HERMODE · ITS<br>Hermode's Rod [R](https://irowiki.org/wiki/Wand_of_Hermode) | Aura · self<br>utility/utility · weapon | 4 · 0 · 3 | — | aura<br>Ensayo · sin emisión directa<br>→ note_1.str |
| <a id="gy_finale"></a>[Grand Finale](../assets/wm_great_echo.png) ×5<br>[gy_finale](../professions.js#L80) | 2426 WM_GREAT_ECHO · ITS<br>≈ Great Echo [R](https://irowiki.org/wiki/Great_Echo) | Barrido · nearest 160<br>physical/physical · weapon | 12 · 0 · 4.8 | physical | radial<br>Ensayo · ring<br>→ note_1.str |
| <a id="gy_step"></a>[Elegant Step](../assets/wm_dance_with_wug.png) ×3<br>[gy_step](../professions.js#L81) | 2428 WM_DANCE_WITH_WUG · IT<br>≈ Swing Dance [R](https://irowiki.org/wiki/Swing_Dance) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ note_1.str |

<a id="mage"></a>
### Mage · [R](https://irowiki.org/wiki/Mage) [C](https://irowiki.org/classic/Mage)

Firma **mg_napalmbeat**. Pose masculina 6 · 9, femenina 6 · 9. Audio base ef_firearrow.

| ID, icono y máximo | Cliente y Wiki | Patrón, blanco y elemento | SP · casteo · recarga | Requisitos y etiquetas | Presentación o patrón y recurso sugerido |
| --- | --- | --- | --- | --- | --- |
| <a id="mg_srecovery"></a>[Increase SP Recovery](../assets/mg_srecovery.png) ×5<br>[mg_srecovery](../skills.js#L406) | 9 MG_SRECOVERY · ITS<br>Increase SP Recovery [R](https://irowiki.org/wiki/Increase_SP_Recovery) [C](https://irowiki.org/classic/Increase_SP_Recovery) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ icono |
| <a id="mg_firebolt"></a>[Fire Bolt](../assets/mg_firebolt.png) ×5<br>[mg_firebolt](../skills.js#L407) | 19 MG_FIREBOLT · ITSB<br>Fire Bolt [R](https://irowiki.org/wiki/Fire_Bolt) [C](https://irowiki.org/classic/Fire_Bolt) | Ataque · nearest<br>magic/magic · fire | 9–17 · 0.90–1.46 · 2.8 | — | flameBolt · audio por golpe<br>Ensayo · flameBolt, detonate<br>→ fire_fall_b.bmp, firehit.str |
| <a id="mg_fireball"></a>[Fire Ball](../assets/mg_fireball.png) ×5<br>[mg_fireball](../skills.js#L414) | 17 MG_FIREBALL · ITS<br>Fire Ball [R](https://irowiki.org/wiki/Fire_Ball) [C](https://irowiki.org/classic/Fire_Ball) | Ataque · densest<br>magic/magic · fire | 14 · 0.78 · 3 | mg_firebolt 2 · projectile | fireball · ef_fireball<br>Ensayo · fireball, detonate<br>→ fireorb.bmp, firehit.str |
| <a id="mg_coldbolt"></a>[Cold Bolt](../assets/mg_coldbolt.png) ×5<br>[mg_coldbolt](../skills.js#L429) | 14 MG_COLDBOLT · ITSB<br>Cold Bolt [R](https://irowiki.org/wiki/Cold_Bolt) [C](https://irowiki.org/classic/Cold_Bolt) | Ataque · nearest<br>magic/magic · water | 9–17 · 0.90–1.46 · 2.9 | — | iceBolt · audio por golpe<br>Ensayo · iceBolt, iceBreak<br>→ ice_fall_bb.bmp, icearrow.tga |
| <a id="mg_lightningbolt"></a>[Lightning Bolt](../assets/mg_lightningbolt.png) ×5<br>[mg_lightningbolt](../skills.js#L432) | 20 MG_LIGHTNINGBOLT · ITSB<br>Lightning Bolt [R](https://irowiki.org/wiki/Lightning_Bolt) [C](https://irowiki.org/classic/Lightning_Bolt) | Ataque · nearest<br>magic/magic · wind | 9–17 · 0.90–1.46 · 3 | — | lightning · audio por golpe<br>Ensayo · lightning<br>→ lightning.str |
| <a id="mg_thunderstorm"></a>[Thunderstorm](../assets/mg_thunderstorm.png) ×5<br>[mg_thunderstorm](../skills.js#L435) | 21 MG_THUNDERSTORM · ITB<br>Thunderstorm [R](https://irowiki.org/wiki/Thunderstorm) [C](https://irowiki.org/classic/Thunderstorm) | Ataque · densest<br>magic/magic · wind | 16–24 · 1.05 · 6 | mg_lightningbolt 2 | lightning · audio por golpe<br>Ensayo · lightning, ring<br>→ thunderstorm.str |
| <a id="mg_napalmbeat"></a>[Napalm Beat](../assets/mg_napalmbeat.png) ×5<br>[mg_napalmbeat](../skills.js#L439) | 11 MG_NAPALMBEAT · ITSB<br>Napalm Beat [R](https://irowiki.org/wiki/Napalm_Beat) [C](https://irowiki.org/classic/Napalm_Beat) | Ataque · nearest<br>magic/magic · ghost | 6 · 0.62 · 2.7 | — | napalm · ef_napalmbeat<br>Ensayo · napalm<br>→ explosive_1_128.bmp |
| <a id="mg_energycoat"></a>[Energy Coat](../assets/mg_energycoat.png) ×3<br>[mg_energycoat](../skills.js#L449) | 157 MG_ENERGYCOAT · IT<br>Energy Coat [R](https://irowiki.org/wiki/Energy_Coat) [C](https://irowiki.org/classic/Energy_Coat) | Apoyo · self 140<br>utility/utility · weapon | 10 · 0.35 · 16 | — | mg_energycoat<br>Ensayo · ring<br>→ energycoat.str |
| <a id="mg_stone"></a>[Stone Curse](../assets/mg_stonecurse.png) ×3<br>[mg_stone](../professions.js#L63) | 16 MG_STONECURSE · IT<br>Stone Curse [R](https://irowiki.org/wiki/Stone_Curse) [C](https://irowiki.org/classic/Stone_Curse) | Control · nearest 208<br>utility/magic · earth | 10 · 0.85 · 5 | control | petrificación · _stonecurse<br>Ensayo · sin emisión directa<br>→ stonecurse.str |
| <a id="mg_earth"></a>[Earth Spike](../assets/wz_earthspike.png) ×5<br>[mg_earth](../professions.js#L64) | 90 WZ_EARTHSPIKE · ITSB<br>Earth Spike [R](https://irowiki.org/wiki/Earth_Spike) [C](https://irowiki.org/classic/Earth_Spike) | Golpe · nearest 212<br>magic/magic · earth | 6 · 0.82–1.22 · 2.6 | — | spike · wizard_earthspike<br>Ensayo · spike<br>→ earthhit.str, stone.bmp |

<a id="wizard"></a>
### Wizard · [R](https://irowiki.org/wiki/Wizard) [C](https://irowiki.org/classic/Wizard)

Firma **wz_jupitel**. Procede de Mage. Pose masculina 6 · 9, femenina 6 · 8. Audio base ef_firearrow.

| ID, icono y máximo | Cliente y Wiki | Patrón, blanco y elemento | SP · casteo · recarga | Requisitos y etiquetas | Presentación o patrón y recurso sugerido |
| --- | --- | --- | --- | --- | --- |
| <a id="mg_firewall"></a>[Fire Wall](../assets/mg_firewall.png) ×5<br>[mg_firewall](../skills.js#L425) | 18 MG_FIREWALL · ITSB<br>Fire Wall [R](https://irowiki.org/wiki/Fire_Wall) [C](https://irowiki.org/classic/Fire_Wall) | Ataque · nearest<br>magic/magic · fire | 17 · 0.62 · 6 | mg_fireball 1 | Ataque<br>Ensayo · fire<br>→ firewall.str, firewall1.str |
| <a id="mg_safetywall"></a>[Safety Wall](../assets/mg_safetywall.png) ×3<br>[mg_safetywall](../skills.js#L447) | 12 MG_SAFETYWALL · ITSB<br>Safety Wall [R](https://irowiki.org/wiki/Safety_Wall) [C](https://irowiki.org/classic/Safety_Wall) | Apoyo · self 112<br>utility/utility · weapon | 14 · 0.35 · 11 | mg_napalmbeat 1 | Apoyo<br>Ensayo · sin emisión directa<br>→ safetywall.str |
| <a id="wz_stormgust"></a>[Storm Gust](../assets/wz_stormgust.png) ×5<br>[wz_stormgust](../skills.js#L456) | 89 WZ_STORMGUST · ITS<br>Storm Gust [R](https://irowiki.org/wiki/Storm_Gust) [C](https://irowiki.org/classic/Storm_Gust) | Ataque · densest<br>magic/magic · water | 18–26 · 1.35 · 8 | mg_coldbolt 2 · control | drawBlizzard · audio por golpe<br>Ensayo · iceBreak<br>→ stormgust.str, storm gust.str |
| <a id="wz_jupitel"></a>[Jupitel Thunder](../assets/wz_jupitel.png) ×5<br>[wz_jupitel](../skills.js#L474) | 84 WZ_JUPITEL · ITS<br>Jupitel Thunder [R](https://irowiki.org/wiki/Jupitel_Thunder) [C](https://irowiki.org/classic/Jupitel_Thunder) | Ataque · nearest<br>magic/magic · wind | 10–14 · 0.8 · 4 | — | lightning · audio por golpe<br>Ensayo · lightning<br>→ lightning.str |
| <a id="wz_meteorstorm"></a>[Meteor Storm](../assets/wz_meteorstorm.png) ×5<br>[wz_meteorstorm](../skills.js#L477) | 83 WZ_METEOR · ITS<br>Meteor Storm [R](https://irowiki.org/wiki/Meteor_Storm) [C](https://irowiki.org/classic/Meteor_Storm) | Ataque · densest<br>magic/magic · fire | 24 · 1.4 · 7 | mg_fireball 1 | meteor · audio por golpe<br>Ensayo · fall, fire<br>→ meteor1.str, meteor2.str, meteor3.str, meteor4.str |
| <a id="wz_vermilion"></a>[Lord of Vermilion](../assets/wz_vermilion.png) ×5<br>[wz_vermilion](../skills.js#L480) | 85 WZ_VERMILION · IT<br>Lord of Vermilion [R](https://irowiki.org/wiki/Lord_of_Vermilion) [C](https://irowiki.org/classic/Lord_of_Vermilion) | Ataque · densest<br>magic/magic · wind | 22 · 1.24 · 7 | wz_jupitel 2 · mg_thunderstorm 1 | lightning · audio por golpe<br>Ensayo · lightning, ring<br>→ lord.str, lightning.str |
| <a id="wz_quagmire"></a>[Quagmire](../assets/wz_quagmire.png) ×3<br>[wz_quagmire](../skills.js#L484) | 92 WZ_QUAGMIRE · ITS<br>Quagmire [R](https://irowiki.org/wiki/Quagmire) [C](https://irowiki.org/classic/Quagmire) | Apoyo · nearest<br>utility/utility · weapon | 10 · 0.55 · 8 | control | field · pulse<br>Ensayo · ring<br>→ quagmire.str |
| <a id="wz_drive"></a>[Heaven’s Drive](../assets/wz_heavendrive.png) ×5<br>[wz_drive](../professions.js#L65) | 91 WZ_HEAVENDRIVE · ITB<br>Heaven's Drive [R](https://irowiki.org/wiki/Heaven%27s_Drive) [C](https://irowiki.org/classic/Heaven%27s_Drive) | Círculo · densest 230<br>magic/magic · earth | 18 · 0.98 · 7 | — | spike · wizard_earthspike<br>Ensayo · spike<br>→ crashearth.str |

<a id="high"></a>
### High Wizard · [R](https://irowiki.org/wiki/High_Wizard) [C](https://irowiki.org/classic/High_Wizard)

Firma **hw_magicpower**. Procede de Wizard. Pose masculina 6 · 9, femenina 6 · 8. Audio base ef_firearrow.

| ID, icono y máximo | Cliente y Wiki | Patrón, blanco y elemento | SP · casteo · recarga | Requisitos y etiquetas | Presentación o patrón y recurso sugerido |
| --- | --- | --- | --- | --- | --- |
| <a id="hw_magicpower"></a>[Amplify Magic Power](../assets/hw_magicpower.png) ×5<br>[hw_magicpower](../skills.js#L544) | 366 HW_MAGICPOWER · ITS<br>Mystical Amplification [R](https://irowiki.org/wiki/Amplify_Magic_Power) [C](https://irowiki.org/classic/Amplify_Magic_Power) | Apoyo · self 225<br>utility/utility · weapon | 10 · 0 · 8 | — | ring<br>→ magical.str |
| <a id="hw_napalmvulcan"></a>[Napalm Vulcan](../assets/hw_napalmvulcan.png) ×5<br>[hw_napalmvulcan](../skills.js#L546) | 400 HW_NAPALMVULCAN · IT<br>Napalm Vulcan [R](https://irowiki.org/wiki/Napalm_Vulcan) [C](https://irowiki.org/classic/Napalm_Vulcan) | Ataque · nearest 228<br>magic/magic · ghost | 13 · 0.62 · 5 | mg_napalmbeat 2 | Ataque · audio por golpe<br>Ensayo · ring<br>→ explosive_1_128.bmp |
| <a id="hw_gravitation"></a>[Gravitation Field](../assets/hw_gravitation.png) ×5<br>[hw_gravitation](../skills.js#L549) | 484 HW_GRAVITATION · ITSB<br>Gravitational Field [R](https://irowiki.org/wiki/Gravitation_Field) [C](https://irowiki.org/classic/Gravitation_Field) | Ataque · nearest 225<br>magic/magic · neutral | 20 · 1.12 · 10 | wz_quagmire 1 | Atracción por pulsos<br>Ensayo · sin emisión directa<br>→ twirl_soft.bmp |
| <a id="hw_ganbantein"></a>[Ganbantein](../assets/hw_ganbantein.png) ×1<br>[hw_ganbantein](../skills.js#L554) | 483 HW_GANBANTEIN · ITS<br>Ganbantein [R](https://irowiki.org/wiki/Ganbantein) [C](https://irowiki.org/classic/Ganbantein) | Apoyo · self<br>utility/utility · weapon | 12 · 0 · 15 | — | ring<br>→ spell.str |
| <a id="hw_mastery"></a>[Elemental Mastery](../assets/wl_recognizedspell.png) ×3<br>[hw_mastery](../professions.js#L66) | 2206 WL_RECOGNIZEDSPELL · IT<br>≈ Mystical Amplification [R](https://irowiki.org/wiki/Mystical_Amplification) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ icono |
| <a id="hw_after"></a>[Arcane Aftershock](../assets/wl_release.png) ×3<br>[hw_after](../professions.js#L67) | 2230 WL_RELEASE · ITS<br>≈ Release [R](https://irowiki.org/wiki/Release) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ magical.str |

<a id="sage"></a>
### Sage · [R](https://irowiki.org/wiki/Sage) [C](https://irowiki.org/classic/Sage)

Firma **sa_autospell**. Procede de Mage. Pose masculina 6 · 8, femenina 6 · 8. Audio base ef_firearrow.

| ID, icono y máximo | Cliente y Wiki | Patrón, blanco y elemento | SP · casteo · recarga | Requisitos y etiquetas | Presentación o patrón y recurso sugerido |
| --- | --- | --- | --- | --- | --- |
| <a id="sa_autospell"></a>[Auto Spell](../assets/sa_autospell.png) ×5<br>[sa_autospell](../skills.js#L559) | 279 SA_AUTOSPELL · ITS<br>Hindsight [R](https://irowiki.org/wiki/Hindsight) [C](https://irowiki.org/classic/Hindsight) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ spell.str |
| <a id="sa_freecast"></a>[Free Cast](../assets/sa_freecast.png) ×3<br>[sa_freecast](../skills.js#L560) | 278 SA_FREECAST · ITS<br>Free Cast [R](https://irowiki.org/wiki/Free_Cast) [C](https://irowiki.org/classic/Free_Cast) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ icono |
| <a id="sa_magicrod"></a>[Magic Rod](../assets/sa_magicrod.png) ×3<br>[sa_magicrod](../skills.js#L561) | 276 SA_MAGICROD · ITS<br>Magic Rod [R](https://irowiki.org/wiki/Magic_Rod) [C](https://irowiki.org/classic/Magic_Rod) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ 매직로드.str |
| <a id="sa_spellbreaker"></a>[Spell Breaker](../assets/sa_spellbreaker.png) ×3<br>[sa_spellbreaker](../skills.js#L562) | 277 SA_SPELLBREAKER · IT<br>Spell Breaker [R](https://irowiki.org/wiki/Spell_Breaker) [C](https://irowiki.org/classic/Spell_Breaker) | Ataque · nearest 235<br>magic/magic · neutral | 4 · 0 · 4 | sa_magicrod 1 | Ataque<br>Ensayo · ring<br>→ magical.str |
| <a id="sa_volcano"></a>[Volcano](../assets/sa_volcano.png) ×5<br>[sa_volcano](../skills.js#L566) | 285 SA_VOLCANO · ITS<br>Volcano [R](https://irowiki.org/wiki/Volcano) [C](https://irowiki.org/classic/Volcano) | Ataque · nearest 198<br>magic/magic · fire | 18 · 0.68 · 7 | mg_firebolt 2 | Ataque<br>Ensayo · fire<br>→ enc_fire.str |
| <a id="sa_deluge"></a>[Deluge](../assets/sa_deluge.png) ×5<br>[sa_deluge](../skills.js#L569) | 286 SA_DELUGE · ITS<br>Deluge [R](https://irowiki.org/wiki/Deluge) [C](https://irowiki.org/classic/Deluge) | Ataque · nearest 206<br>magic/magic · water | 15 · 0.61 · 7 | mg_coldbolt 1 | Ataque<br>Ensayo · ring<br>→ enc_ice.str |
| <a id="sa_violentgale"></a>[Violent Gale](../assets/sa_violentgale.png) ×5<br>[sa_violentgale](../skills.js#L572) | 287 SA_VIOLENTGALE · ITS<br>Whirlwind [R](https://irowiki.org/wiki/Whirlwind) [C](https://irowiki.org/classic/Whirlwind) | Ataque · nearest 122<br>magic/magic · wind | 16 · 0.49 · 7 | mg_lightningbolt 1 | Ataque<br>Ensayo · ring<br>→ enc_wind.str |
| <a id="sa_study"></a>[Elemental Study](../assets/sa_advancedbook.png) ×3<br>[sa_study](../professions.js#L68) | 274 SA_ADVANCEDBOOK · ITB<br>≈ Study [R](https://irowiki.org/wiki/Advanced_Book) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ icono |

<a id="professor"></a>
### Professor · [R](https://irowiki.org/wiki/Scholar)

Firma **pf_doublecasting**. Procede de Sage. Pose masculina 6 · 8, femenina 6 · 8. Audio base ef_firearrow.

| ID, icono y máximo | Cliente y Wiki | Patrón, blanco y elemento | SP · casteo · recarga | Requisitos y etiquetas | Presentación o patrón y recurso sugerido |
| --- | --- | --- | --- | --- | --- |
| <a id="pf_doublecasting"></a>[Double Casting](../assets/pf_doublecasting.png) ×5<br>[pf_doublecasting](../skills.js#L575) | 482 PF_DOUBLECASTING · IT<br>Double Bolt [R](https://irowiki.org/wiki/Double_Bolt) [C](https://irowiki.org/classic/Double_Bolt) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ spell.str |
| <a id="pf_memorize"></a>[Memorize](../assets/pf_memorize.png) ×3<br>[pf_memorize](../skills.js#L576) | 403 PF_MEMORIZE · IT<br>Foresight [R](https://irowiki.org/wiki/Foresight) [C](https://irowiki.org/classic/Foresight) | Pasiva · self<br>utility/utility · weapon | — | sa_freecast 1 | pasiva / disparador<br>→ memor_min.str |
| <a id="pf_fogwall"></a>[Wall of Fog](../assets/pf_fogwall.png) ×3<br>[pf_fogwall](../skills.js#L577) | 404 PF_FOGWALL · ITS<br>Blinding Mist [R](https://irowiki.org/wiki/Wall_of_Fog) [C](https://irowiki.org/classic/Wall_of_Fog) | Apoyo · self 136<br>utility/utility · weapon | 18 · 0.44 · 12 | — | field · pulse<br>Ensayo · ring<br>→ cloudh.str |
| <a id="pf_spiderweb"></a>[Spider Web](../assets/pf_spiderweb.png) ×3<br>[pf_spiderweb](../skills.js#L579) | 405 PF_SPIDERWEB · ITS<br>Fiber Lock [R](https://irowiki.org/wiki/Fiber_Lock) [C](https://irowiki.org/classic/Fiber_Lock) | Apoyo · nearest 195<br>utility/utility · weapon | 12 · 0.2 · 6 | — | pulse<br>Ensayo · ring<br>→ spiderweb.tga |
| <a id="pf_fusion"></a>[Elemental Fusion](../assets/sa_createcon.png) ×5<br>[pf_fusion](../professions.js#L69) | 1007 SA_CREATECON · ITS<br>≈ Volcano [R](https://irowiki.org/wiki/Volcano) [C](https://irowiki.org/classic/Volcano) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ enc_fire.str |
| <a id="pf_exchange"></a>[Soul Exchange](../assets/pf_soulchange.png) ×3<br>[pf_exchange](../professions.js#L70) | 374 PF_SOULCHANGE · IT<br>Soul Exhale [R](https://irowiki.org/wiki/Soul_Exhale) [C](https://irowiki.org/classic/Soul_Exhale) | Apoyo · self<br>utility/utility · weapon | 0 · 0 · 10 | — | support<br>Ensayo · ring<br>→ 소울번.str |
| <a id="pf_echo"></a>[Elemental Echo](../assets/wl_soulexpansion.png) ×3<br>[pf_echo](../professions.js#L71) | 2202 WL_SOULEXPANSION · ITSB<br>≈ Soul Expansion [R](https://irowiki.org/wiki/Soul_Expansion) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ spell.str |

<a id="crusader"></a>
### Crusader · [R](https://irowiki.org/wiki/Crusader) [C](https://irowiki.org/classic/Crusader)

Firma **cr_holycross**. Procede de Swordsman. Pose masculina 6 · 9, femenina 6 · 9. Audio base ef_bash.

| ID, icono y máximo | Cliente y Wiki | Patrón, blanco y elemento | SP · casteo · recarga | Requisitos y etiquetas | Presentación o patrón y recurso sugerido |
| --- | --- | --- | --- | --- | --- |
| <a id="cr_holycross"></a>[Holy Cross](../assets/cr_holycross.png) ×5<br>[cr_holycross](../professions.js#L45) | 253 CR_HOLYCROSS · ITS<br>Holy Cross [R](https://irowiki.org/wiki/Holy_Cross) [C](https://irowiki.org/classic/Holy_Cross) | Golpe · nearest 130<br>physical/physical · holy | 6 · 0 · 2.6 | physical | holyStar · cru_holy_cross<br>Ensayo · holyStar<br>→ holy_cross.str |
| <a id="cr_grandcross"></a>[Grand Cross](../assets/cr_grandcross.png) ×5<br>[cr_grandcross](../professions.js#L46) | 254 CR_GRANDCROSS · ITSB<br>Grand Cross [R](https://irowiki.org/wiki/Grand_Cross) [C](https://irowiki.org/classic/Grand_Cross) | Barrido · nearest 132<br>hybrid/physical · holy | 12 · 3 · 4.8 | physical | grandLight · cru_grand_cross<br>Ensayo · grandLight<br>→ cross.str |
| <a id="cr_charge"></a>[Shield Charge](../assets/cr_shieldcharge.png) ×3<br>[cr_charge](../professions.js#L47) | 250 CR_SHIELDCHARGE · IT<br>Smite [R](https://irowiki.org/wiki/Smite) [C](https://irowiki.org/classic/Smite) | Línea · lineMax 253<br>physical/physical · weapon | 12 · 0 · 4.5 | escudo · physical,projectile,control | spinningShield · cru_shield_boomerang<br>Ensayo · spinningShield#15<br>→ shield_charge.str |
| <a id="cr_boomerang"></a>[Shield Boomerang](../assets/cr_shieldboomerang.png) ×5<br>[cr_boomerang](../professions.js#L48) | 251 CR_SHIELDBOOMERANG · ITSB<br>Shield Boomerang [R](https://irowiki.org/wiki/Shield_Boomerang) [C](https://irowiki.org/classic/Shield_Boomerang) | Rebote · priority 214<br>physical/physical · weapon | 10 · 0 · 4 | escudo · physical | spinningShield · cru_shield_boomerang<br>Ensayo · spinningShield#15, spinningShield<br>→ shield_boomerang.bmp |
| <a id="cr_guard"></a>[Auto Guard](../assets/cr_autoguard.png) ×3<br>[cr_guard](../professions.js#L49) | 249 CR_AUTOGUARD · ITB<br>Guard [R](https://irowiki.org/wiki/Guard) [C](https://irowiki.org/classic/Guard) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ defense.str |
| <a id="cr_reflect"></a>[Reflect Shield](../assets/cr_reflectshield.png) ×3<br>[cr_reflect](../professions.js#L50) | 252 CR_REFLECTSHIELD · ITSB<br>Shield Reflect [R](https://irowiki.org/wiki/Reflect_Shield) [C](https://irowiki.org/classic/Reflect_Shield) | Pasiva · self<br>utility/utility · weapon | — | cr_guard 1 | pasiva / disparador<br>→ defense.str |
| <a id="cr_faith"></a>[Faith](../assets/cr_trust.png) ×3<br>[cr_faith](../professions.js#L51) | 248 CR_TRUST · IT<br>Faith [R](https://irowiki.org/wiki/Faith) [C](https://irowiki.org/classic/Faith) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ icono |
| <a id="cr_defender"></a>[Defender](../assets/cr_defender.png) ×3<br>[cr_defender](../professions.js#L52) | 257 CR_DEFENDER · IT<br>Defending Aura [R](https://irowiki.org/wiki/Defending_Aura) [C](https://irowiki.org/classic/Defending_Aura) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ deffender.str |
| <a id="cr_providence"></a>[Providence](../assets/cr_providence.png) ×3<br>[cr_providence](../professions.js#L53) | 256 CR_PROVIDENCE · IT<br>Resistant Souls [R](https://irowiki.org/wiki/Resistant_Souls) [C](https://irowiki.org/classic/Resistant_Souls) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ providence.str |

<a id="paladin"></a>
### Paladin · [R](https://irowiki.org/wiki/Paladin) [C](https://irowiki.org/classic/Paladin)

Firma **pa_retribution**. Procede de Crusader. Pose masculina 6 · 9, femenina 6 · 9. Audio base ef_bash.

| ID, icono y máximo | Cliente y Wiki | Patrón, blanco y elemento | SP · casteo · recarga | Requisitos y etiquetas | Presentación o patrón y recurso sugerido |
| --- | --- | --- | --- | --- | --- |
| <a id="pa_retribution"></a>[Divine Retribution](../assets/lg_shieldpress.png) ×1<br>[pa_retribution](../professions.js#L55) | 2310 LG_SHIELDPRESS · ITSB<br>≈ Shield Press [R](https://irowiki.org/wiki/Shield_Press) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ shield_charge.str |
| <a id="pa_chain"></a>[Shield Chain](../assets/pa_shieldchain.png) ×5<br>[pa_chain](../professions.js#L56) | 480 PA_SHIELDCHAIN · ITB<br>Rapid Smiting [R](https://irowiki.org/wiki/Rapid_Smiting) [C](https://irowiki.org/classic/Rapid_Smiting) | Ejecución · priority 173<br>physical/physical · weapon | 14 · 0 · 5 | escudo · physical | spinningShield · cru_shield_boomerang<br>Ensayo · spinningShield#15, impact<br>→ shield_boomerang.bmp |
| <a id="pa_martyr"></a>[Martyr’s Reckoning](../assets/pa_sacrifice.png) ×5<br>[pa_martyr](../professions.js#L57) | 368 PA_SACRIFICE · ITB<br>Martyr's Reckoning [R](https://irowiki.org/wiki/Martyr%27s_Reckoning) [C](https://irowiki.org/classic/Martyr%27s_Reckoning) | Golpe · nearest 130<br>physical/physical · weapon | 6 · 0 · 2.6 | physical | strike<br>Ensayo · cut<br>→ cross.str |
| <a id="pa_gospel"></a>[Gospel](../assets/pa_gospel.png) ×3<br>[pa_gospel](../professions.js#L58) | 369 PA_GOSPEL · ITSB<br>Battle Chant [R](https://irowiki.org/wiki/Battle_Chant) [C](https://irowiki.org/classic/Battle_Chant) | Aura · self<br>utility/utility · weapon | 3 · 0 · 3 | — | aura<br>Ensayo · sin emisión directa<br>→ angel.str |
| <a id="pa_providence"></a>[Providence Mastery](../assets/ab_praefatio.png) ×3<br>[pa_providence](../professions.js#L59) | 2045 AB_PRAEFATIO · IT<br>≈ Resistant Souls [R](https://irowiki.org/wiki/Resistant_Souls) [C](https://irowiki.org/classic/Resistant_Souls) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ providence.str |
| <a id="pa_barrier"></a>[Shield Sacrifice](../assets/lg_prestige.png) ×3<br>[pa_barrier](../professions.js#L60) | 2318 LG_PRESTIGE · ITS<br>≈ Sacrifice [R](https://irowiki.org/wiki/Sacrifice) [C](https://irowiki.org/classic/Sacrifice) | Apoyo · self<br>utility/utility · weapon | 12 · 0 · 13 | — | support<br>Ensayo · ring<br>→ devotion.str |
| <a id="pa_judge"></a>[Holy Judgment](../assets/pa_pressure.png) ×5<br>[pa_judge](../professions.js#L61) | 367 PA_PRESSURE · ITSB<br>≈ Gloria Domini [R](https://irowiki.org/wiki/Gloria_Domini) | Cruz · priority 215<br>physical/physical · holy | 15 · 0.62 · 6 | physical | cross<br>Ensayo · holyStar<br>→ holyhit.str |

<a id="rogue"></a>
### Rogue · [R](https://irowiki.org/wiki/Rogue) [C](https://irowiki.org/classic/Rogue)

Firma **rg_intimidate**. Procede de Thief. Pose masculina 6 · 9, femenina 5 · 9. Audio base ef_bash.

| ID, icono y máximo | Cliente y Wiki | Patrón, blanco y elemento | SP · casteo · recarga | Requisitos y etiquetas | Presentación o patrón y recurso sugerido |
| --- | --- | --- | --- | --- | --- |
| <a id="rg_backstab"></a>[Back Stab](../assets/rg_backstap.png) ×5<br>[rg_backstab](../professions.js#L86) | 212 RG_BACKSTAP · ITS<br>Back Stab [R](https://irowiki.org/wiki/Back_Stab) [C](https://irowiki.org/classic/Back_Stab) | Ejecución · recovering 173<br>physical/physical · weapon | 14 · 0 · 5 | physical | execution<br>Ensayo · cut<br>→ slash01.tga |
| <a id="rg_raid"></a>[Raid](../assets/rg_raid.png) ×5<br>[rg_raid](../professions.js#L87) | 214 RG_RAID · IT<br>Sightless Mind [R](https://irowiki.org/wiki/Sightless_Mind) [C](https://irowiki.org/classic/Sightless_Mind) | Barrido · nearest 120<br>physical/physical · weapon | 12 · 0 · 4.8 | physical | radial<br>Ensayo · ring<br>→ hit.str |
| <a id="rg_intimidate"></a>[Intimidate](../assets/rg_intimidate.png) ×3<br>[rg_intimidate](../professions.js#L88) | 219 RG_INTIMIDATE · ITS<br>Snatch [R](https://irowiki.org/wiki/Snatch) [C](https://irowiki.org/classic/Snatch) | Manual Q · nearest 135 · radio 108<br>physical/physical · weapon | 7 · 0 · 12 | physical,control | strike<br>shadowCut · traslado si sobrevive y hay destino legal |
| <a id="rg_weapon"></a>[Strip Weapon](../assets/rg_stripweapon.png) ×3<br>[rg_weapon](../professions.js#L89) | 215 RG_STRIPWEAPON · ITS<br>Divest Weapon [R](https://irowiki.org/wiki/Divest_Weapon) [C](https://irowiki.org/classic/Divest_Weapon) | Golpe · nearest 130<br>physical/physical · weapon | 6 · 0 · 4.6 | physical | strike<br>Ensayo · cut<br>→ strip_weapon.str |
| <a id="rg_armor"></a>[Strip Armor](../assets/rg_striparmor.png) ×3<br>[rg_armor](../professions.js#L90) | 217 RG_STRIPARMOR · ITS<br>Divest Armor [R](https://irowiki.org/wiki/Divest_Armor) [C](https://irowiki.org/classic/Divest_Armor) | Golpe · nearest 130<br>physical/physical · weapon | 6 · 0 · 4.6 | physical | strike<br>Ensayo · cut<br>→ strip_armor.str |
| <a id="rg_snatch"></a>[Snatcher](../assets/rg_snatcher.png) ×3<br>[rg_snatch](../professions.js#L91) | 210 RG_SNATCHER · ITS<br>Gank [R](https://irowiki.org/wiki/Snatcher) [C](https://irowiki.org/classic/Snatcher) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ steal_coin.str |
| <a id="rg_tunnel"></a>[Tunnel Drive](../assets/rg_tunneldrive.png) ×3<br>[rg_tunnel](../professions.js#L92) | 213 RG_TUNNELDRIVE · IT<br>Stalk [R](https://irowiki.org/wiki/Stalk) [C](https://irowiki.org/classic/Stalk) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ invincibleoff2.str |
| <a id="rg_copy"></a>[Plagiarism](../assets/rg_plagiarism.png) ×1<br>[rg_copy](../professions.js#L93) | 225 RG_PLAGIARISM · ITS<br>Intimidate [R](https://irowiki.org/wiki/Plagiarism) [C](https://irowiki.org/classic/Plagiarism) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ spell.str |

<a id="stalker"></a>
### Stalker · [R](https://irowiki.org/wiki/Stalker) [C](https://irowiki.org/classic/Stalker)

Firma **st_preserve**. Procede de Rogue. Pose masculina 6 · 9, femenina 5 · 9. Audio base ef_bash.

| ID, icono y máximo | Cliente y Wiki | Patrón, blanco y elemento | SP · casteo · recarga | Requisitos y etiquetas | Presentación o patrón y recurso sugerido |
| --- | --- | --- | --- | --- | --- |
| <a id="st_preserve"></a>[Preserve](../assets/st_preserve.png) ×1<br>[st_preserve](../professions.js#L94) | 475 ST_PRESERVE · IT<br>Preserve [R](https://irowiki.org/wiki/Preserve) [C](https://irowiki.org/classic/Preserve) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ keeping.str |
| <a id="st_strip"></a>[Full Strip](../assets/st_fullstrip.png) ×5<br>[st_strip](../professions.js#L95) | 476 ST_FULLSTRIP · ITS<br>Full Divestment [R](https://irowiki.org/wiki/Full_Divestment) [C](https://irowiki.org/classic/Full_Divestment) | Golpe · nearest 130<br>physical/physical · weapon | 6 · 0 · 5.2 | physical | strike<br>Ensayo · shadowCut<br>→ strip_helm.str, strip_armor.str, strip_weapon.str, strip_shield.str |
| <a id="st_chase"></a>[Chase Walk](../assets/st_chasewalk.png) ×3<br>[st_chase](../professions.js#L96) | 389 ST_CHASEWALK · IT<br>Stealth [R](https://irowiki.org/wiki/Chase_Walk) [C](https://irowiki.org/classic/Chase_Walk) | Mejora · self<br>utility/utility · weapon | 9 · 0 · 15 | — | buff<br>Ensayo · ring<br>→ invincibleoff2.str |
| <a id="st_shadow"></a>[Shadow Strike](../assets/sc_fatalmenace.png) ×5<br>[st_shadow](../professions.js#L97) | 2284 SC_FATALMENACE · IT<br>≈ Fatal Menace [R](https://irowiki.org/wiki/Fatal_Menace) | Ejecución · recovering 173<br>physical/physical · weapon | 14 · 0 · 5 | physical | execution<br>Ensayo · shadowCut<br>→ purpleslash.tga |
| <a id="st_opportunist"></a>[Opportunist](../assets/sc_weakness.png) ×3<br>[st_opportunist](../professions.js#L98) | 2297 SC_WEAKNESS · IT<br>≈ Divest Armor [R](https://irowiki.org/wiki/Divest_Armor) [C](https://irowiki.org/classic/Divest_Armor) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ icono |
| <a id="st_reversal"></a>[Shadow Reversal](../assets/st_rejectsword.png) ×3<br>[st_reversal](../professions.js#L99) | 390 ST_REJECTSWORD · ITB<br>≈ Counter Instinct [R](https://irowiki.org/wiki/Reject_Sword) [C](https://irowiki.org/classic/Reject_Sword) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ autocounter.str |

<a id="merchant"></a>
### Merchant · [C](https://irowiki.org/classic/Merchant)

Firma **mc_cart**. Pose masculina 6 · 9, femenina 6 · 9. Audio base ef_bash.

| ID, icono y máximo | Cliente y Wiki | Patrón, blanco y elemento | SP · casteo · recarga | Requisitos y etiquetas | Presentación o patrón y recurso sugerido |
| --- | --- | --- | --- | --- | --- |
| <a id="mc_cart"></a>[Change Cart](../assets/mc_changecart.png) ×1<br>[mc_cart](../professions.js#L100) | 154 MC_CHANGECART · IT<br>Change Cart [R](https://irowiki.org/wiki/Change_Cart) [C](https://irowiki.org/classic/Change_Cart) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ cart.str |
| <a id="mc_mammonite"></a>[Mammonite](../assets/mc_mammonite.png) ×5<br>[mc_mammonite](../professions.js#L101) | 42 MC_MAMMONITE · ITS<br>Mammonite [R](https://irowiki.org/wiki/Mammonite) [C](https://irowiki.org/classic/Mammonite) | Golpe · nearest 130<br>physical/physical · weapon | 6 · 0 · 2.6 | physical | coinHit · merch_maemor<br>Ensayo · coinHit<br>→ maemor.str, coin_a.bmp |
| <a id="mc_revolution"></a>[Cart Revolution](../assets/mc_cartrevolution.png) ×5<br>[mc_revolution](../professions.js#L102) | 153 MC_CARTREVOLUTION · ITSB<br>Cart Revolution [R](https://irowiki.org/wiki/Cart_Revolution) [C](https://irowiki.org/classic/Cart_Revolution) | Barrido · nearest 120<br>physical/physical · weapon | 12 · 0 · 4.8 | physical | cartSweep · ef_coin<br>Ensayo · cartSweep<br>→ cartrevolution.str |
| <a id="mc_mastery"></a>[Cart Mastery](../assets/mc_pushcart.png) ×3<br>[mc_mastery](../professions.js#L103) | 39 MC_PUSHCART · IT<br>≈ Pushcart [R](https://irowiki.org/wiki/Pushcart) [C](https://irowiki.org/classic/Pushcart) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ icono |
| <a id="mc_loud"></a>[Loud Exclamation](../assets/mc_loud.png) ×3<br>[mc_loud](../professions.js#L104) | 155 MC_LOUD · IT<br>Crazy Uproar [R](https://irowiki.org/wiki/Crazy_Uproar) [C](https://irowiki.org/classic/Crazy_Uproar) | Mejora · self<br>utility/utility · weapon | 9 · 0 · 15 | — | buff<br>Ensayo · ring<br>→ loud.str |
| <a id="mc_over"></a>[Overcharge](../assets/mc_overcharge.png) ×3<br>[mc_over](../professions.js#L105) | 38 MC_OVERCHARGE · IT<br>Overcharge [R](https://irowiki.org/wiki/Overcharge) [C](https://irowiki.org/classic/Overcharge) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ icono |
| <a id="mc_discount"></a>[Discount](../assets/mc_discount.png) ×3<br>[mc_discount](../professions.js#L106) | 37 MC_DISCOUNT · IT<br>Discount [R](https://irowiki.org/wiki/Discount) [C](https://irowiki.org/classic/Discount) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ icono |
| <a id="mc_appraisal"></a>[Item Appraisal](../assets/mc_identify.png) ×3<br>[mc_appraisal](../professions.js#L107) | 40 MC_IDENTIFY · ITS<br>Item Appraisal [R](https://irowiki.org/wiki/Item_Appraisal) [C](https://irowiki.org/classic/Item_Appraisal) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ icono |
| <a id="mc_ram"></a>[Cart Ram](../assets/mc_cartrevolution_on.png) ×5<br>[mc_ram](../professions.js#L108) | 153 MC_CARTREVOLUTION · ITSB<br>≈ Cart Revolution [R](https://irowiki.org/wiki/Cart_Revolution) [C](https://irowiki.org/classic/Cart_Revolution) | Cono · coneMax 162<br>physical/physical · weapon | 11 · 0 · 4 | physical | cone<br>Ensayo · sin emisión directa<br>→ cartrevolution.str |
| <a id="mc_scavenge"></a>[Item Scavenger](../assets/bs_greed.png) ×3<br>[mc_scavenge](../professions.js#L109) | 1013 BS_GREED · IT<br>≈ Greed [R](https://irowiki.org/wiki/Greed) [C](https://irowiki.org/classic/Greed) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ steal_coin.str |

<a id="blacksmith"></a>
### Blacksmith · [R](https://irowiki.org/wiki/Blacksmith) [C](https://irowiki.org/classic/Blacksmith)

Firma **bs_hammerfall**. Procede de Merchant. Pose masculina 6 · 8, femenina 6 · 8. Audio base ef_bash.

| ID, icono y máximo | Cliente y Wiki | Patrón, blanco y elemento | SP · casteo · recarga | Requisitos y etiquetas | Presentación o patrón y recurso sugerido |
| --- | --- | --- | --- | --- | --- |
| <a id="bs_hammerfall"></a>[Hammer Fall](../assets/bs_hammerfall.png) ×5<br>[bs_hammerfall](../professions.js#L111) | 110 BS_HAMMERFALL · ITS<br>Hammer Fall [R](https://irowiki.org/wiki/Hammer_Fall) [C](https://irowiki.org/classic/Hammer_Fall) | Círculo · densest 230<br>physical/physical · weapon | 11 · 0 · 5 | physical,control | circle<br>Ensayo · ring<br>→ black_hammerfall.str |
| <a id="bs_adrenaline"></a>[Adrenaline Rush](../assets/bs_adrenaline.png) ×5<br>[bs_adrenaline](../professions.js#L112) | 111 BS_ADRENALINE · IT<br>Adrenaline Rush [R](https://irowiki.org/wiki/Adrenaline_Rush) [C](https://irowiki.org/classic/Adrenaline_Rush) | Mejora · self<br>utility/utility · weapon | 9 · 0 · 15 | — | buff<br>Ensayo · ring<br>→ adrenaline.str |
| <a id="bs_perfection"></a>[Weapon Perfection](../assets/bs_weaponperfect.png) ×3<br>[bs_perfection](../professions.js#L113) | 112 BS_WEAPONPERFECT · IT<br>Weapon Perfection [R](https://irowiki.org/wiki/Weapon_Perfection) [C](https://irowiki.org/classic/Weapon_Perfection) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ weaponperfection.str |
| <a id="bs_thrust"></a>[Power Thrust](../assets/bs_overthrust.png) ×3<br>[bs_thrust](../professions.js#L114) | 113 BS_OVERTHRUST · IT<br>Power-Thrust [R](https://irowiki.org/wiki/Power_Thrust) [C](https://irowiki.org/classic/Power_Thrust) | Mejora · self<br>utility/utility · weapon | 9 · 0 · 15 | — | buff<br>Ensayo · ring<br>→ black_sword_mini.str |
| <a id="bs_maximize"></a>[Maximize Power](../assets/bs_maximize.png) ×3<br>[bs_maximize](../professions.js#L115) | 114 BS_MAXIMIZE · IT<br>Power Maximize [R](https://irowiki.org/wiki/Maximize_Power) [C](https://irowiki.org/classic/Maximize_Power) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ maximizepower.str |
| <a id="bs_research"></a>[Weapon Research](../assets/bs_weaponresearch.png) ×5<br>[bs_research](../professions.js#L116) | 107 BS_WEAPONRESEARCH · ITSB<br>Weaponry Research [R](https://irowiki.org/wiki/Weaponry_Research) [C](https://irowiki.org/classic/Weaponry_Research) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ icono |
| <a id="bs_temper"></a>[Skin Tempering](../assets/bs_skintemper.png) ×3<br>[bs_temper](../professions.js#L117) | 109 BS_SKINTEMPER · IT<br>Skin Tempering [R](https://irowiki.org/wiki/Skin_Tempering) [C](https://irowiki.org/classic/Skin_Tempering) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ icono |
| <a id="bs_weapon"></a>[Weapon Temper](../assets/bs_hiltbinding.png) ×3<br>[bs_weapon](../professions.js#L118) | 105 BS_HILTBINDING · ITB<br>≈ Hilt Binding [R](https://irowiki.org/wiki/Hilt_Binding) [C](https://irowiki.org/classic/Hilt_Binding) | Mejora · self<br>utility/utility · weapon | 9 · 0 · 15 | — | buff<br>Ensayo · ring<br>→ black_sword_mini.str |

<a id="whitesmith"></a>
### Whitesmith · [R](https://irowiki.org/wiki/Mastersmith) [C](https://irowiki.org/classic/Mastersmith)

Firma **ws_momentum**. Procede de Blacksmith. Pose masculina 6 · 8, femenina 6 · 8. Audio base ef_bash.

| ID, icono y máximo | Cliente y Wiki | Patrón, blanco y elemento | SP · casteo · recarga | Requisitos y etiquetas | Presentación o patrón y recurso sugerido |
| --- | --- | --- | --- | --- | --- |
| <a id="ws_momentum"></a>[Forge Momentum](../assets/ws_weaponrefine.png) ×1<br>[ws_momentum](../professions.js#L119) | 477 WS_WEAPONREFINE · IT<br>≈ Upgrade Weapon [R](https://irowiki.org/wiki/Weapon_Refine) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ bs_refinesuccess.str |
| <a id="ws_termination"></a>[Cart Termination](../assets/ws_carttermination.png) ×5<br>[ws_termination](../professions.js#L120) | 485 WS_CARTTERMINATION · ITSB<br>High Speed Cart Ram [R](https://irowiki.org/wiki/Cart_Termination) [C](https://irowiki.org/classic/Cart_Termination) | Ejecución · priority 173<br>physical/physical · weapon | 14 · 0 · 5 | physical | execution<br>Ensayo · cut<br>→ cartrevolution.str |
| <a id="ws_boost"></a>[Cart Boost](../assets/ws_cartboost.png) ×3<br>[ws_boost](../professions.js#L121) | 387 WS_CARTBOOST · IT<br>Cart Boost [R](https://irowiki.org/wiki/Cart_Boost) [C](https://irowiki.org/classic/Cart_Boost) | Mejora · self<br>utility/utility · weapon | 9 · 0 · 15 | — | buff<br>Ensayo · ring<br>→ cart.str |
| <a id="ws_thrust"></a>[Over Thrust Max](../assets/ws_overthrustmax.png) ×5<br>[ws_thrust](../professions.js#L122) | 486 WS_OVERTHRUSTMAX · IT<br>Maximum Power-Thrust [R](https://irowiki.org/wiki/Maximum_Over_Thrust) [C](https://irowiki.org/classic/Maximum_Over_Thrust) | Mejora · self<br>utility/utility · weapon | 9 · 0 · 15 | — | buff<br>Ensayo · ring<br>→ maximizepower.str |
| <a id="ws_melt"></a>[Meltdown](../assets/ws_meltdown.png) ×3<br>[ws_melt](../professions.js#L123) | 384 WS_MELTDOWN · ITS<br>Shattering Strike [R](https://irowiki.org/wiki/Shattering_Strike) [C](https://irowiki.org/classic/Shattering_Strike) | Golpe · nearest 130<br>physical/physical · weapon | 6 · 0 · 4.8 | physical | strike<br>Ensayo · cut<br>→ melt.str |
| <a id="ws_shock"></a>[Hammer Shock](../assets/sr_earthshaker.png) ×5<br>[ws_shock](../professions.js#L124) | 2328 SR_EARTHSHAKER · ITS<br>≈ Hammer Fall [R](https://irowiki.org/wiki/Hammer_Fall) [C](https://irowiki.org/classic/Hammer_Fall) | Línea · lineMax 253<br>physical/physical · weapon | 12 · 0.23 · 4.5 | physical | line<br>Ensayo · sin emisión directa<br>→ black_hammerfall.str |
| <a id="ws_guard"></a>[Tempered Guard](../assets/am_cp_armor.png) ×3<br>[ws_guard](../professions.js#L125) | 236 AM_CP_ARMOR · IT<br>≈ Skin Tempering [R](https://irowiki.org/wiki/Skin_Tempering) [C](https://irowiki.org/classic/Skin_Tempering) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ defense.str |

<a id="alchemist"></a>
### Alchemist · [R](https://irowiki.org/wiki/Alchemist) [C](https://irowiki.org/classic/Alchemist)

Firma **am_call**. Procede de Merchant. Pose masculina 6 · 8, femenina 6 · 8. Audio base ef_bash.

| ID, icono y máximo | Cliente y Wiki | Patrón, blanco y elemento | SP · casteo · recarga | Requisitos y etiquetas | Presentación o patrón y recurso sugerido |
| --- | --- | --- | --- | --- | --- |
| <a id="am_call"></a>[Call Homunculus](../assets/am_callhomun.png) ×1<br>[am_call](../professions.js#L126) | 243 AM_CALLHOMUN · ITS<br>Call Homunculus [R](https://irowiki.org/wiki/Call_Homunculus) [C](https://irowiki.org/classic/Call_Homunculus) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>Ensayo · impact<br>→ icono |
| <a id="am_acid"></a>[Acid Terror](../assets/am_acidterror.png) ×5<br>[am_acid](../professions.js#L127) | 230 AM_ACIDTERROR · ITSB<br>Acid Terror [R](https://irowiki.org/wiki/Acid_Terror) [C](https://irowiki.org/classic/Acid_Terror) | Proyectil · nearest 240<br>physical/physical · weapon | 7 · 0 · 2.8 | physical,projectile | projectile<br>Ensayo · missile#9, impact<br>→ poison.str |
| <a id="am_demo"></a>[Demonstration](../assets/am_demonstration.png) ×5<br>[am_demo](../professions.js#L128) | 229 AM_DEMONSTRATION · ITSB<br>Bomb [R](https://irowiki.org/wiki/Demonstration) | Campo · densest 220<br>magic/magic · fire | 16 · 0.68 · 8 | — | zone<br>Ensayo · ring<br>→ fire.str |
| <a id="am_potion"></a>[Potion Pitcher](../assets/am_potionpitcher.png) ×5<br>[am_potion](../professions.js#L129) | 231 AM_POTIONPITCHER · ITS<br>Aid Potion [R](https://irowiki.org/wiki/Aid_Potion) [C](https://irowiki.org/classic/Aid_Potion) | Apoyo · allyLowestHP<br>utility/utility · weapon | 9 · 0 · 7 | — | support<br>Ensayo · ring<br>→ cure.str |
| <a id="am_plant"></a>[Bio Cannibalize](../assets/am_cannibalize.png) ×3<br>[am_plant](../professions.js#L130) | 232 AM_CANNIBALIZE · ITS<br>Summon Flora [R](https://irowiki.org/wiki/Summon_Flora) [C](https://irowiki.org/classic/Summon_Flora) | Planta · densest 212<br>magic/magic · weapon | 12 · 0.52 · 6 | summon | plant<br>Ensayo · ring<br>→ flower_leaf.str |
| <a id="am_mine"></a>[Sphere Mine](../assets/am_spheremine.png) ×3<br>[am_mine](../professions.js#L131) | 233 AM_SPHEREMINE · ITS<br>Summon Marine Sphere [R](https://irowiki.org/wiki/Summon_Marine_Sphere) [C](https://irowiki.org/classic/Summon_Marine_Sphere) | Trampa · predictedPath 210<br>physical/physical · weapon | 12 · 0 · 6 | physical | trap<br>Ensayo · ring<br>→ round_sphere.bmp |
| <a id="am_learning"></a>[Learning Potion](../assets/am_learningpotion.png) ×3<br>[am_learning](../professions.js#L132) | 227 AM_LEARNINGPOTION · ITS<br>Potion Research [R](https://irowiki.org/wiki/Potion_Research) [C](https://irowiki.org/classic/Potion_Research) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ icono |
| <a id="am_training"></a>[Homunculus Training](../assets/am_drillmaster.png) ×5<br>[am_training](../professions.js#L133) | 245 AM_DRILLMASTER · I<br>≈ Call Homunculus [R](https://irowiki.org/wiki/Call_Homunculus) [C](https://irowiki.org/classic/Call_Homunculus) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ icono |
| <a id="am_mix"></a>[Catalyst Mixing](../assets/am_pharmacy.png) ×3<br>[am_mix](../professions.js#L134) | 228 AM_PHARMACY · ITS<br>≈ Prepare Potion [R](https://irowiki.org/wiki/Prepare_Potion) [C](https://irowiki.org/classic/Prepare_Potion) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ p_success.str |

<a id="creator"></a>
### Creator · [R](https://irowiki.org/wiki/Biochemist) [C](https://irowiki.org/classic/Biochemist)

Firma **cr_acid**. Procede de Alchemist. Pose masculina 6 · 8, femenina 6 · 8. Audio base ef_bash.

| ID, icono y máximo | Cliente y Wiki | Patrón, blanco y elemento | SP · casteo · recarga | Requisitos y etiquetas | Presentación o patrón y recurso sugerido |
| --- | --- | --- | --- | --- | --- |
| <a id="cr_acid"></a>[Acid Demonstration](../assets/cr_aciddemonstration.png) ×5<br>[cr_acid](../professions.js#L136) | 490 CR_ACIDDEMONSTRATION · ITSB<br>Acid Bomb [R](https://irowiki.org/wiki/Acid_Bomb) [C](https://irowiki.org/classic/Acid_Bomb) | Ejecución · priority 240<br>hybrid/physical · weapon | 14 · 0.46 · 5 | physical | execution<br>Ensayo · cut<br>→ explosive.tga |
| <a id="cr_slim"></a>[Slim Potion Pitcher](../assets/cr_slimpitcher.png) ×3<br>[cr_slim](../professions.js#L137) | 478 CR_SLIMPITCHER · ITS<br>Aid Condensed Potion [R](https://irowiki.org/wiki/Aid_Condensed_Potion) [C](https://irowiki.org/classic/Aid_Condensed_Potion) | Apoyo · self<br>utility/utility · weapon | 13 · 0 · 9 | — | support<br>Ensayo · ring<br>→ cure_min.str |
| <a id="cr_protection"></a>[Full Chemical Protection](../assets/cr_fullprotection.png) ×3<br>[cr_protection](../professions.js#L138) | 479 CR_FULLPROTECTION · ITS<br>Full Chemical Protection [R](https://irowiki.org/wiki/Full_Chemical_Protection) [C](https://irowiki.org/classic/Full_Chemical_Protection) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ defense.str |
| <a id="cr_mastery"></a>[Homunculus Mastery](../assets/am_biotechnology.png) ×5<br>[cr_mastery](../professions.js#L139) | 239 AM_BIOTECHNOLOGY · I<br>≈ Bioethics [R](https://irowiki.org/wiki/Bioethics) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ icono |
| <a id="cr_reaction"></a>[Chemical Reaction](../assets/gn_fire_expansion.png) ×3<br>[cr_reaction](../professions.js#L140) | 2486 GN_FIRE_EXPANSION · IT<br>≈ Fire Expansion [R](https://irowiki.org/wiki/Fire_Expansion) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ poison_mist.str |
| <a id="cr_cultivation"></a>[Advanced Cultivation](../assets/cr_cultivation.png) ×3<br>[cr_cultivation](../professions.js#L141) | 491 CR_CULTIVATION · ITS<br>≈ Cultivate Plant [R](https://irowiki.org/wiki/Cultivate_Plant) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ flower_leaf.str |
| <a id="cr_burst"></a>[Acid Burst](../assets/gn_spore_explosion.png) ×5<br>[cr_burst](../professions.js#L142) | 2481 GN_SPORE_EXPLOSION · ITB<br>≈ Acid Bomb [R](https://irowiki.org/wiki/Acid_Bomb) [C](https://irowiki.org/classic/Acid_Bomb) | Círculo · densest 230<br>hybrid/physical · weapon | 18 · 0.74 · 7 | physical | circle<br>Ensayo · ring<br>→ explosive.tga |

<a id="acolyte"></a>
### Acolyte · [R](https://irowiki.org/wiki/Acolyte) [C](https://irowiki.org/classic/Acolyte)

Firma **al_holylight**. Pose masculina 6 · 9, femenina 6 · 9. Audio base ef_bash.

| ID, icono y máximo | Cliente y Wiki | Patrón, blanco y elemento | SP · casteo · recarga | Requisitos y etiquetas | Presentación o patrón y recurso sugerido |
| --- | --- | --- | --- | --- | --- |
| <a id="al_holylight"></a>[Holy Light](../assets/al_holylight.png) ×5<br>[al_holylight](../skills.js#L268) | 156 AL_HOLYLIGHT · ITSB<br>Holy Light [R](https://irowiki.org/wiki/Holy_Light) [C](https://irowiki.org/classic/Holy_Light) | Ataque · nearest 202<br>magic/magic · holy | 10 · 0.58 · 4.7 | — | holyRay · ab_duplelight<br>Ensayo · holyRay<br>→ holyhit.str |
| <a id="al_heal"></a>[Heal](../assets/al_heal.png) ×5<br>[al_heal](../skills.js#L271) | 28 AL_HEAL · ITSB<br>Heal [R](https://irowiki.org/wiki/Heal) [C](https://irowiki.org/classic/Heal) | Apoyo · allyLowestHP<br>utility/utility · weapon | 8–12 · 0.4 · 7 | — | Prioridad de emergencia · _heal_effect<br>Ensayo · ring, leaves<br>→ cure.str |
| <a id="al_blessing"></a>[Blessing](../assets/al_blessing.png) ×3<br>[al_blessing](../skills.js#L273) | 34 AL_BLESSING · ITS<br>Blessing [R](https://irowiki.org/wiki/Blessing) [C](https://irowiki.org/classic/Blessing) | Apoyo · self<br>utility/utility · weapon | 10 · 0.25 · 19 | — | leaves<br>Ensayo · ring, leaves<br>→ angel.str |
| <a id="al_incagi"></a>[Increase AGI](../assets/al_incagi.png) ×3<br>[al_incagi](../skills.js#L275) | 29 AL_INCAGI · ITS<br>Increase AGI [R](https://irowiki.org/wiki/Increase_AGI) [C](https://irowiki.org/classic/Increase_AGI) | Apoyo · self<br>utility/utility · weapon | 8 · 0.2 · 16 | — | leaves<br>Ensayo · ring, leaves<br>→ concentration.str |
| <a id="al_protection"></a>[Divine Protection](../assets/al_dp.png) ×3<br>[al_protection](../professions.js#L144) | 22 AL_DP · ITB<br>Divine Protection [R](https://irowiki.org/wiki/Divine_Protection) [C](https://irowiki.org/classic/Divine_Protection) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ icono |
| <a id="al_bane"></a>[Demon Bane](../assets/al_demonbane.png) ×3<br>[al_bane](../professions.js#L145) | 23 AL_DEMONBANE · ITB<br>Demon Bane [R](https://irowiki.org/wiki/Demon_Bane) [C](https://irowiki.org/classic/Demon_Bane) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ icono |
| <a id="al_pneuma"></a>[Pneuma](../assets/al_pneuma.png) ×3<br>[al_pneuma](../professions.js#L146) | 25 AL_PNEUMA · ITS<br>Pneuma [R](https://irowiki.org/wiki/Pneuma) [C](https://irowiki.org/classic/Pneuma) | Mejora · self<br>utility/utility · weapon | 9 · 0 · 15 | — | Nube personal 58 y 61<br>Ensayo · ring<br>→ pneuma1.str, pneuma2.str, pneuma3.str |
| <a id="al_ruwach"></a>[Ruwach](../assets/al_ruwach.png) ×1<br>[al_ruwach](../professions.js#L147) | 24 AL_RUWACH · IT<br>Ruwach [R](https://irowiki.org/wiki/Ruwach) [C](https://irowiki.org/classic/Ruwach) | Barrido · self 104<br>magic/magic · holy | 12 · 0.32 · 7 | — | Órbita · ef_ruwach<br>Ensayo · sin emisión directa<br>→ fireorb.bmp |
| <a id="al_angelus"></a>[Angelus](../assets/al_angelus.png) ×3<br>[al_angelus](../professions.js#L148) | 33 AL_ANGELUS · IT<br>Angelus [R](https://irowiki.org/wiki/Angelus) [C](https://irowiki.org/classic/Angelus) | Mejora · self<br>utility/utility · weapon | 9 · 0 · 15 | — | angelus · ef_angelus<br>Ensayo · ring, angelus<br>→ angelus.str, jong.str |
| <a id="al_aqua"></a>[Aqua Benedicta](../assets/al_holywater.png) ×3<br>[al_aqua](../professions.js#L149) | 31 AL_HOLYWATER · ITS<br>Aqua Benedicta [R](https://irowiki.org/wiki/Aqua_Benedicta) [C](https://irowiki.org/classic/Aqua_Benedicta) | Mejora · self<br>utility/utility · weapon | 9 · 0 · 15 | — | buff<br>Ensayo · ring<br>→ benedictio.str |

<a id="priest"></a>
### Priest · [R](https://irowiki.org/wiki/Priest) [C](https://irowiki.org/classic/Priest)

Firma **pr_magnus**. Procede de Acolyte. Pose masculina 6 · 9, femenina 6 · 9. Audio base ef_bash.

| ID, icono y máximo | Cliente y Wiki | Patrón, blanco y elemento | SP · casteo · recarga | Requisitos y etiquetas | Presentación o patrón y recurso sugerido |
| --- | --- | --- | --- | --- | --- |
| <a id="sanctuary"></a>[Sanctuary](../assets/pr_sanctuary.png) ×5<br>[sanctuary](../skills.js#L277) | 70 PR_SANCTUARY · ITSB<br>Sanctuary [R](https://irowiki.org/wiki/Sanctuary) [C](https://irowiki.org/classic/Sanctuary) | Apoyo · self<br>utility/utility · holy | 16 · 0.35 · 18 | — | Campo de 21 celdas · priest_sanctuary<br>Ensayo · ring<br>→ sanctuary.str |
| <a id="pr_magnus"></a>[Magnus Exorcismus](../assets/pr_magnus.png) ×5<br>[pr_magnus](../professions.js#L151) | 79 PR_MAGNUS · ITSB<br>Magnus Exorcismus [R](https://irowiki.org/wiki/Magnus_Exorcismus) [C](https://irowiki.org/classic/Magnus_Exorcismus) | Campo · densest 220<br>magic/magic · holy | 16 · 1.06 · 8 | — | Cruz de 33 celdas y destellos por blanco · priest_magnus<br>Ensayo · sin emisión directa<br>→ magnus.str, holyhit.str |
| <a id="pr_turn"></a>[Turn Undead](../assets/pr_turnundead.png) ×3<br>[pr_turn](../professions.js#L153) | 77 PR_TURNUNDEAD · ITSB<br>Turn Undead [R](https://irowiki.org/wiki/Turn_Undead) [C](https://irowiki.org/classic/Turn_Undead) | Ejecución · priority 173<br>magic/magic · holy | 14 · 0.55 · 5 | — | holyRay al acertar · ab_duplelight<br>Ensayo · MISS contra Poring<br>→ holyhit.str |
| <a id="pr_kyrie"></a>[Kyrie Eleison](../assets/pr_kyrie.png) ×3<br>[pr_kyrie](../professions.js#L154) | 73 PR_KYRIE · IT<br>Kyrie Eleison [R](https://irowiki.org/wiki/Kyrie_Eleison) [C](https://irowiki.org/classic/Kyrie_Eleison) | Apoyo · self<br>utility/utility · weapon | 12 · 0 · 14 | — | support<br>Ensayo · ring<br>→ kyrie.str, kyrie_min.str |
| <a id="pr_magnificat"></a>[Magnificat](../assets/pr_magnificat.png) ×3<br>[pr_magnificat](../professions.js#L155) | 74 PR_MAGNIFICAT · IT<br>Magnificat [R](https://irowiki.org/wiki/Magnificat) [C](https://irowiki.org/classic/Magnificat) | Mejora · self<br>utility/utility · weapon | 9 · 0 · 15 | — | buff<br>Ensayo · ring<br>→ magnificat.str, magnificat_min.str |
| <a id="pr_gloria"></a>[Gloria](../assets/pr_gloria.png) ×3<br>[pr_gloria](../professions.js#L156) | 75 PR_GLORIA · IT<br>Gloria [R](https://irowiki.org/wiki/Gloria) [C](https://irowiki.org/classic/Gloria) | Mejora · self<br>utility/utility · weapon | 9 · 0 · 15 | — | buff<br>Ensayo · ring<br>→ gloria.str |
| <a id="pr_lex"></a>[Lex Aeterna](../assets/pr_lexaeterna.png) ×3<br>[pr_lex](../professions.js#L157) | 78 PR_LEXAETERNA · IT<br>Lex Aeterna [R](https://irowiki.org/wiki/Lex_Aeterna) [C](https://irowiki.org/classic/Lex_Aeterna) | Marca · priority 240<br>magic/magic · holy | 7 · 0.28 · 5 | — | Balanza y espada · priest_lexaeterna<br>Ensayo · judgment<br>→ lexaeterna.str, lexaeterna_min.str |
| <a id="pr_manus"></a>[Impositio Manus](../assets/pr_impositio.png) ×3<br>[pr_manus](../professions.js#L158) | 66 PR_IMPOSITIO · IT<br>Impositio Manus [R](https://irowiki.org/wiki/Impositio_Manus) [C](https://irowiki.org/classic/Impositio_Manus) | Mejora · self<br>utility/utility · weapon | 9 · 0 · 15 | — | buff<br>Ensayo · ring<br>→ impositio.str, i_manus.str |
| <a id="pr_aspersio"></a>[Aspersio](../assets/pr_aspersio.png) ×3<br>[pr_aspersio](../professions.js#L159) | 68 PR_ASPERSIO · ITSB<br>Aspersio [R](https://irowiki.org/wiki/Aspersio) [C](https://irowiki.org/classic/Aspersio) | Mejora · self<br>utility/utility · weapon | 9 · 0 · 15 | — | buff<br>Ensayo · ring<br>→ aspersio.str |

<a id="highpriest"></a>
### High Priest · [R](https://irowiki.org/wiki/High_Priest) [C](https://irowiki.org/classic/High_Priest)

Firma **hp_overflow**. Procede de Priest. Pose masculina 6 · 9, femenina 6 · 9. Audio base ef_bash.

| ID, icono y máximo | Cliente y Wiki | Patrón, blanco y elemento | SP · casteo · recarga | Requisitos y etiquetas | Presentación o patrón y recurso sugerido |
| --- | --- | --- | --- | --- | --- |
| <a id="hp_overflow"></a>[Divine Overflow](../assets/ab_highnessheal.png) ×1<br>[hp_overflow](../professions.js#L161) | 2051 AB_HIGHNESSHEAL · ITSB<br>≈ High Heal [R](https://irowiki.org/wiki/Highness_Heal) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ cure.str |
| <a id="hp_assumptio"></a>[Assumptio](../assets/hp_assumptio.png) ×5<br>[hp_assumptio](../professions.js#L162) | 361 HP_ASSUMPTIO · IT<br>Assumptio [R](https://irowiki.org/wiki/Assumptio) [C](https://irowiki.org/classic/Assumptio) | Mejora · self<br>utility/utility · weapon | 9 · 0 · 15 | — | buff<br>Ensayo · ring<br>→ asum.str |
| <a id="hp_meditation"></a>[Meditation](../assets/hp_meditatio.png) ×5<br>[hp_meditation](../professions.js#L163) | 363 HP_MEDITATIO · ITS<br>Meditatio [R](https://irowiki.org/wiki/Meditatio) [C](https://irowiki.org/classic/Meditatio) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ icono |
| <a id="hp_basilica"></a>[Basilica](../assets/hp_basilica.png) ×3<br>[hp_basilica](../professions.js#L164) | 362 HP_BASILICA · ITS<br>Basilica [R](https://irowiki.org/wiki/Basilica) [C](https://irowiki.org/classic/Basilica) | Mejora · self<br>utility/utility · weapon | 9 · 0 · 15 | — | buff<br>Ensayo · ring<br>→ holyhit.str |
| <a id="hp_purity"></a>[Spiritual Purification](../assets/ab_clearance.png) ×5<br>[hp_purity](../professions.js#L165) | 2052 AB_CLEARANCE · ITS<br>≈ Clearance [R](https://irowiki.org/wiki/Clearance) | Barrido · nearest 120<br>magic/magic · holy | 12 · 0.49 · 4.8 | — | radial<br>Ensayo · holyStar<br>→ cure_min.str |
| <a id="hp_exorcist"></a>[Exorcist Mastery](../assets/al_crucis.png) ×3<br>[hp_exorcist](../professions.js#L166) | 32 AL_CRUCIS · IT<br>≈ Magnus Exorcismus [R](https://irowiki.org/wiki/Magnus_Exorcismus) [C](https://irowiki.org/classic/Magnus_Exorcismus) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ magnus.str |
| <a id="hp_renew"></a>[Holy Renewal](../assets/ab_renovatio.png) ×3<br>[hp_renew](../professions.js#L167) | 2050 AB_RENOVATIO · ITB<br>≈ Renovatio [R](https://irowiki.org/wiki/Renovatio) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>Ensayo · ring<br>→ cure.str |

<a id="monk"></a>
### Monk · [R](https://irowiki.org/wiki/Monk) [C](https://irowiki.org/classic/Monk)

Firma **mo_triple** y generación gratuita de esferas. Procede de Acolyte. Pose masculina 6 · 9, femenina 6 · 9. Audio base ef_bash.

| ID, icono y máximo | Cliente y Wiki | Patrón, blanco y elemento | SP · casteo · recarga | Requisitos y etiquetas | Presentación o patrón y recurso sugerido |
| --- | --- | --- | --- | --- | --- |
| <a id="mo_spheres"></a>[Summon Spirit Sphere](../assets/mo_callspirits.png) ×1<br>[mo_spheres](../professions.js#L169) | 261 MO_CALLSPIRITS · ITS<br>Summon Spirit Sphere [R](https://irowiki.org/wiki/Summon_Spirit_Sphere) [C](https://irowiki.org/classic/Summon_Spirit_Sphere) | Pasiva · self<br>utility/utility · weapon | — | — | Órbita 54, hasta cinco<br>Ensayo · sin emisión directa<br>→ round_sphere.bmp, pika02.bmp |
| <a id="mo_iron"></a>[Iron Hand](../assets/mo_ironhand.png) ×5<br>[mo_iron](../professions.js#L170) | 259 MO_IRONHAND · ITB<br>Iron Fists [R](https://irowiki.org/wiki/Iron_Fists) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ icono |
| <a id="mo_triple"></a>[Triple Attack](../assets/mo_tripleattack.png) ×5<br>[mo_triple](../professions.js#L171) | 263 MO_TRIPLEATTACK · ITSB<br>Raging Trifecta Blow [R](https://irowiki.org/wiki/Raging_Trifecta_Blow) [C](https://irowiki.org/classic/Raging_Trifecta_Blow) | Pasiva · self<br>utility/utility · weapon | — | — | Dos golpes extra · mon_chain<br>Ensayo · sin emisión directa<br>→ hit.str, 연환.str |
| <a id="mo_chain"></a>[Chain Combo](../assets/mo_chaincombo.png) ×3<br>[mo_chain](../professions.js#L172) | 272 MO_CHAINCOMBO · ITS<br>Raging Quadruple Blow [R](https://irowiki.org/wiki/Raging_Quadruple_Blow) [C](https://irowiki.org/classic/Raging_Quadruple_Blow) | Golpe · nearest 130<br>physical/physical · weapon | 6 · 0 · 1.5 | combo 1 · physical | fist · mon_chain<br>→ 연환.str |
| <a id="mo_finish"></a>[Combo Finish](../assets/mo_combofinish.png) ×5<br>[mo_finish](../professions.js#L173) | 273 MO_COMBOFINISH · ITS<br>Raging Thrust [R](https://irowiki.org/wiki/Raging_Thrust) [C](https://irowiki.org/classic/Raging_Thrust) | Ejecución · priority 173<br>physical/physical · weapon | 14 · 0 · 5 | mo_chain 1 · combo 2 · physical | fist · mon_finish<br>→ 연환.str |
| <a id="mo_finger"></a>[Finger Offensive](../assets/mo_fingeroffensive.png) ×5<br>[mo_finger](../professions.js#L174) | 267 MO_FINGEROFFENSIVE · ITSB<br>Throw Spirit Sphere [R](https://irowiki.org/wiki/Throw_Spirit_Sphere) [C](https://irowiki.org/classic/Throw_Spirit_Sphere) | Proyectil · nearest 240<br>physical/physical · weapon | 7 · 0 · 2.8 | 1 carga(s) · physical,projectile | Esfera 54 · mon_finger<br>Ensayo · spiritSphere, fist<br>→ round_sphere.bmp, pika02.bmp |
| <a id="mo_investigate"></a>[Investigate](../assets/mo_investigate.png) ×5<br>[mo_investigate](../professions.js#L175) | 266 MO_INVESTIGATE · ITB<br>Occult Impaction [R](https://irowiki.org/wiki/Occult_Impaction) [C](https://irowiki.org/classic/Occult_Impaction) | Golpe · nearest 130<br>physical/physical · weapon | 6 · 0 · 2.6 | physical | fist<br>→ pika02.bmp |
| <a id="mo_mental"></a>[Mental Strength](../assets/mo_steelbody.png) ×3<br>[mo_mental](../professions.js#L176) | 268 MO_STEELBODY · IT<br>Mental Strength [R](https://irowiki.org/wiki/Mental_Strength) [C](https://irowiki.org/classic/Mental_Strength) | Mejora · self<br>utility/utility · weapon | 9 · 0 · 15 | — | buff<br>Ensayo · ring<br>→ keeping.str |
| <a id="mo_asura"></a>[Asura Strike](../assets/mo_extremityfist.png) ×1<br>[mo_asura](../professions.js#L177) | 271 MO_EXTREMITYFIST · ITSB<br>Guillotine Fist [R](https://irowiki.org/wiki/Guillotine_Fist) [C](https://irowiki.org/classic/Guillotine_Fist) | Ejecución · priority 180<br>physical/physical · weapon | 30% · 0.5 · 25 | 5 carga(s) · physical | asura · mon_asura<br>Ensayo · asura<br>→ asura1.tga, extremityfist.tga |

<a id="champion"></a>
### Champion · [R](https://irowiki.org/wiki/Champion) [C](https://irowiki.org/classic/Champion)

Firma **ch_momentum**. Procede de Monk. Pose masculina 6 · 9, femenina 6 · 9. Audio base ef_bash.

| ID, icono y máximo | Cliente y Wiki | Patrón, blanco y elemento | SP · casteo · recarga | Requisitos y etiquetas | Presentación o patrón y recurso sugerido |
| --- | --- | --- | --- | --- | --- |
| <a id="ch_momentum"></a>[Spiritual Momentum](../assets/sr_dragoncombo.png) ×1<br>[ch_momentum](../professions.js#L178) | 2326 SR_DRAGONCOMBO · ITS<br>≈ Raging Trifecta Blow [R](https://irowiki.org/wiki/Raging_Trifecta_Blow) [C](https://irowiki.org/classic/Raging_Trifecta_Blow) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ icono |
| <a id="ch_palm"></a>[Palm Push Strike](../assets/ch_palmstrike.png) ×5<br>[ch_palm](../professions.js#L179) | 370 CH_PALMSTRIKE · ITS<br>Raging Palm Strike [R](https://irowiki.org/wiki/Raging_Palm_Strike) [C](https://irowiki.org/classic/Raging_Palm_Strike) | Cono · coneMax 162<br>physical/physical · weapon | 11 · 0 · 4 | physical | palm<br>→ shockwave.str |
| <a id="ch_tiger"></a>[Tiger Knuckle Fist](../assets/ch_tigerfist.png) ×5<br>[ch_tiger](../professions.js#L180) | 371 CH_TIGERFIST · ITS<br>Glacier Fist [R](https://irowiki.org/wiki/Glacier_Fist) [C](https://irowiki.org/classic/Glacier_Fist) | Golpe · nearest 130<br>physical/physical · weapon | 6 · 0 · 2.6 | mo_chain 1 · combo 3 · physical | fist<br>→ 연환.str |
| <a id="ch_crush"></a>[Chain Crush Combo](../assets/ch_chaincrush.png) ×5<br>[ch_crush](../professions.js#L181) | 372 CH_CHAINCRUSH · ITS<br>Chain Crush Combo [R](https://irowiki.org/wiki/Chain_Crush_Combo) [C](https://irowiki.org/classic/Chain_Crush_Combo) | Ejecución · priority 173<br>physical/physical · weapon | 14 · 0 · 5 | ch_tiger 1 · combo 4 · physical | fist<br>→ 연환.str |
| <a id="ch_zen"></a>[Zen](../assets/ch_soulcollect.png) ×3<br>[ch_zen](../professions.js#L182) | 401 CH_SOULCOLLECT · IT<br>Zen [R](https://irowiki.org/wiki/Zen) [C](https://irowiki.org/classic/Zen) | Apoyo · self<br>utility/utility · weapon | 10 · 0 · 10 | — | support<br>Ensayo · ring<br>→ round_sphere.bmp |
| <a id="ch_fury"></a>[Fury](../assets/mo_explosionspirits.png) ×3<br>[ch_fury](../professions.js#L183) | 270 MO_EXPLOSIONSPIRITS · IT<br>Fury [R](https://irowiki.org/wiki/Fury) [C](https://irowiki.org/classic/Fury) | Mejora · self<br>utility/utility · weapon | 9 · 0 · 15 | — | buff<br>Ensayo · ring<br>→ 폭기.tga |
| <a id="ch_recovery"></a>[Spirit Recovery](../assets/mo_spiritsrecovery.png) ×3<br>[ch_recovery](../professions.js#L184) | 260 MO_SPIRITSRECOVERY · IT<br>Spiritual Cadence [R](https://irowiki.org/wiki/Spiritual_Cadence) [C](https://irowiki.org/classic/Spiritual_Cadence) | Apoyo · self<br>utility/utility · weapon | 0 · 0 · 10 | — | support<br>Ensayo · ring<br>→ recovery.str |
| <a id="ch_rising"></a>[Rising Spirit](../assets/sr_raisingdragon.png) ×5<br>[ch_rising](../professions.js#L185) | 2338 SR_RAISINGDRAGON · IT<br>≈ Rising Dragon [R](https://irowiki.org/wiki/Rising_Dragon) | Línea · lineMax 253<br>physical/physical · weapon | 12 · 0 · 4.5 | physical | line<br>Ensayo · sin emisión directa<br>→ shockwave.str |

<a id="ninja"></a>
### Ninja · [R](https://irowiki.org/wiki/Ninja) [C](https://irowiki.org/classic/Ninja)

Firma **nj_mastery**. Procede de Novice. Pose masculina 6 · 8, femenina 6 · 8. Audio base ef_bash.

| ID, icono y máximo | Cliente y Wiki | Patrón, blanco y elemento | SP · casteo · recarga | Requisitos y etiquetas | Presentación o patrón y recurso sugerido |
| --- | --- | --- | --- | --- | --- |
| <a id="nj_mastery"></a>[Ninja Mastery](../assets/nj_nen.png) ×3<br>[nj_mastery](../professions.js#L200) | 543 NJ_NEN · IT<br>≈ Ninja Mastery [R](https://irowiki.org/wiki/Ninja_Mastery) [C](https://irowiki.org/classic/Ninja_Mastery) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ icono |
| <a id="nj_shuriken"></a>[Throw Shuriken](../assets/nj_syuriken.png) ×5<br>[nj_shuriken](../professions.js#L201) | 523 NJ_SYURIKEN · ITB<br>Throw Shuriken [R](https://irowiki.org/wiki/Throw_Shuriken) [C](https://irowiki.org/classic/Throw_Shuriken) | Proyectil · nearest 240<br>physical/physical · weapon | 7 · 0 · 2 | physical,projectile | projectile<br>Ensayo · missile#9, impact<br>→ slash01.tga |
| <a id="nj_kunai"></a>[Throw Kunai](../assets/nj_kunai.png) ×5<br>[nj_kunai](../professions.js#L202) | 524 NJ_KUNAI · ITB<br>Throw Kunai [R](https://irowiki.org/wiki/Throw_Kunai) [C](https://irowiki.org/classic/Throw_Kunai) | Proyectil · nearest 240<br>physical/physical · wind | 7 · 0 · 2.8 | physical,projectile | projectile<br>Ensayo · missile#9, impact<br>→ slash01.tga |
| <a id="nj_huuma"></a>[Throw Huuma](../assets/nj_huuma.png) ×5<br>[nj_huuma](../professions.js#L203) | 525 NJ_HUUMA · ITS<br>Throw Huuma Shuriken [R](https://irowiki.org/wiki/Throw_Huuma_Shuriken) [C](https://irowiki.org/classic/Throw_Huuma_Shuriken) | Línea · lineMax 253<br>physical/physical · weapon | 12 · 0 · 4.5 | huuma · 1 carga(s) · physical | line<br>Ensayo · sin emisión directa<br>→ slash01.tga |
| <a id="nj_zeny"></a>[Throw Zeny](../assets/nj_zenynage.png) ×3<br>[nj_zeny](../professions.js#L204) | 526 NJ_ZENYNAGE · ITSB<br>Throw Coins [R](https://irowiki.org/wiki/Throw_Coins) [C](https://irowiki.org/classic/Throw_Coins) | Proyectil · nearest 240<br>physical/physical · weapon | 7 · 0 · 2.8 | 1 carga(s) · physical,projectile | projectile<br>Ensayo · missile#9, impact<br>→ coin_a.bmp |
| <a id="nj_shurikenup"></a>[Shuriken Mastery](../assets/nj_tobidougu.png) ×3<br>[nj_shurikenup](../professions.js#L205) | 522 NJ_TOBIDOUGU · ITB<br>Dagger Throwing Practice [R](https://irowiki.org/wiki/Dagger_Throwing_Practice) [C](https://irowiki.org/classic/Dagger_Throwing_Practice) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ icono |
| <a id="nj_burst"></a>[Kunai Burst](../assets/ko_happokunai.png) ×5<br>[nj_burst](../professions.js#L206) | 3007 KO_HAPPOKUNAI · ITAB<br>≈ Kunai Splash [R](https://irowiki.org/wiki/Kunai_Splash) | Cono · coneMax 162<br>physical/physical · weapon | 11 · 0 · 4 | 1 carga(s) · physical | cone<br>Ensayo · sin emisión directa<br>→ slash01.tga |
| <a id="nj_return"></a>[Huuma Return](../assets/ko_huumaranka.png) ×3<br>[nj_return](../professions.js#L207) | 3009 KO_HUUMARANKA · ITA<br>≈ Throw Huuma Shuriken [R](https://irowiki.org/wiki/Throw_Huuma_Shuriken) [C](https://irowiki.org/classic/Throw_Huuma_Shuriken) | Pasiva · self<br>utility/utility · weapon | — | nj_huuma 1 | pasiva / disparador<br>→ slash01.tga |
| <a id="nj_petals"></a>[Flaming Petals](../assets/nj_kouenka.png) ×5<br>[nj_petals](../professions.js#L209) | 534 NJ_KOUENKA · IT<br>Flaming Petals [R](https://irowiki.org/wiki/Flaming_Petals) [C](https://irowiki.org/classic/Flaming_Petals) | Proyectil · nearest 240<br>magic/magic · fire | 7 · 0.4 · 2.8 | projectile | projectile<br>Ensayo · missile#13, napalm<br>→ firehit.str |
| <a id="nj_fire"></a>[Crimson Fire Formation](../assets/nj_kaensin.png) ×5<br>[nj_fire](../professions.js#L209) | 535 NJ_KAENSIN · ITS<br>Blaze Shield [R](https://irowiki.org/wiki/Blaze_Shield) [C](https://irowiki.org/classic/Blaze_Shield) | Campo · densest 220<br>magic/magic · fire | 16 · 0.63 · 8 | 1 carga(s) | zone<br>Ensayo · ring<br>→ firewall.str |
| <a id="nj_dragon"></a>[Dragon Fire Formation](../assets/nj_bakuenryu.png) ×5<br>[nj_dragon](../professions.js#L210) | 536 NJ_BAKUENRYU · IT<br>Exploding Dragon [R](https://irowiki.org/wiki/Exploding_Dragon) [C](https://irowiki.org/classic/Exploding_Dragon) | Círculo · densest 230<br>magic/magic · fire | 18 · 0.85 · 7 | 2 carga(s) | circle<br>Ensayo · ring<br>→ fire dragon.str |
| <a id="nj_ice"></a>[Freezing Spear](../assets/nj_hyousensou.png) ×5<br>[nj_ice](../professions.js#L210) | 537 NJ_HYOUSENSOU · IT<br>Freezing Spear [R](https://irowiki.org/wiki/Freezing_Spear) [C](https://irowiki.org/classic/Freezing_Spear) | Proyectil · nearest 240<br>magic/magic · water | 7 · 0.32 · 2.8 | projectile,control | projectile<br>Ensayo · missile#14, napalm<br>→ icearrow.tga |
| <a id="nj_snow"></a>[Snow Flake Draft](../assets/nj_hyousyouraku.png) ×5<br>[nj_snow](../professions.js#L211) | 539 NJ_HYOUSYOURAKU · IT<br>Snow Flake Draft [R](https://irowiki.org/wiki/Snow_Flake_Draft) | Barrido · nearest 120<br>magic/magic · water | 12 · 0.48 · 4.8 | 1 carga(s) · control | radial<br>Ensayo · ring<br>→ freezing.str |
| <a id="nj_blade"></a>[Wind Blade](../assets/nj_huujin.png) ×5<br>[nj_blade](../professions.js#L211) | 540 NJ_HUUJIN · IT<br>Wind Blade [R](https://irowiki.org/wiki/Wind_Blade) [C](https://irowiki.org/classic/Wind_Blade) | Línea · lineMax 253<br>magic/magic · wind | 12 · 0.38 · 4.5 | — | line<br>Ensayo · sin emisión directa<br>→ windhit.str |
| <a id="nj_jolt"></a>[Lightning Jolt](../assets/nj_raigekisai.png) ×5<br>[nj_jolt](../professions.js#L212) | 541 NJ_RAIGEKISAI · IT<br>Lightning Jolt [R](https://irowiki.org/wiki/Lightning_Jolt) [C](https://irowiki.org/classic/Lightning_Jolt) | Rebote · priority 214<br>magic/magic · wind | 10 · 0.44 · 4 | 1 carga(s) | chain<br>Ensayo · impact<br>→ lightning.str |
| <a id="nj_wind"></a>[First Wind](../assets/nj_kamaitachi.png) ×5<br>[nj_wind](../professions.js#L212) | 542 NJ_KAMAITACHI · IT<br>First Wind [R](https://irowiki.org/wiki/First_Wind) [C](https://irowiki.org/classic/First_Wind) | Línea · lineMax 253<br>magic/magic · wind | 12 · 0.62 · 5.2 | 2 carga(s) | line<br>Ensayo · sin emisión directa<br>→ windhit1.str |
| <a id="nj_element"></a>[Elemental Concentration](../assets/nj_ninpou.png) ×3<br>[nj_element](../professions.js#L216) | 533 NJ_NINPOU · IT<br>≈ Ninja Mastery [R](https://irowiki.org/wiki/Ninja_Mastery) [C](https://irowiki.org/classic/Ninja_Mastery) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ icono |
| <a id="nj_cicada"></a>[Cicada Skin Shed](../assets/nj_utsusemi.png) ×3<br>[nj_cicada](../professions.js#L217) | 531 NJ_UTSUSEMI · IT<br>Cicada Skin Shed [R](https://irowiki.org/wiki/Cicada_Skin_Shed) [C](https://irowiki.org/classic/Cicada_Skin_Shed) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ invincibleoff2.str |
| <a id="nj_mirror"></a>[Mirror Image](../assets/nj_bunsinjyutsu.png) ×3<br>[nj_mirror](../professions.js#L218) | 532 NJ_BUNSINJYUTSU · ITS<br>Mirror Image [R](https://irowiki.org/wiki/Mirror_Image) [C](https://irowiki.org/classic/Mirror_Image) | Apoyo · self<br>utility/utility · weapon | 10 · 0 · 12 | — | support<br>Ensayo · ring<br>→ invincibleoff2.str |
| <a id="nj_slash"></a>[Shadow Slash](../assets/nj_kasumikiri.png) ×5<br>[nj_slash](../professions.js#L219) | 528 NJ_KASUMIKIRI · IT<br>Shadow Slash [R](https://irowiki.org/wiki/Shadow_Slash) [C](https://irowiki.org/classic/Shadow_Slash) | Ejecución · recovering 173<br>physical/physical · weapon | 14 · 0 · 5 | physical | execution<br>Ensayo · shadowCut<br>→ purpleslash.tga |
| <a id="nj_jump"></a>[Shadow Jump](../assets/nj_shadowjump.png) ×3<br>[nj_jump](../professions.js#L220) | 529 NJ_SHADOWJUMP · ITSB<br>Shadow Leap [R](https://irowiki.org/wiki/Shadow_Leap) [C](https://irowiki.org/classic/Shadow_Leap) | Apoyo · self<br>utility/utility · weapon | 5 · 0 · 4 | — | support<br>Ensayo · ring<br>→ invincibleoff2.str |
| <a id="nj_final"></a>[Final Strike](../assets/nj_issen.png) ×1<br>[nj_final](../professions.js#L221) | 544 NJ_ISSEN · ITSB<br>Killing Stroke [R](https://irowiki.org/wiki/Killing_Stroke) [C](https://irowiki.org/classic/Killing_Stroke) | Ejecución · priority 173<br>hybrid/physical · weapon | 24 · 0.55 · 25 | 3 carga(s) · physical | execution<br>Ensayo · shadowCut<br>→ suicide.str |
| <a id="nj_shadow"></a>[Shadow Mastery](../assets/nj_kirikage.png) ×3<br>[nj_shadow](../professions.js#L222) | 530 NJ_KIRIKAGE · ITB<br>≈ Shadow Slash [R](https://irowiki.org/wiki/Shadow_Slash) [C](https://irowiki.org/classic/Shadow_Slash) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ icono |
| <a id="nj_conceal"></a>[Concealment](../assets/kg_kagemusya.png) ×3<br>[nj_conceal](../professions.js#L223) | 3025 KG_KAGEMUSYA · ITA<br>≈ Hiding [R](https://irowiki.org/wiki/Hiding) [C](https://irowiki.org/classic/Hiding) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ invincibleoff2.str |

<a id="gunslinger"></a>
### Gunslinger · [R](https://irowiki.org/wiki/Gunslinger) [C](https://irowiki.org/classic/Gunslinger)

Firma **gs_action**. Procede de Novice. Pose masculina 6 · 9, femenina 6 · 9. Audio base attack_bow.

| ID, icono y máximo | Cliente y Wiki | Patrón, blanco y elemento | SP · casteo · recarga | Requisitos y etiquetas | Presentación o patrón y recurso sugerido |
| --- | --- | --- | --- | --- | --- |
| <a id="gs_action"></a>[Single Action](../assets/gs_singleaction.png) ×5<br>[gs_action](../professions.js#L225) | 509 GS_SINGLEACTION · IT<br>Single Action [R](https://irowiki.org/wiki/Single_Action) [C](https://irowiki.org/classic/Single_Action) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ icono |
| <a id="gs_eyes"></a>[Snake Eyes](../assets/gs_snakeeye.png) ×3<br>[gs_eyes](../professions.js#L226) | 510 GS_SNAKEEYE · ITS<br>Snake Eyes [R](https://irowiki.org/wiki/Snake_Eyes) [C](https://irowiki.org/classic/Snake_Eyes) | Pasiva · self<br>utility/utility · weapon | — | — | pasiva / disparador<br>→ icono |
| <a id="gs_coin"></a>[Flip the Coin](../assets/gs_glittering.png) ×3<br>[gs_coin](../professions.js#L227) | 500 GS_GLITTERING · ITS<br>Coin Flip [R](https://irowiki.org/wiki/Coin_Flip) [C](https://irowiki.org/classic/Coin_Flip) | Apoyo · self<br>utility/utility · weapon | 4 · 0 · 6 | — | support<br>Ensayo · ring<br>→ coin_a.bmp |
| <a id="gs_bull"></a>[Bull’s Eye](../assets/gs_bullseye.png) ×3<br>[gs_bull](../professions.js#L228) | 503 GS_BULLSEYE · IT<br>Bull's Eye [R](https://irowiki.org/wiki/Bull%27s_Eye) [C](https://irowiki.org/classic/Bull%27s_Eye) | Proyectil · priority 240<br>physical/physical · weapon | 7 · 0 · 2.8 | physical,projectile | projectile<br>Ensayo · tracer#15, impact<br>→ 불스아이.str |
| <a id="gs_disarm"></a>[Disarm](../assets/gs_disarm.png) ×3<br>[gs_disarm](../professions.js#L229) | 513 GS_DISARM · ITS<br>Disarm [R](https://irowiki.org/wiki/Disarm) [C](https://irowiki.org/classic/Disarm) | Proyectil · nearest 240<br>physical/physical · weapon | 7 · 0 · 4.6 | physical,projectile | projectile<br>Ensayo · tracer#15, impact<br>→ strip_weapon.str |
| <a id="gs_fling"></a>[Coin Fling](../assets/gs_fling.png) ×3<br>[gs_fling](../professions.js#L230) | 501 GS_FLING · ITSB<br>Coin Fling [R](https://irowiki.org/wiki/Coin_Fling) [C](https://irowiki.org/classic/Coin_Fling) | Proyectil · nearest 240<br>physical/physical · weapon | 7 · 0 · 4.8 | 1 carga(s) · physical,projectile | projectile<br>Ensayo · tracer#15, impact<br>→ coin_b.bmp |
| <a id="gs_magic"></a>[Magical Bullet](../assets/gs_magicalbullet.png) ×3<br>[gs_magic](../professions.js#L231) | 507 GS_MAGICALBULLET · ITB<br>Magical Bullet [R](https://irowiki.org/wiki/Magical_Bullet) [C](https://irowiki.org/classic/Magical_Bullet) | Proyectil · nearest 240<br>hybrid/physical · weapon | 7 · 0 · 2.8 | physical,projectile | projectile<br>Ensayo · missile#30, impact<br>→ magical_bullet.tga |
| <a id="gs_adjust"></a>[Adjustment](../assets/gs_adjustment.png) ×3<br>[gs_adjust](../professions.js#L232) | 505 GS_ADJUSTMENT · IT<br>Gunslinger's Panic [R](https://irowiki.org/wiki/Gunslinger%27s_Panic) [C](https://irowiki.org/classic/Gunslinger%27s_Panic) | Mejora · self<br>utility/utility · weapon | 9 · 0 · 15 | — | buff<br>Ensayo · ring<br>→ concentration.str |
| <a id="gs_madness"></a>[Madness Canceller](../assets/gs_madnesscancel.png) ×1<br>[gs_madness](../professions.js#L233) | 504 GS_MADNESSCANCEL · IT<br>Last Stand [R](https://irowiki.org/wiki/Madness_Canceller) [C](https://irowiki.org/classic/Madness_Canceller) | Mejora · self<br>utility/utility · weapon | 9 · 0 · 30 | — | buff<br>Ensayo · ring<br>→ aura.str |
| <a id="gs_chain"></a>[Chain Action](../assets/gs_chainaction.png) ×5<br>[gs_chain](../professions.js#L235) | 511 GS_CHAINACTION · ITSB<br>Chain Action [R](https://irowiki.org/wiki/Chain_Action) [C](https://irowiki.org/classic/Chain_Action) | Pasiva · self<br>utility/utility · weapon | — | revolver | pasiva / disparador<br>→ spark.bmp |
| <a id="gs_rapid"></a>[Rapid Shower](../assets/gs_rapidshower.png) ×5<br>[gs_rapid](../professions.js#L235) | 515 GS_RAPIDSHOWER · IT<br>Trigger Happy Shot [R](https://irowiki.org/wiki/Rapid_Shower) [C](https://irowiki.org/classic/Rapid_Shower) | Proyectil · nearest 275<br>physical/physical · weapon | 7 · 0 · 2.8 | revolver · 1 carga(s) · physical,projectile | projectile · gunfire<br>Ensayo · tracer#15, impact<br>→ spark.bmp |
| <a id="gs_desperado"></a>[Desperado](../assets/gs_desperado.png) ×5<br>[gs_desperado](../professions.js#L235) | 516 GS_DESPERADO · ITS<br>Desperado [R](https://irowiki.org/wiki/Desperado) [C](https://irowiki.org/classic/Desperado) | Barrido · nearest 135<br>physical/physical · weapon | 12 · 0 · 4.8 | revolver · 1 carga(s) · physical | radial · gunfire<br>Ensayo · tracer#15<br>→ spark.bmp |
| <a id="gs_rhythm"></a>[Revolver Rhythm](../assets/gs_tripleaction.png) ×3<br>[gs_rhythm](../professions.js#L235) | 502 GS_TRIPLEACTION · IT<br>≈ Chain Action [R](https://irowiki.org/wiki/Chain_Action) [C](https://irowiki.org/classic/Chain_Action) | Pasiva · self<br>utility/utility · weapon | — | revolver | pasiva / disparador<br>→ icono |
| <a id="gs_track"></a>[Tracking](../assets/gs_tracking.png) ×5<br>[gs_track](../professions.js#L236) | 512 GS_TRACKING · IT<br>Tracking [R](https://irowiki.org/wiki/Tracking) [C](https://irowiki.org/classic/Tracking) | Ejecución · priority 275<br>physical/physical · weapon | 14 · 0.7 · 5 | rifle · 1 carga(s) · physical | gunBurst · gunfire<br>Ensayo · tracer#15, gunBurst<br>→ 트랙킹.str |
| <a id="gs_pierce"></a>[Piercing Shot](../assets/gs_piercingshot.png) ×5<br>[gs_pierce](../professions.js#L236) | 514 GS_PIERCINGSHOT · IT<br>Wounding Shot [R](https://irowiki.org/wiki/Wounding_Shot) [C](https://irowiki.org/classic/Wounding_Shot) | Línea · lineMax 275<br>physical/physical · weapon | 12 · 0.32 · 4.5 | rifle · 1 carga(s) · physical | gunBurst · gunfire<br>Ensayo · tracer#15, impact, gunBurst<br>→ spark.bmp |
| <a id="gs_focus"></a>[Precision Focus](../assets/rl_c_marker.png) ×3<br>[gs_focus](../professions.js#L236) | 2560 RL_C_MARKER · ITA<br>≈ Crimson Marker [R](https://irowiki.org/wiki/Crimson_Marker) | Pasiva · self<br>utility/utility · weapon | — | rifle | pasiva / disparador<br>→ icono |
| <a id="gs_posture"></a>[Sniper Posture](../assets/gs_increasing.png) ×3<br>[gs_posture](../professions.js#L236) | 506 GS_INCREASING · IT<br>≈ Increase Accuracy [R](https://irowiki.org/wiki/Increase_Accuracy) [C](https://irowiki.org/classic/Increase_Accuracy) | Pasiva · self<br>utility/utility · weapon | — | rifle | pasiva / disparador<br>→ aimed.str |
| <a id="gs_dust"></a>[Dust](../assets/gs_dust.png) ×5<br>[gs_dust](../professions.js#L237) | 518 GS_DUST · IT<br>Crowd Control Shot [R](https://irowiki.org/wiki/Crowd_Control_Shot) [C](https://irowiki.org/classic/Crowd_Control_Shot) | Cono · coneMax 175<br>physical/physical · weapon | 11 · 0 · 4 | shotgun · 1 carga(s) · physical | cone · gunfire<br>Ensayo · tracer#15<br>→ dust.str |
| <a id="gs_buster"></a>[Full Buster](../assets/gs_fullbuster.png) ×5<br>[gs_buster](../professions.js#L237) | 519 GS_FULLBUSTER · IT<br>Full Blast [R](https://irowiki.org/wiki/Full_Buster) [C](https://irowiki.org/classic/Full_Buster) | Ejecución · priority 175<br>physical/physical · weapon | 14 · 0.34 · 5 | shotgun · 1 carga(s) · physical | gunBurst · gunfire<br>Ensayo · tracer#15, gunBurst<br>→ blast.bmp |
| <a id="gs_spread"></a>[Spread Attack](../assets/gs_spreadattack.png) ×5<br>[gs_spread](../professions.js#L237) | 520 GS_SPREADATTACK · IT<br>Spread Shot [R](https://irowiki.org/wiki/Spread_Shot) [C](https://irowiki.org/classic/Spread_Shot) | Cono · coneMax 175<br>physical/physical · weapon | 11 · 0 · 4 | shotgun · 1 carga(s) · physical | cone · gunfire<br>Ensayo · tracer#15<br>→ spark.bmp |
| <a id="gs_scatter"></a>[Scatter Mastery](../assets/rl_s_storm.png) ×3<br>[gs_scatter](../professions.js#L237) | 2557 RL_S_STORM · ITAS<br>≈ Spread Shot [R](https://irowiki.org/wiki/Spread_Shot) [C](https://irowiki.org/classic/Spread_Shot) | Pasiva · self<br>utility/utility · weapon | — | shotgun | pasiva / disparador<br>→ icono |
| <a id="gs_fever"></a>[Gatling Fever](../assets/gs_gatlingfever.png) ×3<br>[gs_fever](../professions.js#L238) | 517 GS_GATLINGFEVER · IT<br>Gatling Fever [R](https://irowiki.org/wiki/Gatling_Fever) [C](https://irowiki.org/classic/Gatling_Fever) | Pasiva · self<br>utility/utility · weapon | — | gatling | pasiva / disparador<br>→ adrenaline.str |
| <a id="gs_sustain"></a>[Sustained Fire](../assets/rl_heat_barrel.png) ×5<br>[gs_sustain](../professions.js#L238) | 2568 RL_HEAT_BARREL · ITA<br>≈ Hit Barrel [R](https://irowiki.org/wiki/Heat_Barrel) | Pasiva · self<br>utility/utility · weapon | — | gatling | pasiva / disparador<br>→ icono |
| <a id="gs_suppress"></a>[Suppressive Burst](../assets/rl_fire_rain.png) ×5<br>[gs_suppress](../professions.js#L238) | 2567 RL_FIRE_RAIN · ITAS<br>≈ Fire Rain [R](https://irowiki.org/wiki/Fire_Rain) | Línea · lineMax 275<br>physical/physical · weapon | 12 · 0 · 4.5 | gatling · 1 carga(s) · physical | gunBurst · gunfire<br>Ensayo · tracer#15, gunBurst<br>→ spark.bmp |
| <a id="gs_cool"></a>[Cooling Cycle](../assets/rl_qd_shot.png) ×3<br>[gs_cool](../professions.js#L238) | 2559 RL_QD_SHOT · ITB<br>≈ Quick Draw Shot [R](https://irowiki.org/wiki/Quick_Draw_Shot) | Pasiva · self<br>utility/utility · weapon | — | gatling | pasiva / disparador<br>→ icono |
| <a id="gs_drift"></a>[Ground Drift](../assets/gs_grounddrift.png) ×5<br>[gs_drift](../professions.js#L239) | 521 GS_GROUNDDRIFT · ITSB<br>Gunslinger Mine [R](https://irowiki.org/wiki/Ground_Drift) [C](https://irowiki.org/classic/Ground_Drift) | Trampa · predictedPath 275<br>physical/physical · weapon | 12 · 0 · 6 | grenadeLauncher · 1 carga(s) · physical | trap<br>Ensayo · ring<br>→ blastmine.str |
| <a id="gs_volley"></a>[Grenade Volley](../assets/rl_d_tail.png) ×5<br>[gs_volley](../professions.js#L239) | 2566 RL_D_TAIL · ITA<br>≈ Dragon Tail [R](https://irowiki.org/wiki/Dragon_Tail) | Círculo · densest 275<br>physical/physical · weapon | 18 · 0.62 · 7 | grenadeLauncher · 1 carga(s) · physical | detonate · gunfire<br>Ensayo · missile#29, detonate<br>→ explosive_1_128.bmp |
| <a id="gs_blast"></a>[Blast Mastery](../assets/rl_am_blast.png) ×3<br>[gs_blast](../professions.js#L239) | 2569 RL_AM_BLAST · ITA<br>≈ Gunslinger Mine [R](https://irowiki.org/wiki/Gunslinger_Mine) | Pasiva · self<br>utility/utility · weapon | — | grenadeLauncher | pasiva / disparador<br>→ icono |
| <a id="gs_shell"></a>[Elemental Shell](../assets/rl_p_alter.png) ×3<br>[gs_shell](../professions.js#L239) | 2563 RL_P_ALTER · ITS<br>≈ Gunslinger Mine [R](https://irowiki.org/wiki/Gunslinger_Mine) | Pasiva · self<br>utility/utility · weapon | — | grenadeLauncher | pasiva / disparador<br>→ enc_fire.str |
