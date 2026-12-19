# Índice técnico de Ecos de Prontera

[Manual](../README.md) · [Mantenimiento](MANTENIMIENTO.md) · Generado por [indice.cjs](indice.cjs).

Regenerar con node Survivors/docs/indice.cjs --actualizar desde data. Sin argumento comprueba si hay diferencias. Buscar por identificador si el editor ignora los números de línea.

25 profesiones, 145 habilidades definidas, 45 enemigos, 85 modelos y 32 suministros.

[Profesiones](#profesiones) · [Habilidades](#habilidades) · [Regiones](#regiones) · [Enemigos](#enemigos) · [Hechizos enemigos](#hechizos-enemigos) · [Equipo](#equipo) · [Suministros](#suministros) · [Animaciones](#animaciones) · [DOM](#dom) · [Funciones](#funciones)

## Profesiones

Valores antes de equipo y atributos. El orden de las habilidades sigue paths. Knight con lanza recibe kn_pierce y Paladin sin escudo recibe pa_pressure.

| ID | Nombre | Anterior | HP / SP | Rango / intervalo | Firma | Arma inicial de familia |
| --- | --- | --- | --- | --- | --- | --- |
| novice | Novice | — | 64 / 26 | 118 / 1.09 | nv_basic | training |
| super | Super Novice | novice | 65 / 33 | 128 / 1.04 | al_heal | training |
| hyper | Expanded Super Novice | super | 65 / 39 | 136 / 1 | sanctuary | training |
| thief | Thief | — | 60 / 29 | 69 / 0.81 | tf_double | knife |
| assassin | Assassin | thief | 68 / 37 | 86 / 0.76 | as_sonicblow | knife |
| cross | Assassin Cross | assassin | 74 / 46 | 92 / 0.72 | asc_breaker | knife |
| rogue | Rogue | thief | 65 / 34 | 68 / 0.79 | rg_backstap | knife |
| stalker | Stalker | rogue | 70 / 43 | 71 / 0.76 | st_fullstrip | knife |
| sword | Warrior | — | 83 / 26 | 78 / 0.99 | sm_bash | blade |
| knight | Knight | sword | 90 / 29 | 84 / 0.93 | kn_bowlingbash | blade |
| lord | Lord Knight | knight | 97 / 34 | 89 / 0.9 | lk_aurablade | blade |
| crusader | Crusader | sword | 89 / 34 | 80 / 1.04 | cr_holycross | blade |
| paladin | Paladin | crusader | 96 / 41 | 84 / 1 | pa_shieldchain | blade |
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

### Crusader (crusader)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [cr_holycross](../skills.js#L466) | Holy Cross | Auto · firma | 5 | Sagrado | — | 7 | 3.4 | 0 | [cr_holycross](../assets/cr_holycross.png) |
| [cr_trust](../skills.js#L468) | Faith | Pasiva | 4 | — | — | — | — | — | [cr_trust](../assets/cr_trust.png) |
| [cr_grandcross](../skills.js#L469) | Grand Cross | Auto | 4 | Sagrado | cr_holycross 2 | 17 | 7 | 0.48 | [cr_grandcross](../assets/cr_grandcross.png) |
| [cr_autoguard](../skills.js#L479) | Auto Guard | Pasiva | 4 | — | — | — | — | — | [cr_autoguard](../assets/cr_autoguard.png) |
| [cr_shieldboomerang](../skills.js#L481) | Shield Boomerang | Auto | 4 | — | — | 9 | 4 | 0.15 | [cr_shieldboomerang](../assets/cr_shieldboomerang.png) |
| [cr_shieldcharge](../skills.js#L490) | Shield Charge | Auto | 3 | — | — | 10 | 6 | 0 | [cr_shieldcharge](../assets/cr_shieldcharge.png) |
| [cr_reflectshield](../skills.js#L480) | Reflect Shield | Pasiva | 4 | — | cr_autoguard 1 | — | — | — | [cr_reflectshield](../assets/cr_reflectshield.png) |

### Paladin (paladin)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [pa_shieldchain](../skills.js#L492) | Shield Chain | Auto · firma | 5 | Neutral | — | 14 | 5.8 | 0.32 | [pa_shieldchain](../assets/pa_shieldchain.png) |
| [pa_pressure](../skills.js#L494) | Pressure | Auto | 4 | Sagrado | — | 12 | 5 | 0.34 | [pa_pressure](../assets/pa_pressure.png) |
| [pa_gospel](../skills.js#L496) | Gospel | Aura · SP por periodo | 3 | — | cr_trust 1 | 4 | 3 | — | [pa_gospel](../assets/pa_gospel.png) |
| [pa_sacrifice](../skills.js#L497) | Sacrifice | Manual | 3 | Neutral | cr_trust 2 | 6 | 13 | 0 | [pa_sacrifice](../assets/pa_sacrifice.png) |

### Rogue (rogue)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [rg_backstap](../skills.js#L504) | Back Stab | Auto · firma | 5 | — | — | 6 | 2.9 | 0 | [rg_backstap](../assets/rg_backstap.png) |
| [rg_raid](../skills.js#L509) | Raid | Auto | 4 | — | — | 10 | 5 | 0.12 | [rg_raid](../assets/rg_raid.png) |
| [rg_tunneldrive](../skills.js#L512) | Tunnel Drive | Pasiva | 3 | — | — | — | — | — | [rg_tunneldrive](../assets/rg_tunneldrive.png) |
| [rg_plagiarism](../skills.js#L513) | Plagiarism | Pasiva | 4 | — | — | — | — | — | [rg_plagiarism](../assets/rg_plagiarism.png) |
| [rg_striparmor](../skills.js#L514) | Strip Armor | Auto | 4 | — | — | 7 | 7 | 0.12 | [rg_striparmor](../assets/rg_striparmor.png) |
| [rg_closeconfine](../skills.js#L516) | Close Confine | Auto | 3 | — | — | 8 | 5 | 0.1 | [rg_closeconfine](../assets/rg_closeconfine.png) |
| [rg_snatcher](../skills.js#L511) | Snatcher | Pasiva | 4 | — | tf_steal 1 | — | — | — | [rg_snatcher](../assets/rg_snatcher.png) |

### Stalker (stalker)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [st_fullstrip](../skills.js#L525) | Full Strip | Auto · firma | 4 | — | — | 13 | 8 | 0.22 | [st_fullstrip](../assets/st_fullstrip.png) |
| [st_chasewalk](../skills.js#L527) | Chase Walk | Auto | 4 | — | — | 11 | 11 | 0 | [st_chasewalk](../assets/st_chasewalk.png) |
| [st_preserve](../skills.js#L529) | Preserve | Pasiva | 3 | — | rg_plagiarism 1 | — | — | — | [st_preserve](../assets/st_preserve.png) |
| [st_rejectsword](../skills.js#L530) | Reject Sword | Pasiva | 3 | — | — | — | — | — | [st_rejectsword](../assets/st_rejectsword.png) |

### Novice (novice)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [nv_basic](../skills.js#L171) | Basic Skill | Pasiva · firma | 10 | — | — | — | — | — | [nv_basic](../assets/nv_basic.png) |
| [nv_firstaid](../skills.js#L172) | First Aid | Auto | 5 | — | — | 3 | 8 | 0 | [nv_firstaid](../assets/nv_firstaid.png) |

### Thief (thief)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [tf_double](../skills.js#L180) | Double Attack | Pasiva · firma | 5 | — | — | — | — | — | [tf_double](../assets/tf_double.png) |
| [tf_miss](../skills.js#L179) | Improve Dodge | Pasiva | 4 | — | — | — | — | — | [tf_miss](../assets/tf_miss.png) |
| [tf_steal](../skills.js#L183) | Steal | Pasiva | 5 | — | — | — | — | — | [tf_steal](../assets/tf_steal.png) |
| [tf_hiding](../skills.js#L184) | Hiding | Auto | 3 | — | — | 5 | 14 | 0 | [tf_hiding](../assets/tf_hiding.png) |
| [tf_invenom](../skills.js#L181) | Envenom | Auto | 5 | Veneno | — | 7 | 5 | 0 | [tf_invenom](../assets/tf_invenom.png) |
| [detox](../skills.js#L383) | Detoxify | Auto | 1 | — | — | 4 | 6 | 0 | [tf_detoxify](../assets/tf_detoxify.png) |
| [tf_pickstone](../skills.js#L222) | Recolector | Pasiva | 5 | — | — | — | — | — | [tf_pickstone](../assets/tf_pickstone.png) |
| [tf_throwstone](../skills.js#L177) | Throw Stone | Auto | 5 | Neutral | — | 2 | 2.7 | 0.2 | [tf_throwstone](../assets/tf_throwstone.png) |
| [ricochet](../skills.js#L220) | Rebote | Pasiva | 5 | — | tf_throwstone 1 | — | — | — | [tf_throwstone](../assets/tf_throwstone.png) |

### Assassin (assassin)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [as_sonicblow](../skills.js#L188) | Sonic Blow | Auto · firma | 5 | — | — | 9 → 13 | 4.6 | 0 | [as_sonicblow](../assets/as_sonicblow.png) |
| [as_katar](../skills.js#L187) | Katar Mastery | Pasiva | 5 | — | — | — | — | — | [as_katar](../assets/as_katar.png) |
| [as_grimtooth](../skills.js#L190) | Grimtooth | Auto | 5 | — | as_sonicblow 2, tf_hiding 1 | 9 | 3.9 | 0.18 | [as_grimtooth](../assets/as_grimtooth.png) |
| [as_enchantpoison](../skills.js#L199) | Enchant Poison | Auto | 4 | — | tf_invenom 1 | 7 | 17 | 0 | [as_enchantpoison](../assets/as_enchantpoison.png) |
| [as_venomdust](../skills.js#L201) | Venom Dust | Auto | 5 | Veneno | tf_invenom 2 | 12 | 7 | 0.24 | [as_venomdust](../assets/as_venomdust.png) |
| [as_venomknife](../skills.js#L204) | Venom Knife | Auto | 5 | Veneno | — | 4 | 2.2 | 0 | [as_venomknife](../assets/as_venomknife.png) |
| [as_cloaking](../skills.js#L206) | Cloaking | Auto | 4 | — | tf_hiding 1 | 8 | 15 | 0 | [as_cloaking](../assets/as_cloaking.png) |

### Assassin Cross (cross)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [asc_breaker](../skills.js#L208) | Soul Breaker | Auto · firma | 5 | — | — | 11 → 15 | 4.3 | 0.32 | [asc_breaker](../assets/asc_breaker.png) |
| [asc_edp](../skills.js#L214) | Enchant Deadly Poison | Auto | 5 | — | as_enchantpoison 1 | 16 | 17 | 0.24 | [asc_edp](../assets/asc_edp.png) |
| [asc_meteorassault](../skills.js#L216) | Meteor Assault | Auto | 5 | — | as_sonicblow 2 | 14 | 5 | 0.22 | [asc_meteorassault](../assets/asc_meteorassault.png) |
| [asc_katar](../skills.js#L219) | Advanced Katar Mastery | Pasiva | 5 | — | as_katar 2 | — | — | — | [asc_katar](../assets/asc_katar.png) |

### Super Novice (super)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [al_heal](../skills.js#L225) | Heal | Auto · firma | 5 | — | — | 8 → 12 | 7 | 0.4 | [al_heal](../assets/al_heal.png) |
| [nv_trickdead](../skills.js#L174) | Play Dead | Manual | 3 | — | — | 5 | 25 | 0 | [nv_trickdead](../assets/nv_trickdead.png) |
| [sm_recovery](../skills.js#L251) | Increase HP Recovery | Pasiva | 5 | — | — | — | — | — | [sm_recovery](../assets/sm_recovery.png) |
| [al_blessing](../skills.js#L227) | Blessing | Auto | 5 | — | — | 10 | 19 | 0.25 | [al_blessing](../assets/al_blessing.png) |
| [al_incagi](../skills.js#L229) | Increase AGI | Auto | 4 | — | nv_basic 1 | 8 | 16 | 0.2 | [al_incagi](../assets/al_incagi.png) |
| [mg_firebolt](../skills.js#L341) | Fire Bolt | Auto | 5 | Fuego | — | 9 → 17 | 2.2 | 0.51 → 1.03 | [mg_firebolt](../assets/mg_firebolt.png) |
| [mg_coldbolt](../skills.js#L353) | Cold Bolt | Auto | 5 | Agua | — | 9 → 17 | 2.4 | 0.48 → 0.96 | [mg_coldbolt](../assets/mg_coldbolt.png) |
| [mg_srecovery](../skills.js#L340) | Increase SP Recovery | Pasiva | 5 | — | — | — | — | — | [mg_srecovery](../assets/mg_srecovery.png) |
| [al_holylight](../skills.js#L223) | Holy Light | Auto | 5 | Sagrado | — | 10 | 4.7 | 0.44 | [al_holylight](../assets/al_holylight.png) |

### Expanded Super Novice (hyper)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [sanctuary](../skills.js#L231) | Sanctuary | Auto · firma | 5 | — | — | 16 | 18 | 0.35 | [al_heal](../assets/al_heal.png) |
| [doubleBash](../skills.js#L236) | Double Bowling Bash | Auto | 5 | — | nv_basic 3 | 18 | 6 | 0.45 | [kn_bowlingbash](../assets/kn_bowlingbash.png) |
| [buster](../skills.js#L242) | Meteor Storm Buster | Auto | 5 | Fuego | mg_firebolt 1 | 22 | 8 | 1.15 | [wz_meteorstorm](../assets/wz_meteorstorm.png) |
| [nova](../skills.js#L245) | Jack Frost Nova | Auto | 5 | Agua | nv_basic 1 | 15 | 7 | 0.43 | [mg_frostdiver](../assets/mg_frostdiver.png) |
| [mg_fireball](../skills.js#L348) | Fire Ball | Auto | 5 | Fuego | mg_firebolt 2 | 14 | 3 | 0.64 | [mg_fireball](../assets/mg_fireball.png) |
| [mg_energycoat](../skills.js#L364) | Energy Coat | Auto | 3 | — | — | 10 | 16 | 0.35 | [mg_energycoat](../assets/mg_energycoat.png) |

### Warrior (sword)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [sm_bash](../skills.js#L252) | Bash | Auto · firma | 5 | — | — | 8 | 2 | 0 | [sm_bash](../assets/sm_bash.png) |
| [sm_sword](../skills.js#L249) | Sword Mastery | Pasiva | 5 | — | — | — | — | — | [sm_sword](../assets/sm_sword.png) |
| [sm_magnum](../skills.js#L256) | Magnum Break | Auto | 5 | Fuego | sm_bash 1 | 14 | 4 | 0 | [sm_magnum](../assets/sm_magnum.png) |
| [sm_provoke](../skills.js#L258) | Provoke | Auto | 5 | — | — | 5 | 10 | 0 | [sm_provoke](../assets/sm_provoke.png) |
| [sm_endure](../skills.js#L260) | Endure | Auto | 4 | — | sm_provoke 1 | 8 | 10 | 0 | [sm_endure](../assets/sm_endure.png) |
| [sm_fatalblow](../skills.js#L255) | Fatal Blow | Pasiva | 1 | — | sm_bash 2 | — | — | — | [sm_fatalblow](../assets/sm_fatalblow.png) |
| [sm_twohand](../skills.js#L250) | Two-Handed Sword Mastery | Pasiva | 5 | — | sm_sword 1 | — | — | — | [sm_twohand](../assets/sm_twohand.png) |
| [sm_recovery](../skills.js#L251) | Increase HP Recovery | Pasiva | 5 | — | — | — | — | — | [sm_recovery](../assets/sm_recovery.png) |

### Lord Knight (lord)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [lk_aurablade](../skills.js#L395) | Aura Blade | Auto · firma | 5 | — | — | 10 | 12 | 0 | [lk_aurablade](../assets/lk_aurablade.png) |
| [lk_concentration](../skills.js#L397) | Concentration | Auto | 5 | — | — | 10 | 12 | 0 | [lk_concentration](../assets/lk_concentration.png) |
| [lk_spiralpierce](../skills.js#L399) | Spiral Pierce | Auto | 5 | — | kn_pierce 2 | 15 | 6 | 0.32 | [lk_spiralpierce](../assets/lk_spiralpierce.png) |
| [lk_headcrush](../skills.js#L402) | Head Crush | Auto | 5 | — | — | 9 | 5 | 0 | [lk_headcrush](../assets/lk_headcrush.png) |
| [lk_jointbeat](../skills.js#L408) | Joint Beat | Auto | 5 | — | — | 8 | 5 | 0 | [lk_jointbeat](../assets/lk_jointbeat.png) |
| [lk_berserk](../skills.js#L410) | Berserk | Manual | 1 | — | — | ()=>Math.ceil(hero.maxSp*.2) | 35 | 0 | [lk_berserk](../assets/lk_berserk.png) |

### Sniper (sniper)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [sn_sight](../skills.js#L417) | True Sight | Auto · firma | 5 | — | — | 12 | 14 | 0 | [sn_sight](../assets/sn_sight.png) |
| [sn_falconassault](../skills.js#L419) | Falcon Assault | Auto | 5 | — | ht_blitzbeat 2 | 14 | 6 | 0.26 | [sn_falconassault](../assets/sn_falconassault.png) |
| [sn_sharpshooting](../skills.js#L424) | Sharp Shooting | Auto | 5 | — | — | 12 | 5 | 0.36 | [sn_sharpshooting](../assets/sn_sharpshooting.png) |
| [sn_windwalk](../skills.js#L432) | Wind Walk | Auto | 5 | — | — | 8 | 14 | 0 | [sn_windwalk](../assets/sn_windwalk.png) |

### High Wizard (high)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [hw_magicpower](../skills.js#L434) | Amplify Magic Power | Auto · firma | 5 | — | — | 10 | 8 | 0 | [hw_magicpower](../assets/hw_magicpower.png) |
| [hw_napalmvulcan](../skills.js#L436) | Napalm Vulcan | Auto | 5 | Fantasma | mg_napalmbeat 2 | 13 | 5 | 0.44 | [hw_napalmvulcan](../assets/hw_napalmvulcan.png) |
| [hw_gravitation](../skills.js#L438) | Gravitation Field | Auto | 5 | Neutral | wz_quagmire 1 | 20 | 10 | 1 | [hw_gravitation](../assets/hw_gravitation.png) |
| [hw_ganbantein](../skills.js#L442) | Ganbantein | Auto | 1 | — | — | 12 | 15 | 0 | [hw_ganbantein](../assets/hw_ganbantein.png) |

### Knight (knight)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [kn_bowlingbash](../skills.js#L262) | Bowling Bash | Auto · firma | 5 | — | — | 15 | 5 | 0.48 | [kn_bowlingbash](../assets/kn_bowlingbash.png) |
| [kn_pierce](../skills.js#L270) | Pierce | Auto | 5 | — | — | 7 | 2.8 | 0 | [kn_pierce](../assets/kn_pierce.png) |
| [kn_brandishspear](../skills.js#L273) | Brandish Spear | Auto | 5 | — | kn_pierce 1 | 13 | 4 | 0.6 | [kn_brandishspear](../assets/kn_brandishspear.png) |
| [kn_autocounter](../skills.js#L265) | Auto Counter | Auto | 4 | — | sm_endure 1 | 6 | 6 | 0 | [kn_autocounter](../assets/kn_autocounter.png) |
| [kn_twohandquicken](../skills.js#L267) | Two-Hand Quicken | Auto | 5 | — | sm_twohand 1 | 12 | 14 | 0.2 | [kn_twohandquicken](../assets/kn_twohandquicken.png) |
| [kn_spearmastery](../skills.js#L386) | Spear Mastery | Pasiva | 4 | — | kn_pierce 1 | — | — | — | [kn_spearmastery](../assets/kn_spearmastery.png) |
| [kn_spearboomerang](../skills.js#L387) | Spear Boomerang | Auto | 4 | — | kn_pierce 1 | 9 | 3 | 0.2 | [kn_spearboomerang](../assets/kn_spearboomerang.png) |

### Archer (archer)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [ac_double](../skills.js#L283) | Double Strafe | Auto · firma | 5 | — | — | 6 → 10 | 2.8 | 0 | [ac_double](../assets/ac_double.png) |
| [ac_owl](../skills.js#L301) | Owl's Eye | Pasiva | 5 | — | — | — | — | — | [ac_owl](../assets/ac_owl.png) |
| [ac_shower](../skills.js#L293) | Arrow Shower | Auto | 5 | — | ac_double 2 | 15 | 4 | 0.28 | [ac_shower](../assets/ac_shower.png) |
| [ac_vulture](../skills.js#L302) | Vulture's Eye | Pasiva | 5 | — | ac_owl 1 | — | — | — | [ac_vulture](../assets/ac_vulture.png) |
| [ac_concentration](../skills.js#L303) | Improve Concentration | Auto | 5 | — | ac_vulture 1 | 12 | 17 | 0.3 | [ac_concentration](../assets/ac_concentration.png) |
| [ac_chargearrow](../skills.js#L305) | Charge Arrow | Auto | 5 | — | — | 9 | 3 | 0.36 | [ac_chargearrow](../assets/ac_chargearrow.png) |
| [ac_makingarrow](../skills.js#L307) | Arrow Crafting | Pasiva | 4 | — | — | — | — | — | [ac_makingarrow](../assets/ac_makingarrow.png) |
| [ht_phantasmic](../skills.js#L308) | Phantasmic Arrow | Auto | 5 | — | — | 8 | 3.4 | 0.2 | [ht_phantasmic](../assets/ht_phantasmic.png) |

### Hunter (hunter)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [ht_falcon](../skills.js#L318) | Falconry Mastery | Pasiva · firma | 1 | — | — | — | — | — | [ht_falcon](../assets/ht_falcon.png) |
| [ht_blitzbeat](../skills.js#L327) | Blitz Beat | Auto | 5 | — | ht_falcon 1 | 8 → 16 | 3.8 | 0.45 | [ht_blitzbeat](../assets/ht_blitzbeat.png) |
| [ht_steelcrow](../skills.js#L319) | Steel Crow | Pasiva | 5 | — | ht_blitzbeat 1 | — | — | — | [ht_steelcrow](../assets/ht_steelcrow.png) |
| [ht_landmine](../skills.js#L329) | Land Mine | Auto | 5 | Tierra | — | 9 | 4 | 0.18 | [ht_landmine](../assets/ht_landmine.png) |
| [ht_claymoretrap](../skills.js#L336) | Claymore Trap | Auto | 5 | Fuego | ht_landmine 1 | 16 | 6 | 0.24 | [ht_claymoretrap](../assets/ht_claymoretrap.png) |
| [ht_anklesnare](../skills.js#L331) | Ankle Snare | Auto | 4 | — | — | 6 | 5 | 0.1 | [ht_anklesnare](../assets/ht_anklesnare.png) |
| [ht_freezingtrap](../skills.js#L333) | Freezing Trap | Auto | 4 | Agua | ht_anklesnare 1 | 11 | 6 | 0.15 | [ht_freezingtrap](../assets/ht_freezingtrap.png) |

### Bard (bard)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [ba_musicalstrike](../skills.js#L541) | Musical Strike | Auto · firma | 5 | — | — | 8 | 3.6 | 0.18 | [ba_musicalstrike](../assets/ba_musicalstrike.png) |
| [ba_musicallesson](../skills.js#L543) | Music Lessons | Pasiva | 5 | — | — | — | — | — | [ba_musicallesson](../assets/ba_musicallesson.png) |
| [ba_dissonance](../skills.js#L544) | Dissonance | Auto | 4 | — | — | 13 | 7 | 0.25 | [ba_dissonance](../assets/ba_dissonance.png) |
| [ba_frostjoke](../skills.js#L546) | Frost Joke | Auto | 3 | — | — | 11 | 8 | 0.2 | [ba_frostjoke](../assets/ba_frostjoke.png) |
| [ba_poembragi](../skills.js#L548) | Poem of Bragi | Aura · SP por periodo | 3 | — | — | 3 | 3 | — | [ba_poembragi](../assets/ba_poembragi.png) |
| [ba_appleidun](../skills.js#L549) | Apple of Idun | Aura · SP por periodo | 3 | — | — | 3 | 3 | — | [ba_appleidun](../assets/ba_appleidun.png) |
| [ba_assassincross](../skills.js#L550) | Assassin Cross of Sunset | Aura · SP por periodo | 3 | — | ba_musicallesson 1 | 3 | 3 | — | [ba_assassincross](../assets/ba_assassincross.png) |

### Dancer (dancer)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [dc_throwarrow](../skills.js#L552) | Throw Arrow | Auto · firma | 5 | — | — | 7 | 3 | 0.12 | [dc_throwarrow](../assets/dc_throwarrow.png) |
| [dc_fortunekiss](../skills.js#L559) | Fortune's Kiss | Aura · SP por periodo | 4 | — | — | 3 | 3 | — | [dc_fortunekiss](../assets/dc_fortunekiss.png) |
| [dc_dancinglesson](../skills.js#L554) | Dance Lessons | Pasiva | 5 | — | — | — | — | — | [dc_dancinglesson](../assets/dc_dancinglesson.png) |
| [dc_uglydance](../skills.js#L555) | Ugly Dance | Auto | 4 | — | — | 12 | 6.8 | 0.12 | [dc_uglydance](../assets/dc_uglydance.png) |
| [dc_dontforgetme](../skills.js#L557) | Don't Forget Me | Auto | 3 | — | — | 10 | 7 | 0.15 | [dc_dontforgetme](../assets/dc_dontforgetme.png) |
| [dc_serviceforyou](../skills.js#L560) | Service for You | Aura · SP por periodo | 3 | — | dc_dancinglesson 1 | 3 | 3 | — | [dc_serviceforyou](../assets/dc_serviceforyou.png) |
| [dc_humming](../skills.js#L561) | Humming | Aura · SP por periodo | 3 | — | — | 2 | 3 | — | [dc_humming](../assets/dc_humming.png) |
| [dc_scream](../skills.js#L562) | Scream | Auto | 3 | — | — | 12 | 8 | 0 | [dc_scream](../assets/dc_scream.png) |

### Clown (clown)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [cg_arrowvulcan](../skills.js#L565) | Arrow Vulcan | Auto · firma | 5 | — | — | 18 | 7 | 0.46 | [cg_arrowvulcan](../assets/cg_arrowvulcan.png) |
| [bd_encore](../skills.js#L568) | Encore | Pasiva | 3 | — | ba_dissonance 1 | — | — | — | [bd_encore](../assets/bd_encore.png) |
| [bd_drumbattlefield](../skills.js#L569) | Drum on the Battlefield | Aura · SP por periodo | 3 | — | — | 4 | 3 | — | [bd_drumbattlefield](../assets/bd_drumbattlefield.png) |
| [bd_lullaby](../skills.js#L570) | Lullaby | Auto | 3 | — | — | 14 | 8 | 0.28 | [bd_lullaby](../assets/bd_lullaby.png) |

### Gypsy (gypsy)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [cg_arrowvulcan](../skills.js#L565) | Arrow Vulcan | Auto · firma | 5 | — | — | 18 | 7 | 0.46 | [cg_arrowvulcan](../assets/cg_arrowvulcan.png) |
| [cg_tarotcard](../skills.js#L572) | Tarot Card of Fate | Auto | 4 | — | — | 14 | 6 | 0.24 | [cg_tarotcard](../assets/cg_tarotcard.png) |
| [cg_moonlit](../skills.js#L574) | Moonlit Water Mill | Auto | 3 | — | — | 13 | 6.5 | 0 | [cg_moonlit](../assets/cg_moonlit.png) |
| [cg_hermode](../skills.js#L576) | Hermode's Rod | Aura · SP por periodo | 3 | — | — | 4 | 3 | — | [cg_hermode](../assets/cg_hermode.png) |

### Mage (mage)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [mg_firebolt](../skills.js#L341) | Fire Bolt | Auto · firma | 5 | Fuego | — | 9 → 17 | 2.2 | 0.51 → 1.03 | [mg_firebolt](../assets/mg_firebolt.png) |
| [mg_coldbolt](../skills.js#L353) | Cold Bolt | Auto | 5 | Agua | — | 9 → 17 | 2.4 | 0.48 → 0.96 | [mg_coldbolt](../assets/mg_coldbolt.png) |
| [mg_lightningbolt](../skills.js#L355) | Lightning Bolt | Auto | 5 | Viento | — | 9 → 17 | 2.5 | 0.48 → 0.96 | [mg_lightningbolt](../assets/mg_lightningbolt.png) |
| [mg_thunderstorm](../skills.js#L357) | Thunderstorm | Auto | 5 | Viento | mg_lightningbolt 2 | 16 → 24 | 5 | 0.95 | [mg_thunderstorm](../assets/mg_thunderstorm.png) |
| [mg_fireball](../skills.js#L348) | Fire Ball | Auto | 5 | Fuego | mg_firebolt 2 | 14 | 3 | 0.64 | [mg_fireball](../assets/mg_fireball.png) |
| [mg_napalmbeat](../skills.js#L360) | Napalm Beat | Auto | 5 | Fantasma | — | 6 | 2 | 0.28 | [mg_napalmbeat](../assets/mg_napalmbeat.png) |
| [mg_srecovery](../skills.js#L340) | Increase SP Recovery | Pasiva | 5 | — | — | — | — | — | [mg_srecovery](../assets/mg_srecovery.png) |
| [mg_energycoat](../skills.js#L364) | Energy Coat | Auto | 3 | — | — | 10 | 16 | 0.35 | [mg_energycoat](../assets/mg_energycoat.png) |

### Sage (sage)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [sa_autospell](../skills.js#L447) | Auto Spell | Pasiva · firma | 5 | — | — | — | — | — | [sa_autospell](../assets/sa_autospell.png) |
| [sa_freecast](../skills.js#L448) | Free Cast | Pasiva | 3 | — | — | — | — | — | [sa_freecast](../assets/sa_freecast.png) |
| [sa_magicrod](../skills.js#L449) | Magic Rod | Pasiva | 3 | — | — | — | — | — | [sa_magicrod](../assets/sa_magicrod.png) |
| [sa_spellbreaker](../skills.js#L450) | Spell Breaker | Auto | 3 | Neutral | sa_magicrod 1 | 4 | 4 | 0 | [sa_spellbreaker](../assets/sa_spellbreaker.png) |
| [sa_volcano](../skills.js#L453) | Volcano | Auto | 4 | Fuego | mg_firebolt 2 | 18 | 7 | 0.48 | [sa_volcano](../assets/sa_volcano.png) |
| [sa_deluge](../skills.js#L455) | Deluge | Auto | 4 | Agua | mg_coldbolt 1 | 15 | 7 | 0.38 | [sa_deluge](../assets/sa_deluge.png) |
| [sa_violentgale](../skills.js#L457) | Violent Gale | Auto | 4 | Viento | mg_lightningbolt 1 | 16 | 7 | 0.28 | [sa_violentgale](../assets/sa_violentgale.png) |

### Professor (professor)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [pf_doublecasting](../skills.js#L459) | Double Casting | Pasiva · firma | 5 | — | — | — | — | — | [pf_doublecasting](../assets/pf_doublecasting.png) |
| [pf_memorize](../skills.js#L460) | Memorize | Pasiva | 3 | — | sa_freecast 1 | — | — | — | [pf_memorize](../assets/pf_memorize.png) |
| [pf_fogwall](../skills.js#L461) | Wall of Fog | Auto | 3 | — | — | 18 | 12 | 0.35 | [pf_fogwall](../assets/pf_fogwall.png) |
| [pf_spiderweb](../skills.js#L463) | Spider Web | Auto | 3 | — | — | 12 | 6 | 0.2 | [pf_spiderweb](../assets/pf_spiderweb.png) |

### Wizard (wizard)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [wz_jupitel](../skills.js#L373) | Jupitel Thunder | Auto · firma | 5 | Viento | — | 10 → 14 | 4 | 0.8 | [wz_jupitel](../assets/wz_jupitel.png) |
| [wz_vermilion](../skills.js#L377) | Lord of Vermilion | Auto | 5 | Viento | wz_jupitel 2, mg_thunderstorm 1 | 22 | 7 | 1.24 | [wz_vermilion](../assets/wz_vermilion.png) |
| [wz_stormgust](../skills.js#L371) | Storm Gust | Auto | 5 | Agua | mg_coldbolt 2 | 18 → 26 | 8 | 1.35 | [wz_stormgust](../assets/wz_stormgust.png) |
| [wz_meteorstorm](../skills.js#L375) | Meteor Storm | Auto | 5 | Fuego | mg_fireball 1 | 24 | 7 | 1.4 | [wz_meteorstorm](../assets/wz_meteorstorm.png) |
| [wz_quagmire](../skills.js#L380) | Quagmire | Auto | 4 | — | — | 10 | 8 | 0.4 | [wz_quagmire](../assets/wz_quagmire.png) |
| [mg_firewall](../skills.js#L350) | Fire Wall | Auto | 5 | Fuego | mg_fireball 1 | 17 | 6 | 0.55 | [mg_firewall](../assets/mg_firewall.png) |
| [mg_safetywall](../skills.js#L362) | Safety Wall | Auto | 4 | — | mg_napalmbeat 1 | 14 | 11 | 0.35 | [mg_safetywall](../assets/mg_safetywall.png) |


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

| Sello | Profesión previa | Job histórico | Entrega | Equipo recibido |
| --- | --- | --- | --- | --- |
| crusader | sword | 17 | iron 12, shell 6, root 9, webfoot 5 | crossguard |
| paladin | crusader | 20 | ore 5, orcMark 7, hammer 6, plume 8 | — |
| rogue | thief | 17 | sting 9, hide 5, leaf 5, claw 9 | damascus |
| stalker | rogue | 20 | ore 4, tail 8, orcNail 7, fungus 7, wormhide 5 | — |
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
| sand_man | 16 / 9 | iron | sand | — | staff, muffler, katar, skullstaff, earring, weeder | INT +2 · SP +8 | stats {"int":2}, sp 8 |
| golem | 265 / 185 | iron | — | — | guard, mail, survivalrod, orcbow, mirror, fullplate, buckler | VIT +3 · HP +16 | stats {"vit":3}, hp 16 |
| phreeoni | 760 / 410 | ore | — | — | survivalrod, firekatar, excalibur, gakkung, gladius, criticalring, goldring, rosewhip | DEX +6 · crítico +3 % | stats {"dex":6}, crit 3 |
| desert_wolf | 260 / 185 | claw | — | — | firekatar, gladius, gakkung, katana, staff, assassindagger, claymore | Daño físico +7 % · STR +1 | attack 7, stats {"str":1} |
| orc_baby | 8 / 5 | fluff | — | potion | boots, leather | Esquiva perfecta +3 % · HP +10 | dodge 3, hp 10 |
| kobold_1 | 10 / 6 | claw | hammer | — | clip, stiletto, boots, criticalring, brooch | Crítico +4 % · STR +1 | crit 4, stats {"str":1} |
| ork_warrior | 13 / 8 | iron | orcFang | — | katana, claymore, buckler, crossguard | STR +2 · VIT +1 | stats {"str":2,"vit":1} |
| orc_lady | 14 / 9 | clover | — | — | gakkung, muffler, clip, silkrobe, rosewhip | Daño físico +5 % · AGI +1 | attack 5, stats {"agi":1} |
| orc_archer | 12 / 9 | feather | — | — | orcbow, elvenbow, glove | DEX +3 | stats {"dex":3} |
| orc_zombie | 15 / 9 | spores | orcNail | — | guard, skullstaff, rosary | Concede Detoxify | skill detox |
| high_orc | 18 / 12 | iron | orcMark | — | mail, orcbow, lance, gakkung, fullplate, saber | Concede Magnum Break 1 | skill sm_magnum |
| ork_hero | 340 / 220 | ore | — | — | excalibur, angelguard, survivalrod, orcbow, firekatar, claymore, goldring, avenger | VIT +4 · esquiva perfecta +3 % | stats {"vit":4}, dodge 3 |
| orc_lord | 900 / 475 | ore | — | — | lance, firekatar, excalibur, survivalrod, orcbow, gladius, fullplate, saber | STR +3 · daño físico +9 % | stats {"str":3}, attack 9 |
| kobold_leader | 290 / 186 | claw | — | — | katar, staff, lance, gakkung, criticalring, assassindagger, mirror | Crítico +5 % · con Kobold, FLEE +18 | pair kobold_1, crit 5 |
| rocker | 8 / 5 | clover | antenna | — | stiletto, composite, glove, violin | DEX +1 · daño físico +2 % | stats {"dex":1}, attack 2 |
| roda_frog | 6 / 5 | mucus | webfoot | — | guard, tidal, sandals | HP +15 · SP +5 | hp 15, sp 5 |
| creamy | 11 / 7 | feather | wingDust | — | muffler, tidal, clip, stiletto, earring | AGI +2 | stats {"agi":2} |
| vocal | 110 / 88 | clover | — | — | katar, boots, katana, crossbow, staff, harp | VIT +2 · con Rocker, FLEE +18 | stats {"vit":2}, pair rocker |
| smokie | 10 / 6 | fluff | leaf | — | stiletto, brooch, damascus | Concede Hiding 1 para evadir golpes | skill tf_hiding |
| yoyo | 13 / 8 | claw | — | — | boots, katar, muffler, goldring, whip | AGI +1 · esquiva perfecta +4 % | stats {"agi":1}, dodge 4 |
| zombie | 12 / 7 | spores | fang | — | mail, firekatar, lance, rosary, skullstaff | HP +14 | hp 14 |
| vagabond_wolf | 247 / 176 | claw | — | — | firekatar, gakkung, survivalrod, lance, gladius, elvenbow, leather, weeder | Daño físico +5 % · crítico +3 % | attack 5, crit 3 |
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
| angeling | 163 / 144 | feather | — | — | rod, angelguard, staff, angeldagger, avenger | Daño mágico recibido −25 % | — |
| king | 420 / 220 | jelly | — | — | blade, excalibur, katana, gakkung, criticalring | Corte real · +12 % de daño contra jefes | — |
| poison_spore | 95 / 75 | spores | — | — | bow, gakkung, orcbow, silkrobe | Concede Envenom 1 · si ya lo tienes, +1 rango | skill tf_invenom |
| elder_wilow | 150 / 101 | root | — | — | mail, grimoire, survivalrod, staff, arcwand | INT +2 | stats {"int":2} |
| bigfoot | 240 / 155 | claw | — | honey | blade, lance, boots, tidal, mirror, crossguard | −30 % de daño de insectos | — |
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
| crossguard | Escudo de la cruz | shield | 1 | crusader | def 4, mdef 2, stats {"vit":1} | ork_warrior, bigfoot, gremio | [crossguard](../assets/crossguard.png) |
| avenger | Vengadora sagrada | weapon | 14 | crusader | type sword, weapon 3, attack 16, rare true, element holy, stats {"vit":2,"int":2} | ork_hero, angeling | [avenger](../assets/avenger.png) |
| damascus | Damasco | weapon | 1 | rogue | type dagger, weapon 2, attack 9, stats {"dex":2} | smokie, gremio | [damascus](../assets/damascus.png) |
| weeder | Daga desbrozadora | weapon | 14 | rogue | type dagger, weapon 3, attack 15, rare true, crit 3, stats {"agi":2,"str":1} | sand_man, vagabond_wolf | [weeder](../assets/weeder.png) |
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

Para los personajes jugables prevalece salon.js. Las cabezas m y f se combinan con el traje de cada oficio. Cortes SPR 1, 3, 5, 8, 12, 17, 23, 29. Expanded Super Novice comparte el cuerpo de Super Novice.

### Hombre · [assets/salon.js](../assets/salon.js) · 6545 cajas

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
| crusader | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (9), guard ×8 (6), twoHandSword ×8 (9) |
| paladin | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (9), guard ×8 (6), twoHandSword ×8 (9) |
| rogue | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (9) |
| stalker | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (9) |
| hyper | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (9), dagger ×8 (9) |
| stylist | idle ×1 (1) |

### Mujer · [assets/salon.js](../assets/salon.js) · 6545 cajas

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
| crusader | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (9), guard ×8 (6), twoHandSword ×8 (9) |
| paladin | idle ×8 (1), walk ×8 (8), cast ×8 (6), attack ×8 (9), guard ×8 (6), twoHandSword ×8 (9) |
| rogue | idle ×8 (1), walk ×8 (8), cast ×8 (5), attack ×8 (9) |
| stalker | idle ×8 (1), walk ×8 (8), cast ×8 (5), attack ×8 (9) |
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
| [game](../index.html#L44) | main | [music.js:132](../music.js#L132), [game.js:75](../game.js#L75), [game.js:340](../game.js#L340), [game.js:341](../game.js#L341) |
| [scene](../index.html#L45) | canvas | [game.js:4](../game.js#L4) |
| [status](../index.html#L47) | section | [inventory.js:300](../inventory.js#L300), [inventory.js:318](../inventory.js#L318), [inventory.js:576](../inventory.js#L576), [town.js:114](../town.js#L114) |
| [portrait](../index.html#L48) | div | — |
| [face](../index.html#L48) | canvas | [game.js:647](../game.js#L647) |
| [job](../index.html#L50) | b | [progression.js:143](../progression.js#L143), [progression.js:173](../progression.js#L173), [game.js:644](../game.js#L644), [game.js:646](../game.js#L646) |
| [level](../index.html#L50) | span | [skills.js:1087](../skills.js#L1087), [skills.js:1140](../skills.js#L1140), [skills.js:1163](../skills.js#L1163), [menus.js:296](../menus.js#L296), [progression.js:236](../progression.js#L236), [game.js:208](../game.js#L208), [game.js:273](../game.js#L273), [game.js:276](../game.js#L276), [game.js:645](../game.js#L645), [game.js:925](../game.js#L925) |
| [hp](../index.html#L51) | i | [equipment.js:216](../equipment.js#L216), [game.js:679](../game.js#L679) |
| [hpText](../index.html#L51) | strong | [game.js:679](../game.js#L679) |
| [sp](../index.html#L52) | i | [equipment.js:216](../equipment.js#L216), [game.js:680](../game.js#L680) |
| [spText](../index.html#L52) | strong | [game.js:680](../game.js#L680) |
| [baseLabel](../index.html#L53) | label | [game.js:677](../game.js#L677) |
| [xp](../index.html#L53) | i | [game.js:681](../game.js#L681) |
| [xpText](../index.html#L53) | strong | [game.js:681](../game.js#L681) |
| [jobLabel](../index.html#L54) | label | [game.js:678](../game.js#L678) |
| [jobXp](../index.html#L54) | i | [game.js:682](../game.js#L682) |
| [jobText](../index.html#L54) | strong | [game.js:682](../game.js#L682) |
| [location](../index.html#L57) | div | — |
| [cityName](../index.html#L58) | span | [game.js:81](../game.js#L81) |
| [district](../index.html#L59) | div | [game.js:339](../game.js#L339), [game.js:683](../game.js#L683) |
| [clock](../index.html#L61) | div | — |
| [time](../index.html#L62) | time | [game.js:684](../game.js#L684) |
| [mobIcon](../index.html#L62) | canvas | [game.js:1037](../game.js#L1037) |
| [kills](../index.html#L62) | b | [game.js:686](../game.js#L686) |
| [goal](../index.html#L63) | div | [game.js:691](../game.js#L691) |
| [areaName](../index.html#L63) | div | [game.js:700](../game.js#L700) |
| [bossBar](../index.html#L64) | div | [game.js:107](../game.js#L107), [game.js:701](../game.js#L701), [game.js:702](../game.js#L702) |
| [warp](../index.html#L65) | button | [progression.js:172](../progression.js#L172), [world.js:218](../world.js#L218), [game.js:114](../game.js#L114), [game.js:226](../game.js#L226), [game.js:685](../game.js#L685) |
| [boostTimers](../index.html#L66) | div | [game.js:692](../game.js#L692) |
| [deck](../index.html#L68) | section | [music.js:49](../music.js#L49) |
| [options](../index.html#L69) | button | [music.js:46](../music.js#L46), [music.js:161](../music.js#L161) |
| [position](../index.html#L71) | span | [music.js:65](../music.js#L65) |
| [song](../index.html#L71) | span | [music.js:33](../music.js#L33), [music.js:40](../music.js#L40), [music.js:43](../music.js#L43), [music.js:159](../music.js#L159) |
| [prevSong](../index.html#L73) | button | [music.js:163](../music.js#L163) |
| [playSong](../index.html#L74) | button | [music.js:47](../music.js#L47), [music.js:48](../music.js#L48), [music.js:165](../music.js#L165) |
| [nextSong](../index.html#L75) | button | [music.js:164](../music.js#L164) |
| [music](../index.html#L79) | button | [menus.js:279](../menus.js#L279), [menus.js:295](../menus.js#L295), [music.js:50](../music.js#L50), [music.js:67](../music.js#L67), [music.js:162](../music.js#L162), [music.js:180](../music.js#L180), [game.js:253](../game.js#L253), [game.js:254](../game.js#L254) |
| [sound](../index.html#L80) | button | [game.js:181](../game.js#L181), [game.js:182](../game.js#L182), [game.js:183](../game.js#L183), [game.js:230](../game.js#L230) |
| [guide](../index.html#L81) | button | [menus.js:70](../menus.js#L70), [menus.js:78](../menus.js#L78), [menus.js:299](../menus.js#L299), [menus.js:336](../menus.js#L336), [game.js:228](../game.js#L228) |
| [pause](../index.html#L82) | button | [menus.js:221](../menus.js#L221), [menus.js:232](../menus.js#L232), [menus.js:307](../menus.js#L307), [music.js:178](../music.js#L178), [music.js:179](../music.js#L179), [game.js:231](../game.js#L231), [game.js:255](../game.js#L255), [game.js:263](../game.js#L263) |
| [map](../index.html#L85) | canvas | [music.js:136](../music.js#L136), [game.js:6](../game.js#L6) |
| [mapOut](../index.html#L88) | button | [music.js:127](../music.js#L127), [music.js:146](../music.js#L146) |
| [mapReset](../index.html#L89) | button | [music.js:148](../music.js#L148) |
| [mapPoring](../index.html#L90) | canvas | [game.js:1038](../game.js#L1038) |
| [mapScale](../index.html#L91) | output | [music.js:129](../music.js#L129) |
| [mapIn](../index.html#L93) | button | [music.js:128](../music.js#L128), [music.js:147](../music.js#L147) |
| [shortcuts](../index.html#L97) | nav | [bars.js:48](../bars.js#L48), [bars.js:75](../bars.js#L75), [bars.js:78](../bars.js#L78) |
| [statsButton](../index.html#L99) | button | [game.js:232](../game.js#L232) |
| [statPoints](../index.html#L99) | b | [game.js:654](../game.js#L654), [game.js:655](../game.js#L655) |
| [skillsButton](../index.html#L100) | button | [game.js:233](../game.js#L233) |
| [bagButton](../index.html#L101) | button | [game.js:238](../game.js#L238) |
| [bestiaryButton](../index.html#L102) | button | [game.js:229](../game.js#L229) |
| [forgeButton](../index.html#L103) | button | [game.js:234](../game.js#L234) |
| [hatButton](../index.html#L104) | button | [game.js:235](../game.js#L235) |
| [stylistButton](../index.html#L105) | button | [game.js:236](../game.js#L236) |
| [guildButton](../index.html#L106) | button | [game.js:237](../game.js#L237) |
| [questBadge](../index.html#L106) | b | [game.js:659](../game.js#L659) |
| [departure](../index.html#L108) | div | — |
| [saveWarning](../index.html#L109) | span | [game.js:36](../game.js#L36), [game.js:54](../game.js#L54), [game.js:1034](../game.js#L1034) |
| [rosterButton](../index.html#L111) | button | [game.js:227](../game.js#L227) |
| [kafraButton](../index.html#L112) | button | [game.js:228](../game.js#L228) |
| [townSouls](../index.html#L112) | b | [game.js:656](../game.js#L656) |
| [start](../index.html#L115) | button | [menus.js:50](../menus.js#L50), [menus.js:276](../menus.js#L276), [menus.js:348](../menus.js#L348), [game.js:225](../game.js#L225) |
| [departureBag](../index.html#L116) | button | [game.js:238](../game.js#L238) |
| [skillDock](../index.html#L121) | div | [bars.js:47](../bars.js#L47), [bars.js:49](../bars.js#L49), [bars.js:75](../bars.js#L75), [bars.js:78](../bars.js#L78) |
| [skills](../index.html#L123) | section | [skills.js:661](../skills.js#L661), [skills.js:1095](../skills.js#L1095), [skills.js:1123](../skills.js#L1123), [skills.js:1183](../skills.js#L1183), [skills.js:1191](../skills.js#L1191), [skills.js:1214](../skills.js#L1214), [menus.js:297](../menus.js#L297), [menus.js:341](../menus.js#L341), [town.js:9](../town.js#L9), [bars.js:5](../bars.js#L5), [bars.js:32](../bars.js#L32), [bars.js:75](../bars.js#L75), [bars.js:89](../bars.js#L89), [game.js:274](../game.js#L274), [game.js:653](../game.js#L653) |
| [loot](../index.html#L125) | div | — |
| [soulCount](../index.html#L126) | b | [game.js:704](../game.js#L704) |
| [ironCount](../index.html#L127) | b | [game.js:705](../game.js#L705) |
| [oreCount](../index.html#L128) | b | [game.js:706](../game.js#L706) |
| [toast](../index.html#L130) | span | [menus.js:247](../menus.js#L247), [game.js:106](../game.js#L106), [game.js:194](../game.js#L194), [game.js:195](../game.js#L195), [game.js:538](../game.js#L538) |
| [overlay](../index.html#L131) | div | [game.js:212](../game.js#L212), [game.js:219](../game.js#L219) |
| [dialog](../index.html#L132) | section | [skills.js:1192](../skills.js#L1192), [skills.js:1195](../skills.js#L1195), [skills.js:1196](../skills.js#L1196), [menus.js:51](../menus.js#L51), [menus.js:110](../menus.js#L110), [menus.js:113](../menus.js#L113), [menus.js:133](../menus.js#L133), [menus.js:141](../menus.js#L141), [menus.js:228](../menus.js#L228), [menus.js:260](../menus.js#L260), [menus.js:290](../menus.js#L290), [menus.js:295](../menus.js#L295), [inventory.js:253](../inventory.js#L253), [inventory.js:311](../inventory.js#L311), [inventory.js:327](../inventory.js#L327), [inventory.js:558](../inventory.js#L558), [progression.js:40](../progression.js#L40), [progression.js:48](../progression.js#L48), [progression.js:49](../progression.js#L49), [progression.js:186](../progression.js#L186), [progression.js:187](../progression.js#L187), [progression.js:217](../progression.js#L217), [progression.js:264](../progression.js#L264), [stylist.js:49](../stylist.js#L49), [town.js:122](../town.js#L122), [music.js:216](../music.js#L216), [game.js:207](../game.js#L207), [game.js:209](../game.js#L209), [game.js:213](../game.js#L213), [game.js:214](../game.js#L214), [game.js:220](../game.js#L220), [game.js:239](../game.js#L239), [game.js:277](../game.js#L277) |
| [loading](../index.html#L134) | div | [game.js:1039](../game.js#L1039), [game.js:1045](../game.js#L1045) |


## Funciones

En orden de carga y declaración. Funciones con nombre, constantes y variables de primer nivel, incluidas las constantes de las clausuras de skills y music. Buscar los manejadores anónimos por evento o ID de DOM.

### [catalog.js](../catalog.js)

[regions 6](../catalog.js#L6) · [modes 76](../catalog.js#L76) · [jobs 81](../catalog.js#L81) · [defenseProfiles 109](../catalog.js#L109) · [attributes 110](../catalog.js#L110) · [baseJobs 119](../catalog.js#L119) · [gates 121](../catalog.js#L121) · [signatures 122](../catalog.js#L122) · [heirs 130](../catalog.js#L130) · [descendants 133](../catalog.js#L133) · [lineage 136](../catalog.js#L136) · [limits 141](../catalog.js#L141) · [draws 143](../catalog.js#L143) · [dropRates 147](../catalog.js#L147) · [drawPools 149](../catalog.js#L149) · [baseQuests 155](../catalog.js#L155) · [guildQuests 167](../catalog.js#L167) · [monsters 190](../catalog.js#L190) · [enemyStats 244](../catalog.js#L244) · [enemyBook 247](../catalog.js#L247) · [rewards 296](../catalog.js#L296) · [gearSlots 346](../catalog.js#L346) · [starterWeapons 350](../catalog.js#L350) · [equipment 351](../catalog.js#L351) · [extraDrops 438](../catalog.js#L438) · [drawGear 487](../catalog.js#L487) · [cardTable 496](../catalog.js#L496)

### [elements.js](../elements.js)

[elements 5](../elements.js#L5) · [elementChart 9](../elements.js#L9) · [elementIndex 21](../elements.js#L21) · [elementRate 22](../elements.js#L22) · [mobElements 25](../elements.js#L25) · [skillElements 37](../elements.js#L37) · [enemyElements 47](../elements.js#L47) · [weaponCards 55](../elements.js#L55) · [armorCards 56](../elements.js#L56) · [pieceElement 57](../elements.js#L57) · [elementSummary 64](../elements.js#L64)

### [terrain.js](../terrain.js)

[paintSector 4](../terrain.js#L4) · [random 21](../terrain.js#L21) · [terrainBrushes 52](../terrain.js#L52) · [texture 56](../terrain.js#L56) · [shade 60](../terrain.js#L60) · [bush 69](../terrain.js#L69) · [stone 74](../terrain.js#L74) · [cactus 84](../terrain.js#L84) · [stem 86](../terrain.js#L86) · [dryLand 96](../terrain.js#L96) · [tree 115](../terrain.js#L115)

### [adventure.js](../adventure.js)

[statCost 4](../adventure.js#L4) · [levelPoints 5](../adventure.js#L5) · [earnedPoints 7](../adventure.js#L7) · [nextGrant 13](../adventure.js#L13) · [remainingPoints 18](../adventure.js#L18) · [startingStats 26](../adventure.js#L26) · [emptyProfile 31](../adventure.js#L31) · [defenseFor 35](../adventure.js#L35) · [dexWeapon 42](../adventure.js#L42) · [statsFor 43](../adventure.js#L43) · [baseXP 105](../adventure.js#L105) · [jobXP 106](../adventure.js#L106) · [characterXP 107](../adventure.js#L107) · [baseCost 108](../adventure.js#L108) · [jobCost 109](../adventure.js#L109) · [career 113](../adventure.js#L113) · [characterLevel 116](../adventure.js#L116) · [careerText 122](../adventure.js#L122) · [gainCharacterXP 126](../adventure.js#L126) · [pickups 140](../adventure.js#L140) · [supplies 146](../adventure.js#L146) · [receive 177](../adventure.js#L177) · [loadProfile 181](../adventure.js#L181) · [manageSupply 211](../adventure.js#L211) · [sectorLoot 226](../adventure.js#L226) · [lootFactor 227](../adventure.js#L227) · [rollLoot 230](../adventure.js#L230)

### [equipment.js](../equipment.js)

[refineRules 13](../equipment.js#L13) · [mineralPrices 20](../equipment.js#L20) · [gearSources 21](../equipment.js#L21) · [fitsJob 24](../equipment.js#L24) · [gearJobs 27](../equipment.js#L27) · [twoHanded 32](../equipment.js#L32) · [gearIcon 35](../equipment.js#L35) · [gearInfo 38](../equipment.js#L38) · [itemLabel 42](../equipment.js#L42) · [modelRevealed 46](../equipment.js#L46) · [newGear 50](../equipment.js#L50) · [starterWeapon 53](../equipment.js#L53) · [matchesPlace 56](../equipment.js#L56) · [ensureEquipment 59](../equipment.js#L59) · [rollEquipment 114](../equipment.js#L114) · [storeEquipment 130](../equipment.js#L130) · [refreshOwners 139](../equipment.js#L139) · [outfit 146](../equipment.js#L146) · [gearLevel 149](../equipment.js#L149) · [activeGear 152](../equipment.js#L152) · [equipGear 169](../equipment.js#L169) · [pieceStats 180](../equipment.js#L180) · [gearModifiers 197](../equipment.js#L197) · [gearPrice 222](../equipment.js#L222) · [sellGear 228](../equipment.js#L228) · [smithCost 235](../equipment.js#L235) · [refineChance 243](../equipment.js#L243) · [materialBalance 249](../equipment.js#L249) · [canPay 253](../equipment.js#L253) · [spendMaterials 256](../equipment.js#L256) · [buyMineral 265](../equipment.js#L265) · [weaponBreakRate 271](../equipment.js#L271) · [breakWeapon 272](../equipment.js#L272) · [forge 285](../equipment.js#L285) · [hatRecipes 313](../equipment.js#L313) · [hatHunts 334](../equipment.js#L334) · [huntGoals 341](../equipment.js#L341) · [huntProgress 343](../equipment.js#L343) · [hasModel 347](../equipment.js#L347) · [craftHat 348](../equipment.js#L348)

### [skills.js](../skills.js)

[berserk 5](../skills.js#L5) · [jobChoices 6](../skills.js#L6) · [rollSkillRanks 7](../skills.js#L7) · [luckyDraft 10](../skills.js#L10) · [auraRadius 12](../skills.js#L12) · [auraRanksFor 13](../skills.js#L13) · [ranks 14](../skills.js#L14) · [physicalAttacks 25](../skills.js#L25) · [cooldownFor 30](../skills.js#L30) · [magical 31](../skills.js#L31) · [reduction 32](../skills.js#L32) · [book 39](../skills.js#L39) · [aura 40](../skills.js#L40) · [passive 43](../skills.js#L43) · [active 46](../skills.js#L46) · [rank 49](../skills.js#L49) · [activeBuff 50](../skills.js#L50) · [percent 51](../skills.js#L51) · [atk 52](../skills.js#L52) · [matk 53](../skills.js#L53) · [withElement 56](../skills.js#L56) · [hit 61](../skills.js#L61) · [inside 62](../skills.js#L62) · [around 63](../skills.js#L63) · [crowd 64](../skills.js#L64) · [cc 65](../skills.js#L65) · [heal 70](../skills.js#L70) · [fire 77](../skills.js#L77) · [buff 78](../skills.js#L78) · [later 84](../skills.js#L84) · [tickStrikes 88](../skills.js#L88) · [barrage 96](../skills.js#L96) · [shoot 114](../skills.js#L114) · [pulse 128](../skills.js#L128) · [field 138](../skills.js#L138) · [meteors 144](../skills.js#L144) · [trap 156](../skills.js#L156) · [tickFields 160](../skills.js#L160) · [spear 269](../skills.js#L269) · [blitz 320](../skills.js#L320) · [stormPulse 366](../skills.js#L366) · [dispellable 440](../skills.js#L440) · [bolts 446](../skills.js#L446) · [strip 518](../skills.js#L518) · [performance 534](../skills.js#L534) · [manualSkill 577](../skills.js#L577) · [paths 586](../skills.js#L586) · [sections 614](../skills.js#L614) · [trees 615](../skills.js#L615) · [grantSignature 623](../skills.js#L623) · [hasLearned 632](../skills.js#L632) · [draftSize 633](../skills.js#L633) · [jobSummary 634](../skills.js#L634) · [tier 646](../skills.js#L646) · [currentTier 649](../skills.js#L649) · [syncSkills 652](../skills.js#L652) · [initSkills 660](../skills.js#L660) · [skillBonuses 674](../skills.js#L674) · [skillGuard 706](../skills.js#L706) · [skillOnBasic 742](../skills.js#L742) · [costFor 791](../skills.js#L791) · [castTime 797](../skills.js#L797) · [weaponNeeded 801](../skills.js#L801) · [targetFor 815](../skills.js#L815) · [release 832](../skills.js#L832) · [refreshAuras 863](../skills.js#L863) · [tickAuras 870](../skills.js#L870) · [updateSkills 890](../skills.js#L890) · [drawSkillEffects 949](../skills.js#L949) · [unlocked 1032](../skills.js#L1032) · [canLearn 1033](../skills.js#L1033) · [drawOptions 1035](../skills.js#L1035) · [draw 1039](../skills.js#L1039) · [nextRank 1057](../skills.js#L1057) · [details 1058](../skills.js#L1058) · [chooseSkill 1065](../skills.js#L1065) · [showSkills 1098](../skills.js#L1098) · [resolveChoice 1139](../skills.js#L1139) · [replaceDraft 1161](../skills.js#L1161) · [toggleSkill 1178](../skills.js#L1178) · [handleSkillMenu 1186](../skills.js#L1186) · [skillHUD 1200](../skills.js#L1200) · [updateSkillHUD 1213](../skills.js#L1213)

### [enemies.js](../enemies.js)

[initEnemies 3](../enemies.js#L3) · [spawn 11](../enemies.js#L11) · [enemyFormation 52](../enemies.js#L52) · [enemyDamage 72](../enemies.js#L72) · [enemyHit 81](../enemies.js#L81) · [meleeProcs 98](../enemies.js#L98) · [meleeImpact 111](../enemies.js#L111) · [enemyCycles 122](../enemies.js#L122) · [enemySpells 138](../enemies.js#L138) · [markGround 177](../enemies.js#L177) · [releaseSpell 278](../enemies.js#L278) · [insideThreat 323](../enemies.js#L323) · [updateMarks 333](../enemies.js#L333) · [fieldSpells 367](../enemies.js#L367) · [pickEnemySkill 381](../enemies.js#L381) · [moveEnemies 414](../enemies.js#L414) · [drawThreats 514](../enemies.js#L514) · [drawEnemy 584](../enemies.js#L584)

### [menus.js](../menus.js)

[icon 3](../menus.js#L3) · [action 6](../menus.js#L6) · [heading 9](../menus.js#L9) · [bag 12](../menus.js#L12) · [routePreviews 17](../menus.js#L17) · [routePreview 18](../menus.js#L18) · [encounterName 26](../menus.js#L26) · [expedition 27](../menus.js#L27) · [kafraMenu 61](../menus.js#L61) · [guide 77](../menus.js#L77) · [showStats 90](../menus.js#L90) · [editStats 135](../menus.js#L135) · [applyStats 143](../menus.js#L143) · [drawPortrait 156](../menus.js#L156) · [habitats 163](../menus.js#L163) · [albumFrom 181](../menus.js#L181) · [identifiedDrop 182](../menus.js#L182) · [bestiaryLoot 185](../menus.js#L185) · [album 198](../menus.js#L198) · [pause 230](../menus.js#L230) · [finish 239](../menus.js#L239) · [showSummary 262](../menus.js#L262) · [confirmReset 278](../menus.js#L278) · [back 287](../menus.js#L287) · [onMenuClick 313](../menus.js#L313)

### [inventory.js](../inventory.js)

[bagTabs 3](../inventory.js#L3) · [bagTab 6](../inventory.js#L6) · [selectedSlot 7](../inventory.js#L7) · [bagOrder 8](../inventory.js#L8) · [bagOrders 9](../inventory.js#L9) · [bagNames 10](../inventory.js#L10) · [bagText 11](../inventory.js#L11) · [materialUses 12](../inventory.js#L12) · [sortItems 23](../inventory.js#L23) · [smithUid 51](../inventory.js#L51) · [zenyLabel 52](../inventory.js#L52) · [cardEffect 54](../inventory.js#L54) · [cardName 58](../inventory.js#L58) · [gearSlotsInBag 61](../inventory.js#L61) · [inventorySlots 71](../inventory.js#L71) · [gearButton 90](../inventory.js#L90) · [supplyButton 93](../inventory.js#L93) · [bagGrid 96](../inventory.js#L96) · [gearBonuses 113](../inventory.js#L113) · [pieceType 120](../inventory.js#L120) · [placeFor 124](../inventory.js#L124) · [planJob 129](../inventory.js#L129) · [equipBlock 132](../inventory.js#L132) · [pieceDetails 142](../inventory.js#L142) · [slotDetails 181](../inventory.js#L181) · [mannequin 219](../inventory.js#L219) · [bagTitle 246](../inventory.js#L246) · [renderInventory 251](../inventory.js#L251) · [openBag 271](../inventory.js#L271) · [moveKafraBatch 331](../inventory.js#L331) · [inventoryAction 359](../inventory.js#L359) · [saveGear 401](../inventory.js#L401) · [inspectPiece 407](../inventory.js#L407) · [modifyEquipment 413](../inventory.js#L413) · [bindGearDrag 432](../inventory.js#L432) · [stockLabel 455](../inventory.js#L455) · [forgePrice 459](../inventory.js#L459) · [forgeDetails 467](../inventory.js#L467) · [catalogMenu 491](../inventory.js#L491) · [workshopTab 528](../inventory.js#L528) · [hatMenu 529](../inventory.js#L529) · [smithMenu 562](../inventory.js#L562) · [onGearClick 579](../inventory.js#L579)

### [progression.js](../progression.js)

[talents 3](../progression.js#L3) · [soulStats 8](../progression.js#L8) · [soulRank 13](../progression.js#L13) · [soulBonus 14](../progression.js#L14) · [talentLimit 15](../progression.js#L15) · [buyTalent 16](../progression.js#L16) · [talentPrice 27](../progression.js#L27) · [talentMenu 28](../progression.js#L28) · [upgradesMenu 38](../progression.js#L38) · [gachaMenu 52](../progression.js#L52) · [initRoster 76](../progression.js#L76) · [possibleJobs 117](../progression.js#L117) · [drawTable 121](../progression.js#L121) · [awardDraw 129](../progression.js#L129) · [revealDraw 161](../progression.js#L161) · [promotionOptions 190](../progression.js#L190) · [showPromotion 204](../progression.js#L204) · [promote 219](../progression.js#L219) · [roster 241](../progression.js#L241) · [selectCharacter 268](../progression.js#L268)

### [stylist.js](../stylist.js)

[defaultLook 4](../stylist.js#L4) · [avatarAtlases 5](../stylist.js#L5) · [normalizeLook 9](../stylist.js#L9) · [appearanceOf 12](../stylist.js#L12) · [drawSalonTile 15](../stylist.js#L15) · [stylistMenu 21](../stylist.js#L21) · [preview 50](../stylist.js#L50) · [refresh 55](../stylist.js#L55)

### [cities.js](../cities.js)

[cities 4](../cities.js#L4) · [townMap 31](../cities.js#L31) · [districtAt 32](../cities.js#L32) · [inStreet 35](../cities.js#L35) · [cityWalkable 43](../cities.js#L43) · [moveInCity 51](../cities.js#L51) · [cityRadar 62](../cities.js#L62)

### [town.js](../town.js)

[townServices 4](../town.js#L4) · [drawServices 11](../town.js#L11) · [guildReady 26](../town.js#L26) · [recordJobPeak 27](../town.js#L27) · [materialSources 33](../town.js#L33) · [materialHint 36](../town.js#L36) · [baseMissionIds 45](../town.js#L45) · [missionIds 46](../town.js#L46) · [creditBaseQuests 47](../town.js#L47) · [questState 56](../town.js#L56) · [completeQuest 68](../town.js#L68) · [guildMenu 83](../town.js#L83)

### [meadow.js](../meadow.js)

[openMeadow 4](../meadow.js#L4) · [randomAt 7](../meadow.js#L7) · [nearRoad 18](../meadow.js#L18) · [trees 23](../meadow.js#L23) · [pattern 37](../meadow.js#L37) · [paint 46](../meadow.js#L46) · [road 68](../meadow.js#L68) · [draw 104](../meadow.js#L104)

### [world.js](../world.js)

[itinerary 2](../world.js#L2) · [currentSector 3](../world.js#L3) · [loadSector 4](../world.js#L4) · [fieldBound 15](../world.js#L15) · [fieldTrees 16](../world.js#L16) · [fieldClear 19](../world.js#L19) · [fieldImage 22](../world.js#L22) · [sectorLength 24](../world.js#L24) · [sectorTime 25](../world.js#L25) · [routeTime 26](../world.js#L26) · [useWarp 27](../world.js#L27) · [openPortal 32](../world.js#L32) · [drawPortal 47](../world.js#L47) · [mapProgress 68](../world.js#L68) · [mobLimit 69](../world.js#L69) · [treasureSites 70](../world.js#L70) · [seedField 72](../world.js#L72) · [seedHunt 97](../world.js#L97) · [makePatrol 123](../world.js#L123) · [openSite 134](../world.js#L134) · [patrolPoint 142](../world.js#L142) · [recyclePatrols 147](../world.js#L147) · [fieldWaves 161](../world.js#L161) · [crossMap 187](../world.js#L187) · [addChest 221](../world.js#L221) · [chestKind 236](../world.js#L236) · [randomMaterials 240](../world.js#L240) · [giveMaterials 244](../world.js#L244) · [checkTreasure 252](../world.js#L252) · [drawChests 277](../world.js#L277) · [radarDrops 289](../world.js#L289) · [drawRadar 322](../world.js#L322)

### [bars.js](../bars.js)

[hudBars 4](../bars.js#L4) · [persist 16](../bars.js#L16) · [label 19](../bars.js#L19) · [keyIndex 22](../bars.js#L22) · [shortcut 27](../bars.js#L27) · [space 35](../bars.js#L35) · [position 38](../bars.js#L38) · [layout 45](../bars.js#L45) · [bind 51](../bars.js#L51) · [mount 73](../bars.js#L73) · [options 83](../bars.js#L83)

### [music.js](../music.js)

[radio 4](../music.js#L4) · [scores 7](../music.js#L7) · [scoreIds 12](../music.js#L12) · [all 14](../music.js#L14) · [scales 18](../music.js#L18) · [zoom 19](../music.js#L19) · [history 28](../music.js#L28) · [persist 29](../music.js#L29) · [resizeTitle 32](../music.js#L32) · [paint 38](../music.js#L38) · [seekDisplay 62](../music.js#L62) · [sync 72](../music.js#L72) · [queue 84](../music.js#L84) · [choose 87](../music.js#L87) · [environment 96](../music.js#L96) · [step 107](../music.js#L107) · [mapZoom 120](../music.js#L120) · [display 131](../music.js#L131) · [toggle 138](../music.js#L138) · [mount 144](../music.js#L144) · [open 177](../music.js#L177)

### [effects.js](../effects.js)

[flash 3](../effects.js#L3) · [skillVisual 6](../effects.js#L6) · [monsterVisual 16](../effects.js#L16) · [drawSpell 23](../effects.js#L23)

### [drops.js](../drops.js)

[collectLoot 4](../drops.js#L4) · [drop 18](../drops.js#L18) · [takeDrop 32](../drops.js#L32) · [updateDrops 75](../drops.js#L75) · [recoverDrops 89](../drops.js#L89) · [drawDrops 94](../drops.js#L94)

### [game.js](../game.js)

[scene 4](../game.js#L4) · [ctx 5](../game.js#L5) · [map 6](../game.js#L6) · [TAU 7](../game.js#L7) · [clamp 8](../game.js#L8) · [dist 9](../game.js#L9) · [direction 10](../game.js#L10) · [formatTime 11](../game.js#L11) · [images 12](../game.js#L12) · [keys 13](../game.js#L13) · [view 14](../game.js#L14) · [mapId 15](../game.js#L15) · [enemies 17](../game.js#L17) · [muted 18](../game.js#L18) · [profile 19](../game.js#L19) · [saveKey 20](../game.js#L20) · [unsavedLoot 29](../game.js#L29) · [saveInventory 31](../game.js#L31) · [resetProgress 40](../game.js#L40) · [recalculate 60](../game.js#L60) · [start 70](../game.js#L70) · [earnExperience 119](../game.js#L119) · [progress 133](../game.js#L133) · [sounds 166](../game.js#L166) · [play 167](../game.js#L167) · [updateSound 180](../game.js#L180) · [toggleSound 185](../game.js#L185) · [notify 193](../game.js#L193) · [resetInput 199](../game.js#L199) · [showDialog 203](../game.js#L203) · [closeDialog 216](../game.js#L216) · [moveHero 317](../game.js#L317) · [pushFrom 353](../game.js#L353) · [floatText 361](../game.js#L361) · [ring 366](../game.js#L366) · [hurt 369](../game.js#L369) · [damageMob 393](../game.js#L393) · [nearestMonster 447](../game.js#L447) · [arrow 460](../game.js#L460) · [meleeArc 463](../game.js#L463) · [drawWindup 469](../game.js#L469) · [basicStrike 481](../game.js#L481) · [swing 511](../game.js#L511) · [autoAttack 516](../game.js#L516) · [update 534](../game.js#L534) · [spriteAtlas 580](../game.js#L580) · [drawCloak 585](../game.js#L585) · [sprite 591](../game.js#L591) · [updateCharacter 642](../game.js#L642) · [setText 663](../game.js#L663) · [gauge 667](../game.js#L667) · [updateHUD 676](../game.js#L676) · [resize 710](../game.js#L710) · [follow 722](../game.js#L722) · [ellipse 733](../game.js#L733) · [shadow 739](../game.js#L739) · [label 743](../game.js#L743) · [spark 753](../game.js#L753) · [drawFountain 765](../game.js#L765) · [drawTown 791](../game.js#L791) · [drawHero 808](../game.js#L808) · [drawEffect 864](../game.js#L864) · [drawField 931](../game.js#L931) · [miniMap 951](../game.js#L951) · [draw 972](../game.js#L972) · [lastFrame 993](../game.js#L993) · [animate 994](../game.js#L994) · [init 1006](../game.js#L1006) · [loadImages 1012](../game.js#L1012)

### [tests.cjs](../tests.cjs)

[assert 4](../tests.cjs#L4) · [fs 5](../tests.cjs#L5) · [path 6](../tests.cjs#L6) · [vm 7](../tests.cjs#L7) · [read 8](../tests.cjs#L8) · [noop 9](../tests.cjs#L9) · [canvas 10](../tests.cjs#L10) · [node 13](../tests.cjs#L13) · [env 16](../tests.cjs#L16) · [checks 26](../tests.cjs#L26) · [checkBars 966](../tests.cjs#L966) · [setup 974](../tests.cjs#L974)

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

[fs 3](../recursos/profesiones.cjs#L3) · [root 4](../recursos/profesiones.cjs#L4) · [regionsOnly 5](../recursos/profesiones.cjs#L5) · [files 6](../recursos/profesiones.cjs#L6) · [kr 7](../recursos/profesiones.cjs#L7) · [bases 8](../recursos/profesiones.cjs#L8) · [png 12](../recursos/profesiones.cjs#L12) · [chunk 13](../recursos/profesiones.cjs#L13) · [itemsDir 25](../recursos/profesiones.cjs#L25) · [bmp 26](../recursos/profesiones.cjs#L26) · [icon 27](../recursos/profesiones.cjs#L27) · [exportBitmap 30](../recursos/profesiones.cjs#L30) · [read 50](../recursos/profesiones.cjs#L50) · [int 71](../recursos/profesiones.cjs#L71) · [width 85](../recursos/profesiones.cjs#L85) · [u 86](../recursos/profesiones.cjs#L86) · [pages 87](../recursos/profesiones.cjs#L87) · [flushSalon 88](../recursos/profesiones.cjs#L88) · [paint 94](../recursos/profesiones.cjs#L94) · [bodies 108](../recursos/profesiones.cjs#L108) · [sexes 109](../recursos/profesiones.cjs#L109) · [costume 113](../recursos/profesiones.cjs#L113) · [hair 204](../recursos/profesiones.cjs#L204) · [add 217](../recursos/profesiones.cjs#L217) · [regionalMobs 233](../recursos/profesiones.cjs#L233) · [originalMobs 235](../recursos/profesiones.cjs#L235) · [poses 237](../recursos/profesiones.cjs#L237) · [regionFrame 238](../recursos/profesiones.cjs#L238) · [counts 246](../recursos/profesiones.cjs#L246)

### [recursos/terrenos.cjs](../recursos/terrenos.cjs)

[fs 3](../recursos/terrenos.cjs#L3) · [assert 4](../recursos/terrenos.cjs#L4) · [root 5](../recursos/terrenos.cjs#L5) · [read 6](../recursos/terrenos.cjs#L6) · [selections 7](../recursos/terrenos.cjs#L7) · [cols 13](../recursos/terrenos.cjs#L13) · [tiles 14](../recursos/terrenos.cjs#L14) · [bitmap 15](../recursos/terrenos.cjs#L15) · [connectivity 30](../recursos/terrenos.cjs#L30) · [foliage 78](../recursos/terrenos.cjs#L78) · [first 80](../recursos/terrenos.cjs#L80) · [height 81](../recursos/terrenos.cjs#L81) · [paint 83](../recursos/terrenos.cjs#L83) · [meadow 101](../recursos/terrenos.cjs#L101) · [chunk 107](../recursos/terrenos.cjs#L107) · [header 113](../recursos/terrenos.cjs#L113)

### [recursos/habilidades.cjs](../recursos/habilidades.cjs)

[fs 3](../recursos/habilidades.cjs#L3) · [dir 4](../recursos/habilidades.cjs#L4) · [read 5](../recursos/habilidades.cjs#L5) · [proposal 6](../recursos/habilidades.cjs#L6) · [defined 7](../recursos/habilidades.cjs#L7) · [aliases 8](../recursos/habilidades.cjs#L8) · [symbols 9](../recursos/habilidades.cjs#L9) · [skills 31](../recursos/habilidades.cjs#L31)
