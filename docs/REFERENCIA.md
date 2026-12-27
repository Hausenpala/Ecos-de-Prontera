# Índice técnico de Ecos de Prontera

[Manual](../README.md) · [Mantenimiento](MANTENIMIENTO.md) · Generado por [indice.cjs](indice.cjs).

Regenerar con node Survivors/docs/indice.cjs --actualizar desde data. Sin argumento comprueba si hay diferencias. Buscar por identificador si el editor ignora los números de línea.

21 profesiones, 123 habilidades definidas, 51 enemigos, 81 modelos y 32 suministros.

[Profesiones](#profesiones) · [Habilidades](#habilidades) · [Regiones](#regiones) · [Enemigos](#enemigos) · [RO](#fichas-de-referencia-de-ro) · [Hechizos enemigos](#hechizos-enemigos) · [Equipo](#equipo) · [Suministros](#suministros) · [Animaciones](#animaciones) · [DOM](#dom) · [Funciones](#funciones)

## Profesiones

Valores antes de equipo y atributos. El orden de las habilidades sigue paths. Knight con lanza recibe kn_pierce en lugar de la firma predeterminada.

| ID | Nombre | Anterior | Ascenso desde Job | Tope Job | HP / SP | Rango / intervalo | Firma | Arma inicial de familia |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| novice | Novice | — | — | 10 | 64 / 26 | 118 / 1.09 | nv_basic | training |
| super | Super Novice | novice | 10 | 20 | 65 / 33 | 128 / 1.04 | al_heal | training |
| hyper | Expanded Super Novice | super | 15 | 30 | 65 / 39 | 136 / 1 | sanctuary | training |
| thief | Thief | — | — | 20 | 60 / 29 | 69 / 0.81 | tf_double | knife |
| assassin | Assassin | thief | 15 | 20 | 68 / 37 | 86 / 0.76 | as_sonicblow | knife |
| cross | Assassin Cross | assassin | 15 | 30 | 74 / 46 | 92 / 0.72 | asc_breaker | knife |
| sword | Warrior | — | — | 20 | 83 / 26 | 78 / 0.99 | sm_bash | blade |
| knight | Knight | sword | 15 | 20 | 90 / 29 | 84 / 0.93 | kn_bowlingbash | blade |
| lord | Lord Knight | knight | 15 | 30 | 97 / 34 | 89 / 0.9 | lk_aurablade | blade |
| archer | Archer | — | — | 20 | 64 / 28 | 184 / 1.06 | ac_double | bow |
| hunter | Hunter | archer | 15 | 20 | 68 / 32 | 194 / 0.98 | ht_falcon | bow |
| sniper | Sniper | hunter | 15 | 30 | 73 / 38 | 206 / 0.95 | sn_sight | bow |
| bard | Bard | archer | 15 | 20 | 66 / 41 | 162 / 1.03 | ba_musicalstrike + ba_poembragi | bow |
| clown | Clown | bard | 15 | 30 | 71 / 49 | 175 / 0.98 | cg_arrowvulcan | bow |
| dancer | Dancer | archer | 15 | 20 | 72 / 36 | 160 / 0.94 | dc_throwarrow + dc_fortunekiss | bow |
| gypsy | Gypsy | dancer | 15 | 30 | 77 / 44 | 168 / 0.91 | cg_arrowvulcan | bow |
| mage | Mage | — | — | 20 | 55 / 43 | 61 / 1.17 | mg_firebolt | rod |
| wizard | Wizard | mage | 15 | 20 | 58 / 48 | 65 / 1.13 | wz_jupitel | rod |
| high | High Wizard | wizard | 15 | 30 | 62 / 56 | 68 / 1.11 | hw_magicpower | rod |
| sage | Sage | mage | 15 | 20 | 63 / 46 | 68 / 1.04 | sa_autospell | rod |
| professor | Professor | sage | 15 | 30 | 68 / 52 | 72 / 1 | pf_doublecasting | rod |


## Habilidades

El ID enlaza al registro. Costes y tiempos base del rango 1 al máximo, antes de modificadores. Arma, alcance y objetivos se resuelven aparte. Ver [Combate](COMBATE.md).

### Novice (novice)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [nv_basic](../skills.js#L185) | Basic Skill | Pasiva · firma | 9 | — | — | — | — | — | [nv_basic](../assets/nv_basic.png) |
| [nv_firstaid](../skills.js#L186) | First Aid | Auto | 5 | — | — | 3 | 8 | 0 | [nv_firstaid](../assets/nv_firstaid.png) |

### Thief (thief)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [tf_double](../skills.js#L197) | Double Attack | Pasiva · firma | 5 | — | — | — | — | — | [tf_double](../assets/tf_double.png) |
| [tf_miss](../skills.js#L196) | Improve Dodge | Pasiva | 4 | — | — | — | — | — | [tf_miss](../assets/tf_miss.png) |
| [tf_steal](../skills.js#L201) | Steal | Pasiva | 5 | — | — | — | — | — | [tf_steal](../assets/tf_steal.png) |
| [tf_hiding](../skills.js#L202) | Hiding | Auto | 3 | — | — | 5 | 14 | 0 | [tf_hiding](../assets/tf_hiding.png) |
| [tf_invenom](../skills.js#L198) | Envenom | Auto | 5 | Veneno | — | 7 | 5 | 0 | [tf_invenom](../assets/tf_invenom.png) |
| [detox](../skills.js#L436) | Detoxify | Auto | 1 | — | — | 4 | 6 | 0 | [tf_detoxify](../assets/tf_detoxify.png) |
| [tf_pickstone](../skills.js#L246) | Recolector | Pasiva | 5 | — | — | — | — | — | [tf_pickstone](../assets/tf_pickstone.png) |
| [tf_throwstone](../skills.js#L193) | Throw Stone | Auto | 5 | Neutral | — | 2 | 2.7 | 0.2 | [tf_throwstone](../assets/tf_throwstone.png) |
| [ricochet](../skills.js#L244) | Rebote | Pasiva | 5 | — | tf_throwstone 1 | — | — | — | [tf_throwstone](../assets/tf_throwstone.png) |

### Assassin (assassin)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [as_sonicblow](../skills.js#L206) | Sonic Blow | Auto · firma | 5 | — | — | 9 → 13 | 4.6 | 0 | [as_sonicblow](../assets/as_sonicblow.png) |
| [as_katar](../skills.js#L205) | Katar Mastery | Pasiva | 5 | — | — | — | — | — | [as_katar](../assets/as_katar.png) |
| [as_grimtooth](../skills.js#L209) | Grimtooth | Auto | 5 | — | as_sonicblow 2, tf_hiding 1 | 9 | 3.9 | 0.18 | [as_grimtooth](../assets/as_grimtooth.png) |
| [as_enchantpoison](../skills.js#L219) | Enchant Poison | Auto | 4 | — | tf_invenom 1 | 7 | 17 | 0 | [as_enchantpoison](../assets/as_enchantpoison.png) |
| [as_venomdust](../skills.js#L221) | Venom Dust | Auto | 5 | Veneno | tf_invenom 2 | 12 | 7 | 0.24 | [as_venomdust](../assets/as_venomdust.png) |
| [as_venomknife](../skills.js#L225) | Venom Knife | Auto | 5 | Veneno | — | 4 | 2.2 | 0 | [as_venomknife](../assets/as_venomknife.png) |
| [as_cloaking](../skills.js#L228) | Cloaking | Auto | 4 | — | tf_hiding 1 | 8 | 15 | 0 | [as_cloaking](../assets/as_cloaking.png) |

### Assassin Cross (cross)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [asc_breaker](../skills.js#L230) | Soul Breaker | Auto · firma | 5 | — | — | 11 → 15 | 4.3 | 0.32 | [asc_breaker](../assets/asc_breaker.png) |
| [asc_edp](../skills.js#L237) | Enchant Deadly Poison | Auto | 5 | — | as_enchantpoison 1 | 16 | 17 | 0.24 | [asc_edp](../assets/asc_edp.png) |
| [asc_meteorassault](../skills.js#L239) | Meteor Assault | Auto | 5 | — | as_sonicblow 2 | 14 | 5 | 0.22 | [asc_meteorassault](../assets/asc_meteorassault.png) |
| [asc_katar](../skills.js#L243) | Advanced Katar Mastery | Pasiva | 5 | — | as_katar 2 | — | — | — | [asc_katar](../assets/asc_katar.png) |

### Super Novice (super)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [al_heal](../skills.js#L250) | Heal | Auto · firma | 5 | — | — | 8 → 12 | 7 | 0.4 | [al_heal](../assets/al_heal.png) |
| [nv_trickdead](../skills.js#L188) | Play Dead | Manual | 3 | — | — | 5 | 25 | 0 | [nv_trickdead](../assets/nv_trickdead.png) |
| [sm_recovery](../skills.js#L279) | Increase HP Recovery | Pasiva | 5 | — | — | — | — | — | [sm_recovery](../assets/sm_recovery.png) |
| [al_blessing](../skills.js#L252) | Blessing | Auto | 5 | — | — | 10 | 19 | 0.25 | [al_blessing](../assets/al_blessing.png) |
| [al_incagi](../skills.js#L254) | Increase AGI | Auto | 4 | — | nv_basic 1 | 8 | 16 | 0.2 | [al_incagi](../assets/al_incagi.png) |
| [mg_firebolt](../skills.js#L384) | Fire Bolt | Auto | 5 | Fuego | — | 9 → 17 | 2.2 | 0.51 → 1.03 | [mg_firebolt](../assets/mg_firebolt.png) |
| [mg_coldbolt](../skills.js#L398) | Cold Bolt | Auto | 5 | Agua | — | 9 → 17 | 2.4 | 0.48 → 0.96 | [mg_coldbolt](../assets/mg_coldbolt.png) |
| [mg_srecovery](../skills.js#L383) | Increase SP Recovery | Pasiva | 5 | — | — | — | — | — | [mg_srecovery](../assets/mg_srecovery.png) |
| [al_holylight](../skills.js#L247) | Holy Light | Auto | 5 | Sagrado | — | 10 | 4.7 | 0.44 | [al_holylight](../assets/al_holylight.png) |

### Expanded Super Novice (hyper)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [sanctuary](../skills.js#L256) | Sanctuary | Auto · firma | 5 | — | — | 16 | 18 | 0.35 | [al_heal](../assets/al_heal.png) |
| [doubleBash](../skills.js#L261) | Double Bowling Bash | Auto | 5 | — | nv_basic 3 | 18 | 6 | 0.45 | [kn_bowlingbash](../assets/kn_bowlingbash.png) |
| [buster](../skills.js#L268) | Meteor Storm Buster | Auto | 5 | Fuego | mg_firebolt 1 | 22 | 8 | 1.15 | [wz_meteorstorm](../assets/wz_meteorstorm.png) |
| [nova](../skills.js#L272) | Jack Frost Nova | Auto | 5 | Agua | nv_basic 1 | 15 | 7 | 0.43 | [mg_frostdiver](../assets/mg_frostdiver.png) |
| [mg_fireball](../skills.js#L391) | Fire Ball | Auto | 5 | Fuego | mg_firebolt 2 | 14 | 3 | 0.64 | [mg_fireball](../assets/mg_fireball.png) |
| [mg_energycoat](../skills.js#L413) | Energy Coat | Auto | 3 | — | — | 10 | 16 | 0.35 | [mg_energycoat](../assets/mg_energycoat.png) |

### Warrior (sword)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [sm_bash](../skills.js#L280) | Bash | Auto · firma | 5 | — | — | 8 | 2 | 0 | [sm_bash](../assets/sm_bash.png) |
| [sm_sword](../skills.js#L277) | Sword Mastery | Pasiva | 5 | — | — | — | — | — | [sm_sword](../assets/sm_sword.png) |
| [sm_magnum](../skills.js#L285) | Magnum Break | Auto | 5 | Fuego | sm_bash 1 | 14 | 4 | 0 | [sm_magnum](../assets/sm_magnum.png) |
| [sm_provoke](../skills.js#L288) | Provoke | Auto | 5 | — | — | 5 | 10 | 0 | [sm_provoke](../assets/sm_provoke.png) |
| [sm_endure](../skills.js#L290) | Endure | Auto | 4 | — | sm_provoke 1 | 8 | 10 | 0 | [sm_endure](../assets/sm_endure.png) |
| [sm_fatalblow](../skills.js#L284) | Fatal Blow | Pasiva | 1 | — | sm_bash 2 | — | — | — | [sm_fatalblow](../assets/sm_fatalblow.png) |
| [sm_twohand](../skills.js#L278) | Two-Handed Sword Mastery | Pasiva | 5 | — | sm_sword 1 | — | — | — | [sm_twohand](../assets/sm_twohand.png) |
| [sm_recovery](../skills.js#L279) | Increase HP Recovery | Pasiva | 5 | — | — | — | — | — | [sm_recovery](../assets/sm_recovery.png) |

### Lord Knight (lord)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [lk_aurablade](../skills.js#L449) | Aura Blade | Auto · firma | 5 | — | — | 10 | 12 | 0 | [lk_aurablade](../assets/lk_aurablade.png) |
| [lk_concentration](../skills.js#L451) | Concentration | Auto | 5 | — | — | 10 | 12 | 0 | [lk_concentration](../assets/lk_concentration.png) |
| [lk_spiralpierce](../skills.js#L453) | Spiral Pierce | Auto | 5 | — | kn_pierce 2 | 15 | 6 | 0.32 | [lk_spiralpierce](../assets/lk_spiralpierce.png) |
| [lk_headcrush](../skills.js#L457) | Head Crush | Auto | 5 | — | — | 9 | 5 | 0 | [lk_headcrush](../assets/lk_headcrush.png) |
| [lk_jointbeat](../skills.js#L464) | Joint Beat | Auto | 5 | — | — | 8 | 5 | 0 | [lk_jointbeat](../assets/lk_jointbeat.png) |
| [lk_berserk](../skills.js#L467) | Berserk | Manual | 1 | — | — | ()=>Math.ceil(hero.maxSp*.2) | 35 | 0 | [lk_berserk](../assets/lk_berserk.png) |

### Sniper (sniper)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [sn_sight](../skills.js#L474) | True Sight | Auto · firma | 5 | — | — | 12 | 14 | 0 | [sn_sight](../assets/sn_sight.png) |
| [sn_falconassault](../skills.js#L476) | Falcon Assault | Auto | 5 | — | ht_blitzbeat 2 | 14 | 6 | 0.26 | [sn_falconassault](../assets/sn_falconassault.png) |
| [sn_sharpshooting](../skills.js#L482) | Sharp Shooting | Auto | 5 | — | — | 12 | 5 | 0.36 | [sn_sharpshooting](../assets/sn_sharpshooting.png) |
| [sn_windwalk](../skills.js#L491) | Wind Walk | Auto | 5 | — | — | 8 | 14 | 0 | [sn_windwalk](../assets/sn_windwalk.png) |

### High Wizard (high)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [hw_magicpower](../skills.js#L493) | Amplify Magic Power | Auto · firma | 5 | — | — | 10 | 8 | 0 | [hw_magicpower](../assets/hw_magicpower.png) |
| [hw_napalmvulcan](../skills.js#L495) | Napalm Vulcan | Auto | 5 | Fantasma | mg_napalmbeat 2 | 13 | 5 | 0.44 | [hw_napalmvulcan](../assets/hw_napalmvulcan.png) |
| [hw_gravitation](../skills.js#L498) | Gravitation Field | Auto | 5 | Neutral | wz_quagmire 1 | 20 | 10 | 1 | [hw_gravitation](../assets/hw_gravitation.png) |
| [hw_ganbantein](../skills.js#L503) | Ganbantein | Auto | 1 | — | — | 12 | 15 | 0 | [hw_ganbantein](../assets/hw_ganbantein.png) |

### Knight (knight)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [kn_bowlingbash](../skills.js#L292) | Bowling Bash | Auto · firma | 5 | — | — | 15 | 5 | 0.48 | [kn_bowlingbash](../assets/kn_bowlingbash.png) |
| [kn_pierce](../skills.js#L301) | Pierce | Auto | 5 | — | — | 7 | 2.8 | 0 | [kn_pierce](../assets/kn_pierce.png) |
| [kn_brandishspear](../skills.js#L305) | Brandish Spear | Auto | 5 | — | kn_pierce 1 | 13 | 4 | 0.6 | [kn_brandishspear](../assets/kn_brandishspear.png) |
| [kn_autocounter](../skills.js#L296) | Auto Counter | Auto | 4 | — | sm_endure 1 | 6 | 6 | 0 | [kn_autocounter](../assets/kn_autocounter.png) |
| [kn_twohandquicken](../skills.js#L298) | Two-Hand Quicken | Auto | 5 | — | sm_twohand 1 | 12 | 14 | 0.2 | [kn_twohandquicken](../assets/kn_twohandquicken.png) |
| [kn_spearmastery](../skills.js#L439) | Spear Mastery | Pasiva | 4 | — | kn_pierce 1 | — | — | — | [kn_spearmastery](../assets/kn_spearmastery.png) |
| [kn_spearboomerang](../skills.js#L440) | Spear Boomerang | Auto | 4 | — | kn_pierce 1 | 9 | 3 | 0.2 | [kn_spearboomerang](../assets/kn_spearboomerang.png) |

### Archer (archer)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [ac_double](../skills.js#L316) | Double Strafe | Auto · firma | 5 | — | — | 6 → 10 | 2.8 | 0 | [ac_double](../assets/ac_double.png) |
| [ac_owl](../skills.js#L336) | Owl's Eye | Pasiva | 5 | — | — | — | — | — | [ac_owl](../assets/ac_owl.png) |
| [ac_shower](../skills.js#L327) | Arrow Shower | Auto | 5 | — | ac_double 2 | 15 | 4 | 0.28 | [ac_shower](../assets/ac_shower.png) |
| [ac_vulture](../skills.js#L337) | Vulture's Eye | Pasiva | 5 | — | ac_owl 1 | — | — | — | [ac_vulture](../assets/ac_vulture.png) |
| [ac_concentration](../skills.js#L338) | Improve Concentration | Auto | 5 | — | ac_vulture 1 | 12 | 17 | 0.3 | [ac_concentration](../assets/ac_concentration.png) |
| [ac_chargearrow](../skills.js#L340) | Charge Arrow | Auto | 5 | — | — | 9 | 3 | 0.36 | [ac_chargearrow](../assets/ac_chargearrow.png) |
| [ac_makingarrow](../skills.js#L343) | Arrow Crafting | Pasiva | 4 | — | — | — | — | — | [ac_makingarrow](../assets/ac_makingarrow.png) |
| [ht_phantasmic](../skills.js#L344) | Phantasmic Arrow | Auto | 5 | — | — | 8 | 3.4 | 0.2 | [ht_phantasmic](../assets/ht_phantasmic.png) |

### Hunter (hunter)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [ht_falcon](../skills.js#L355) | Falconry Mastery | Pasiva · firma | 1 | — | — | — | — | — | [ht_falcon](../assets/ht_falcon.png) |
| [ht_blitzbeat](../skills.js#L367) | Blitz Beat | Auto | 5 | — | ht_falcon 1 | 8 → 16 | 3.8 | 0.45 | [ht_blitzbeat](../assets/ht_blitzbeat.png) |
| [ht_steelcrow](../skills.js#L356) | Steel Crow | Pasiva | 5 | — | ht_blitzbeat 1 | — | — | — | [ht_steelcrow](../assets/ht_steelcrow.png) |
| [ht_landmine](../skills.js#L369) | Land Mine | Auto | 5 | Tierra | — | 9 | 4 | 0.18 | [ht_landmine](../assets/ht_landmine.png) |
| [ht_claymoretrap](../skills.js#L378) | Claymore Trap | Auto | 5 | Fuego | ht_landmine 1 | 16 | 6 | 0.24 | [ht_claymoretrap](../assets/ht_claymoretrap.png) |
| [ht_anklesnare](../skills.js#L372) | Ankle Snare | Auto | 4 | — | — | 6 | 5 | 0.1 | [ht_anklesnare](../assets/ht_anklesnare.png) |
| [ht_freezingtrap](../skills.js#L374) | Freezing Trap | Auto | 4 | Agua | ht_anklesnare 1 | 11 | 6 | 0.15 | [ht_freezingtrap](../assets/ht_freezingtrap.png) |

### Bard (bard)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [ba_musicalstrike](../skills.js#L539) | Musical Strike | Auto · firma | 5 | — | — | 8 | 3.6 | 0.18 | [ba_musicalstrike](../assets/ba_musicalstrike.png) |
| [ba_musicallesson](../skills.js#L542) | Music Lessons | Pasiva | 5 | — | — | — | — | — | [ba_musicallesson](../assets/ba_musicallesson.png) |
| [ba_dissonance](../skills.js#L543) | Dissonance | Auto | 4 | — | — | 13 | 7 | 0.25 | [ba_dissonance](../assets/ba_dissonance.png) |
| [ba_frostjoke](../skills.js#L546) | Frost Joke | Auto | 3 | — | — | 11 | 8 | 0.2 | [ba_frostjoke](../assets/ba_frostjoke.png) |
| [ba_poembragi](../skills.js#L548) | Poem of Bragi | Aura · SP por periodo | 3 | — | — | 3 | 3 | — | [ba_poembragi](../assets/ba_poembragi.png) |
| [ba_appleidun](../skills.js#L549) | Apple of Idun | Aura · SP por periodo | 3 | — | — | 3 | 3 | — | [ba_appleidun](../assets/ba_appleidun.png) |
| [ba_assassincross](../skills.js#L550) | Assassin Cross of Sunset | Aura · SP por periodo | 3 | — | ba_musicallesson 1 | 3 | 3 | — | [ba_assassincross](../assets/ba_assassincross.png) |

### Dancer (dancer)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [dc_throwarrow](../skills.js#L552) | Throw Arrow | Auto · firma | 5 | — | — | 7 | 3 | 0.12 | [dc_throwarrow](../assets/dc_throwarrow.png) |
| [dc_fortunekiss](../skills.js#L561) | Fortune's Kiss | Aura · SP por periodo | 4 | — | — | 3 | 3 | — | [dc_fortunekiss](../assets/dc_fortunekiss.png) |
| [dc_dancinglesson](../skills.js#L555) | Dance Lessons | Pasiva | 5 | — | — | — | — | — | [dc_dancinglesson](../assets/dc_dancinglesson.png) |
| [dc_uglydance](../skills.js#L556) | Ugly Dance | Auto | 4 | — | — | 12 | 6.8 | 0.12 | [dc_uglydance](../assets/dc_uglydance.png) |
| [dc_dontforgetme](../skills.js#L559) | Don't Forget Me | Auto | 3 | — | — | 10 | 7 | 0.15 | [dc_dontforgetme](../assets/dc_dontforgetme.png) |
| [dc_serviceforyou](../skills.js#L562) | Service for You | Aura · SP por periodo | 3 | — | dc_dancinglesson 1 | 3 | 3 | — | [dc_serviceforyou](../assets/dc_serviceforyou.png) |
| [dc_humming](../skills.js#L563) | Humming | Aura · SP por periodo | 3 | — | — | 2 | 3 | — | [dc_humming](../assets/dc_humming.png) |
| [dc_scream](../skills.js#L564) | Scream | Auto | 3 | — | — | 12 | 8 | 0 | [dc_scream](../assets/dc_scream.png) |

### Clown (clown)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [cg_arrowvulcan](../skills.js#L567) | Arrow Vulcan | Auto · firma | 5 | — | — | 18 | 7 | 0.46 | [cg_arrowvulcan](../assets/cg_arrowvulcan.png) |
| [bd_encore](../skills.js#L571) | Encore | Pasiva | 3 | — | ba_dissonance 1 | — | — | — | [bd_encore](../assets/bd_encore.png) |
| [bd_drumbattlefield](../skills.js#L572) | Drum on the Battlefield | Aura · SP por periodo | 3 | — | — | 4 | 3 | — | [bd_drumbattlefield](../assets/bd_drumbattlefield.png) |
| [bd_lullaby](../skills.js#L573) | Lullaby | Auto | 3 | — | — | 14 | 8 | 0.28 | [bd_lullaby](../assets/bd_lullaby.png) |

### Gypsy (gypsy)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [cg_arrowvulcan](../skills.js#L567) | Arrow Vulcan | Auto · firma | 5 | — | — | 18 | 7 | 0.46 | [cg_arrowvulcan](../assets/cg_arrowvulcan.png) |
| [cg_tarotcard](../skills.js#L575) | Tarot Card of Fate | Auto | 4 | — | — | 14 | 6 | 0.24 | [cg_tarotcard](../assets/cg_tarotcard.png) |
| [cg_moonlit](../skills.js#L578) | Moonlit Water Mill | Auto | 3 | — | — | 13 | 6.5 | 0 | [cg_moonlit](../assets/cg_moonlit.png) |
| [cg_hermode](../skills.js#L581) | Hermode's Rod | Aura · SP por periodo | 3 | — | — | 4 | 3 | — | [cg_hermode](../assets/cg_hermode.png) |

### Mage (mage)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [mg_firebolt](../skills.js#L384) | Fire Bolt | Auto · firma | 5 | Fuego | — | 9 → 17 | 2.2 | 0.51 → 1.03 | [mg_firebolt](../assets/mg_firebolt.png) |
| [mg_coldbolt](../skills.js#L398) | Cold Bolt | Auto | 5 | Agua | — | 9 → 17 | 2.4 | 0.48 → 0.96 | [mg_coldbolt](../assets/mg_coldbolt.png) |
| [mg_lightningbolt](../skills.js#L401) | Lightning Bolt | Auto | 5 | Viento | — | 9 → 17 | 2.5 | 0.48 → 0.96 | [mg_lightningbolt](../assets/mg_lightningbolt.png) |
| [mg_thunderstorm](../skills.js#L404) | Thunderstorm | Auto | 5 | Viento | mg_lightningbolt 2 | 16 → 24 | 5 | 0.95 | [mg_thunderstorm](../assets/mg_thunderstorm.png) |
| [mg_fireball](../skills.js#L391) | Fire Ball | Auto | 5 | Fuego | mg_firebolt 2 | 14 | 3 | 0.64 | [mg_fireball](../assets/mg_fireball.png) |
| [mg_napalmbeat](../skills.js#L408) | Napalm Beat | Auto | 5 | Fantasma | — | 6 | 2 | 0.28 | [mg_napalmbeat](../assets/mg_napalmbeat.png) |
| [mg_srecovery](../skills.js#L383) | Increase SP Recovery | Pasiva | 5 | — | — | — | — | — | [mg_srecovery](../assets/mg_srecovery.png) |
| [mg_energycoat](../skills.js#L413) | Energy Coat | Auto | 3 | — | — | 10 | 16 | 0.35 | [mg_energycoat](../assets/mg_energycoat.png) |

### Sage (sage)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [sa_autospell](../skills.js#L508) | Auto Spell | Pasiva · firma | 5 | — | — | — | — | — | [sa_autospell](../assets/sa_autospell.png) |
| [sa_freecast](../skills.js#L509) | Free Cast | Pasiva | 3 | — | — | — | — | — | [sa_freecast](../assets/sa_freecast.png) |
| [sa_magicrod](../skills.js#L510) | Magic Rod | Pasiva | 3 | — | — | — | — | — | [sa_magicrod](../assets/sa_magicrod.png) |
| [sa_spellbreaker](../skills.js#L511) | Spell Breaker | Auto | 3 | Neutral | sa_magicrod 1 | 4 | 4 | 0 | [sa_spellbreaker](../assets/sa_spellbreaker.png) |
| [sa_volcano](../skills.js#L515) | Volcano | Auto | 4 | Fuego | mg_firebolt 2 | 18 | 7 | 0.48 | [sa_volcano](../assets/sa_volcano.png) |
| [sa_deluge](../skills.js#L518) | Deluge | Auto | 4 | Agua | mg_coldbolt 1 | 15 | 7 | 0.38 | [sa_deluge](../assets/sa_deluge.png) |
| [sa_violentgale](../skills.js#L521) | Violent Gale | Auto | 4 | Viento | mg_lightningbolt 1 | 16 | 7 | 0.28 | [sa_violentgale](../assets/sa_violentgale.png) |

### Professor (professor)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [pf_doublecasting](../skills.js#L524) | Double Casting | Pasiva · firma | 5 | — | — | — | — | — | [pf_doublecasting](../assets/pf_doublecasting.png) |
| [pf_memorize](../skills.js#L525) | Memorize | Pasiva | 3 | — | sa_freecast 1 | — | — | — | [pf_memorize](../assets/pf_memorize.png) |
| [pf_fogwall](../skills.js#L526) | Wall of Fog | Auto | 3 | — | — | 18 | 12 | 0.35 | [pf_fogwall](../assets/pf_fogwall.png) |
| [pf_spiderweb](../skills.js#L528) | Spider Web | Auto | 3 | — | — | 12 | 6 | 0.2 | [pf_spiderweb](../assets/pf_spiderweb.png) |

### Wizard (wizard)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [wz_jupitel](../skills.js#L423) | Jupitel Thunder | Auto · firma | 5 | Viento | — | 10 → 14 | 4 | 0.8 | [wz_jupitel](../assets/wz_jupitel.png) |
| [wz_vermilion](../skills.js#L429) | Lord of Vermilion | Auto | 5 | Viento | wz_jupitel 2, mg_thunderstorm 1 | 22 | 7 | 1.24 | [wz_vermilion](../assets/wz_vermilion.png) |
| [wz_stormgust](../skills.js#L420) | Storm Gust | Auto | 5 | Agua | mg_coldbolt 2 | 18 → 26 | 8 | 1.35 | [wz_stormgust](../assets/wz_stormgust.png) |
| [wz_meteorstorm](../skills.js#L426) | Meteor Storm | Auto | 5 | Fuego | mg_fireball 1 | 24 | 7 | 1.4 | [wz_meteorstorm](../assets/wz_meteorstorm.png) |
| [wz_quagmire](../skills.js#L433) | Quagmire | Auto | 4 | — | — | 10 | 8 | 0.4 | [wz_quagmire](../assets/wz_quagmire.png) |
| [mg_firewall](../skills.js#L394) | Fire Wall | Auto | 5 | Fuego | mg_fireball 1 | 17 | 6 | 0.55 | [mg_firewall](../assets/mg_firewall.png) |
| [mg_safetywall](../skills.js#L411) | Safety Wall | Auto | 4 | — | mg_napalmbeat 1 | 14 | 11 | 0.35 | [mg_safetywall](../assets/mg_safetywall.png) |


## Regiones

| Ruta | Dificultad | HP inicial | HP extra por tramo | Daño | Densidad | Botín | Cacería + 4 escoltas | BGM |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| campo | I · Inicial | 1 | 0.045 | 1 | 1 | 1 | Dead Branch + rocker | 12, 3, 128, 7 |
| payon | II · Difícil | 1.34 | 0 | 1.14 | 1.1 | 1.5 | Dead Branch + wolf | 14, 105, 47, 20, 99 |
| morroc | III · Experto | 1.51 | 0 | 1.22 | 1.14 | 1.7 | Dead Branch + desert_wolf_b | 11, 38, 106, 46 |
| geffen | IV · Maestro | 1.68 | 0 | 1.32 | 1.19 | 1.9 | Dead Branch + kobold_1 | 13, 125, 162, 44, 48 |

| Ruta | Tramo | Postal de Ur | Mapa | Jefe | Población | Mayor frecuencia | Obstáculos | Celdas de relieve | Puente |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| campo | Puerta sur | Puerta sur | prt_fild08 | mastering / toad | poring, fabre, lunatic, hornet, rocker, roda_frog, creamy | roda_frog, poring | 24 por semilla | 0 | Variable |
| campo | Senda del trébol | Senda del trébol | prt_fild07 | eclipse / dragon_fly | poring, fabre, lunatic, hornet, rocker, roda_frog, creamy | lunatic, rocker, fabre | 11 | 169 | — |
| campo | Colina del ángel | Colina del alba | prt_fild06 | angeling / deviling | poring, fabre, lunatic, hornet, rocker, roda_frog, creamy | hornet, creamy, poring | 11 | 739 | — |
| campo | Camino real | Camino real | prt_fild05 | king | poring, fabre, lunatic, hornet, rocker, roda_frog, creamy | poring, hornet, lunatic | 13 | 0 | — |
| payon | Linde del bosque | Linde del bosque | pay_fild01 | poison_spore / choco / elder_wilow / savage / bigfoot / cat_o_nine_tail | spore, wilow, poporing, wolf, smokie, yoyo, zombie | smokie, spore | 21 | 238 | — |
| payon | Sendero de sauces | Sendero de sauces | pay_fild02 | poison_spore / choco / elder_wilow / savage / bigfoot / cat_o_nine_tail | spore, wilow, poporing, wolf, smokie, yoyo, zombie | wilow, zombie, poporing | 24 por semilla | 36 | Piedra |
| payon | Paso del oso | Paso de montaña | pay_fild03 | poison_spore / choco / elder_wilow / savage / bigfoot / cat_o_nine_tail | spore, wilow, poporing, wolf, smokie, yoyo, zombie | wolf, spore, yoyo | 12 | 801 | — |
| payon | Guarida de Eddga | Corazón del bosque | pay_fild06 | eddga | spore, wilow, poporing, wolf, smokie, yoyo, zombie | wolf, poporing, wilow | 13 | 718 | — |
| morroc | Ruta de las caravanas | Ruta de las caravanas | moc_fild11 | pecopeco | picky, muka, desert_wolf_b, scorpion, pecopeco, hode, sand_man | picky, pecopeco, muka | 12 | 245 | — |
| morroc | Mar de arena | Mar de arena | moc_fild07 | sand_man | picky, muka, desert_wolf_b, scorpion, pecopeco, hode, sand_man | scorpion, hode, sand_man | 15 | 36 | — |
| morroc | Garganta de piedra | Garganta de piedra | moc_fild14 | golem | picky, muka, desert_wolf_b, scorpion, pecopeco, hode, sand_man | hode, muka, scorpion | 19 | 0 | — |
| morroc | Nido de Phreeoni | Cuenca de las dunas | moc_fild17 | phreeoni | picky, muka, desert_wolf_b, scorpion, pecopeco, hode, sand_man | sand_man, scorpion, hode, hode | 17 | 112 | — |
| geffen | Llanura de los kobolds | Llanura occidental | gef_fild07 | orc_lady | orc_baby, kobold_1, ork_warrior, orc_archer, orc_lady, orc_zombie, high_orc | kobold_1, kobold_1, orc_baby | 18 | 133 | — |
| geffen | Paso de los arqueros | Paso fronterizo | gef_fild05 | high_orc | orc_baby, kobold_1, ork_warrior, orc_archer, orc_lady, orc_zombie, high_orc | orc_archer, ork_warrior, orc_archer | 20 | 174 | — |
| geffen | Bosque del héroe | Bosque antiguo | gef_fild12 | ork_hero | orc_baby, kobold_1, ork_warrior, orc_archer, orc_lady, orc_zombie, high_orc | orc_lady, high_orc, orc_zombie | 24 por semilla | 613 | Madera |
| geffen | Aldea de los orcos | Aldea del lindero | gef_fild10 | orc_lord | orc_baby, kobold_1, ork_warrior, orc_archer, orc_lady, orc_zombie, high_orc | ork_warrior, high_orc, orc_archer | 22 | 0 | — |

Prontera sortea uno de dos por tramo. Payon sortea tres de seis sin repetir. Dead Branch usa las tablas de ramas.js. La vida de jefes se calcula por etapa en spawn.

## Los caminos de Midgard

| Destino | OCA del MVP | Místico del MVP |
| --- | --- | --- |
| Prontera | 2 % | — |
| Payon | 4 % | — |
| Morroc | 6 % | — |
| Geffen | 8 % | 0.5 % |

La primera victoria en Geffen sustituye el sorteo por un OCA y habilita el archivo de Boya. Las otras victorias usan una sola tirada de álbum. La carta directa tiene su propia tirada.

| Álbum | Grupo | Peso del grupo | Especies y peso individual |
| --- | --- | --- | --- |
| Old | Prontera | 50 | Poring ×5, Fabre ×5, Lunatic ×5, Hornet ×5, Rocker ×5, Roda Frog ×5, Creamy ×3 |
| Old | Payon | 30 | Spore ×3, Willow ×5, Poporing ×3, Wolf ×2, Smokie ×3, Yoyo ×2, Zombie ×3 |
| Old | Morroc | 15 | Picky ×5, Muka ×3, Baby Desert Wolf ×5, Scorpion ×2, Hode ×2 |
| Old | Geffen | 5 | Orc Baby ×2, Kobold ×2, Orc Warrior ×2, Orc Archer ×1, Orc Zombie ×2 |
| Mystical | Minijefe | 90 | Mastering ×1, Toad ×1, Eclipse ×1, Dragon Fly ×1, Angeling ×1, Deviling ×1, Poison Spore ×1, Choco ×1, Elder Willow ×1, Savage ×1, Bigfoot ×1, Cat o' Nine Tails ×1, Peco Peco ×1, Sandman ×1, Golem ×1, Orc Lady ×1, High Orc ×1, Orc Hero ×1 |
| Mystical | MVP | 10 | King Poring ×1, Eddga ×1, Phreeoni ×1, Orc Lord ×1 |

Cada celda de calidad sigue el orden I / II / III / IV. Las columnas de encuentro prevalecen sobre las de tramo.

| Región | I–II | III–IV | Minijefe o ★ | MVP |
| --- | --- | --- | --- | --- |
| Prontera | 100 % / 0 % / 0 % / 0 % | 80 % / 20 % / 0 % / 0 % | 50 % / 50 % / 0 % / 0 % | 0 % / 100 % / 0 % / 0 % |
| Payon | 50 % / 50 % / 0 % / 0 % | 0 % / 80 % / 20 % / 0 % | 0 % / 60 % / 40 % / 0 % | 0 % / 0 % / 100 % / 0 % |
| Morroc | 0 % / 50 % / 50 % / 0 % | 0 % / 0 % / 90 % / 10 % | 0 % / 0 % / 70 % / 30 % | 0 % / 0 % / 0 % / 100 % |
| Geffen | 0 % / 0 % / 100 % / 0 % | 0 % / 0 % / 65 % / 35 % | 0 % / 0 % / 40 % / 60 % | 0 % / 0 % / 0 % / 100 % |

| Calidad | T4 | T3 | T2 | T1 |
| --- | --- | --- | --- | --- |
| 1 | 100 % | 0 % | 0 % | 0 % |
| 2 | 65 % | 35 % | 0 % | 0 % |
| 3 | 25 % | 55 % | 20 % | 0 % |
| 4 | 0 % | 40 % | 50 % | 10 % |

| Afijo | Origen | Posiciones | Peso | Efecto | T4 | T3 | T2 | T1 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Del Caminante | Prontera | * | 3 | radio de recogida | 6 | 9 | 12 | 15 |
| Del Aprendiz | Prontera | cloak, ring | 2 | SP cada 15 bajas · espera 5 s | 1 | 2 | 3 | 4 |
| De la Liebre | Prontera | feet | 2 | % movimiento al esquivar · 2 s · espera 6 s | 4 | 6 | 8 | 10 |
| Del Zorro | Payon | * | 3 | FLEE al esquivar · 3 s · espera 6 s | 3 | 5 | 7 | 9 |
| Del Sauce | Payon | cloak, ring | 2 | SP al completar un casteo · espera 6 s | 1 | 2 | 3 | 4 |
| Del Halcón | Payon | feet, ring | 2 | HIT tras 3 s sin recibir golpes | 2 | 4 | 6 | 8 |
| Del Escorpión | Morroc | * | 3 | % daño a envenenados | 3 | 5 | 7 | 9 |
| De la Caravana | Morroc | feet, cloak | 2 | % daño del siguiente básico al esquivar · 3 s · espera 5 s | 8 | 12 | 16 | 20 |
| Del Espejismo | Morroc | ring | 2 | puntos de crítico del siguiente básico al esquivar · 3 s · espera 5 s | 3 | 5 | 7 | 9 |
| Del Centinela | Geffen | * | 3 | % resistencia a élites y jefes | 2 | 3 | 4 | 5 |
| Del Duelista | Geffen | cloak, ring | 2 | % daño de una habilidad tras 3 básicos al mismo blanco · 4 s · espera 6 s | 3 | 5 | 7 | 9 |
| Del Vigía | Geffen | feet | 2 | % menos intervalo al esquivar · 3 s · espera 8 s | 2 | 3 | 4 | 5 |

El asterisco admite capa, calzado o accesorio. La magnitud se toma del tier obtenido.

| Tramo | Grado 1 | Grado 2 | Grado 3 | Grado 4 |
| --- | --- | --- | --- | --- |
| 1 | 85 % | 13 % | 2 % | 0 % |
| 2 | 75 % | 19 % | 5 % | 1 % |
| 3 | 65 % | 23 % | 10 % | 2 % |
| 4 | 55 % | 27 % | 14 % | 4 % |

| Grado | Curación | Intervalo | Movimiento |
| --- | --- | --- | --- |
| 1 | [potion](../assets/potion.png) Poción roja · HP +5 % | [concentration](../assets/concentration.png) Concentración · Intervalo −5 % | [badge](../assets/badge.png) Medallón de autoridad · Bronce · Movimiento +10 % |
| 2 | [orangePot](../assets/orangePot.png) Poción naranja · HP +8 % | [awakening](../assets/awakening.png) Despertar · Intervalo −8 % | [badge](../assets/badge.png) Medallón de autoridad · Plata · Movimiento +15 % |
| 3 | [yellowPot](../assets/yellowPot.png) Poción amarilla · HP +11 % | [fury](../assets/fury.png) Furia · Intervalo −10 % | [badge](../assets/badge.png) Medallón de autoridad · Oro · Movimiento +20 % |
| 4 | [whitePot](../assets/whitePot.png) Poción blanca · HP +15 % | [fury](../assets/fury.png) Furia superior · Intervalo −12 % | [badge](../assets/badge.png) Medallón de autoridad · Alado · Movimiento +25 % |

| Suelo | Al recoger | Cofre de provisiones |
| --- | --- | --- |
| [honey](../assets/honey.png) Miel | 5 % HP y 12 % SP | Una |
| [greenHerb](../assets/greenHerb.png) Hierba verde | Solo cura veneno | 20 % |
| [flywing](../assets/flywing.png) Ala de mosca | Acumula una carga de F durante esta aventura | 4 % |


## Misiones y comercio

| Caja | Zeny | Normal | Raro | Clase | Old Card Album | Cantidades de Zeny |
| --- | --- | --- | --- | --- | --- | --- |
| Kafra | 50 % | 41.7 % | 8 % | 0.2 % | 0.1 % | 1800 / 2500 / 4000 |
| Campo | 60 % | 36.9 % | 3 % | 0.06 % | 0.04 % | 400 / 600 / 1000 |

Sin clases elegibles, su probabilidad pasa a equipo raro. Novice queda reservado a la misión. Cada caja contiene un premio.

Warrior empieza con el sello de Knight. Las misiones de clase se acumulan sin inscripción. Las de ascenso requieren el Job previo y los materiales indicados.

| Puesto | ID | Búsqueda | Objetivo | Premio piloto |
| --- | --- | --- | --- | --- |
| Recolección | samples | El primer pedido | Entrega 5 × Jellopy | 60 Zeny |
| Recolección | lining | Forro para las botas | Entrega 4 × Pelusa | 70 Zeny |
| Caza | wings | Una molestia alada | Derrota a 20 Hornet | 100 Zeny |
| Caza | garden | Huerto en peligro | Derrota a 25 Lunatic | 100 Zeny |
| Exploración | letters | Cartas de viaje | Visita 3 zonas distintas | 120 Zeny |
| Exploración | provisions | Inventario de campo | Abre 2 cofres de provisiones | 100 Zeny |

| Clase base | Misión | Objetivo | Cantidad |
| --- | --- | --- | --- |
| archer | Blancos en vuelo | Derrota Hornet o Creamy. | 350 |
| thief | Tras la pista | Derrota líderes de cacería ★ en cualquier región. | 7 |
| mage | El examen de magia | Derrota enemigos en cualquier región. | 900 |
| novice | Vuelta al origen | Vence al jefe final de cualquier región. | 2 |

| Sello | Profesión previa | Job histórico | Entrega | Arma recibida |
| --- | --- | --- | --- | --- |
| assassin | thief | 17 | sting 5, mucus 6, antenna 3, hide 3 | katar |
| cross | assassin | 20 | claw 16, fang 9, tail 7, ore 5 | — |
| super | novice | 10 | jelly 10, fluff 8, largejelly 6, webfoot 4 | — |
| hyper | super | 20 | mucus 12, root 12, leaf 8, plume 6, ore 5 | — |
| lord | knight | 20 | iron 14, ore 4, claw 8, hide 4, shell 3 | — |
| hunter | archer | 17 | fluff 7, clover 8, wingDust 4, leaf 2 | — |
| sniper | hunter | 20 | feather 15, claw 12, plume 8, tail 5, ore 5 | — |
| bard | archer | 17 | root 5, antenna 3, wingDust 3, leaf 2 | violin |
| clown | bard | 20 | feather 14, plume 8, sand 9, hammer 5, ore 4 | — |
| dancer | archer | 17 | fluff 7, hide 4, webfoot 3, leaf 3 | whip |
| gypsy | dancer | 20 | mucus 12, tail 8, plume 6, orcMark 6, ore 4 | — |
| wizard | mage | 17 | root 6, spores 9, fungus 4, wingDust 3 | — |
| high | wizard | 20 | ore 5, mucus 14, sand 8, needle 7 | — |
| sage | mage | 17 | root 5, leaf 3, wingDust 3, mucus 6 | grimoire |
| professor | sage | 20 | sand 10, orcNail 7, hammer 6, ore 5 | — |

| Sombrerería | Cacería | Materiales de mochila y Kafra |
| --- | --- | --- |
| Gorro de Poring | Poring × 120 | largejelly 3, jelly 5, zeny 500 |
| Gorro de rana | Roda Frog × 55 | webfoot 3, shell 3, zeny 850 |
| Gorro de mapache | Smokie × 40 | leaf 3, hide 3, zeny 1100 |
| Cinta de Peco Peco | Peco Peco × 40 | plume 4, wingDust 3, zeny 1500 |
| Casco de orco | Orc Warrior × 85 | orcFang 4, orcMark 3, hammer 2, zeny 1900 |
| Bunny Band | Lunatic × 75 | feather 2, clover 8, fluff 12, zeny 600 |
| Spore Hat | Spore × 80 | spores 10, mucus 6, root 5, zeny 850 |
| Gorro de Lunatic | Lunatic × 45 | fluff 7, clover 5, zeny 650 |
| Pañuelo de bandido | Hornet × 100 | hide 3, antenna 4, zeny 1000 |
| Gato dormilón | Yoyo × 55 | leaf 5, fluff 9, zeny 1250 |
| Gorro de oso | Bigfoot × 2 | claw 7, hide 5, zeny 1400 |
| Boina de plumas | Creamy × 60 | feather 8, wingDust 5, zeny 1600 |
| Gorro de bufón | Mastering × 2 | largejelly 6, leaf 4, sand 3, zeny 2100 |
| Yelmo | Kobold × 65 | iron 10, hammer 3, zeny 2800 |
| Manzana del arquero | Orc Archer × 65 | feather 10, leaf 6, zeny 2600 |
| Diadema | Elder Willow × 2 | ore 2, wingDust 6, zeny 2800 |
| Gorro de lobo del desierto | Baby Desert Wolf × 95 | hide 8, tail 5, wormhide 4, zeny 3500 |
| Mochila de Poring | — | largejelly 4, fluff 8, zeny 1200 |

| Mejora permanente | Bonificación por rango |
| --- | --- |
| Puntería | 1 HIT |
| Daño | 0.7 % |
| Resistencia elemental | 0.7 % |
| Movimiento | 0.5 % |
| Velocidad de ataque | 0.5 % |
| Daño crítico | 1 % |
| Botín | 1.3 % |
| EXP Base y Job | 1 % |
| Recogida | 2.6 % |


## Enemigos

Probabilidades base en [catalog.js](../catalog.js). Las excepciones se detallan en [Datos](DATOS.md#de-la-baja-a-la-mochila). Factores de tramo · 1 / 0.9 / 0.79 / 0.7.

| Premio | Probabilidad base |
| --- | --- |
| soul | 5.5 % |
| iron | 0.6 % |
| ore | 0.1 % |
| phracon | 0.3 % |
| emveretarcon | 0.15 % |
| elunium | 0.1 % |
| gear | 0.11 % |
| eliteGear | 0.9 % |
| huntGear | 40 % |
| bossGear | 45 % |
| bossMisc | 6 % |
| bossSpecial | 2 % |
| card | 0.1 % |
| rareCard | 0.08 % |
| mvpCard | 0.5 % |
| misc | 2.6 % |
| special | 2.2 % |
| boost | 0.15 % |
| honey | 0.8 % |
| potion | 0.8 % |
| greenHerb | 0.2 % |
| flywing | 0.06 % |

Valores previos a spawn. Tiempos en segundos. Las recompensas son candidatas. La carta usa el ID del enemigo.

| ID | Nombre | Propiedad | Nv. | HP | Vel. | HIT / FLEE | ATK | DEF / MDEF | Intervalo / preparación / recuperación | Contacto | Hechizo o ciclo |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| picky | Picky | Fuego | 3 | 12 | 97 | 13 / 6 | 9–12 | 0 / 0 | 1.46 / 0.14 / 0.22 | Fire Attack | — |
| desert_wolf_b | Baby Desert Wolf | Fuego | 9 | 17 | 124 | 30 / 18 | 30–36 | 0 / 0 | 1.21 / 0.12 / 0.21 | Lick | — |
| muka | Muka | Tierra | 17 | 24 | 56 | 37 / 32 | 40–49 | 5 / 5 | 1.83 / 0.35 / 0.35 | Earth Attack | — |
| scorpion | Scorpion | Fuego | 24 | 23 | 105 | 56 / 48 | 80–91 | 12 / 5 | 1.17 / 0.16 / 0.25 | Poison Attack | id poison, cast 1.12, chance 0.18, range 155, cooldown 7 |
| pecopeco | Peco Peco | Fuego | 19 | 29 | 123 | 46 / 32 | 50–64 | 0 / 0 | 1.32 / 0.18 / 0.25 | Piercing Attack | charge → spray → bash |
| hode | Hode | Tierra | 26 | 30 | 65 | 75 / 52 | 86–104 | 0 / 30 | 1.76 / 0.26 / 0.33 | Earth Attack | — |
| sand_man | Sandman | Tierra | 34 | 35 | 75 | 72 / 68 | 103–126 | 10 / 15 | 1.67 / 0.29 / 0.34 | Sleep Attack | id earth, cast 1.22, chance 0.21, range 180, cooldown 6 |
| golem | Golem | Neutral | 25 | por etapa | 60 | 40 / 40 | 175–187 | 35 / 0 | 2.28 / 0.52 / 0.43 | — | stun → wall → earth |
| phreeoni | Phreeoni | Neutral | 69 | por etapa | 98 | 134 / 104 | 880–1030 | 10 / 20 | 1.11 / 0.24 / 0.25 | — | hodes → heavensDrive → leap → stun → lick |
| desert_wolf | Desert Wolf | Fuego | 27 | 270 | 151 | 83 / 54 | 112–134 | 0 / 10 | 1.02 / 0.12 / 0.18 | Fire Attack | pierce → flame → charge |
| orc_baby | Orc Baby | Tierra | 21 | 16 | 105 | 45 / 33 | 31–37 | 5 / 5 | 1.38 / 0.14 / 0.21 | — | — |
| kobold_1 | Kobold | Viento | 27 | 20 | 112 | 67 / 53 | 57–81 | 10 / 5 | 1.27 / 0.16 / 0.21 | Wind Attack | — |
| ork_warrior | Orc Warrior | Tierra | 24 | 26 | 94 | 58 / 48 | 68–82 | 10 / 5 | 1.63 / 0.29 / 0.31 | Earth Attack | — |
| orc_lady | Orc Lady | Tierra | 31 | 25 | 117 | 80 / 59 | 85–105 | 10 / 10 | 1.05 / 0.15 / 0.2 | Piercing Attack | bash → arrows → charge |
| orc_archer | Orc Archer | Tierra | 39 | 18 | 78 | 104 / 70 | 90–118 | 5 / 5 | 1.94 / 0.35 / 0.31 | — | id arrows, cast 1.05, chance 1, range 255, cooldown 5 |
| orc_zombie | Orc Zombie | Muerto viviente | 24 | 36 | 42 | 48 / 36 | 90–110 | 5 / 10 | 2.42 / 0.55 / 0.44 | Dark Attack | — |
| high_orc | High Orc | Fuego | 52 | 35 | 104 | 110 / 98 | 134–166 | 15 / 5 | 1.13 / 0.21 / 0.24 | Fire Attack | id flame, cast 1.18, chance 0.18, range 180, cooldown 6 |
| ork_hero | Orc Hero | Tierra | 77 | por etapa | 112 | 157 / 127 | 810–1110 | 25 / 20 | 1.08 / 0.21 / 0.22 | Earth Attack | charge → stun → crossfire → bash |
| orc_lord | Orc Lord | Tierra | 74 | por etapa | 118 | 149 / 129 | 930–1250 | 20 / 25 | 1.01 / 0.18 / 0.23 | Piercing Attack | quake → charge → bolt → orcs → magnum |
| kobold_leader | Kobold Leader | Viento | 45 | 285 | 128 | 110 / 88 | 160–190 | 15 / 10 | 1.02 / 0.14 / 0.23 | — | arrows → bash → spray |
| rocker | Rocker | Tierra | 9 | 21 | 63 | 23 / 18 | 24–29 | 5 / 10 | 1.86 / 0.34 / 0.3 | Earth Attack | id earth, cast 1.25, chance 0.16, range 165, cooldown 6 |
| roda_frog | Roda Frog | Agua | 5 | 19 | 49 | 15 / 10 | 11–14 | 0 / 5 | 2.02 / 0.33 / 0.4 | Water Attack | id water, cast 1.45, chance 0.12, range 154, cooldown 8 |
| creamy | Creamy | Viento | 16 | 15 | 143 | 32 / 56 | 53–64 | 0 / 30 | 1.14 / 0.13 / 0.18 | Wind Attack | — |
| vocal | Vocal | Tierra | 18 | 168 | 82 | 71 / 46 | 71–82 | 10 / 30 | 1.08 / 0.22 / 0.23 | Earth Attack | earth → spray → roots |
| smokie | Smokie | Tierra | 18 | 23 | 75 | 44 / 36 | 61–72 | 0 / 10 | 1.58 / 0.23 / 0.27 | Lick | — |
| yoyo | Yoyo | Tierra | 21 | 26 | 92 | 53 / 45 | 71–82 | 0 / 0 | 1.05 / 0.13 / 0.22 | Piercing Attack | id bash, cast 0.9, chance 0.1, range 140, cooldown 7 |
| zombie | Zombie | Muerto viviente | 15 | 36 | 33 | 30 / 23 | 67–79 | 0 / 10 | 2.61 / 0.58 / 0.6 | Dark Attack | — |
| vagabond_wolf | Vagabond Wolf | Tierra | 24 | 245 | 142 | 74 / 69 | 135–159 | 10 / 0 | 1.05 / 0.16 / 0.2 | Piercing Attack | charge → pierce → bash |
| mimic | Mimic | Neutral | 51 | 85 | 118 | 126 / 126 | 150–200 | 10 / 20 | 1.1 / 0.17 / 0.25 | — | id pierce, cast 0.75, chance 0.32, range 150, cooldown 4 |
| poring | Poring | Agua | 1 | 12 | 53 | 7 / 2 | 7–10 | 0 / 5 | 1.87 / 0.31 / 0.37 | Water Attack | — |
| fabre | Fabre | Tierra | 2 | 18 | 36 | 9 / 4 | 8–11 | 0 / 0 | 1.67 / 0.39 / 0.32 | Earth Attack | — |
| lunatic | Lunatic | Neutral | 3 | 10 | 101 | 11 / 6 | 9–12 | 0 / 20 | 1.46 / 0.13 / 0.19 | — | — |
| spore | Spore | Agua | 16 | 14 | 47 | 35 / 28 | 24–48 | 0 / 5 | 1.87 / 0.35 / 0.4 | Sleep Attack | — |
| wilow | Willow | Tierra | 4 | 15 | 66 | 13 / 8 | 9–12 | 5 / 15 | 1.67 / 0.28 / 0.31 | Earth Attack | id ghost, cast 1.14, chance 0.47, range 252, cooldown 6 |
| poporing | Poporing | Veneno | 14 | 13 | 77 | 33 / 28 | 59–72 | 0 / 10 | 1.67 / 0.22 / 0.29 | Poison Attack | id poison, cast 1.18, chance 0.2, range 145, cooldown 5 |
| hornet | Hornet | Viento | 8 | 18 | 139 | 25 / 28 | 22–27 | 5 / 5 | 1.29 / 0.1 / 0.14 | Piercing Attack | id pierce, cast 0.68, chance 0.11, range 125, cooldown 6 |
| wolf | Wolf | Tierra | 25 | 24 | 126 | 57 / 45 | 37–46 | 0 / 0 | 1.05 / 0.15 / 0.16 | Provocation | id earth, cast 0.82, chance 0.09, range 108, cooldown 6 |
| toad | Toad | Agua | 10 | por etapa | 68 | 26 / 18 | 24–32 | 3 / 10 | 1.35 / 0.32 / 0.36 | — | toxicBanks → frogLeap → tongue → ripples → splash |
| dragon_fly | Dragon Fly | Viento | 12 | por etapa | 120 | 40 / 44 | 32–44 | 0 / 20 | 1.22 / 0.18 / 0.29 | — | swarmLines → dive → gust → windFan → gale → buzz |
| deviling | Deviling | Sombra | 22 | por etapa | 88 | 74 / 56 | 115–170 | 8 / 45 | 1.23 / 0.27 / 0.31 | — | darkBanks → spiral → hex → eclipseRing → shadowBolt |
| choco | Choco | Fuego | 19 | por etapa | 103 | 51 / 43 | 67–96 | 0 / 10 | 1.34 / 0.22 / 0.31 | — | stone → snare → barrage |
| savage | Savage | Tierra | 22 | por etapa | 93 | 47 / 37 | 110–145 | 14 / 4 | 1.48 / 0.33 / 0.36 | — | rush → tusk → stomp → returnRush → tremor |
| cat_o_nine_tail | Cat o' Nine Tails | Fuego | 27 | por etapa | 115 | 69 / 59 | 145–190 | 6 / 18 | 1.17 / 0.21 / 0.28 | — | ambush → fanSlash → mirage → blink |
| mastering | Mastering | Agua | 2 | por etapa | 73 | 19 / 4 | 18–24 | 0 / 10 | 1.07 / 0.32 / 0.37 | — | court → feast → feastJump → bounce → rebound → ripples |
| eclipse | Eclipse | Neutral | 6 | por etapa | 125 | 17 / 42 | 20–26 | 0 / 40 | 1.46 / 0.13 / 0.2 | Lick | zigHop → interceptHop → nip → blink |
| angeling | Angeling | Sagrado | 20 | por etapa | 91 | 88 / 70 | 120–195 | 0 / 70 | 1.07 / 0.24 / 0.25 | — | halo → holyCross → grace → judgment |
| king | King Poring | Agua | 35 | por etapa | 78 | 85 / 85 | 189–243 | 20 / 20 | 1.63 / 0.35 / 0.3 | — | bounce → royalWave → court → jellyFan → pincer → feast → feastJump → rebound → royalSlam → sticky |
| poison_spore | Poison Spore | Veneno | 19 | por etapa | 64 | 43 / 38 | 89–101 | 0 / 0 | 1.67 / 0.29 / 0.38 | Poison Attack | mist → poison → puff → sporeTrail |
| elder_wilow | Elder Willow | Fuego | 20 | por etapa | 56 | 58 / 40 | 58–70 | 10 / 30 | 1.37 / 0.34 / 0.33 | — | bolt → roots → embers → fireRain |
| bigfoot | Bigfoot | Tierra | 25 | por etapa | 80 | 45 / 50 | 198–220 | 10 / 0 | 1.26 / 0.38 / 0.28 | Earth Attack | hammer → sweep → fissure → aftershock → tremor |
| eddga | Eddga | Fuego | 65 | por etapa | 109 | 155 / 135 | 1215–1565 | 15 / 15 | 1.34 / 0.21 / 0.28 | Bleeding | claw → bottle → hunt → fireball → backhand → hammer → magnumWave → wildfire |

| ID | Base / Job | Material | Exclusivo | Recuperación | Equipo | Carta +0 | Posición | Mejora | Efectos |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| picky | 6 / 4 | feather | — | — | coat, sandals, glove | STR +1 · daño físico +2 % | Armadura | +1 % por nivel | stats {"str":1}, attack 2 |
| desert_wolf_b | 8 / 5 | fluff | — | — | boots, leather | INT +2 | Cabeza | +1 % por nivel | stats {"int":2} |
| muka | 9 / 5 | root | needle | honey | wand, gladius, katar, arcwand, shoes | HP +18 · VIT +1 | Calzado | +1 % por nivel | hp 18, stats {"vit":1} |
| scorpion | 12 / 8 | sting | tail | — | stiletto, crossbow, staff, assassindagger, whip | Concede Envenom 1 | Arma | +0,2 % de daño físico cada 10 niveles | skill tf_invenom |
| pecopeco | 13 / 8 | feather | plume | — | lance, stiletto, crossbow, composite | HP +25 | Armadura | +1 % por nivel | hp 25 |
| hode | 14 / 9 | mucus | wormhide | — | muffler, buckler, angeldagger | VIT +2 · SP +5 | Capa | +1 % por nivel | stats {"vit":2}, sp 5 |
| sand_man | 16 / 9 | iron | sand | — | staff, muffler, katar, skullstaff, earring | INT +2 · SP +8 | Arma o Armadura | +1 % por nivel | stats {"int":2}, sp 8 |
| golem | 265 / 185 | iron | — | — | guard, mail, survivalrod, orcbow, mirror, fullplate, buckler | VIT +3 · HP +16 | Escudo | +1 % por nivel | stats {"vit":3}, hp 16 |
| phreeoni | 760 / 410 | ore | — | — | survivalrod, firekatar, excalibur, gakkung, gladius, criticalring, goldring, rosewhip | DEX +6 · crítico +3 % | Arma | +1 % por nivel | stats {"dex":6}, crit 3 |
| desert_wolf | 260 / 185 | claw | — | — | firekatar, gladius, gakkung, katana, staff, assassindagger, claymore | Daño físico +7 % · STR +1 | Arma o Armadura | +1 % por nivel | attack 7, stats {"str":1} |
| orc_baby | 8 / 5 | fluff | — | potion | boots, leather | Esquiva perfecta +3 % · HP +10 | Capa | +1 % por nivel | dodge 3, hp 10 |
| kobold_1 | 10 / 6 | claw | hammer | — | clip, stiletto, boots, criticalring, brooch | Crítico +4 % · STR +1 | Accesorio | +1 % por nivel | crit 4, stats {"str":1} |
| ork_warrior | 13 / 8 | iron | orcFang | — | katana, claymore, buckler | STR +2 · VIT +1 | Escudo | +1 % por nivel | stats {"str":2,"vit":1} |
| orc_lady | 14 / 9 | clover | — | — | gakkung, muffler, clip, silkrobe, rosewhip | Daño físico +5 % · AGI +1 | Arma | +1 % por nivel | attack 5, stats {"agi":1} |
| orc_archer | 12 / 9 | feather | — | — | orcbow, elvenbow, glove | DEX +3 | Cabeza | +1 % por nivel | stats {"dex":3} |
| orc_zombie | 15 / 9 | spores | orcNail | — | guard, skullstaff, rosary | Concede Detoxify | Escudo | +2 HP cada 10 niveles | skill detox |
| high_orc | 18 / 12 | iron | orcMark | — | mail, orcbow, lance, gakkung, fullplate, saber | Concede Magnum Break 1 | Arma | +0,2 % de daño físico cada 10 niveles | skill sm_magnum |
| ork_hero | 340 / 220 | ore | — | — | excalibur, angelguard, survivalrod, orcbow, firekatar, claymore, goldring | VIT +4 · esquiva perfecta +3 % | Cabeza | +1 % por nivel | stats {"vit":4}, dodge 3 |
| orc_lord | 900 / 475 | ore | — | — | lance, firekatar, excalibur, survivalrod, orcbow, gladius, fullplate, saber, muffler, criticalring, boots | STR +3 · daño físico +9 % | Arma | +1 % por nivel | stats {"str":3}, attack 9 |
| kobold_leader | 290 / 186 | claw | — | — | katar, staff, lance, gakkung, criticalring, assassindagger, mirror | Crítico +5 % · con Kobold, FLEE +18 | Arma o Armadura | +1 % por nivel | pair kobold_1, crit 5 |
| rocker | 8 / 5 | clover | antenna | — | stiletto, composite, glove, violin | DEX +1 · daño físico +2 % | Armadura | +1 % por nivel | stats {"dex":1}, attack 2 |
| roda_frog | 6 / 5 | mucus | webfoot | — | guard, tidal, sandals | HP +15 · SP +5 | Arma o Armadura | +1 % por nivel | hp 15, sp 5 |
| creamy | 11 / 7 | feather | wingDust | — | muffler, tidal, clip, stiletto, earring | AGI +2 | Arma o Armadura | +1 % por nivel | stats {"agi":2} |
| vocal | 110 / 88 | clover | — | — | katar, boots, katana, crossbow, staff, harp | VIT +2 · con Rocker, FLEE +18 | Cabeza | +1 % por nivel | stats {"vit":2}, pair rocker |
| smokie | 10 / 6 | fluff | leaf | — | stiletto, brooch | Concede Hiding 1 para evadir golpes | Accesorio | +0,1 % de esquiva cada 10 niveles | skill tf_hiding |
| yoyo | 13 / 8 | claw | — | — | boots, katar, muffler, goldring, whip | AGI +1 · esquiva perfecta +4 % | Accesorio | +1 % por nivel | stats {"agi":1}, dodge 4 |
| zombie | 12 / 7 | spores | fang | — | mail, firekatar, lance, rosary, skullstaff | HP +14 | Armadura | +1 % por nivel | hp 14 |
| vagabond_wolf | 247 / 176 | claw | — | — | firekatar, gakkung, survivalrod, lance, gladius, elvenbow, leather | Daño físico +5 % · crítico +3 % | Arma | +1 % por nivel | attack 5, crit 3 |
| mimic | 45 / 35 | feather | — | — | clip, guard, gladius, boots, criticalring, poringpack, harp | 0,4 % base por baja de encontrar una caja de materiales | Accesorio | +1 % por nivel | — |
| poring | 2 / 1 | jelly | largejelly | potion | coat, guard, clip, angelguard, sandals, poringpack | LUK +2 · esquiva perfecta +1 % | Arma o Armadura | +1 % por nivel | stats {"luck":2}, dodge 1 |
| fabre | 3 / 2 | fluff | shell | — | blade, katana, boots, gladius, hood, saber | VIT +1 · HP +12 | Arma o Armadura | +1 % por nivel | stats {"vit":1}, hp 12 |
| lunatic | 6 / 2 | clover | — | potion | robe, muffler, wand, dagger, leather | LUK +1 · crítico y esquiva perfecta +1 % | Accesorio | +1 % por nivel | stats {"luck":1}, crit 1, dodge 1 |
| hornet | 9 / 6 | sting | — | honey | bow, crossbow, glove | STR +1 · daño físico +3 % | Arma o Armadura | +1 % por nivel | stats {"str":1}, attack 3 |
| wilow | 5 / 4 | root | — | — | rod, wand, staff, earring, arcwand | SP +12 | Cabeza | +1 % por nivel | sp 12 |
| spore | 7 / 5 | spores | fungus | — | robe, clip, boots, shoes, silkrobe | VIT +2 | Calzado | +1 % por nivel | stats {"vit":2} |
| poporing | 8 / 4 | mucus | — | potion | mail, muffler, guard, brooch | Activa Detoxify ante veneno o lentitud | Calzado | +2 HP cada 10 niveles | skill detox |
| wolf | 12 / 7 | claw | hide | — | coat, katana, gakkung, leather, saber | Daño físico +8 % · crítico +1 % | Arma | +1 % por nivel | attack 8, crit 1 |
| toad | 30 / 10 | webfoot | — | potion | mail, angelguard, gladius, poringpack | HP +18 | Capa | +1 % por nivel | hp 18 |
| dragon_fly | 60 / 55 | sting | — | honey | bow, crossbow, composite | AGI +2 | Calzado | +1 % por nivel | stats {"agi":2} |
| deviling | 163 / 144 | feather | — | — | rod, angelguard, staff, angeldagger | INT +2 · SP +8 | Capa | +1 % por nivel | stats {"int":2}, sp 8 |
| choco | 95 / 75 | claw | — | — | bow, gakkung, orcbow, silkrobe | DEX +2 | Accesorio | +1 % por nivel | stats {"dex":2} |
| savage | 150 / 101 | hide | — | — | mail, grimoire, survivalrod, staff, arcwand | VIT +2 | Armadura | +1 % por nivel | stats {"vit":2} |
| cat_o_nine_tail | 240 / 155 | claw | — | honey | blade, lance, boots, tidal, mirror | Crítico +3 | Accesorio | +1 % por nivel | crit 3 |
| mastering | 30 / 10 | jelly | — | potion | mail, angelguard, gladius, poringpack | LUK +1 · con Poring, FLEE +18 | Capa | +1 % por nivel | stats {"luck":1}, pair poring |
| eclipse | 60 / 55 | feather | — | potion | bow, crossbow, composite | VIT +1 · con Lunatic, FLEE +18 | Capa | +1 % por nivel | stats {"vit":1}, pair lunatic |
| angeling | 163 / 144 | feather | — | — | rod, angelguard, staff, angeldagger | Daño mágico recibido −25 % | Armadura | +1 % por nivel | — |
| king | 420 / 220 | jelly | — | — | blade, excalibur, katana, gakkung, criticalring | Corte real · +12 % de daño contra jefes | Arma | +1 % por nivel | — |
| poison_spore | 95 / 75 | spores | — | — | bow, gakkung, orcbow, silkrobe | Concede Envenom 1 · si ya lo tienes, +1 rango | Armadura | +0,2 % de daño físico cada 10 niveles | skill tf_invenom |
| elder_wilow | 150 / 101 | root | — | — | mail, grimoire, survivalrod, staff, arcwand | INT +2 | Arma o Armadura | +1 % por nivel | stats {"int":2} |
| bigfoot | 240 / 155 | claw | — | honey | blade, lance, boots, tidal, mirror | −30 % de daño de insectos | Escudo | +1 % por nivel | — |
| eddga | 650 / 350 | claw | — | honey | rod, excalibur, orcbow, survivalrod, lance, elvenbow, shoes | Endure permanente · inmune a ralentización · HP −20 % | Calzado | +1 HP cada 10 niveles | — |


## Fichas de referencia de RO

Cada ID enlaza a RateMyServer Pre-Renewal salvo King Poring (Renewal). Los valores jugables están en [Enemigos](#enemigos). Las habilidades y el botín son ejemplos de referencia. Un asterisco marca un objeto sin icono vinculado en este catálogo.

Afinidades originales en % contra Neutral, Agua, Tierra, Fuego, Viento, Veneno, Sagrado, Sombra, Fantasma y Muerto viviente, en ese orden. El combate adapta los grados altos y mantiene Agua para King Poring.

| ID RO | Especie | Nv. | HP | STR AGI VIT INT DEX LUK | ATQ | DEF / MDEF | Alcance | Raza / tamaño | Propiedad | Afinidades | Habilidades | Botín |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [1049](https://ratemyserver.net/index.php?mob_id=1049&page=mob_db) | Picky | 3 | 80 | 1 3 3 5 10 30 | 9–12 | 0 / 0 | 1 | Brute / Small | Fuego 1 | 100 150 50 25 100 125 100 100 100 100 | Fire Attribute Attack | Red Herb&#42;, Milk&#42;, Yellow Gemstone&#42; |
| [1107](https://ratemyserver.net/index.php?mob_id=1107&page=mob_db) | Baby Desert Wolf | 9 | 164 | 1 9 9 5 21 40 | 30–36 | 0 / 0 | 1 | Brute / Small | Fuego 1 | 100 150 50 25 100 125 100 100 100 100 | Fire Attribute Attack | Meat&#42;, Orange&#42;, Animal Skin (hide) |
| [1055](https://ratemyserver.net/index.php?mob_id=1055&page=mob_db) | Muka | 17 | 610 | 15 15 30 5 20 10 | 40–49 | 5 / 5 | 1 | Plant / Large | Tierra 1 | 100 100 100 150 50 125 100 100 100 100 | Earth Attribute Attack, Piercing Attack, Splash attack | Red Herb&#42;, Green Herb&#42;, Empty Bottle&#42; |
| [1001](https://ratemyserver.net/index.php?mob_id=1001&page=mob_db) | Scorpion | 24 | 1109 | 1 24 24 5 52 5 | 80–135 | 30 / 0 | 1 | Insect / Small | Fuego 1 | 100 150 50 25 100 125 100 100 100 100 | Fire Attribute Attack, Poison Attack | Yellow Herb&#42;, Rusty Iron&#42;, Rough Elunium&#42; |
| [1019](https://ratemyserver.net/index.php?mob_id=1019&page=mob_db) | Peco Peco | 19 | 531 | 1 13 13 25 27 9 | 50–64 | 0 / 0 | 1 | Brute / Large | Fuego 1 | 100 150 50 25 100 125 100 100 100 100 | Fire Attribute Attack, Provocation, Sonic Blow | Red Herb&#42;, Yellow Herb&#42;, Orange&#42; |
| [1127](https://ratemyserver.net/index.php?mob_id=1127&page=mob_db) | Hode | 26 | 2282 | 1 26 42 5 49 40 | 146–177 | 0 / 30 | 1 | Brute / Medium | Tierra 2 | 100 100 50 175 25 125 100 100 75 75 | Cloaking, Earth Attribute Attack | Fatty Chubby Earthworm&#42;, Rough Elunium&#42;, Sticky Mucus (mucus) |
| [1165](https://ratemyserver.net/index.php?mob_id=1165&page=mob_db) | Sandman | 34 | 3413 | 24 34 58 38 60 5 | 180–205 | 10 / 25 | 1 | Formless / Medium | Tierra 3 | 100 100 0 200 0 100 100 100 50 50 | Cloaking, Earth Attribute Attack, Sprinkle Sand | Rough Elunium&#42;, Great Nature&#42;, Star Dust&#42; |
| [1040](https://ratemyserver.net/index.php?mob_id=1040&page=mob_db) | Golem | 25 | 3900 | 1 15 25 0 15 0 | 175–187 | 40 / 0 | 1 | Formless / Large | Neutral 3 | 100 100 100 100 100 100 100 100 0 100 | Auto Guard, Stun Attack | Yellow Gemstone&#42;, Rough Elunium&#42;, Zargon&#42; |
| [1159](https://ratemyserver.net/index.php?mob_id=1159&page=mob_db) | Phreeoni | 69 | 188000 | 1 85 78 35 130 60 | 880–1530 | 10 / 20 | 1 | Brute / Large | Neutral 3 | 100 100 100 100 100 100 100 100 0 100 | Break helm, Guided Attack, Heal | Elunium (elunium), Ant Jaw&#42;, Tongue&#42; |
| [1106](https://ratemyserver.net/index.php?mob_id=1106&page=mob_db) | Desert Wolf | 27 | 1716 | 56 27 45 15 56 10 | 169–208 | 0 / 10 | 1 | Brute / Medium | Fuego 1 | 100 150 50 25 100 125 100 100 100 100 | Fire Attribute Attack, Sprinkle Sand | Meat&#42;, Rough Oridecon&#42;, Wolf Claw (claw) |
| [1686](https://ratemyserver.net/index.php?mob_id=1686&page=mob_db) | Orc Baby | 21 | 912 | 30 15 10 18 35 2 | 135–270 | 10 / 10 | 1 | Demi-Human / Small | Tierra 1 | 100 100 100 150 50 125 100 100 100 100 | Bash | Milk&#42;, Orc Helm (orchelm), Large Jellopy (largejelly) |
| [1133](https://ratemyserver.net/index.php?mob_id=1133&page=mob_db) | Kobold | 36 | 3893 | 1 90 36 30 52 20 | 265–318 | 15 / 10 | 1 | Demi-Human / Medium | Viento 2 | 100 25 175 100 0 125 100 100 75 75 | Wind Attribute Attack | Rough Elunium&#42;, Zargon&#42;, Steel&#42; |
| [1023](https://ratemyserver.net/index.php?mob_id=1023&page=mob_db) | Orc Warrior | 24 | 1400 | 1 24 48 25 34 10 | 104–126 | 10 / 5 | 1 | Demi-Human / Medium | Tierra 1 | 100 100 100 150 50 125 100 100 100 100 | Earth Attribute Attack, Smoking | Rough Oridecon&#42;, Orcish Voucher (orcMark), Iron (iron) |
| [1273](https://ratemyserver.net/index.php?mob_id=1273&page=mob_db) | Orc Lady | 31 | 2000 | 35 42 25 15 69 55 | 135–170 | 10 / 10 | 1 | Demi-Human / Medium | Tierra 2 | 100 100 50 175 25 125 100 100 75 75 | Earth Attribute Attack, Increase Agility | Iron (iron), Wedding Veil&#42;, Wedding Dress&#42; |
| [1189](https://ratemyserver.net/index.php?mob_id=1189&page=mob_db) | Orc Archer | 49 | 7440 | 1 44 25 20 125 20 | 310–390 | 10 / 5 | 9 | Demi-Human / Medium | Tierra 1 | 100 100 100 150 50 125 100 100 100 100 | Ankle Snare, Arrow Shower, Earth Attribute Attack | Red Herb&#42;, White Herb&#42;, Fang&#42; |
| [1153](https://ratemyserver.net/index.php?mob_id=1153&page=mob_db) | Orc Zombie | 24 | 1568 | 1 12 24 0 24 5 | 151–184 | 5 / 10 | 1 | Undead / Medium | Muerto viviente 1 | 100 100 100 125 100 -25 150 -25 100 0 | Defense disregard attack, Undead Element Attack | Emperium&#42;, Sticky Mucus (mucus), Orc Claw (orcNail) |
| [1213](https://ratemyserver.net/index.php?mob_id=1213&page=mob_db) | High Orc | 52 | 6890 | 55 46 55 35 82 40 | 428–533 | 15 / 5 | 1 | Demi-Human / Large | Fuego 2 | 100 175 25 0 100 125 100 100 75 75 | Fire Attribute Attack, Shield Charge, Smoking | Yellow Herb&#42;, Rough Oridecon&#42;, Zargon&#42; |
| [1087](https://ratemyserver.net/index.php?mob_id=1087&page=mob_db) | Orc Hero | 77 | 585700 | 1 91 30 70 105 90 | 2257–2542 | 40 / 45 | 1 | Demi-Human / Large | Tierra 2 | 100 100 50 175 25 125 100 100 75 75 | Break armor, Decrease Agility, Earth Attribute Attack | Heroic Emblem&#42;, Elunium (elunium), Orcish Sword&#42; |
| [1190](https://ratemyserver.net/index.php?mob_id=1190&page=mob_db) | Orc Lord | 74 | 783000 | 85 82 30 70 110 85 | 3700–4150 | 40 / 5 | 1 | Demi-Human / Large | Tierra 4 | 100 100 -25 200 0 75 75 75 25 25 | Break shield, Cold Bolt, Earth Attribute Attack | Old Purple Box&#42;, Elunium (elunium), Bloody Axe&#42; |
| [1296](https://ratemyserver.net/index.php?mob_id=1296&page=mob_db) | Kobold Leader | 65 | 18313 | 5 90 36 30 77 59 | 649–958 | 37 / 37 | 1 | Demi-Human / Medium | Viento 2 | 100 25 175 100 0 125 100 100 75 75 | Adrenaline Rush, Shield Charge, Teleportation | Panacea&#42;, Royal Jelly&#42;, Zargon&#42; |
| [1052](https://ratemyserver.net/index.php?mob_id=1052&page=mob_db) | Rocker | 9 | 198 | 1 9 18 10 14 15 | 24–29 | 5 / 10 | 1 | Insect / Medium | Tierra 1 | 100 100 100 150 50 125 100 100 100 100 | Earth Attribute Attack | Hinalle Leaflet&#42;, Hinalle&#42;, Rocker Doll&#42; |
| [1012](https://ratemyserver.net/index.php?mob_id=1012&page=mob_db) | Roda Frog | 5 | 133 | 1 5 5 5 10 5 | 11–14 | 0 / 5 | 1 | Fish / Medium | Agua 1 | 100 25 100 50 175 100 100 100 100 100 | Water Attribute Attack | Green Herb&#42;, Empty Bottle&#42;, Emerald&#42; |
| [1018](https://ratemyserver.net/index.php?mob_id=1018&page=mob_db) | Creamy | 16 | 595 | 1 40 16 15 16 55 | 53–64 | 0 / 30 | 1 | Insect / Small | Viento 1 | 100 50 150 100 25 125 100 100 100 100 | Sleep attack, Teleportation, Wind Attribute Attack | Honey&#42;, Butterfly Wing&#42;, Level 3 Lightening Bolt&#42; |
| [1088](https://ratemyserver.net/index.php?mob_id=1088&page=mob_db) | Vocal | 18 | 3016 | 77 28 26 30 53 40 | 71–82 | 10 / 30 | 1 | Insect / Medium | Tierra 1 | 100 100 100 150 50 125 100 100 100 100 | Earth Attribute Attack, Multi-stage Attack, Silence Attack | Concentration Potion&#42;, Emerald&#42;, Rocker Doll&#42; |
| [1056](https://ratemyserver.net/index.php?mob_id=1056&page=mob_db) | Smokie | 18 | 641 | 1 18 36 25 26 35 | 61–72 | 0 / 10 | 1 | Brute / Small | Tierra 1 | 100 100 100 150 50 125 100 100 100 100 | Earth Attribute Attack, Heal, Hiding | Potato&#42;, Zircon&#42;, Raccoon Doll&#42; |
| [1057](https://ratemyserver.net/index.php?mob_id=1057&page=mob_db) | Yoyo | 21 | 879 | 1 24 30 35 32 55 | 71–82 | 0 / 0 | 1 | Brute / Small | Tierra 1 | 100 100 100 150 50 125 100 100 100 100 | Potion Pitcher, Earth Attribute Attack, Provocation | Yellow Herb&#42;, Banana&#42;, Strawberry&#42; |
| [1015](https://ratemyserver.net/index.php?mob_id=1015&page=mob_db) | Zombie | 15 | 534 | 1 8 7 0 15 0 | 67–79 | 0 / 10 | 1 | Undead / Medium | Muerto viviente 1 | 100 100 100 125 100 -25 150 -25 100 0 | Poison Attack, Undead Element Attack | Cursed Ruby&#42;, Opal&#42;, Sticky Mucus (mucus) |
| [1092](https://ratemyserver.net/index.php?mob_id=1092&page=mob_db) | Vagabond Wolf | 24 | 12240 | 57 45 48 20 50 65 | 135–159 | 10 / 0 | 1 | Brute / Medium | Tierra 1 | 100 100 100 150 50 125 100 100 100 100 | Earth Attribute Attack, Multi-stage Attack, Teleportation | Monster Juice&#42;, Sardonyx&#42;, Topaz&#42; |
| [1191](https://ratemyserver.net/index.php?mob_id=1191&page=mob_db) | Mimic | 51 | 6120 | 44 121 1 60 75 110 | 150–900 | 10 / 40 | 1 | Formless / Medium | Neutral 3 | 100 100 100 100 100 100 100 100 0 100 | Auto Guard, Sucking Blood | Old Blue Box&#42;, Magnifier&#42;, Old Purple Box&#42; |
| [1002](https://ratemyserver.net/index.php?mob_id=1002&page=mob_db) | Poring | 1 | 50 | 1 1 1 0 6 30 | 7–10 | 0 / 5 | 1 | Plant / Medium | Agua 1 | 100 25 100 50 175 100 100 100 100 100 | Water Attribute Attack | Apple&#42;, Apple&#42;, Unripe Apple&#42; |
| [1007](https://ratemyserver.net/index.php?mob_id=1007&page=mob_db) | Fabre | 2 | 63 | 1 2 4 0 7 5 | 8–11 | 0 / 0 | 1 | Insect / Small | Tierra 1 | 100 100 100 150 50 125 100 100 100 100 | Earth Attribute Attack, Metamorphosis | Green Herb&#42;, Clover (clover), Emerald&#42; |
| [1063](https://ratemyserver.net/index.php?mob_id=1063&page=mob_db) | Lunatic | 3 | 60 | 1 3 3 10 8 60 | 9–12 | 0 / 20 | 1 | Brute / Small | Neutral 3 | 100 100 100 100 100 100 100 100 0 100 | — | Red Herb&#42;, Apple&#42;, Carrot&#42; |
| [1014](https://ratemyserver.net/index.php?mob_id=1014&page=mob_db) | Spore | 16 | 510 | 1 12 12 5 19 8 | 24–48 | 0 / 5 | 1 | Plant / Medium | Agua 1 | 100 25 100 50 175 100 100 100 100 100 | Provocation, Sleep attack, Water Attribute Attack | Red Herb&#42;, Blue Herb&#42;, Strawberry&#42; |
| [1010](https://ratemyserver.net/index.php?mob_id=1010&page=mob_db) | Willow | 4 | 95 | 1 4 8 30 9 10 | 9–12 | 5 / 15 | 1 | Plant / Medium | Tierra 1 | 100 100 100 150 50 125 100 100 100 100 | Earth Attribute Attack, Ghost Attribute Attack | Potato&#42;, Tree Root (root), Resin&#42; |
| [1031](https://ratemyserver.net/index.php?mob_id=1031&page=mob_db) | Poporing | 14 | 344 | 1 14 14 0 19 15 | 59–72 | 0 / 10 | 1 | Plant / Medium | Veneno 1 | 100 100 100 100 100 0 100 50 100 50 | Poison Attack, Poison Attribute Attack | Green Herb&#42;, Apple&#42;, Apple&#42; |
| [1004](https://ratemyserver.net/index.php?mob_id=1004&page=mob_db) | Hornet | 8 | 169 | 6 20 8 10 17 5 | 22–27 | 5 / 5 | 1 | Insect / Small | Viento 1 | 100 50 150 100 25 125 100 100 100 100 | Piercing Attack, Wind Attribute Attack | Green Herb&#42;, Honey&#42;, Jellopy (jelly) |
| [1013](https://ratemyserver.net/index.php?mob_id=1013&page=mob_db) | Wolf | 25 | 919 | 1 20 28 15 32 20 | 37–46 | 0 / 0 | 1 | Brute / Medium | Tierra 1 | 100 100 100 150 50 125 100 100 100 100 | Earth Attribute Attack, Provocation | Meat&#42;, Monster's Feed&#42;, Strawberry&#42; |
| [1089](https://ratemyserver.net/index.php?mob_id=1089&page=mob_db) | Toad | 10 | 5065 | 1 5 10 10 10 25 | 26–32 | 0 / 0 | 1 | Fish / Medium | Agua 1 | 100 25 100 50 175 100 100 100 100 100 | Teleportation, Water Attribute Attack | Honey&#42;, Zircon&#42;, Glass Bead&#42; |
| [1091](https://ratemyserver.net/index.php?mob_id=1091&page=mob_db) | Dragon Fly | 8 | 2400 | 1 20 8 15 17 5 | 22–27 | 40 / 0 | 1 | Insect / Small | Viento 1 | 100 50 150 100 25 125 100 100 100 100 | Silence Attack, Teleportation, Wind Attribute Attack | Red Herb&#42;, Grape Juice&#42;, Rusty Iron&#42; |
| [1582](https://ratemyserver.net/index.php?mob_id=1582&page=mob_db) | Deviling | 31 | 64500 | 30 50 20 75 77 200 | 135–270 | 5 / 70 | 1 | Demon / Medium | Sombra 4 | 100 25 25 25 25 -25 200 -100 0 0 | Decrease Agility, Shadow Attribute Attack, Soul Strike of Darkness | Apple&#42;, Level 3 Soul Strike&#42;, Zargon&#42; |
| [1214](https://ratemyserver.net/index.php?mob_id=1214&page=mob_db) | Choco | 43 | 4278 | 65 68 55 45 65 25 | 315–402 | 5 / 5 | 1 | Brute / Small | Fuego 1 | 100 150 50 25 100 125 100 100 100 100 | Potion Pitcher, Fire Attribute Attack, Provoke | Banana&#42;, Banana Juice&#42;, Yggdrasil Berry&#42; |
| [1166](https://ratemyserver.net/index.php?mob_id=1166&page=mob_db) | Savage | 26 | 2092 | 1 26 54 10 37 15 | 120–150 | 10 / 5 | 1 | Brute / Large | Tierra 2 | 100 100 50 175 25 125 100 100 75 75 | Earth Attribute Attack, Increase Agility | Grape&#42;, Royal Jelly&#42;, Anodyne&#42; |
| [1307](https://ratemyserver.net/index.php?mob_id=1307&page=mob_db) | Cat o' Nine Tails | 76 | 64512 | 55 75 55 82 86 120 | 1112–1275 | 61 / 55 | 1 | Demon / Medium | Fuego 3 | 100 200 0 -25 100 100 100 100 50 50 | Guided Attack, Mammonite, Teleportation | Old Purple Box&#42;, Silver Knife of Chastity&#42;, Gold&#42; |
| [1090](https://ratemyserver.net/index.php?mob_id=1090&page=mob_db) | Mastering | 2 | 2415 | 1 2 2 0 17 60 | 18–24 | 0 / 10 | 1 | Plant / Medium | Agua 1 | 100 25 100 50 175 100 100 100 100 100 | Teleportation, Water Attribute Attack | Apple&#42;, Apple&#42;, Apple Juice&#42; |
| [1093](https://ratemyserver.net/index.php?mob_id=1093&page=mob_db) | Eclipse | 6 | 1800 | 1 36 6 0 11 80 | 20–26 | 0 / 40 | 1 | Brute / Medium | Neutral 3 | 100 100 100 100 100 100 100 100 0 100 | Lick, Teleportation | Red Herb&#42;, Rainbow Carrot&#42;, Four Leaf Clover&#42; |
| [1096](https://ratemyserver.net/index.php?mob_id=1096&page=mob_db) | Angeling | 20 | 55000 | 1 50 20 75 68 200 | 120–195 | 0 / 70 | 1 | Angel / Medium | Sagrado 4 | 100 0 0 0 0 0 -100 200 0 175 | Reverse Orcish, Heal, Holy Attribute Attack | White Herb&#42;, Apple&#42;, Yggdrasil Leaf&#42; |
| [3810](https://ratemyserver.net/index.php?mob_id=3810&page=re_mob_db) | King Poring | 35 | 140000 | 50 50 50 50 50 50 | 189–243 | 20 / 20 | 2 | Formless / Large | Neutral 2 | 100 100 100 100 100 100 100 100 70 100 | Bash, Decrease Agility, Double Strafe | Yellow Herb&#42;, White Herb&#42;, Blue Herb&#42; |
| [1077](https://ratemyserver.net/index.php?mob_id=1077&page=mob_db) | Poison Spore | 19 | 665 | 1 19 25 0 24 0 | 89–101 | 0 / 0 | 1 | Plant / Medium | Veneno 1 | 100 100 100 100 100 0 100 50 100 50 | Poison Attack, Poison Attribute Attack | Blue Herb&#42;, Green Herb&#42;, Zargon&#42; |
| [1033](https://ratemyserver.net/index.php?mob_id=1033&page=mob_db) | Elder Willow | 20 | 693 | 1 20 25 35 38 30 | 58–70 | 10 / 30 | 1 | Plant / Medium | Fuego 2 | 100 175 25 0 100 125 100 100 75 75 | Fire Attribute Attack, Fire Bolt | Dead Branch&#42;, Level 3 Fire Bolt&#42;, Rough Elunium&#42; |
| [1060](https://ratemyserver.net/index.php?mob_id=1060&page=mob_db) | Bigfoot | 25 | 1619 | 1 25 55 15 20 25 | 198–220 | 10 / 0 | 1 | Brute / Large | Tierra 1 | 100 100 100 150 50 125 100 100 100 100 | Earth Attribute Attack, Endure, Stun Attack | Potato&#42;, Honey&#42;, Puppet&#42; |
| [1115](https://ratemyserver.net/index.php?mob_id=1115&page=mob_db) | Eddga | 65 | 152000 | 78 70 85 66 90 85 | 1215–1565 | 15 / 15 | 1 | Brute / Large | Fuego 1 | 100 150 50 25 100 125 100 100 100 100 | Bleeding, Demonstration, Endure | Honey&#42;, Elunium (elunium), Tiger's Footskin&#42; |


## Jefes del piloto

| Especie | Movimiento | Fase I | Fase II | Fase III | Escolta |
| --- | --- | --- | --- | --- | --- |
| mastering | hop | court + feast + feastJump → bounce | court + feast + feastJump → bounce + rebound → ripples | — | poring |
| toad | hop | toxicBanks + frogLeap → tongue | toxicBanks + frogLeap + ripples → splash | — | roda_frog |
| eclipse | zigzag | zigHop + zigHop + interceptHop → nip | zigHop + zigHop + interceptHop → blink + nip | — | lunatic |
| dragon_fly | orbit | swarmLines + dive → gust | swarmLines + dive → windFan → gale → buzz | — | hornet |
| angeling | orbit | halo + holyCross → grace → judgment | halo + holyCross → judgment → grace | — | poring |
| deviling | flank | darkBanks + spiral → hex | darkBanks + spiral → eclipseRing → shadowBolt | — | poporing |
| king | hop | bounce + royalWave → court → jellyFan | pincer + feast + feastJump → jellyFan | bounce + rebound + royalSlam → royalWave + royalWave → sticky | poring |
| poison_spore | stalk | mist → poison → puff | puff + mist → sporeTrail → poison | — | — |
| choco | flank | stone → snare → stone | stone + stone → snare → barrage | — | — |
| elder_wilow | rooted | bolt → roots → embers | embers + bolt → roots → fireRain | — | — |
| savage | stalk | rush → tusk → stomp | rush + returnRush → tusk → tremor | — | — |
| bigfoot | pursue | hammer → sweep → fissure | hammer + aftershock → tremor → fissure + sweep | — | — |
| cat_o_nine_tail | zigzag | ambush → fanSlash → mirage | ambush + fanSlash → mirage → blink + ambush | — | — |
| eddga | stalk | claw → bottle → hunt → fireball | claw + backhand + hammer → bottle + hunt → magnumWave → wildfire | — | — |


## Hechizos enemigos

| ID | Nombre | Cast base | Factor | Propiedad |
| --- | --- | --- | --- | --- |
| bounce | Rebote | 1.12 | 1.12 | Neutral |
| rebound | Segundo bote | 0.94 | 1.05 | Neutral |
| splash | Salto de agua | 1.35 | 1.4 | Agua |
| tongue | Lengüetazo | 0.85 | 0.95 | Neutral |
| ripples | Oleaje | 1.16 | 1.12 | Agua |
| blink | Teletransporte | 1.08 | 1.2 | Neutral |
| nip | Mordisco | 0.86 | 1.2 | Neutral |
| gust | Ráfaga lateral | 0.92 | 1.12 | Viento |
| gale | Vendaval | 1.3 | 1.43 | Viento |
| dive | Picado | 0.93 | 1.26 | Neutral |
| buzz | Zumbido | 1.15 | 0.76 | Viento |
| halo | Halo | 1.24 | 1.36 | Sagrado |
| judgment | Juicio | 1.38 | 1.44 | Sagrado |
| hex | Maldición | 1.26 | 0.86 | Sombra |
| shadowBolt | Almas oscuras | 1.04 | 1.13 | Sombra |
| eclipseRing | Penumbra | 1.4 | 1.12 | Sombra |
| court | Corte real | 1.05 | 0 | Neutral |
| pincer | Dos flancos | 1.05 | 0 | Neutral |
| feast | Absorción | 3.2 | 0 | Neutral |
| feastJump | Rebote cargado | 1.24 | 1.4 | Neutral |
| frogLeap | Salto de caza | 1.17 | 1.5 | Agua |
| toxicBanks | Orillas tóxicas | 1.1 | 0.7 | Veneno |
| darkBanks | Umbrales oscuros | 1.2 | 0.85 | Sombra |
| zigHop | Zigzag | 0.94 | 1.25 | Neutral |
| interceptHop | Intercepción | 1.14 | 1.58 | Neutral |
| swarmLines | Pasada en formación | 1.24 | 1.4 | Viento |
| windFan | Abanico de viento | 1.12 | 1.15 | Viento |
| holyCross | Cruz de luz | 1.18 | 1.48 | Sagrado |
| grace | Gracia de la escolta | 1.65 | 0 | Neutral |
| spiral | Espiral de sombras | 1.25 | 1.22 | Sombra |
| royalSlam | Aplastamiento real | 1.62 | 1.85 | Neutral |
| royalWave | Marea real | 1.14 | 1.55 | Agua |
| sticky | Gelatina pegajosa | 1.25 | 0.74 | Agua |
| puff | Esporas | 1.12 | 0.88 | Veneno |
| sporeTrail | Micelio | 1.28 | 0.78 | Veneno |
| stone | Pedrada | 0.91 | 1.1 | Neutral |
| snare | Trampa de lianas | 1.1 | 0.7 | Neutral |
| barrage | Pedrisco | 1.06 | 1.2 | Neutral |
| embers | Brasas | 1.24 | 0.92 | Fuego |
| fireRain | Lluvia de fuego | 1.36 | 1.35 | Fuego |
| rush | Embestida | 1.17 | 1.48 | Neutral |
| returnRush | Contracarga | 0.94 | 1.2 | Neutral |
| tusk | Colmillos | 1.02 | 1.23 | Neutral |
| stomp | Pisotón | 1.14 | 1.42 | Tierra |
| hammer | Golpe al suelo | 1.48 | 1.83 | Tierra |
| aftershock | Réplica | 1.02 | 1.24 | Tierra |
| sweep | Barrido | 1.31 | 1.44 | Neutral |
| fissure | Fisura | 1.27 | 1.51 | Tierra |
| tremor | Temblor | 1.22 | 1.38 | Tierra |
| ambush | Emboscada | 1.21 | 1.34 | Neutral |
| fanSlash | Nueve colas | 1.24 | 1.46 | Neutral |
| mirage | Espejismo | 1.24 | 0.95 | Neutral |
| claw | Zarpazo | 1.14 | 1.26 | Neutral |
| backhand | Revés | 1.08 | 1.28 | Neutral |
| bottle | Demonstration | 1.24 | 0.84 | Fuego |
| hunt | Cacería | 1.16 | 1.56 | Neutral |
| fireball | Fire Ball | 1.16 | 1.24 | Fuego |
| magnumWave | Magnum Break | 1.36 | 1.71 | Fuego |
| wildfire | Fuego salvaje | 1.41 | 1.04 | Fuego |
| quake | Earthquake | 1.65 | 1.17 | Tierra |
| heavensDrive | Heaven's Drive | 1.35 | 1.35 | Tierra |
| hodes | Nido de Hodes | 1.5 | 0 | Neutral |
| orcs | Refuerzos orcos | 1.6 | 0 | Neutral |
| jellyFan | Salva de gelatina | 0.93 | 1.08 | Agua |
| spray | Onda radial | 1.12 | 1.13 | Neutral |
| roots | Raíces | 1.3 | 1.07 | Tierra |
| crossfire | Fuego cruzado | 1.15 | 1.14 | Fuego |
| water | Water Attack | 1 | 1.27 | Agua |
| porings | Follower Summons | 2 | 0 | Neutral |
| rabbits | Follower Summons | 2 | 0 | Neutral |
| angels | Follower Summons | 2 | 0 | Neutral |
| leap | Teleportation | 0.88 | 1.22 | Neutral |
| lick | Lick | 0 | 1.05 | Neutral |
| holy | Holy Attack | 1 | 1.38 | Sagrado |
| heal | Heal | 1 | 0 | Neutral |
| wall | Safety Wall | 1 | 0 | Neutral |
| arrows | Double Strafe | 1 | 1.25 | Neutral |
| bash | Bash | 1 | 1.6 | Neutral |
| fire | Fire Ball | 1 | 1.35 | Fuego |
| decrease | Decrease Agility | 1 | 0.82 | Neutral |
| coins | Mammonite | 1 | 1.72 | Neutral |
| venom | Envenom | 1 | 1.25 | Veneno |
| poison | Poison Attack | 1 | 1.12 | Veneno |
| mist | Poison Mist | 1.5 | 1 | Veneno |
| bolt | Fire Bolt | 2 | 1.2 | Fuego |
| flame | Fire Attack | 1 | 1.4 | Fuego |
| stun | Stun Attack | 2 | 1.44 | Neutral |
| charge | Endure | 0.95 | 1.12 | Neutral |
| oil | Demonstration | 0 | 1.02 | Fuego |
| magnum | Magnum Break | 0 | 1.42 | Fuego |
| ghost | Ghost Attack | 1.45 | 1.1 | Fantasma |
| earth | Earth Attack | 1 | 1.3 | Tierra |
| pierce | Piercing Attack | 1.1 | 1.38 | Neutral |


## Equipo

La profesión indicada incluye descendientes. Un guion en esa columna permite cualquier familia. Fuentes por monstruo según gearSources.

| Modelo | Nombre | Lugar | CL | Profesión | Propiedades del modelo | Fuente | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- |
| catcap | Gato dormilón | head | 2 | — | mdef 5, stats {"luck":2} | encargo | [catcap](../assets/catcap.png) |
| lunacap | Gorro de Lunatic | head | 1 | — | hp 8, stats {"agi":1} | encargo | [lunacap](../assets/lunacap.png) |
| bearcap | Gorro de oso | head | 3 | — | hp 14, stats {"vit":1} | encargo | [bearcap](../assets/bearcap.png) |
| witchcap | Sombrero de bruja | head | 6 | — | rare true, sp 10, stats {"int":3} | gacha | [witchcap](../assets/witchcap.png) |
| thiefscarf | Pañuelo de bandido | head | 2 | — | stats {"agi":1,"str":1} | encargo | [thiefscarf](../assets/thiefscarf.png) |
| wolfcap | Gorro de lobo del desierto | head | 5 | — | rare true, crit 2, stats {"str":2} | encargo | [wolfcap](../assets/wolfcap.png) |
| angelingcap | Gorro de Angeling | head | 6 | — | rare true, hp 16, mdef 4, stats {"vit":2} | gacha | [angelingcap](../assets/angelingcap.png) |
| devilingcap | Gorro de Deviling | head | 8 | — | rare true, stats {"str":2,"int":2,"agi":1} | gacha | [devilingcap](../assets/devilingcap.png) |
| jester | Gorro de bufón | head | 4 | — | sp 6, stats {"luck":3} | encargo | [jester](../assets/jester.png) |
| beret | Boina de plumas | head | 3 | — | def 2, stats {"dex":2} | encargo | [beret](../assets/beret.png) |
| poringpack | Mochila de Poring | cloak | 1 | — | def 1, pickup 12, stats {"luck":1} | mimic, poring, toad, mastering, receta, gacha | [poringpack](../assets/poringpack.png) |
| bluewings | Alas de Angeling azul | cloak | 6 | — | rare true, def 2, sp 8, stats {"dex":3} | gacha | [bluewings](../assets/bluewings.png) |
| fallenwings | Alas de ángel caído | cloak | 10 | — | rare true, crit 3, stats {"str":3,"agi":1} | gacha | [fallenwings](../assets/fallenwings.png) |
| urielwings | Alas de Uriel | cloak | 9 | — | rare true, hp 20, def 3, mdef 4, stats {"vit":2} | gacha | [urielwings](../assets/urielwings.png) |
| fairywings | Alas de hada | cloak | 7 | — | rare true, sp 12, stats {"agi":2,"int":2} | gacha | [fairywings](../assets/fairywings.png) |
| saber | Sable de guardia | weapon | 4 | sword | type sword, weapon 2, attack 8, stats {"dex":2} | high_orc, orc_lord, fabre, wolf, gacha | [saber](../assets/saber.png) |
| claymore | Claymore | weapon | 12 | sword | type twoHandSword, weapon 3, attack 17, rare true, stats {"str":3} | desert_wolf, ork_warrior, ork_hero, gacha | [claymore](../assets/claymore.png) |
| composite | Arco compuesto | weapon | 4 | archer | type bow, weapon 1, attack 7, stats {"agi":2} | pecopeco, rocker, dragon_fly, eclipse, gacha | [composite](../assets/composite.png) |
| elvenbow | Arco élfico | weapon | 14 | hunter | type bow, weapon 3, attack 15, rare true, crit 3, stats {"agi":3} | orc_archer, vagabond_wolf, eddga, gacha | [elvenbow](../assets/elvenbow.png) |
| arcwand | Vara arcana | weapon | 6 | mage | type rod, weapon 2, attack 8, sp 12 | muka, wilow, savage, elder_wilow, gacha | [arcwand](../assets/arcwand.png) |
| skullstaff | Báculo de calavera | weapon | 12 | mage | type rod, weapon 3, attack 12, rare true, stats {"dex":4,"int":2} | sand_man, orc_zombie, zombie, gacha | [skullstaff](../assets/skullstaff.png) |
| assassindagger | Daga del asesino | weapon | 9 | thief | type dagger, weapon 3, attack 13, rare true, crit 3, stats {"agi":2} | scorpion, desert_wolf, kobold_leader, gacha | [assassindagger](../assets/assassindagger.png) |
| angeldagger | Daga angelical | weapon | 6 | novice | type dagger, weapon 2, attack 10, mdef 3, stats {"int":2} | hode, deviling, angeling, gacha | [angeldagger](../assets/angeldagger.png) |
| fullplate | Armadura de placas | body | 10 | knight | rare true, hp 25, def 9, stats {"vit":2} | golem, high_orc, orc_lord, gacha | [fullplate](../assets/fullplate.png) |
| leather | Chaqueta de cuero | body | 2 | — | def 3, hp 10, stats {"agi":1} | desert_wolf_b, orc_baby, vagabond_wolf, lunatic, wolf, gacha | [leather](../assets/leather.png) |
| silkrobe | Sotana de seda | body | 4 | — | mdef 6, def 2, sp 9 | orc_lady, spore, choco, poison_spore, gacha | [silkrobe](../assets/silkrobe.png) |
| buckler | Rodela | shield | 4 | — | def 3, stats {"dex":2} | hode, golem, ork_warrior, gacha | [buckler](../assets/buckler.png) |
| mirror | Escudo espejo | shield | 9 | — | rare true, def 4, mdef 8 | golem, kobold_leader, cat_o_nine_tail, bigfoot, gacha | [mirror](../assets/mirror.png) |
| hood | Capucha de viaje | cloak | 1 | — | def 1, mdef 1, stats {"agi":1} | fabre, gacha | [hood](../assets/hood.png) |
| sandals | Sandalias | feet | 1 | — | def 1, sp 4 | picky, roda_frog, poring, gacha | [sandals](../assets/sandals.png) |
| shoes | Zapatos de cuero | feet | 3 | — | hp 10, def 2 | muka, spore, eddga, gacha | [shoes](../assets/shoes.png) |
| tidal | Botas de marea | feet | 8 | — | rare true, mdef 4, def 3, hp 12 | roda_frog, creamy, cat_o_nine_tail, bigfoot, gacha | [tidal](../assets/tidal.png) |
| brooch | Broche de agilidad | ring | 3 | — | stats {"agi":2} | kobold_1, smokie, poporing, gacha | [brooch](../assets/brooch.png) |
| earring | Pendiente de sabio | ring | 3 | — | stats {"int":2} | sand_man, creamy, wilow, gacha | [earring](../assets/earring.png) |
| glove | Guante de puntería | ring | 3 | — | stats {"dex":2} | picky, orc_archer, rocker, hornet, gacha | [glove](../assets/glove.png) |
| rosary | Rosario | ring | 4 | — | mdef 3, stats {"luck":2} | orc_zombie, zombie, gacha | [rosary](../assets/rosary.png) |
| criticalring | Anillo crítico | ring | 8 | — | rare true, crit 4 | phreeoni, kobold_1, orc_lord, kobold_leader, mimic, king, gacha | [criticalring](../assets/criticalring.png) |
| goldring | Anillo de oro | ring | 4 | — | stats {"str":2} | phreeoni, ork_hero, yoyo, gacha | [goldring](../assets/goldring.png) |
| poringhat | Gorro de Poring | head | 1 | — | def 1, hp 10, stats {"luck":1} | encargo | [poringhat](../assets/poringhat.png) |
| froghat | Gorro de rana | head | 1 | — | def 2, stats {"agi":2} | encargo | [froghat](../assets/froghat.png) |
| raccoon | Gorro de mapache | head | 1 | — | def 1, stats {"dex":2,"luck":2} | encargo | [raccoon](../assets/raccoon.png) |
| pecoband | Cinta de Peco Peco | head | 1 | — | stats {"agi":3,"dex":1} | encargo | [pecoband](../assets/pecoband.png) |
| orchelm | Casco de orco | head | 1 | — | def 4, stats {"str":2,"vit":1} | encargo | [orchelm](../assets/orchelm.png) |
| knife | Knife | weapon | 1 | thief | type dagger, weapon 1, attack 3 | inicial | [dagger](../assets/dagger.png) |
| stiletto | Stiletto | weapon | 4 | thief / novice | type dagger, weapon 2, attack 10, stats {"agi":2} | scorpion, pecopeco, kobold_1, rocker, creamy, smokie, gacha | [stiletto](../assets/stiletto.png) |
| katar | Katar | weapon | 1 | assassin | type katar, weapon 2, attack 11, stats {"luck":2} | muka, sand_man, kobold_leader, vocal, yoyo, gremio | [katar](../assets/katar.png) |
| firekatar | Katar de fuego | weapon | 10 | assassin | rare true, type katar, element fire, weapon 3, attack 15, stats {"agi":2} | phreeoni, desert_wolf, ork_hero, orc_lord, zombie, vagabond_wolf | [firekatar](../assets/firekatar.png) |
| bunny | Bunny Band | head | 1 | — | def 1, stats {"luck":2,"agi":1} | encargo | [bunny](../assets/bunny.png) |
| sporehat | Spore Hat | head | 1 | — | def 2, stats {"vit":2} | encargo | [sporehat](../assets/sporehat.png) |
| gladius | Gladius | weapon | 8 | novice | type dagger, weapon 3, attack 14, stats {"str":2} | muka, phreeoni, desert_wolf, orc_lord, vagabond_wolf, mimic, fabre, toad, mastering | [gladius](../assets/gladius.png) |
| excalibur | Excalibur | weapon | 18 | knight | rare true, type sword, weapon 4, attack 19, stats {"str":2,"luck":3} | phreeoni, ork_hero, orc_lord, king, eddga | [excalibur](../assets/excalibur.png) |
| training | Arco de aprendiz | weapon | 1 | novice | type bow, weapon 1, attack 2 | inicial | [bow](../assets/bow.png) |
| dagger | Daga de aprendiz | weapon | 1 | novice | type dagger, weapon 1, attack 3, stats {"str":1} | lunatic | [dagger](../assets/dagger.png) |
| shirt | Camisa de algodón | body | 1 | — | hp 8, def 1 | inicial | [shirt](../assets/shirt.png) |
| blade | Sable | weapon | 1 | sword | type sword, weapon 1, attack 4 | fabre, cat_o_nine_tail, king, bigfoot, inicial | [blade](../assets/blade.png) |
| katana | Katana | weapon | 6 | sword | type twoHandSword, weapon 1, attack 10, stats {"str":1} | desert_wolf, ork_warrior, vocal, fabre, wolf, king | [katana](../assets/katana.png) |
| lance | Lanza de caballería | weapon | 13 | knight | type spear, weapon 3, attack 18, stats {"str":2} | pecopeco, high_orc, orc_lord, kobold_leader, zombie, vagabond_wolf, cat_o_nine_tail, bigfoot, eddga | [lance](../assets/lance.png) |
| mail | Cota de malla | body | 5 | sword | hp 18, def 7, stats {"vit":1} | golem, high_orc, zombie, poporing, toad, savage, mastering, elder_wilow, gacha | [mail](../assets/mail.png) |
| helm | Yelmo | head | 8 | sword | def 4, stats {"str":1} | encargo | [helm](../assets/helm.png) |
| bow | Arco largo | weapon | 1 | archer / novice | type bow, weapon 1, attack 4 | hornet, dragon_fly, choco, eclipse, poison_spore, inicial | [longbow](../assets/longbow.png) |
| violin | Violín de trovador | weapon | 1 | bard | type instrument, weapon 2, attack 8, sp 5, stats {"dex":1} | rocker, gremio | [violin](../assets/violin.png) |
| harp | Arpa de las mareas | weapon | 14 | bard | type instrument, weapon 3, attack 15, rare true, sp 9, stats {"dex":2,"int":2} | vocal, mimic | [harp](../assets/harp.png) |
| whip | Látigo de Comodo | weapon | 1 | dancer | type whip, weapon 2, attack 8, stats {"agi":2} | scorpion, yoyo, gremio | [whip](../assets/whip.png) |
| rosewhip | Látigo de la reina | weapon | 14 | dancer | type whip, weapon 3, attack 15, rare true, crit 4, stats {"agi":2,"dex":1} | phreeoni, orc_lady | [rosewhip](../assets/rosewhip.png) |
| crossbow | Ballesta | weapon | 6 | archer | type bow, weapon 2, attack 9, stats {"dex":1} | scorpion, pecopeco, vocal, hornet, dragon_fly, eclipse | [crossbow](../assets/crossbow.png) |
| gakkung | Arco Gakkung | weapon | 11 | archer | type bow, weapon 3, attack 14 | phreeoni, desert_wolf, orc_lady, high_orc, kobold_leader, vagabond_wolf, wolf, choco, king, poison_spore | [gakkung](../assets/gakkung.png) |
| orcbow | Arco orco | weapon | 16 | hunter | rare true, type bow, weapon 3, attack 18, stats {"dex":2} | golem, orc_archer, high_orc, ork_hero, orc_lord, choco, poison_spore, eddga | [orcbow](../assets/orcbow.png) |
| coat | Manto de cazador | cloak | 5 | archer | hp 16, def 3, stats {"agi":1} | picky, poring, wolf | [coat](../assets/coat.png) |
| applearcher | Manzana del arquero | head | 9 | archer | stats {"dex":3} | encargo | [applearcher](../assets/applearcher.png) |
| rod | Vara de fuego | weapon | 1 | mage | type rod, weapon 1, attack 4 | wilow, deviling, angeling, eddga, inicial | [rod](../assets/rod.png) |
| wand | Varita mágica | weapon | 5 | mage | type rod, weapon 2, attack 7, stats {"int":1} | muka, lunatic, wilow | [wand](../assets/wand.png) |
| staff | Báculo | weapon | 9 | mage | type rod, weapon 2, attack 10, stats {"int":2} | scorpion, sand_man, desert_wolf, kobold_leader, vocal, wilow, deviling, savage, angeling, elder_wilow | [staff](../assets/staff.png) |
| grimoire | Grimorio de Juno | weapon | 1 | sage | type book, weapon 2, attack 9, sp 8, stats {"agi":2,"int":1} | savage, elder_wilow, gremio | [grimoire](../assets/grimoire.png) |
| survivalrod | Vara del superviviente | weapon | 15 | wizard | rare true, type rod, weapon 3, attack 14, hp 18, stats {"int":3} | golem, phreeoni, ork_hero, orc_lord, vagabond_wolf, savage, elder_wilow, eddga | [survivalrod](../assets/survivalrod.png) |
| robe | Túnica de seda | body | 5 | mage | hp 16, def 3, mdef 8 | lunatic, spore | [robe](../assets/robe.png) |
| circlet | Diadema | head | 8 | mage | def 2, mdef 3, stats {"int":1} | encargo | [circlet](../assets/circlet.png) |
| angelguard | Protección angelical | body | 7 | novice | hp 24, def 4, mdef 6, stats {"vit":1} | ork_hero, poring, toad, deviling, mastering, angeling | [angelguard](../assets/angelguard.png) |
| guard | Escudo de mano | shield | 3 | — | def 4 | golem, orc_zombie, roda_frog, mimic, poring, poporing | [guard](../assets/guard.png) |
| boots | Botas | feet | 4 | — | def 3, stats {"agi":1} | desert_wolf_b, orc_baby, kobold_1, orc_lord, vocal, yoyo, mimic, fabre, spore, cat_o_nine_tail, bigfoot, gacha | [boots](../assets/boots.png) |
| muffler | Bufanda | cloak | 6 | — | def 2, mdef 3 | hode, sand_man, orc_lady, orc_lord, creamy, yoyo, lunatic, poporing, gacha | [muffler](../assets/muffler.png) |
| clip | Broche | ring | 5 | — | stats {"int":1} | kobold_1, orc_lady, creamy, mimic, poring, spore | [clip](../assets/clip.png) |


## Suministros

| ID e icono | Nombre | Precio de venta | Propiedades |
| --- | --- | --- | --- |
| [largejelly](../assets/largejelly.png) | Jellopy grande | 20 | — |
| [shell](../assets/shell.png) | Caparazón endurecido | 22 | — |
| [antenna](../assets/antenna.png) | Antena afilada | 24 | — |
| [wingDust](../assets/wingDust.png) | Polvo de mariposa | 26 | — |
| [webfoot](../assets/webfoot.png) | Pata palmeada | 28 | — |
| [hide](../assets/hide.png) | Piel de lobo | 30 | — |
| [leaf](../assets/leaf.png) | Hoja de mapache | 32 | — |
| [fang](../assets/fang.png) | Diente de muerto | 34 | — |
| [fungus](../assets/fungus.png) | Hongo silvestre | 36 | — |
| [needle](../assets/needle.png) | Espina de cactus | 38 | — |
| [tail](../assets/tail.png) | Cola de escorpión | 40 | — |
| [plume](../assets/plume.png) | Pluma de Peco Peco | 42 | — |
| [sand](../assets/sand.png) | Arena seca | 44 | — |
| [wormhide](../assets/wormhide.png) | Piel de Hode | 46 | — |
| [orcFang](../assets/orcFang.png) | Colmillo de orco | 48 | — |
| [orcMark](../assets/orcMark.png) | Insignia orca | 50 | — |
| [hammer](../assets/hammer.png) | Martillo kobold | 52 | — |
| [orcNail](../assets/orcNail.png) | Garra de orco | 54 | — |
| [iron](../assets/iron.png) | Hierro | 30 | — |
| [ore](../assets/ore.png) | Oridecon | 100 | — |
| [jelly](../assets/jelly.png) | Jellopy | 3 | — |
| [fluff](../assets/fluff.png) | Pelusa | 6 | — |
| [clover](../assets/clover.png) | Trébol | 5 | — |
| [feather](../assets/feather.png) | Pluma | 12 | — |
| [sting](../assets/sting.png) | Aguijón | 9 | — |
| [root](../assets/root.png) | Raíz de árbol | 11 | — |
| [spores](../assets/spores.png) | Esporas | 12 | — |
| [mucus](../assets/mucus.png) | Mucosidad | 13 | — |
| [claw](../assets/claw.png) | Garra de lobo | 22 | — |
| [phracon](../assets/phracon.png) | Phracon | 100 | — |
| [emveretarcon](../assets/emveretarcon.png) | Emveretarcon | 500 | — |
| [elunium](../assets/elunium.png) | Elunium | 100 | — |

| Recogida inmediata | Nombre | Efecto |
| --- | --- | --- |
| [potion](../assets/potion.png) | Poción roja | hpPercent 5 |
| [honey](../assets/honey.png) | Miel | hpPercent 5, spPercent 12 |
| [greenHerb](../assets/greenHerb.png) | Hierba verde | — |
| [flywing](../assets/flywing.png) | Ala de mosca | — |
| [badge](../assets/badge.png) | Medallón de autoridad | duration 20, bonus Movimiento +10–25 % |
| [concentration](../assets/concentration.png) | Poción de concentración | duration 30, bonus Intervalo de ataque −5–12 % |


## Animaciones

Grupos de clips por atlas. Los intervalos de fotogramas indican el mínimo y máximo entre orientaciones, el multiplicador indica cuántas variantes existen.

Para los personajes jugables prevalece salon.js. Los cuerpos m y f usan los cortes SPR 1, 3, 5, 8, 12, 17, 23, 29. Expanded Super Novice comparte el cuerpo de Super Novice.

### Hombre · [assets/salon.js](../assets/salon.js) · 5441 cajas

| ID | Clips y fotogramas |
| --- | --- |
| novice | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (9), dagger ×8 (9) |
| super | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (9), dagger ×8 (9) |
| sword | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (9), twoHandSword ×8 (9), spear ×8 (8) |
| knight | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (9), twoHandSword ×8 (9), spear ×8 (8) |
| lord | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (9), twoHandSword ×8 (9), spear ×8 (8) |
| archer | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (9) |
| hunter | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (8) |
| sniper | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (8) |
| mage | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (9) |
| wizard | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (9) |
| high | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (9) |
| thief | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (9) |
| assassin | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (9), katar ×8 (8) |
| cross | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (9), katar ×8 (8) |
| sage | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (8), book ×8 (8) |
| professor | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (8), book ×8 (8) |
| bard | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (9), bow ×8 (8) |
| dancer | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (9), bow ×8 (8) |
| clown | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (9), bow ×8 (8) |
| gypsy | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (9), bow ×8 (8) |
| hyper | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (9), dagger ×8 (9) |
| stylist | idle ×1 (1) |

### Mujer · [assets/salon.js](../assets/salon.js) · 5441 cajas

| ID | Clips y fotogramas |
| --- | --- |
| novice | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (9), dagger ×8 (8) |
| super | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (9), dagger ×8 (8) |
| sword | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (9), twoHandSword ×8 (9), spear ×8 (8) |
| knight | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (9), twoHandSword ×8 (9), spear ×8 (8) |
| lord | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (9), twoHandSword ×8 (9), spear ×8 (8) |
| archer | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (9) |
| hunter | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (8) |
| sniper | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (8) |
| mage | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (9) |
| wizard | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (8) |
| high | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (8) |
| thief | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (9) |
| assassin | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (9), katar ×8 (8) |
| cross | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (9), katar ×8 (8) |
| sage | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (8), book ×8 (8) |
| professor | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (8), book ×8 (8) |
| bard | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (9), bow ×8 (8) |
| dancer | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (9), bow ×8 (8) |
| clown | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (9), bow ×8 (8) |
| gypsy | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (9), bow ×8 (8) |
| hyper | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (9), dagger ×8 (8) |
| stylist | idle ×1 (1) |

### [assets/frames.js](../assets/frames.js) · 2607 cajas

| ID | Clips y fotogramas |
| --- | --- |
| novice | idle ×8 (1), walk ×8 (8), attack ×8 (9), cast ×8 (6), dagger ×8 (9) |
| sword | idle ×8 (1), walk ×8 (8), attack ×8 (9), cast ×8 (6), spear ×8 (8), twoHandSword ×8 (9) |
| mage | idle ×8 (1), walk ×8 (8), attack ×8 (9), cast ×8 (6) |
| archer | idle ×8 (1), walk ×8 (8), attack ×8 (9), cast ×8 (6) |
| poring | walk ×8 (10), hit ×8 (2), idle ×1 (4), attack ×8 (14) |
| king | walk ×8 (17), hit ×8 (2), idle ×1 (8), attack ×8 (14) |
| fabre | walk ×8 (4), hit ×8 (2), idle ×1 (4), attack ×8 (7) |
| lunatic | walk ×8 (15), hit ×8 (2), idle ×1 (12), attack ×8 (14) |
| spore | walk ×8 (16), hit ×8 (2), idle ×1 (8), attack ×8 (14) |
| poporing | walk ×8 (10), hit ×8 (2), idle ×1 (4), attack ×8 (14) |
| wilow | walk ×8 (8), hit ×8 (2), idle ×1 (5), attack ×8 (7) |
| eclipse | walk ×8 (15), hit ×8 (2), idle ×1 (12), attack ×8 (14) |
| mastering | walk ×8 (10), hit ×8 (2), idle ×1 (4), attack ×8 (14) |
| angeling | walk ×8 (22), hit ×8 (2), idle ×1 (4), attack ×8 (14) |
| poison_spore | walk ×8 (16), hit ×8 (2), idle ×1 (8), attack ×8 (14) |
| elder_wilow | walk ×8 (8), hit ×8 (2), idle ×1 (5), attack ×8 (7) |
| bigfoot | walk ×8 (14), hit ×8 (2), idle ×1 (21), attack ×8 (14) |
| eddga | walk ×8 (6), hit ×8 (2), idle ×1 (15), attack ×8 (14) |
| hornet | walk ×8 (10), hit ×8 (2), idle ×1 (10), attack ×8 (10–11) |
| wolf | walk ×8 (8), hit ×8 (2), idle ×1 (15), attack ×8 (7) |
| kafra | idle ×1 (99) |
| smith | idle ×1 (1) |
| cat | idle ×1 (10) |
| vendor | idle ×1 (1) |
| child | idle ×1 (1) |
| super | cast ×8 (6), idle ×8 (1), walk ×8 (8), attack ×8 (9), dagger ×8 (9) |
| hyper | cast ×8 (6), idle ×8 (1), walk ×8 (8), attack ×8 (9), dagger ×8 (9) |
| hunter | cast ×8 (6), idle ×8 (1), walk ×8 (8), attack ×8 (8) |
| knight | cast ×8 (6), idle ×8 (1), walk ×8 (8), attack ×8 (9), spear ×8 (8), twoHandSword ×8 (9) |
| wizard | cast ×8 (6), idle ×8 (1), walk ×8 (8), attack ×8 (9) |
| falcon | fly ×8 (8), dive ×8 (1) |
| chest | idle ×1 (20) |
| mimic | idle ×1 (8), walk ×8 (10), attack ×8 (14), hit ×8 (4) |

### [assets/advanced.js](../assets/advanced.js) · 2672 cajas

| ID | Clips y fotogramas |
| --- | --- |
| lord | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (9), twoHandSword ×8 (9), spear ×8 (8) |
| sniper | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (8) |
| high | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (9) |
| thief | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (9) |
| assassin | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (9), katar ×8 (8) |
| cross | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (9), katar ×8 (8) |
| rocker | idle ×8 (1), walk ×8 (8), attack ×8 (8), hit ×8 (3) |
| roda_frog | idle ×8 (1), walk ×8 (8), attack ×8 (8), hit ×8 (3) |
| creamy | idle ×8 (1), walk ×8 (8), attack ×8 (8), hit ×8 (3) |
| vocal | idle ×8 (1), walk ×8 (8), attack ×8 (8), hit ×8 (3) |
| smokie | idle ×8 (1), walk ×8 (7), attack ×8 (8), hit ×8 (3) |
| yoyo | idle ×8 (1), walk ×8 (8), attack ×8 (7), hit ×8 (3) |
| zombie | idle ×8 (1), walk ×8 (8), attack ×8 (8), hit ×8 (3) |
| vagabond_wolf | idle ×8 (1), walk ×8 (8), attack ×8 (8), hit ×8 (3) |

### [assets/regional.js](../assets/regional.js) · 1617 cajas

| ID | Clips y fotogramas |
| --- | --- |
| picky | idle ×8 (1), walk ×8 (8), attack ×8 (8), hit ×8 (3) |
| desert_wolf_b | idle ×8 (1), walk ×8 (4), attack ×8 (8), hit ×8 (3) |
| muka | idle ×8 (1), walk ×8 (8), attack ×8 (8), hit ×8 (3) |
| scorpion | idle ×8 (1), walk ×8 (8), attack ×8 (8), hit ×8 (3) |
| pecopeco | idle ×8 (1), walk ×8 (8), attack ×8 (8), hit ×8 (3) |
| hode | idle ×8 (1), walk ×8 (8), attack ×8 (8), hit ×8 (3) |
| sand_man | idle ×8 (1), walk ×8 (6), attack ×8 (8), hit ×8 (3) |
| golem | idle ×8 (1), walk ×8 (8), attack ×8 (8), hit ×8 (3) |
| phreeoni | idle ×8 (1), walk ×8 (6), attack ×8 (8), hit ×8 (3) |
| desert_wolf | idle ×8 (1), walk ×8 (8), attack ×8 (7), hit ×8 (3) |
| orc_baby | idle ×8 (1), walk ×8 (8), attack ×8 (8), hit ×8 (3) |
| kobold_1 | idle ×8 (1), walk ×8 (6), attack ×8 (8), hit ×8 (3) |
| ork_warrior | idle ×8 (1), walk ×8 (8), attack ×8 (8), hit ×8 (3) |
| orc_lady | idle ×8 (1), walk ×8 (8), attack ×8 (8), hit ×8 (3) |
| orc_archer | idle ×8 (1), walk ×8 (6), attack ×8 (8), hit ×8 (3) |
| orc_zombie | idle ×8 (1), walk ×8 (8), attack ×8 (8), hit ×8 (3) |
| high_orc | idle ×8 (1), walk ×8 (8), attack ×8 (8), hit ×8 (3) |
| ork_hero | idle ×8 (1), walk ×8 (8), attack ×8 (8), hit ×8 (3) |
| orc_lord | idle ×8 (1), walk ×8 (6), attack ×8 (8), hit ×8 (3) |
| kobold_leader | idle ×8 (1), walk ×8 (6), attack ×8 (8), hit ×8 (3) |
| toad | idle ×8 (1), walk ×8 (8), attack ×8 (8), hit ×8 (3) |
| dragon_fly | idle ×8 (1), walk ×8 (8), attack ×8 (6), hit ×8 (3) |
| deviling | idle ×8 (1), walk ×8 (7), attack ×8 (8), hit ×8 (3) |
| choco | idle ×8 (1), walk ×8 (8), attack ×8 (7), hit ×8 (3) |
| savage | idle ×8 (1), walk ×8 (6), attack ×8 (8), hit ×8 (3) |
| cat_o_nine_tail | idle ×8 (1), walk ×8 (8), attack ×8 (8), hit ×8 (3) |

Sombreros con anclas · bunny, sporehat, applearcher, circlet, helm.
Taller (sufijo _f para mujer) · poringhat, froghat, raccoon, pecoband, orchelm, catcap, lunacap, bearcap, witchcap, thiefscarf, wolfcap, angelingcap, devilingcap, jester, beret, poringhat_f, froghat_f, raccoon_f, pecoband_f, orchelm_f, catcap_f, lunacap_f, bearcap_f, witchcap_f, thiefscarf_f, wolfcap_f, angelingcap_f, devilingcap_f, jester_f, beret_f, bunny_f, helm_f, sporehat_f, applearcher_f, circlet_f.

Espalda · poringpack, fallenwings, bluewings, urielwings, fairywings. Expanded Super Novice comparte las poses de Super Novice.

## DOM

ID literales en index.html. Las coincidencias de cadenas en JS son pistas, pueden incluir homónimos. Seguir data-* para los paneles dinámicos.

| ID | Etiqueta | Coincidencias JS |
| --- | --- | --- |
| [game](../index.html#L69) | main | [town.js:50](../town.js#L50), [music.js:146](../music.js#L146), [game.js:87](../game.js#L87) |
| [scene](../index.html#L70) | canvas | [game.js:4](../game.js#L4) |
| [status](../index.html#L72) | section | [cards.js:158](../cards.js#L158), [menus.js:100](../menus.js#L100), [inventory.js:336](../inventory.js#L336), [inventory.js:354](../inventory.js#L354), [inventory.js:637](../inventory.js#L637), [town.js:237](../town.js#L237), [accounts.js:341](../accounts.js#L341), [accounts.js:353](../accounts.js#L353) |
| [portrait](../index.html#L73) | div | — |
| [face](../index.html#L73) | canvas | [game.js:781](../game.js#L781) |
| [job](../index.html#L75) | b | [progression.js:168](../progression.js#L168), [progression.js:179](../progression.js#L179), [progression.js:207](../progression.js#L207), [drops.js:47](../drops.js#L47), [drops.js:79](../drops.js#L79), [drops.js:87](../drops.js#L87), [game.js:778](../game.js#L778), [game.js:780](../game.js#L780) |
| [level](../index.html#L75) | span | [mob-data.js:5](../mob-data.js#L5), [mob-data.js:6](../mob-data.js#L6), [mob-data.js:7](../mob-data.js#L7), [mob-data.js:8](../mob-data.js#L8), [mob-data.js:9](../mob-data.js#L9), [mob-data.js:10](../mob-data.js#L10), [mob-data.js:11](../mob-data.js#L11), [mob-data.js:12](../mob-data.js#L12), [mob-data.js:13](../mob-data.js#L13), [mob-data.js:14](../mob-data.js#L14), [mob-data.js:15](../mob-data.js#L15), [mob-data.js:16](../mob-data.js#L16), [mob-data.js:17](../mob-data.js#L17), [mob-data.js:18](../mob-data.js#L18), [mob-data.js:19](../mob-data.js#L19), [mob-data.js:20](../mob-data.js#L20), [mob-data.js:21](../mob-data.js#L21), [mob-data.js:22](../mob-data.js#L22), [mob-data.js:23](../mob-data.js#L23), [mob-data.js:24](../mob-data.js#L24), [mob-data.js:25](../mob-data.js#L25), [mob-data.js:26](../mob-data.js#L26), [mob-data.js:27](../mob-data.js#L27), [mob-data.js:28](../mob-data.js#L28), [mob-data.js:29](../mob-data.js#L29), [mob-data.js:30](../mob-data.js#L30), [mob-data.js:31](../mob-data.js#L31), [mob-data.js:32](../mob-data.js#L32), [mob-data.js:33](../mob-data.js#L33), [mob-data.js:34](../mob-data.js#L34), [mob-data.js:35](../mob-data.js#L35), [mob-data.js:36](../mob-data.js#L36), [mob-data.js:37](../mob-data.js#L37), [mob-data.js:38](../mob-data.js#L38), [mob-data.js:39](../mob-data.js#L39), [mob-data.js:40](../mob-data.js#L40), [mob-data.js:41](../mob-data.js#L41), [mob-data.js:42](../mob-data.js#L42), [mob-data.js:43](../mob-data.js#L43), [mob-data.js:44](../mob-data.js#L44), [mob-data.js:45](../mob-data.js#L45), [mob-data.js:46](../mob-data.js#L46), [mob-data.js:47](../mob-data.js#L47), [mob-data.js:48](../mob-data.js#L48), [mob-data.js:49](../mob-data.js#L49), [mob-data.js:50](../mob-data.js#L50), [mob-data.js:51](../mob-data.js#L51), [mob-data.js:52](../mob-data.js#L52), [mob-data.js:53](../mob-data.js#L53), [mob-data.js:54](../mob-data.js#L54), [mob-data.js:55](../mob-data.js#L55), [skills.js:1075](../skills.js#L1075), [skills.js:1133](../skills.js#L1133), [skills.js:1156](../skills.js#L1156), [menus.js:427](../menus.js#L427), [progression.js:270](../progression.js#L270), [game.js:257](../game.js#L257), [game.js:330](../game.js#L330), [game.js:333](../game.js#L333), [game.js:779](../game.js#L779), [game.js:1055](../game.js#L1055) |
| [hp](../index.html#L76) | i | [mob-data.js:5](../mob-data.js#L5), [mob-data.js:6](../mob-data.js#L6), [mob-data.js:7](../mob-data.js#L7), [mob-data.js:8](../mob-data.js#L8), [mob-data.js:9](../mob-data.js#L9), [mob-data.js:10](../mob-data.js#L10), [mob-data.js:11](../mob-data.js#L11), [mob-data.js:12](../mob-data.js#L12), [mob-data.js:13](../mob-data.js#L13), [mob-data.js:14](../mob-data.js#L14), [mob-data.js:15](../mob-data.js#L15), [mob-data.js:16](../mob-data.js#L16), [mob-data.js:17](../mob-data.js#L17), [mob-data.js:18](../mob-data.js#L18), [mob-data.js:19](../mob-data.js#L19), [mob-data.js:20](../mob-data.js#L20), [mob-data.js:21](../mob-data.js#L21), [mob-data.js:22](../mob-data.js#L22), [mob-data.js:23](../mob-data.js#L23), [mob-data.js:24](../mob-data.js#L24), [mob-data.js:25](../mob-data.js#L25), [mob-data.js:26](../mob-data.js#L26), [mob-data.js:27](../mob-data.js#L27), [mob-data.js:28](../mob-data.js#L28), [mob-data.js:29](../mob-data.js#L29), [mob-data.js:30](../mob-data.js#L30), [mob-data.js:31](../mob-data.js#L31), [mob-data.js:32](../mob-data.js#L32), [mob-data.js:33](../mob-data.js#L33), [mob-data.js:34](../mob-data.js#L34), [mob-data.js:35](../mob-data.js#L35), [mob-data.js:36](../mob-data.js#L36), [mob-data.js:37](../mob-data.js#L37), [mob-data.js:38](../mob-data.js#L38), [mob-data.js:39](../mob-data.js#L39), [mob-data.js:40](../mob-data.js#L40), [mob-data.js:41](../mob-data.js#L41), [mob-data.js:42](../mob-data.js#L42), [mob-data.js:43](../mob-data.js#L43), [mob-data.js:44](../mob-data.js#L44), [mob-data.js:45](../mob-data.js#L45), [mob-data.js:46](../mob-data.js#L46), [mob-data.js:47](../mob-data.js#L47), [mob-data.js:48](../mob-data.js#L48), [mob-data.js:49](../mob-data.js#L49), [mob-data.js:50](../mob-data.js#L50), [mob-data.js:51](../mob-data.js#L51), [mob-data.js:52](../mob-data.js#L52), [mob-data.js:53](../mob-data.js#L53), [mob-data.js:54](../mob-data.js#L54), [mob-data.js:55](../mob-data.js#L55), [equipment.js:272](../equipment.js#L272), [equipment.js:275](../equipment.js#L275), [cards.js:101](../cards.js#L101), [game.js:813](../game.js#L813) |
| [hpText](../index.html#L76) | strong | [game.js:813](../game.js#L813) |
| [sp](../index.html#L77) | i | [equipment.js:272](../equipment.js#L272), [equipment.js:275](../equipment.js#L275), [cards.js:101](../cards.js#L101), [game.js:814](../game.js#L814) |
| [spText](../index.html#L77) | strong | [game.js:814](../game.js#L814) |
| [baseLabel](../index.html#L78) | label | [game.js:811](../game.js#L811) |
| [xp](../index.html#L78) | i | [game.js:815](../game.js#L815) |
| [xpText](../index.html#L78) | strong | [game.js:815](../game.js#L815) |
| [jobLabel](../index.html#L79) | label | [game.js:812](../game.js#L812) |
| [jobXp](../index.html#L79) | i | [game.js:816](../game.js#L816) |
| [jobText](../index.html#L79) | strong | [game.js:816](../game.js#L816) |
| [location](../index.html#L82) | div | — |
| [cityName](../index.html#L83) | span | [game.js:94](../game.js#L94) |
| [district](../index.html#L84) | div | [game.js:666](../game.js#L666), [game.js:821](../game.js#L821) |
| [clock](../index.html#L86) | div | — |
| [time](../index.html#L87) | time | [game.js:822](../game.js#L822) |
| [mobIcon](../index.html#L87) | canvas | [game.js:1192](../game.js#L1192) |
| [kills](../index.html#L87) | b | [game.js:826](../game.js#L826) |
| [goal](../index.html#L88) | div | [game.js:825](../game.js#L825), [game.js:831](../game.js#L831) |
| [bossBar](../index.html#L89) | div | [game.js:125](../game.js#L125), [game.js:837](../game.js#L837), [game.js:839](../game.js#L839) |
| [bossReserve](../index.html#L89) | i | [game.js:843](../game.js#L843) |
| [ailments](../index.html#L90) | div | [bosses.js:183](../bosses.js#L183), [bosses.js:184](../bosses.js#L184) |
| [boostTimers](../index.html#L91) | div | [skills.js:1207](../skills.js#L1207) |
| [deck](../index.html#L93) | section | [music.js:49](../music.js#L49) |
| [areaName](../index.html#L94) | div | — |
| [regionName](../index.html#L94) | span | [game.js:833](../game.js#L833) |
| [sectorName](../index.html#L94) | b | [game.js:834](../game.js#L834) |
| [sectorStep](../index.html#L94) | span | [game.js:835](../game.js#L835) |
| [chestCount](../index.html#L94) | span | [game.js:836](../game.js#L836) |
| [options](../index.html#L95) | button | [music.js:46](../music.js#L46), [music.js:173](../music.js#L173) |
| [position](../index.html#L97) | span | [roles.js:67](../roles.js#L67), [roles.js:253](../roles.js#L253), [enemies.js:605](../enemies.js#L605), [music.js:65](../music.js#L65) |
| [song](../index.html#L97) | span | [music.js:33](../music.js#L33), [music.js:40](../music.js#L40), [music.js:43](../music.js#L43), [music.js:171](../music.js#L171) |
| [prevSong](../index.html#L99) | button | [music.js:175](../music.js#L175) |
| [playSong](../index.html#L100) | button | [music.js:47](../music.js#L47), [music.js:48](../music.js#L48), [music.js:177](../music.js#L177) |
| [nextSong](../index.html#L101) | button | [music.js:176](../music.js#L176) |
| [music](../index.html#L105) | button | [menus.js:404](../menus.js#L404), [menus.js:426](../menus.js#L426), [music.js:50](../music.js#L50), [music.js:67](../music.js#L67), [music.js:174](../music.js#L174), [music.js:192](../music.js#L192), [game.js:310](../game.js#L310), [game.js:311](../game.js#L311) |
| [sound](../index.html#L106) | button | [game.js:227](../game.js#L227), [game.js:228](../game.js#L228), [game.js:229](../game.js#L229), [game.js:283](../game.js#L283) |
| [pause](../index.html#L107) | button | [menus.js:299](../menus.js#L299), [menus.js:315](../menus.js#L315), [menus.js:444](../menus.js#L444), [music.js:190](../music.js#L190), [music.js:191](../music.js#L191), [game.js:284](../game.js#L284), [game.js:312](../game.js#L312), [game.js:320](../game.js#L320) |
| [map](../index.html#L109) | canvas | [music.js:151](../music.js#L151), [game.js:6](../game.js#L6) |
| [shortcuts](../index.html#L111) | nav | — |
| [warp](../index.html#L112) | button | [progression.js:206](../progression.js#L206), [drops.js:88](../drops.js#L88), [game.js:279](../game.js#L279), [game.js:824](../game.js#L824) |
| [statsButton](../index.html#L113) | button | [game.js:285](../game.js#L285) |
| [statPoints](../index.html#L113) | b | [game.js:788](../game.js#L788), [game.js:789](../game.js#L789) |
| [skillsButton](../index.html#L114) | button | [game.js:286](../game.js#L286) |
| [bagButton](../index.html#L115) | button | [game.js:287](../game.js#L287) |
| [bestiaryButton](../index.html#L116) | button | [game.js:282](../game.js#L282) |
| [rosterButton](../index.html#L117) | button | [game.js:280](../game.js#L280) |
| [accountButton](../index.html#L118) | button | [accounts.js:46](../accounts.js#L46), [accounts.js:47](../accounts.js#L47), [game.js:277](../game.js#L277) |
| [onlineStatus](../index.html#L118) | b | [accounts.js:43](../accounts.js#L43) |
| [departure](../index.html#L120) | div | — |
| [saveWarning](../index.html#L121) | span | [game.js:39](../game.js#L39), [game.js:57](../game.js#L57), [game.js:1189](../game.js#L1189) |
| [talk](../index.html#L122) | button | [town.js:51](../town.js#L51), [town.js:55](../town.js#L55), [game.js:278](../game.js#L278) |
| [townHint](../index.html#L123) | span | [town.js:54](../town.js#L54), [town.js:58](../town.js#L58) |
| [travelKeys](../index.html#L127) | div | [provisions.js:128](../provisions.js#L128), [game.js:289](../game.js#L289) |
| [skillDock](../index.html#L128) | div | [bars.js:47](../bars.js#L47), [bars.js:48](../bars.js#L48), [bars.js:74](../bars.js#L74), [bars.js:77](../bars.js#L77) |
| [skills](../index.html#L130) | section | [mob-data.js:5](../mob-data.js#L5), [mob-data.js:6](../mob-data.js#L6), [mob-data.js:7](../mob-data.js#L7), [mob-data.js:8](../mob-data.js#L8), [mob-data.js:9](../mob-data.js#L9), [mob-data.js:10](../mob-data.js#L10), [mob-data.js:11](../mob-data.js#L11), [mob-data.js:12](../mob-data.js#L12), [mob-data.js:13](../mob-data.js#L13), [mob-data.js:14](../mob-data.js#L14), [mob-data.js:15](../mob-data.js#L15), [mob-data.js:16](../mob-data.js#L16), [mob-data.js:17](../mob-data.js#L17), [mob-data.js:18](../mob-data.js#L18), [mob-data.js:19](../mob-data.js#L19), [mob-data.js:20](../mob-data.js#L20), [mob-data.js:21](../mob-data.js#L21), [mob-data.js:22](../mob-data.js#L22), [mob-data.js:23](../mob-data.js#L23), [mob-data.js:24](../mob-data.js#L24), [mob-data.js:25](../mob-data.js#L25), [mob-data.js:26](../mob-data.js#L26), [mob-data.js:27](../mob-data.js#L27), [mob-data.js:28](../mob-data.js#L28), [mob-data.js:29](../mob-data.js#L29), [mob-data.js:30](../mob-data.js#L30), [mob-data.js:31](../mob-data.js#L31), [mob-data.js:32](../mob-data.js#L32), [mob-data.js:33](../mob-data.js#L33), [mob-data.js:34](../mob-data.js#L34), [mob-data.js:35](../mob-data.js#L35), [mob-data.js:36](../mob-data.js#L36), [mob-data.js:37](../mob-data.js#L37), [mob-data.js:38](../mob-data.js#L38), [mob-data.js:39](../mob-data.js#L39), [mob-data.js:40](../mob-data.js#L40), [mob-data.js:41](../mob-data.js#L41), [mob-data.js:42](../mob-data.js#L42), [mob-data.js:43](../mob-data.js#L43), [mob-data.js:44](../mob-data.js#L44), [mob-data.js:45](../mob-data.js#L45), [mob-data.js:46](../mob-data.js#L46), [mob-data.js:47](../mob-data.js#L47), [mob-data.js:48](../mob-data.js#L48), [mob-data.js:49](../mob-data.js#L49), [mob-data.js:50](../mob-data.js#L50), [mob-data.js:51](../mob-data.js#L51), [mob-data.js:52](../mob-data.js#L52), [mob-data.js:53](../mob-data.js#L53), [mob-data.js:54](../mob-data.js#L54), [mob-data.js:55](../mob-data.js#L55), [skills.js:661](../skills.js#L661), [skills.js:1083](../skills.js#L1083), [skills.js:1112](../skills.js#L1112), [skills.js:1176](../skills.js#L1176), [skills.js:1184](../skills.js#L1184), [skills.js:1222](../skills.js#L1222), [menus.js:428](../menus.js#L428), [menus.js:493](../menus.js#L493), [cities.js:37](../cities.js#L37), [bars.js:5](../bars.js#L5), [bars.js:32](../bars.js#L32), [bars.js:74](../bars.js#L74), [bars.js:88](../bars.js#L88), [game.js:331](../game.js#L331), [game.js:787](../game.js#L787) |
| [loot](../index.html#L132) | div | — |
| [lootScope](../index.html#L133) | span | [game.js:818](../game.js#L818) |
| [zenyCount](../index.html#L134) | b | [game.js:665](../game.js#L665), [game.js:820](../game.js#L820) |
| [soulCount](../index.html#L135) | b | [game.js:664](../game.js#L664), [game.js:819](../game.js#L819) |
| [menuTip](../index.html#L137) | div | [menus.js:5](../menus.js#L5), [game.js:253](../game.js#L253) |
| [toast](../index.html#L138) | span | [menus.js:341](../menus.js#L341), [game.js:124](../game.js#L124), [game.js:240](../game.js#L240), [game.js:241](../game.js#L241), [game.js:661](../game.js#L661) |
| [overlay](../index.html#L139) | div | [game.js:263](../game.js#L263), [game.js:271](../game.js#L271) |
| [dialog](../index.html#L140) | section | [cards.js:165](../cards.js#L165), [skills.js:1185](../skills.js#L1185), [skills.js:1188](../skills.js#L1188), [skills.js:1189](../skills.js#L1189), [menus.js:108](../menus.js#L108), [menus.js:150](../menus.js#L150), [menus.js:169](../menus.js#L169), [menus.js:172](../menus.js#L172), [menus.js:195](../menus.js#L195), [menus.js:199](../menus.js#L199), [menus.js:212](../menus.js#L212), [menus.js:273](../menus.js#L273), [menus.js:311](../menus.js#L311), [menus.js:355](../menus.js#L355), [menus.js:421](../menus.js#L421), [menus.js:426](../menus.js#L426), [menus.js:437](../menus.js#L437), [menus.js:480](../menus.js#L480), [inventory.js:282](../inventory.js#L282), [inventory.js:347](../inventory.js#L347), [inventory.js:371](../inventory.js#L371), [inventory.js:619](../inventory.js#L619), [inventory.js:676](../inventory.js#L676), [progression.js:61](../progression.js#L61), [progression.js:69](../progression.js#L69), [progression.js:70](../progression.js#L70), [progression.js:220](../progression.js#L220), [progression.js:221](../progression.js#L221), [progression.js:250](../progression.js#L250), [progression.js:298](../progression.js#L298), [stylist.js:49](../stylist.js#L49), [town.js:187](../town.js#L187), [town.js:226](../town.js#L226), [town.js:242](../town.js#L242), [town.js:245](../town.js#L245), [town.js:246](../town.js#L246), [music.js:230](../music.js#L230), [accounts.js:240](../accounts.js#L240), [accounts.js:310](../accounts.js#L310), [game.js:256](../game.js#L256), [game.js:258](../game.js#L258), [game.js:264](../game.js#L264), [game.js:265](../game.js#L265), [game.js:272](../game.js#L272), [game.js:288](../game.js#L288), [game.js:334](../game.js#L334) |
| [loading](../index.html#L142) | div | [game.js:1193](../game.js#L1193), [game.js:1199](../game.js#L1199) |


## Funciones

En orden de carga y declaración. Funciones con nombre, constantes y variables de primer nivel, incluidas las constantes de las clausuras de skills y music. Buscar los manejadores anónimos por evento o ID de DOM.

### [mob-data.js](../mob-data.js)

[roMonsters 4](../mob-data.js#L4)

### [catalog.js](../catalog.js)

[difficultyPresets 5](../catalog.js#L5) · [enemyDifficulty 13](../catalog.js#L13) · [regions 18](../catalog.js#L18) · [baseMilestones 93](../catalog.js#L93) · [pressure 94](../catalog.js#L94) · [modes 100](../catalog.js#L100) · [jobs 105](../catalog.js#L105) · [defenseProfiles 129](../catalog.js#L129) · [attributes 130](../catalog.js#L130) · [baseJobs 139](../catalog.js#L139) · [limits 141](../catalog.js#L141) · [jobLimit 142](../catalog.js#L142) · [gates 146](../catalog.js#L146) · [signatures 148](../catalog.js#L148) · [heirs 155](../catalog.js#L155) · [descendants 158](../catalog.js#L158) · [lineage 161](../catalog.js#L161) · [draws 167](../catalog.js#L167) · [dropRates 171](../catalog.js#L171) · [drawPools 173](../catalog.js#L173) · [baseQuests 179](../catalog.js#L179) · [guildQuests 191](../catalog.js#L191) · [monsters 210](../catalog.js#L210) · [enemyStats 270](../catalog.js#L270) · [enemyBook 273](../catalog.js#L273) · [rewards 329](../catalog.js#L329) · [gearSlots 385](../catalog.js#L385) · [starterWeapons 389](../catalog.js#L389) · [equipment 390](../catalog.js#L390) · [extraDrops 473](../catalog.js#L473) · [drawGear 525](../catalog.js#L525) · [cardTable 534](../catalog.js#L534)

### [elements.js](../elements.js)

[elements 5](../elements.js#L5) · [elementChart 9](../elements.js#L9) · [elementIndex 21](../elements.js#L21) · [elementRate 22](../elements.js#L22) · [mobElements 25](../elements.js#L25) · [skillElements 38](../elements.js#L38) · [enemyElements 47](../elements.js#L47) · [weaponCards 55](../elements.js#L55) · [armorCards 56](../elements.js#L56) · [pieceElement 57](../elements.js#L57) · [mobAffinity 65](../elements.js#L65) · [elementSummary 70](../elements.js#L70)

### [rivers.js](../rivers.js)

[riverBanks 4](../rivers.js#L4) · [bridgeSpans 13](../rivers.js#L13) · [riverPath 19](../rivers.js#L19) · [drawRiverLimits 25](../rivers.js#L25) · [drawCrossing 45](../rivers.js#L45) · [fieldPattern 53](../rivers.js#L53) · [paintTrails 59](../rivers.js#L59) · [paintRivers 81](../rivers.js#L81) · [plant 127](../rivers.js#L127)

### [landscape.js](../landscape.js)

[landscapeRandom 4](../landscape.js#L4) · [buildLandscape 14](../landscape.js#L14)

### [terrain.js](../terrain.js)

[reliefWidth 5](../terrain.js#L5) · [reliefSpans 6](../terrain.js#L6) · [reliefTest 7](../terrain.js#L7) · [sectorObstacles 19](../terrain.js#L19) · [paintSector 25](../terrain.js#L25) · [random 64](../terrain.js#L64) · [shade 70](../terrain.js#L70) · [plant 80](../terrain.js#L80) · [tree 84](../terrain.js#L84) · [canopy 106](../terrain.js#L106) · [plantTree 118](../terrain.js#L118)

### [navigation.js](../navigation.js)

[createNavigation 4](../navigation.js#L4) · [deckAt 24](../navigation.js#L24) · [ground 30](../navigation.js#L30) · [walkable 38](../navigation.js#L38) · [move 54](../navigation.js#L54) · [nearest 100](../navigation.js#L100) · [accessible 115](../navigation.js#L115) · [dry 119](../navigation.js#L119) · [safePoint 122](../navigation.js#L122) · [routeTo 137](../navigation.js#L137) · [straight 156](../navigation.js#L156) · [aim 163](../navigation.js#L163) · [reachable 177](../navigation.js#L177)

### [adventure.js](../adventure.js)

[statCost 4](../adventure.js#L4) · [creationPoints 6](../adventure.js#L6) · [levelPoints 7](../adventure.js#L7) · [basePoints 8](../adventure.js#L8) · [earnedPoints 11](../adventure.js#L11) · [nextGrant 12](../adventure.js#L12) · [remainingPoints 16](../adventure.js#L16) · [startingStats 24](../adventure.js#L24) · [emptyProfile 29](../adventure.js#L29) · [defenseFor 33](../adventure.js#L33) · [dexWeapon 40](../adventure.js#L40) · [luckCurve 42](../adventure.js#L42) · [statsFor 46](../adventure.js#L46) · [baseXP 113](../adventure.js#L113) · [jobXP 114](../adventure.js#L114) · [characterXP 115](../adventure.js#L115) · [baseCost 116](../adventure.js#L116) · [jobCost 117](../adventure.js#L117) · [career 121](../adventure.js#L121) · [characterLevel 124](../adventure.js#L124) · [careerText 130](../adventure.js#L130) · [gainCharacterXP 134](../adventure.js#L134) · [pickups 148](../adventure.js#L148) · [supplies 156](../adventure.js#L156) · [receive 187](../adventure.js#L187) · [loadProfile 192](../adventure.js#L192) · [manageSupply 214](../adventure.js#L214) · [sectorLoot 229](../adventure.js#L229) · [lootFactor 230](../adventure.js#L230) · [cardChance 233](../adventure.js#L233) · [rollLoot 239](../adventure.js#L239)

### [equipment.js](../equipment.js)

[refineRules 13](../equipment.js#L13) · [mineralPrices 20](../equipment.js#L20) · [gearSources 21](../equipment.js#L21) · [fitsJob 24](../equipment.js#L24) · [gearJobs 28](../equipment.js#L28) · [twoHanded 33](../equipment.js#L33) · [gearIcon 36](../equipment.js#L36) · [gearInfo 39](../equipment.js#L39) · [itemLabel 43](../equipment.js#L43) · [newGear 47](../equipment.js#L47) · [starterWeapon 50](../equipment.js#L50) · [spareWeapon 54](../equipment.js#L54) · [prepareWeapon 62](../equipment.js#L62) · [shareWeapon 69](../equipment.js#L69) · [matchesPlace 79](../equipment.js#L79) · [ensureEquipment 82](../equipment.js#L82) · [rollEquipment 145](../equipment.js#L145) · [storeEquipment 161](../equipment.js#L161) · [refreshOwners 168](../equipment.js#L168) · [outfit 175](../equipment.js#L175) · [gearLevel 178](../equipment.js#L178) · [activeGear 181](../equipment.js#L181) · [equipGear 198](../equipment.js#L198) · [changeFieldGear 212](../equipment.js#L212) · [pieceStats 237](../equipment.js#L237) · [gearModifiers 253](../equipment.js#L253) · [gearPrice 281](../equipment.js#L281) · [sellGear 287](../equipment.js#L287) · [smithCost 294](../equipment.js#L294) · [refineChance 302](../equipment.js#L302) · [materialBalance 308](../equipment.js#L308) · [canPay 312](../equipment.js#L312) · [spendMaterials 315](../equipment.js#L315) · [buyMineral 324](../equipment.js#L324) · [weaponBreakRate 330](../equipment.js#L330) · [breakWeapon 331](../equipment.js#L331) · [forge 343](../equipment.js#L343) · [hatRecipes 361](../equipment.js#L361) · [hatHunts 382](../equipment.js#L382) · [huntGoals 389](../equipment.js#L389) · [huntProgress 391](../equipment.js#L391) · [hasModel 395](../equipment.js#L395) · [craftHat 396](../equipment.js#L396)

### [cards.js](../cards.js)

[cardPlaces 4](../cards.js#L4) · [cardFits 13](../cards.js#L13) · [cardPosition 16](../cards.js#L16) · [maxCardRank 20](../cards.js#L20) · [cardRank 21](../cards.js#L21) · [collectCard 24](../cards.js#L24) · [cardValue 29](../cards.js#L29) · [cardPowers 32](../cards.js#L32) · [cardOwner 44](../cards.js#L44) · [initCards 49](../cards.js#L49) · [activeCard 77](../cards.js#L77) · [selectCard 81](../cards.js#L81) · [cardEffect 96](../cards.js#L96) · [cardGrowth 110](../cards.js#L110) · [cardPlace 118](../cards.js#L118) · [cardDeskFor 119](../cards.js#L119) · [cardDesk 124](../cards.js#L124) · [changeCard 170](../cards.js#L170)

### [skills.js](../skills.js)

[berserk 5](../skills.js#L5) · [rollSkillRanks 6](../skills.js#L6) · [draftSize 9](../skills.js#L9) · [chance 10](../skills.js#L10) · [auraRadius 14](../skills.js#L14) · [auraRanksFor 15](../skills.js#L15) · [ranks 16](../skills.js#L16) · [physicalAttacks 27](../skills.js#L27) · [cooldownFor 31](../skills.js#L31) · [magical 32](../skills.js#L32) · [reduction 33](../skills.js#L33) · [book 40](../skills.js#L40) · [aura 41](../skills.js#L41) · [passive 44](../skills.js#L44) · [active 47](../skills.js#L47) · [bounds 51](../skills.js#L51) · [scaledHit 55](../skills.js#L55) · [offensive 56](../skills.js#L56) · [rank 59](../skills.js#L59) · [activeBuff 60](../skills.js#L60) · [percent 61](../skills.js#L61) · [matk 62](../skills.js#L62) · [withElement 65](../skills.js#L65) · [hit 71](../skills.js#L71) · [inside 72](../skills.js#L72) · [around 73](../skills.js#L73) · [crowd 74](../skills.js#L74) · [cc 75](../skills.js#L75) · [heal 81](../skills.js#L81) · [fire 88](../skills.js#L88) · [buff 89](../skills.js#L89) · [later 95](../skills.js#L95) · [tickStrikes 99](../skills.js#L99) · [barrage 107](../skills.js#L107) · [shoot 125](../skills.js#L125) · [pulse 139](../skills.js#L139) · [field 152](../skills.js#L152) · [meteors 158](../skills.js#L158) · [trap 170](../skills.js#L170) · [tickFields 174](../skills.js#L174) · [spear 300](../skills.js#L300) · [falconHit 357](../skills.js#L357) · [blitz 362](../skills.js#L362) · [stormPulse 415](../skills.js#L415) · [dispellable 501](../skills.js#L501) · [bolts 507](../skills.js#L507) · [performance 532](../skills.js#L532) · [manualSkill 582](../skills.js#L582) · [paths 590](../skills.js#L590) · [sections 614](../skills.js#L614) · [trees 615](../skills.js#L615) · [grantSignature 628](../skills.js#L628) · [hasLearned 636](../skills.js#L636) · [jobSummary 637](../skills.js#L637) · [tier 645](../skills.js#L645) · [currentTier 648](../skills.js#L648) · [syncSkills 651](../skills.js#L651) · [initSkills 659](../skills.js#L659) · [skillBonuses 674](../skills.js#L674) · [skillGuard 706](../skills.js#L706) · [skillOnBasic 725](../skills.js#L725) · [costFor 762](../skills.js#L762) · [castTime 768](../skills.js#L768) · [weaponNeeded 772](../skills.js#L772) · [targetFor 785](../skills.js#L785) · [release 804](../skills.js#L804) · [refreshAuras 836](../skills.js#L836) · [tickAuras 843](../skills.js#L843) · [updateSkills 863](../skills.js#L863) · [drawSkillEffects 931](../skills.js#L931) · [unlocked 1014](../skills.js#L1014) · [canLearn 1015](../skills.js#L1015) · [drawOptions 1017](../skills.js#L1017) · [draw 1021](../skills.js#L1021) · [nextRank 1039](../skills.js#L1039) · [damageHint 1040](../skills.js#L1040) · [details 1046](../skills.js#L1046) · [chooseSkill 1053](../skills.js#L1053) · [showSkills 1086](../skills.js#L1086) · [resolveChoice 1132](../skills.js#L1132) · [replaceDraft 1154](../skills.js#L1154) · [toggleSkill 1171](../skills.js#L1171) · [handleSkillMenu 1179](../skills.js#L1179) · [skillHUD 1193](../skills.js#L1193) · [updateBuffTimers 1206](../skills.js#L1206) · [updateSkillHUD 1220](../skills.js#L1220)

### [guardianes.js](../guardianes.js)

[royalThreshold 4](../guardianes.js#L4) · [royalTransition 7](../guardianes.js#L7) · [escortGroup 20](../guardianes.js#L20) · [addEscort 23](../guardianes.js#L23) · [rallyEscorts 32](../guardianes.js#L32) · [updateEscorts 46](../guardianes.js#L46) · [clearEscorts 52](../guardianes.js#L52) · [feastTarget 56](../guardianes.js#L56) · [beginFeast 60](../guardianes.js#L60) · [finishFeast 65](../guardianes.js#L65) · [summonCourt 78](../guardianes.js#L78) · [healByEscort 86](../guardianes.js#L86) · [guardianLeap 96](../guardianes.js#L96) · [guardianLanes 105](../guardianes.js#L105) · [guardianExit 116](../guardianes.js#L116) · [spiralPoint 126](../guardianes.js#L126)

### [bosses.js](../bosses.js)

[bossStyles 5](../bosses.js#L5) · [bossArts 40](../bosses.js#L40) · [prepareBoss 103](../bosses.js#L103) · [secondBar 118](../bosses.js#L118) · [bossAilments 136](../bosses.js#L136) · [inflictAilment 140](../bosses.js#L140) · [afflicted 165](../bosses.js#L165) · [updateAilments 168](../bosses.js#L168) · [showAilments 178](../bosses.js#L178) · [steerBoss 188](../bosses.js#L188) · [chooseBossSkill 212](../bosses.js#L212) · [markBossArt 248](../bosses.js#L248) · [releaseBossArt 326](../bosses.js#L326)

### [oleadas.js](../oleadas.js)

[fieldWavesByRoute 5](../oleadas.js#L5) · [fieldComposition 32](../oleadas.js#L32) · [waveSpecies 51](../oleadas.js#L51) · [fieldUnlock 56](../oleadas.js#L56)

### [roles.js](../roles.js)

[fieldPace 4](../roles.js#L4) · [threatBudget 5](../roles.js#L5) · [contactPattern 6](../roles.js#L6) · [bite 10](../roles.js#L10) · [front 11](../roles.js#L11) · [specialAttack 12](../roles.js#L12) · [profileRole 15](../roles.js#L15) · [fieldRoles 18](../roles.js#L18) · [venomPool 63](../roles.js#L63) · [setupRole 64](../roles.js#L64) · [hopSpeed 78](../roles.js#L78) · [attackDirector 88](../roles.js#L88) · [roleLive 91](../roles.js#L91) · [classicCost 95](../roles.js#L95) · [threatLoad 98](../roles.js#L98) · [classicPermit 111](../roles.js#L111) · [jumpWindow 116](../roles.js#L116) · [tellTime 119](../roles.js#L119) · [leapTarget 123](../roles.js#L123) · [jumpExit 133](../roles.js#L133) · [blocksExit 150](../roles.js#L150) · [planLeap 159](../roles.js#L159) · [beginRoleAttack 179](../roles.js#L179) · [endRoleAttack 198](../roles.js#L198) · [tickRoleAttack 215](../roles.js#L215) · [stepRole 250](../roles.js#L250) · [drawRoleMark 271](../roles.js#L271) · [drawRoleOutlines 319](../roles.js#L319)

### [patrones.js](../patrones.js)

[steerField 5](../patrones.js#L5) · [validDestination 40](../patrones.js#L40) · [lateralPoint 43](../patrones.js#L43) · [lineZone 53](../patrones.js#L53) · [canReserve 62](../patrones.js#L62) · [planFieldAttack 73](../patrones.js#L73) · [nearbyAlly 94](../patrones.js#L94) · [supportTick 104](../patrones.js#L104) · [inAura 118](../patrones.js#L118) · [fieldImpact 122](../patrones.js#L122) · [moveLine 133](../patrones.js#L133) · [leavePool 148](../patrones.js#L148) · [poolTick 158](../patrones.js#L158) · [shooterCue 167](../patrones.js#L167) · [rushCue 175](../patrones.js#L175) · [drawLineMark 184](../patrones.js#L184)

### [enemies.js](../enemies.js)

[initEnemies 3](../enemies.js#L3) · [spawn 13](../enemies.js#L13) · [enemyFormation 68](../enemies.js#L68) · [enemyHitChance 83](../enemies.js#L83) · [enemyDamage 87](../enemies.js#L87) · [enemyHit 99](../enemies.js#L99) · [meleeProcs 117](../enemies.js#L117) · [meleeImpact 130](../enemies.js#L130) · [enemyCycles 141](../enemies.js#L141) · [enemySpells 150](../enemies.js#L150) · [markGround 190](../enemies.js#L190) · [releaseSpell 292](../enemies.js#L292) · [insideThreat 348](../enemies.js#L348) · [updateMarks 359](../enemies.js#L359) · [fieldSpells 407](../enemies.js#L407) · [pickEnemySkill 421](../enemies.js#L421) · [freezeMob 454](../enemies.js#L454) · [breakIce 462](../enemies.js#L462) · [shiftEnemy 467](../enemies.js#L467) · [distantCommon 474](../enemies.js#L474) · [beyondView 481](../enemies.js#L481) · [returnToField 485](../enemies.js#L485) · [neighborOffsets 499](../enemies.js#L499) · [moveEnemies 500](../enemies.js#L500) · [drawThreats 656](../enemies.js#L656) · [packFrames 735](../enemies.js#L735) · [eclipseSheet 750](../enemies.js#L750) · [prepareEclipse 772](../enemies.js#L772) · [prepareFalls 786](../enemies.js#L786) · [tintedFrames 817](../enemies.js#L817) · [drawMobFrame 853](../enemies.js#L853) · [drawEnemy 876](../enemies.js#L876)

### [menus.js](../menus.js)

[mountMenuTips 4](../menus.js#L4) · [hide 7](../menus.js#L7) · [show 12](../menus.js#L12) · [icon 52](../menus.js#L52) · [action 55](../menus.js#L55) · [heading 58](../menus.js#L58) · [bag 61](../menus.js#L61) · [routePreviews 71](../menus.js#L71) · [routePreview 72](../menus.js#L72) · [expedition 82](../menus.js#L82) · [kafraMenu 114](../menus.js#L114) · [guide 131](../menus.js#L131) · [showStats 147](../menus.js#L147) · [editStats 197](../menus.js#L197) · [applyStats 214](../menus.js#L214) · [drawPortrait 227](../menus.js#L227) · [habitats 234](../menus.js#L234) · [monsterDetails 254](../menus.js#L254) · [materialSlots 262](../menus.js#L262) · [albumFrom 271](../menus.js#L271) · [album 272](../menus.js#L272) · [pause 313](../menus.js#L313) · [finish 325](../menus.js#L325) · [newFinds 357](../menus.js#L357) · [journalSummary 363](../menus.js#L363) · [showSummary 383](../menus.js#L383) · [confirmReset 403](../menus.js#L403) · [back 412](../menus.js#L412) · [onMenuClick 450](../menus.js#L450)

### [inventory.js](../inventory.js)

[bagTabs 3](../inventory.js#L3) · [storageTabs 6](../inventory.js#L6) · [inStorage 7](../inventory.js#L7) · [storageType 8](../inventory.js#L8) · [bagOutfit 13](../inventory.js#L13) · [bagTab 14](../inventory.js#L14) · [selectedSlot 15](../inventory.js#L15) · [bagOrder 16](../inventory.js#L16) · [filterEquipment 17](../inventory.js#L17) · [usableView 18](../inventory.js#L18) · [blockedBatch 19](../inventory.js#L19) · [bagOrders 20](../inventory.js#L20) · [bagNames 21](../inventory.js#L21) · [bagText 22](../inventory.js#L22) · [materialUses 23](../inventory.js#L23) · [sortItems 34](../inventory.js#L34) · [smithUid 63](../inventory.js#L63) · [smithOrders 64](../inventory.js#L64) · [zenyLabel 65](../inventory.js#L65) · [gearSlotsInBag 67](../inventory.js#L67) · [inventorySlots 77](../inventory.js#L77) · [gearButton 96](../inventory.js#L96) · [supplyButton 99](../inventory.js#L99) · [bagGrid 102](../inventory.js#L102) · [gearBonuses 121](../inventory.js#L121) · [pieceType 128](../inventory.js#L128) · [placeFor 132](../inventory.js#L132) · [planJob 137](../inventory.js#L137) · [equipBlock 141](../inventory.js#L141) · [usableNow 153](../inventory.js#L153) · [pieceDetails 157](../inventory.js#L157) · [slotDetails 203](../inventory.js#L203) · [mannequin 248](../inventory.js#L248) · [bagTitle 275](../inventory.js#L275) · [renderInventory 280](../inventory.js#L280) · [withKafra 300](../inventory.js#L300) · [openBag 301](../inventory.js#L301) · [moveKafraBatch 375](../inventory.js#L375) · [inventoryAction 405](../inventory.js#L405) · [saveGear 451](../inventory.js#L451) · [inspectPiece 459](../inventory.js#L459) · [modifyEquipment 466](../inventory.js#L466) · [bindGearDrag 498](../inventory.js#L498) · [stockLabel 521](../inventory.js#L521) · [forgePrice 525](../inventory.js#L525) · [forgeDetails 535](../inventory.js#L535) · [catalogMenu 557](../inventory.js#L557) · [workshopTab 592](../inventory.js#L592) · [hatMenu 593](../inventory.js#L593) · [smithMenu 623](../inventory.js#L623) · [onGearClick 640](../inventory.js#L640)

### [progression.js](../progression.js)

[talents 3](../progression.js#L3) · [soulStats 8](../progression.js#L8) · [soulRank 13](../progression.js#L13) · [soulBonus 14](../progression.js#L14) · [talentLimit 15](../progression.js#L15) · [talentIds 16](../progression.js#L16) · [normalizeTalents 17](../progression.js#L17) · [buyTalent 20](../progression.js#L20) · [rankPrice 32](../progression.js#L32) · [talentPrice 36](../progression.js#L36) · [migrateRanks 38](../progression.js#L38) · [talentMenu 48](../progression.js#L48) · [upgradesMenu 59](../progression.js#L59) · [gachaMenu 73](../progression.js#L73) · [initRoster 97](../progression.js#L97) · [possibleJobs 148](../progression.js#L148) · [drawTable 152](../progression.js#L152) · [rollDraw 160](../progression.js#L160) · [grantDraw 173](../progression.js#L173) · [awardDraw 194](../progression.js#L194) · [revealDraw 200](../progression.js#L200) · [promotionOptions 224](../progression.js#L224) · [showPromotion 236](../progression.js#L236) · [promote 252](../progression.js#L252) · [roster 275](../progression.js#L275) · [selectCharacter 302](../progression.js#L302)

### [stylist.js](../stylist.js)

[defaultLook 4](../stylist.js#L4) · [avatarAtlases 5](../stylist.js#L5) · [normalizeLook 9](../stylist.js#L9) · [appearanceOf 12](../stylist.js#L12) · [drawSalonTile 15](../stylist.js#L15) · [stylistMenu 21](../stylist.js#L21) · [preview 50](../stylist.js#L50) · [refresh 55](../stylist.js#L55)

### [cities.js](../cities.js)

[cities 4](../cities.js#L4) · [townMap 57](../cities.js#L57) · [districtAt 58](../cities.js#L58) · [inStreet 61](../cities.js#L61) · [cityWalkable 69](../cities.js#L69) · [moveInCity 77](../cities.js#L77) · [cityRadar 88](../cities.js#L88)

### [streets.js](../streets.js)

[streetOpen 4](../streets.js#L4) · [streetLine 5](../streets.js#L5) · [cityPath 13](../streets.js#L13) · [visit 17](../streets.js#L17) · [expand 25](../streets.js#L25) · [walking 50](../streets.js#L50) · [walkTo 51](../streets.js#L51) · [stepOnStreet 63](../streets.js#L63)

### [town.js](../town.js)

[serviceDialogs 4](../town.js#L4) · [townServices 5](../town.js#L5) · [resident 7](../town.js#L7) · [serviceLabel 8](../town.js#L8) · [neighbors 13](../town.js#L13) · [canTalk 16](../town.js#L16) · [atService 19](../town.js#L19) · [closestService 22](../town.js#L22) · [speak 25](../town.js#L25) · [updateSquare 32](../town.js#L32) · [drawResidents 61](../town.js#L61) · [guildReady 89](../town.js#L89) · [recordJobPeak 90](../town.js#L90) · [materialSources 96](../town.js#L96) · [missingLabel 99](../town.js#L99) · [baseMissionIds 102](../town.js#L102) · [missionIds 103](../town.js#L103) · [creditBaseQuests 104](../town.js#L104) · [questState 116](../town.js#L116) · [completeQuest 131](../town.js#L131) · [guildTab 146](../town.js#L146) · [orderCard 147](../town.js#L147) · [boardContent 178](../town.js#L178) · [tickBoard 183](../town.js#L183) · [handleBoard 193](../town.js#L193) · [guildMenu 224](../town.js#L224) · [missionContent 248](../town.js#L248)

### [ramas.js](../ramas.js)

[branchPools 4](../ramas.js#L4) · [branchNames 10](../ramas.js#L10) · [branchKind 11](../ramas.js#L11) · [branchWindow 15](../ramas.js#L15) · [seedBranch 18](../ramas.js#L18) · [branchSpawn 28](../ramas.js#L28) · [startBranch 51](../ramas.js#L51) · [branchPrize 70](../ramas.js#L70) · [endBranch 87](../ramas.js#L87) · [branchDeath 100](../ramas.js#L100) · [branchTick 106](../ramas.js#L106) · [branchTitle 150](../ramas.js#L150) · [branchTarget 156](../ramas.js#L156) · [drawBranch 166](../ramas.js#L166) · [moveRunner 172](../ramas.js#L172)

### [world.js](../world.js)

[miniPool 2](../world.js#L2) · [itinerary 5](../world.js#L5) · [branchLeaders 11](../world.js#L11) · [currentSector 12](../world.js#L12) · [groundScale 18](../world.js#L18) · [arena 19](../world.js#L19) · [arrival 20](../world.js#L20) · [sizeArena 22](../world.js#L22) · [arenaPoint 31](../world.js#L31) · [fieldX 32](../world.js#L32) · [fieldY 33](../world.js#L33) · [clearOfTrees 34](../world.js#L34) · [clearSite 35](../world.js#L35) · [fallbackLandSeed 36](../world.js#L36) · [loadSector 37](../world.js#L37) · [fieldImage 65](../world.js#L65) · [sectorLength 67](../world.js#L67) · [sectorTime 68](../world.js#L68) · [routeTime 69](../world.js#L69) · [useWarp 70](../world.js#L70) · [openPortal 75](../world.js#L75) · [drawPortal 91](../world.js#L91) · [mapProgress 111](../world.js#L111) · [threatSteps 113](../world.js#L113) · [threatLevel 114](../world.js#L114) · [reinforceMob 119](../world.js#L119) · [refreshThreat 129](../world.js#L129) · [pressureLevel 136](../world.js#L136) · [pressureAt 140](../world.js#L140) · [mobLimit 144](../world.js#L144) · [waveRate 145](../world.js#L145) · [patrolSight 146](../world.js#L146) · [treasureSites 147](../world.js#L147) · [seedField 149](../world.js#L149) · [scatterPatrols 174](../world.js#L174) · [reinforcementPoint 195](../world.js#L195) · [fieldWaves 219](../world.js#L219) · [crossMap 239](../world.js#L239) · [addChest 274](../world.js#L274) · [randomMaterials 286](../world.js#L286) · [checkTreasure 290](../world.js#L290) · [drawChests 312](../world.js#L312) · [chestInRange 323](../world.js#L323) · [drawRadar 324](../world.js#L324)

### [journal.js](../journal.js)

[orderDelay 4](../journal.js#L4) · [orderSlots 5](../journal.js#L5) · [orderBook 10](../journal.js#L10) · [orderPrizes 18](../journal.js#L18) · [orderText 21](../journal.js#L21) · [orderReward 27](../journal.js#L27) · [journalZones 28](../journal.js#L28) · [speciesMaterials 29](../journal.js#L29) · [journalMaterials 31](../journal.js#L31) · [initJournal 33](../journal.js#L33) · [orderState 53](../journal.js#L53) · [activeOrders 61](../journal.js#L61) · [acceptOrder 65](../journal.js#L65) · [settleOrder 72](../journal.js#L72) · [creditOrder 83](../journal.js#L83) · [journalSnapshot 102](../journal.js#L102)

### [midgard.js](../midgard.js)

[routes 4](../midgard.js#L4) · [routeOpen 5](../midgard.js#L5) · [initPassport 6](../midgard.js#L6) · [weighted 28](../midgard.js#L28) · [albumNames 33](../midgard.js#L33) · [miniSpecies 34](../midgard.js#L34) · [albumGroups 35](../midgard.js#L35) · [albumPool 41](../midgard.js#L41) · [albumWeight 44](../midgard.js#L44) · [consumeAlbum 48](../midgard.js#L48) · [albumButtons 56](../midgard.js#L56) · [bookMenu 60](../midgard.js#L60) · [albumOdds 78](../midgard.js#L78) · [mysticalChance 79](../midgard.js#L79) · [victoryEligible 80](../midgard.js#L80) · [recordVictory 84](../midgard.js#L84) · [travelReport 99](../midgard.js#L99) · [archiveReady 108](../midgard.js#L108) · [archiveCard 109](../midgard.js#L109) · [archiveReport 117](../midgard.js#L117) · [advanceArchive 124](../midgard.js#L124) · [handleArchive 132](../midgard.js#L132) · [journeyNotice 137](../midgard.js#L137)

### [relics.js](../relics.js)

[qualityOdds 4](../relics.js#L4) · [qualities 10](../relics.js#L10) · [tierOdds 11](../relics.js#L11) · [rollBand 12](../relics.js#L12) · [rollQuality 16](../relics.js#L16) · [effectText 21](../relics.js#L21) · [affixCatalog 36](../relics.js#L36) · [affixable 50](../relics.js#L50) · [optionsFor 51](../relics.js#L51) · [normalizeLoot 55](../relics.js#L55) · [makePrize 66](../relics.js#L66) · [affixLabel 81](../relics.js#L81) · [pieceLabel 87](../relics.js#L87) · [equipmentComparison 93](../relics.js#L93) · [geffenOptions 107](../relics.js#L107) · [showGeffenChoice 115](../relics.js#L115) · [claimGeffen 125](../relics.js#L125) · [chooseGeffenPrize 132](../relics.js#L132) · [earnMark 142](../relics.js#L142) · [cashMarks 149](../relics.js#L149) · [trackSteps 155](../relics.js#L155) · [resolveStep 164](../relics.js#L164) · [refreshMovementTraits 175](../relics.js#L175) · [resetChangedTraits 180](../relics.js#L180) · [effectiveHit 187](../relics.js#L187) · [effectiveFlee 190](../relics.js#L190) · [activateTrait 193](../relics.js#L193) · [recoverTrait 198](../relics.js#L198) · [basicTraits 201](../relics.js#L201) · [afterBasic 208](../relics.js#L208) · [traitDamage 217](../relics.js#L217)

### [provisions.js](../provisions.js)

[fieldOdds 3](../provisions.js#L3) · [fieldItems 4](../provisions.js#L4) · [fieldItem 9](../provisions.js#L9) · [healDrop 17](../provisions.js#L17) · [rollGrade 23](../provisions.js#L23) · [potionHeal 27](../provisions.js#L27) · [takeFieldItem 30](../provisions.js#L30) · [fieldModifiers 65](../provisions.js#L65) · [canLand 72](../provisions.js#L72) · [flyWing 80](../provisions.js#L80) · [wingLanding 93](../provisions.js#L93) · [travelHUD 125](../provisions.js#L125)

### [bars.js](../bars.js)

[hudBars 4](../bars.js#L4) · [persist 16](../bars.js#L16) · [label 19](../bars.js#L19) · [keyIndex 22](../bars.js#L22) · [shortcut 27](../bars.js#L27) · [space 35](../bars.js#L35) · [position 38](../bars.js#L38) · [layout 45](../bars.js#L45) · [bind 50](../bars.js#L50) · [mount 72](../bars.js#L72) · [options 82](../bars.js#L82)

### [music.js](../music.js)

[radio 4](../music.js#L4) · [scores 7](../music.js#L7) · [scoreIds 13](../music.js#L13) · [all 15](../music.js#L15) · [prontera 20](../music.js#L20) · [level 21](../music.js#L21) · [history 28](../music.js#L28) · [persist 29](../music.js#L29) · [resizeTitle 32](../music.js#L32) · [paint 38](../music.js#L38) · [seekDisplay 62](../music.js#L62) · [sync 72](../music.js#L72) · [queue 84](../music.js#L84) · [changeScene 87](../music.js#L87) · [fade 93](../music.js#L93) · [choose 106](../music.js#L106) · [environment 116](../music.js#L116) · [step 132](../music.js#L132) · [display 145](../music.js#L145) · [toggle 153](../music.js#L153) · [mount 159](../music.js#L159) · [open 189](../music.js#L189)

### [ambience.js](../ambience.js)

[soundscape 4](../ambience.js#L4) · [reset 7](../ambience.js#L7) · [volume 15](../ambience.js#L15) · [sync 19](../ambience.js#L19) · [update 25](../ambience.js#L25) · [score 37](../ambience.js#L37) · [coin 48](../ambience.js#L48)

### [effects.js](../effects.js)

[flash 3](../effects.js#L3) · [skillVisual 6](../effects.js#L6) · [monsterVisual 16](../effects.js#L16) · [drawIce 23](../effects.js#L23) · [drawSpell 37](../effects.js#L37)

### [drops.js](../drops.js)

[collectLoot 4](../drops.js#L4) · [drop 17](../drops.js#L17) · [chestOdds 41](../drops.js#L41) · [scatterChest 42](../drops.js#L42) · [takeTreasure 76](../drops.js#L76) · [recordMaterial 90](../drops.js#L90) · [takeDrop 95](../drops.js#L95) · [updateDrops 127](../drops.js#L127) · [recoverDrops 139](../drops.js#L139) · [lootIcon 145](../drops.js#L145) · [drawDrops 163](../drops.js#L163)

### [online-config.js](../online-config.js)

[onlineConfig 3](../online-config.js#L3)

### [profiles.js](../profiles.js)

[restoreProfile 4](../profiles.js#L4) · [check 8](../profiles.js#L8) · [inspect 11](../profiles.js#L11)

### [accounts.js](../accounts.js)

[accounts 4](../accounts.js#L4) · [library 13](../accounts.js#L13) · [rpc 23](../accounts.js#L23) · [summary 28](../accounts.js#L28) · [status 32](../accounts.js#L32) · [refresh 40](../accounts.js#L40) · [cache 60](../accounts.js#L60) · [save 64](../accounts.js#L64) · [read 73](../accounts.js#L73) · [flush 79](../accounts.js#L79) · [presence 114](../accounts.js#L114) · [tick 126](../accounts.js#L126) · [install 135](../accounts.js#L135) · [disconnect 141](../accounts.js#L141) · [logout 148](../accounts.js#L148) · [ownTab 160](../accounts.js#L160) · [login 169](../accounts.js#L169) · [download 227](../accounts.js#L227) · [message 235](../accounts.js#L235) · [previewFile 242](../accounts.js#L242) · [applyFile 250](../accounts.js#L250) · [sync 258](../accounts.js#L258) · [resolve 269](../accounts.js#L269) · [handle 286](../accounts.js#L286) · [task 307](../accounts.js#L307) · [panel 324](../accounts.js#L324) · [open 376](../accounts.js#L376)

### [game.js](../game.js)

[scene 4](../game.js#L4) · [ctx 5](../game.js#L5) · [map 6](../game.js#L6) · [TAU 7](../game.js#L7) · [clamp 8](../game.js#L8) · [dist 9](../game.js#L9) · [direction 10](../game.js#L10) · [formatTime 11](../game.js#L11) · [images 12](../game.js#L12) · [keys 13](../game.js#L13) · [view 14](../game.js#L14) · [mapId 15](../game.js#L15) · [enemies 17](../game.js#L17) · [muted 18](../game.js#L18) · [profile 19](../game.js#L19) · [saveKey 20](../game.js#L20) · [unsavedLoot 29](../game.js#L29) · [saveInventory 31](../game.js#L31) · [resetProgress 43](../game.js#L43) · [recalculate 63](../game.js#L63) · [start 78](../game.js#L78) · [baseWaveFactor 138](../game.js#L138) · [waveDensity 147](../game.js#L147) · [earnExperience 148](../game.js#L148) · [progress 170](../game.js#L170) · [sounds 206](../game.js#L206) · [playTeleport 207](../game.js#L207) · [play 211](../game.js#L211) · [updateSound 224](../game.js#L224) · [toggleSound 231](../game.js#L231) · [notify 239](../game.js#L239) · [resetInput 245](../game.js#L245) · [showDialog 251](../game.js#L251) · [closeDialog 267](../game.js#L267) · [moveHero 378](../game.js#L378) · [pushFrom 421](../game.js#L421) · [floatText 429](../game.js#L429) · [ring 434](../game.js#L434) · [physicalChance 437](../game.js#L437) · [rollAttack 440](../game.js#L440) · [defenseFactor 443](../game.js#L443) · [hurt 446](../game.js#L446) · [basicFactor 470](../game.js#L470) · [damageRange 473](../game.js#L473) · [damageMob 478](../game.js#L478) · [nearestMonster 549](../game.js#L549) · [arrow 573](../game.js#L573) · [meleeArc 576](../game.js#L576) · [drawWindup 582](../game.js#L582) · [basicStrike 594](../game.js#L594) · [resolveBasic 598](../game.js#L598) · [swing 628](../game.js#L628) · [autoAttack 634](../game.js#L634) · [update 656](../game.js#L656) · [spriteSource 713](../game.js#L713) · [spriteAtlas 716](../game.js#L716) · [drawCloak 722](../game.js#L722) · [sprite 728](../game.js#L728) · [updateCharacter 776](../game.js#L776) · [setText 793](../game.js#L793) · [gauge 797](../game.js#L797) · [setHidden 806](../game.js#L806) · [updateHUD 810](../game.js#L810) · [resize 849](../game.js#L849) · [follow 861](../game.js#L861) · [ellipse 872](../game.js#L872) · [shadow 878](../game.js#L878) · [label 882](../game.js#L882) · [spark 892](../game.js#L892) · [drawFountain 904](../game.js#L904) · [drawTown 930](../game.js#L930) · [drawHero 943](../game.js#L943) · [drawEffect 989](../game.js#L989) · [drawField 1061](../game.js#L1061) · [miniMap 1105](../game.js#L1105) · [draw 1126](../game.js#L1126) · [lastFrame 1146](../game.js#L1146) · [animate 1147](../game.js#L1147) · [init 1160](../game.js#L1160) · [loadImages 1165](../game.js#L1165)

### [tests.cjs](../tests.cjs)

[assert 4](../tests.cjs#L4) · [fs 5](../tests.cjs#L5) · [path 6](../tests.cjs#L6) · [vm 7](../tests.cjs#L7) · [read 8](../tests.cjs#L8) · [noop 9](../tests.cjs#L9) · [canvas 10](../tests.cjs#L10) · [node 13](../tests.cjs#L13) · [env 16](../tests.cjs#L16) · [checks 26](../tests.cjs#L26) · [visitNpc 28](../tests.cjs#L28) · [professionChecks 923](../tests.cjs#L923) · [spend 943](../tests.cjs#L943) · [journalChecks 1018](../tests.cjs#L1018) · [walkChecks 1101](../tests.cjs#L1101) · [easyChecks 1123](../tests.cjs#L1123) · [contactChecks 1143](../tests.cjs#L1143) · [cadenceChecks 1174](../tests.cjs#L1174) · [arenaChecks14 1211](../tests.cjs#L1211) · [threatChecks 1244](../tests.cjs#L1244) · [pilotChecks 1326](../tests.cjs#L1326)

### [geografia.cjs](../geografia.cjs)

[vm 4](../geografia.cjs#L4) · [env 5](../geografia.cjs#L5) · [checkGeography 7](../geografia.cjs#L7) · [checkRiver 77](../geografia.cjs#L77) · [trace 169](../geografia.cjs#L169)

### [balance.cjs](../balance.cjs)

[fs 3](../balance.cjs#L3) · [env 4](../balance.cjs#L4) · [audit 5](../balance.cjs#L5) · [structuredCopy 310](../balance.cjs#L310) · [arenaChecks 386](../balance.cjs#L386) · [performanceChecks 480](../balance.cjs#L480) · [cardChecks 521](../balance.cjs#L521) · [skillOfferChecks 591](../balance.cjs#L591) · [wizardDelivery 618](../balance.cjs#L618) · [musicalChecks 639](../balance.cjs#L639) · [audioChecks 697](../balance.cjs#L697)

### [navegador.cjs](../navegador.cjs)

[fs 3](../navegador.cjs#L3) · [assert 6](../navegador.cjs#L6) · [browser 8](../navegador.cjs#L8) · [check 11](../navegador.cjs#L11) · [js 64](../navegador.cjs#L64) · [capture 69](../navegador.cjs#L69) · [checkStart 254](../navegador.cjs#L254) · [checkAtlas 331](../navegador.cjs#L331) · [captureBridge 372](../navegador.cjs#L372) · [captureMap 384](../navegador.cjs#L384)

### [evaluar.cjs](../evaluar.cjs)

[vm 4](../evaluar.cjs#L4) · [env 5](../evaluar.cjs#L5) · [baseXP 6](../evaluar.cjs#L6) · [characterXP 7](../evaluar.cjs#L7) · [jobXP 8](../evaluar.cjs#L8) · [chance 9](../evaluar.cjs#L9) · [levels 10](../evaluar.cjs#L10) · [minutes 11](../evaluar.cjs#L11) · [levelAt 12](../evaluar.cjs#L12) · [trial 13](../evaluar.cjs#L13) · [simulate 85](../evaluar.cjs#L85) · [report 93](../evaluar.cjs#L93)

### [economia.cjs](../economia.cjs)

[vm 3](../economia.cjs#L3) · [study 4](../economia.cjs#L4) · [collect 14](../economia.cjs#L14) · [regionStudy 43](../economia.cjs#L43) · [selectedStudy 92](../economia.cjs#L92)

### [indexar-bgm.cjs](../indexar-bgm.cjs)

[fs 3](../indexar-bgm.cjs#L3) · [dir 4](../indexar-bgm.cjs#L4) · [title 5](../indexar-bgm.cjs#L5) · [tracks 19](../indexar-bgm.cjs#L19)

### [recursos/indexar.cjs](../recursos/indexar.cjs)

[fs 3](../recursos/indexar.cjs#L3) · [root 4](../recursos/indexar.cjs#L4) · [files 5](../recursos/indexar.cjs#L5) · [get 6](../recursos/indexar.cjs#L6) · [decode 7](../recursos/indexar.cjs#L7) · [original 8](../recursos/indexar.cjs#L8) · [scan 11](../recursos/indexar.cjs#L11) · [read 26](../recursos/indexar.cjs#L26) · [chunk 31](../recursos/indexar.cjs#L31) · [tile 37](../recursos/indexar.cjs#L37) · [pixels 38](../recursos/indexar.cjs#L38) · [thumb 39](../recursos/indexar.cjs#L39) · [sheet 40](../recursos/indexar.cjs#L40) · [firstFrame 49](../recursos/indexar.cjs#L49) · [part 51](../recursos/indexar.cjs#L51) · [rows 93](../recursos/indexar.cjs#L93) · [paired 94](../recursos/indexar.cjs#L94) · [summary 127](../recursos/indexar.cjs#L127)

### [recursos/profesiones.cjs](../recursos/profesiones.cjs)

[fs 3](../recursos/profesiones.cjs#L3) · [root 4](../recursos/profesiones.cjs#L4) · [regionsOnly 5](../recursos/profesiones.cjs#L5) · [files 6](../recursos/profesiones.cjs#L6) · [kr 7](../recursos/profesiones.cjs#L7) · [bases 8](../recursos/profesiones.cjs#L8) · [png 12](../recursos/profesiones.cjs#L12) · [chunk 13](../recursos/profesiones.cjs#L13) · [itemsDir 25](../recursos/profesiones.cjs#L25) · [bmp 26](../recursos/profesiones.cjs#L26) · [icon 27](../recursos/profesiones.cjs#L27) · [exportBitmap 30](../recursos/profesiones.cjs#L30) · [read 57](../recursos/profesiones.cjs#L57) · [int 78](../recursos/profesiones.cjs#L78) · [pose 98](../recursos/profesiones.cjs#L98) · [width 119](../recursos/profesiones.cjs#L119) · [u 120](../recursos/profesiones.cjs#L120) · [paint 121](../recursos/profesiones.cjs#L121) · [bodies 138](../recursos/profesiones.cjs#L138) · [sexes 139](../recursos/profesiones.cjs#L139) · [costume 142](../recursos/profesiones.cjs#L142) · [hair 230](../recursos/profesiones.cjs#L230) · [add 243](../recursos/profesiones.cjs#L243) · [regionalMobs 259](../recursos/profesiones.cjs#L259) · [originalMobs 262](../recursos/profesiones.cjs#L262) · [poses 264](../recursos/profesiones.cjs#L264) · [regionFrame 265](../recursos/profesiones.cjs#L265) · [counts 273](../recursos/profesiones.cjs#L273)

### [recursos/terrenos.cjs](../recursos/terrenos.cjs)

[fs 3](../recursos/terrenos.cjs#L3) · [assert 4](../recursos/terrenos.cjs#L4) · [root 5](../recursos/terrenos.cjs#L5) · [read 6](../recursos/terrenos.cjs#L6) · [selections 7](../recursos/terrenos.cjs#L7) · [cols 13](../recursos/terrenos.cjs#L13) · [tiles 14](../recursos/terrenos.cjs#L14) · [bitmap 15](../recursos/terrenos.cjs#L15) · [terrainData 30](../recursos/terrenos.cjs#L30) · [component 40](../recursos/terrenos.cjs#L40) · [korean 74](../recursos/terrenos.cjs#L74) · [ledge 75](../recursos/terrenos.cjs#L75) · [foliage 114](../recursos/terrenos.cjs#L114) · [first 116](../recursos/terrenos.cjs#L116) · [height 117](../recursos/terrenos.cjs#L117) · [paint 119](../recursos/terrenos.cjs#L119) · [mw 139](../recursos/terrenos.cjs#L139) · [sand 141](../recursos/terrenos.cjs#L141) · [tones 155](../recursos/terrenos.cjs#L155) · [chunk 187](../recursos/terrenos.cjs#L187) · [header 193](../recursos/terrenos.cjs#L193) · [output 195](../recursos/terrenos.cjs#L195)

### [recursos/riberas.cjs](../recursos/riberas.cjs)

[fs 5](../recursos/riberas.cjs#L5) · [assert 6](../recursos/riberas.cjs#L6) · [data 7](../recursos/riberas.cjs#L7) · [width 8](../recursos/riberas.cjs#L8) · [bitmap 9](../recursos/riberas.cjs#L9) · [model 23](../recursos/riberas.cjs#L23) · [uint 28](../recursos/riberas.cjs#L28) · [real 29](../recursos/riberas.cjs#L29) · [render 50](../recursos/riberas.cjs#L50) · [triangle 53](../recursos/riberas.cjs#L53) · [bridge 85](../recursos/riberas.cjs#L85) · [scenery 107](../recursos/riberas.cjs#L107) · [tiles 122](../recursos/riberas.cjs#L122) · [flora 144](../recursos/riberas.cjs#L144) · [chunk 151](../recursos/riberas.cjs#L151) · [header 157](../recursos/riberas.cjs#L157) · [output 159](../recursos/riberas.cjs#L159)

### [recursos/habilidades.cjs](../recursos/habilidades.cjs)

[fs 3](../recursos/habilidades.cjs#L3) · [dir 4](../recursos/habilidades.cjs#L4) · [read 5](../recursos/habilidades.cjs#L5) · [proposal 6](../recursos/habilidades.cjs#L6) · [defined 7](../recursos/habilidades.cjs#L7) · [aliases 8](../recursos/habilidades.cjs#L8) · [symbols 9](../recursos/habilidades.cjs#L9) · [skills 31](../recursos/habilidades.cjs#L31)
