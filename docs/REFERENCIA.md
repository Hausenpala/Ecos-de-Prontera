# Índice técnico de Ecos de Prontera

[Manual](../README.md) · [Mantenimiento](MANTENIMIENTO.md) · Generado por [indice.cjs](indice.cjs).

Regenerar con node Survivors/docs/indice.cjs --actualizar desde data. Sin argumento comprueba si hay diferencias. Buscar por identificador si el editor ignora los números de línea.

21 profesiones, 123 habilidades definidas, 45 enemigos, 81 modelos y 32 suministros.

[Profesiones](#profesiones) · [Habilidades](#habilidades) · [Regiones](#regiones) · [Enemigos](#enemigos) · [Hechizos enemigos](#hechizos-enemigos) · [Equipo](#equipo) · [Suministros](#suministros) · [Animaciones](#animaciones) · [DOM](#dom) · [Funciones](#funciones)

## Profesiones

Valores antes de equipo y atributos. El orden de las habilidades sigue paths. Knight con lanza recibe kn_pierce en lugar de la firma predeterminada.

| ID | Nombre | Anterior | HP / SP | Rango / intervalo | Firma | Arma inicial de familia |
| --- | --- | --- | --- | --- | --- | --- |
| novice | Novice | — | 64 / 26 | 118 / 1.09 | nv_basic | training |
| super | Super Novice | novice | 65 / 33 | 128 / 1.04 | al_heal | training |
| hyper | Expanded Super Novice | super | 65 / 39 | 136 / 1 | sanctuary | training |
| thief | Thief | — | 60 / 29 | 69 / 0.81 | tf_double | knife |
| assassin | Assassin | thief | 68 / 37 | 86 / 0.76 | as_sonicblow | knife |
| cross | Assassin Cross | assassin | 74 / 46 | 92 / 0.72 | asc_breaker | knife |
| sword | Warrior | — | 83 / 26 | 78 / 0.99 | sm_bash | blade |
| knight | Knight | sword | 90 / 29 | 84 / 0.93 | kn_bowlingbash | blade |
| lord | Lord Knight | knight | 97 / 34 | 89 / 0.9 | lk_aurablade | blade |
| archer | Archer | — | 64 / 28 | 184 / 1.06 | ac_double | bow |
| hunter | Hunter | archer | 68 / 32 | 194 / 0.98 | ht_falcon | bow |
| sniper | Sniper | hunter | 73 / 38 | 206 / 0.95 | sn_sight | bow |
| bard | Bard | archer | 66 / 41 | 162 / 1.03 | ba_musicalstrike + ba_poembragi | bow |
| clown | Clown | bard | 71 / 49 | 175 / 0.98 | cg_arrowvulcan | bow |
| dancer | Dancer | archer | 72 / 36 | 160 / 0.94 | dc_throwarrow + dc_fortunekiss | bow |
| gypsy | Gypsy | dancer | 77 / 44 | 168 / 0.91 | cg_arrowvulcan | bow |
| mage | Mage | — | 55 / 43 | 61 / 1.17 | mg_firebolt | rod |
| wizard | Wizard | mage | 58 / 48 | 65 / 1.13 | wz_jupitel | rod |
| high | High Wizard | wizard | 62 / 56 | 68 / 1.11 | hw_magicpower | rod |
| sage | Sage | mage | 63 / 46 | 68 / 1.04 | sa_autospell | rod |
| professor | Professor | sage | 68 / 52 | 72 / 1 | pf_doublecasting | rod |


## Habilidades

El ID enlaza al registro. Costes y tiempos base del rango 1 al máximo, antes de modificadores. Arma, alcance y objetivos se resuelven aparte. Ver [Combate](COMBATE.md).

### Novice (novice)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [nv_basic](../skills.js#L170) | Basic Skill | Pasiva · firma | 10 | — | — | — | — | — | [nv_basic](../assets/nv_basic.png) |
| [nv_firstaid](../skills.js#L171) | First Aid | Auto | 5 | — | — | 3 | 8 | 0 | [nv_firstaid](../assets/nv_firstaid.png) |

### Thief (thief)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [tf_double](../skills.js#L179) | Double Attack | Pasiva · firma | 5 | — | — | — | — | — | [tf_double](../assets/tf_double.png) |
| [tf_miss](../skills.js#L178) | Improve Dodge | Pasiva | 4 | — | — | — | — | — | [tf_miss](../assets/tf_miss.png) |
| [tf_steal](../skills.js#L182) | Steal | Pasiva | 5 | — | — | — | — | — | [tf_steal](../assets/tf_steal.png) |
| [tf_hiding](../skills.js#L183) | Hiding | Auto | 3 | — | — | 5 | 14 | 0 | [tf_hiding](../assets/tf_hiding.png) |
| [tf_invenom](../skills.js#L180) | Envenom | Auto | 5 | Veneno | — | 7 | 5 | 0 | [tf_invenom](../assets/tf_invenom.png) |
| [detox](../skills.js#L382) | Detoxify | Auto | 1 | — | — | 4 | 6 | 0 | [tf_detoxify](../assets/tf_detoxify.png) |
| [tf_pickstone](../skills.js#L221) | Recolector | Pasiva | 5 | — | — | — | — | — | [tf_pickstone](../assets/tf_pickstone.png) |
| [tf_throwstone](../skills.js#L176) | Throw Stone | Auto | 5 | Neutral | — | 2 | 2.7 | 0.2 | [tf_throwstone](../assets/tf_throwstone.png) |
| [ricochet](../skills.js#L219) | Rebote | Pasiva | 5 | — | tf_throwstone 1 | — | — | — | [tf_throwstone](../assets/tf_throwstone.png) |

### Assassin (assassin)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [as_sonicblow](../skills.js#L187) | Sonic Blow | Auto · firma | 5 | — | — | 9 → 13 | 4.6 | 0 | [as_sonicblow](../assets/as_sonicblow.png) |
| [as_katar](../skills.js#L186) | Katar Mastery | Pasiva | 5 | — | — | — | — | — | [as_katar](../assets/as_katar.png) |
| [as_grimtooth](../skills.js#L189) | Grimtooth | Auto | 5 | — | as_sonicblow 2, tf_hiding 1 | 9 | 3.9 | 0.18 | [as_grimtooth](../assets/as_grimtooth.png) |
| [as_enchantpoison](../skills.js#L198) | Enchant Poison | Auto | 4 | — | tf_invenom 1 | 7 | 17 | 0 | [as_enchantpoison](../assets/as_enchantpoison.png) |
| [as_venomdust](../skills.js#L200) | Venom Dust | Auto | 5 | Veneno | tf_invenom 2 | 12 | 7 | 0.24 | [as_venomdust](../assets/as_venomdust.png) |
| [as_venomknife](../skills.js#L203) | Venom Knife | Auto | 5 | Veneno | — | 4 | 2.2 | 0 | [as_venomknife](../assets/as_venomknife.png) |
| [as_cloaking](../skills.js#L205) | Cloaking | Auto | 4 | — | tf_hiding 1 | 8 | 15 | 0 | [as_cloaking](../assets/as_cloaking.png) |

### Assassin Cross (cross)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [asc_breaker](../skills.js#L207) | Soul Breaker | Auto · firma | 5 | — | — | 11 → 15 | 4.3 | 0.32 | [asc_breaker](../assets/asc_breaker.png) |
| [asc_edp](../skills.js#L213) | Enchant Deadly Poison | Auto | 5 | — | as_enchantpoison 1 | 16 | 17 | 0.24 | [asc_edp](../assets/asc_edp.png) |
| [asc_meteorassault](../skills.js#L215) | Meteor Assault | Auto | 5 | — | as_sonicblow 2 | 14 | 5 | 0.22 | [asc_meteorassault](../assets/asc_meteorassault.png) |
| [asc_katar](../skills.js#L218) | Advanced Katar Mastery | Pasiva | 5 | — | as_katar 2 | — | — | — | [asc_katar](../assets/asc_katar.png) |

### Super Novice (super)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [al_heal](../skills.js#L224) | Heal | Auto · firma | 5 | — | — | 8 → 12 | 7 | 0.4 | [al_heal](../assets/al_heal.png) |
| [nv_trickdead](../skills.js#L173) | Play Dead | Manual | 3 | — | — | 5 | 25 | 0 | [nv_trickdead](../assets/nv_trickdead.png) |
| [sm_recovery](../skills.js#L250) | Increase HP Recovery | Pasiva | 5 | — | — | — | — | — | [sm_recovery](../assets/sm_recovery.png) |
| [al_blessing](../skills.js#L226) | Blessing | Auto | 5 | — | — | 10 | 19 | 0.25 | [al_blessing](../assets/al_blessing.png) |
| [al_incagi](../skills.js#L228) | Increase AGI | Auto | 4 | — | nv_basic 1 | 8 | 16 | 0.2 | [al_incagi](../assets/al_incagi.png) |
| [mg_firebolt](../skills.js#L340) | Fire Bolt | Auto | 5 | Fuego | — | 9 → 17 | 2.2 | 0.51 → 1.03 | [mg_firebolt](../assets/mg_firebolt.png) |
| [mg_coldbolt](../skills.js#L352) | Cold Bolt | Auto | 5 | Agua | — | 9 → 17 | 2.4 | 0.48 → 0.96 | [mg_coldbolt](../assets/mg_coldbolt.png) |
| [mg_srecovery](../skills.js#L339) | Increase SP Recovery | Pasiva | 5 | — | — | — | — | — | [mg_srecovery](../assets/mg_srecovery.png) |
| [al_holylight](../skills.js#L222) | Holy Light | Auto | 5 | Sagrado | — | 10 | 4.7 | 0.44 | [al_holylight](../assets/al_holylight.png) |

### Expanded Super Novice (hyper)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [sanctuary](../skills.js#L230) | Sanctuary | Auto · firma | 5 | — | — | 16 | 18 | 0.35 | [al_heal](../assets/al_heal.png) |
| [doubleBash](../skills.js#L235) | Double Bowling Bash | Auto | 5 | — | nv_basic 3 | 18 | 6 | 0.45 | [kn_bowlingbash](../assets/kn_bowlingbash.png) |
| [buster](../skills.js#L241) | Meteor Storm Buster | Auto | 5 | Fuego | mg_firebolt 1 | 22 | 8 | 1.15 | [wz_meteorstorm](../assets/wz_meteorstorm.png) |
| [nova](../skills.js#L244) | Jack Frost Nova | Auto | 5 | Agua | nv_basic 1 | 15 | 7 | 0.43 | [mg_frostdiver](../assets/mg_frostdiver.png) |
| [mg_fireball](../skills.js#L347) | Fire Ball | Auto | 5 | Fuego | mg_firebolt 2 | 14 | 3 | 0.64 | [mg_fireball](../assets/mg_fireball.png) |
| [mg_energycoat](../skills.js#L363) | Energy Coat | Auto | 3 | — | — | 10 | 16 | 0.35 | [mg_energycoat](../assets/mg_energycoat.png) |

### Warrior (sword)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [sm_bash](../skills.js#L251) | Bash | Auto · firma | 5 | — | — | 8 | 2 | 0 | [sm_bash](../assets/sm_bash.png) |
| [sm_sword](../skills.js#L248) | Sword Mastery | Pasiva | 5 | — | — | — | — | — | [sm_sword](../assets/sm_sword.png) |
| [sm_magnum](../skills.js#L255) | Magnum Break | Auto | 5 | Fuego | sm_bash 1 | 14 | 4 | 0 | [sm_magnum](../assets/sm_magnum.png) |
| [sm_provoke](../skills.js#L257) | Provoke | Auto | 5 | — | — | 5 | 10 | 0 | [sm_provoke](../assets/sm_provoke.png) |
| [sm_endure](../skills.js#L259) | Endure | Auto | 4 | — | sm_provoke 1 | 8 | 10 | 0 | [sm_endure](../assets/sm_endure.png) |
| [sm_fatalblow](../skills.js#L254) | Fatal Blow | Pasiva | 1 | — | sm_bash 2 | — | — | — | [sm_fatalblow](../assets/sm_fatalblow.png) |
| [sm_twohand](../skills.js#L249) | Two-Handed Sword Mastery | Pasiva | 5 | — | sm_sword 1 | — | — | — | [sm_twohand](../assets/sm_twohand.png) |
| [sm_recovery](../skills.js#L250) | Increase HP Recovery | Pasiva | 5 | — | — | — | — | — | [sm_recovery](../assets/sm_recovery.png) |

### Lord Knight (lord)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [lk_aurablade](../skills.js#L394) | Aura Blade | Auto · firma | 5 | — | — | 10 | 12 | 0 | [lk_aurablade](../assets/lk_aurablade.png) |
| [lk_concentration](../skills.js#L396) | Concentration | Auto | 5 | — | — | 10 | 12 | 0 | [lk_concentration](../assets/lk_concentration.png) |
| [lk_spiralpierce](../skills.js#L398) | Spiral Pierce | Auto | 5 | — | kn_pierce 2 | 15 | 6 | 0.32 | [lk_spiralpierce](../assets/lk_spiralpierce.png) |
| [lk_headcrush](../skills.js#L401) | Head Crush | Auto | 5 | — | — | 9 | 5 | 0 | [lk_headcrush](../assets/lk_headcrush.png) |
| [lk_jointbeat](../skills.js#L407) | Joint Beat | Auto | 5 | — | — | 8 | 5 | 0 | [lk_jointbeat](../assets/lk_jointbeat.png) |
| [lk_berserk](../skills.js#L409) | Berserk | Manual | 1 | — | — | ()=>Math.ceil(hero.maxSp*.2) | 35 | 0 | [lk_berserk](../assets/lk_berserk.png) |

### Sniper (sniper)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [sn_sight](../skills.js#L416) | True Sight | Auto · firma | 5 | — | — | 12 | 14 | 0 | [sn_sight](../assets/sn_sight.png) |
| [sn_falconassault](../skills.js#L418) | Falcon Assault | Auto | 5 | — | ht_blitzbeat 2 | 14 | 6 | 0.26 | [sn_falconassault](../assets/sn_falconassault.png) |
| [sn_sharpshooting](../skills.js#L423) | Sharp Shooting | Auto | 5 | — | — | 12 | 5 | 0.36 | [sn_sharpshooting](../assets/sn_sharpshooting.png) |
| [sn_windwalk](../skills.js#L431) | Wind Walk | Auto | 5 | — | — | 8 | 14 | 0 | [sn_windwalk](../assets/sn_windwalk.png) |

### High Wizard (high)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [hw_magicpower](../skills.js#L433) | Amplify Magic Power | Auto · firma | 5 | — | — | 10 | 8 | 0 | [hw_magicpower](../assets/hw_magicpower.png) |
| [hw_napalmvulcan](../skills.js#L435) | Napalm Vulcan | Auto | 5 | Fantasma | mg_napalmbeat 2 | 13 | 5 | 0.44 | [hw_napalmvulcan](../assets/hw_napalmvulcan.png) |
| [hw_gravitation](../skills.js#L437) | Gravitation Field | Auto | 5 | Neutral | wz_quagmire 1 | 20 | 10 | 1 | [hw_gravitation](../assets/hw_gravitation.png) |
| [hw_ganbantein](../skills.js#L441) | Ganbantein | Auto | 1 | — | — | 12 | 15 | 0 | [hw_ganbantein](../assets/hw_ganbantein.png) |

### Knight (knight)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [kn_bowlingbash](../skills.js#L261) | Bowling Bash | Auto · firma | 5 | — | — | 15 | 5 | 0.48 | [kn_bowlingbash](../assets/kn_bowlingbash.png) |
| [kn_pierce](../skills.js#L269) | Pierce | Auto | 5 | — | — | 7 | 2.8 | 0 | [kn_pierce](../assets/kn_pierce.png) |
| [kn_brandishspear](../skills.js#L272) | Brandish Spear | Auto | 5 | — | kn_pierce 1 | 13 | 4 | 0.6 | [kn_brandishspear](../assets/kn_brandishspear.png) |
| [kn_autocounter](../skills.js#L264) | Auto Counter | Auto | 4 | — | sm_endure 1 | 6 | 6 | 0 | [kn_autocounter](../assets/kn_autocounter.png) |
| [kn_twohandquicken](../skills.js#L266) | Two-Hand Quicken | Auto | 5 | — | sm_twohand 1 | 12 | 14 | 0.2 | [kn_twohandquicken](../assets/kn_twohandquicken.png) |
| [kn_spearmastery](../skills.js#L385) | Spear Mastery | Pasiva | 4 | — | kn_pierce 1 | — | — | — | [kn_spearmastery](../assets/kn_spearmastery.png) |
| [kn_spearboomerang](../skills.js#L386) | Spear Boomerang | Auto | 4 | — | kn_pierce 1 | 9 | 3 | 0.2 | [kn_spearboomerang](../assets/kn_spearboomerang.png) |

### Archer (archer)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [ac_double](../skills.js#L282) | Double Strafe | Auto · firma | 5 | — | — | 6 → 10 | 2.8 | 0 | [ac_double](../assets/ac_double.png) |
| [ac_owl](../skills.js#L300) | Owl's Eye | Pasiva | 5 | — | — | — | — | — | [ac_owl](../assets/ac_owl.png) |
| [ac_shower](../skills.js#L292) | Arrow Shower | Auto | 5 | — | ac_double 2 | 15 | 4 | 0.28 | [ac_shower](../assets/ac_shower.png) |
| [ac_vulture](../skills.js#L301) | Vulture's Eye | Pasiva | 5 | — | ac_owl 1 | — | — | — | [ac_vulture](../assets/ac_vulture.png) |
| [ac_concentration](../skills.js#L302) | Improve Concentration | Auto | 5 | — | ac_vulture 1 | 12 | 17 | 0.3 | [ac_concentration](../assets/ac_concentration.png) |
| [ac_chargearrow](../skills.js#L304) | Charge Arrow | Auto | 5 | — | — | 9 | 3 | 0.36 | [ac_chargearrow](../assets/ac_chargearrow.png) |
| [ac_makingarrow](../skills.js#L306) | Arrow Crafting | Pasiva | 4 | — | — | — | — | — | [ac_makingarrow](../assets/ac_makingarrow.png) |
| [ht_phantasmic](../skills.js#L307) | Phantasmic Arrow | Auto | 5 | — | — | 8 | 3.4 | 0.2 | [ht_phantasmic](../assets/ht_phantasmic.png) |

### Hunter (hunter)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [ht_falcon](../skills.js#L317) | Falconry Mastery | Pasiva · firma | 1 | — | — | — | — | — | [ht_falcon](../assets/ht_falcon.png) |
| [ht_blitzbeat](../skills.js#L326) | Blitz Beat | Auto | 5 | — | ht_falcon 1 | 8 → 16 | 3.8 | 0.45 | [ht_blitzbeat](../assets/ht_blitzbeat.png) |
| [ht_steelcrow](../skills.js#L318) | Steel Crow | Pasiva | 5 | — | ht_blitzbeat 1 | — | — | — | [ht_steelcrow](../assets/ht_steelcrow.png) |
| [ht_landmine](../skills.js#L328) | Land Mine | Auto | 5 | Tierra | — | 9 | 4 | 0.18 | [ht_landmine](../assets/ht_landmine.png) |
| [ht_claymoretrap](../skills.js#L335) | Claymore Trap | Auto | 5 | Fuego | ht_landmine 1 | 16 | 6 | 0.24 | [ht_claymoretrap](../assets/ht_claymoretrap.png) |
| [ht_anklesnare](../skills.js#L330) | Ankle Snare | Auto | 4 | — | — | 6 | 5 | 0.1 | [ht_anklesnare](../assets/ht_anklesnare.png) |
| [ht_freezingtrap](../skills.js#L332) | Freezing Trap | Auto | 4 | Agua | ht_anklesnare 1 | 11 | 6 | 0.15 | [ht_freezingtrap](../assets/ht_freezingtrap.png) |

### Bard (bard)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [ba_musicalstrike](../skills.js#L473) | Musical Strike | Auto · firma | 5 | — | — | 8 | 3.6 | 0.18 | [ba_musicalstrike](../assets/ba_musicalstrike.png) |
| [ba_musicallesson](../skills.js#L475) | Music Lessons | Pasiva | 5 | — | — | — | — | — | [ba_musicallesson](../assets/ba_musicallesson.png) |
| [ba_dissonance](../skills.js#L476) | Dissonance | Auto | 4 | — | — | 13 | 7 | 0.25 | [ba_dissonance](../assets/ba_dissonance.png) |
| [ba_frostjoke](../skills.js#L478) | Frost Joke | Auto | 3 | — | — | 11 | 8 | 0.2 | [ba_frostjoke](../assets/ba_frostjoke.png) |
| [ba_poembragi](../skills.js#L480) | Poem of Bragi | Aura · SP por periodo | 3 | — | — | 3 | 3 | — | [ba_poembragi](../assets/ba_poembragi.png) |
| [ba_appleidun](../skills.js#L481) | Apple of Idun | Aura · SP por periodo | 3 | — | — | 3 | 3 | — | [ba_appleidun](../assets/ba_appleidun.png) |
| [ba_assassincross](../skills.js#L482) | Assassin Cross of Sunset | Aura · SP por periodo | 3 | — | ba_musicallesson 1 | 3 | 3 | — | [ba_assassincross](../assets/ba_assassincross.png) |

### Dancer (dancer)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [dc_throwarrow](../skills.js#L484) | Throw Arrow | Auto · firma | 5 | — | — | 7 | 3 | 0.12 | [dc_throwarrow](../assets/dc_throwarrow.png) |
| [dc_fortunekiss](../skills.js#L491) | Fortune's Kiss | Aura · SP por periodo | 4 | — | — | 3 | 3 | — | [dc_fortunekiss](../assets/dc_fortunekiss.png) |
| [dc_dancinglesson](../skills.js#L486) | Dance Lessons | Pasiva | 5 | — | — | — | — | — | [dc_dancinglesson](../assets/dc_dancinglesson.png) |
| [dc_uglydance](../skills.js#L487) | Ugly Dance | Auto | 4 | — | — | 12 | 6.8 | 0.12 | [dc_uglydance](../assets/dc_uglydance.png) |
| [dc_dontforgetme](../skills.js#L489) | Don't Forget Me | Auto | 3 | — | — | 10 | 7 | 0.15 | [dc_dontforgetme](../assets/dc_dontforgetme.png) |
| [dc_serviceforyou](../skills.js#L492) | Service for You | Aura · SP por periodo | 3 | — | dc_dancinglesson 1 | 3 | 3 | — | [dc_serviceforyou](../assets/dc_serviceforyou.png) |
| [dc_humming](../skills.js#L493) | Humming | Aura · SP por periodo | 3 | — | — | 2 | 3 | — | [dc_humming](../assets/dc_humming.png) |
| [dc_scream](../skills.js#L494) | Scream | Auto | 3 | — | — | 12 | 8 | 0 | [dc_scream](../assets/dc_scream.png) |

### Clown (clown)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [cg_arrowvulcan](../skills.js#L497) | Arrow Vulcan | Auto · firma | 5 | — | — | 18 | 7 | 0.46 | [cg_arrowvulcan](../assets/cg_arrowvulcan.png) |
| [bd_encore](../skills.js#L500) | Encore | Pasiva | 3 | — | ba_dissonance 1 | — | — | — | [bd_encore](../assets/bd_encore.png) |
| [bd_drumbattlefield](../skills.js#L501) | Drum on the Battlefield | Aura · SP por periodo | 3 | — | — | 4 | 3 | — | [bd_drumbattlefield](../assets/bd_drumbattlefield.png) |
| [bd_lullaby](../skills.js#L502) | Lullaby | Auto | 3 | — | — | 14 | 8 | 0.28 | [bd_lullaby](../assets/bd_lullaby.png) |

### Gypsy (gypsy)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [cg_arrowvulcan](../skills.js#L497) | Arrow Vulcan | Auto · firma | 5 | — | — | 18 | 7 | 0.46 | [cg_arrowvulcan](../assets/cg_arrowvulcan.png) |
| [cg_tarotcard](../skills.js#L504) | Tarot Card of Fate | Auto | 4 | — | — | 14 | 6 | 0.24 | [cg_tarotcard](../assets/cg_tarotcard.png) |
| [cg_moonlit](../skills.js#L506) | Moonlit Water Mill | Auto | 3 | — | — | 13 | 6.5 | 0 | [cg_moonlit](../assets/cg_moonlit.png) |
| [cg_hermode](../skills.js#L508) | Hermode's Rod | Aura · SP por periodo | 3 | — | — | 4 | 3 | — | [cg_hermode](../assets/cg_hermode.png) |

### Mage (mage)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [mg_firebolt](../skills.js#L340) | Fire Bolt | Auto · firma | 5 | Fuego | — | 9 → 17 | 2.2 | 0.51 → 1.03 | [mg_firebolt](../assets/mg_firebolt.png) |
| [mg_coldbolt](../skills.js#L352) | Cold Bolt | Auto | 5 | Agua | — | 9 → 17 | 2.4 | 0.48 → 0.96 | [mg_coldbolt](../assets/mg_coldbolt.png) |
| [mg_lightningbolt](../skills.js#L354) | Lightning Bolt | Auto | 5 | Viento | — | 9 → 17 | 2.5 | 0.48 → 0.96 | [mg_lightningbolt](../assets/mg_lightningbolt.png) |
| [mg_thunderstorm](../skills.js#L356) | Thunderstorm | Auto | 5 | Viento | mg_lightningbolt 2 | 16 → 24 | 5 | 0.95 | [mg_thunderstorm](../assets/mg_thunderstorm.png) |
| [mg_fireball](../skills.js#L347) | Fire Ball | Auto | 5 | Fuego | mg_firebolt 2 | 14 | 3 | 0.64 | [mg_fireball](../assets/mg_fireball.png) |
| [mg_napalmbeat](../skills.js#L359) | Napalm Beat | Auto | 5 | Fantasma | — | 6 | 2 | 0.28 | [mg_napalmbeat](../assets/mg_napalmbeat.png) |
| [mg_srecovery](../skills.js#L339) | Increase SP Recovery | Pasiva | 5 | — | — | — | — | — | [mg_srecovery](../assets/mg_srecovery.png) |
| [mg_energycoat](../skills.js#L363) | Energy Coat | Auto | 3 | — | — | 10 | 16 | 0.35 | [mg_energycoat](../assets/mg_energycoat.png) |

### Sage (sage)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [sa_autospell](../skills.js#L446) | Auto Spell | Pasiva · firma | 5 | — | — | — | — | — | [sa_autospell](../assets/sa_autospell.png) |
| [sa_freecast](../skills.js#L447) | Free Cast | Pasiva | 3 | — | — | — | — | — | [sa_freecast](../assets/sa_freecast.png) |
| [sa_magicrod](../skills.js#L448) | Magic Rod | Pasiva | 3 | — | — | — | — | — | [sa_magicrod](../assets/sa_magicrod.png) |
| [sa_spellbreaker](../skills.js#L449) | Spell Breaker | Auto | 3 | Neutral | sa_magicrod 1 | 4 | 4 | 0 | [sa_spellbreaker](../assets/sa_spellbreaker.png) |
| [sa_volcano](../skills.js#L452) | Volcano | Auto | 4 | Fuego | mg_firebolt 2 | 18 | 7 | 0.48 | [sa_volcano](../assets/sa_volcano.png) |
| [sa_deluge](../skills.js#L454) | Deluge | Auto | 4 | Agua | mg_coldbolt 1 | 15 | 7 | 0.38 | [sa_deluge](../assets/sa_deluge.png) |
| [sa_violentgale](../skills.js#L456) | Violent Gale | Auto | 4 | Viento | mg_lightningbolt 1 | 16 | 7 | 0.28 | [sa_violentgale](../assets/sa_violentgale.png) |

### Professor (professor)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [pf_doublecasting](../skills.js#L458) | Double Casting | Pasiva · firma | 5 | — | — | — | — | — | [pf_doublecasting](../assets/pf_doublecasting.png) |
| [pf_memorize](../skills.js#L459) | Memorize | Pasiva | 3 | — | sa_freecast 1 | — | — | — | [pf_memorize](../assets/pf_memorize.png) |
| [pf_fogwall](../skills.js#L460) | Wall of Fog | Auto | 3 | — | — | 18 | 12 | 0.35 | [pf_fogwall](../assets/pf_fogwall.png) |
| [pf_spiderweb](../skills.js#L462) | Spider Web | Auto | 3 | — | — | 12 | 6 | 0.2 | [pf_spiderweb](../assets/pf_spiderweb.png) |

### Wizard (wizard)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [wz_jupitel](../skills.js#L372) | Jupitel Thunder | Auto · firma | 5 | Viento | — | 10 → 14 | 4 | 0.8 | [wz_jupitel](../assets/wz_jupitel.png) |
| [wz_vermilion](../skills.js#L376) | Lord of Vermilion | Auto | 5 | Viento | wz_jupitel 2, mg_thunderstorm 1 | 22 | 7 | 1.24 | [wz_vermilion](../assets/wz_vermilion.png) |
| [wz_stormgust](../skills.js#L370) | Storm Gust | Auto | 5 | Agua | mg_coldbolt 2 | 18 → 26 | 8 | 1.35 | [wz_stormgust](../assets/wz_stormgust.png) |
| [wz_meteorstorm](../skills.js#L374) | Meteor Storm | Auto | 5 | Fuego | mg_fireball 1 | 24 | 7 | 1.4 | [wz_meteorstorm](../assets/wz_meteorstorm.png) |
| [wz_quagmire](../skills.js#L379) | Quagmire | Auto | 4 | — | — | 10 | 8 | 0.4 | [wz_quagmire](../assets/wz_quagmire.png) |
| [mg_firewall](../skills.js#L349) | Fire Wall | Auto | 5 | Fuego | mg_fireball 1 | 17 | 6 | 0.55 | [mg_firewall](../assets/mg_firewall.png) |
| [mg_safetywall](../skills.js#L361) | Safety Wall | Auto | 4 | — | mg_napalmbeat 1 | 14 | 11 | 0.35 | [mg_safetywall](../assets/mg_safetywall.png) |


## Regiones

| Ruta | Dificultad | HP inicial | HP extra por tramo | Daño | Densidad | Botín | Cacería + 4 escoltas | BGM |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| campo | I · Inicial | 1 | 0.045 | 1 | 1 | 1 | vocal + rocker | 12, 3, 128 |
| payon | II · Difícil | 1.34 | 0 | 1.14 | 1.1 | 1.5 | vagabond_wolf + wolf | 14, 20, 99 |
| morroc | III · Experto | 1.51 | 0 | 1.22 | 1.14 | 1.7 | desert_wolf + desert_wolf_b | 11, 38, 46 |
| geffen | IV · Maestro | 1.68 | 0 | 1.32 | 1.19 | 1.9 | kobold_leader + kobold_1 | 13, 48, 44 |

| Ruta | Tramo | Mapa | Jefe | Población | Mayor frecuencia | Obstáculos |
| --- | --- | --- | --- | --- | --- | --- |
| campo | Puerta sur | prt_fild08 | mastering | poring, fabre, lunatic, hornet, rocker, roda_frog, creamy | roda_frog, poring | 6 |
| campo | Senda del trébol | prt_fild07 | eclipse | poring, fabre, lunatic, hornet, rocker, roda_frog, creamy | lunatic, rocker, fabre | 10 |
| campo | Colina del ángel | prt_fild06 | angeling | poring, fabre, lunatic, hornet, rocker, roda_frog, creamy | hornet, creamy, poring | 12 |
| campo | Camino real | prt_fild05 | king | poring, fabre, lunatic, hornet, rocker, roda_frog, creamy | poring, hornet, lunatic | 12 |
| payon | Linde del bosque | pay_fild01 | poison_spore | spore, wilow, poporing, wolf, smokie, yoyo, zombie | smokie, spore | 8 |
| payon | Sendero de sauces | pay_fild02 | elder_wilow | spore, wilow, poporing, wolf, smokie, yoyo, zombie | wilow, zombie, poporing | 13 |
| payon | Paso del oso | pay_fild03 | bigfoot | spore, wilow, poporing, wolf, smokie, yoyo, zombie | wolf, spore, yoyo | 15 |
| payon | Guarida de Eddga | pay_fild06 | eddga | spore, wilow, poporing, wolf, smokie, yoyo, zombie | wolf, poporing, wilow | 16 |
| morroc | Ruta de las caravanas | moc_fild11 | pecopeco | picky, muka, desert_wolf_b, scorpion, pecopeco, hode, sand_man | picky, pecopeco, muka | 12 |
| morroc | Mar de arena | moc_fild07 | sand_man | picky, muka, desert_wolf_b, scorpion, pecopeco, hode, sand_man | scorpion, hode, sand_man | 15 |
| morroc | Garganta de piedra | moc_fild14 | golem | picky, muka, desert_wolf_b, scorpion, pecopeco, hode, sand_man | hode, muka, scorpion | 19 |
| morroc | Nido de Phreeoni | moc_fild17 | phreeoni | picky, muka, desert_wolf_b, scorpion, pecopeco, hode, sand_man | sand_man, scorpion, hode, hode | 17 |
| geffen | Llanura de los kobolds | gef_fild07 | orc_lady | orc_baby, kobold_1, ork_warrior, orc_archer, orc_lady, orc_zombie, high_orc | kobold_1, kobold_1, orc_baby | 16 |
| geffen | Paso de los arqueros | gef_fild05 | high_orc | orc_baby, kobold_1, ork_warrior, orc_archer, orc_lady, orc_zombie, high_orc | orc_archer, ork_warrior, orc_archer | 18 |
| geffen | Bosque del héroe | gef_fild12 | ork_hero | orc_baby, kobold_1, ork_warrior, orc_archer, orc_lady, orc_zombie, high_orc | orc_lady, high_orc, orc_zombie | 20 |
| geffen | Aldea de los orcos | gef_fild10 | orc_lord | orc_baby, kobold_1, ork_warrior, orc_archer, orc_lady, orc_zombie, high_orc | ork_warrior, high_orc, orc_archer | 20 |

Cada región conserva su itinerario. La vida de jefes se calcula por etapa en spawn.

## Misiones y comercio

| Caja | Zeny | Normal | Raro | Clase | Carta | Cantidades de Zeny |
| --- | --- | --- | --- | --- | --- | --- |
| Kafra | 50 % | 41.7 % | 8 % | 0.2 % | 0.1 % | 1800 / 2500 / 4000 |
| Campo | 60 % | 36.9 % | 3 % | 0.06 % | 0.04 % | 400 / 600 / 1000 |

Al conseguir todas las clases, su probabilidad pasa a equipo raro. Cada caja contiene un premio.

Warrior empieza con el sello de Knight. Las misiones de clase se acumulan sin inscripción. Las de ascenso requieren el Job previo y los materiales indicados.

| Clase base | Misión | Objetivo | Cantidad |
| --- | --- | --- | --- |
| archer | Blancos en vuelo | Derrota a Hornet o Creamy en los Campos de Prontera. | 350 |
| thief | Tras la pista | Derrota a los líderes de las cacerías ★ en cualquier región. | 7 |
| mage | El bosque encantado | Derrota enemigos en el Bosque de Payon. | 900 |
| novice | Vuelta al origen | Completa dos veces los cuatro tramos de los Campos de Prontera. | 2 |

| Sello | Profesión previa | Job histórico | Entrega | Arma recibida |
| --- | --- | --- | --- | --- |
| assassin | thief | 17 | sting 10, mucus 9, antenna 6, hide 4 | katar |
| cross | assassin | 20 | claw 16, fang 9, tail 7, ore 5 | — |
| super | novice | 17 | jelly 14, fluff 10, largejelly 8, webfoot 5 | — |
| hyper | super | 20 | mucus 12, root 12, leaf 8, plume 6, ore 5 | — |
| lord | knight | 20 | iron 18, ore 6, claw 14, hide 8, shell 6 | — |
| hunter | archer | 17 | fluff 12, clover 12, wingDust 7, leaf 4 | — |
| sniper | hunter | 20 | feather 15, claw 12, plume 8, tail 5, ore 5 | — |
| bard | archer | 17 | root 10, antenna 6, wingDust 5, leaf 5 | violin |
| clown | bard | 20 | feather 14, plume 8, sand 9, hammer 5, ore 4 | — |
| dancer | archer | 17 | fluff 12, hide 6, webfoot 5, leaf 4 | whip |
| gypsy | dancer | 20 | mucus 12, tail 8, plume 6, orcMark 6, ore 4 | — |
| wizard | mage | 17 | root 10, spores 12, fungus 7, wingDust 4 | — |
| high | wizard | 20 | ore 5, mucus 14, sand 8, needle 7 | — |
| sage | mage | 17 | root 10, leaf 6, wingDust 6, mucus 8 | grimoire |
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
| Daño | 2 % |
| Resistencia elemental | 2 % |
| Movimiento | 1.5 % |
| Velocidad de ataque | 1.5 % |
| Daño crítico | 3 % |
| Botín | 4 % |
| EXP Base y Job | 3 % |
| Recogida | 8 % |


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
| card | 0.01 % |
| misc | 2.6 % |
| special | 2.2 % |
| boost | 0.15 % |
| honey | 0.8 % |
| potion | 1.2 % |

Valores previos a spawn. Tiempos en segundos. Las recompensas son candidatas. La carta usa el ID del enemigo.

| ID | Nombre | Propiedad | Nv. | HP | Vel. | ATK | DEF / MDEF | Intervalo / preparación / recuperación | Contacto | Hechizo o ciclo |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| picky | Picky | Fuego | 3 | 12 | 97 | 9–12 | 0 / 0 | 1.46 / 0.14 / 0.22 | Fire Attack | — |
| desert_wolf_b | Baby Desert Wolf | Fuego | 9 | 17 | 124 | 30–36 | 0 / 0 | 1.21 / 0.12 / 0.21 | Lick | — |
| muka | Muka | Tierra | 17 | 24 | 56 | 40–49 | 5 / 5 | 1.83 / 0.35 / 0.35 | Earth Attack | — |
| scorpion | Scorpion | Fuego | 24 | 23 | 105 | 80–91 | 12 / 5 | 1.17 / 0.16 / 0.25 | Poison Attack | id poison, cast 1.12, chance 0.18, range 155, cooldown 7 |
| pecopeco | Peco Peco | Fuego | 19 | 29 | 123 | 50–64 | 0 / 0 | 1.32 / 0.18 / 0.25 | Piercing Attack | charge → spray → bash |
| hode | Hode | Tierra | 26 | 30 | 65 | 86–104 | 0 / 30 | 1.76 / 0.26 / 0.33 | Earth Attack | — |
| sand_man | Sandman | Tierra | 34 | 35 | 75 | 103–126 | 10 / 15 | 1.67 / 0.29 / 0.34 | Sleep Attack | id earth, cast 1.22, chance 0.21, range 180, cooldown 6 |
| golem | Golem | Neutral | 25 | por etapa | 60 | 175–187 | 35 / 0 | 2.28 / 0.52 / 0.43 | — | stun → wall → earth |
| phreeoni | Phreeoni | Neutral | 69 | por etapa | 98 | 880–1030 | 10 / 20 | 1.11 / 0.24 / 0.25 | — | hodes → heavensDrive → leap → stun → lick |
| desert_wolf | Desert Wolf | Fuego | 27 | 270 | 151 | 112–134 | 0 / 10 | 1.02 / 0.12 / 0.18 | Fire Attack | pierce → flame → charge |
| orc_baby | Orc Baby | Tierra | 21 | 16 | 105 | 31–37 | 5 / 5 | 1.38 / 0.14 / 0.21 | — | — |
| kobold_1 | Kobold | Viento | 27 | 20 | 112 | 57–81 | 10 / 5 | 1.27 / 0.16 / 0.21 | Wind Attack | — |
| ork_warrior | Orc Warrior | Tierra | 24 | 26 | 94 | 68–82 | 10 / 5 | 1.63 / 0.29 / 0.31 | Earth Attack | — |
| orc_lady | Orc Lady | Tierra | 31 | 25 | 117 | 85–105 | 10 / 10 | 1.05 / 0.15 / 0.2 | Piercing Attack | bash → arrows → charge |
| orc_archer | Orc Archer | Tierra | 39 | 18 | 78 | 90–118 | 5 / 5 | 1.94 / 0.35 / 0.31 | — | id arrows, cast 1.05, chance 1, range 255, cooldown 5 |
| orc_zombie | Orc Zombie | Muerto viviente | 24 | 36 | 42 | 90–110 | 5 / 10 | 2.42 / 0.55 / 0.44 | Dark Attack | — |
| high_orc | High Orc | Fuego | 52 | 35 | 104 | 134–166 | 15 / 5 | 1.13 / 0.21 / 0.24 | Fire Attack | id flame, cast 1.18, chance 0.18, range 180, cooldown 6 |
| ork_hero | Orc Hero | Tierra | 77 | por etapa | 112 | 810–1110 | 25 / 20 | 1.08 / 0.21 / 0.22 | Earth Attack | charge → stun → crossfire → bash |
| orc_lord | Orc Lord | Tierra | 74 | por etapa | 118 | 930–1250 | 20 / 25 | 1.01 / 0.18 / 0.23 | Piercing Attack | quake → charge → bolt → orcs → magnum |
| kobold_leader | Kobold Leader | Viento | 45 | 285 | 128 | 160–190 | 15 / 10 | 1.02 / 0.14 / 0.23 | — | arrows → bash → spray |
| rocker | Rocker | Tierra | 9 | 21 | 63 | 24–29 | 5 / 10 | 1.86 / 0.34 / 0.3 | Earth Attack | id earth, cast 1.25, chance 0.16, range 165, cooldown 6 |
| roda_frog | Roda Frog | Agua | 5 | 19 | 49 | 11–14 | 0 / 5 | 2.02 / 0.33 / 0.4 | Water Attack | id water, cast 1.45, chance 0.12, range 154, cooldown 8 |
| creamy | Creamy | Viento | 16 | 15 | 143 | 53–64 | 0 / 30 | 1.14 / 0.13 / 0.18 | Wind Attack | — |
| vocal | Vocal | Tierra | 18 | 168 | 82 | 71–82 | 10 / 30 | 1.08 / 0.22 / 0.23 | Earth Attack | earth → spray → roots |
| smokie | Smokie | Tierra | 18 | 23 | 75 | 61–72 | 0 / 10 | 1.58 / 0.23 / 0.27 | Lick | — |
| yoyo | Yoyo | Tierra | 21 | 26 | 92 | 71–82 | 0 / 0 | 1.05 / 0.13 / 0.22 | Piercing Attack | id bash, cast 0.9, chance 0.1, range 140, cooldown 7 |
| zombie | Zombie | Muerto viviente | 15 | 36 | 33 | 67–79 | 0 / 10 | 2.61 / 0.58 / 0.6 | Dark Attack | — |
| vagabond_wolf | Vagabond Wolf | Tierra | 24 | 245 | 142 | 135–159 | 10 / 0 | 1.05 / 0.16 / 0.2 | Piercing Attack | charge → pierce → bash |
| mimic | Mimic | Neutral | 51 | 85 | 118 | 150–200 | 10 / 20 | 1.1 / 0.17 / 0.25 | — | id pierce, cast 0.75, chance 0.32, range 150, cooldown 4 |
| poring | Poring | Agua | 1 | 12 | 53 | 7–10 | 0 / 5 | 1.87 / 0.31 / 0.37 | Water Attack | — |
| fabre | Fabre | Tierra | 2 | 18 | 36 | 8–11 | 0 / 0 | 1.67 / 0.39 / 0.32 | Earth Attack | — |
| lunatic | Lunatic | Neutral | 3 | 10 | 101 | 9–12 | 0 / 20 | 1.46 / 0.13 / 0.19 | — | — |
| spore | Spore | Agua | 16 | 14 | 47 | 24–48 | 0 / 5 | 1.87 / 0.35 / 0.4 | Sleep Attack | — |
| wilow | Willow | Tierra | 4 | 15 | 66 | 9–12 | 5 / 15 | 1.67 / 0.28 / 0.31 | Earth Attack | id ghost, cast 1.14, chance 0.47, range 252, cooldown 6 |
| poporing | Poporing | Veneno | 14 | 13 | 77 | 59–72 | 0 / 10 | 1.67 / 0.22 / 0.29 | Poison Attack | id poison, cast 1.18, chance 0.2, range 145, cooldown 5 |
| hornet | Hornet | Viento | 8 | 18 | 139 | 22–27 | 5 / 5 | 1.29 / 0.1 / 0.14 | Piercing Attack | id pierce, cast 0.68, chance 0.11, range 125, cooldown 6 |
| wolf | Wolf | Tierra | 25 | 24 | 126 | 37–46 | 0 / 0 | 1.05 / 0.15 / 0.16 | Provocation | id earth, cast 0.82, chance 0.09, range 108, cooldown 6 |
| mastering | Mastering | Agua | 2 | por etapa | 73 | 18–24 | 0 / 10 | 1.07 / 0.32 / 0.37 | — | water → porings → spray |
| eclipse | Eclipse | Neutral | 6 | por etapa | 125 | 20–26 | 0 / 40 | 1.46 / 0.13 / 0.2 | Lick | leap → rabbits → lick → crossfire |
| angeling | Angeling | Sagrado | 20 | por etapa | 91 | 120–195 | 0 / 70 | 1.07 / 0.24 / 0.25 | — | holy → wall → spray → angels |
| king | King Poring | Agua | 35 | por etapa | 78 | 189–243 | 20 / 20 | 1.63 / 0.35 / 0.3 | — | jellyFan → arrows → fire → bash → jellyFan → decrease → spray → coins → venom |
| poison_spore | Poison Spore | Veneno | 19 | por etapa | 64 | 89–101 | 0 / 0 | 1.67 / 0.29 / 0.38 | Poison Attack | poison → mist → spray |
| elder_wilow | Elder Willow | Fuego | 20 | por etapa | 56 | 58–70 | 10 / 30 | 1.37 / 0.34 / 0.33 | — | bolt → flame → roots |
| bigfoot | Bigfoot | Tierra | 25 | por etapa | 80 | 198–220 | 10 / 0 | 1.26 / 0.38 / 0.28 | Earth Attack | stun → charge → roots |
| eddga | Eddga | Fuego | 65 | por etapa | 109 | 1215–1565 | 15 / 15 | 1.34 / 0.21 / 0.28 | Bleeding | fire → oil → magnum → spray → crossfire |

| ID | Base / Job | Material | Exclusivo | Recuperación | Equipo | Carta | Efectos |
| --- | --- | --- | --- | --- | --- | --- | --- |
| picky | 6 / 4 | feather | — | — | coat, sandals, glove | STR +1 · daño físico +2 % | stats {"str":1}, attack 2 |
| desert_wolf_b | 8 / 5 | fluff | — | — | boots, leather | INT +2 | stats {"int":2} |
| muka | 9 / 5 | root | needle | honey | wand, gladius, katar, arcwand, shoes | HP +18 · VIT +1 | hp 18, stats {"vit":1} |
| scorpion | 12 / 8 | sting | tail | — | stiletto, crossbow, staff, assassindagger, whip | Concede Envenom 1 | skill tf_invenom |
| pecopeco | 13 / 8 | feather | plume | — | lance, stiletto, crossbow, composite | HP +25 | hp 25 |
| hode | 14 / 9 | mucus | wormhide | — | muffler, buckler, angeldagger | VIT +2 · SP +5 | stats {"vit":2}, sp 5 |
| sand_man | 16 / 9 | iron | sand | — | staff, muffler, katar, skullstaff, earring | INT +2 · SP +8 | stats {"int":2}, sp 8 |
| golem | 265 / 185 | iron | — | — | guard, mail, survivalrod, orcbow, mirror, fullplate, buckler | VIT +3 · HP +16 | stats {"vit":3}, hp 16 |
| phreeoni | 760 / 410 | ore | — | — | survivalrod, firekatar, excalibur, gakkung, gladius, criticalring, goldring, rosewhip | DEX +6 · crítico +3 % | stats {"dex":6}, crit 3 |
| desert_wolf | 260 / 185 | claw | — | — | firekatar, gladius, gakkung, katana, staff, assassindagger, claymore | Daño físico +7 % · STR +1 | attack 7, stats {"str":1} |
| orc_baby | 8 / 5 | fluff | — | potion | boots, leather | Esquiva perfecta +3 % · HP +10 | dodge 3, hp 10 |
| kobold_1 | 10 / 6 | claw | hammer | — | clip, stiletto, boots, criticalring, brooch | Crítico +4 % · STR +1 | crit 4, stats {"str":1} |
| ork_warrior | 13 / 8 | iron | orcFang | — | katana, claymore, buckler | STR +2 · VIT +1 | stats {"str":2,"vit":1} |
| orc_lady | 14 / 9 | clover | — | — | gakkung, muffler, clip, silkrobe, rosewhip | Daño físico +5 % · AGI +1 | attack 5, stats {"agi":1} |
| orc_archer | 12 / 9 | feather | — | — | orcbow, elvenbow, glove | DEX +3 | stats {"dex":3} |
| orc_zombie | 15 / 9 | spores | orcNail | — | guard, skullstaff, rosary | Concede Detoxify | skill detox |
| high_orc | 18 / 12 | iron | orcMark | — | mail, orcbow, lance, gakkung, fullplate, saber | Concede Magnum Break 1 | skill sm_magnum |
| ork_hero | 340 / 220 | ore | — | — | excalibur, angelguard, survivalrod, orcbow, firekatar, claymore, goldring | VIT +4 · esquiva perfecta +3 % | stats {"vit":4}, dodge 3 |
| orc_lord | 900 / 475 | ore | — | — | lance, firekatar, excalibur, survivalrod, orcbow, gladius, fullplate, saber | STR +3 · daño físico +9 % | stats {"str":3}, attack 9 |
| kobold_leader | 290 / 186 | claw | — | — | katar, staff, lance, gakkung, criticalring, assassindagger, mirror | Crítico +5 % · con Kobold, FLEE +18 | pair kobold_1, crit 5 |
| rocker | 8 / 5 | clover | antenna | — | stiletto, composite, glove, violin | DEX +1 · daño físico +2 % | stats {"dex":1}, attack 2 |
| roda_frog | 6 / 5 | mucus | webfoot | — | guard, tidal, sandals | HP +15 · SP +5 | hp 15, sp 5 |
| creamy | 11 / 7 | feather | wingDust | — | muffler, tidal, clip, stiletto, earring | AGI +2 | stats {"agi":2} |
| vocal | 110 / 88 | clover | — | — | katar, boots, katana, crossbow, staff, harp | VIT +2 · con Rocker, FLEE +18 | stats {"vit":2}, pair rocker |
| smokie | 10 / 6 | fluff | leaf | — | stiletto, brooch | Concede Hiding 1 para evadir golpes | skill tf_hiding |
| yoyo | 13 / 8 | claw | — | — | boots, katar, muffler, goldring, whip | AGI +1 · esquiva perfecta +4 % | stats {"agi":1}, dodge 4 |
| zombie | 12 / 7 | spores | fang | — | mail, firekatar, lance, rosary, skullstaff | HP +14 | hp 14 |
| vagabond_wolf | 247 / 176 | claw | — | — | firekatar, gakkung, survivalrod, lance, gladius, elvenbow, leather | Daño físico +5 % · crítico +3 % | attack 5, crit 3 |
| mimic | 45 / 35 | feather | — | — | clip, guard, gladius, boots, criticalring, poringpack, harp | 0,4 % base por baja de encontrar una caja de materiales | — |
| poring | 2 / 1 | jelly | largejelly | potion | coat, guard, clip, angelguard, sandals, poringpack | LUK +2 · esquiva perfecta +1 % | stats {"luck":2}, dodge 1 |
| fabre | 3 / 2 | fluff | shell | — | blade, katana, boots, gladius, hood, saber | VIT +1 · HP +12 | stats {"vit":1}, hp 12 |
| lunatic | 6 / 2 | clover | — | potion | robe, muffler, wand, dagger, leather | LUK +1 · crítico y esquiva perfecta +1 % | stats {"luck":1}, crit 1, dodge 1 |
| hornet | 9 / 6 | sting | — | honey | bow, crossbow, glove | STR +1 · daño físico +3 % | stats {"str":1}, attack 3 |
| wilow | 5 / 4 | root | — | — | rod, wand, staff, earring, arcwand | SP +12 | sp 12 |
| spore | 7 / 5 | spores | fungus | — | robe, clip, boots, shoes, silkrobe | VIT +2 | stats {"vit":2} |
| poporing | 8 / 4 | mucus | — | potion | mail, muffler, guard, brooch | Activa Detoxify ante veneno o lentitud | skill detox |
| wolf | 12 / 7 | claw | hide | — | coat, katana, gakkung, leather, saber | Daño físico +8 % · crítico +1 % | attack 8, crit 1 |
| mastering | 30 / 10 | jelly | — | potion | mail, angelguard, gladius, poringpack | LUK +1 · con Poring, FLEE +18 | stats {"luck":1}, pair poring |
| eclipse | 60 / 55 | feather | — | potion | bow, crossbow, composite | VIT +1 · con Lunatic, FLEE +18 | stats {"vit":1}, pair lunatic |
| angeling | 163 / 144 | feather | — | — | rod, angelguard, staff, angeldagger | Daño mágico recibido −25 % | — |
| king | 420 / 220 | jelly | — | — | blade, excalibur, katana, gakkung, criticalring | Corte real · +12 % de daño contra jefes | — |
| poison_spore | 95 / 75 | spores | — | — | bow, gakkung, orcbow, silkrobe | Concede Envenom 1 · si ya lo tienes, +1 rango | skill tf_invenom |
| elder_wilow | 150 / 101 | root | — | — | mail, grimoire, survivalrod, staff, arcwand | INT +2 | stats {"int":2} |
| bigfoot | 240 / 155 | claw | — | honey | blade, lance, boots, tidal, mirror | −30 % de daño de insectos | — |
| eddga | 650 / 350 | claw | — | honey | rod, excalibur, orcbow, survivalrod, lance, elvenbow, shoes | Endure permanente · inmune a ralentización · HP −20 % | — |


## Hechizos enemigos

| ID | Nombre | Cast base | Factor | Propiedad |
| --- | --- | --- | --- | --- |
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
| poringpack | Mochila de Poring | cloak | 1 | — | def 1, pickup 12, stats {"luck":1} | mimic, poring, mastering, receta, gacha | [poringpack](../assets/poringpack.png) |
| bluewings | Alas de Angeling azul | cloak | 6 | — | rare true, def 2, sp 8, stats {"dex":3} | gacha | [bluewings](../assets/bluewings.png) |
| fallenwings | Alas de ángel caído | cloak | 10 | — | rare true, crit 3, stats {"str":3,"agi":1} | gacha | [fallenwings](../assets/fallenwings.png) |
| urielwings | Alas de Uriel | cloak | 9 | — | rare true, hp 20, def 3, mdef 4, stats {"vit":2} | gacha | [urielwings](../assets/urielwings.png) |
| fairywings | Alas de hada | cloak | 7 | — | rare true, sp 12, stats {"agi":2,"int":2} | gacha | [fairywings](../assets/fairywings.png) |
| saber | Sable de guardia | weapon | 4 | sword | type sword, weapon 2, attack 8, stats {"dex":2} | high_orc, orc_lord, fabre, wolf, gacha | [saber](../assets/saber.png) |
| claymore | Claymore | weapon | 12 | sword | type twoHandSword, weapon 3, attack 17, rare true, stats {"str":3} | desert_wolf, ork_warrior, ork_hero, gacha | [claymore](../assets/claymore.png) |
| composite | Arco compuesto | weapon | 4 | archer | type bow, weapon 1, attack 7, stats {"agi":2} | pecopeco, rocker, eclipse, gacha | [composite](../assets/composite.png) |
| elvenbow | Arco élfico | weapon | 14 | hunter | type bow, weapon 3, attack 15, rare true, crit 3, stats {"agi":3} | orc_archer, vagabond_wolf, eddga, gacha | [elvenbow](../assets/elvenbow.png) |
| arcwand | Vara arcana | weapon | 6 | mage | type rod, weapon 2, attack 8, sp 12 | muka, wilow, elder_wilow, gacha | [arcwand](../assets/arcwand.png) |
| skullstaff | Báculo de calavera | weapon | 12 | mage | type rod, weapon 3, attack 12, rare true, stats {"dex":4,"int":2} | sand_man, orc_zombie, zombie, gacha | [skullstaff](../assets/skullstaff.png) |
| assassindagger | Daga del asesino | weapon | 9 | thief | type dagger, weapon 3, attack 13, rare true, crit 3, stats {"agi":2} | scorpion, desert_wolf, kobold_leader, gacha | [assassindagger](../assets/assassindagger.png) |
| angeldagger | Daga angelical | weapon | 6 | novice | type dagger, weapon 2, attack 10, mdef 3, stats {"int":2} | hode, angeling, gacha | [angeldagger](../assets/angeldagger.png) |
| fullplate | Armadura de placas | body | 10 | knight | rare true, hp 25, def 9, stats {"vit":2} | golem, high_orc, orc_lord, gacha | [fullplate](../assets/fullplate.png) |
| leather | Chaqueta de cuero | body | 2 | — | def 3, hp 10, stats {"agi":1} | desert_wolf_b, orc_baby, vagabond_wolf, lunatic, wolf, gacha | [leather](../assets/leather.png) |
| silkrobe | Sotana de seda | body | 4 | — | mdef 6, def 2, sp 9 | orc_lady, spore, poison_spore, gacha | [silkrobe](../assets/silkrobe.png) |
| buckler | Rodela | shield | 4 | — | def 3, stats {"dex":2} | hode, golem, ork_warrior, gacha | [buckler](../assets/buckler.png) |
| mirror | Escudo espejo | shield | 9 | — | rare true, def 4, mdef 8 | golem, kobold_leader, bigfoot, gacha | [mirror](../assets/mirror.png) |
| hood | Capucha de viaje | cloak | 1 | — | def 1, mdef 1, stats {"agi":1} | fabre, gacha | [hood](../assets/hood.png) |
| sandals | Sandalias | feet | 1 | — | def 1, sp 4 | picky, roda_frog, poring, gacha | [sandals](../assets/sandals.png) |
| shoes | Zapatos de cuero | feet | 3 | — | hp 10, def 2 | muka, spore, eddga, gacha | [shoes](../assets/shoes.png) |
| tidal | Botas de marea | feet | 8 | — | rare true, mdef 4, def 3, hp 12 | roda_frog, creamy, bigfoot, gacha | [tidal](../assets/tidal.png) |
| brooch | Broche de agilidad | ring | 3 | — | stats {"agi":2} | kobold_1, smokie, poporing, gacha | [brooch](../assets/brooch.png) |
| earring | Pendiente de sabio | ring | 3 | — | stats {"int":2} | sand_man, creamy, wilow, gacha | [earring](../assets/earring.png) |
| glove | Guante de puntería | ring | 3 | — | stats {"dex":2} | picky, orc_archer, rocker, hornet, gacha | [glove](../assets/glove.png) |
| rosary | Rosario | ring | 4 | — | mdef 3, stats {"luck":2} | orc_zombie, zombie, gacha | [rosary](../assets/rosary.png) |
| criticalring | Anillo crítico | ring | 8 | — | rare true, crit 4 | phreeoni, kobold_1, kobold_leader, mimic, king, gacha | [criticalring](../assets/criticalring.png) |
| goldring | Anillo de oro | ring | 4 | — | stats {"str":2} | phreeoni, ork_hero, yoyo, gacha | [goldring](../assets/goldring.png) |
| poringhat | Gorro de Poring | head | 1 | — | def 1, hp 10, stats {"luck":1} | encargo | [poringhat](../assets/poringhat.png) |
| froghat | Gorro de rana | head | 1 | — | def 2, stats {"agi":2} | encargo | [froghat](../assets/froghat.png) |
| raccoon | Gorro de mapache | head | 1 | — | def 1, stats {"dex":2,"luck":2} | encargo | [raccoon](../assets/raccoon.png) |
| pecoband | Cinta de Peco Peco | head | 1 | — | stats {"agi":3,"dex":1} | encargo | [pecoband](../assets/pecoband.png) |
| orchelm | Casco de orco | head | 1 | — | def 4, stats {"str":2,"vit":1} | encargo | [orchelm](../assets/orchelm.png) |
| knife | Knife | weapon | 1 | thief | type dagger, weapon 1, attack 3 | inicial | [dagger](../assets/dagger.png) |
| stiletto | Stiletto | weapon | 4 | thief | type dagger, weapon 2, attack 10, stats {"agi":2} | scorpion, pecopeco, kobold_1, rocker, creamy, smokie, gacha | [stiletto](../assets/stiletto.png) |
| katar | Katar | weapon | 1 | assassin | type katar, weapon 2, attack 11, stats {"luck":2} | muka, sand_man, kobold_leader, vocal, yoyo, gremio | [katar](../assets/katar.png) |
| firekatar | Katar de fuego | weapon | 10 | assassin | rare true, type katar, element fire, weapon 3, attack 15, stats {"agi":2} | phreeoni, desert_wolf, ork_hero, orc_lord, zombie, vagabond_wolf | [firekatar](../assets/firekatar.png) |
| bunny | Bunny Band | head | 1 | — | def 1, stats {"luck":2,"agi":1} | encargo | [bunny](../assets/bunny.png) |
| sporehat | Spore Hat | head | 1 | — | def 2, stats {"vit":2} | encargo | [sporehat](../assets/sporehat.png) |
| gladius | Gladius | weapon | 8 | novice | type dagger, weapon 3, attack 14, stats {"str":2} | muka, phreeoni, desert_wolf, orc_lord, vagabond_wolf, mimic, fabre, mastering | [gladius](../assets/gladius.png) |
| excalibur | Excalibur | weapon | 18 | knight | rare true, type sword, weapon 4, attack 19, stats {"str":2,"luck":3} | phreeoni, ork_hero, orc_lord, king, eddga | [excalibur](../assets/excalibur.png) |
| training | Arco de aprendiz | weapon | 1 | novice | type bow, weapon 1, attack 2 | inicial | [bow](../assets/bow.png) |
| dagger | Daga de aprendiz | weapon | 1 | novice | type dagger, weapon 1, attack 3, stats {"str":1} | lunatic | [dagger](../assets/dagger.png) |
| shirt | Camisa de algodón | body | 1 | — | hp 8, def 1 | inicial | [shirt](../assets/shirt.png) |
| blade | Sable | weapon | 1 | sword | type sword, weapon 1, attack 4 | fabre, king, bigfoot, inicial | [blade](../assets/blade.png) |
| katana | Katana | weapon | 6 | sword | type twoHandSword, weapon 1, attack 10, stats {"str":1} | desert_wolf, ork_warrior, vocal, fabre, wolf, king | [katana](../assets/katana.png) |
| lance | Lanza de caballería | weapon | 13 | knight | type spear, weapon 3, attack 18, stats {"str":2} | pecopeco, high_orc, orc_lord, kobold_leader, zombie, vagabond_wolf, bigfoot, eddga | [lance](../assets/lance.png) |
| mail | Cota de malla | body | 5 | sword | hp 18, def 7, stats {"vit":1} | golem, high_orc, zombie, poporing, mastering, elder_wilow, gacha | [mail](../assets/mail.png) |
| helm | Yelmo | head | 8 | sword | def 4, stats {"str":1} | encargo | [helm](../assets/helm.png) |
| bow | Arco largo | weapon | 1 | archer | type bow, weapon 1, attack 4 | hornet, eclipse, poison_spore, inicial | [longbow](../assets/longbow.png) |
| violin | Violín de trovador | weapon | 1 | bard | type instrument, weapon 2, attack 8, sp 5, stats {"dex":1} | rocker, gremio | [violin](../assets/violin.png) |
| harp | Arpa de las mareas | weapon | 14 | bard | type instrument, weapon 3, attack 15, rare true, sp 9, stats {"dex":2,"int":2} | vocal, mimic | [harp](../assets/harp.png) |
| whip | Látigo de Comodo | weapon | 1 | dancer | type whip, weapon 2, attack 8, stats {"agi":2} | scorpion, yoyo, gremio | [whip](../assets/whip.png) |
| rosewhip | Látigo de la reina | weapon | 14 | dancer | type whip, weapon 3, attack 15, rare true, crit 4, stats {"agi":2,"dex":1} | phreeoni, orc_lady | [rosewhip](../assets/rosewhip.png) |
| crossbow | Ballesta | weapon | 6 | archer | type bow, weapon 2, attack 9, stats {"dex":1} | scorpion, pecopeco, vocal, hornet, eclipse | [crossbow](../assets/crossbow.png) |
| gakkung | Arco Gakkung | weapon | 11 | archer | type bow, weapon 3, attack 14 | phreeoni, desert_wolf, orc_lady, high_orc, kobold_leader, vagabond_wolf, wolf, king, poison_spore | [gakkung](../assets/gakkung.png) |
| orcbow | Arco orco | weapon | 16 | hunter | rare true, type bow, weapon 3, attack 18, stats {"dex":2} | golem, orc_archer, high_orc, ork_hero, orc_lord, poison_spore, eddga | [orcbow](../assets/orcbow.png) |
| coat | Manto de cazador | cloak | 5 | archer | hp 16, def 3, stats {"agi":1} | picky, poring, wolf | [coat](../assets/coat.png) |
| applearcher | Manzana del arquero | head | 9 | archer | stats {"dex":3} | encargo | [applearcher](../assets/applearcher.png) |
| rod | Vara de fuego | weapon | 1 | mage | type rod, weapon 1, attack 4 | wilow, angeling, eddga, inicial | [rod](../assets/rod.png) |
| wand | Varita mágica | weapon | 5 | mage | type rod, weapon 2, attack 7, stats {"int":1} | muka, lunatic, wilow | [wand](../assets/wand.png) |
| staff | Báculo | weapon | 9 | mage | type rod, weapon 2, attack 10, stats {"int":2} | scorpion, sand_man, desert_wolf, kobold_leader, vocal, wilow, angeling, elder_wilow | [staff](../assets/staff.png) |
| grimoire | Grimorio de Juno | weapon | 1 | sage | type book, weapon 2, attack 9, sp 8, stats {"agi":2,"int":1} | elder_wilow, gremio | [grimoire](../assets/grimoire.png) |
| survivalrod | Vara del superviviente | weapon | 15 | wizard | rare true, type rod, weapon 3, attack 14, hp 18, stats {"int":3} | golem, phreeoni, ork_hero, orc_lord, vagabond_wolf, elder_wilow, eddga | [survivalrod](../assets/survivalrod.png) |
| robe | Túnica de seda | body | 5 | mage | hp 16, def 3, mdef 8 | lunatic, spore | [robe](../assets/robe.png) |
| circlet | Diadema | head | 8 | mage | def 2, mdef 3, stats {"int":1} | encargo | [circlet](../assets/circlet.png) |
| angelguard | Protección angelical | body | 7 | novice | hp 24, def 4, mdef 6, stats {"vit":1} | ork_hero, poring, mastering, angeling | [angelguard](../assets/angelguard.png) |
| guard | Escudo de mano | shield | 3 | — | def 4 | golem, orc_zombie, roda_frog, mimic, poring, poporing | [guard](../assets/guard.png) |
| boots | Botas | feet | 4 | — | def 3, stats {"agi":1} | desert_wolf_b, orc_baby, kobold_1, vocal, yoyo, mimic, fabre, spore, bigfoot, gacha | [boots](../assets/boots.png) |
| muffler | Bufanda | cloak | 6 | — | def 2, mdef 3 | hode, sand_man, orc_lady, creamy, yoyo, lunatic, poporing, gacha | [muffler](../assets/muffler.png) |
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
| [potion](../assets/potion.png) | Poción roja | hpPercent 20 |
| [honey](../assets/honey.png) | Miel | hp 25, sp 16 |
| [badge](../assets/badge.png) | Medallón de autoridad | duration 20, bonus Movimiento +25 % |
| [concentration](../assets/concentration.png) | Poción de concentración | duration 30, bonus Intervalo de ataque −10 % |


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

### [assets/regional.js](../assets/regional.js) · 1216 cajas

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

Sombreros con anclas · bunny, sporehat, applearcher, circlet, helm.
Taller (sufijo _f para mujer) · poringhat, froghat, raccoon, pecoband, orchelm, catcap, lunacap, bearcap, witchcap, thiefscarf, wolfcap, angelingcap, devilingcap, jester, beret, poringhat_f, froghat_f, raccoon_f, pecoband_f, orchelm_f, catcap_f, lunacap_f, bearcap_f, witchcap_f, thiefscarf_f, wolfcap_f, angelingcap_f, devilingcap_f, jester_f, beret_f, bunny_f, helm_f, sporehat_f, applearcher_f, circlet_f.

Espalda · poringpack, fallenwings, bluewings, urielwings, fairywings. Expanded Super Novice comparte las poses de Super Novice.

## DOM

ID literales en index.html. Las coincidencias de cadenas en JS son pistas, pueden incluir homónimos. Seguir data-* para los paneles dinámicos.

| ID | Etiqueta | Coincidencias JS |
| --- | --- | --- |
| [game](../index.html#L41) | main | [music.js:132](../music.js#L132), [game.js:75](../game.js#L75), [game.js:338](../game.js#L338), [game.js:339](../game.js#L339) |
| [scene](../index.html#L42) | canvas | [game.js:4](../game.js#L4) |
| [status](../index.html#L44) | section | [inventory.js:301](../inventory.js#L301), [inventory.js:319](../inventory.js#L319), [inventory.js:575](../inventory.js#L575), [town.js:107](../town.js#L107) |
| [portrait](../index.html#L45) | div | — |
| [face](../index.html#L45) | canvas | [game.js:641](../game.js#L641) |
| [job](../index.html#L47) | b | [progression.js:140](../progression.js#L140), [progression.js:170](../progression.js#L170), [game.js:638](../game.js#L638), [game.js:640](../game.js#L640) |
| [level](../index.html#L47) | span | [skills.js:983](../skills.js#L983), [skills.js:1036](../skills.js#L1036), [skills.js:1059](../skills.js#L1059), [menus.js:284](../menus.js#L284), [progression.js:231](../progression.js#L231), [game.js:207](../game.js#L207), [game.js:271](../game.js#L271), [game.js:274](../game.js#L274), [game.js:639](../game.js#L639), [game.js:919](../game.js#L919) |
| [hp](../index.html#L48) | i | [equipment.js:211](../equipment.js#L211), [game.js:673](../game.js#L673) |
| [hpText](../index.html#L48) | strong | [game.js:673](../game.js#L673) |
| [sp](../index.html#L49) | i | [equipment.js:211](../equipment.js#L211), [game.js:674](../game.js#L674) |
| [spText](../index.html#L49) | strong | [game.js:674](../game.js#L674) |
| [baseLabel](../index.html#L50) | label | [game.js:671](../game.js#L671) |
| [xp](../index.html#L50) | i | [game.js:675](../game.js#L675) |
| [xpText](../index.html#L50) | strong | [game.js:675](../game.js#L675) |
| [jobLabel](../index.html#L51) | label | [game.js:672](../game.js#L672) |
| [jobXp](../index.html#L51) | i | [game.js:676](../game.js#L676) |
| [jobText](../index.html#L51) | strong | [game.js:676](../game.js#L676) |
| [location](../index.html#L54) | div | — |
| [cityName](../index.html#L55) | span | [game.js:80](../game.js#L80) |
| [district](../index.html#L56) | div | [game.js:337](../game.js#L337), [game.js:677](../game.js#L677) |
| [clock](../index.html#L58) | div | — |
| [time](../index.html#L59) | time | [game.js:678](../game.js#L678) |
| [mobIcon](../index.html#L59) | canvas | [game.js:1028](../game.js#L1028) |
| [kills](../index.html#L59) | b | [game.js:680](../game.js#L680) |
| [goal](../index.html#L60) | div | [game.js:685](../game.js#L685) |
| [areaName](../index.html#L60) | div | [game.js:694](../game.js#L694) |
| [bossBar](../index.html#L61) | div | [game.js:106](../game.js#L106), [game.js:695](../game.js#L695), [game.js:696](../game.js#L696) |
| [warp](../index.html#L62) | button | [progression.js:169](../progression.js#L169), [world.js:164](../world.js#L164), [game.js:113](../game.js#L113), [game.js:225](../game.js#L225), [game.js:679](../game.js#L679) |
| [boostTimers](../index.html#L63) | div | [game.js:686](../game.js#L686) |
| [deck](../index.html#L65) | section | [music.js:49](../music.js#L49) |
| [options](../index.html#L66) | button | [music.js:46](../music.js#L46), [music.js:161](../music.js#L161) |
| [position](../index.html#L68) | span | [music.js:65](../music.js#L65) |
| [song](../index.html#L68) | span | [music.js:33](../music.js#L33), [music.js:40](../music.js#L40), [music.js:43](../music.js#L43), [music.js:159](../music.js#L159) |
| [prevSong](../index.html#L70) | button | [music.js:163](../music.js#L163) |
| [playSong](../index.html#L71) | button | [music.js:47](../music.js#L47), [music.js:48](../music.js#L48), [music.js:165](../music.js#L165) |
| [nextSong](../index.html#L72) | button | [music.js:164](../music.js#L164) |
| [music](../index.html#L76) | button | [menus.js:267](../menus.js#L267), [menus.js:283](../menus.js#L283), [music.js:50](../music.js#L50), [music.js:67](../music.js#L67), [music.js:162](../music.js#L162), [music.js:180](../music.js#L180), [game.js:251](../game.js#L251), [game.js:252](../game.js#L252) |
| [sound](../index.html#L77) | button | [game.js:180](../game.js#L180), [game.js:181](../game.js#L181), [game.js:182](../game.js#L182), [game.js:229](../game.js#L229) |
| [guide](../index.html#L78) | button | [menus.js:68](../menus.js#L68), [menus.js:76](../menus.js#L76), [menus.js:287](../menus.js#L287), [menus.js:324](../menus.js#L324), [game.js:227](../game.js#L227) |
| [pause](../index.html#L79) | button | [menus.js:206](../menus.js#L206), [menus.js:220](../menus.js#L220), [menus.js:295](../menus.js#L295), [music.js:178](../music.js#L178), [music.js:179](../music.js#L179), [game.js:230](../game.js#L230), [game.js:253](../game.js#L253), [game.js:261](../game.js#L261) |
| [map](../index.html#L82) | canvas | [music.js:136](../music.js#L136), [game.js:6](../game.js#L6) |
| [mapOut](../index.html#L85) | button | [music.js:127](../music.js#L127), [music.js:146](../music.js#L146) |
| [mapReset](../index.html#L86) | button | [music.js:148](../music.js#L148) |
| [mapPoring](../index.html#L87) | canvas | [game.js:1029](../game.js#L1029) |
| [mapScale](../index.html#L88) | output | [music.js:129](../music.js#L129) |
| [mapIn](../index.html#L90) | button | [music.js:128](../music.js#L128), [music.js:147](../music.js#L147) |
| [shortcuts](../index.html#L94) | nav | — |
| [statsButton](../index.html#L95) | button | [game.js:231](../game.js#L231) |
| [statPoints](../index.html#L95) | b | [game.js:648](../game.js#L648), [game.js:649](../game.js#L649) |
| [skillsButton](../index.html#L96) | button | [game.js:232](../game.js#L232) |
| [bagButton](../index.html#L97) | button | [game.js:237](../game.js#L237) |
| [bestiaryButton](../index.html#L98) | button | [game.js:228](../game.js#L228) |
| [forgeButton](../index.html#L99) | button | [game.js:233](../game.js#L233) |
| [hatButton](../index.html#L100) | button | [game.js:234](../game.js#L234) |
| [stylistButton](../index.html#L101) | button | [game.js:235](../game.js#L235) |
| [guildButton](../index.html#L102) | button | [game.js:236](../game.js#L236) |
| [questBadge](../index.html#L102) | b | [game.js:653](../game.js#L653) |
| [departure](../index.html#L104) | div | — |
| [saveWarning](../index.html#L105) | span | [game.js:36](../game.js#L36), [game.js:54](../game.js#L54), [game.js:1025](../game.js#L1025) |
| [rosterButton](../index.html#L107) | button | [game.js:226](../game.js#L226) |
| [kafraButton](../index.html#L108) | button | [game.js:227](../game.js#L227) |
| [townSouls](../index.html#L108) | b | [game.js:650](../game.js#L650) |
| [start](../index.html#L111) | button | [menus.js:49](../menus.js#L49), [menus.js:264](../menus.js#L264), [menus.js:336](../menus.js#L336), [game.js:224](../game.js#L224) |
| [departureBag](../index.html#L112) | button | [game.js:237](../game.js#L237) |
| [skills](../index.html#L117) | section | [skills.js:587](../skills.js#L587), [skills.js:991](../skills.js#L991), [skills.js:1019](../skills.js#L1019), [skills.js:1079](../skills.js#L1079), [skills.js:1087](../skills.js#L1087), [skills.js:1109](../skills.js#L1109), [menus.js:285](../menus.js#L285), [menus.js:329](../menus.js#L329), [town.js:9](../town.js#L9), [game.js:272](../game.js#L272), [game.js:647](../game.js#L647) |
| [loot](../index.html#L118) | div | — |
| [soulCount](../index.html#L119) | b | [game.js:698](../game.js#L698) |
| [ironCount](../index.html#L120) | b | [game.js:699](../game.js#L699) |
| [oreCount](../index.html#L121) | b | [game.js:700](../game.js#L700) |
| [toast](../index.html#L123) | span | [menus.js:235](../menus.js#L235), [game.js:105](../game.js#L105), [game.js:193](../game.js#L193), [game.js:194](../game.js#L194), [game.js:535](../game.js#L535) |
| [overlay](../index.html#L124) | div | [game.js:211](../game.js#L211), [game.js:218](../game.js#L218) |
| [dialog](../index.html#L125) | section | [skills.js:1088](../skills.js#L1088), [skills.js:1091](../skills.js#L1091), [skills.js:1092](../skills.js#L1092), [menus.js:50](../menus.js#L50), [menus.js:111](../menus.js#L111), [menus.js:114](../menus.js#L114), [menus.js:134](../menus.js#L134), [menus.js:142](../menus.js#L142), [menus.js:216](../menus.js#L216), [menus.js:248](../menus.js#L248), [menus.js:278](../menus.js#L278), [menus.js:283](../menus.js#L283), [inventory.js:254](../inventory.js#L254), [inventory.js:312](../inventory.js#L312), [inventory.js:328](../inventory.js#L328), [inventory.js:557](../inventory.js#L557), [progression.js:40](../progression.js#L40), [progression.js:48](../progression.js#L48), [progression.js:49](../progression.js#L49), [progression.js:183](../progression.js#L183), [progression.js:184](../progression.js#L184), [progression.js:212](../progression.js#L212), [progression.js:259](../progression.js#L259), [stylist.js:49](../stylist.js#L49), [town.js:115](../town.js#L115), [music.js:206](../music.js#L206), [game.js:206](../game.js#L206), [game.js:208](../game.js#L208), [game.js:212](../game.js#L212), [game.js:213](../game.js#L213), [game.js:219](../game.js#L219), [game.js:238](../game.js#L238), [game.js:275](../game.js#L275) |
| [loading](../index.html#L127) | div | [game.js:1030](../game.js#L1030), [game.js:1036](../game.js#L1036) |


## Funciones

En orden de carga y declaración. Funciones con nombre, constantes y variables de primer nivel, incluidas las constantes de las clausuras de skills y music. Buscar los manejadores anónimos por evento o ID de DOM.

### [catalog.js](../catalog.js)

[regions 6](../catalog.js#L6) · [modes 76](../catalog.js#L76) · [jobs 81](../catalog.js#L81) · [defenseProfiles 105](../catalog.js#L105) · [attributes 106](../catalog.js#L106) · [baseJobs 115](../catalog.js#L115) · [gates 117](../catalog.js#L117) · [signatures 118](../catalog.js#L118) · [heirs 125](../catalog.js#L125) · [descendants 128](../catalog.js#L128) · [lineage 131](../catalog.js#L131) · [limits 136](../catalog.js#L136) · [draws 138](../catalog.js#L138) · [dropRates 142](../catalog.js#L142) · [drawPools 144](../catalog.js#L144) · [baseQuests 150](../catalog.js#L150) · [guildQuests 162](../catalog.js#L162) · [monsters 181](../catalog.js#L181) · [enemyStats 235](../catalog.js#L235) · [enemyBook 238](../catalog.js#L238) · [rewards 287](../catalog.js#L287) · [gearSlots 337](../catalog.js#L337) · [starterWeapons 341](../catalog.js#L341) · [equipment 342](../catalog.js#L342) · [extraDrops 425](../catalog.js#L425) · [drawGear 474](../catalog.js#L474) · [cardTable 483](../catalog.js#L483)

### [elements.js](../elements.js)

[elements 5](../elements.js#L5) · [elementChart 9](../elements.js#L9) · [elementIndex 21](../elements.js#L21) · [elementRate 22](../elements.js#L22) · [mobElements 25](../elements.js#L25) · [skillElements 37](../elements.js#L37) · [enemyElements 46](../elements.js#L46) · [weaponCards 54](../elements.js#L54) · [armorCards 55](../elements.js#L55) · [pieceElement 56](../elements.js#L56) · [elementSummary 63](../elements.js#L63)

### [terrain.js](../terrain.js)

[paintSector 4](../terrain.js#L4) · [random 21](../terrain.js#L21) · [texture 27](../terrain.js#L27) · [shade 31](../terrain.js#L31) · [bush 40](../terrain.js#L40) · [stone 45](../terrain.js#L45) · [cactus 55](../terrain.js#L55) · [stem 57](../terrain.js#L57) · [dryLand 67](../terrain.js#L67) · [tree 86](../terrain.js#L86)

### [adventure.js](../adventure.js)

[statCost 4](../adventure.js#L4) · [levelPoints 5](../adventure.js#L5) · [earnedPoints 7](../adventure.js#L7) · [nextGrant 13](../adventure.js#L13) · [remainingPoints 18](../adventure.js#L18) · [startingStats 26](../adventure.js#L26) · [emptyProfile 31](../adventure.js#L31) · [defenseFor 35](../adventure.js#L35) · [dexWeapon 42](../adventure.js#L42) · [statsFor 43](../adventure.js#L43) · [baseXP 105](../adventure.js#L105) · [jobXP 106](../adventure.js#L106) · [characterXP 107](../adventure.js#L107) · [baseCost 108](../adventure.js#L108) · [jobCost 109](../adventure.js#L109) · [career 113](../adventure.js#L113) · [characterLevel 116](../adventure.js#L116) · [careerText 122](../adventure.js#L122) · [gainCharacterXP 126](../adventure.js#L126) · [pickups 140](../adventure.js#L140) · [supplies 146](../adventure.js#L146) · [receive 177](../adventure.js#L177) · [loadProfile 181](../adventure.js#L181) · [manageSupply 203](../adventure.js#L203) · [sectorLoot 218](../adventure.js#L218) · [lootFactor 219](../adventure.js#L219) · [rollLoot 222](../adventure.js#L222)

### [equipment.js](../equipment.js)

[refineRules 13](../equipment.js#L13) · [mineralPrices 20](../equipment.js#L20) · [gearSources 21](../equipment.js#L21) · [fitsJob 24](../equipment.js#L24) · [gearJobs 27](../equipment.js#L27) · [twoHanded 32](../equipment.js#L32) · [gearIcon 35](../equipment.js#L35) · [gearInfo 38](../equipment.js#L38) · [itemLabel 42](../equipment.js#L42) · [newGear 46](../equipment.js#L46) · [starterWeapon 49](../equipment.js#L49) · [matchesPlace 52](../equipment.js#L52) · [ensureEquipment 55](../equipment.js#L55) · [rollEquipment 110](../equipment.js#L110) · [storeEquipment 126](../equipment.js#L126) · [refreshOwners 134](../equipment.js#L134) · [outfit 141](../equipment.js#L141) · [gearLevel 144](../equipment.js#L144) · [activeGear 147](../equipment.js#L147) · [equipGear 164](../equipment.js#L164) · [pieceStats 175](../equipment.js#L175) · [gearModifiers 192](../equipment.js#L192) · [gearPrice 217](../equipment.js#L217) · [sellGear 223](../equipment.js#L223) · [smithCost 230](../equipment.js#L230) · [refineChance 238](../equipment.js#L238) · [materialBalance 244](../equipment.js#L244) · [canPay 248](../equipment.js#L248) · [spendMaterials 251](../equipment.js#L251) · [buyMineral 260](../equipment.js#L260) · [weaponBreakRate 266](../equipment.js#L266) · [breakWeapon 267](../equipment.js#L267) · [forge 280](../equipment.js#L280) · [hatRecipes 308](../equipment.js#L308) · [hatHunts 329](../equipment.js#L329) · [huntGoals 336](../equipment.js#L336) · [huntProgress 338](../equipment.js#L338) · [hasModel 342](../equipment.js#L342) · [craftHat 343](../equipment.js#L343)

### [skills.js](../skills.js)

[berserk 5](../skills.js#L5) · [jobChoices 6](../skills.js#L6) · [rollSkillRanks 7](../skills.js#L7) · [luckyDraft 10](../skills.js#L10) · [auraRadius 12](../skills.js#L12) · [auraRanksFor 13](../skills.js#L13) · [ranks 14](../skills.js#L14) · [physicalAttacks 25](../skills.js#L25) · [cooldownFor 29](../skills.js#L29) · [magical 30](../skills.js#L30) · [reduction 31](../skills.js#L31) · [book 38](../skills.js#L38) · [aura 39](../skills.js#L39) · [passive 42](../skills.js#L42) · [active 45](../skills.js#L45) · [rank 48](../skills.js#L48) · [activeBuff 49](../skills.js#L49) · [percent 50](../skills.js#L50) · [atk 51](../skills.js#L51) · [matk 52](../skills.js#L52) · [withElement 55](../skills.js#L55) · [hit 60](../skills.js#L60) · [inside 61](../skills.js#L61) · [around 62](../skills.js#L62) · [crowd 63](../skills.js#L63) · [cc 64](../skills.js#L64) · [heal 69](../skills.js#L69) · [fire 76](../skills.js#L76) · [buff 77](../skills.js#L77) · [later 83](../skills.js#L83) · [tickStrikes 87](../skills.js#L87) · [barrage 95](../skills.js#L95) · [shoot 113](../skills.js#L113) · [pulse 127](../skills.js#L127) · [field 137](../skills.js#L137) · [meteors 143](../skills.js#L143) · [trap 155](../skills.js#L155) · [tickFields 159](../skills.js#L159) · [spear 268](../skills.js#L268) · [blitz 319](../skills.js#L319) · [stormPulse 365](../skills.js#L365) · [dispellable 439](../skills.js#L439) · [bolts 445](../skills.js#L445) · [performance 466](../skills.js#L466) · [manualSkill 509](../skills.js#L509) · [paths 517](../skills.js#L517) · [sections 541](../skills.js#L541) · [trees 542](../skills.js#L542) · [grantSignature 550](../skills.js#L550) · [hasLearned 558](../skills.js#L558) · [draftSize 559](../skills.js#L559) · [jobSummary 560](../skills.js#L560) · [tier 572](../skills.js#L572) · [currentTier 575](../skills.js#L575) · [syncSkills 578](../skills.js#L578) · [initSkills 586](../skills.js#L586) · [skillBonuses 600](../skills.js#L600) · [skillGuard 632](../skills.js#L632) · [skillOnBasic 651](../skills.js#L651) · [costFor 688](../skills.js#L688) · [castTime 694](../skills.js#L694) · [weaponNeeded 698](../skills.js#L698) · [targetFor 711](../skills.js#L711) · [release 728](../skills.js#L728) · [refreshAuras 759](../skills.js#L759) · [tickAuras 766](../skills.js#L766) · [updateSkills 786](../skills.js#L786) · [drawSkillEffects 845](../skills.js#L845) · [unlocked 928](../skills.js#L928) · [canLearn 929](../skills.js#L929) · [drawOptions 931](../skills.js#L931) · [draw 935](../skills.js#L935) · [nextRank 953](../skills.js#L953) · [details 954](../skills.js#L954) · [chooseSkill 961](../skills.js#L961) · [showSkills 994](../skills.js#L994) · [resolveChoice 1035](../skills.js#L1035) · [replaceDraft 1057](../skills.js#L1057) · [toggleSkill 1074](../skills.js#L1074) · [handleSkillMenu 1082](../skills.js#L1082) · [skillHUD 1096](../skills.js#L1096) · [updateSkillHUD 1108](../skills.js#L1108)

### [enemies.js](../enemies.js)

[initEnemies 3](../enemies.js#L3) · [spawn 11](../enemies.js#L11) · [enemyFormation 52](../enemies.js#L52) · [enemyDamage 72](../enemies.js#L72) · [enemyHit 81](../enemies.js#L81) · [meleeProcs 98](../enemies.js#L98) · [meleeImpact 111](../enemies.js#L111) · [enemyCycles 122](../enemies.js#L122) · [enemySpells 138](../enemies.js#L138) · [markGround 177](../enemies.js#L177) · [releaseSpell 278](../enemies.js#L278) · [insideThreat 323](../enemies.js#L323) · [updateMarks 333](../enemies.js#L333) · [fieldSpells 367](../enemies.js#L367) · [pickEnemySkill 381](../enemies.js#L381) · [moveEnemies 414](../enemies.js#L414) · [drawThreats 514](../enemies.js#L514) · [drawEnemy 584](../enemies.js#L584)

### [menus.js](../menus.js)

[icon 3](../menus.js#L3) · [action 6](../menus.js#L6) · [heading 9](../menus.js#L9) · [bag 12](../menus.js#L12) · [routePreviews 17](../menus.js#L17) · [routePreview 18](../menus.js#L18) · [expedition 26](../menus.js#L26) · [kafraMenu 59](../menus.js#L59) · [guide 75](../menus.js#L75) · [showStats 91](../menus.js#L91) · [editStats 136](../menus.js#L136) · [applyStats 144](../menus.js#L144) · [drawPortrait 157](../menus.js#L157) · [habitats 164](../menus.js#L164) · [albumFrom 182](../menus.js#L182) · [album 183](../menus.js#L183) · [pause 218](../menus.js#L218) · [finish 227](../menus.js#L227) · [showSummary 250](../menus.js#L250) · [confirmReset 266](../menus.js#L266) · [back 275](../menus.js#L275) · [onMenuClick 301](../menus.js#L301)

### [inventory.js](../inventory.js)

[bagTabs 3](../inventory.js#L3) · [bagTab 6](../inventory.js#L6) · [selectedSlot 7](../inventory.js#L7) · [bagOrder 8](../inventory.js#L8) · [bagOrders 9](../inventory.js#L9) · [bagNames 10](../inventory.js#L10) · [bagText 11](../inventory.js#L11) · [materialUses 12](../inventory.js#L12) · [sortItems 23](../inventory.js#L23) · [smithUid 51](../inventory.js#L51) · [zenyLabel 52](../inventory.js#L52) · [cardEffect 54](../inventory.js#L54) · [cardName 58](../inventory.js#L58) · [gearSlotsInBag 61](../inventory.js#L61) · [inventorySlots 71](../inventory.js#L71) · [gearButton 90](../inventory.js#L90) · [supplyButton 93](../inventory.js#L93) · [bagGrid 96](../inventory.js#L96) · [gearBonuses 113](../inventory.js#L113) · [pieceType 120](../inventory.js#L120) · [placeFor 124](../inventory.js#L124) · [planJob 129](../inventory.js#L129) · [equipBlock 132](../inventory.js#L132) · [pieceDetails 142](../inventory.js#L142) · [slotDetails 181](../inventory.js#L181) · [mannequin 220](../inventory.js#L220) · [bagTitle 247](../inventory.js#L247) · [renderInventory 252](../inventory.js#L252) · [openBag 272](../inventory.js#L272) · [moveKafraBatch 332](../inventory.js#L332) · [inventoryAction 360](../inventory.js#L360) · [saveGear 402](../inventory.js#L402) · [inspectPiece 408](../inventory.js#L408) · [modifyEquipment 414](../inventory.js#L414) · [bindGearDrag 433](../inventory.js#L433) · [stockLabel 456](../inventory.js#L456) · [forgePrice 460](../inventory.js#L460) · [forgeDetails 468](../inventory.js#L468) · [catalogMenu 492](../inventory.js#L492) · [workshopTab 527](../inventory.js#L527) · [hatMenu 528](../inventory.js#L528) · [smithMenu 561](../inventory.js#L561) · [onGearClick 578](../inventory.js#L578)

### [progression.js](../progression.js)

[talents 3](../progression.js#L3) · [soulStats 8](../progression.js#L8) · [soulRank 13](../progression.js#L13) · [soulBonus 14](../progression.js#L14) · [talentLimit 15](../progression.js#L15) · [buyTalent 16](../progression.js#L16) · [talentPrice 27](../progression.js#L27) · [talentMenu 28](../progression.js#L28) · [upgradesMenu 38](../progression.js#L38) · [gachaMenu 52](../progression.js#L52) · [initRoster 76](../progression.js#L76) · [possibleJobs 114](../progression.js#L114) · [drawTable 118](../progression.js#L118) · [awardDraw 126](../progression.js#L126) · [revealDraw 158](../progression.js#L158) · [promotionOptions 187](../progression.js#L187) · [showPromotion 199](../progression.js#L199) · [promote 214](../progression.js#L214) · [roster 236](../progression.js#L236) · [selectCharacter 263](../progression.js#L263)

### [stylist.js](../stylist.js)

[defaultLook 4](../stylist.js#L4) · [avatarAtlases 5](../stylist.js#L5) · [normalizeLook 9](../stylist.js#L9) · [appearanceOf 12](../stylist.js#L12) · [drawSalonTile 15](../stylist.js#L15) · [stylistMenu 21](../stylist.js#L21) · [preview 50](../stylist.js#L50) · [refresh 55](../stylist.js#L55)

### [cities.js](../cities.js)

[cities 4](../cities.js#L4) · [townMap 31](../cities.js#L31) · [districtAt 32](../cities.js#L32) · [inStreet 35](../cities.js#L35) · [cityWalkable 43](../cities.js#L43) · [moveInCity 51](../cities.js#L51) · [cityRadar 62](../cities.js#L62)

### [town.js](../town.js)

[townServices 4](../town.js#L4) · [drawServices 11](../town.js#L11) · [guildReady 26](../town.js#L26) · [recordJobPeak 27](../town.js#L27) · [materialSources 33](../town.js#L33) · [baseMissionIds 36](../town.js#L36) · [missionIds 37](../town.js#L37) · [creditBaseQuests 38](../town.js#L38) · [questState 47](../town.js#L47) · [completeQuest 59](../town.js#L59) · [guildMenu 74](../town.js#L74)

### [world.js](../world.js)

[itinerary 2](../world.js#L2) · [currentSector 3](../world.js#L3) · [loadSector 4](../world.js#L4) · [fieldImage 10](../world.js#L10) · [sectorLength 12](../world.js#L12) · [sectorTime 13](../world.js#L13) · [routeTime 14](../world.js#L14) · [useWarp 15](../world.js#L15) · [openPortal 20](../world.js#L20) · [drawPortal 35](../world.js#L35) · [mapProgress 56](../world.js#L56) · [mobLimit 57](../world.js#L57) · [treasureSites 58](../world.js#L58) · [seedField 60](../world.js#L60) · [seedHunt 77](../world.js#L77) · [makePatrol 103](../world.js#L103) · [fieldWaves 113](../world.js#L113) · [crossMap 137](../world.js#L137) · [addChest 167](../world.js#L167) · [randomMaterials 179](../world.js#L179) · [giveMaterials 183](../world.js#L183) · [checkTreasure 191](../world.js#L191) · [drawChests 216](../world.js#L216) · [radarDrops 228](../world.js#L228) · [drawRadar 261](../world.js#L261)

### [music.js](../music.js)

[radio 4](../music.js#L4) · [scores 7](../music.js#L7) · [scoreIds 12](../music.js#L12) · [all 14](../music.js#L14) · [scales 18](../music.js#L18) · [zoom 19](../music.js#L19) · [history 28](../music.js#L28) · [persist 29](../music.js#L29) · [resizeTitle 32](../music.js#L32) · [paint 38](../music.js#L38) · [seekDisplay 62](../music.js#L62) · [sync 72](../music.js#L72) · [queue 84](../music.js#L84) · [choose 87](../music.js#L87) · [environment 96](../music.js#L96) · [step 107](../music.js#L107) · [mapZoom 120](../music.js#L120) · [display 131](../music.js#L131) · [toggle 138](../music.js#L138) · [mount 144](../music.js#L144) · [open 177](../music.js#L177)

### [effects.js](../effects.js)

[flash 3](../effects.js#L3) · [skillVisual 6](../effects.js#L6) · [monsterVisual 16](../effects.js#L16) · [drawSpell 23](../effects.js#L23)

### [drops.js](../drops.js)

[collectLoot 4](../drops.js#L4) · [drop 17](../drops.js#L17) · [takeDrop 31](../drops.js#L31) · [updateDrops 71](../drops.js#L71) · [recoverDrops 85](../drops.js#L85) · [drawDrops 90](../drops.js#L90)

### [game.js](../game.js)

[scene 4](../game.js#L4) · [ctx 5](../game.js#L5) · [map 6](../game.js#L6) · [TAU 7](../game.js#L7) · [clamp 8](../game.js#L8) · [dist 9](../game.js#L9) · [direction 10](../game.js#L10) · [formatTime 11](../game.js#L11) · [images 12](../game.js#L12) · [keys 13](../game.js#L13) · [view 14](../game.js#L14) · [mapId 15](../game.js#L15) · [enemies 17](../game.js#L17) · [muted 18](../game.js#L18) · [profile 19](../game.js#L19) · [saveKey 20](../game.js#L20) · [unsavedLoot 29](../game.js#L29) · [saveInventory 31](../game.js#L31) · [resetProgress 40](../game.js#L40) · [recalculate 60](../game.js#L60) · [start 70](../game.js#L70) · [earnExperience 118](../game.js#L118) · [progress 132](../game.js#L132) · [sounds 165](../game.js#L165) · [play 166](../game.js#L166) · [updateSound 179](../game.js#L179) · [toggleSound 184](../game.js#L184) · [notify 192](../game.js#L192) · [resetInput 198](../game.js#L198) · [showDialog 202](../game.js#L202) · [closeDialog 215](../game.js#L215) · [moveHero 315](../game.js#L315) · [pushFrom 351](../game.js#L351) · [floatText 359](../game.js#L359) · [ring 364](../game.js#L364) · [hurt 367](../game.js#L367) · [damageMob 390](../game.js#L390) · [nearestMonster 444](../game.js#L444) · [arrow 457](../game.js#L457) · [meleeArc 460](../game.js#L460) · [drawWindup 466](../game.js#L466) · [basicStrike 478](../game.js#L478) · [swing 508](../game.js#L508) · [autoAttack 513](../game.js#L513) · [update 531](../game.js#L531) · [spriteAtlas 577](../game.js#L577) · [drawCloak 582](../game.js#L582) · [sprite 588](../game.js#L588) · [updateCharacter 636](../game.js#L636) · [setText 657](../game.js#L657) · [gauge 661](../game.js#L661) · [updateHUD 670](../game.js#L670) · [resize 704](../game.js#L704) · [follow 716](../game.js#L716) · [ellipse 727](../game.js#L727) · [shadow 733](../game.js#L733) · [label 737](../game.js#L737) · [spark 747](../game.js#L747) · [drawFountain 759](../game.js#L759) · [drawTown 785](../game.js#L785) · [drawHero 802](../game.js#L802) · [drawEffect 858](../game.js#L858) · [drawField 925](../game.js#L925) · [miniMap 945](../game.js#L945) · [draw 966](../game.js#L966) · [lastFrame 986](../game.js#L986) · [animate 987](../game.js#L987) · [init 999](../game.js#L999) · [loadImages 1004](../game.js#L1004)

### [tests.cjs](../tests.cjs)

[assert 4](../tests.cjs#L4) · [fs 5](../tests.cjs#L5) · [path 6](../tests.cjs#L6) · [vm 7](../tests.cjs#L7) · [read 8](../tests.cjs#L8) · [noop 9](../tests.cjs#L9) · [canvas 10](../tests.cjs#L10) · [node 13](../tests.cjs#L13) · [env 16](../tests.cjs#L16) · [checks 26](../tests.cjs#L26)

### [balance.cjs](../balance.cjs)

[fs 3](../balance.cjs#L3) · [env 4](../balance.cjs#L4) · [audit 5](../balance.cjs#L5)

### [navegador.cjs](../navegador.cjs)

[fs 3](../navegador.cjs#L3) · [assert 6](../navegador.cjs#L6) · [browser 8](../navegador.cjs#L8) · [check 11](../navegador.cjs#L11) · [js 58](../navegador.cjs#L58) · [capture 63](../navegador.cjs#L63) · [checkStart 82](../navegador.cjs#L82)

### [evaluar.cjs](../evaluar.cjs)

[vm 4](../evaluar.cjs#L4) · [env 5](../evaluar.cjs#L5) · [baseXP 6](../evaluar.cjs#L6) · [characterXP 7](../evaluar.cjs#L7) · [jobXP 8](../evaluar.cjs#L8) · [chance 9](../evaluar.cjs#L9) · [levels 10](../evaluar.cjs#L10) · [minutes 11](../evaluar.cjs#L11) · [threshold1 12](../evaluar.cjs#L12) · [levelAt 13](../evaluar.cjs#L13) · [trial 14](../evaluar.cjs#L14) · [simulate 83](../evaluar.cjs#L83) · [report 91](../evaluar.cjs#L91)

### [indexar-bgm.cjs](../indexar-bgm.cjs)

[fs 3](../indexar-bgm.cjs#L3) · [dir 4](../indexar-bgm.cjs#L4) · [title 5](../indexar-bgm.cjs#L5) · [tracks 19](../indexar-bgm.cjs#L19)

### [recursos/indexar.cjs](../recursos/indexar.cjs)

[fs 3](../recursos/indexar.cjs#L3) · [root 4](../recursos/indexar.cjs#L4) · [files 5](../recursos/indexar.cjs#L5) · [get 6](../recursos/indexar.cjs#L6) · [decode 7](../recursos/indexar.cjs#L7) · [original 8](../recursos/indexar.cjs#L8) · [scan 11](../recursos/indexar.cjs#L11) · [read 26](../recursos/indexar.cjs#L26) · [chunk 31](../recursos/indexar.cjs#L31) · [tile 37](../recursos/indexar.cjs#L37) · [pixels 38](../recursos/indexar.cjs#L38) · [thumb 39](../recursos/indexar.cjs#L39) · [sheet 40](../recursos/indexar.cjs#L40) · [firstFrame 49](../recursos/indexar.cjs#L49) · [part 51](../recursos/indexar.cjs#L51) · [rows 93](../recursos/indexar.cjs#L93) · [paired 94](../recursos/indexar.cjs#L94) · [summary 127](../recursos/indexar.cjs#L127)

### [recursos/profesiones.cjs](../recursos/profesiones.cjs)

[fs 3](../recursos/profesiones.cjs#L3) · [root 4](../recursos/profesiones.cjs#L4) · [regionsOnly 5](../recursos/profesiones.cjs#L5) · [files 6](../recursos/profesiones.cjs#L6) · [kr 7](../recursos/profesiones.cjs#L7) · [bases 8](../recursos/profesiones.cjs#L8) · [png 12](../recursos/profesiones.cjs#L12) · [chunk 13](../recursos/profesiones.cjs#L13) · [itemsDir 25](../recursos/profesiones.cjs#L25) · [bmp 26](../recursos/profesiones.cjs#L26) · [icon 27](../recursos/profesiones.cjs#L27) · [exportBitmap 30](../recursos/profesiones.cjs#L30) · [read 50](../recursos/profesiones.cjs#L50) · [int 71](../recursos/profesiones.cjs#L71) · [width 85](../recursos/profesiones.cjs#L85) · [u 86](../recursos/profesiones.cjs#L86) · [paint 87](../recursos/profesiones.cjs#L87) · [bodies 100](../recursos/profesiones.cjs#L100) · [sexes 101](../recursos/profesiones.cjs#L101) · [performer 103](../recursos/profesiones.cjs#L103) · [hair 190](../recursos/profesiones.cjs#L190) · [add 203](../recursos/profesiones.cjs#L203) · [regionalMobs 219](../recursos/profesiones.cjs#L219) · [originalMobs 221](../recursos/profesiones.cjs#L221) · [poses 223](../recursos/profesiones.cjs#L223) · [regionFrame 224](../recursos/profesiones.cjs#L224) · [counts 232](../recursos/profesiones.cjs#L232)

### [recursos/terrenos.cjs](../recursos/terrenos.cjs)

[fs 3](../recursos/terrenos.cjs#L3) · [assert 4](../recursos/terrenos.cjs#L4) · [root 5](../recursos/terrenos.cjs#L5) · [read 6](../recursos/terrenos.cjs#L6) · [selections 7](../recursos/terrenos.cjs#L7) · [cols 13](../recursos/terrenos.cjs#L13) · [tiles 14](../recursos/terrenos.cjs#L14) · [bitmap 15](../recursos/terrenos.cjs#L15) · [connectivity 30](../recursos/terrenos.cjs#L30) · [foliage 78](../recursos/terrenos.cjs#L78) · [first 80](../recursos/terrenos.cjs#L80) · [height 81](../recursos/terrenos.cjs#L81) · [paint 83](../recursos/terrenos.cjs#L83) · [chunk 100](../recursos/terrenos.cjs#L100) · [header 106](../recursos/terrenos.cjs#L106)

### [recursos/habilidades.cjs](../recursos/habilidades.cjs)

[fs 3](../recursos/habilidades.cjs#L3) · [dir 4](../recursos/habilidades.cjs#L4) · [read 5](../recursos/habilidades.cjs#L5) · [proposal 6](../recursos/habilidades.cjs#L6) · [defined 7](../recursos/habilidades.cjs#L7) · [aliases 8](../recursos/habilidades.cjs#L8) · [symbols 9](../recursos/habilidades.cjs#L9) · [skills 31](../recursos/habilidades.cjs#L31)
