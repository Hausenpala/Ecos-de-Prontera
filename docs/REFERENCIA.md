# Índice técnico de Ecos de Prontera

[Manual](../README.md) · [Mantenimiento](MANTENIMIENTO.md) · Generado por [indice.cjs](indice.cjs).

Regenerar con node Survivors/docs/indice.cjs --actualizar desde data. Sin argumento comprueba si hay diferencias. Buscar por identificador si el editor ignora los números de línea.

15 profesiones, 90 habilidades definidas, 45 enemigos, 33 modelos y 14 suministros.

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
| sword | Swordsman | — | 83 / 26 | 78 / 0.99 | sm_bash | blade |
| knight | Knight | sword | 90 / 29 | 84 / 0.93 | kn_bowlingbash | blade |
| lord | Lord Knight | knight | 97 / 34 | 89 / 0.9 | lk_aurablade | blade |
| archer | Archer | — | 64 / 28 | 184 / 1.06 | ac_double | bow |
| hunter | Hunter | archer | 68 / 32 | 194 / 0.98 | ht_falcon | bow |
| sniper | Sniper | hunter | 73 / 38 | 206 / 0.95 | sn_sight | bow |
| mage | Mage | — | 55 / 43 | 61 / 1.17 | mg_firebolt | rod |
| wizard | Wizard | mage | 58 / 48 | 65 / 1.13 | wz_jupitel | rod |
| high | High Wizard | wizard | 62 / 56 | 68 / 1.11 | hw_magicpower | rod |


## Habilidades

El ID enlaza al registro. Costes y tiempos base del rango 1 al máximo, antes de modificadores. Arma, alcance y objetivos se resuelven aparte. Ver [Combate](COMBATE.md).

### Novice (novice)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [nv_basic](../skills.js#L144) | Basic Skill | Pasiva · firma | 10 | — | — | — | — | — | [nv_basic](../assets/nv_basic.png) |
| [nv_firstaid](../skills.js#L145) | First Aid | Auto | 5 | — | — | 3 | 8 | 0 | [nv_firstaid](../assets/nv_firstaid.png) |

### Thief (thief)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [tf_double](../skills.js#L153) | Double Attack | Pasiva · firma | 5 | — | — | — | — | — | [tf_double](../assets/tf_double.png) |
| [tf_miss](../skills.js#L152) | Improve Dodge | Pasiva | 4 | — | — | — | — | — | [tf_miss](../assets/tf_miss.png) |
| [tf_steal](../skills.js#L156) | Steal | Pasiva | 5 | — | — | — | — | — | [tf_steal](../assets/tf_steal.png) |
| [tf_hiding](../skills.js#L157) | Hiding | Auto | 3 | — | — | 5 | 14 | 0 | [tf_hiding](../assets/tf_hiding.png) |
| [tf_invenom](../skills.js#L154) | Envenom | Auto | 5 | Veneno | — | 7 | 5 | 0 | [tf_invenom](../assets/tf_invenom.png) |
| [detox](../skills.js#L343) | Detoxify | Auto | 1 | — | — | 4 | 6 | 0 | [tf_detoxify](../assets/tf_detoxify.png) |
| [tf_pickstone](../skills.js#L195) | Recolector | Pasiva | 5 | — | — | — | — | — | [tf_pickstone](../assets/tf_pickstone.png) |
| [tf_throwstone](../skills.js#L150) | Throw Stone | Auto | 5 | Neutral | — | 2 | 2.7 | 0.2 | [tf_throwstone](../assets/tf_throwstone.png) |
| [ricochet](../skills.js#L193) | Rebote | Pasiva | 5 | — | tf_throwstone 1 | — | — | — | [tf_throwstone](../assets/tf_throwstone.png) |

### Assassin (assassin)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [as_sonicblow](../skills.js#L161) | Sonic Blow | Auto · firma | 5 | — | — | 9 → 13 | 4.6 | 0 | [as_sonicblow](../assets/as_sonicblow.png) |
| [as_katar](../skills.js#L160) | Katar Mastery | Pasiva | 5 | — | — | — | — | — | [as_katar](../assets/as_katar.png) |
| [as_grimtooth](../skills.js#L163) | Grimtooth | Auto | 5 | — | as_sonicblow 2, tf_hiding 1 | 9 | 3.9 | 0.18 | [as_grimtooth](../assets/as_grimtooth.png) |
| [as_enchantpoison](../skills.js#L172) | Enchant Poison | Auto | 4 | — | tf_invenom 1 | 7 | 17 | 0 | [as_enchantpoison](../assets/as_enchantpoison.png) |
| [as_venomdust](../skills.js#L174) | Venom Dust | Auto | 5 | Veneno | tf_invenom 2 | 12 | 7 | 0.24 | [as_venomdust](../assets/as_venomdust.png) |
| [as_venomknife](../skills.js#L177) | Venom Knife | Auto | 5 | Veneno | — | 4 | 2.2 | 0 | [as_venomknife](../assets/as_venomknife.png) |
| [as_cloaking](../skills.js#L179) | Cloaking | Auto | 4 | — | tf_hiding 1 | 8 | 15 | 0 | [as_cloaking](../assets/as_cloaking.png) |

### Assassin Cross (cross)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [asc_breaker](../skills.js#L181) | Soul Breaker | Auto · firma | 5 | — | — | 11 → 15 | 4.3 | 0.32 | [asc_breaker](../assets/asc_breaker.png) |
| [asc_edp](../skills.js#L187) | Enchant Deadly Poison | Auto | 5 | — | as_enchantpoison 1 | 16 | 17 | 0.24 | [asc_edp](../assets/asc_edp.png) |
| [asc_meteorassault](../skills.js#L189) | Meteor Assault | Auto | 5 | — | as_sonicblow 2 | 14 | 5 | 0.22 | [asc_meteorassault](../assets/asc_meteorassault.png) |
| [asc_katar](../skills.js#L192) | Advanced Katar Mastery | Pasiva | 5 | — | as_katar 2 | — | — | — | [asc_katar](../assets/asc_katar.png) |

### Super Novice (super)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [al_heal](../skills.js#L198) | Heal | Auto · firma | 5 | — | — | 8 → 12 | 7 | 0.4 | [al_heal](../assets/al_heal.png) |
| [nv_trickdead](../skills.js#L147) | Play Dead | Manual | 3 | — | — | 5 | 25 | 0 | [nv_trickdead](../assets/nv_trickdead.png) |
| [sm_recovery](../skills.js#L224) | Increase HP Recovery | Pasiva | 5 | — | — | — | — | — | [sm_recovery](../assets/sm_recovery.png) |
| [al_blessing](../skills.js#L200) | Blessing | Auto | 5 | — | — | 10 | 19 | 0.25 | [al_blessing](../assets/al_blessing.png) |
| [al_incagi](../skills.js#L202) | Increase AGI | Auto | 4 | — | nv_basic 1 | 8 | 16 | 0.2 | [al_incagi](../assets/al_incagi.png) |
| [mg_firebolt](../skills.js#L306) | Fire Bolt | Auto | 5 | Fuego | — | 9 → 17 | 2.2 | 0.51 → 1.03 | [mg_firebolt](../assets/mg_firebolt.png) |
| [mg_coldbolt](../skills.js#L313) | Cold Bolt | Auto | 5 | Agua | — | 9 → 17 | 2.4 | 0.48 → 0.96 | [mg_coldbolt](../assets/mg_coldbolt.png) |
| [mg_srecovery](../skills.js#L305) | Increase SP Recovery | Pasiva | 5 | — | — | — | — | — | [mg_srecovery](../assets/mg_srecovery.png) |
| [al_holylight](../skills.js#L196) | Holy Light | Auto | 5 | Sagrado | — | 10 | 4.7 | 0.44 | [al_holylight](../assets/al_holylight.png) |

### Expanded Super Novice (hyper)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [sanctuary](../skills.js#L204) | Sanctuary | Auto · firma | 5 | — | — | 16 | 18 | 0.35 | [al_heal](../assets/al_heal.png) |
| [doubleBash](../skills.js#L209) | Double Bowling Bash | Auto | 5 | — | nv_basic 3 | 18 | 6 | 0.45 | [kn_bowlingbash](../assets/kn_bowlingbash.png) |
| [buster](../skills.js#L215) | Meteor Storm Buster | Auto | 5 | Fuego | mg_firebolt 1 | 22 | 8 | 1.15 | [wz_meteorstorm](../assets/wz_meteorstorm.png) |
| [nova](../skills.js#L218) | Jack Frost Nova | Auto | 5 | Agua | nv_basic 1 | 15 | 7 | 0.43 | [mg_frostdiver](../assets/mg_frostdiver.png) |
| [mg_fireball](../skills.js#L308) | Fire Ball | Auto | 5 | Fuego | mg_firebolt 2 | 14 | 3 | 0.64 | [mg_fireball](../assets/mg_fireball.png) |
| [mg_energycoat](../skills.js#L324) | Energy Coat | Auto | 3 | — | — | 10 | 16 | 0.35 | [mg_energycoat](../assets/mg_energycoat.png) |

### Swordsman (sword)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [sm_bash](../skills.js#L225) | Bash | Auto · firma | 5 | — | — | 8 | 2 | 0 | [sm_bash](../assets/sm_bash.png) |
| [sm_sword](../skills.js#L222) | Sword Mastery | Pasiva | 5 | — | — | — | — | — | [sm_sword](../assets/sm_sword.png) |
| [sm_magnum](../skills.js#L229) | Magnum Break | Auto | 5 | Fuego | sm_bash 1 | 14 | 4 | 0 | [sm_magnum](../assets/sm_magnum.png) |
| [sm_provoke](../skills.js#L231) | Provoke | Auto | 5 | — | — | 5 | 10 | 0 | [sm_provoke](../assets/sm_provoke.png) |
| [sm_endure](../skills.js#L233) | Endure | Auto | 4 | — | sm_provoke 1 | 8 | 10 | 0 | [sm_endure](../assets/sm_endure.png) |
| [sm_fatalblow](../skills.js#L228) | Fatal Blow | Pasiva | 1 | — | sm_bash 2 | — | — | — | [sm_fatalblow](../assets/sm_fatalblow.png) |
| [sm_twohand](../skills.js#L223) | Two-Handed Sword Mastery | Pasiva | 5 | — | sm_sword 1 | — | — | — | [sm_twohand](../assets/sm_twohand.png) |
| [sm_recovery](../skills.js#L224) | Increase HP Recovery | Pasiva | 5 | — | — | — | — | — | [sm_recovery](../assets/sm_recovery.png) |

### Lord Knight (lord)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [lk_aurablade](../skills.js#L355) | Aura Blade | Auto · firma | 5 | — | — | 10 | 12 | 0 | [lk_aurablade](../assets/lk_aurablade.png) |
| [lk_concentration](../skills.js#L357) | Concentration | Auto | 5 | — | — | 10 | 12 | 0 | [lk_concentration](../assets/lk_concentration.png) |
| [lk_spiralpierce](../skills.js#L359) | Spiral Pierce | Auto | 5 | — | kn_pierce 2 | 15 | 6 | 0.32 | [lk_spiralpierce](../assets/lk_spiralpierce.png) |
| [lk_headcrush](../skills.js#L362) | Head Crush | Auto | 5 | — | — | 9 | 5 | 0 | [lk_headcrush](../assets/lk_headcrush.png) |
| [lk_jointbeat](../skills.js#L368) | Joint Beat | Auto | 5 | — | — | 8 | 5 | 0 | [lk_jointbeat](../assets/lk_jointbeat.png) |
| [lk_berserk](../skills.js#L370) | Berserk | Manual | 1 | — | — | ()=>Math.ceil(hero.maxSp*.2) | 35 | 0 | [lk_berserk](../assets/lk_berserk.png) |

### Sniper (sniper)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [sn_sight](../skills.js#L377) | True Sight | Auto · firma | 5 | — | — | 12 | 14 | 0 | [sn_sight](../assets/sn_sight.png) |
| [sn_falconassault](../skills.js#L379) | Falcon Assault | Auto | 5 | — | ht_blitzbeat 2 | 14 | 6 | 0.26 | [sn_falconassault](../assets/sn_falconassault.png) |
| [sn_sharpshooting](../skills.js#L384) | Sharp Shooting | Auto | 5 | — | — | 12 | 5 | 0.36 | [sn_sharpshooting](../assets/sn_sharpshooting.png) |
| [sn_windwalk](../skills.js#L392) | Wind Walk | Auto | 5 | — | — | 8 | 14 | 0 | [sn_windwalk](../assets/sn_windwalk.png) |

### High Wizard (high)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [hw_magicpower](../skills.js#L394) | Amplify Magic Power | Auto · firma | 5 | — | — | 10 | 8 | 0 | [hw_magicpower](../assets/hw_magicpower.png) |
| [hw_napalmvulcan](../skills.js#L396) | Napalm Vulcan | Auto | 5 | Fantasma | mg_napalmbeat 2 | 13 | 5 | 0.44 | [hw_napalmvulcan](../assets/hw_napalmvulcan.png) |
| [hw_gravitation](../skills.js#L398) | Gravitation Field | Auto | 5 | Neutral | wz_quagmire 1 | 20 | 10 | 1 | [hw_gravitation](../assets/hw_gravitation.png) |
| [hw_ganbantein](../skills.js#L402) | Ganbantein | Auto | 1 | — | — | 12 | 15 | 0 | [hw_ganbantein](../assets/hw_ganbantein.png) |

### Knight (knight)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [kn_bowlingbash](../skills.js#L235) | Bowling Bash | Auto · firma | 5 | — | — | 15 | 5 | 0.48 | [kn_bowlingbash](../assets/kn_bowlingbash.png) |
| [kn_pierce](../skills.js#L243) | Pierce | Auto | 5 | — | — | 7 | 2.8 | 0 | [kn_pierce](../assets/kn_pierce.png) |
| [kn_brandishspear](../skills.js#L246) | Brandish Spear | Auto | 5 | — | kn_pierce 1 | 13 | 4 | 0.6 | [kn_brandishspear](../assets/kn_brandishspear.png) |
| [kn_autocounter](../skills.js#L238) | Auto Counter | Auto | 4 | — | sm_endure 1 | 6 | 6 | 0 | [kn_autocounter](../assets/kn_autocounter.png) |
| [kn_twohandquicken](../skills.js#L240) | Two-Hand Quicken | Auto | 5 | — | sm_twohand 1 | 12 | 14 | 0.2 | [kn_twohandquicken](../assets/kn_twohandquicken.png) |
| [kn_spearmastery](../skills.js#L346) | Spear Mastery | Pasiva | 4 | — | kn_pierce 1 | — | — | — | [kn_spearmastery](../assets/kn_spearmastery.png) |
| [kn_spearboomerang](../skills.js#L347) | Spear Boomerang | Auto | 4 | — | kn_pierce 1 | 9 | 3 | 0.2 | [kn_spearboomerang](../assets/kn_spearboomerang.png) |

### Archer (archer)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [ac_double](../skills.js#L256) | Double Strafe | Auto · firma | 5 | — | — | 6 → 10 | 2.8 | 0 | [ac_double](../assets/ac_double.png) |
| [ac_owl](../skills.js#L266) | Owl's Eye | Pasiva | 5 | — | — | — | — | — | [ac_owl](../assets/ac_owl.png) |
| [ac_shower](../skills.js#L258) | Arrow Shower | Auto | 5 | — | ac_double 2 | 15 | 4 | 0.28 | [ac_shower](../assets/ac_shower.png) |
| [ac_vulture](../skills.js#L267) | Vulture's Eye | Pasiva | 5 | — | ac_owl 1 | — | — | — | [ac_vulture](../assets/ac_vulture.png) |
| [ac_concentration](../skills.js#L268) | Improve Concentration | Auto | 5 | — | ac_vulture 1 | 12 | 17 | 0.3 | [ac_concentration](../assets/ac_concentration.png) |
| [ac_chargearrow](../skills.js#L270) | Charge Arrow | Auto | 5 | — | — | 9 | 3 | 0.36 | [ac_chargearrow](../assets/ac_chargearrow.png) |
| [ac_makingarrow](../skills.js#L272) | Arrow Crafting | Pasiva | 4 | — | — | — | — | — | [ac_makingarrow](../assets/ac_makingarrow.png) |
| [ht_phantasmic](../skills.js#L273) | Phantasmic Arrow | Auto | 5 | — | — | 8 | 3.4 | 0.2 | [ht_phantasmic](../assets/ht_phantasmic.png) |

### Hunter (hunter)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [ht_falcon](../skills.js#L283) | Falconry Mastery | Pasiva · firma | 1 | — | — | — | — | — | [ht_falcon](../assets/ht_falcon.png) |
| [ht_blitzbeat](../skills.js#L292) | Blitz Beat | Auto | 5 | — | ht_falcon 1 | 8 → 16 | 3.8 | 0.45 | [ht_blitzbeat](../assets/ht_blitzbeat.png) |
| [ht_steelcrow](../skills.js#L284) | Steel Crow | Pasiva | 5 | — | ht_blitzbeat 1 | — | — | — | [ht_steelcrow](../assets/ht_steelcrow.png) |
| [ht_landmine](../skills.js#L294) | Land Mine | Auto | 5 | Tierra | — | 9 | 4 | 0.18 | [ht_landmine](../assets/ht_landmine.png) |
| [ht_claymoretrap](../skills.js#L301) | Claymore Trap | Auto | 5 | Fuego | ht_landmine 1 | 16 | 6 | 0.24 | [ht_claymoretrap](../assets/ht_claymoretrap.png) |
| [ht_anklesnare](../skills.js#L296) | Ankle Snare | Auto | 4 | — | — | 6 | 5 | 0.1 | [ht_anklesnare](../assets/ht_anklesnare.png) |
| [ht_freezingtrap](../skills.js#L298) | Freezing Trap | Auto | 4 | Agua | ht_anklesnare 1 | 11 | 6 | 0.15 | [ht_freezingtrap](../assets/ht_freezingtrap.png) |

### Mage (mage)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [mg_firebolt](../skills.js#L306) | Fire Bolt | Auto · firma | 5 | Fuego | — | 9 → 17 | 2.2 | 0.51 → 1.03 | [mg_firebolt](../assets/mg_firebolt.png) |
| [mg_coldbolt](../skills.js#L313) | Cold Bolt | Auto | 5 | Agua | — | 9 → 17 | 2.4 | 0.48 → 0.96 | [mg_coldbolt](../assets/mg_coldbolt.png) |
| [mg_lightningbolt](../skills.js#L315) | Lightning Bolt | Auto | 5 | Viento | — | 9 → 17 | 2.5 | 0.48 → 0.96 | [mg_lightningbolt](../assets/mg_lightningbolt.png) |
| [mg_thunderstorm](../skills.js#L317) | Thunderstorm | Auto | 5 | Viento | mg_lightningbolt 2 | 16 → 24 | 5 | 0.95 | [mg_thunderstorm](../assets/mg_thunderstorm.png) |
| [mg_fireball](../skills.js#L308) | Fire Ball | Auto | 5 | Fuego | mg_firebolt 2 | 14 | 3 | 0.64 | [mg_fireball](../assets/mg_fireball.png) |
| [mg_napalmbeat](../skills.js#L320) | Napalm Beat | Auto | 5 | Fantasma | — | 6 | 2 | 0.28 | [mg_napalmbeat](../assets/mg_napalmbeat.png) |
| [mg_srecovery](../skills.js#L305) | Increase SP Recovery | Pasiva | 5 | — | — | — | — | — | [mg_srecovery](../assets/mg_srecovery.png) |
| [mg_energycoat](../skills.js#L324) | Energy Coat | Auto | 3 | — | — | 10 | 16 | 0.35 | [mg_energycoat](../assets/mg_energycoat.png) |

### Wizard (wizard)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [wz_jupitel](../skills.js#L333) | Jupitel Thunder | Auto · firma | 5 | Viento | — | 10 → 14 | 4 | 0.8 | [wz_jupitel](../assets/wz_jupitel.png) |
| [wz_vermilion](../skills.js#L337) | Lord of Vermilion | Auto | 5 | Viento | wz_jupitel 2, mg_thunderstorm 1 | 22 | 7 | 1.24 | [wz_vermilion](../assets/wz_vermilion.png) |
| [wz_stormgust](../skills.js#L331) | Storm Gust | Auto | 5 | Agua | mg_coldbolt 2 | 18 → 26 | 8 | 1.35 | [wz_stormgust](../assets/wz_stormgust.png) |
| [wz_meteorstorm](../skills.js#L335) | Meteor Storm | Auto | 5 | Fuego | mg_fireball 1 | 24 | 7 | 1.4 | [wz_meteorstorm](../assets/wz_meteorstorm.png) |
| [wz_quagmire](../skills.js#L340) | Quagmire | Auto | 4 | — | — | 10 | 8 | 0.4 | [wz_quagmire](../assets/wz_quagmire.png) |
| [mg_firewall](../skills.js#L310) | Fire Wall | Auto | 5 | Fuego | mg_fireball 1 | 17 | 6 | 0.55 | [mg_firewall](../assets/mg_firewall.png) |
| [mg_safetywall](../skills.js#L322) | Safety Wall | Auto | 4 | — | mg_napalmbeat 1 | 14 | 11 | 0.35 | [mg_safetywall](../assets/mg_safetywall.png) |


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

| Sello | Profesión previa | Job histórico | Entrega | Arma recibida |
| --- | --- | --- | --- | --- |
| assassin | thief | 15 | sting 3, mucus 2 | katar |
| cross | assassin | 15 | claw 4, spores 5, ore 1 | — |
| super | novice | 10 | jelly 2, fluff 1 | — |
| hyper | super | 15 | mucus 4, root 4 | — |
| knight | sword | 10 | iron 2, sting 2 | — |
| lord | knight | 15 | ore 1, claw 4 | — |
| hunter | archer | 10 | fluff 3, clover 2 | — |
| sniper | hunter | 15 | feather 2, claw 3 | — |
| wizard | mage | 10 | root 2, spores 2 | — |
| high | wizard | 15 | ore 1, mucus 4 | — |


## Enemigos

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
| king | King Poring | Agua | 35 | por etapa | 78 | 189–243 | 20 / 20 | 1.63 / 0.35 / 0.3 | — | arrows → bash → fire → decrease → coins → venom → spray |
| poison_spore | Poison Spore | Veneno | 19 | por etapa | 64 | 89–101 | 0 / 0 | 1.67 / 0.29 / 0.38 | Poison Attack | poison → mist → spray |
| elder_wilow | Elder Willow | Fuego | 20 | por etapa | 56 | 58–70 | 10 / 30 | 1.37 / 0.34 / 0.33 | — | bolt → flame → roots |
| bigfoot | Bigfoot | Tierra | 25 | por etapa | 80 | 198–220 | 10 / 0 | 1.26 / 0.38 / 0.28 | Earth Attack | stun → charge → roots |
| eddga | Eddga | Fuego | 65 | por etapa | 109 | 1215–1565 | 15 / 15 | 1.34 / 0.21 / 0.28 | Bleeding | fire → oil → magnum → spray → crossfire |

| ID | Base / Job | Material | Recuperación | Equipo | Carta | Efectos |
| --- | --- | --- | --- | --- | --- | --- |
| picky | 6 / 4 | feather | — | coat | STR +1 · daño físico +2 % | stats {"str":1}, attack 2 |
| desert_wolf_b | 8 / 5 | fluff | — | boots | INT +2 | stats {"int":2} |
| muka | 9 / 5 | root | honey | wand, gladius, katar | HP +18 · VIT +1 | hp 18, stats {"vit":1} |
| scorpion | 12 / 8 | sting | — | stiletto, crossbow, staff | Concede Envenom 1 | skill tf_invenom |
| pecopeco | 13 / 8 | feather | — | lance, applearcher, stiletto, crossbow | HP +25 | hp 25 |
| hode | 14 / 9 | mucus | — | muffler | VIT +2 · SP +5 | stats {"vit":2}, sp 5 |
| sand_man | 16 / 9 | iron | — | staff, muffler, helm, katar | INT +2 · SP +8 | stats {"int":2}, sp 8 |
| golem | 265 / 185 | iron | — | guard, mail, survivalrod, orcbow | VIT +3 · HP +16 | stats {"vit":3}, hp 16 |
| phreeoni | 760 / 410 | ore | — | survivalrod, firekatar, excalibur, gakkung, gladius | DEX +6 · crítico +3 % | stats {"dex":6}, crit 3 |
| desert_wolf | 260 / 185 | claw | — | firekatar, gladius, gakkung, katana, staff | Daño físico +7 % · STR +1 | attack 7, stats {"str":1} |
| orc_baby | 8 / 5 | fluff | potion | boots | Esquiva perfecta +3 % · HP +10 | dodge 3, hp 10 |
| kobold_1 | 10 / 6 | claw | — | clip, stiletto, boots | Crítico +4 % · STR +1 | crit 4, stats {"str":1} |
| ork_warrior | 13 / 8 | iron | — | katana | STR +2 · VIT +1 | stats {"str":2,"vit":1} |
| orc_lady | 14 / 9 | clover | — | gakkung, muffler, clip, circlet | Daño físico +5 % · AGI +1 | attack 5, stats {"agi":1} |
| orc_archer | 12 / 9 | feather | — | orcbow | DEX +3 | stats {"dex":3} |
| orc_zombie | 15 / 9 | spores | — | helm | Concede Detoxify | skill detox |
| high_orc | 18 / 12 | iron | — | mail, orcbow, lance, gakkung | Concede Magnum Break 1 | skill sm_magnum |
| ork_hero | 340 / 220 | ore | — | excalibur, angelguard, survivalrod, orcbow, firekatar | VIT +4 · esquiva perfecta +3 % | stats {"vit":4}, dodge 3 |
| orc_lord | 900 / 475 | ore | — | lance, firekatar, excalibur, survivalrod, orcbow, gladius | STR +3 · daño físico +9 % | stats {"str":3}, attack 9 |
| kobold_leader | 290 / 186 | claw | — | katar, helm, staff, lance, gakkung | Crítico +5 % · con Kobold, FLEE +18 | pair kobold_1, crit 5 |
| rocker | 8 / 5 | clover | — | stiletto | DEX +1 · daño físico +2 % | stats {"dex":1}, attack 2 |
| roda_frog | 6 / 5 | mucus | — | guard | HP +15 · SP +5 | hp 15, sp 5 |
| creamy | 11 / 7 | feather | — | muffler, clip, stiletto | AGI +2 | stats {"agi":2} |
| vocal | 110 / 88 | clover | — | katar, boots, katana, crossbow, staff | VIT +2 · con Rocker, FLEE +18 | stats {"vit":2}, pair rocker |
| smokie | 10 / 6 | fluff | — | stiletto | Concede Hiding 1 para evadir golpes | skill tf_hiding |
| yoyo | 13 / 8 | claw | — | boots, katar, muffler | AGI +1 · esquiva perfecta +4 % | stats {"agi":1}, dodge 4 |
| zombie | 12 / 7 | spores | — | mail, firekatar, lance | HP +14 | hp 14 |
| vagabond_wolf | 247 / 176 | claw | — | firekatar, gakkung, survivalrod, lance, gladius | Daño físico +5 % · crítico +3 % | attack 5, crit 3 |
| mimic | 45 / 35 | feather | — | clip, guard, gladius, boots | 2 % por baja de encontrar una caja de materiales | — |
| poring | 2 / 1 | jelly | potion | coat, guard, clip, angelguard | LUK +2 · esquiva perfecta +1 % | stats {"luck":2}, dodge 1 |
| fabre | 3 / 2 | fluff | — | blade, katana, boots, gladius | VIT +1 · HP +12 | stats {"vit":1}, hp 12 |
| lunatic | 6 / 2 | clover | potion | robe, muffler, wand, dagger | LUK +1 · crítico y esquiva perfecta +1 % | stats {"luck":1}, crit 1, dodge 1 |
| hornet | 9 / 6 | sting | honey | bow, crossbow, applearcher | STR +1 · daño físico +3 % | stats {"str":1}, attack 3 |
| wilow | 5 / 4 | root | — | rod, wand, staff | SP +12 | sp 12 |
| spore | 7 / 5 | spores | — | robe, clip, boots | VIT +2 | stats {"vit":2} |
| poporing | 8 / 4 | mucus | potion | mail, muffler, guard | Activa Detoxify ante veneno o lentitud | skill detox |
| wolf | 12 / 7 | claw | — | coat, katana, gakkung | Daño físico +8 % · crítico +1 % | attack 8, crit 1 |
| mastering | 30 / 10 | jelly | potion | mail, angelguard, helm, gladius | LUK +1 · con Poring, FLEE +18 | stats {"luck":1}, pair poring |
| eclipse | 60 / 55 | feather | potion | bow, crossbow, applearcher | VIT +1 · con Lunatic, FLEE +18 | stats {"vit":1}, pair lunatic |
| angeling | 163 / 144 | feather | — | rod, circlet, angelguard, staff | Daño mágico recibido −25 % | — |
| king | 420 / 220 | jelly | — | blade, excalibur, katana, helm, gakkung | Corte real · +12 % de daño contra jefes | — |
| poison_spore | 95 / 75 | spores | — | bow, gakkung, orcbow, applearcher | Concede Envenom 1 · si ya lo tienes, +1 rango | skill tf_invenom |
| elder_wilow | 150 / 101 | root | — | mail, circlet, survivalrod, staff | INT +2 | stats {"int":2} |
| bigfoot | 240 / 155 | claw | honey | blade, helm, lance, boots | −30 % de daño de insectos | — |
| eddga | 650 / 350 | claw | honey | rod, excalibur, orcbow, survivalrod, lance | Endure permanente · inmune a ralentización · HP −20 % | — |


## Hechizos enemigos

| ID | Nombre | Cast base | Factor | Propiedad |
| --- | --- | --- | --- | --- |
| quake | Earthquake | 1.65 | 1.17 | Tierra |
| heavensDrive | Heaven's Drive | 1.35 | 1.35 | Tierra |
| hodes | Nido de Hodes | 1.5 | 0 | Neutral |
| orcs | Refuerzos orcos | 1.6 | 0 | Neutral |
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
| knife | Knife | weapon | 1 | thief | type dagger, weapon 1, attack 3 | inicial | [dagger](../assets/dagger.png) |
| stiletto | Stiletto | weapon | 4 | thief | type dagger, weapon 2, attack 10, stats {"agi":2} | scorpion, pecopeco, kobold_1, rocker, creamy, smokie | [stiletto](../assets/stiletto.png) |
| katar | Katar | weapon | 1 | assassin | type katar, weapon 2, attack 11, stats {"luck":2} | muka, sand_man, kobold_leader, vocal, yoyo | [katar](../assets/katar.png) |
| firekatar | Katar de fuego | weapon | 10 | assassin | type katar, element fire, weapon 3, attack 15, stats {"agi":2} | phreeoni, desert_wolf, ork_hero, orc_lord, zombie, vagabond_wolf | [firekatar](../assets/firekatar.png) |
| bunny | Bunny Band | head | 1 | — | def 1, stats {"luck":2,"agi":1} | receta | [bunny](../assets/bunny.png) |
| sporehat | Spore Hat | head | 1 | — | def 2, stats {"vit":2} | receta | [sporehat](../assets/sporehat.png) |
| gladius | Gladius | weapon | 8 | novice | type dagger, weapon 3, attack 14, stats {"str":2} | muka, phreeoni, desert_wolf, orc_lord, vagabond_wolf, mimic, fabre, mastering | [gladius](../assets/gladius.png) |
| excalibur | Excalibur | weapon | 18 | knight | type sword, weapon 4, attack 19, stats {"str":2,"luck":3} | phreeoni, ork_hero, orc_lord, king, eddga | [excalibur](../assets/excalibur.png) |
| training | Arco de aprendiz | weapon | 1 | novice | type bow, weapon 1, attack 2 | inicial | [bow](../assets/bow.png) |
| dagger | Daga de aprendiz | weapon | 1 | novice | type dagger, weapon 1, attack 3, stats {"str":1} | lunatic | [dagger](../assets/dagger.png) |
| shirt | Camisa de algodón | body | 1 | — | hp 8, def 1 | inicial | [shirt](../assets/shirt.png) |
| blade | Sable | weapon | 1 | sword | type sword, weapon 1, attack 4 | fabre, king, bigfoot, inicial | [blade](../assets/blade.png) |
| katana | Katana | weapon | 6 | sword | type twoHandSword, weapon 1, attack 10, stats {"str":1} | desert_wolf, ork_warrior, vocal, fabre, wolf, king | [katana](../assets/katana.png) |
| lance | Lanza de caballería | weapon | 13 | knight | type spear, weapon 3, attack 18, stats {"str":2} | pecopeco, high_orc, orc_lord, kobold_leader, zombie, vagabond_wolf, bigfoot, eddga | [lance](../assets/lance.png) |
| mail | Cota de malla | body | 5 | sword | hp 18, def 7, stats {"vit":1} | golem, high_orc, zombie, poporing, mastering, elder_wilow | [mail](../assets/mail.png) |
| helm | Yelmo | head | 8 | sword | def 4, stats {"str":1} | sand_man, orc_zombie, kobold_leader, mastering, king, bigfoot | [helm](../assets/helm.png) |
| bow | Arco largo | weapon | 1 | archer | type bow, weapon 1, attack 4 | hornet, eclipse, poison_spore, inicial | [longbow](../assets/longbow.png) |
| crossbow | Ballesta | weapon | 6 | archer | type bow, weapon 2, attack 9, stats {"dex":1} | scorpion, pecopeco, vocal, hornet, eclipse | [crossbow](../assets/crossbow.png) |
| gakkung | Arco Gakkung | weapon | 11 | archer | type bow, weapon 3, attack 14 | phreeoni, desert_wolf, orc_lady, high_orc, kobold_leader, vagabond_wolf, wolf, king, poison_spore | [gakkung](../assets/gakkung.png) |
| orcbow | Arco orco | weapon | 16 | hunter | type bow, weapon 3, attack 18, stats {"dex":2} | golem, orc_archer, high_orc, ork_hero, orc_lord, poison_spore, eddga | [orcbow](../assets/orcbow.png) |
| coat | Manto de cazador | cloak | 5 | archer | hp 16, def 3, stats {"agi":1} | picky, poring, wolf | [coat](../assets/coat.png) |
| applearcher | Manzana del arquero | head | 9 | archer | stats {"dex":3} | pecopeco, hornet, eclipse, poison_spore | [applearcher](../assets/applearcher.png) |
| rod | Vara de fuego | weapon | 1 | mage | type rod, weapon 1, attack 4 | wilow, angeling, eddga, inicial | [rod](../assets/rod.png) |
| wand | Varita mágica | weapon | 5 | mage | type rod, weapon 2, attack 7, stats {"int":1} | muka, lunatic, wilow | [wand](../assets/wand.png) |
| staff | Báculo | weapon | 9 | mage | type rod, weapon 2, attack 10, stats {"int":2} | scorpion, sand_man, desert_wolf, kobold_leader, vocal, wilow, angeling, elder_wilow | [staff](../assets/staff.png) |
| survivalrod | Vara del superviviente | weapon | 15 | wizard | type rod, weapon 3, attack 14, hp 18, stats {"int":3} | golem, phreeoni, ork_hero, orc_lord, vagabond_wolf, elder_wilow, eddga | [survivalrod](../assets/survivalrod.png) |
| robe | Túnica de seda | body | 5 | mage | hp 16, def 3, mdef 8 | lunatic, spore | [robe](../assets/robe.png) |
| circlet | Diadema | head | 8 | mage | def 2, mdef 3, stats {"int":1} | orc_lady, angeling, elder_wilow | [circlet](../assets/circlet.png) |
| angelguard | Protección angelical | body | 7 | novice | hp 24, def 4, mdef 6, stats {"vit":1} | ork_hero, poring, mastering, angeling | [angelguard](../assets/angelguard.png) |
| guard | Escudo de mano | shield | 3 | — | def 4 | golem, roda_frog, mimic, poring, poporing | [guard](../assets/guard.png) |
| boots | Botas | feet | 4 | — | def 3, stats {"agi":1} | desert_wolf_b, orc_baby, kobold_1, vocal, yoyo, mimic, fabre, spore, bigfoot | [boots](../assets/boots.png) |
| muffler | Bufanda | cloak | 6 | — | def 2, mdef 3 | hode, sand_man, orc_lady, creamy, yoyo, lunatic, poporing | [muffler](../assets/muffler.png) |
| clip | Broche | ring | 5 | — | stats {"int":1} | kobold_1, orc_lady, creamy, mimic, poring, spore | [clip](../assets/clip.png) |


## Suministros

| ID e icono | Nombre | Precio de venta | Propiedades |
| --- | --- | --- | --- |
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
| [potion](../assets/potion.png) | Poción roja | hpPercent 25 |
| [honey](../assets/honey.png) | Miel | hp 25, sp 16 |
| [badge](../assets/badge.png) | Medallón de autoridad | duration 20, bonus Movimiento +25 % |
| [concentration](../assets/concentration.png) | Poción de concentración | duration 30, bonus Intervalo de ataque −10 % |


## Animaciones

Grupos de clips por atlas. Los intervalos de fotogramas indican el mínimo y máximo entre orientaciones, el multiplicador indica cuántas variantes existen.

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

## DOM

ID literales en index.html. Las coincidencias de cadenas en JS son pistas, pueden incluir homónimos. Seguir data-* para los paneles dinámicos.

| ID | Etiqueta | Coincidencias JS |
| --- | --- | --- |
| [game](../index.html#L36) | main | [game.js:77](../game.js#L77) |
| [scene](../index.html#L37) | canvas | [game.js:4](../game.js#L4) |
| [status](../index.html#L39) | section | [inventory.js:245](../inventory.js#L245), [inventory.js:418](../inventory.js#L418), [town.js:80](../town.js#L80) |
| [portrait](../index.html#L40) | div | — |
| [face](../index.html#L40) | canvas | [game.js:566](../game.js#L566) |
| [job](../index.html#L42) | b | [progression.js:91](../progression.js#L91), [progression.js:124](../progression.js#L124), [game.js:563](../game.js#L563), [game.js:565](../game.js#L565) |
| [level](../index.html#L42) | span | [skills.js:784](../skills.js#L784), [skills.js:835](../skills.js#L835), [skills.js:858](../skills.js#L858), [menus.js:233](../menus.js#L233), [progression.js:178](../progression.js#L178), [game.js:263](../game.js#L263), [game.js:266](../game.js#L266), [game.js:564](../game.js#L564), [game.js:830](../game.js#L830) |
| [hp](../index.html#L43) | i | [equipment.js:204](../equipment.js#L204), [game.js:595](../game.js#L595) |
| [hpText](../index.html#L43) | strong | [game.js:595](../game.js#L595) |
| [sp](../index.html#L44) | i | [game.js:596](../game.js#L596) |
| [spText](../index.html#L44) | strong | [game.js:596](../game.js#L596) |
| [baseLabel](../index.html#L45) | label | [game.js:593](../game.js#L593) |
| [xp](../index.html#L45) | i | [game.js:597](../game.js#L597) |
| [xpText](../index.html#L45) | strong | [game.js:597](../game.js#L597) |
| [jobLabel](../index.html#L46) | label | [game.js:594](../game.js#L594) |
| [jobXp](../index.html#L46) | i | [game.js:598](../game.js#L598) |
| [jobText](../index.html#L46) | strong | [game.js:598](../game.js#L598) |
| [location](../index.html#L49) | div | — |
| [clock](../index.html#L53) | div | — |
| [time](../index.html#L54) | time | [game.js:600](../game.js#L600) |
| [mobIcon](../index.html#L54) | canvas | [game.js:941](../game.js#L941) |
| [kills](../index.html#L54) | b | [game.js:601](../game.js#L601) |
| [goal](../index.html#L55) | div | [game.js:606](../game.js#L606) |
| [areaName](../index.html#L55) | div | [game.js:615](../game.js#L615) |
| [bossBar](../index.html#L56) | div | [game.js:106](../game.js#L106), [game.js:616](../game.js#L616), [game.js:617](../game.js#L617) |
| [boostTimers](../index.html#L57) | div | [game.js:607](../game.js#L607) |
| [deck](../index.html#L59) | section | [music.js:44](../music.js#L44) |
| [options](../index.html#L60) | button | [music.js:41](../music.js#L41), [music.js:139](../music.js#L139) |
| [position](../index.html#L62) | span | [music.js:60](../music.js#L60) |
| [song](../index.html#L62) | span | [music.js:28](../music.js#L28), [music.js:35](../music.js#L35), [music.js:38](../music.js#L38), [music.js:137](../music.js#L137) |
| [prevSong](../index.html#L64) | button | [music.js:141](../music.js#L141) |
| [playSong](../index.html#L65) | button | [music.js:42](../music.js#L42), [music.js:43](../music.js#L43), [music.js:143](../music.js#L143) |
| [nextSong](../index.html#L66) | button | [music.js:142](../music.js#L142) |
| [music](../index.html#L70) | button | [menus.js:217](../menus.js#L217), [menus.js:232](../menus.js#L232), [music.js:45](../music.js#L45), [music.js:62](../music.js#L62), [music.js:140](../music.js#L140), [music.js:157](../music.js#L157), [game.js:244](../game.js#L244), [game.js:245](../game.js#L245) |
| [sound](../index.html#L71) | button | [game.js:184](../game.js#L184), [game.js:185](../game.js#L185), [game.js:186](../game.js#L186), [game.js:230](../game.js#L230) |
| [guide](../index.html#L72) | button | [menus.js:60](../menus.js#L60), [game.js:228](../game.js#L228) |
| [pause](../index.html#L73) | button | [menus.js:177](../menus.js#L177), [menus.js:191](../menus.js#L191), [menus.js:240](../menus.js#L240), [music.js:155](../music.js#L155), [music.js:156](../music.js#L156), [game.js:231](../game.js#L231), [game.js:246](../game.js#L246), [game.js:253](../game.js#L253) |
| [map](../index.html#L75) | canvas | [music.js:117](../music.js#L117), [game.js:6](../game.js#L6) |
| [shortcuts](../index.html#L77) | nav | — |
| [statsButton](../index.html#L78) | button | [game.js:232](../game.js#L232) |
| [statPoints](../index.html#L78) | b | [game.js:570](../game.js#L570), [game.js:571](../game.js#L571) |
| [skillsButton](../index.html#L79) | button | [game.js:233](../game.js#L233) |
| [bagButton](../index.html#L80) | button | [game.js:236](../game.js#L236) |
| [bestiaryButton](../index.html#L81) | button | [game.js:229](../game.js#L229) |
| [forgeButton](../index.html#L82) | button | [game.js:234](../game.js#L234) |
| [guildButton](../index.html#L83) | button | [game.js:235](../game.js#L235) |
| [questBadge](../index.html#L83) | b | [game.js:575](../game.js#L575) |
| [departure](../index.html#L85) | div | — |
| [saveWarning](../index.html#L86) | span | [game.js:38](../game.js#L38), [game.js:56](../game.js#L56), [game.js:938](../game.js#L938) |
| [rosterButton](../index.html#L87) | button | [game.js:227](../game.js#L227) |
| [townSouls](../index.html#L87) | b | [game.js:572](../game.js#L572) |
| [start](../index.html#L89) | button | [menus.js:49](../menus.js#L49), [menus.js:214](../menus.js#L214), [menus.js:275](../menus.js#L275), [game.js:226](../game.js#L226) |
| [departureBag](../index.html#L90) | button | [game.js:236](../game.js#L236) |
| [skills](../index.html#L95) | section | [skills.js:474](../skills.js#L474), [skills.js:792](../skills.js#L792), [skills.js:820](../skills.js#L820), [skills.js:877](../skills.js#L877), [skills.js:885](../skills.js#L885), [skills.js:907](../skills.js#L907), [menus.js:234](../menus.js#L234), [menus.js:268](../menus.js#L268), [town.js:7](../town.js#L7), [game.js:264](../game.js#L264), [game.js:569](../game.js#L569) |
| [loot](../index.html#L96) | div | — |
| [soulCount](../index.html#L97) | b | [game.js:619](../game.js#L619) |
| [ironCount](../index.html#L98) | b | [game.js:620](../game.js#L620) |
| [oreCount](../index.html#L99) | b | [game.js:621](../game.js#L621) |
| [toast](../index.html#L101) | span | [menus.js:203](../menus.js#L203), [game.js:105](../game.js#L105), [game.js:198](../game.js#L198), [game.js:199](../game.js#L199), [game.js:490](../game.js#L490) |
| [overlay](../index.html#L102) | div | [game.js:213](../game.js#L213), [game.js:220](../game.js#L220) |
| [dialog](../index.html#L103) | section | [skills.js:886](../skills.js#L886), [skills.js:889](../skills.js#L889), [skills.js:890](../skills.js#L890), [menus.js:50](../menus.js#L50), [menus.js:94](../menus.js#L94), [menus.js:105](../menus.js#L105), [menus.js:113](../menus.js#L113), [menus.js:187](../menus.js#L187), [menus.js:227](../menus.js#L227), [menus.js:232](../menus.js#L232), [inventory.js:206](../inventory.js#L206), [inventory.js:248](../inventory.js#L248), [progression.js:17](../progression.js#L17), [progression.js:18](../progression.js#L18), [progression.js:137](../progression.js#L137), [progression.js:138](../progression.js#L138), [progression.js:160](../progression.js#L160), [progression.js:226](../progression.js#L226), [town.js:83](../town.js#L83), [music.js:178](../music.js#L178), [game.js:211](../game.js#L211), [game.js:212](../game.js#L212), [game.js:214](../game.js#L214), [game.js:215](../game.js#L215), [game.js:221](../game.js#L221), [game.js:237](../game.js#L237), [game.js:267](../game.js#L267) |
| [loading](../index.html#L105) | div | [game.js:942](../game.js#L942), [game.js:948](../game.js#L948) |


## Funciones

En orden de carga y declaración. Funciones con nombre, constantes y variables de primer nivel, incluidas las constantes de las clausuras de skills y music. Buscar los manejadores anónimos por evento o ID de DOM.

### [catalog.js](../catalog.js)

[regions 6](../catalog.js#L6) · [modes 76](../catalog.js#L76) · [jobs 81](../catalog.js#L81) · [attributes 98](../catalog.js#L98) · [baseJobs 107](../catalog.js#L107) · [gates 109](../catalog.js#L109) · [signatures 110](../catalog.js#L110) · [heirs 116](../catalog.js#L116) · [descendants 119](../catalog.js#L119) · [lineage 122](../catalog.js#L122) · [limits 127](../catalog.js#L127) · [draws 128](../catalog.js#L128) · [drawPools 129](../catalog.js#L129) · [guildQuests 135](../catalog.js#L135) · [monsters 149](../catalog.js#L149) · [enemyStats 203](../catalog.js#L203) · [enemyBook 206](../catalog.js#L206) · [rewards 255](../catalog.js#L255) · [gearSlots 305](../catalog.js#L305) · [starterWeapons 309](../catalog.js#L309) · [equipment 310](../catalog.js#L310) · [extraDrops 345](../catalog.js#L345) · [cardTable 365](../catalog.js#L365)

### [elements.js](../elements.js)

[elements 5](../elements.js#L5) · [elementChart 9](../elements.js#L9) · [elementIndex 21](../elements.js#L21) · [elementRate 22](../elements.js#L22) · [mobElements 25](../elements.js#L25) · [skillElements 37](../elements.js#L37) · [enemyElements 45](../elements.js#L45) · [weaponCards 53](../elements.js#L53) · [armorCards 54](../elements.js#L54) · [pieceElement 55](../elements.js#L55) · [elementSummary 62](../elements.js#L62)

### [terrain.js](../terrain.js)

[paintSector 4](../terrain.js#L4) · [random 21](../terrain.js#L21) · [texture 27](../terrain.js#L27) · [shade 31](../terrain.js#L31) · [bush 40](../terrain.js#L40) · [stone 45](../terrain.js#L45) · [cactus 55](../terrain.js#L55) · [stem 57](../terrain.js#L57) · [dryLand 67](../terrain.js#L67) · [tree 86](../terrain.js#L86)

### [adventure.js](../adventure.js)

[statCost 4](../adventure.js#L4) · [levelPoints 5](../adventure.js#L5) · [earnedPoints 7](../adventure.js#L7) · [nextGrant 13](../adventure.js#L13) · [remainingPoints 18](../adventure.js#L18) · [startingStats 26](../adventure.js#L26) · [emptyProfile 31](../adventure.js#L31) · [statsFor 35](../adventure.js#L35) · [baseXP 78](../adventure.js#L78) · [jobXP 79](../adventure.js#L79) · [characterXP 80](../adventure.js#L80) · [baseCost 81](../adventure.js#L81) · [jobCost 82](../adventure.js#L82) · [career 86](../adventure.js#L86) · [characterLevel 89](../adventure.js#L89) · [careerText 95](../adventure.js#L95) · [gainCharacterXP 99](../adventure.js#L99) · [pickups 113](../adventure.js#L113) · [supplies 119](../adventure.js#L119) · [receive 132](../adventure.js#L132) · [loadProfile 136](../adventure.js#L136) · [manageSupply 154](../adventure.js#L154) · [rollLoot 168](../adventure.js#L168)

### [equipment.js](../equipment.js)

[refineRules 13](../equipment.js#L13) · [mineralPrices 20](../equipment.js#L20) · [gearSources 21](../equipment.js#L21) · [fitsJob 24](../equipment.js#L24) · [gearJobs 27](../equipment.js#L27) · [twoHanded 32](../equipment.js#L32) · [gearIcon 35](../equipment.js#L35) · [gearInfo 38](../equipment.js#L38) · [itemLabel 42](../equipment.js#L42) · [newGear 46](../equipment.js#L46) · [starterWeapon 49](../equipment.js#L49) · [matchesPlace 52](../equipment.js#L52) · [ensureEquipment 55](../equipment.js#L55) · [rollEquipment 110](../equipment.js#L110) · [storeEquipment 119](../equipment.js#L119) · [refreshOwners 127](../equipment.js#L127) · [outfit 134](../equipment.js#L134) · [gearLevel 137](../equipment.js#L137) · [activeGear 140](../equipment.js#L140) · [equipGear 157](../equipment.js#L157) · [pieceStats 168](../equipment.js#L168) · [gearModifiers 185](../equipment.js#L185) · [gearPrice 210](../equipment.js#L210) · [sellGear 216](../equipment.js#L216) · [smithCost 223](../equipment.js#L223) · [refineChance 231](../equipment.js#L231) · [canPay 236](../equipment.js#L236) · [buyMineral 239](../equipment.js#L239) · [weaponBreakRate 245](../equipment.js#L245) · [breakWeapon 246](../equipment.js#L246) · [forge 259](../equipment.js#L259) · [hatRecipes 288](../equipment.js#L288) · [craftHat 292](../equipment.js#L292)

### [skills.js](../skills.js)

[berserk 5](../skills.js#L5) · [jobChoices 6](../skills.js#L6) · [rollSkillRanks 7](../skills.js#L7) · [luckyDraft 10](../skills.js#L10) · [book 15](../skills.js#L15) · [passive 16](../skills.js#L16) · [active 19](../skills.js#L19) · [rank 22](../skills.js#L22) · [activeBuff 23](../skills.js#L23) · [percent 24](../skills.js#L24) · [atk 25](../skills.js#L25) · [matk 26](../skills.js#L26) · [withElement 29](../skills.js#L29) · [hit 34](../skills.js#L34) · [inside 35](../skills.js#L35) · [around 36](../skills.js#L36) · [crowd 37](../skills.js#L37) · [cc 38](../skills.js#L38) · [heal 43](../skills.js#L43) · [fire 50](../skills.js#L50) · [buff 51](../skills.js#L51) · [later 57](../skills.js#L57) · [tickStrikes 61](../skills.js#L61) · [barrage 69](../skills.js#L69) · [shoot 87](../skills.js#L87) · [pulse 101](../skills.js#L101) · [field 111](../skills.js#L111) · [meteors 117](../skills.js#L117) · [trap 129](../skills.js#L129) · [tickFields 133](../skills.js#L133) · [spear 242](../skills.js#L242) · [blitz 285](../skills.js#L285) · [stormPulse 326](../skills.js#L326) · [dispellable 400](../skills.js#L400) · [manualSkill 405](../skills.js#L405) · [paths 413](../skills.js#L413) · [sections 431](../skills.js#L431) · [trees 432](../skills.js#L432) · [grantSignature 440](../skills.js#L440) · [hasLearned 446](../skills.js#L446) · [draftSize 447](../skills.js#L447) · [jobSummary 448](../skills.js#L448) · [tier 460](../skills.js#L460) · [currentTier 463](../skills.js#L463) · [syncSkills 466](../skills.js#L466) · [initSkills 473](../skills.js#L473) · [skillBonuses 487](../skills.js#L487) · [skillGuard 512](../skills.js#L512) · [skillOnBasic 529](../skills.js#L529) · [costFor 558](../skills.js#L558) · [castTime 563](../skills.js#L563) · [weaponNeeded 567](../skills.js#L567) · [targetFor 577](../skills.js#L577) · [release 593](../skills.js#L593) · [updateSkills 611](../skills.js#L611) · [drawSkillEffects 669](../skills.js#L669) · [unlocked 730](../skills.js#L730) · [canLearn 731](../skills.js#L731) · [drawOptions 733](../skills.js#L733) · [draw 737](../skills.js#L737) · [nextRank 755](../skills.js#L755) · [details 756](../skills.js#L756) · [chooseSkill 762](../skills.js#L762) · [showSkills 795](../skills.js#L795) · [resolveChoice 834](../skills.js#L834) · [replaceDraft 856](../skills.js#L856) · [toggleSkill 873](../skills.js#L873) · [handleSkillMenu 880](../skills.js#L880) · [skillHUD 894](../skills.js#L894) · [updateSkillHUD 906](../skills.js#L906)

### [enemies.js](../enemies.js)

[initEnemies 3](../enemies.js#L3) · [spawn 11](../enemies.js#L11) · [enemyFormation 52](../enemies.js#L52) · [enemyDamage 72](../enemies.js#L72) · [enemyHit 81](../enemies.js#L81) · [meleeProcs 98](../enemies.js#L98) · [meleeImpact 111](../enemies.js#L111) · [enemyCycles 122](../enemies.js#L122) · [enemySpells 138](../enemies.js#L138) · [markGround 176](../enemies.js#L176) · [releaseSpell 267](../enemies.js#L267) · [insideThreat 311](../enemies.js#L311) · [updateMarks 321](../enemies.js#L321) · [fieldSpells 355](../enemies.js#L355) · [pickEnemySkill 369](../enemies.js#L369) · [moveEnemies 399](../enemies.js#L399) · [drawThreats 498](../enemies.js#L498) · [drawEnemy 552](../enemies.js#L552)

### [menus.js](../menus.js)

[icon 3](../menus.js#L3) · [action 6](../menus.js#L6) · [heading 9](../menus.js#L9) · [bag 12](../menus.js#L12) · [routePreviews 17](../menus.js#L17) · [routePreview 18](../menus.js#L18) · [expedition 26](../menus.js#L26) · [guide 59](../menus.js#L59) · [showStats 74](../menus.js#L74) · [editStats 107](../menus.js#L107) · [applyStats 115](../menus.js#L115) · [drawPortrait 128](../menus.js#L128) · [habitats 135](../menus.js#L135) · [albumFrom 153](../menus.js#L153) · [album 154](../menus.js#L154) · [pause 189](../menus.js#L189) · [finish 198](../menus.js#L198) · [confirmReset 216](../menus.js#L216) · [back 225](../menus.js#L225) · [onMenuClick 246](../menus.js#L246)

### [inventory.js](../inventory.js)

[bagTabs 3](../inventory.js#L3) · [bagTab 6](../inventory.js#L6) · [selectedSlot 7](../inventory.js#L7) · [bagSorted 8](../inventory.js#L8) · [smithUid 9](../inventory.js#L9) · [zenyLabel 10](../inventory.js#L10) · [cardEffect 12](../inventory.js#L12) · [cardName 16](../inventory.js#L16) · [gearSlotsInBag 19](../inventory.js#L19) · [inventorySlots 29](../inventory.js#L29) · [gearButton 49](../inventory.js#L49) · [supplyButton 52](../inventory.js#L52) · [bagGrid 55](../inventory.js#L55) · [gearBonuses 70](../inventory.js#L70) · [pieceType 77](../inventory.js#L77) · [placeFor 81](../inventory.js#L81) · [planJob 86](../inventory.js#L86) · [equipBlock 89](../inventory.js#L89) · [pieceDetails 99](../inventory.js#L99) · [slotDetails 137](../inventory.js#L137) · [mannequin 172](../inventory.js#L172) · [bagTitle 199](../inventory.js#L199) · [renderInventory 204](../inventory.js#L204) · [openBag 224](../inventory.js#L224) · [moveKafraBatch 251](../inventory.js#L251) · [inventoryAction 279](../inventory.js#L279) · [saveGear 317](../inventory.js#L317) · [inspectPiece 323](../inventory.js#L323) · [modifyEquipment 328](../inventory.js#L328) · [bindGearDrag 347](../inventory.js#L347) · [forgePrice 370](../inventory.js#L370) · [forgeDetails 376](../inventory.js#L376) · [smithMenu 399](../inventory.js#L399) · [onGearClick 421](../inventory.js#L421)

### [progression.js](../progression.js)

[talents 3](../progression.js#L3) · [buyTalent 8](../progression.js#L8) · [talentPrice 20](../progression.js#L20) · [talentMenu 21](../progression.js#L21) · [initRoster 27](../progression.js#L27) · [possibleJobs 53](../progression.js#L53) · [redeemJob 56](../progression.js#L56) · [drawTable 75](../progression.js#L75) · [awardDraw 83](../progression.js#L83) · [revealDraw 109](../progression.js#L109) · [promotionOptions 141](../progression.js#L141) · [showPromotion 149](../progression.js#L149) · [promote 162](../progression.js#L162) · [roster 183](../progression.js#L183) · [selectCharacter 230](../progression.js#L230)

### [town.js](../town.js)

[townServices 4](../town.js#L4) · [drawServices 9](../town.js#L9) · [guildReady 24](../town.js#L24) · [recordJobPeak 25](../town.js#L25) · [questState 31](../town.js#L31) · [completeQuest 39](../town.js#L39) · [guildMenu 57](../town.js#L57)

### [world.js](../world.js)

[itinerary 2](../world.js#L2) · [currentSector 3](../world.js#L3) · [loadSector 4](../world.js#L4) · [fieldImage 10](../world.js#L10) · [portalSeconds 11](../world.js#L11) · [openPortal 12](../world.js#L12) · [drawPortal 27](../world.js#L27) · [mapProgress 48](../world.js#L48) · [mobLimit 49](../world.js#L49) · [treasureSites 50](../world.js#L50) · [seedField 52](../world.js#L52) · [seedHunt 67](../world.js#L67) · [makePatrol 93](../world.js#L93) · [fieldWaves 103](../world.js#L103) · [crossMap 126](../world.js#L126) · [addChest 154](../world.js#L154) · [randomMaterials 166](../world.js#L166) · [giveMaterials 170](../world.js#L170) · [checkTreasure 178](../world.js#L178) · [drawChests 203](../world.js#L203) · [drawRadar 214](../world.js#L214)

### [music.js](../music.js)

[radio 4](../music.js#L4) · [scores 7](../music.js#L7) · [scoreIds 12](../music.js#L12) · [all 14](../music.js#L14) · [history 23](../music.js#L23) · [persist 24](../music.js#L24) · [resizeTitle 27](../music.js#L27) · [paint 33](../music.js#L33) · [seekDisplay 57](../music.js#L57) · [sync 67](../music.js#L67) · [queue 79](../music.js#L79) · [choose 82](../music.js#L82) · [environment 91](../music.js#L91) · [step 102](../music.js#L102) · [display 115](../music.js#L115) · [toggle 119](../music.js#L119) · [mount 125](../music.js#L125) · [open 154](../music.js#L154)

### [effects.js](../effects.js)

[flash 3](../effects.js#L3) · [skillVisual 6](../effects.js#L6) · [monsterVisual 16](../effects.js#L16) · [drawSpell 23](../effects.js#L23)

### [drops.js](../drops.js)

[collectLoot 4](../drops.js#L4) · [drop 17](../drops.js#L17) · [takeDrop 31](../drops.js#L31) · [updateDrops 71](../drops.js#L71) · [recoverDrops 85](../drops.js#L85) · [drawDrops 90](../drops.js#L90)

### [game.js](../game.js)

[scene 4](../game.js#L4) · [ctx 5](../game.js#L5) · [map 6](../game.js#L6) · [TAU 7](../game.js#L7) · [clamp 8](../game.js#L8) · [dist 9](../game.js#L9) · [direction 10](../game.js#L10) · [formatTime 11](../game.js#L11) · [images 12](../game.js#L12) · [keys 13](../game.js#L13) · [view 14](../game.js#L14) · [townFocus 15](../game.js#L15) · [mapId 16](../game.js#L16) · [enemies 18](../game.js#L18) · [muted 19](../game.js#L19) · [profile 20](../game.js#L20) · [saveKey 21](../game.js#L21) · [unsavedLoot 31](../game.js#L31) · [saveInventory 33](../game.js#L33) · [resetProgress 42](../game.js#L42) · [recalculate 62](../game.js#L62) · [start 72](../game.js#L72) · [earnExperience 118](../game.js#L118) · [progress 136](../game.js#L136) · [sounds 169](../game.js#L169) · [play 170](../game.js#L170) · [updateSound 183](../game.js#L183) · [toggleSound 188](../game.js#L188) · [notify 197](../game.js#L197) · [resetInput 203](../game.js#L203) · [showDialog 207](../game.js#L207) · [closeDialog 217](../game.js#L217) · [moveHero 306](../game.js#L306) · [pushFrom 341](../game.js#L341) · [floatText 349](../game.js#L349) · [ring 354](../game.js#L354) · [hurt 357](../game.js#L357) · [damageMob 380](../game.js#L380) · [nearestMonster 429](../game.js#L429) · [arrow 442](../game.js#L442) · [basicStrike 445](../game.js#L445) · [swing 467](../game.js#L467) · [autoAttack 472](../game.js#L472) · [update 486](../game.js#L486) · [spriteAtlas 533](../game.js#L533) · [sprite 534](../game.js#L534) · [updateCharacter 561](../game.js#L561) · [setText 579](../game.js#L579) · [gauge 583](../game.js#L583) · [updateHUD 592](../game.js#L592) · [resize 625](../game.js#L625) · [follow 637](../game.js#L637) · [ellipse 649](../game.js#L649) · [shadow 655](../game.js#L655) · [label 659](../game.js#L659) · [spark 669](../game.js#L669) · [drawTown 681](../game.js#L681) · [drawHero 718](../game.js#L718) · [drawEffect 774](../game.js#L774) · [drawField 836](../game.js#L836) · [miniMap 855](../game.js#L855) · [draw 879](../game.js#L879) · [lastFrame 899](../game.js#L899) · [animate 900](../game.js#L900) · [init 912](../game.js#L912) · [loadImages 917](../game.js#L917)

### [tests.cjs](../tests.cjs)

[assert 4](../tests.cjs#L4) · [fs 5](../tests.cjs#L5) · [path 6](../tests.cjs#L6) · [vm 7](../tests.cjs#L7) · [read 8](../tests.cjs#L8) · [noop 9](../tests.cjs#L9) · [canvas 10](../tests.cjs#L10) · [node 13](../tests.cjs#L13) · [env 16](../tests.cjs#L16) · [checks 26](../tests.cjs#L26)

### [navegador.cjs](../navegador.cjs)

[fs 3](../navegador.cjs#L3) · [assert 6](../navegador.cjs#L6) · [browser 8](../navegador.cjs#L8) · [check 11](../navegador.cjs#L11) · [js 58](../navegador.cjs#L58) · [capture 63](../navegador.cjs#L63) · [checkStart 82](../navegador.cjs#L82)

### [evaluar.cjs](../evaluar.cjs)

[vm 4](../evaluar.cjs#L4) · [env 5](../evaluar.cjs#L5) · [baseXP 6](../evaluar.cjs#L6) · [characterXP 7](../evaluar.cjs#L7) · [jobXP 8](../evaluar.cjs#L8) · [chance 9](../evaluar.cjs#L9) · [levels 10](../evaluar.cjs#L10) · [minutes 11](../evaluar.cjs#L11) · [threshold1 12](../evaluar.cjs#L12) · [levelAt 13](../evaluar.cjs#L13) · [trial 14](../evaluar.cjs#L14) · [simulate 82](../evaluar.cjs#L82) · [report 90](../evaluar.cjs#L90)

### [indexar-bgm.cjs](../indexar-bgm.cjs)

[fs 3](../indexar-bgm.cjs#L3) · [dir 4](../indexar-bgm.cjs#L4) · [title 5](../indexar-bgm.cjs#L5) · [tracks 19](../indexar-bgm.cjs#L19)

### [recursos/indexar.cjs](../recursos/indexar.cjs)

[fs 3](../recursos/indexar.cjs#L3) · [root 4](../recursos/indexar.cjs#L4) · [files 5](../recursos/indexar.cjs#L5) · [get 6](../recursos/indexar.cjs#L6) · [decode 7](../recursos/indexar.cjs#L7) · [original 8](../recursos/indexar.cjs#L8) · [scan 11](../recursos/indexar.cjs#L11) · [read 26](../recursos/indexar.cjs#L26) · [chunk 31](../recursos/indexar.cjs#L31) · [tile 37](../recursos/indexar.cjs#L37) · [pixels 38](../recursos/indexar.cjs#L38) · [thumb 39](../recursos/indexar.cjs#L39) · [sheet 40](../recursos/indexar.cjs#L40) · [firstFrame 49](../recursos/indexar.cjs#L49) · [part 51](../recursos/indexar.cjs#L51) · [rows 93](../recursos/indexar.cjs#L93) · [paired 94](../recursos/indexar.cjs#L94) · [summary 127](../recursos/indexar.cjs#L127)

### [recursos/profesiones.cjs](../recursos/profesiones.cjs)

[fs 3](../recursos/profesiones.cjs#L3) · [root 4](../recursos/profesiones.cjs#L4) · [regionsOnly 5](../recursos/profesiones.cjs#L5) · [files 6](../recursos/profesiones.cjs#L6) · [kr 7](../recursos/profesiones.cjs#L7) · [bases 8](../recursos/profesiones.cjs#L8) · [png 12](../recursos/profesiones.cjs#L12) · [chunk 13](../recursos/profesiones.cjs#L13) · [itemsDir 25](../recursos/profesiones.cjs#L25) · [bmp 26](../recursos/profesiones.cjs#L26) · [icon 27](../recursos/profesiones.cjs#L27) · [read 39](../recursos/profesiones.cjs#L39) · [int 60](../recursos/profesiones.cjs#L60) · [width 74](../recursos/profesiones.cjs#L74) · [u 75](../recursos/profesiones.cjs#L75) · [paint 76](../recursos/profesiones.cjs#L76) · [hair 90](../recursos/profesiones.cjs#L90) · [add 103](../recursos/profesiones.cjs#L103) · [regionalMobs 119](../recursos/profesiones.cjs#L119) · [originalMobs 121](../recursos/profesiones.cjs#L121) · [poses 123](../recursos/profesiones.cjs#L123) · [regionFrame 124](../recursos/profesiones.cjs#L124) · [counts 132](../recursos/profesiones.cjs#L132)

### [recursos/terrenos.cjs](../recursos/terrenos.cjs)

[fs 3](../recursos/terrenos.cjs#L3) · [assert 4](../recursos/terrenos.cjs#L4) · [root 5](../recursos/terrenos.cjs#L5) · [read 6](../recursos/terrenos.cjs#L6) · [selections 7](../recursos/terrenos.cjs#L7) · [cols 13](../recursos/terrenos.cjs#L13) · [tiles 14](../recursos/terrenos.cjs#L14) · [bitmap 15](../recursos/terrenos.cjs#L15) · [connectivity 30](../recursos/terrenos.cjs#L30) · [foliage 78](../recursos/terrenos.cjs#L78) · [first 80](../recursos/terrenos.cjs#L80) · [height 81](../recursos/terrenos.cjs#L81) · [paint 83](../recursos/terrenos.cjs#L83) · [chunk 100](../recursos/terrenos.cjs#L100) · [header 106](../recursos/terrenos.cjs#L106)

### [recursos/habilidades.cjs](../recursos/habilidades.cjs)

[fs 3](../recursos/habilidades.cjs#L3) · [dir 4](../recursos/habilidades.cjs#L4) · [read 5](../recursos/habilidades.cjs#L5) · [proposal 6](../recursos/habilidades.cjs#L6) · [defined 7](../recursos/habilidades.cjs#L7) · [aliases 8](../recursos/habilidades.cjs#L8) · [symbols 9](../recursos/habilidades.cjs#L9) · [skills 31](../recursos/habilidades.cjs#L31)
