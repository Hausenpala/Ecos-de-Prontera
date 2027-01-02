# Índice técnico de Ecos de Prontera

[Manual](../README.md) · [Mantenimiento](MANTENIMIENTO.md) · Generado por [indice.cjs](indice.cjs).

Regenerar con node Survivors/docs/indice.cjs --actualizar desde data. Sin argumento comprueba si hay diferencias. Buscar por identificador si el editor ignora los números de línea.

37 profesiones, 321 habilidades definidas, 97 enemigos, 147 modelos y 33 suministros.

[Profesiones](#profesiones) · [Habilidades](#habilidades) · [Regiones](#regiones) · [Enemigos](#enemigos) · [RO](#fichas-de-referencia-de-ro) · [Hechizos enemigos](#hechizos-enemigos) · [Equipo](#equipo) · [Suministros](#suministros) · [Animaciones](#animaciones) · [DOM](#dom) · [Funciones](#funciones)

## Profesiones

Valores antes de equipo y atributos. El orden de las habilidades sigue paths. Knight con lanza recibe kn_pierce en lugar de la firma predeterminada.

| ID | Nombre | Anterior | Cambio en Job | Tope Job | HP / SP | Rango / intervalo | Firma | Arma inicial de familia |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| novice | Novice | — | — | 10 | 64 / 26 | 118 / 1.09 | nv_firstaid | training |
| super | Super Novice | novice | 10 | 20 | 65 / 33 | 128 / 1.04 | nv_plus | training |
| hyper | Expanded Super Novice | super | 20 | 20 | 65 / 39 | 136 / 1 | nv_limit | training |
| thief | Thief | — | — | 20 | 60 / 29 | 69 / 0.81 | tf_double | knife |
| assassin | Assassin | thief | 15 / 20 | 20 | 68 / 37 | 86 / 0.76 | as_sonicblow | knife |
| cross | Assassin Cross | assassin | 15 / 20 | 20 | 74 / 46 | 92 / 0.72 | asc_breaker | knife |
| sword | Swordsman | — | — | 20 | 83 / 26 | 78 / 0.99 | sm_bash | blade |
| knight | Knight | sword | 15 / 20 | 20 | 90 / 29 | 84 / 0.93 | kn_bowlingbash | blade |
| lord | Lord Knight | knight | 15 / 20 | 20 | 97 / 34 | 89 / 0.9 | lk_spiralpierce | blade |
| archer | Archer | — | — | 20 | 64 / 28 | 184 / 1.06 | ac_double | bow |
| hunter | Hunter | archer | 15 / 20 | 20 | 68 / 32 | 194 / 0.98 | ht_falcon | bow |
| sniper | Sniper | hunter | 15 / 20 | 20 | 73 / 38 | 206 / 0.95 | sn_falconassault | bow |
| bard | Bard | archer | 15 / 20 | 20 | 66 / 41 | 162 / 1.03 | ba_musicalstrike + ba_poembragi | bow |
| clown | Clown | bard | 15 / 20 | 20 | 71 / 49 | 175 / 0.98 | cg_arrowvulcan | bow |
| dancer | Dancer | archer | 15 / 20 | 20 | 72 / 36 | 160 / 0.94 | dc_throwarrow + dc_fortunekiss | bow |
| gypsy | Gypsy | dancer | 15 / 20 | 20 | 77 / 44 | 168 / 0.91 | cg_arrowvulcan | bow |
| mage | Mage | — | — | 20 | 55 / 43 | 61 / 1.17 | mg_napalmbeat | rod |
| wizard | Wizard | mage | 15 / 20 | 20 | 58 / 48 | 65 / 1.13 | wz_jupitel | rod |
| high | High Wizard | wizard | 15 / 20 | 20 | 62 / 56 | 68 / 1.11 | hw_magicpower | rod |
| sage | Sage | mage | 15 / 20 | 20 | 63 / 46 | 68 / 1.04 | sa_autospell | rod |
| professor | Professor | sage | 15 / 20 | 20 | 68 / 52 | 72 / 1 | pf_doublecasting | rod |
| crusader | Crusader | sword | 15 / 20 | 20 | 103 / 35 | 85 / 1 | cr_holycross | blade |
| paladin | Paladin | crusader | 15 / 20 | 20 | 118 / 45 | 90 / 0.95 | pa_retribution | blade |
| rogue | Rogue | thief | 15 / 20 | 20 | 68 / 36 | 94 / 0.78 | rg_intimidate | knife |
| stalker | Stalker | rogue | 15 / 20 | 20 | 75 / 45 | 98 / 0.74 | st_preserve | knife |
| merchant | Merchant | — | — | 20 | 78 / 29 | 80 / 1.03 | mc_cart | axe |
| blacksmith | Blacksmith | merchant | 15 / 20 | 20 | 89 / 34 | 86 / 0.97 | bs_hammerfall | axe |
| whitesmith | Whitesmith | blacksmith | 15 / 20 | 20 | 98 / 43 | 91 / 0.91 | ws_momentum | axe |
| alchemist | Alchemist | merchant | 15 / 20 | 20 | 77 / 44 | 92 / 1 | am_call | axe |
| creator | Creator | alchemist | 15 / 20 | 20 | 86 / 53 | 99 / 0.94 | cr_acid | axe |
| acolyte | Acolyte | — | — | 20 | 68 / 41 | 85 / 1.06 | al_holylight | mace |
| priest | Priest | acolyte | 15 / 20 | 20 | 75 / 51 | 114 / 1.02 | pr_magnus | mace |
| highpriest | High Priest | priest | 15 / 20 | 20 | 83 / 62 | 122 / 0.98 | hp_overflow | mace |
| monk | Monk | acolyte | 15 / 20 | 20 | 85 / 42 | 77 / 0.82 | mo_triple | mace |
| champion | Champion | monk | 15 / 20 | 20 | 93 / 48 | 83 / 0.77 | ch_momentum | mace |
| ninja | Ninja | novice | 10 | 20 | 76 / 49 | 175 / 0.84 | nj_mastery | training |
| gunslinger | Gunslinger | novice | 10 | 20 | 74 / 43 | 218 / 0.78 | gs_action | training |


## Habilidades

El ID enlaza al registro. Costes y tiempos base del rango 1 al máximo, antes de modificadores. Arma, alcance y objetivos se resuelven aparte. Ver [Combate](COMBATE.md).

### Novice (novice)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [nv_basic](../skills.js#L206) | Basic Skill | Pasiva | 9 | — | — | — | — | — | [nv_basic](../assets/nv_basic.png) |
| [nv_firstaid](../skills.js#L207) | First Aid | Auto · firma | 1 | — | — | 3 | 8 | 0 | [nv_firstaid](../assets/nv_firstaid.png) |

### Thief (thief)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [tf_double](../skills.js#L218) | Double Attack | Pasiva · firma | 5 | — | — | — | — | — | [tf_double](../assets/tf_double.png) |
| [tf_miss](../skills.js#L217) | Improve Dodge | Pasiva | 3 | — | — | — | — | — | [tf_miss](../assets/tf_miss.png) |
| [tf_steal](../skills.js#L222) | Steal | Pasiva | 3 | — | — | — | — | — | [tf_steal](../assets/tf_steal.png) |
| [tf_hiding](../skills.js#L223) | Hiding | Auto | 3 | — | — | 5 | 14 | 0 | [tf_hiding](../assets/tf_hiding.png) |
| [tf_invenom](../skills.js#L219) | Envenom | Auto | 5 | Veneno | — | 7 | 5 | 0 | [tf_invenom](../assets/tf_invenom.png) |
| [detox](../skills.js#L487) | Detoxify | Auto | 1 | — | — | 4 | 6 | 0 | [tf_detoxify](../assets/tf_detoxify.png) |
| [tf_pickstone](../skills.js#L267) | Recolector | Pasiva | 3 | — | — | — | — | — | [tf_pickstone](../assets/tf_pickstone.png) |
| [tf_throwstone](../skills.js#L214) | Throw Stone | Auto | 5 | Neutral | — | 2 | 2.7 | 0.2 | [tf_throwstone](../assets/tf_throwstone.png) |
| [ricochet](../skills.js#L265) | Rebote | Pasiva | 5 | — | tf_throwstone 1 | — | — | — | [tf_throwstone_on](../assets/tf_throwstone_on.png) |

### Assassin (assassin)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [as_sonicblow](../skills.js#L227) | Sonic Blow | Auto · firma | 5 | — | — | 9 → 13 | 4.6 | 0 | [as_sonicblow](../assets/as_sonicblow.png) |
| [as_katar](../skills.js#L226) | Katar Mastery | Pasiva | 5 | — | — | — | — | — | [as_katar](../assets/as_katar.png) |
| [as_grimtooth](../skills.js#L230) | Grimtooth | Auto | 5 | — | as_sonicblow 2, tf_hiding 1 | 9 | 3.9 | 0.18 | [as_grimtooth](../assets/as_grimtooth.png) |
| [as_enchantpoison](../skills.js#L240) | Enchant Poison | Auto | 3 | — | tf_invenom 1 | 7 | 17 | 0 | [as_enchantpoison](../assets/as_enchantpoison.png) |
| [as_venomdust](../skills.js#L242) | Venom Dust | Auto | 5 | Veneno | tf_invenom 2 | 12 | 7 | 0.24 | [as_venomdust](../assets/as_venomdust.png) |
| [as_venomknife](../skills.js#L246) | Venom Knife | Auto | 5 | Veneno | — | 4 | 2.6 | 0 | [as_venomknife](../assets/as_venomknife.png) |
| [as_cloaking](../skills.js#L249) | Cloaking | Auto | 3 | — | tf_hiding 1 | 8 | 15 | 0 | [as_cloaking](../assets/as_cloaking.png) |
| as_react | Poison React | Pasiva | 3 | — | — | — | — | — | [as_poisonreact](../assets/as_poisonreact.png) |

### Assassin Cross (cross)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [asc_breaker](../skills.js#L251) | Soul Breaker | Auto · firma | 5 | — | — | 11 → 15 | 4.3 | 0.48 | [asc_breaker](../assets/asc_breaker.png) |
| [asc_edp](../skills.js#L258) | Enchant Deadly Poison | Auto | 5 | — | as_enchantpoison 1 | 16 | 17 | 0.24 | [asc_edp](../assets/asc_edp.png) |
| [asc_meteorassault](../skills.js#L260) | Meteor Assault | Auto | 5 | — | as_sonicblow 2 | 14 | 5 | 0.22 | [asc_meteorassault](../assets/asc_meteorassault.png) |
| [asc_katar](../skills.js#L264) | Advanced Katar Mastery | Pasiva | 5 | — | as_katar 2 | — | — | — | [asc_katar](../assets/asc_katar.png) |
| asc_catalyst | Venom Catalyst | Pasiva | 3 | — | — | — | — | — | [asc_cdp](../assets/asc_cdp.png) |
| asc_momentum | Critical Momentum | Pasiva | 3 | — | — | — | — | — | [gc_crossimpact](../assets/gc_crossimpact.png) |

### Super Novice (super)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [al_heal](../skills.js#L271) | Heal | Auto | 5 | — | — | 8 → 12 | 7 | 0.4 | [al_heal](../assets/al_heal.png) |
| [nv_trickdead](../skills.js#L209) | Play Dead | Manual | 3 | — | — | 5 | 25 | 0 | [nv_trickdead](../assets/nv_trickdead.png) |
| [sm_recovery](../skills.js#L300) | Increase HP Recovery | Pasiva | 3 | — | — | — | — | — | [sm_recovery](../assets/sm_recovery.png) |
| [al_blessing](../skills.js#L273) | Blessing | Auto | 3 | — | — | 10 | 19 | 0.25 | [al_blessing](../assets/al_blessing.png) |
| [al_incagi](../skills.js#L275) | Increase AGI | Auto | 3 | — | — | 8 | 16 | 0.2 | [al_incagi](../assets/al_incagi.png) |
| [mg_firebolt](../skills.js#L407) | Fire Bolt | Auto | 5 | Fuego | — | 9 → 17 | 2.8 | 0.9 → 1.46 | [mg_firebolt](../assets/mg_firebolt.png) |
| [mg_coldbolt](../skills.js#L429) | Cold Bolt | Auto | 5 | Agua | — | 9 → 17 | 2.9 | 0.9 → 1.46 | [mg_coldbolt](../assets/mg_coldbolt.png) |
| [mg_srecovery](../skills.js#L406) | Increase SP Recovery | Pasiva | 5 | — | — | — | — | — | [mg_srecovery](../assets/mg_srecovery.png) |
| [al_holylight](../skills.js#L268) | Holy Light | Auto | 5 | Sagrado | — | 10 | 4.7 | 0.58 | [al_holylight](../assets/al_holylight.png) |
| nv_strike | Beginner Strike | Auto | 5 | — | — | 6 | 2.6 | 0 | [mo_balkyoung](../assets/mo_balkyoung.png) |
| nv_magic | Beginner Magic | Auto | 5 | — | — | 7 | 2.8 | 0.47 | [hw_magiccrasher](../assets/hw_magiccrasher.png) |
| nv_adapt | Adaptability | Pasiva | 3 | — | — | — | — | — | [hp_manarecharge](../assets/hp_manarecharge.png) |
| nv_lucky | Lucky Beginner | Pasiva | 3 | — | — | — | — | — | [rl_richs_coin](../assets/rl_richs_coin.png) |
| nv_determination | Determination | Pasiva | 1 | — | — | — | — | — | [lk_fury](../assets/lk_fury.png) |
| nv_plus | Adaptability Plus | Pasiva · firma | 1 | — | — | — | — | — | [su_basic_skill](../assets/su_basic_skill.png) |
| [sm_bash](../skills.js#L301) | Bash | Auto | 5 | — | — | 8 | 2 | 0 | [sm_bash](../assets/sm_bash.png) |
| [sm_magnum](../skills.js#L306) | Magnum Break | Auto | 5 | Fuego | sm_bash 1 | 14 | 4 | 0 | [sm_magnum](../assets/sm_magnum.png) |
| [mg_lightningbolt](../skills.js#L432) | Lightning Bolt | Auto | 5 | Viento | — | 9 → 17 | 3 | 0.9 → 1.46 | [mg_lightningbolt](../assets/mg_lightningbolt.png) |
| [tf_double](../skills.js#L218) | Double Attack | Pasiva | 5 | — | — | — | — | — | [tf_double](../assets/tf_double.png) |
| [tf_invenom](../skills.js#L219) | Envenom | Auto | 5 | Veneno | — | 7 | 5 | 0 | [tf_invenom](../assets/tf_invenom.png) |
| [ac_double](../skills.js#L337) | Double Strafe | Auto | 5 | — | — | 6 → 10 | 2.8 | 0 | [ac_double](../assets/ac_double.png) |
| [ac_owl](../skills.js#L358) | Owl's Eye | Pasiva | 5 | — | — | — | — | — | [ac_owl](../assets/ac_owl.png) |
| mc_revolution | Cart Revolution | Auto | 5 | — | — | 12 | 4.8 | 0 | [mc_cartrevolution](../assets/mc_cartrevolution.png) |
| mc_loud | Loud Exclamation | Auto | 3 | — | — | 9 | 15 | 0 | [mc_loud](../assets/mc_loud.png) |
| [mg_napalmbeat](../skills.js#L439) | Napalm Beat | Auto | 5 | Fantasma | — | 6 | 2.7 | 0.62 | [mg_napalmbeat](../assets/mg_napalmbeat.png) |
| [mg_safetywall](../skills.js#L447) | Safety Wall | Auto | 3 | — | mg_napalmbeat 1 | 14 | 11 | 0.35 | [mg_safetywall](../assets/mg_safetywall.png) |
| [tf_miss](../skills.js#L217) | Improve Dodge | Pasiva | 3 | — | — | — | — | — | [tf_miss](../assets/tf_miss.png) |
| [tf_steal](../skills.js#L222) | Steal | Pasiva | 3 | — | — | — | — | — | [tf_steal](../assets/tf_steal.png) |
| [tf_hiding](../skills.js#L223) | Hiding | Auto | 3 | — | — | 5 | 14 | 0 | [tf_hiding](../assets/tf_hiding.png) |
| [detox](../skills.js#L487) | Detoxify | Auto | 1 | — | — | 4 | 6 | 0 | [tf_detoxify](../assets/tf_detoxify.png) |
| [tf_pickstone](../skills.js#L267) | Recolector | Pasiva | 3 | — | — | — | — | — | [tf_pickstone](../assets/tf_pickstone.png) |
| [tf_throwstone](../skills.js#L214) | Throw Stone | Auto | 5 | Neutral | — | 2 | 2.7 | 0.2 | [tf_throwstone](../assets/tf_throwstone.png) |
| [ricochet](../skills.js#L265) | Rebote | Pasiva | 5 | — | tf_throwstone 1 | — | — | — | [tf_throwstone_on](../assets/tf_throwstone_on.png) |
| [sm_sword](../skills.js#L298) | Sword Mastery | Pasiva | 5 | — | — | — | — | — | [sm_sword](../assets/sm_sword.png) |
| [sm_provoke](../skills.js#L309) | Provoke | Auto | 3 | — | — | 5 | 10 | 0 | [sm_provoke](../assets/sm_provoke.png) |
| [sm_endure](../skills.js#L311) | Endure | Auto | 3 | — | sm_provoke 1 | 8 | 10 | 0 | [sm_endure](../assets/sm_endure.png) |
| [sm_fatalblow](../skills.js#L305) | Fatal Blow | Pasiva | 1 | — | sm_bash 2 | — | — | — | [sm_fatalblow](../assets/sm_fatalblow.png) |
| [sm_twohand](../skills.js#L299) | Two-Handed Sword Mastery | Pasiva | 3 | — | sm_sword 1 | — | — | — | [sm_twohand](../assets/sm_twohand.png) |
| sm_moving | Moving Guard | Pasiva | 3 | — | — | — | — | — | [cr_shrink](../assets/cr_shrink.png) |
| [ac_shower](../skills.js#L348) | Arrow Shower | Auto | 5 | — | ac_double 2 | 15 | 4 | 0.38 | [ac_shower](../assets/ac_shower.png) |
| [ac_vulture](../skills.js#L359) | Vulture's Eye | Pasiva | 3 | — | ac_owl 1 | — | — | — | [ac_vulture](../assets/ac_vulture.png) |
| [ac_concentration](../skills.js#L360) | Improve Concentration | Auto | 3 | — | ac_vulture 1 | 12 | 17 | 0.3 | [ac_concentration](../assets/ac_concentration.png) |
| [ac_chargearrow](../skills.js#L362) | Charge Arrow | Auto | 5 | — | — | 9 | 3 | 0.36 | [ac_chargearrow](../assets/ac_chargearrow.png) |
| [ac_makingarrow](../skills.js#L365) | Arrow Crafting | Pasiva | 4 | — | — | — | — | — | [ac_makingarrow](../assets/ac_makingarrow.png) |
| [ht_phantasmic](../skills.js#L366) | Phantasmic Arrow | Auto | 5 | — | — | 8 | 3.4 | 0.28 | [ht_phantasmic](../assets/ht_phantasmic.png) |
| ac_precise | Precise Shot | Auto | 3 | — | — | 7 | 2.8 | 0 | [ht_detecting](../assets/ht_detecting.png) |
| [mg_thunderstorm](../skills.js#L435) | Thunderstorm | Auto | 5 | Viento | mg_lightningbolt 2 | 16 → 24 | 6 | 1.05 | [mg_thunderstorm](../assets/mg_thunderstorm.png) |
| [mg_fireball](../skills.js#L414) | Fire Ball | Auto | 5 | Fuego | mg_firebolt 2 | 14 | 3 | 0.78 | [mg_fireball](../assets/mg_fireball.png) |
| [mg_energycoat](../skills.js#L449) | Energy Coat | Auto | 3 | — | — | 10 | 16 | 0.35 | [mg_energycoat](../assets/mg_energycoat.png) |
| mg_stone | Stone Curse | Auto | 3 | — | — | 10 | 5 | 0.85 | [mg_stonecurse](../assets/mg_stonecurse.png) |
| mg_earth | Earth Spike | Auto | 5 | Tierra | — | 6 | 2.6 | 0.82 → 1.22 | [wz_earthspike](../assets/wz_earthspike.png) |
| mc_cart | Change Cart | Pasiva | 1 | — | — | — | — | — | [mc_changecart](../assets/mc_changecart.png) |
| mc_mammonite | Mammonite | Auto | 5 | — | — | 6 | 2.6 | 0 | [mc_mammonite](../assets/mc_mammonite.png) |
| mc_mastery | Cart Mastery | Pasiva | 3 | — | — | — | — | — | [mc_pushcart](../assets/mc_pushcart.png) |
| mc_over | Overcharge | Pasiva | 3 | — | — | — | — | — | [mc_overcharge](../assets/mc_overcharge.png) |
| mc_discount | Discount | Pasiva | 3 | — | — | — | — | — | [mc_discount](../assets/mc_discount.png) |
| mc_appraisal | Item Appraisal | Pasiva | 3 | — | — | — | — | — | [mc_identify](../assets/mc_identify.png) |
| mc_ram | Cart Ram | Auto | 5 | — | — | 11 | 4 | 0 | [mc_cartrevolution_on](../assets/mc_cartrevolution_on.png) |
| mc_scavenge | Item Scavenger | Pasiva | 3 | — | — | — | — | — | [bs_greed](../assets/bs_greed.png) |
| al_protection | Divine Protection | Pasiva | 3 | — | — | — | — | — | [al_dp](../assets/al_dp.png) |
| al_bane | Demon Bane | Pasiva | 3 | — | — | — | — | — | [al_demonbane](../assets/al_demonbane.png) |
| al_pneuma | Pneuma | Auto | 3 | — | — | 9 | 15 | 0 | [al_pneuma](../assets/al_pneuma.png) |
| al_ruwach | Ruwach | Auto | 1 | Sagrado | — | 12 | 7 | 0.32 | [al_ruwach](../assets/al_ruwach.png) |
| al_angelus | Angelus | Auto | 3 | — | — | 9 | 15 | 0 | [al_angelus](../assets/al_angelus.png) |
| al_aqua | Aqua Benedicta | Auto | 3 | — | — | 9 | 15 | 0 | [al_holywater](../assets/al_holywater.png) |

### Expanded Super Novice (hyper)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [sanctuary](../skills.js#L277) | Sanctuary | Auto | 5 | Sagrado | — | 16 | 18 | 0.35 | [pr_sanctuary](../assets/pr_sanctuary.png) |
| [doubleBash](../skills.js#L282) | Double Bowling Bash | Auto | 5 | — | nv_basic 3 | 18 | 6 | 0.45 | [kn_onehand](../assets/kn_onehand.png) |
| [buster](../skills.js#L289) | Meteor Storm Buster | Auto | 5 | Fuego | mg_firebolt 1 | 22 | 8 | 1.15 | [wz_meteor](../assets/wz_meteor.png) |
| [nova](../skills.js#L293) | Jack Frost Nova | Auto | 5 | Agua | nv_basic 1 | 15 | 7 | 0.43 | [mg_frostdiver](../assets/mg_frostdiver.png) |
| nv_limit | Limit Break | Pasiva · firma | 1 | — | — | — | — | — | [all_full_throttle](../assets/all_full_throttle.png) |
| nv_harmony | Physical Harmony | Pasiva | 3 | — | — | — | — | — | [ab_duplelight](../assets/ab_duplelight.png) |
| nv_diversity | Elemental Diversity | Pasiva | 3 | — | — | — | — | — | [wl_tetravortex](../assets/wl_tetravortex.png) |
| nv_wisdom | Adventurer’s Wisdom | Pasiva | 3 | — | — | — | — | — | [sa_dragonology](../assets/sa_dragonology.png) |
| nv_jack | Jack of All Trades | Pasiva | 3 | — | — | — | — | — | [sa_abracadabra](../assets/sa_abracadabra.png) |

### Swordsman (sword)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [sm_bash](../skills.js#L301) | Bash | Auto · firma | 5 | — | — | 8 | 2 | 0 | [sm_bash](../assets/sm_bash.png) |
| [sm_sword](../skills.js#L298) | Sword Mastery | Pasiva | 5 | — | — | — | — | — | [sm_sword](../assets/sm_sword.png) |
| [sm_magnum](../skills.js#L306) | Magnum Break | Auto | 5 | Fuego | sm_bash 1 | 14 | 4 | 0 | [sm_magnum](../assets/sm_magnum.png) |
| [sm_provoke](../skills.js#L309) | Provoke | Auto | 3 | — | — | 5 | 10 | 0 | [sm_provoke](../assets/sm_provoke.png) |
| [sm_endure](../skills.js#L311) | Endure | Auto | 3 | — | sm_provoke 1 | 8 | 10 | 0 | [sm_endure](../assets/sm_endure.png) |
| [sm_fatalblow](../skills.js#L305) | Fatal Blow | Pasiva | 1 | — | sm_bash 2 | — | — | — | [sm_fatalblow](../assets/sm_fatalblow.png) |
| [sm_twohand](../skills.js#L299) | Two-Handed Sword Mastery | Pasiva | 3 | — | sm_sword 1 | — | — | — | [sm_twohand](../assets/sm_twohand.png) |
| [sm_recovery](../skills.js#L300) | Increase HP Recovery | Pasiva | 3 | — | — | — | — | — | [sm_recovery](../assets/sm_recovery.png) |
| sm_moving | Moving Guard | Pasiva | 3 | — | — | — | — | — | [cr_shrink](../assets/cr_shrink.png) |

### Lord Knight (lord)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [lk_aurablade](../skills.js#L500) | Aura Blade | Auto | 5 | — | — | 10 | 12 | 0 | [lk_aurablade](../assets/lk_aurablade.png) |
| [lk_concentration](../skills.js#L502) | Concentration | Auto | 3 | — | — | 10 | 12 | 0 | [lk_concentration](../assets/lk_concentration.png) |
| [lk_spiralpierce](../skills.js#L504) | Spiral Pierce | Auto · firma | 5 | — | kn_pierce 2 | 15 | 6 | 0.45 | [lk_spiralpierce](../assets/lk_spiralpierce.png) |
| [lk_headcrush](../skills.js#L508) | Head Crush | Auto | 5 | — | — | 9 | 5 | 0 | [lk_headcrush](../assets/lk_headcrush.png) |
| [lk_jointbeat](../skills.js#L515) | Joint Beat | Auto | 3 | — | — | 8 | 5 | 0 | [lk_jointbeat](../assets/lk_jointbeat.png) |
| [lk_berserk](../skills.js#L518) | Berserk | Manual | 1 | — | — | ()=>Math.ceil(hero.maxSp*.2) | 35 | 0 | [lk_berserk](../assets/lk_berserk.png) |
| lk_parry | Sword Parry | Pasiva | 3 | — | — | — | — | — | [lk_parrying](../assets/lk_parrying.png) |

### Sniper (sniper)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [sn_sight](../skills.js#L525) | True Sight | Auto | 5 | — | — | 12 | 14 | 0 | [sn_sight](../assets/sn_sight.png) |
| [sn_falconassault](../skills.js#L527) | Falcon Assault | Auto · firma | 5 | — | ht_blitzbeat 2 | 14 | 6 | 0.38 | [sn_falconassault](../assets/sn_falconassault.png) |
| [sn_sharpshooting](../skills.js#L533) | Sharp Shooting | Auto | 5 | — | — | 12 | 5 | 0.52 | [sn_sharpshooting](../assets/sn_sharpshooting.png) |
| [sn_windwalk](../skills.js#L542) | Wind Walk | Auto | 3 | — | — | 8 | 14 | 0 | [sn_windwalk](../assets/sn_windwalk.png) |
| sn_focus | Focused Aim | Pasiva | 3 | — | — | — | — | — | [ra_fearbreeze](../assets/ra_fearbreeze.png) |
| sn_detonate | Trap Detonation | Auto | 3 | — | — | 5 | 6 | 0 | [ht_blastmine](../assets/ht_blastmine.png) |

### High Wizard (high)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [hw_magicpower](../skills.js#L544) | Amplify Magic Power | Auto · firma | 5 | — | — | 10 | 8 | 0 | [hw_magicpower](../assets/hw_magicpower.png) |
| [hw_napalmvulcan](../skills.js#L546) | Napalm Vulcan | Auto | 5 | Fantasma | mg_napalmbeat 2 | 13 | 5 | 0.62 | [hw_napalmvulcan](../assets/hw_napalmvulcan.png) |
| [hw_gravitation](../skills.js#L549) | Gravitation Field | Auto | 5 | Neutral | wz_quagmire 1 | 20 | 10 | 1.12 | [hw_gravitation](../assets/hw_gravitation.png) |
| [hw_ganbantein](../skills.js#L554) | Ganbantein | Auto | 1 | — | — | 12 | 15 | 0 | [hw_ganbantein](../assets/hw_ganbantein.png) |
| hw_mastery | Elemental Mastery | Pasiva | 3 | — | — | — | — | — | [wl_recognizedspell](../assets/wl_recognizedspell.png) |
| hw_after | Arcane Aftershock | Pasiva | 3 | — | — | — | — | — | [wl_release](../assets/wl_release.png) |

### Knight (knight)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [kn_bowlingbash](../skills.js#L313) | Bowling Bash | Auto · firma | 5 | — | — | 15 | 5 | 0.48 | [kn_bowlingbash](../assets/kn_bowlingbash.png) |
| [kn_pierce](../skills.js#L322) | Pierce | Auto | 5 | — | — | 7 | 2.8 | 0 | [kn_pierce](../assets/kn_pierce.png) |
| [kn_brandishspear](../skills.js#L326) | Brandish Spear | Auto | 5 | — | kn_pierce 1 | 13 | 4 | 0.6 | [kn_brandishspear](../assets/kn_brandishspear.png) |
| [kn_autocounter](../skills.js#L317) | Auto Counter | Auto | 3 | — | sm_endure 1 | 6 | 6 | 0 | [kn_autocounter](../assets/kn_autocounter.png) |
| [kn_twohandquicken](../skills.js#L319) | Two-Hand Quicken | Auto | 5 | — | sm_twohand 1 | 12 | 14 | 0.2 | [kn_twohandquicken](../assets/kn_twohandquicken.png) |
| [kn_spearmastery](../skills.js#L490) | Spear Mastery | Pasiva | 3 | — | kn_pierce 1 | — | — | — | [kn_spearmastery](../assets/kn_spearmastery.png) |
| [kn_spearboomerang](../skills.js#L491) | Spear Boomerang | Auto | 4 | — | kn_pierce 1 | 9 | 3.8 | 0.3 | [kn_spearboomerang](../assets/kn_spearboomerang.png) |
| kn_charge | Charge Attack | Auto | 3 | — | — | 12 | 4.5 | 0 | [kn_chargeatk](../assets/kn_chargeatk.png) |

### Archer (archer)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [ac_double](../skills.js#L337) | Double Strafe | Auto · firma | 5 | — | — | 6 → 10 | 2.8 | 0 | [ac_double](../assets/ac_double.png) |
| [ac_owl](../skills.js#L358) | Owl's Eye | Pasiva | 5 | — | — | — | — | — | [ac_owl](../assets/ac_owl.png) |
| [ac_shower](../skills.js#L348) | Arrow Shower | Auto | 5 | — | ac_double 2 | 15 | 4 | 0.38 | [ac_shower](../assets/ac_shower.png) |
| [ac_vulture](../skills.js#L359) | Vulture's Eye | Pasiva | 3 | — | ac_owl 1 | — | — | — | [ac_vulture](../assets/ac_vulture.png) |
| [ac_concentration](../skills.js#L360) | Improve Concentration | Auto | 3 | — | ac_vulture 1 | 12 | 17 | 0.3 | [ac_concentration](../assets/ac_concentration.png) |
| [ac_chargearrow](../skills.js#L362) | Charge Arrow | Auto | 5 | — | — | 9 | 3 | 0.36 | [ac_chargearrow](../assets/ac_chargearrow.png) |
| [ac_makingarrow](../skills.js#L365) | Arrow Crafting | Pasiva | 4 | — | — | — | — | — | [ac_makingarrow](../assets/ac_makingarrow.png) |
| [ht_phantasmic](../skills.js#L366) | Phantasmic Arrow | Auto | 5 | — | — | 8 | 3.4 | 0.28 | [ht_phantasmic](../assets/ht_phantasmic.png) |
| ac_precise | Precise Shot | Auto | 3 | — | — | 7 | 2.8 | 0 | [ht_detecting](../assets/ht_detecting.png) |

### Hunter (hunter)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [ht_falcon](../skills.js#L377) | Falconry Mastery | Pasiva · firma | 1 | — | — | — | — | — | [ht_falcon](../assets/ht_falcon.png) |
| [ht_blitzbeat](../skills.js#L390) | Blitz Beat | Auto | 5 | — | ht_falcon 1 | 8 → 16 | 3.8 | 0.45 | [ht_blitzbeat](../assets/ht_blitzbeat.png) |
| [ht_steelcrow](../skills.js#L378) | Steel Crow | Pasiva | 5 | — | ht_blitzbeat 1 | — | — | — | [ht_steelcrow](../assets/ht_steelcrow.png) |
| [ht_landmine](../skills.js#L392) | Land Mine | Auto | 5 | Tierra | — | 9 | 4 | 0.18 | [ht_landmine](../assets/ht_landmine.png) |
| [ht_claymoretrap](../skills.js#L401) | Claymore Trap | Auto | 5 | Fuego | ht_landmine 1 | 16 | 6 | 0.24 | [ht_claymoretrap](../assets/ht_claymoretrap.png) |
| [ht_anklesnare](../skills.js#L395) | Ankle Snare | Auto | 3 | — | — | 6 | 5 | 0.1 | [ht_anklesnare](../assets/ht_anklesnare.png) |
| [ht_freezingtrap](../skills.js#L397) | Freezing Trap | Auto | 3 | Agua | ht_anklesnare 1 | 11 | 6 | 0.15 | [ht_freezingtrap](../assets/ht_freezingtrap.png) |
| ht_expert | Trap Expertise | Pasiva | 3 | — | — | — | — | — | [ht_power](../assets/ht_power.png) |

### Bard (bard)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [ba_musicalstrike](../skills.js#L590) | Musical Strike | Auto · firma | 5 | — | — | 8 | 3.6 | 0.18 | [ba_musicalstrike](../assets/ba_musicalstrike.png) |
| [ba_musicallesson](../skills.js#L593) | Music Lessons | Pasiva | 5 | — | — | — | — | — | [ba_musicallesson](../assets/ba_musicallesson.png) |
| [ba_dissonance](../skills.js#L594) | Dissonance | Auto | 4 | — | — | 13 | 7 | 0.25 | [ba_dissonance](../assets/ba_dissonance.png) |
| [ba_frostjoke](../skills.js#L597) | Frost Joke | Auto | 3 | — | — | 11 | 8 | 0.2 | [ba_frostjoke](../assets/ba_frostjoke.png) |
| [ba_poembragi](../skills.js#L599) | Poem of Bragi | Aura · SP por periodo | 3 | — | — | 3 | 3 | — | [ba_poembragi](../assets/ba_poembragi.png) |
| [ba_appleidun](../skills.js#L600) | Apple of Idun | Aura · SP por periodo | 3 | — | — | 3 | 3 | — | [ba_appleidun](../assets/ba_appleidun.png) |
| [ba_assassincross](../skills.js#L601) | Assassin Cross of Sunset | Aura · SP por periodo | 3 | — | ba_musicallesson 1 | 3 | 3 | — | [ba_assassincross](../assets/ba_assassincross.png) |
| ba_rhythm | Rhythm | Pasiva | 3 | — | — | — | — | — | [ba_whistle](../assets/ba_whistle.png) |

### Dancer (dancer)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [dc_throwarrow](../skills.js#L603) | Throw Arrow | Auto · firma | 5 | — | — | 7 | 3 | 0.12 | [dc_throwarrow](../assets/dc_throwarrow.png) |
| [dc_fortunekiss](../skills.js#L612) | Fortune's Kiss | Aura · SP por periodo | 4 | — | — | 3 | 3 | — | [dc_fortunekiss](../assets/dc_fortunekiss.png) |
| [dc_dancinglesson](../skills.js#L606) | Dance Lessons | Pasiva | 5 | — | — | — | — | — | [dc_dancinglesson](../assets/dc_dancinglesson.png) |
| [dc_uglydance](../skills.js#L607) | Ugly Dance | Auto | 4 | — | — | 12 | 6.8 | 0.12 | [dc_uglydance](../assets/dc_uglydance.png) |
| [dc_dontforgetme](../skills.js#L610) | Don't Forget Me | Auto | 3 | — | — | 10 | 7 | 0.15 | [dc_dontforgetme](../assets/dc_dontforgetme.png) |
| [dc_serviceforyou](../skills.js#L613) | Service for You | Aura · SP por periodo | 3 | — | dc_dancinglesson 1 | 3 | 3 | — | [dc_serviceforyou](../assets/dc_serviceforyou.png) |
| [dc_humming](../skills.js#L614) | Humming | Aura · SP por periodo | 3 | — | — | 2 | 3 | — | [dc_humming](../assets/dc_humming.png) |
| [dc_scream](../skills.js#L615) | Scream | Auto | 3 | — | — | 12 | 8 | 0 | [dc_scream](../assets/dc_scream.png) |
| dc_momentum | Dance Momentum | Pasiva | 3 | — | — | — | — | — | [dc_winkcharm](../assets/dc_winkcharm.png) |

### Clown (clown)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [cg_arrowvulcan](../skills.js#L618) | Arrow Vulcan | Auto · firma | 5 | — | — | 18 | 7 | 0.46 | [cg_arrowvulcan](../assets/cg_arrowvulcan.png) |
| [bd_encore](../skills.js#L622) | Encore | Pasiva | 3 | — | — | — | — | — | [bd_encore](../assets/bd_encore.png) |
| [bd_drumbattlefield](../skills.js#L623) | Drum on the Battlefield | Aura · SP por periodo | 3 | — | — | 4 | 3 | — | [bd_drumbattlefield](../assets/bd_drumbattlefield.png) |
| [bd_lullaby](../skills.js#L624) | Lullaby | Auto | 3 | — | — | 14 | 8 | 0.28 | [bd_lullaby](../assets/bd_lullaby.png) |
| cg_resonance | Resonance | Auto | 5 | — | — | 12 | 4.8 | 0 | [wm_reverberation](../assets/wm_reverberation.png) |
| cg_focus | Harmonic Focus | Pasiva | 3 | — | — | — | — | — | [wm_lesson](../assets/wm_lesson.png) |

### Gypsy (gypsy)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [cg_arrowvulcan](../skills.js#L618) | Arrow Vulcan | Auto · firma | 5 | — | — | 18 | 7 | 0.46 | [cg_arrowvulcan](../assets/cg_arrowvulcan.png) |
| [cg_tarotcard](../skills.js#L632) | Tarot Card of Fate | Auto | 4 | — | — | 14 | 6 | 0.24 | [cg_tarotcard](../assets/cg_tarotcard.png) |
| [cg_moonlit](../skills.js#L635) | Moonlit Water Mill | Auto | 3 | — | — | 13 | 6.5 | 0 | [cg_moonlit](../assets/cg_moonlit.png) |
| [cg_hermode](../skills.js#L638) | Hermode's Rod | Aura · SP por periodo | 3 | — | — | 4 | 3 | — | [cg_hermode](../assets/cg_hermode.png) |
| [bd_encore](../skills.js#L622) | Encore | Pasiva | 3 | — | — | — | — | — | [bd_encore](../assets/bd_encore.png) |
| gy_finale | Grand Finale | Auto | 5 | — | — | 12 | 4.8 | 0 | [wm_great_echo](../assets/wm_great_echo.png) |
| gy_step | Elegant Step | Pasiva | 3 | — | — | — | — | — | [wm_dance_with_wug](../assets/wm_dance_with_wug.png) |

### Mage (mage)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [mg_firebolt](../skills.js#L407) | Fire Bolt | Auto | 5 | Fuego | — | 9 → 17 | 2.8 | 0.9 → 1.46 | [mg_firebolt](../assets/mg_firebolt.png) |
| [mg_coldbolt](../skills.js#L429) | Cold Bolt | Auto | 5 | Agua | — | 9 → 17 | 2.9 | 0.9 → 1.46 | [mg_coldbolt](../assets/mg_coldbolt.png) |
| [mg_lightningbolt](../skills.js#L432) | Lightning Bolt | Auto | 5 | Viento | — | 9 → 17 | 3 | 0.9 → 1.46 | [mg_lightningbolt](../assets/mg_lightningbolt.png) |
| [mg_thunderstorm](../skills.js#L435) | Thunderstorm | Auto | 5 | Viento | mg_lightningbolt 2 | 16 → 24 | 6 | 1.05 | [mg_thunderstorm](../assets/mg_thunderstorm.png) |
| [mg_fireball](../skills.js#L414) | Fire Ball | Auto | 5 | Fuego | mg_firebolt 2 | 14 | 3 | 0.78 | [mg_fireball](../assets/mg_fireball.png) |
| [mg_napalmbeat](../skills.js#L439) | Napalm Beat | Auto · firma | 5 | Fantasma | — | 6 | 2.7 | 0.62 | [mg_napalmbeat](../assets/mg_napalmbeat.png) |
| [mg_srecovery](../skills.js#L406) | Increase SP Recovery | Pasiva | 5 | — | — | — | — | — | [mg_srecovery](../assets/mg_srecovery.png) |
| [mg_energycoat](../skills.js#L449) | Energy Coat | Auto | 3 | — | — | 10 | 16 | 0.35 | [mg_energycoat](../assets/mg_energycoat.png) |
| mg_stone | Stone Curse | Auto | 3 | — | — | 10 | 5 | 0.85 | [mg_stonecurse](../assets/mg_stonecurse.png) |
| mg_earth | Earth Spike | Auto | 5 | Tierra | — | 6 | 2.6 | 0.82 → 1.22 | [wz_earthspike](../assets/wz_earthspike.png) |

### Sage (sage)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [sa_autospell](../skills.js#L559) | Auto Spell | Pasiva · firma | 5 | — | — | — | — | — | [sa_autospell](../assets/sa_autospell.png) |
| [sa_freecast](../skills.js#L560) | Free Cast | Pasiva | 3 | — | — | — | — | — | [sa_freecast](../assets/sa_freecast.png) |
| [sa_magicrod](../skills.js#L561) | Magic Rod | Pasiva | 3 | — | — | — | — | — | [sa_magicrod](../assets/sa_magicrod.png) |
| [sa_spellbreaker](../skills.js#L562) | Spell Breaker | Auto | 3 | Neutral | sa_magicrod 1 | 4 | 4 | 0 | [sa_spellbreaker](../assets/sa_spellbreaker.png) |
| [sa_volcano](../skills.js#L566) | Volcano | Auto | 5 | Fuego | mg_firebolt 2 | 18 | 7 | 0.68 | [sa_volcano](../assets/sa_volcano.png) |
| [sa_deluge](../skills.js#L569) | Deluge | Auto | 5 | Agua | mg_coldbolt 1 | 15 | 7 | 0.61 | [sa_deluge](../assets/sa_deluge.png) |
| [sa_violentgale](../skills.js#L572) | Violent Gale | Auto | 5 | Viento | mg_lightningbolt 1 | 16 | 7 | 0.49 | [sa_violentgale](../assets/sa_violentgale.png) |
| sa_study | Elemental Study | Pasiva | 3 | — | — | — | — | — | [sa_advancedbook](../assets/sa_advancedbook.png) |

### Professor (professor)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [pf_doublecasting](../skills.js#L575) | Double Casting | Pasiva · firma | 5 | — | — | — | — | — | [pf_doublecasting](../assets/pf_doublecasting.png) |
| [pf_memorize](../skills.js#L576) | Memorize | Pasiva | 3 | — | sa_freecast 1 | — | — | — | [pf_memorize](../assets/pf_memorize.png) |
| [pf_fogwall](../skills.js#L577) | Wall of Fog | Auto | 3 | — | — | 18 | 12 | 0.44 | [pf_fogwall](../assets/pf_fogwall.png) |
| [pf_spiderweb](../skills.js#L579) | Spider Web | Auto | 3 | — | — | 12 | 6 | 0.2 | [pf_spiderweb](../assets/pf_spiderweb.png) |
| pf_fusion | Elemental Fusion | Pasiva | 5 | — | — | — | — | — | [sa_createcon](../assets/sa_createcon.png) |
| pf_exchange | Soul Exchange | Auto | 3 | — | — | 0 | 10 | 0 | [pf_soulchange](../assets/pf_soulchange.png) |
| pf_echo | Elemental Echo | Pasiva | 3 | — | — | — | — | — | [wl_soulexpansion](../assets/wl_soulexpansion.png) |

### Wizard (wizard)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [wz_jupitel](../skills.js#L474) | Jupitel Thunder | Auto · firma | 5 | Viento | — | 10 → 14 | 4 | 0.8 | [wz_jupitel](../assets/wz_jupitel.png) |
| [wz_vermilion](../skills.js#L480) | Lord of Vermilion | Auto | 5 | Viento | wz_jupitel 2, mg_thunderstorm 1 | 22 | 7 | 1.24 | [wz_vermilion](../assets/wz_vermilion.png) |
| [wz_stormgust](../skills.js#L456) | Storm Gust | Auto | 5 | Agua | mg_coldbolt 2 | 18 → 26 | 8 | 1.35 | [wz_stormgust](../assets/wz_stormgust.png) |
| [wz_meteorstorm](../skills.js#L477) | Meteor Storm | Auto | 5 | Fuego | mg_fireball 1 | 24 | 7 | 1.4 | [wz_meteorstorm](../assets/wz_meteorstorm.png) |
| [wz_quagmire](../skills.js#L484) | Quagmire | Auto | 3 | — | — | 10 | 8 | 0.55 | [wz_quagmire](../assets/wz_quagmire.png) |
| [mg_firewall](../skills.js#L425) | Fire Wall | Auto | 5 | Fuego | mg_fireball 1 | 17 | 6 | 0.62 | [mg_firewall](../assets/mg_firewall.png) |
| [mg_safetywall](../skills.js#L447) | Safety Wall | Auto | 3 | — | mg_napalmbeat 1 | 14 | 11 | 0.35 | [mg_safetywall](../assets/mg_safetywall.png) |
| wz_drive | Heaven’s Drive | Auto | 5 | Tierra | — | 18 | 7 | 0.98 | [wz_heavendrive](../assets/wz_heavendrive.png) |

### Crusader (crusader)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cr_holycross | Holy Cross | Auto · firma | 5 | Sagrado | — | 6 | 2.6 | 0 | [cr_holycross](../assets/cr_holycross.png) |
| cr_grandcross | Grand Cross | Auto | 5 | Sagrado | — | 12 | 4.8 | 3 | [cr_grandcross](../assets/cr_grandcross.png) |
| cr_charge | Shield Charge | Auto | 3 | — | — | 12 | 4.5 | 0 | [cr_shieldcharge](../assets/cr_shieldcharge.png) |
| cr_boomerang | Shield Boomerang | Auto | 5 | — | — | 10 | 4 | 0 | [cr_shieldboomerang](../assets/cr_shieldboomerang.png) |
| cr_guard | Auto Guard | Pasiva | 3 | — | — | — | — | — | [cr_autoguard](../assets/cr_autoguard.png) |
| cr_reflect | Reflect Shield | Pasiva | 3 | — | cr_guard 1 | — | — | — | [cr_reflectshield](../assets/cr_reflectshield.png) |
| cr_faith | Faith | Pasiva | 3 | — | — | — | — | — | [cr_trust](../assets/cr_trust.png) |
| cr_defender | Defender | Pasiva | 3 | — | — | — | — | — | [cr_defender](../assets/cr_defender.png) |
| cr_providence | Providence | Pasiva | 3 | — | — | — | — | — | [cr_providence](../assets/cr_providence.png) |

### Paladin (paladin)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| pa_retribution | Divine Retribution | Pasiva · firma | 1 | — | — | — | — | — | [lg_shieldpress](../assets/lg_shieldpress.png) |
| pa_chain | Shield Chain | Auto | 5 | — | — | 14 | 5 | 0 | [pa_shieldchain](../assets/pa_shieldchain.png) |
| pa_martyr | Martyr’s Reckoning | Auto | 5 | — | — | 6 | 2.6 | 0 | [pa_sacrifice](../assets/pa_sacrifice.png) |
| pa_gospel | Gospel | Aura · SP por periodo | 3 | — | — | 3 | 3 | — | [pa_gospel](../assets/pa_gospel.png) |
| pa_providence | Providence Mastery | Pasiva | 3 | — | — | — | — | — | [ab_praefatio](../assets/ab_praefatio.png) |
| pa_barrier | Shield Sacrifice | Auto | 3 | — | — | 12 | 13 | 0 | [lg_prestige](../assets/lg_prestige.png) |
| pa_judge | Holy Judgment | Auto | 5 | Sagrado | — | 15 | 6 | 0.62 | [pa_pressure](../assets/pa_pressure.png) |

### Rogue (rogue)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| rg_backstab | Back Stab | Auto | 5 | — | — | 14 | 5 | 0 | [rg_backstap](../assets/rg_backstap.png) |
| rg_raid | Raid | Auto | 5 | — | — | 12 | 4.8 | 0 | [rg_raid](../assets/rg_raid.png) |
| rg_intimidate | Intimidate | Manual · firma | 3 | — | — | 7 | 12 | 0 | [rg_intimidate](../assets/rg_intimidate.png) |
| rg_weapon | Strip Weapon | Auto | 3 | — | — | 6 | 4.6 | 0 | [rg_stripweapon](../assets/rg_stripweapon.png) |
| rg_armor | Strip Armor | Auto | 3 | — | — | 6 | 4.6 | 0 | [rg_striparmor](../assets/rg_striparmor.png) |
| rg_snatch | Snatcher | Pasiva | 3 | — | — | — | — | — | [rg_snatcher](../assets/rg_snatcher.png) |
| rg_tunnel | Tunnel Drive | Pasiva | 3 | — | — | — | — | — | [rg_tunneldrive](../assets/rg_tunneldrive.png) |
| rg_copy | Plagiarism | Pasiva | 1 | — | — | — | — | — | [rg_plagiarism](../assets/rg_plagiarism.png) |

### Stalker (stalker)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| st_preserve | Preserve | Pasiva · firma | 1 | — | — | — | — | — | [st_preserve](../assets/st_preserve.png) |
| st_strip | Full Strip | Auto | 5 | — | — | 6 | 5.2 | 0 | [st_fullstrip](../assets/st_fullstrip.png) |
| st_chase | Chase Walk | Auto | 3 | — | — | 9 | 15 | 0 | [st_chasewalk](../assets/st_chasewalk.png) |
| st_shadow | Shadow Strike | Auto | 5 | — | — | 14 | 5 | 0 | [sc_fatalmenace](../assets/sc_fatalmenace.png) |
| st_opportunist | Opportunist | Pasiva | 3 | — | — | — | — | — | [sc_weakness](../assets/sc_weakness.png) |
| st_reversal | Shadow Reversal | Pasiva | 3 | — | — | — | — | — | [st_rejectsword](../assets/st_rejectsword.png) |

### Merchant (merchant)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| mc_cart | Change Cart | Pasiva · firma | 1 | — | — | — | — | — | [mc_changecart](../assets/mc_changecart.png) |
| mc_mammonite | Mammonite | Auto | 5 | — | — | 6 | 2.6 | 0 | [mc_mammonite](../assets/mc_mammonite.png) |
| mc_revolution | Cart Revolution | Auto | 5 | — | — | 12 | 4.8 | 0 | [mc_cartrevolution](../assets/mc_cartrevolution.png) |
| mc_mastery | Cart Mastery | Pasiva | 3 | — | — | — | — | — | [mc_pushcart](../assets/mc_pushcart.png) |
| mc_loud | Loud Exclamation | Auto | 3 | — | — | 9 | 15 | 0 | [mc_loud](../assets/mc_loud.png) |
| mc_over | Overcharge | Pasiva | 3 | — | — | — | — | — | [mc_overcharge](../assets/mc_overcharge.png) |
| mc_discount | Discount | Pasiva | 3 | — | — | — | — | — | [mc_discount](../assets/mc_discount.png) |
| mc_appraisal | Item Appraisal | Pasiva | 3 | — | — | — | — | — | [mc_identify](../assets/mc_identify.png) |
| mc_ram | Cart Ram | Auto | 5 | — | — | 11 | 4 | 0 | [mc_cartrevolution_on](../assets/mc_cartrevolution_on.png) |
| mc_scavenge | Item Scavenger | Pasiva | 3 | — | — | — | — | — | [bs_greed](../assets/bs_greed.png) |

### Blacksmith (blacksmith)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| bs_hammerfall | Hammer Fall | Auto · firma | 5 | — | — | 11 | 5 | 0 | [bs_hammerfall](../assets/bs_hammerfall.png) |
| bs_adrenaline | Adrenaline Rush | Auto | 5 | — | — | 9 | 15 | 0 | [bs_adrenaline](../assets/bs_adrenaline.png) |
| bs_perfection | Weapon Perfection | Pasiva | 3 | — | — | — | — | — | [bs_weaponperfect](../assets/bs_weaponperfect.png) |
| bs_thrust | Power Thrust | Auto | 3 | — | — | 9 | 15 | 0 | [bs_overthrust](../assets/bs_overthrust.png) |
| bs_maximize | Maximize Power | Pasiva | 3 | — | — | — | — | — | [bs_maximize](../assets/bs_maximize.png) |
| bs_research | Weapon Research | Pasiva | 5 | — | — | — | — | — | [bs_weaponresearch](../assets/bs_weaponresearch.png) |
| bs_temper | Skin Tempering | Pasiva | 3 | — | — | — | — | — | [bs_skintemper](../assets/bs_skintemper.png) |
| bs_weapon | Weapon Temper | Auto | 3 | — | — | 9 | 15 | 0 | [bs_hiltbinding](../assets/bs_hiltbinding.png) |

### Whitesmith (whitesmith)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ws_momentum | Forge Momentum | Pasiva · firma | 1 | — | — | — | — | — | [ws_weaponrefine](../assets/ws_weaponrefine.png) |
| ws_termination | Cart Termination | Auto | 5 | — | — | 14 | 5 | 0 | [ws_carttermination](../assets/ws_carttermination.png) |
| ws_boost | Cart Boost | Auto | 3 | — | — | 9 | 15 | 0 | [ws_cartboost](../assets/ws_cartboost.png) |
| ws_thrust | Over Thrust Max | Auto | 5 | — | — | 9 | 15 | 0 | [ws_overthrustmax](../assets/ws_overthrustmax.png) |
| ws_melt | Meltdown | Auto | 3 | — | — | 6 | 4.8 | 0 | [ws_meltdown](../assets/ws_meltdown.png) |
| ws_shock | Hammer Shock | Auto | 5 | — | — | 12 | 4.5 | 0.23 | [sr_earthshaker](../assets/sr_earthshaker.png) |
| ws_guard | Tempered Guard | Pasiva | 3 | — | — | — | — | — | [am_cp_armor](../assets/am_cp_armor.png) |

### Alchemist (alchemist)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| am_call | Call Homunculus | Pasiva · firma | 1 | — | — | — | — | — | [am_callhomun](../assets/am_callhomun.png) |
| am_acid | Acid Terror | Auto | 5 | — | — | 7 | 2.8 | 0 | [am_acidterror](../assets/am_acidterror.png) |
| am_demo | Demonstration | Auto | 5 | Fuego | — | 16 | 8 | 0.68 | [am_demonstration](../assets/am_demonstration.png) |
| am_potion | Potion Pitcher | Auto | 5 | — | — | 9 | 7 | 0 | [am_potionpitcher](../assets/am_potionpitcher.png) |
| am_plant | Bio Cannibalize | Auto | 3 | — | — | 12 | 6 | 0.52 | [am_cannibalize](../assets/am_cannibalize.png) |
| am_mine | Sphere Mine | Auto | 3 | — | — | 12 | 6 | 0 | [am_spheremine](../assets/am_spheremine.png) |
| am_learning | Learning Potion | Pasiva | 3 | — | — | — | — | — | [am_learningpotion](../assets/am_learningpotion.png) |
| am_training | Homunculus Training | Pasiva | 5 | — | — | — | — | — | [am_drillmaster](../assets/am_drillmaster.png) |
| am_mix | Catalyst Mixing | Pasiva | 3 | — | — | — | — | — | [am_pharmacy](../assets/am_pharmacy.png) |

### Creator (creator)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cr_acid | Acid Demonstration | Auto · firma | 5 | — | — | 14 | 5 | 0.46 | [cr_aciddemonstration](../assets/cr_aciddemonstration.png) |
| cr_slim | Slim Potion Pitcher | Auto | 3 | — | — | 13 | 9 | 0 | [cr_slimpitcher](../assets/cr_slimpitcher.png) |
| cr_protection | Full Chemical Protection | Pasiva | 3 | — | — | — | — | — | [cr_fullprotection](../assets/cr_fullprotection.png) |
| cr_mastery | Homunculus Mastery | Pasiva | 5 | — | — | — | — | — | [am_biotechnology](../assets/am_biotechnology.png) |
| cr_reaction | Chemical Reaction | Pasiva | 3 | — | — | — | — | — | [gn_fire_expansion](../assets/gn_fire_expansion.png) |
| cr_cultivation | Advanced Cultivation | Pasiva | 3 | — | — | — | — | — | [cr_cultivation](../assets/cr_cultivation.png) |
| cr_burst | Acid Burst | Auto | 5 | — | — | 18 | 7 | 0.74 | [gn_spore_explosion](../assets/gn_spore_explosion.png) |

### Acolyte (acolyte)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [al_heal](../skills.js#L271) | Heal | Auto | 5 | — | — | 8 → 12 | 7 | 0.4 | [al_heal](../assets/al_heal.png) |
| [al_holylight](../skills.js#L268) | Holy Light | Auto · firma | 5 | Sagrado | — | 10 | 4.7 | 0.58 | [al_holylight](../assets/al_holylight.png) |
| [al_blessing](../skills.js#L273) | Blessing | Auto | 3 | — | — | 10 | 19 | 0.25 | [al_blessing](../assets/al_blessing.png) |
| [al_incagi](../skills.js#L275) | Increase AGI | Auto | 3 | — | — | 8 | 16 | 0.2 | [al_incagi](../assets/al_incagi.png) |
| al_protection | Divine Protection | Pasiva | 3 | — | — | — | — | — | [al_dp](../assets/al_dp.png) |
| al_bane | Demon Bane | Pasiva | 3 | — | — | — | — | — | [al_demonbane](../assets/al_demonbane.png) |
| al_pneuma | Pneuma | Auto | 3 | — | — | 9 | 15 | 0 | [al_pneuma](../assets/al_pneuma.png) |
| al_ruwach | Ruwach | Auto | 1 | Sagrado | — | 12 | 7 | 0.32 | [al_ruwach](../assets/al_ruwach.png) |
| al_angelus | Angelus | Auto | 3 | — | — | 9 | 15 | 0 | [al_angelus](../assets/al_angelus.png) |
| al_aqua | Aqua Benedicta | Auto | 3 | — | — | 9 | 15 | 0 | [al_holywater](../assets/al_holywater.png) |

### Priest (priest)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| pr_magnus | Magnus Exorcismus | Auto · firma | 5 | Sagrado | — | 16 | 8 | 1.06 | [pr_magnus](../assets/pr_magnus.png) |
| [sanctuary](../skills.js#L277) | Sanctuary | Auto | 5 | Sagrado | — | 16 | 18 | 0.35 | [pr_sanctuary](../assets/pr_sanctuary.png) |
| pr_turn | Turn Undead | Auto | 3 | Sagrado | — | 14 | 5 | 0.55 | [pr_turnundead](../assets/pr_turnundead.png) |
| pr_kyrie | Kyrie Eleison | Auto | 3 | — | — | 12 | 14 | 0 | [pr_kyrie](../assets/pr_kyrie.png) |
| pr_magnificat | Magnificat | Auto | 3 | — | — | 9 | 15 | 0 | [pr_magnificat](../assets/pr_magnificat.png) |
| pr_gloria | Gloria | Auto | 3 | — | — | 9 | 15 | 0 | [pr_gloria](../assets/pr_gloria.png) |
| pr_lex | Lex Aeterna | Auto | 3 | Sagrado | — | 7 | 5 | 0.28 | [pr_lexaeterna](../assets/pr_lexaeterna.png) |
| pr_manus | Impositio Manus | Auto | 3 | — | — | 9 | 15 | 0 | [pr_impositio](../assets/pr_impositio.png) |
| pr_aspersio | Aspersio | Auto | 3 | — | — | 9 | 15 | 0 | [pr_aspersio](../assets/pr_aspersio.png) |

### High Priest (highpriest)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| hp_overflow | Divine Overflow | Pasiva · firma | 1 | — | — | — | — | — | [ab_highnessheal](../assets/ab_highnessheal.png) |
| hp_assumptio | Assumptio | Auto | 5 | — | — | 9 | 15 | 0 | [hp_assumptio](../assets/hp_assumptio.png) |
| hp_meditation | Meditation | Pasiva | 5 | — | — | — | — | — | [hp_meditatio](../assets/hp_meditatio.png) |
| hp_basilica | Basilica | Auto | 3 | — | — | 9 | 15 | 0 | [hp_basilica](../assets/hp_basilica.png) |
| hp_purity | Spiritual Purification | Auto | 5 | Sagrado | — | 12 | 4.8 | 0.49 | [ab_clearance](../assets/ab_clearance.png) |
| hp_exorcist | Exorcist Mastery | Pasiva | 3 | — | — | — | — | — | [al_crucis](../assets/al_crucis.png) |
| hp_renew | Holy Renewal | Pasiva | 3 | — | — | — | — | — | [ab_renovatio](../assets/ab_renovatio.png) |

### Monk (monk)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| mo_spheres | Summon Spirit Sphere | Pasiva | 1 | — | — | — | — | — | [mo_callspirits](../assets/mo_callspirits.png) |
| mo_iron | Iron Hand | Pasiva | 5 | — | — | — | — | — | [mo_ironhand](../assets/mo_ironhand.png) |
| mo_triple | Triple Attack | Pasiva · firma | 5 | — | — | — | — | — | [mo_tripleattack](../assets/mo_tripleattack.png) |
| mo_chain | Chain Combo | Auto | 3 | — | — | 6 | 1.5 | 0 | [mo_chaincombo](../assets/mo_chaincombo.png) |
| mo_finish | Combo Finish | Auto | 5 | — | mo_chain 1 | 14 | 5 | 0 | [mo_combofinish](../assets/mo_combofinish.png) |
| mo_finger | Finger Offensive | Auto | 5 | — | — | 7 | 2.8 | 0 | [mo_fingeroffensive](../assets/mo_fingeroffensive.png) |
| mo_investigate | Investigate | Auto | 5 | — | — | 6 | 2.6 | 0 | [mo_investigate](../assets/mo_investigate.png) |
| mo_mental | Mental Strength | Auto | 3 | — | — | 9 | 15 | 0 | [mo_steelbody](../assets/mo_steelbody.png) |
| mo_asura | Asura Strike | Auto | 1 | — | — | ()=>Math.ceil(hero.maxSp*.3) | 25 | 0.5 | [mo_extremityfist](../assets/mo_extremityfist.png) |

### Champion (champion)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ch_momentum | Spiritual Momentum | Pasiva · firma | 1 | — | — | — | — | — | [sr_dragoncombo](../assets/sr_dragoncombo.png) |
| ch_palm | Palm Push Strike | Auto | 5 | — | — | 11 | 4 | 0 | [ch_palmstrike](../assets/ch_palmstrike.png) |
| ch_tiger | Tiger Knuckle Fist | Auto | 5 | — | mo_chain 1 | 6 | 2.6 | 0 | [ch_tigerfist](../assets/ch_tigerfist.png) |
| ch_crush | Chain Crush Combo | Auto | 5 | — | ch_tiger 1 | 14 | 5 | 0 | [ch_chaincrush](../assets/ch_chaincrush.png) |
| ch_zen | Zen | Auto | 3 | — | — | 10 | 10 | 0 | [ch_soulcollect](../assets/ch_soulcollect.png) |
| ch_fury | Fury | Auto | 3 | — | — | 9 | 15 | 0 | [mo_explosionspirits](../assets/mo_explosionspirits.png) |
| ch_recovery | Spirit Recovery | Auto | 3 | — | — | 0 | 10 | 0 | [mo_spiritsrecovery](../assets/mo_spiritsrecovery.png) |
| ch_rising | Rising Spirit | Auto | 5 | — | — | 12 | 4.5 | 0 | [sr_raisingdragon](../assets/sr_raisingdragon.png) |

### Ninja (ninja)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| nj_mastery | Ninja Mastery | Pasiva · firma | 3 | — | — | — | — | — | [nj_nen](../assets/nj_nen.png) |
| nj_shuriken | Throw Shuriken | Auto | 5 | — | — | 7 | 2 | 0 | [nj_syuriken](../assets/nj_syuriken.png) |
| nj_kunai | Throw Kunai | Auto | 5 | Viento | — | 7 | 2.8 | 0 | [nj_kunai](../assets/nj_kunai.png) |
| nj_huuma | Throw Huuma | Auto | 5 | — | — | 12 | 4.5 | 0 | [nj_huuma](../assets/nj_huuma.png) |
| nj_zeny | Throw Zeny | Auto | 3 | — | — | 7 | 2.8 | 0 | [nj_zenynage](../assets/nj_zenynage.png) |
| nj_shurikenup | Shuriken Mastery | Pasiva | 3 | — | — | — | — | — | [nj_tobidougu](../assets/nj_tobidougu.png) |
| nj_burst | Kunai Burst | Auto | 5 | — | — | 11 | 4 | 0 | [ko_happokunai](../assets/ko_happokunai.png) |
| nj_return | Huuma Return | Pasiva | 3 | — | nj_huuma 1 | — | — | — | [ko_huumaranka](../assets/ko_huumaranka.png) |
| nj_petals | Flaming Petals | Auto | 5 | Fuego | — | 7 | 2.8 | 0.4 | [nj_kouenka](../assets/nj_kouenka.png) |
| nj_fire | Crimson Fire Formation | Auto | 5 | Fuego | — | 16 | 8 | 0.63 | [nj_kaensin](../assets/nj_kaensin.png) |
| nj_dragon | Dragon Fire Formation | Auto | 5 | Fuego | — | 18 | 7 | 0.85 | [nj_bakuenryu](../assets/nj_bakuenryu.png) |
| nj_ice | Freezing Spear | Auto | 5 | Agua | — | 7 | 2.8 | 0.32 | [nj_hyousensou](../assets/nj_hyousensou.png) |
| nj_snow | Snow Flake Draft | Auto | 5 | Agua | — | 12 | 4.8 | 0.48 | [nj_hyousyouraku](../assets/nj_hyousyouraku.png) |
| nj_blade | Wind Blade | Auto | 5 | Viento | — | 12 | 4.5 | 0.38 | [nj_huujin](../assets/nj_huujin.png) |
| nj_jolt | Lightning Jolt | Auto | 5 | Viento | — | 10 | 4 | 0.44 | [nj_raigekisai](../assets/nj_raigekisai.png) |
| nj_wind | First Wind | Auto | 5 | Viento | — | 12 | 5.2 | 0.62 | [nj_kamaitachi](../assets/nj_kamaitachi.png) |
| nj_element | Elemental Concentration | Pasiva | 3 | — | — | — | — | — | [nj_ninpou](../assets/nj_ninpou.png) |
| nj_cicada | Cicada Skin Shed | Pasiva | 3 | — | — | — | — | — | [nj_utsusemi](../assets/nj_utsusemi.png) |
| nj_mirror | Mirror Image | Auto | 3 | — | — | 10 | 12 | 0 | [nj_bunsinjyutsu](../assets/nj_bunsinjyutsu.png) |
| nj_slash | Shadow Slash | Auto | 5 | — | — | 14 | 5 | 0 | [nj_kasumikiri](../assets/nj_kasumikiri.png) |
| nj_jump | Shadow Jump | Auto | 3 | — | — | 5 | 4 | 0 | [nj_shadowjump](../assets/nj_shadowjump.png) |
| nj_final | Final Strike | Auto | 1 | — | — | 24 | 25 | 0.55 | [nj_issen](../assets/nj_issen.png) |
| nj_shadow | Shadow Mastery | Pasiva | 3 | — | — | — | — | — | [nj_kirikage](../assets/nj_kirikage.png) |
| nj_conceal | Concealment | Pasiva | 3 | — | — | — | — | — | [kg_kagemusya](../assets/kg_kagemusya.png) |

### Gunslinger (gunslinger)

| ID | Nombre | Uso | Máx. | Elemento fijo | Requiere | SP | Recarga s | Cast s | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| gs_action | Single Action | Pasiva · firma | 5 | — | — | — | — | — | [gs_singleaction](../assets/gs_singleaction.png) |
| gs_eyes | Snake Eyes | Pasiva | 3 | — | — | — | — | — | [gs_snakeeye](../assets/gs_snakeeye.png) |
| gs_coin | Flip the Coin | Auto | 3 | — | — | 4 | 6 | 0 | [gs_glittering](../assets/gs_glittering.png) |
| gs_bull | Bull’s Eye | Auto | 3 | — | — | 7 | 2.8 | 0 | [gs_bullseye](../assets/gs_bullseye.png) |
| gs_disarm | Disarm | Auto | 3 | — | — | 7 | 4.6 | 0 | [gs_disarm](../assets/gs_disarm.png) |
| gs_fling | Coin Fling | Auto | 3 | — | — | 7 | 4.8 | 0 | [gs_fling](../assets/gs_fling.png) |
| gs_magic | Magical Bullet | Auto | 3 | — | — | 7 | 2.8 | 0 | [gs_magicalbullet](../assets/gs_magicalbullet.png) |
| gs_adjust | Adjustment | Auto | 3 | — | — | 9 | 15 | 0 | [gs_adjustment](../assets/gs_adjustment.png) |
| gs_madness | Madness Canceller | Auto | 1 | — | — | 9 | 30 | 0 | [gs_madnesscancel](../assets/gs_madnesscancel.png) |
| gs_chain | Chain Action | Pasiva | 5 | — | — | — | — | — | [gs_chainaction](../assets/gs_chainaction.png) |
| gs_rapid | Rapid Shower | Auto | 5 | — | — | 7 | 2.8 | 0 | [gs_rapidshower](../assets/gs_rapidshower.png) |
| gs_desperado | Desperado | Auto | 5 | — | — | 12 | 4.8 | 0 | [gs_desperado](../assets/gs_desperado.png) |
| gs_rhythm | Revolver Rhythm | Pasiva | 3 | — | — | — | — | — | [gs_tripleaction](../assets/gs_tripleaction.png) |
| gs_track | Tracking | Auto | 5 | — | — | 14 | 5 | 0.7 | [gs_tracking](../assets/gs_tracking.png) |
| gs_pierce | Piercing Shot | Auto | 5 | — | — | 12 | 4.5 | 0.32 | [gs_piercingshot](../assets/gs_piercingshot.png) |
| gs_focus | Precision Focus | Pasiva | 3 | — | — | — | — | — | [rl_c_marker](../assets/rl_c_marker.png) |
| gs_posture | Sniper Posture | Pasiva | 3 | — | — | — | — | — | [gs_increasing](../assets/gs_increasing.png) |
| gs_dust | Dust | Auto | 5 | — | — | 11 | 4 | 0 | [gs_dust](../assets/gs_dust.png) |
| gs_buster | Full Buster | Auto | 5 | — | — | 14 | 5 | 0.34 | [gs_fullbuster](../assets/gs_fullbuster.png) |
| gs_spread | Spread Attack | Auto | 5 | — | — | 11 | 4 | 0 | [gs_spreadattack](../assets/gs_spreadattack.png) |
| gs_scatter | Scatter Mastery | Pasiva | 3 | — | — | — | — | — | [rl_s_storm](../assets/rl_s_storm.png) |
| gs_fever | Gatling Fever | Pasiva | 3 | — | — | — | — | — | [gs_gatlingfever](../assets/gs_gatlingfever.png) |
| gs_sustain | Sustained Fire | Pasiva | 5 | — | — | — | — | — | [rl_heat_barrel](../assets/rl_heat_barrel.png) |
| gs_suppress | Suppressive Burst | Auto | 5 | — | — | 12 | 4.5 | 0 | [rl_fire_rain](../assets/rl_fire_rain.png) |
| gs_cool | Cooling Cycle | Pasiva | 3 | — | — | — | — | — | [rl_qd_shot](../assets/rl_qd_shot.png) |
| gs_drift | Ground Drift | Auto | 5 | — | — | 12 | 6 | 0 | [gs_grounddrift](../assets/gs_grounddrift.png) |
| gs_volley | Grenade Volley | Auto | 5 | — | — | 18 | 7 | 0.62 | [rl_d_tail](../assets/rl_d_tail.png) |
| gs_blast | Blast Mastery | Pasiva | 3 | — | — | — | — | — | [rl_am_blast](../assets/rl_am_blast.png) |
| gs_shell | Elemental Shell | Pasiva | 3 | — | — | — | — | — | [rl_p_alter](../assets/rl_p_alter.png) |


## Revisión visual de habilidades

321 técnicas comprobadas, 321 iconos distintos por contenido del PNG. 0 imágenes compartidas. Una coincidencia puede ser intencional.

Pendientes de contraste visual. Agrupación por patrón de combate, sin afirmar que falte arte cuando hay efectos indirectos. Las técnicas con tratamiento específico de los sprints 22, 24 y 26 se excluyen de la cola.

| Patrón | Cantidad | Técnicas por contrastar |
| --- | --- | --- |
| Otros usos | 62 | nv_trickdead, tf_hiding, as_enchantpoison, as_cloaking, asc_edp, al_heal, al_blessing, al_incagi, sanctuary, sm_provoke, sm_endure, kn_twohandquicken, ac_concentration, ht_anklesnare, mg_safetywall, mg_energycoat, wz_quagmire, detox, lk_aurablade, lk_concentration, lk_berserk, sn_sight, sn_windwalk, hw_magicpower, hw_ganbantein, pf_fogwall, pf_spiderweb, ba_frostjoke, dc_dontforgetme, dc_scream, bd_lullaby, pa_barrier, mg_stone, pf_exchange, sn_detonate, st_chase, mc_loud, bs_adrenaline, bs_thrust, bs_weapon, ws_boost, ws_thrust, am_potion, cr_slim, al_pneuma, al_aqua, pr_kyrie, pr_magnificat, pr_gloria, pr_manus, pr_aspersio, hp_assumptio, hp_basilica, mo_mental, ch_zen, ch_fury, ch_recovery, nj_mirror, nj_jump, gs_coin, gs_adjust, gs_madness |
| Daño con función propia | 45 | tf_throwstone, as_grimtooth, as_venomdust, as_venomknife, asc_breaker, asc_meteorassault, doubleBash, buster, nova, kn_bowlingbash, kn_autocounter, kn_pierce, kn_brandishspear, ac_chargearrow, ht_phantasmic, ht_blitzbeat, ht_landmine, ht_freezingtrap, ht_claymoretrap, mg_fireball, mg_firewall, mg_thunderstorm, mg_napalmbeat, wz_jupitel, wz_meteorstorm, wz_vermilion, kn_spearboomerang, lk_spiralpierce, lk_headcrush, lk_jointbeat, sn_falconassault, sn_sharpshooting, hw_napalmvulcan, hw_gravitation, sa_spellbreaker, sa_volcano, sa_deluge, sa_violentgale, ba_musicalstrike, ba_dissonance, dc_throwarrow, dc_uglydance, cg_arrowvulcan, cg_tarotcard, cg_moonlit |
| line | 6 | kn_charge, ws_shock, ch_rising, nj_huuma, nj_blade, nj_wind |
| strike | 9 | pa_martyr, rg_weapon, rg_armor, st_strip, ws_melt, mo_chain, mo_investigate, ch_tiger, nv_strike |
| cross | 1 | pa_judge |
| projectile | 12 | ac_precise, am_acid, mo_finger, nv_magic, nj_shuriken, nj_kunai, nj_zeny, nj_petals, nj_ice, gs_bull, gs_disarm, gs_fling |
| radial | 6 | cg_resonance, gy_finale, rg_raid, al_ruwach, hp_purity, nj_snow |
| execution | 9 | rg_backstab, st_shadow, ws_termination, cr_acid, pr_turn, mo_finish, ch_crush, nj_slash, nj_final |
| circle | 4 | rg_intimidate, bs_hammerfall, cr_burst, nj_dragon |
| cone | 3 | mc_ram, ch_palm, nj_burst |
| zone | 3 | am_demo, pr_magnus, nj_fire |
| plant | 1 | am_plant |
| trap | 2 | am_mine, gs_drift |
| mark | 1 | pr_lex |
| chain | 1 | nj_jolt |


## Regiones

| Ruta | Dificultad | HP inicial | HP extra por tramo | Daño | Densidad | Botín | Cacería + 4 escoltas | BGM |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| campo | I · Inicial | 1 | 0.045 | 1 | 1 | 1 | Dead Branch + rocker | 12, 5, 4, 128 |
| payon | II · Difícil | 1.34 | 0 | 1.14 | 1.1 | 1.5 | Dead Branch + wolf | 3, 14, 105, 47, 20, 99 |
| morroc | III · Experto | 1.51 | 0 | 1.22 | 1.14 | 1.7 | Dead Branch + desert_wolf_b | 24, 4, 37, 11, 38, 106, 46 |
| geffen | IV · Maestro | 1.68 | 0 | 1.32 | 1.19 | 1.9 | Dead Branch + kobold_1 | 25, 13, 125, 162, 44, 48 |

| Ruta | Tramo | Terreno | Postal de Ur | Mapa | Jefe | Población | Mayor frecuencia | Obstáculos | Celdas de relieve | Puente |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| campo | 1 | Puerta sur | Puerta sur | prt_fild08 | mastering / toad | poring, fabre, lunatic, hornet, rocker, roda_frog, creamy | roda_frog, poring | 24 por semilla | 0 | Variable |
| campo | 2 | Senda del trébol | Senda del trébol | prt_fild07 | eclipse / dragon_fly | poring, fabre, lunatic, hornet, rocker, roda_frog, creamy | lunatic, rocker, fabre | 11 | 169 | — |
| campo | 2 | Colina del ángel | Colina del alba | prt_fild06 | angeling / deviling | poring, fabre, lunatic, hornet, rocker, roda_frog, creamy | hornet, creamy, poring | 11 | 739 | — |
| campo | 3 | Camino real | Camino real | prt_fild05 | king | poring, fabre, lunatic, hornet, rocker, roda_frog, creamy | poring, hornet, lunatic | 13 | 0 | — |
| payon | 1 | Linde del bosque | Linde del bosque | pay_fild01 | vagabond_wolf | wilow, zombie, spore, smokie, yoyo, wolf, savage, elder_wilow, poison_spore, bigfoot | wilow, zombie, spore | 21 | 238 | — |
| payon | 2 | Sendero de sauces | Sendero de sauces | pay_fild02 | choco | wilow, zombie, spore, smokie, yoyo, wolf, savage, elder_wilow, poison_spore, bigfoot | zombie, smokie, yoyo, spore | 24 por semilla | 36 | Piedra |
| payon | 2 | Paso del oso | Paso de montaña | pay_fild03 | cat_o_nine_tail | wilow, zombie, spore, smokie, yoyo, wolf, savage, elder_wilow, poison_spore, bigfoot | wolf, savage, elder_wilow, poison_spore, bigfoot | 12 | 801 | — |
| payon | 3 | Guarida de Eddga | Corazón del bosque | pay_fild06 | eddga | wilow, zombie, spore, smokie, yoyo, wolf, savage, elder_wilow, poison_spore, bigfoot | bigfoot, wolf, smokie, elder_wilow, yoyo | 13 | 718 | — |
| morroc | 1 | Ruta de las caravanas | Ruta de las caravanas | moc_fild11 | desert_wolf | picky, drops, muka, desert_wolf_b, pecopeco, andre, piere, deniro, vitata, ant_egg, scorpion, golem, hode, sand_man, frilldora, side_winder, metaller, mummy, verit, desert_wolf | picky, drops, desert_wolf_b, muka, pecopeco | 12 | 245 | — |
| morroc | 2 | Mar de arena | Mar de arena | moc_fild07 | maya | picky, drops, muka, desert_wolf_b, pecopeco, andre, piere, deniro, vitata, ant_egg, scorpion, golem, hode, sand_man, frilldora, side_winder, metaller, mummy, verit, desert_wolf | andre, piere, deniro, vitata, ant_egg, scorpion | 15 | 36 | — |
| morroc | 2 | Garganta de piedra | Garganta de piedra | moc_fild14 | desert_wolf / maya / ancient_mummy / scorpion_king | picky, drops, muka, desert_wolf_b, pecopeco, andre, piere, deniro, vitata, ant_egg, scorpion, golem, hode, sand_man, frilldora, side_winder, metaller, mummy, verit, desert_wolf | golem, hode, sand_man, frilldora, side_winder, metaller | 19 | 0 | — |
| morroc | 3 | Nido de Phreeoni | Cuenca de las dunas | moc_fild17 | phreeoni | picky, drops, muka, desert_wolf_b, pecopeco, andre, piere, deniro, vitata, ant_egg, scorpion, golem, hode, sand_man, frilldora, side_winder, metaller, mummy, verit, desert_wolf | mummy, verit, golem, desert_wolf, sand_man, scorpion | 17 | 112 | — |
| geffen | 1 | Llanura de los kobolds | Llanura occidental | gef_fild07 | kobold_leader | orc_baby, kobold_1, ork_warrior, orc_archer, orc_lady, orc_zombie, high_orc, kobold_2, kobold_3, kobold_archer, orc_skeleton, steel_chonchon, argos, argiope, poison_toad, hunter_fly, ghoul, nightmare | orc_baby, ork_warrior, orc_zombie, steel_chonchon | 18 | 133 | — |
| geffen | 2 | Paso de los arqueros | Paso fronterizo | gef_fild05 | high_orc | orc_baby, kobold_1, ork_warrior, orc_archer, orc_lady, orc_zombie, high_orc, kobold_2, kobold_3, kobold_archer, orc_skeleton, steel_chonchon, argos, argiope, poison_toad, hunter_fly, ghoul, nightmare | kobold_1, kobold_2, kobold_3, kobold_archer, orc_lady, orc_skeleton | 20 | 174 | — |
| geffen | 2 | Bosque del héroe | Bosque antiguo | gef_fild12 | ork_hero | orc_baby, kobold_1, ork_warrior, orc_archer, orc_lady, orc_zombie, high_orc, kobold_2, kobold_3, kobold_archer, orc_skeleton, steel_chonchon, argos, argiope, poison_toad, hunter_fly, ghoul, nightmare | argos, argiope, poison_toad, hunter_fly, ghoul, nightmare, orc_archer | 24 por semilla | 613 | Madera |
| geffen | 3 | Aldea de los orcos | Aldea del lindero | gef_fild10 | orc_lord | orc_baby, kobold_1, ork_warrior, orc_archer, orc_lady, orc_zombie, high_orc, kobold_2, kobold_3, kobold_archer, orc_skeleton, steel_chonchon, argos, argiope, poison_toad, hunter_fly, ghoul, nightmare | high_orc, ork_warrior, orc_archer, kobold_1, kobold_2, kobold_3, orc_lady | 22 | 0 | — |

Cada aventura elige un solo terreno del segundo tramo. Prontera sortea un guardián por terreno y Payon lo fija según el terreno. Dead Branch usa las tablas de ramas.js. La vida de jefes se calcula por etapa en spawn.

## Los caminos de Midgard

| Piloto | Victorias requeridas | Terrenos | Objetivo |
| --- | --- | --- | --- |
| Cavernas de Izlude (izlude) | 4 | iz_dun00, iz_dun01, iz_dun02 | Tres pisos submarinos con reloj. Dos guardianes y un MVP. |
| Cueva de Payon (cave) | 2 | pay_dun00, pay_dun01, pay_dun02 | Tres pisos. Abate monstruos y alcanza el sello. La presión aumenta sin límite de tiempo. |
| Endless Tower (tower) | 3 | 1@tower | Elimina cada oleada y sube por el portal. Tras cada MVP (cada 5 pisos) puedes extraer gratis. Entre pisos necesitas un Ala de Mosca. |
| Sala de gremio (guild) | 4 | gld_dun01 | Caza en los círculos. Cada MVP aumenta el peligro. Extrae entre duelos. |

Ver [Aventuras](AVENTURAS.md) para ciclos, objetivos y riesgos. Las cifras de álbum de la tabla siguiente se aplican a la primera vuelta de las rutas originales.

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
| Old | Morroc | 15 | Picky ×5, Drops ×3, Muka ×3, Baby Desert Wolf ×5, Andre ×2, Pierre ×2, Deniro ×2, Vitata ×2, Ant Egg ×3, Scorpion ×2, Hode ×2, Frilldora ×1, Side Winder ×1, Metaller ×1, Mummy ×1, Verit ×1 |
| Old | Geffen | 5 | Orc Baby ×2, Kobold ×1, Orc Warrior ×2, Orc Archer ×1, Orc Zombie ×2, Kobold (martillo) ×1, Kobold (maza) ×1, Kobold Archer ×1, Orc Skeleton ×1, Steel Chonchon ×2, Argos ×1, Argiope ×1, Poison Toad ×1, Hunter Fly ×1, Ghoul ×1, Nightmare ×1 |
| Mystical | Minijefe | 90 | Mastering ×1, Toad ×1, Eclipse ×1, Dragon Fly ×1, Angeling ×1, Deviling ×1, Poison Spore ×1, Choco ×1, Elder Willow ×1, Savage ×1, Bigfoot ×1, Cat o' Nine Tails ×1, Peco Peco ×1, Sandman ×1, Golem ×1, Maya ×1, Ancient Mummy ×1, Scorpion King ×1, Orc Lady ×1, High Orc ×1, Orc Hero ×1 |
| Mystical | MVP | 10 | King Poring ×1, Eddga ×1, Phreeoni ×1, Orc Lord ×1 |

Cada celda de calidad sigue el orden I / II / III / IV. Las columnas de encuentro prevalecen sobre las de tramo.

| Región | I–II | III–IV | Minijefe o ★ | MVP |
| --- | --- | --- | --- | --- |
| Prontera | 100 % / 0 % / 0 % / 0 % | 80 % / 20 % / 0 % / 0 % | 0 % / 100 % / 0 % / 0 % | 0 % / 0 % / 100 % / 0 % |
| Payon | 50 % / 50 % / 0 % / 0 % | 0 % / 80 % / 20 % / 0 % | 0 % / 60 % / 40 % / 0 % | 0 % / 0 % / 100 % / 0 % |
| Morroc | 0 % / 50 % / 50 % / 0 % | 0 % / 0 % / 90 % / 10 % | 0 % / 0 % / 70 % / 30 % | 0 % / 0 % / 0 % / 100 % |
| Geffen | 0 % / 0 % / 100 % / 0 % | 0 % / 0 % / 65 % / 35 % | 0 % / 0 % / 40 % / 60 % | 0 % / 0 % / 0 % / 100 % |

Q1 sin afijo. Q2, Q3 y Q4 determinan su valor. El 70 % procede de la región y el resto de las demás regiones compatibles. El asterisco permite cualquier posición.

| Afijo | Origen | Posiciones | Peso | Efecto | Q2 | Q3 | Q4 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Feroz | Prontera | weapon, ring | 2 | daño básico a 32 px o menos | 5 | 8 | 10 |
| Certero | Morroc | weapon, ring | 2 | daño básico en el último 25 % del alcance | 6 | 9 | 12 |
| Austero | Payon | head, cloak | 2 | ahorro de SP | 3 | 5 | 6 |
| Tóxico | Morroc | cloak, ring | 2 | daño a envenenados | 6 | 9 | 12 |
| Robusto | Prontera | shield, body | 2 | mitigación de golpes ≥15 % HP | 4 | 6 | 8 |
| Oportunista | Geffen | head, weapon | 2 | daño durante preparación | 6 | 9 | 12 |
| Brutal | Geffen | weapon, ring | 2 | daño a élites y jefes | 6 | 9 | 12 |
| Voraz | Prontera | body, feet, ring | 2 | HP cada 15 bajas · 5 s | 1 | 2 | 3 |
| Penetrante | Morroc | weapon, ring | 2 | DEF ignorada | 5 | 9 | 12 |
| Preciso | Payon | weapon, ring, head | 2 | puntos de crítico | 3 | 5 | 6 |
| Veloz | Payon | weapon, feet, ring | 2 | frecuencia | 4 | 6 | 8 |
| Devastador | Prontera | weapon, cloak, ring | 2 | área | 6 | 9 | 12 |
| Canalizador | Geffen | weapon, cloak, ring | 2 | recarga mágica reducida | 3 | 5 | 6 |
| Marcial | Geffen | weapon, feet, ring | 2 | recarga física reducida | 3 | 5 | 6 |
| Protector | Morroc | shield, body, cloak | 2 | mitigación de proyectiles | 5 | 8 | 10 |
| Ligero | Payon | * | 1 | movimiento | 3 | 5 | 6 |
| Elemental | Morroc / Geffen | * | 1 | daño elemental | 6 | 9 | 12 |
| Afortunado | Prontera | * | 1 | botín relativo | 5 | 8 | 10 |
| Espinoso | Morroc | shield, body | 2 | ATQ de contraataque cada 4 s | 30 | 45 | 60 |
| Glacial | Payon | weapon, cloak | 2 | lentitud por 2 s cada 5 s | 10 | 15 | 20 |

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
| Recolección | samples | El primer pedido | Entrega 5 × Jellopy | 60 Zeny + 2 × Pluma |
| Recolección | lining | Forro para las botas | Entrega 4 × Pelusa | 70 Zeny + 1 × Caparazón endurecido |
| Caza | wings | Una molestia alada | Derrota a 20 Hornet | 100 Zeny + 1 × Polvo de mariposa |
| Caza | garden | Huerto en peligro | Derrota a 25 Lunatic | 100 Zeny + 1 × Phracon |
| Exploración | letters | Cartas de viaje | Visita 3 zonas distintas | 120 Zeny + 1 × Elunium |
| Exploración | provisions | Inventario de campo | Abre 2 cofres de provisiones | 100 Zeny + 2 × Hierro |

| Clase base | Misión | Objetivo | Cantidad |
| --- | --- | --- | --- |
| acolyte | Luz del santuario | Derrota 125 Poring o Fabre. | 125 |
| merchant | Primer reparto | Derrota 150 Lunatic o Poring. | 150 |
| archer | Blancos en vuelo | Derrota Hornet o Creamy. | 350 |
| thief | Tras la pista | Derrota líderes de cacería ★ en cualquier región. | 7 |
| mage | El examen de magia | Derrota enemigos en cualquier región. | 900 |
| novice | Vuelta al origen | Vence al jefe final de cualquier región. | 2 |

| Sello | Profesión previa | Job histórico | Entrega | Arma recibida |
| --- | --- | --- | --- | --- |
| crusader | sword | 15 | iron 6, shell 4, largejelly 4 | — |
| paladin | crusader | 20 | ore 5, needle 6, plume 4 | — |
| rogue | thief | 15 | hide 4, sting 4, webfoot 5 | — |
| stalker | rogue | 20 | fang 8, needle 6, orcNail 5 | — |
| blacksmith | merchant | 15 | iron 8, hide 4, root 6 | — |
| whitesmith | blacksmith | 20 | hammer 6, ore 6, orcMark 6 | — |
| alchemist | merchant | 15 | mucus 8, spores 5, root 5 | — |
| creator | alchemist | 20 | tail 7, needle 7, orcNail 6 | — |
| priest | acolyte | 15 | feather 6, clover 5, jelly 8 | bible |
| highpriest | priest | 20 | fang 9, plume 6, feather 9 | — |
| monk | acolyte | 15 | iron 5, root 6, shell 4 | knuckle |
| champion | monk | 20 | claw 10, tail 6, iron 8 | — |
| ninja | novice | 10 | leaf 6, sting 6, iron 4 | huuma |
| gunslinger | novice | 10 | iron 8, ore 3, hide 5 | revolver |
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
| Gorro de cachorro | — | fluff 5, jelly 5, feather 3, zeny 500 |
| Casco de hojas | — | leaf 4, root 6, shell 4, zeny 1500 |
| Sombrero de plumas | — | feather 7, wingDust 3, clover 6, zeny 2000 |
| Sombrero de mago | — | spores 7, fang 4, wingDust 4, zeny 2500 |
| Turbante de serpiente | — | tail 6, hide 6, wormhide 4, zeny 3500 |
| Gorra de la guardia | — | orcMark 5, iron 8, hammer 4, zeny 4500 |
| Diadema de flores | — | clover 6, fluff 4, zeny 500 |
| Orejas de gato negro | — | hide 4, leaf 4, fluff 6, zeny 1000 |
| Gafas de explorador | — | iron 5, shell 4, antenna 3, zeny 1500 |
| Sombrero de cuervo | — | feather 8, fang 5, wingDust 3, zeny 2500 |
| Sombrero del desierto | — | plume 8, wormhide 5, tail 4, zeny 3500 |
| Yelmo de grifo | — | orcMark 6, orcNail 4, plume 6, zeny 4500 |
| Gafas de sol | — | wingDust 3, iron 3, zeny 1000 |
| Masquerade | — | hide 5, leaf 4, zeny 2500 |
| Binoculares | — | iron 5, plume 3, zeny 2000 |
| Flor romántica | — | clover 5, fluff 3, zeny 500 |
| Pipa | — | root 8, leaf 2, zeny 1500 |
| Mascarilla | — | fluff 8, spores 3, zeny 1000 |
| Máscara de gas | — | sand 6, wormhide 4, iron 4, zeny 3000 |
| Máscara de ópera | — | leaf 6, wingDust 4, hide 4, zeny 3000 |
| Yelmo de Orc Hero | — | orcMark 5, hammer 5, iron 9, zeny 4000 |
| Yelmo majestuoso | — | orcFang 7, orcNail 5, ore 5, iron 15, zeny 5000 |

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

Probabilidades base en [catalog.js](../catalog.js). Las excepciones se detallan en [Datos](DATOS.md#de-la-baja-a-la-mochila). Factores de tramo · 1 / 0.9 / 0.7.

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
| vadon | Vadon | Agua | 19 | 27 | 69 | 55 / 38 | 74–85 | 20 / 0 | 1.63 / 0.23 / 0.28 | — | shieldBash → ripples → shieldRush |
| hydra | Hydra | Agua | 14 | 16 | 0 | 54 / 28 | 22–28 | 0 / 40 | 0.8 / 0.23 / 0.28 | — | — |
| kukre | Kukre | Agua | 11 | 14 | 108 | 27 / 22 | 28–37 | 15 / 0 | 1.78 / 0.23 / 0.28 | — | zigHop → nip → interceptHop → rebound → splash |
| marina | Marina | Agua | 21 | 23 | 63 | 57 / 42 | 84–106 | 0 / 5 | 2.28 / 0.23 / 0.28 | — | ripples → coldVolley → splash |
| plankton | Plankton | Agua | 10 | 12 | 75 | 25 / 20 | 26–31 | 0 / 5 | 2.21 / 0.23 / 0.28 | — | — |
| cornutus | Cornutus | Agua | 23 | 36 | 54 | 59 / 46 | 109–131 | 30 / 0 | 1.25 / 0.23 / 0.28 | — | ripples → hammerArc → shieldRush → coldVolley |
| obeaune | Obeaune | Agua | 31 | 25 | 86 | 105 / 62 | 141–165 | 0 / 40 | 1.87 / 0.23 / 0.28 | — | — |
| marse | Marse | Agua | 31 | 32 | 91 | 83 / 62 | 211–252 | 0 / 5 | 1.96 / 0.23 / 0.28 | — | — |
| merman | Merman | Agua | 53 | 55 | 112 | 113 / 98 | 482–964 | 10 / 35 | 0.92 / 0.23 / 0.28 | — | ripples → shieldRush → coldVolley → splash |
| farmiliar | Familiar | Sombra | 8 | 12 | 117 | 36 / 20 | 20–28 | 0 / 0 | 1.28 / 0.23 / 0.28 | — | dive → nip → gust → windFan |
| skeleton | Skeleton | Muerto viviente | 10 | 18 | 82 | 22 / 15 | 39–47 | 10 / 10 | 2.23 / 0.23 / 0.28 | — | shieldBash → hammerArc → shieldRush |
| skel_archer | Archer Skeleton | Muerto viviente | 31 | 23 | 79 | 121 / 39 | 128–153 | 0 / 0 | 2.86 / 0.23 / 0.28 | — | — |
| skel_soldier | Soldier Skeleton | Muerto viviente | 29 | 34 | 76 | 69 / 44 | 221–245 | 10 / 15 | 2.28 / 0.23 / 0.28 | — | armorCut → shieldRush → hammerArc |
| drainliar | Drainliar | Sombra | 24 | 22 | 119 | 102 / 60 | 74–84 | 0 / 0 | 1.28 / 0.23 / 0.28 | — | — |
| eggyra | Eggyra | Fantasma | 24 | 26 | 88 | 56 / 60 | 85–107 | 20 / 25 | 1.82 / 0.23 / 0.28 | — | mirage → blink → ambush → windFan |
| munak | Munak | Muerto viviente | 30 | 31 | 83 | 76 / 45 | 150–230 | 0 / 0 | 2.47 / 0.23 / 0.28 | — | — |
| bon_gun | Bongun | Muerto viviente | 32 | 37 | 94 | 80 / 47 | 220–260 | 0 / 0 | 1.72 / 0.23 / 0.28 | — | — |
| nine_tail | Nine Tail | Fuego | 51 | 47 | 126 | 125 / 131 | 610–734 | 10 / 25 | 0.84 / 0.23 / 0.28 | — | predator → tusk → ambush → fanSlash → mirage |
| skeleton_general | Skeleton General | Muerto viviente | 73 | 54 | 84 | 150 / 98 | 910–1089 | 25 / 25 | 2.28 / 0.23 / 0.28 | — | — |
| am_mut | Am Mut | Sombra | 61 | 31 | 110 | 144 / 126 | 1040–1121 | 50 / 10 | 1.16 / 0.23 / 0.28 | — | — |
| gajomart | Gajomart | Fuego | 63 | 35 | 94 | 138 / 97 | 917–950 | 85 / 50 | 1.15 / 0.23 / 0.28 | — | — |
| drops | Drops | Fuego | 12 | 14 | 87 | 24 / 15 | 11–15 | 1 / 2 | 1.53 / 0.26 / 0.35 | — | — |
| andre | Andre | Tierra | 22 | 24 | 85 | 48 / 39 | 52–63 | 13 / 3 | 1.53 / 0.26 / 0.35 | — | — |
| piere | Pierre | Tierra | 23 | 22 | 94 | 50 / 41 | 56–68 | 12 / 3 | 1.53 / 0.26 / 0.35 | — | — |
| deniro | Deniro | Tierra | 24 | 29 | 71 | 63 / 43 | 62–74 | 16 / 4 | 1.53 / 0.26 / 0.35 | — | — |
| vitata | Vitata | Tierra | 28 | 21 | 77 | 68 / 48 | 60–71 | 10 / 12 | 1.53 / 0.26 / 0.35 | — | — |
| ant_egg | Ant Egg | Neutral | 20 | 31 | 0 | 21 / 21 | 1–2 | 20 / 20 | 1.53 / 0.26 / 0.35 | — | — |
| frilldora | Frilldora | Fuego | 32 | 31 | 91 | 79 / 62 | 116–146 | 10 / 12 | 1.53 / 0.26 / 0.35 | — | — |
| metaller | Metaller | Fuego | 35 | 26 | 79 | 84 / 57 | 101–126 | 9 / 10 | 1.53 / 0.26 / 0.35 | — | — |
| side_winder | Side Winder | Veneno | 39 | 33 | 120 | 93 / 78 | 135–166 | 12 / 9 | 1.53 / 0.26 / 0.35 | — | — |
| mummy | Mummy | Muerto viviente | 42 | 40 | 56 | 99 / 61 | 151–179 | 16 / 12 | 1.53 / 0.26 / 0.35 | — | — |
| verit | Verit | Muerto viviente | 40 | 34 | 119 | 78 / 59 | 139–169 | 9 / 8 | 1.53 / 0.26 / 0.35 | — | — |
| ancient_mummy | Ancient Mummy | Muerto viviente | 55 | 300 | 82 | 125 / 74 | 258–304 | 22 / 18 | 1.53 / 0.26 / 0.35 | — | tomb → graveSlam → curseRing → tremor → hammer |
| maya | Maya | Tierra | 65 | 300 | 111 | 145 / 130 | 300–362 | 28 / 21 | 1.53 / 0.26 / 0.35 | — | colony → mandibles → queenWave → queenRush |
| scorpion_king | Scorpion King | Fuego | 45 | 300 | 99 | 88 / 76 | 236–285 | 18 / 13 | 1.53 / 0.26 / 0.35 | — | toxicBanks → stingers → stingRush |
| picky | Picky | Fuego | 3 | 12 | 97 | 13 / 6 | 9–12 | 0 / 0 | 1.46 / 0.14 / 0.22 | Fire Attack | — |
| desert_wolf_b | Baby Desert Wolf | Fuego | 9 | 17 | 124 | 30 / 18 | 30–36 | 0 / 0 | 1.21 / 0.12 / 0.21 | Lick | — |
| muka | Muka | Tierra | 17 | 24 | 56 | 37 / 32 | 40–49 | 5 / 5 | 1.83 / 0.35 / 0.35 | Earth Attack | — |
| scorpion | Scorpion | Fuego | 24 | 23 | 105 | 56 / 48 | 80–91 | 12 / 5 | 1.17 / 0.16 / 0.25 | Poison Attack | id poison, cast 1.12, chance 0.18, range 155, cooldown 7 |
| pecopeco | Peco Peco | Fuego | 19 | 29 | 123 | 46 / 32 | 50–64 | 0 / 0 | 1.32 / 0.18 / 0.25 | Piercing Attack | charge → spray → bash |
| hode | Hode | Tierra | 26 | 30 | 65 | 75 / 52 | 86–104 | 0 / 30 | 1.76 / 0.26 / 0.33 | Earth Attack | — |
| sand_man | Sandman | Tierra | 34 | 35 | 75 | 72 / 68 | 103–126 | 10 / 15 | 1.67 / 0.29 / 0.34 | Sleep Attack | id earth, cast 1.22, chance 0.21, range 180, cooldown 6 |
| golem | Golem | Neutral | 25 | 46 | 60 | 40 / 40 | 175–187 | 35 / 0 | 2.28 / 0.52 / 0.43 | — | stun → wall → earth |
| phreeoni | Phreeoni | Neutral | 69 | por etapa | 98 | 134 / 104 | 880–1030 | 10 / 20 | 1.11 / 0.24 / 0.25 | — | longTongue → crater → duneBanks → burrow → gravityWell → aftershock → desertHeal |
| desert_wolf | Desert Wolf | Fuego | 27 | 34 | 151 | 83 / 54 | 112–134 | 0 / 10 | 1.02 / 0.12 / 0.18 | Fire Attack | predator → sandCone → rebound → nip → tusk |
| kobold_2 | Kobold (martillo) | Veneno | 38 | 35 | 81 | 87 / 68 | 86–109 | 18 / 9 | 1.65 / 0.34 / 0.4 | — | — |
| kobold_3 | Kobold (maza) | Fuego | 40 | 27 | 116 | 92 / 81 | 71–95 | 11 / 8 | 1.48 / 0.24 / 0.3 | — | — |
| kobold_archer | Kobold Archer | Fuego | 42 | 20 | 83 | 111 / 78 | 85–115 | 7 / 6 | 1.75 / 0.32 / 0.3 | — | — |
| orc_skeleton | Orc Skeleton | Muerto viviente | 33 | 39 | 54 | 71 / 51 | 96–121 | 12 / 9 | 2.05 / 0.45 / 0.4 | — | — |
| steel_chonchon | Steel Chonchon | Viento | 30 | 17 | 121 | 68 / 70 | 43–60 | 10 / 4 | 1.44 / 0.21 / 0.23 | — | — |
| argos | Argos | Veneno | 35 | 27 | 87 | 89 / 61 | 71–96 | 9 / 8 | 1.6 / 0.28 / 0.3 | — | — |
| argiope | Argiope | Veneno | 46 | 46 | 65 | 99 / 74 | 112–148 | 17 / 11 | 1.93 / 0.4 / 0.4 | — | — |
| poison_toad | Poison Toad | Veneno | 43 | 28 | 99 | 102 / 78 | 77–111 | 10 / 10 | 1.58 / 0.33 / 0.34 | — | — |
| hunter_fly | Hunter Fly | Viento | 48 | 22 | 130 | 110 / 102 | 80–111 | 8 / 11 | 1.26 / 0.23 / 0.25 | — | — |
| ghoul | Ghoul | Muerto viviente | 44 | 37 | 86 | 93 / 66 | 101–131 | 9 / 12 | 1.87 / 0.33 / 0.38 | — | — |
| nightmare | Nightmare | Fantasma | 50 | 38 | 119 | 113 / 97 | 105–137 | 13 / 23 | 1.55 / 0.28 / 0.34 | — | — |
| orc_baby | Orc Baby | Tierra | 21 | 16 | 105 | 45 / 33 | 31–37 | 5 / 5 | 1.38 / 0.14 / 0.21 | — | — |
| kobold_1 | Kobold | Viento | 36 | 20 | 112 | 76 / 62 | 57–81 | 10 / 5 | 1.27 / 0.16 / 0.21 | Wind Attack | — |
| ork_warrior | Orc Warrior | Tierra | 24 | 26 | 94 | 58 / 48 | 68–82 | 10 / 5 | 1.63 / 0.29 / 0.31 | Earth Attack | — |
| orc_lady | Orc Lady | Tierra | 31 | 25 | 117 | 80 / 59 | 85–105 | 10 / 10 | 1.05 / 0.15 / 0.2 | Piercing Attack | bash → arrows → charge |
| orc_archer | Orc Archer | Tierra | 49 | 18 | 78 | 114 / 80 | 90–118 | 5 / 5 | 1.94 / 0.35 / 0.31 | — | id arrows, cast 1.05, chance 1, range 255, cooldown 5 |
| orc_zombie | Orc Zombie | Muerto viviente | 24 | 36 | 42 | 48 / 36 | 90–110 | 5 / 10 | 2.42 / 0.55 / 0.44 | Dark Attack | — |
| high_orc | High Orc | Fuego | 52 | 35 | 104 | 110 / 98 | 134–166 | 15 / 5 | 1.13 / 0.21 / 0.24 | Fire Attack | id flame, cast 1.18, chance 0.18, range 180, cooldown 6 |
| ork_hero | Orc Hero | Tierra | 77 | por etapa | 112 | 157 / 127 | 810–1110 | 25 / 20 | 1.08 / 0.21 / 0.22 | Earth Attack | armorCut → earthCross → heroLeap → shieldRush |
| orc_lord | Orc Lord | Tierra | 74 | por etapa | 118 | 149 / 129 | 930–1250 | 20 / 25 | 1.01 / 0.18 / 0.23 | Piercing Attack | faults → shieldBreak → hammerArc → battalion → coldVolley → earthCross → shieldRush → sideVolley |
| kobold_leader | Kobold Leader | Viento | 65 | 285 | 128 | 130 / 108 | 160–190 | 15 / 10 | 1.02 / 0.14 / 0.23 | — | ranks → shieldRush → hammerArc |
| rocker | Rocker | Tierra | 9 | 21 | 63 | 23 / 18 | 24–29 | 5 / 10 | 1.86 / 0.34 / 0.3 | Earth Attack | id earth, cast 1.25, chance 0.16, range 165, cooldown 6 |
| roda_frog | Roda Frog | Agua | 5 | 19 | 49 | 15 / 10 | 11–14 | 0 / 5 | 2.02 / 0.33 / 0.4 | Water Attack | id water, cast 1.45, chance 0.12, range 154, cooldown 8 |
| creamy | Creamy | Viento | 16 | 15 | 143 | 32 / 56 | 53–64 | 0 / 30 | 1.14 / 0.13 / 0.18 | Wind Attack | — |
| vocal | Vocal | Tierra | 18 | 168 | 82 | 71 / 46 | 71–82 | 10 / 30 | 1.08 / 0.22 / 0.23 | Earth Attack | earth → spray → roots |
| smokie | Smokie | Tierra | 18 | 23 | 75 | 44 / 36 | 61–72 | 0 / 10 | 1.58 / 0.23 / 0.27 | Lick | — |
| yoyo | Yoyo | Tierra | 21 | 26 | 92 | 53 / 45 | 71–82 | 0 / 0 | 1.05 / 0.13 / 0.22 | Piercing Attack | id bash, cast 0.9, chance 0.1, range 140, cooldown 7 |
| zombie | Zombie | Muerto viviente | 15 | 36 | 33 | 30 / 23 | 67–79 | 0 / 10 | 2.61 / 0.58 / 0.6 | Dark Attack | — |
| vagabond_wolf | Vagabond Wolf | Tierra | 24 | 245 | 142 | 74 / 69 | 135–159 | 10 / 0 | 1.05 / 0.16 / 0.2 | Piercing Attack | howl → alphaRush → tusk → returnRush |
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
| choco | Choco | Fuego | 19 | por etapa | 103 | 51 / 43 | 67–96 | 0 / 10 | 1.34 / 0.22 / 0.31 | — | pitcher → fireball → sideHop → stone → barrage |
| savage | Savage | Tierra | 22 | 28 | 93 | 47 / 37 | 110–145 | 14 / 4 | 1.48 / 0.33 / 0.36 | — | — |
| cat_o_nine_tail | Cat o' Nine Tails | Fuego | 27 | por etapa | 115 | 69 / 59 | 145–190 | 6 / 18 | 1.17 / 0.21 / 0.28 | — | ambush → guided → mammonite → fanSlash → blink → mirage |
| mastering | Mastering | Agua | 2 | por etapa | 73 | 19 / 4 | 18–24 | 0 / 10 | 1.07 / 0.32 / 0.37 | — | court → feast → feastJump → bounce → rebound → ripples |
| eclipse | Eclipse | Neutral | 6 | por etapa | 125 | 17 / 42 | 20–26 | 0 / 40 | 1.46 / 0.13 / 0.2 | Lick | zigHop → interceptHop → nip → blink |
| angeling | Angeling | Sagrado | 20 | por etapa | 91 | 88 / 70 | 120–195 | 0 / 70 | 1.07 / 0.24 / 0.25 | — | halo → holyCross → grace → judgment |
| king | King Poring | Agua | 35 | por etapa | 78 | 85 / 85 | 189–243 | 20 / 20 | 1.63 / 0.35 / 0.3 | — | bounce → royalWave → court → jellyFan → pincer → feast → feastJump → rebound → royalSlam → sticky |
| poison_spore | Poison Spore | Veneno | 19 | 18 | 64 | 43 / 38 | 89–101 | 0 / 0 | 1.67 / 0.29 / 0.38 | Poison Attack | — |
| elder_wilow | Elder Willow | Fuego | 20 | 25 | 56 | 58 / 40 | 58–70 | 10 / 30 | 1.37 / 0.34 / 0.33 | — | — |
| bigfoot | Bigfoot | Tierra | 25 | 36 | 80 | 45 / 50 | 198–220 | 10 / 0 | 1.26 / 0.38 / 0.28 | Earth Attack | — |
| eddga | Eddga | Fuego | 65 | por etapa | 109 | 155 / 135 | 1215–1565 | 15 / 15 | 1.34 / 0.21 / 0.28 | Bleeding | claw → bearLeap → backhand → fireBanks → hunt → magnumWave |

Ajustes de campo tras aplicar la dificultad. Los aumentos de DEF, MDEF y FLEE son puntos. Guardianes, eventos y formas alternativas tienen ajustes adicionales en [Sprint 22](SPRINT_22.md).

| Especie | HP × | DEF + | MDEF + | FLEE + |
| --- | --- | --- | --- | --- |
| poring | 1 | 0 | 0 | 0 |
| fabre | 1.4 | 0 | 0 | 0 |
| lunatic | 1 | 0 | 0 | 0 |
| hornet | 1.18 | 0 | 4 | 14 |
| rocker | 1.575 | 0 | 0 | 0 |
| roda_frog | 1.4125 | 0 | 0 | 0 |
| creamy | 1.18 | 0 | 4 | 14 |
| wilow | 2.35 | 4 | 0 | -8 |
| zombie | 2.35 | 4 | 0 | -8 |
| spore | 2.35 | 4 | 0 | -8 |
| smokie | 1.8 | 0 | 0 | 0 |
| yoyo | 1.18 | 0 | 4 | 14 |
| wolf | 4 | 2 | 0 | 5 |
| savage | 2.35 | 4 | 0 | -8 |
| elder_wilow | 1.55 | 0 | 17 | 3 |
| poison_spore | 1.6625 | 0 | 0 | 0 |
| bigfoot | 2.35 | 4 | 0 | -8 |
| picky | 1 | 0 | 0 | 0 |
| drops | 1 | 0 | 0 | 0 |
| muka | 1.725 | 6 | 0 | 0 |
| desert_wolf_b | 1 | 0 | 0 | 0 |
| pecopeco | 2.35 | 4 | 0 | -8 |
| andre | 1.75 | 14 | 4 | -6 |
| piere | 1.75 | 14 | 4 | -6 |
| deniro | 1.75 | 14 | 4 | -6 |
| vitata | 1.55 | 0 | 17 | 3 |
| ant_egg | 1.75 | 14 | 4 | -6 |
| scorpion | 1.65 | 0 | 0 | 0 |
| golem | 1.75 | 14 | 4 | -6 |
| hode | 1.875 | 0 | 0 | 0 |
| sand_man | 1.55 | 0 | 17 | 3 |
| frilldora | 1.825 | 0 | 0 | 0 |
| side_winder | 1.18 | 0 | 4 | 14 |
| metaller | 1.625 | 0 | 0 | 0 |
| mummy | 2.35 | 4 | 0 | -8 |
| verit | 1.825 | 0 | 0 | 0 |
| desert_wolf | 1.9 | 0 | 0 | 0 |
| orc_baby | 1 | 0 | 0 | 0 |
| kobold_1 | 1.8 | 0 | 0 | 0 |
| ork_warrior | 1.75 | 14 | 4 | -6 |
| orc_archer | 1.6625 | 0 | 0 | 0 |
| orc_lady | 1.6625 | 0 | 0 | 0 |
| orc_zombie | 2.35 | 4 | 0 | -8 |
| high_orc | 2.35 | 4 | 0 | -8 |
| kobold_2 | 1.75 | 14 | 4 | -6 |
| kobold_3 | 1.7375 | 0 | 0 | 0 |
| kobold_archer | 1.5375 | 0 | 0 | 0 |
| orc_skeleton | 1.575 | 0 | 0 | 0 |
| steel_chonchon | 1.18 | 0 | 4 | 14 |
| argos | 1.6625 | 6 | 0 | 0 |
| argiope | 2.35 | 4 | 0 | -8 |
| poison_toad | 1.5875 | 0 | 0 | 0 |
| hunter_fly | 1.18 | 0 | 4 | 14 |
| ghoul | 1.55 | 0 | 17 | 3 |
| nightmare | 1.55 | 0 | 17 | 3 |

| ID | Base / Job | Material | Exclusivo | Recuperación | Equipo | Carta +0 | Posición | Mejora | Efectos |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| vadon | 10 / 7 | shell | — | — | guard, scubamask | VIT +2 | Escudo | +1 % por nivel | stats {"vit":2} |
| hydra | 8 / 5 | mucus | — | — | whip, scubamask | STR +2 | Arma | +1 % por nivel | stats {"str":2} |
| kukre | 6 / 4 | antenna | — | — | sandals, scubamask | AGI +2 | Accesorio | +1 % por nivel | stats {"agi":2} |
| marina | 10 / 7 | jelly | — | — | robe, aquarobe | INT +2 | Arma | +1 % por nivel | stats {"int":2} |
| plankton | 6 / 4 | spores | — | — | staff | LUK +2 | Arma | +1 % por nivel | stats {"luck":2} |
| cornutus | 13 / 9 | shell | — | — | mail, aquarobe | VIT +2 | Armadura | +1 % por nivel | stats {"vit":2} |
| obeaune | 16 / 11 | mucus | — | — | rosary, aquarobe | INT +2 | Accesorio | +1 % por nivel | stats {"int":2} |
| marse | 16 / 11 | mucus | — | — | muffler, aquashoes | AGI +2 | Capa | +1 % por nivel | stats {"agi":2} |
| merman | 24 / 16 | fang | — | — | lance, aquashoes | VIT +2 | Calzado | +1 % por nivel | stats {"vit":2} |
| farmiliar | 6 / 4 | fang | — | — | stiletto | AGI +2 | Arma | +1 % por nivel | stats {"agi":2} |
| skeleton | 8 / 5 | iron | — | — | blade, mortsash | STR +2 | Arma | +1 % por nivel | stats {"str":2} |
| skel_archer | 14 / 9 | feather | — | — | gakkung | DEX +2 | Arma | +1 % por nivel | stats {"dex":2} |
| skel_soldier | 14 / 9 | iron | — | — | mail, mortsash | LUK +2 | Arma | +1 % por nivel | stats {"luck":2} |
| drainliar | 12 / 8 | fang | — | — | katar, earint | AGI +2 | Arma | +1 % por nivel | stats {"agi":2} |
| eggyra | 12 / 8 | jelly | — | — | boots, earint | INT +2 | Calzado | +1 % por nivel | stats {"int":2} |
| munak | 14 / 9 | claw | — | — | guard, earint | VIT +2 | Escudo | +1 % por nivel | stats {"vit":2} |
| bon_gun | 16 / 11 | iron | — | — | blade, mortsash | STR +2 | Accesorio | +1 % por nivel | stats {"str":2} |
| nine_tail | 23 / 15 | claw | — | — | muffler, foxmask | AGI +2 | Capa | +1 % por nivel | stats {"agi":2} |
| skeleton_general | 20 / 13 | iron | — | — | lance, matyrchain | STR +2 | Arma | +1 % por nivel | stats {"str":2} |
| am_mut | 15 / 10 | claw | — | — | boots, foxmask, matyrchain | AGI +2 | Calzado | +1 % por nivel | stats {"agi":2} |
| gajomart | 16 / 11 | antenna | — | — | staff, matyrchain | INT +2 | Calzado | +1 % por nivel | stats {"int":2} |
| drops | 6 / 4 | jelly | — | — | sandals | DEX +1 | Arma | +1 % por nivel | stats {"dex":1} |
| andre | 11 / 7 | shell | — | — | guard, spear | STR +2 | Arma | +1 % por nivel | stats {"str":2}, effects {"normal":8} |
| piere | 11 / 7 | shell | — | — | glove | AGI +2 | Armadura | +1 % por nivel | stats {"agi":2}, effects {"physicalGuard":4} |
| deniro | 12 / 8 | iron | — | — | mail, jur | VIT +2 | Escudo | +1 % por nivel | stats {"vit":2}, effects {"areaGuard":6} |
| vitata | 14 / 9 | clover | — | honey | clip | INT +2 | Accesorio | +1 % por nivel | stats {"int":2}, effects {"healing":10} |
| ant_egg | 6 / 4 | shell | — | — | boots | HP +28 | Escudo | +1 % por nivel | hp 28, effects {"hp":4} |
| frilldora | 16 / 10 | hide | — | — | muffler | AGI +3 | Capa | +1 % por nivel | stats {"agi":3}, effects {"recovery":6} |
| metaller | 15 / 9 | antenna | — | — | whip | SP +14 | Cabeza | +1 % por nivel | sp 14, effects {"shotGuard":5} |
| side_winder | 18 / 11 | fang | — | — | katar, huuma, thiefcoat, damascus | CRIT +3 % | Arma | +1 % por nivel | crit 3, effects {"poisoned":6} |
| mummy | 19 / 12 | iron | — | — | guard | DEX +3 | Arma | +1 % por nivel | stats {"dex":3}, effects {"pierce":5} |
| verit | 18 / 12 | claw | — | — | shoes | HP +35 | Calzado | +1 % por nivel | hp 35, effects {"speed":3} |
| ancient_mummy | 312 / 204 | iron | — | — | fullplate, stoneguard | VIT +4 | Escudo | +1 % por nivel | stats {"vit":4}, effects {"heavyGuard":6} |
| maya | 325 / 210 | shell | — | — | mirror, gatling, seal, spear | HP +58 | Escudo | +1 % por nivel | hp 58, effects {"summon":10} |
| scorpion_king | 312 / 204 | tail | — | — | criticalring, execution | CRIT +5 % | Accesorio | +1 % por nivel | crit 5, effects {"venom":25} |
| picky | 6 / 4 | feather | — | — | coat, sandals, glove | STR +1 · daño físico +2 % | Armadura | +1 % por nivel | stats {"str":1}, attack 2 |
| desert_wolf_b | 8 / 5 | fluff | — | — | boots, leather | INT +2 | Cabeza | +1 % por nivel | stats {"int":2} |
| muka | 9 / 5 | root | needle | honey | wand, gladius, katar, arcwand, shoes | HP +18 · VIT +1 | Calzado | +1 % por nivel | hp 18, stats {"vit":1} |
| scorpion | 12 / 8 | sting | tail | — | stiletto, crossbow, staff, assassindagger, whip, damascus | Concede Envenom 1 | Arma | +0,2 % de daño físico cada 10 niveles | skill tf_invenom |
| pecopeco | 13 / 8 | feather | plume | — | lance, stiletto, crossbow, composite, revolver, pike | HP +25 | Armadura | +1 % por nivel | hp 25 |
| hode | 14 / 9 | mucus | wormhide | — | muffler, buckler, angeldagger | VIT +2 · SP +5 | Capa | +1 % por nivel | stats {"vit":2}, sp 5 |
| sand_man | 16 / 9 | iron | sand | — | staff, muffler, katar, skullstaff, earring, icefalchion | INT +2 · SP +8 | Arma o Armadura | +1 % por nivel | stats {"int":2}, sp 8, effects {"slowRes":25} |
| golem | 16 / 10 | iron | — | — | guard, mail, survivalrod, orcbow, mirror, fullplate, buckler, battleaxe, knuckle, shotgun, stoneguard, safety | VIT +3 · HP +16 | Escudo | +1 % por nivel | stats {"vit":3}, hp 16, effects {"heavyGuard":12} |
| phreeoni | 760 / 410 | ore | — | — | survivalrod, firekatar, excalibur, gakkung, gladius, criticalring, goldring, rosewhip, grenadeLauncher, stoneguard, infiltrator | DEX +6 · crítico +3 % | Arma | +1 % por nivel | stats {"dex":6}, crit 3, effects {"controlled":12} |
| desert_wolf | 18 / 11 | claw | — | — | firekatar, gladius, gakkung, katana, staff, assassindagger, claymore | Daño físico +7 % · STR +1 | Arma o Armadura | +1 % por nivel | attack 7, stats {"str":1} |
| kobold_2 | 13 / 8 | claw | — | — | guard, saber, boots | HP +35 · VIT +1 | Accesorio | +1 % por nivel | hp 35, stats {"vit":1}, effects {"heavy":5} |
| kobold_3 | 13 / 8 | claw | — | — | stiletto, brooch, criticalring | Crítico +3 % · AGI +1 | Accesorio | +1 % por nivel | crit 3, stats {"agi":1}, effects {"haste":3} |
| kobold_archer | 13 / 8 | feather | — | — | gakkung, elvenbow, glove, expert | DEX +2 · HP +15 | Calzado | +1 % por nivel | stats {"dex":2}, hp 15, effects {"shotRange":6} |
| orc_skeleton | 15 / 9 | ore | — | — | guard, mirror, skullstaff | VIT +2 · HP +20 | Arma | +1 % por nivel | stats {"vit":2}, hp 20, effects {"physicalGuard":4} |
| steel_chonchon | 9 / 6 | feather | — | — | boots, muffler, clip | Esquiva perfecta +2 % · AGI +1 | Armadura | +1 % por nivel | dodge 2, stats {"agi":1}, effects {"speed":3} |
| argos | 13 / 8 | spores | — | — | clip, boots, glove | DEX +1 · AGI +2 | Capa | +1 % por nivel | stats {"dex":1,"agi":2}, effects {"slowRes":12} |
| argiope | 17 / 10 | sting | — | — | guard, fullplate, mirror, charm | HP +50 · VIT +1 | Escudo | +1 % por nivel | hp 50, stats {"vit":1}, effects {"poisonRes":15} |
| poison_toad | 14 / 9 | spores | — | — | rosary, muffler, clip | INT +2 · VIT +1 | Capa | +1 % por nivel | stats {"int":2,"vit":1}, effects {"poisoned":5} |
| hunter_fly | 14 / 9 | feather | — | — | stiletto, firekatar, gladius, huuma, huntersmark | Daño físico +4 % · AGI +1 | Arma | +1 % por nivel | attack 4, stats {"agi":1}, effects {"leech":1} |
| ghoul | 15 / 9 | spores | — | — | skullstaff, rosary, saber, bible | HP +35 · STR +1 | Cabeza | +1 % por nivel | hp 35, stats {"str":1}, effects {"sustain":2} |
| nightmare | 17 / 10 | claw | — | — | rosary, survivalrod, silkrobe, spiritual, infiltrator | INT +2 · AGI +1 | Cabeza | +1 % por nivel | stats {"int":2,"agi":1}, effects {"chargeGuard":7} |
| orc_baby | 8 / 5 | fluff | — | potion | boots, leather | Esquiva perfecta +3 % · HP +10 | Capa | +1 % por nivel | dodge 3, hp 10 |
| kobold_1 | 10 / 6 | claw | hammer | — | clip, stiletto, boots, criticalring, brooch | Crítico +4 % · STR +1 | Accesorio | +1 % por nivel | crit 4, stats {"str":1} |
| ork_warrior | 13 / 8 | iron | orcFang | — | katana, claymore, buckler, shield | STR +2 · VIT +1 | Escudo | +1 % por nivel | stats {"str":2,"vit":1}, effects {"physicalGuard":8} |
| orc_lady | 14 / 9 | clover | — | — | gakkung, muffler, clip, silkrobe, rosewhip, shotgun | Daño físico +5 % · AGI +1 | Arma | +1 % por nivel | attack 5, stats {"agi":1} |
| orc_archer | 12 / 9 | feather | — | — | orcbow, elvenbow, glove, rifle, shield | DEX +3 | Cabeza | +1 % por nivel | stats {"dex":3}, effects {"projectile":8} |
| orc_zombie | 15 / 9 | spores | orcNail | — | guard, skullstaff, rosary | Concede Detoxify | Escudo | +2 HP cada 10 niveles | skill detox |
| high_orc | 18 / 12 | iron | orcMark | — | mail, orcbow, lance, gakkung, fullplate, saber, battleaxe, crossshield, berserker, fireblend | Concede Magnum Break 1 | Arma | +0,2 % de daño físico cada 10 niveles | skill sm_magnum |
| ork_hero | 340 / 220 | ore | — | — | excalibur, angelguard, survivalrod, orcbow, firekatar, claymore, goldring, gatling, crossshield, seal, muramasa | VIT +4 · esquiva perfecta +3 % | Cabeza | +1 % por nivel | stats {"vit":4}, dodge 3 |
| orc_lord | 900 / 475 | ore | — | — | lance, firekatar, excalibur, survivalrod, orcbow, gladius, fullplate, saber, muffler, criticalring, boots, grenadeLauncher, expert, execution, muramasa | STR +3 · daño físico +9 % | Arma | +1 % por nivel | stats {"str":3}, attack 9, effects {"wave":100} |
| kobold_leader | 290 / 186 | claw | — | — | katar, staff, lance, gakkung, criticalring, assassindagger, mirror, formal | Crítico +5 % · con Kobold, FLEE +18 | Arma o Armadura | +1 % por nivel | pair kobold_1, crit 5 |
| rocker | 8 / 5 | clover | antenna | — | stiletto, composite, glove, violin | DEX +1 · daño físico +2 % | Armadura | +1 % por nivel | stats {"dex":1}, attack 2, effects {"haste":6} |
| roda_frog | 6 / 5 | mucus | webfoot | — | guard, tidal, sandals | HP +15 · SP +5 | Arma o Armadura | +1 % por nivel | hp 15, sp 5, effects {"hp":4,"sp":4} |
| creamy | 11 / 7 | feather | wingDust | — | muffler, tidal, clip, stiletto, earring | AGI +2 | Arma o Armadura | +1 % por nivel | stats {"agi":2}, effects {"hasteHit":8} |
| vocal | 110 / 88 | clover | — | — | katar, boots, katana, crossbow, staff, harp | VIT +2 · con Rocker, FLEE +18 | Cabeza | +1 % por nivel | stats {"vit":2}, pair rocker |
| smokie | 10 / 6 | fluff | leaf | — | stiletto, brooch, thiefcoat | Concede Hiding 1 para evadir golpes | Accesorio | +0,1 % de esquiva cada 10 niveles | skill tf_hiding, effects {"dodge":5} |
| yoyo | 13 / 8 | claw | — | — | boots, katar, muffler, goldring, whip | AGI +1 · esquiva perfecta +4 % | Accesorio | +1 % por nivel | stats {"agi":1}, dodge 4 |
| zombie | 12 / 7 | spores | fang | — | mail, firekatar, lance, rosary, skullstaff, morningstar | HP +14 | Armadura | +1 % por nivel | hp 14 |
| vagabond_wolf | 247 / 176 | claw | — | — | firekatar, gakkung, survivalrod, lance, gladius, elvenbow, leather, rifle, icefalchion | Daño físico +5 % · crítico +3 % | Arma | +1 % por nivel | attack 5, crit 3 |
| mimic | 45 / 35 | feather | — | — | clip, guard, gladius, boots, criticalring, poringpack, harp, medal | 0,4 % base por baja de encontrar una caja de materiales | Accesorio | +1 % por nivel | — |
| poring | 2 / 1 | jelly | largejelly | potion | coat, guard, clip, angelguard, sandals, poringpack, axe, ring | LUK +2 · esquiva perfecta +1 % | Arma o Armadura | +1 % por nivel | stats {"luck":2}, dodge 1, effects {"pickup":15} |
| fabre | 3 / 2 | fluff | shell | — | blade, katana, boots, gladius, hood, saber, mace, necklace | VIT +1 · HP +12 | Arma o Armadura | +1 % por nivel | stats {"vit":1}, hp 12, effects {"hp":5} |
| lunatic | 6 / 2 | clover | — | potion | robe, muffler, wand, dagger, leather | LUK +1 · crítico y esquiva perfecta +1 % | Accesorio | +1 % por nivel | stats {"luck":1}, crit 1, dodge 1, effects {"crit":3} |
| hornet | 9 / 6 | sting | — | honey | bow, crossbow, glove, pike | STR +1 · daño físico +3 % | Arma o Armadura | +1 % por nivel | stats {"str":1}, attack 3, effects {"pierceShot":40} |
| wilow | 5 / 4 | root | — | — | rod, wand, staff, earring, arcwand | SP +12 | Cabeza | +1 % por nivel | sp 12 |
| spore | 7 / 5 | spores | fungus | — | robe, clip, boots, shoes, silkrobe | VIT +2 | Calzado | +1 % por nivel | stats {"vit":2} |
| poporing | 8 / 4 | mucus | — | potion | mail, muffler, guard, brooch | Activa Detoxify ante veneno o lentitud | Calzado | +2 HP cada 10 niveles | skill detox, effects {"venom":30} |
| wolf | 12 / 7 | claw | hide | — | coat, katana, gakkung, leather, saber, knuckle, huntersmark, jur | Daño físico +8 % · crítico +1 % | Arma | +1 % por nivel | attack 8, crit 1 |
| toad | 30 / 10 | webfoot | — | potion | mail, angelguard, gladius, poringpack, ring, necklace | HP +18 | Capa | +1 % por nivel | hp 18 |
| dragon_fly | 60 / 55 | sting | — | honey | bow, crossbow, composite | AGI +2 | Calzado | +1 % por nivel | stats {"agi":2} |
| deviling | 163 / 144 | feather | — | — | rod, angelguard, staff, angeldagger, arcaneloop | INT +2 · SP +8 | Capa | +1 % por nivel | stats {"int":2}, sp 8 |
| choco | 95 / 75 | claw | — | — | bow, formal | DEX +2 | Accesorio | +1 % por nivel | stats {"dex":2} |
| savage | 13 / 8 | hide | — | — | mail | VIT +2 | Armadura | +1 % por nivel | stats {"vit":2} |
| cat_o_nine_tail | 240 / 155 | claw | — | honey | blade, arcaneloop | Crítico +3 | Accesorio | +1 % por nivel | crit 3 |
| mastering | 30 / 10 | jelly | — | potion | mail, angelguard, gladius, poringpack, ring, necklace | LUK +1 · con Poring, FLEE +18 | Capa | +1 % por nivel | stats {"luck":1}, pair poring |
| eclipse | 60 / 55 | feather | — | potion | bow, crossbow, composite | VIT +1 · con Lunatic, FLEE +18 | Capa | +1 % por nivel | stats {"vit":1}, pair lunatic |
| angeling | 163 / 144 | feather | — | — | rod, angelguard, staff, angeldagger, arcaneloop | Daño mágico recibido −25 % | Armadura | +1 % por nivel | — |
| king | 420 / 220 | jelly | — | — | blade, excalibur, katana, gakkung, criticalring, medal | Corte real · +12 % de daño contra jefes | Arma | +1 % por nivel | effects {"kingPulse":80} |
| poison_spore | 10 / 6 | spores | — | — | bow, gakkung, orcbow, silkrobe, charm | Concede Envenom 1 · si ya lo tienes, +1 rango | Armadura | +0,2 % de daño físico cada 10 niveles | skill tf_invenom |
| elder_wilow | 12 / 7 | root | — | — | mail, grimoire, survivalrod, staff, arcwand, bible, spiritual | INT +2 | Arma o Armadura | +1 % por nivel | stats {"int":2}, effects {"magic":8} |
| bigfoot | 15 / 9 | claw | — | honey | blade, lance, boots, tidal, mirror, morningstar, safety | −30 % de daño de insectos | Escudo | +1 % por nivel | — |
| eddga | 650 / 350 | claw | — | honey | rod, excalibur, orcbow, survivalrod, lance, elvenbow, shoes, berserker, fireblend | Endure permanente · inmune a ralentización · HP −20 % | Calzado | +1 HP cada 10 niveles | effects {"trail":30} |


## Fichas de referencia de RO

Cada ID enlaza a RateMyServer Pre-Renewal salvo King Poring (Renewal). Los valores jugables están en [Enemigos](#enemigos). Las habilidades y el botín son ejemplos de referencia. Un asterisco marca un objeto sin icono vinculado en este catálogo.

Afinidades originales en % contra Neutral, Agua, Tierra, Fuego, Viento, Veneno, Sagrado, Sombra, Fantasma y Muerto viviente, en ese orden. El combate adapta los grados altos y mantiene Agua para King Poring.

| ID RO | Especie | Nv. | HP | STR AGI VIT INT DEX LUK | ATQ | DEF / MDEF | Alcance | Raza / tamaño | Propiedad | Afinidades | Habilidades | Botín |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [1066](https://ratemyserver.net/index.php?mob_id=1066&page=mob_db) | Vadon | 19 | 1017 | 1 19 16 10 36 15 | 74–85 | 20 / 0 | 1 | Fish / Small | Agua 1 | 100 25 100 50 175 100 100 100 100 100 | Auto Guard, Stun Attack, Water Attribute Attack | Blue Gemstone&#42;, Rough Elunium&#42;, Garlet&#42; |
| [1068](https://ratemyserver.net/index.php?mob_id=1068&page=mob_db) | Hydra | 14 | 660 | 1 14 14 0 40 2 | 22–28 | 0 / 40 | 7 | Plant / Small | Agua 2 | 100 0 100 25 175 75 100 100 75 75 | — | Tentacle&#42;, Sticky Mucus (mucus) |
| [1070](https://ratemyserver.net/index.php?mob_id=1070&page=mob_db) | Kukre | 11 | 507 | 1 11 11 5 16 2 | 28–37 | 15 / 0 | 1 | Fish / Small | Agua 1 | 100 25 100 50 175 100 100 100 100 100 | Water Attribute Attack | Red Herb&#42;, Monster's Feed&#42;, Earthworm the Dude&#42; |
| [1141](https://ratemyserver.net/index.php?mob_id=1141&page=mob_db) | Marina | 21 | 2087 | 1 21 21 0 36 10 | 84–106 | 0 / 5 | 1 | Plant / Small | Agua 2 | 100 0 100 25 175 75 100 100 75 75 | Defense disregard attack, Water Attribute Attack | Deadly Noxious Herb&#42;, Blue Gemstone&#42;, Sticky Mucus (mucus) |
| [1161](https://ratemyserver.net/index.php?mob_id=1161&page=mob_db) | Plankton | 10 | 354 | 1 10 10 0 15 0 | 26–31 | 0 / 5 | 1 | Plant / Small | Agua 3 | 100 -25 100 0 200 50 100 100 50 50 | Water Attribute Attack | Dew Laden Moss&#42;, Concentration Potion&#42;, Empty Bottle&#42; |
| [1067](https://ratemyserver.net/index.php?mob_id=1067&page=mob_db) | Cornutus | 23 | 1620 | 1 23 23 5 36 12 | 109–131 | 30 / 0 | 1 | Fish / Small | Agua 1 | 100 25 100 50 175 100 100 100 100 100 | Auto Guard, Keeping, Water Attribute Attack | Blue Gemstone&#42;, Rough Elunium&#42;, Scell&#42; |
| [1044](https://ratemyserver.net/index.php?mob_id=1044&page=mob_db) | Obeaune | 31 | 3952 | 1 31 31 55 74 85 | 141–165 | 0 / 40 | 1 | Fish / Medium | Agua 2 | 100 0 100 25 175 75 100 100 75 75 | Lex Divina, Water Attribute Attack | Aquamarine&#42;, Witherless Rose&#42;, Heart of Mermaid&#42; |
| [1144](https://ratemyserver.net/index.php?mob_id=1144&page=mob_db) | Marse | 31 | 5034 | 1 31 25 5 52 30 | 211–252 | 0 / 5 | 1 | Fish / Small | Agua 2 | 100 0 100 25 175 75 100 100 75 75 | Blind Attack, Water Attribute Attack | Grape&#42;, Blue Gemstone&#42;, Aquamarine&#42; |
| [1264](https://ratemyserver.net/index.php?mob_id=1264&page=mob_db) | Merman | 53 | 14690 | 72 45 46 35 60 55 | 482–964 | 10 / 35 | 2 | Demi-Human / Medium | Agua 3 | 100 -25 100 0 200 50 100 100 50 50 | Pierce, Stand off attack, Water Attribute Attack | Holy Water&#42;, Lemon&#42;, Aquamarine&#42; |
| [1005](https://ratemyserver.net/index.php?mob_id=1005&page=mob_db) | Familiar | 8 | 155 | 1 12 8 5 28 0 | 20–28 | 0 / 0 | 1 | Brute / Small | Sombra 1 | 100 100 100 100 100 50 125 0 75 0 | Blind Attack, Shadow Attribute Attack | Red Herb&#42;, Grape&#42;, Fly Wing&#42; |
| [1076](https://ratemyserver.net/index.php?mob_id=1076&page=mob_db) | Skeleton | 10 | 234 | 1 5 10 0 12 0 | 39–47 | 10 / 10 | 1 | Undead / Medium | Muerto viviente 1 | 100 100 100 125 100 -25 150 -25 100 0 | Undead Element Attack | Red Herb&#42;, Jellopy (jelly), Skel-Bone&#42; |
| [1016](https://ratemyserver.net/index.php?mob_id=1016&page=mob_db) | Archer Skeleton | 31 | 3040 | 1 8 14 5 90 5 | 128–153 | 0 / 0 | 9 | Undead / Medium | Muerto viviente 1 | 100 100 100 125 100 -25 150 -25 100 0 | Double Strafing, Undead Element Attack | Red Herb&#42;, Rough Oridecon&#42;, Skel-Bone&#42; |
| [1028](https://ratemyserver.net/index.php?mob_id=1028&page=mob_db) | Soldier Skeleton | 29 | 2334 | 1 15 22 5 40 15 | 221–245 | 10 / 15 | 1 | Undead / Medium | Muerto viviente 1 | 100 100 100 125 100 -25 150 -25 100 0 | Multi-stage Attack, Undead Element Attack | Red Herb&#42;, Rough Oridecon&#42;, Skel-Bone&#42; |
| [1111](https://ratemyserver.net/index.php?mob_id=1111&page=mob_db) | Drainliar | 24 | 1162 | 1 36 24 0 78 0 | 74–84 | 0 / 0 | 1 | Brute / Small | Sombra 2 | 100 75 75 75 75 25 150 -25 50 0 | Blind Attack, Shadow Attribute Attack, Sucking Blood | Red Herb&#42;, Sardonyx&#42;, Rough Oridecon&#42; |
| [1116](https://ratemyserver.net/index.php?mob_id=1116&page=mob_db) | Eggyra | 24 | 633 | 1 36 24 0 32 0 | 85–107 | 20 / 25 | 1 | Formless / Medium | Fantasma 2 | 25 100 100 100 100 75 100 100 150 100 | Blind Attack, Ghost Attribute Attack, Auto Guard | Red Herb&#42;, Pet Incubator&#42;, Concentration Potion&#42; |
| [1026](https://ratemyserver.net/index.php?mob_id=1026&page=mob_db) | Munak | 30 | 2872 | 1 15 20 5 46 15 | 150–230 | 0 / 0 | 1 | Undead / Medium | Muerto viviente 1 | 100 100 100 125 100 -25 150 -25 100 0 | Stun Attack | Amulet&#42;, Daenggie&#42;, Girl's Diary [1]&#42; |
| [1188](https://ratemyserver.net/index.php?mob_id=1188&page=mob_db) | Bongun | 32 | 3520 | 45 15 36 10 48 15 | 220–260 | 0 / 0 | 1 | Undead / Medium | Muerto viviente 1 | 100 100 100 125 100 -25 150 -25 100 0 | Spear Stab, Stun Attack | Yellow Herb&#42;, Yellow Herb&#42;, Amulet&#42; |
| [1180](https://ratemyserver.net/index.php?mob_id=1180&page=mob_db) | Nine Tail | 51 | 7766 | 1 80 46 1 74 85 | 610–734 | 10 / 25 | 1 | Brute / Medium | Fuego 3 | 100 200 0 -25 100 100 100 100 50 50 | Random Attack, Teleportation | Panacea&#42;, Royal Jelly&#42;, Nine Tails&#42; |
| [1290](https://ratemyserver.net/index.php?mob_id=1290&page=mob_db) | Skeleton General | 73 | 17402 | 90 25 40 20 77 25 | 910–1089 | 25 / 25 | 1 | Undead / Medium | Muerto viviente 1 | 100 100 100 125 100 -25 150 -25 100 0 | Multi-stage Attack, Sonic Blow, Splash attack | Yellow Herb&#42;, Rough Oridecon&#42;, Gladius [2]&#42; |
| [1301](https://ratemyserver.net/index.php?mob_id=1301&page=mob_db) | Am Mut | 61 | 12099 | 50 65 40 35 83 45 | 1040–1121 | 50 / 10 | 1 | Demon / Small | Sombra 1 | 100 100 100 100 100 50 125 0 75 0 | Acid Terror, Mammonite, Shadow Attribute Attack | Old Card Album&#42;, Glass Bead&#42;, Rough Elunium&#42; |
| [1309](https://ratemyserver.net/index.php?mob_id=1309&page=mob_db) | Gajomart | 63 | 13669 | 5 34 10 5 75 140 | 917–950 | 85 / 50 | 1 | Formless / Small | Fuego 4 | 100 200 0 -50 100 75 75 75 25 25 | Blind Attack, Strip Weapon, Fire Attribute Attack | Yellow Herb&#42;, Zargon&#42;, Stone Heart&#42; |
| [1113](https://ratemyserver.net/index.php?mob_id=1113&page=mob_db) | Drops | 3 | 55 | 1 3 3 0 12 15 | 10–13 | 0 / 0 | 1 | Plant / Medium | Fuego 1 | 100 150 50 25 100 125 100 100 100 100 | Emotion, Fire Attribute Attack | Jellopy (jelly), Rod &#42;, Sticky Mucus (mucus) |
| [1095](https://ratemyserver.net/index.php?mob_id=1095&page=mob_db) | Andre | 17 | 688 | 1 17 24 20 26 20 | 60–71 | 10 / 0 | 1 | Insect / Small | Tierra 1 | 100 100 100 150 50 125 100 100 100 100 | Emotion, Earth Attribute Attack | Worm Peelings&#42;, Garlet&#42;, Sticky Mucus (mucus) |
| [1160](https://ratemyserver.net/index.php?mob_id=1160&page=mob_db) | Pierre | 18 | 733 | 1 18 26 20 27 15 | 64–75 | 15 / 0 | 1 | Insect / Small | Tierra 1 | 100 100 100 150 50 125 100 100 100 100 | Emotion, Earth Attribute Attack | Worm Peelings&#42;, Garlet&#42;, Sticky Mucus (mucus) |
| [1105](https://ratemyserver.net/index.php?mob_id=1105&page=mob_db) | Deniro | 19 | 760 | 1 19 30 20 43 10 | 68–79 | 15 / 0 | 1 | Insect / Small | Tierra 1 | 100 100 100 150 50 125 100 100 100 100 | Emotion, Earth Attribute Attack | Worm Peelings&#42;, Garlet&#42;, Sticky Mucus (mucus) |
| [1176](https://ratemyserver.net/index.php?mob_id=1176&page=mob_db) | Vitata | 20 | 894 | 1 20 25 65 40 70 | 69–80 | 15 / 20 | 1 | Insect / Small | Tierra 1 | 100 100 100 150 50 125 100 100 100 100 | Aid Potion, Earth Attribute Attack | Yellow Live&#42;, Worm Peelings&#42;, Scell&#42; |
| [1097](https://ratemyserver.net/index.php?mob_id=1097&page=mob_db) | Ant Egg | 4 | 420 | 1 1 1 0 1 20 | 1–2 | 20 / 20 | 0 | Formless / Small | Neutral 3 | 100 100 100 100 100 100 100 100 0 100 | Emotion, Metamorphosis | Phracon&#42;, Shell&#42;, Jellopy (jelly) |
| [1119](https://ratemyserver.net/index.php?mob_id=1119&page=mob_db) | Frilldora | 30 | 2023 | 35 30 38 15 53 30 | 200–239 | 0 / 10 | 1 | Brute / Medium | Fuego 1 | 100 150 50 25 100 125 100 100 100 100 | Cloaking, Multi-stage Attack, Emotion, Fire Attribute Attack | Lizard Scruff&#42;, Elunium Stone&#42;, Reptile Tongue&#42; |
| [1058](https://ratemyserver.net/index.php?mob_id=1058&page=mob_db) | Metaller | 22 | 926 | 1 22 22 20 49 50 | 131–159 | 15 / 30 | 1 | Insect / Medium | Fuego 1 | 100 150 50 25 100 125 100 100 100 100 | Emotion, Fire Attribute Attack, Silence Attack | Boody Red&#42;, Grasshopper's Leg&#42;, Scell&#42; |
| [1037](https://ratemyserver.net/index.php?mob_id=1037&page=mob_db) | Side Winder | 43 | 4929 | 38 43 40 15 115 20 | 240–320 | 5 / 10 | 1 | Brute / Medium | Veneno 1 | 100 100 100 100 100 0 100 50 100 50 | Pierce, Poison Attack, Poison Attribute Attack | Shining Scales&#42;, Zargon&#42;, Oridecon Stone&#42; |
| [1041](https://ratemyserver.net/index.php?mob_id=1041&page=mob_db) | Mummy | 37 | 5176 | 28 19 32 0 63 20 | 305–360 | 0 / 10 | 1 | Undead / Medium | Muerto viviente 2 | 100 100 100 150 100 -50 175 -50 125 0 | Multi-stage Attack, Emotion, Undead Element Attack | Rotten Bandage&#42;, Oridecon Stone&#42;, Mementos&#42; |
| [1032](https://ratemyserver.net/index.php?mob_id=1032&page=mob_db) | Verit | 38 | 5272 | 1 19 38 0 38 20 | 389–469 | 0 / 5 | 1 | Undead / Medium | Muerto viviente 1 | 100 100 100 125 100 -25 150 -25 100 0 | Emotion, Poison Attack, Provocation | Immortal Heart&#42;, Zargon&#42;, Rotten Bandage&#42; |
| [1297](https://ratemyserver.net/index.php?mob_id=1297&page=mob_db) | Ancient Mummy | 64 | 40599 | 28 19 32 5 83 35 | 836–1129 | 27 / 27 | 1 | Undead / Medium | Muerto viviente 2 | 100 100 100 150 100 -50 175 -50 125 0 | Teleport, Undead Element Attack, Dark Breath | Rotten Bandage&#42;, Mementos&#42;, Glove &#42; |
| [1147](https://ratemyserver.net/index.php?mob_id=1147&page=mob_db) | Maya | 81 | 169000 | 95 97 76 95 82 105 | 1800–2070 | 60 / 25 | 1 | Insect / Large | Tierra 4 | 100 100 -25 200 0 75 75 75 25 25 | Heal, Teleport, Wide Silence, Brandish Spear | Queen's Hair Ornament&#42;, Safety Ring&#42;, Tiara&#42; |
| [1001](https://ratemyserver.net/index.php?mob_id=1001&page=mob_db) | Scorpion King | 24 | 1109 | 1 24 24 5 52 5 | 80–135 | 30 / 0 | 1 | Insect / Small | Fuego 1 | 100 150 50 25 100 125 100 100 100 100 | Fire Attribute Attack, Poison Attack | Yellow Herb&#42;, Rusty Iron&#42;, Rough Elunium&#42; |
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
| [1134](https://ratemyserver.net/index.php?mob_id=1134&page=mob_db) | Kobold (martillo) | 31 | 2179 | 1 31 31 20 46 20 | 262–324 | 15 / 10 | 1 | Demi-Human / Medium | Veneno 2 | 100 100 100 100 100 0 100 25 75 25 | Emotion, Poison Attribute Attack | Steel&#42;, Cobold Hair&#42;, Zargon&#42; |
| [1135](https://ratemyserver.net/index.php?mob_id=1135&page=mob_db) | Kobold (maza) | 31 | 2179 | 1 31 31 20 88 20 | 186–216 | 15 / 10 | 1 | Demi-Human / Medium | Fuego 2 | 100 175 25 0 100 125 100 100 75 75 | Emotion, Fire Attribute Attack | Boody Red&#42;, Steel&#42;, Cobold Hair&#42; |
| [1282](https://ratemyserver.net/index.php?mob_id=1282&page=mob_db) | Kobold Archer | 33 | 2560 | 10 20 15 30 100 25 | 155–185 | 10 / 5 | 9 | Demi-Human / Small | Fuego 1 | 100 150 50 25 100 125 100 100 100 100 | Double Strafe, Emotion, Fire Attribute Attack | Zargon&#42;, Steel&#42;, Cobold Hair&#42; |
| [1152](https://ratemyserver.net/index.php?mob_id=1152&page=mob_db) | Orc Skeleton | 28 | 2278 | 1 14 18 0 30 15 | 190–236 | 10 / 10 | 1 | Undead / Medium | Muerto viviente 1 | 100 100 100 125 100 -25 150 -25 100 0 | Defense disregard attack, Undead Element Attack | Orcish Cuspid&#42;, Skel Bone&#42;, Elunium Stone&#42; |
| [1042](https://ratemyserver.net/index.php?mob_id=1042&page=mob_db) | Steel Chonchon | 17 | 530 | 1 43 17 5 33 10 | 54–65 | 15 / 0 | 1 | Insect / Small | Viento 1 | 100 50 150 100 25 125 100 100 100 100 | Silence Attack, Wind Attribute Attack | Wind Of Verdure&#42;, Steel&#42;, Garlet&#42; |
| [1100](https://ratemyserver.net/index.php?mob_id=1100&page=mob_db) | Argos | 25 | 1117 | 1 25 25 5 32 15 | 158–191 | 15 / 0 | 1 | Insect / Large | Veneno 1 | 100 100 100 100 100 0 100 50 100 50 | Poison Attack, Fiber Lock, Poison Attribute Attack | Spiderweb&#42;, Scell&#42;, Short Leg&#42; |
| [1099](https://ratemyserver.net/index.php?mob_id=1099&page=mob_db) | Argiope | 41 | 4382 | 1 41 31 10 56 30 | 395–480 | 30 / 0 | 1 | Insect / Large | Veneno 1 | 100 100 100 100 100 0 100 50 100 50 | Venom Dust, Poison Attack, Poison Attribute Attack, Emotion | Short Leg&#42;, Zargon&#42;, Elunium Stone&#42; |
| [1402](https://ratemyserver.net/index.php?mob_id=1402&page=mob_db) | Poison Toad | 46 | 6629 | 20 34 19 14 66 55 | 288–408 | 5 / 10 | 3 | Brute / Medium | Veneno 2 | 100 100 100 100 100 0 100 25 75 25 | Emotion, Poison Attack, Poison Attribute Attack | Poison Toad's Skin&#42;, Poison Powder&#42;, Gold Ring&#42; |
| [1035](https://ratemyserver.net/index.php?mob_id=1035&page=mob_db) | Hunter Fly | 42 | 5242 | 33 105 32 15 72 30 | 246–333 | 25 / 15 | 1 | Insect / Small | Viento 2 | 100 25 175 100 0 125 100 100 75 75 | Teleport, Sucking Blood, Multi-stage Attack, Emotion | Rough Wind&#42;, Steel&#42;, Solid Shell&#42; |
| [1036](https://ratemyserver.net/index.php?mob_id=1036&page=mob_db) | Ghoul | 40 | 5418 | 1 20 29 0 45 20 | 420–500 | 5 / 20 | 1 | Undead / Medium | Muerto viviente 2 | 100 100 100 150 100 -50 175 -50 125 0 | Poison Attack | Horrendous Mouth&#42;, Oridecon Stone&#42;, White Herb&#42; |
| [1061](https://ratemyserver.net/index.php?mob_id=1061&page=mob_db) | Nightmare | 49 | 4437 | 1 74 25 15 64 10 | 447–529 | 0 / 40 | 1 | Demon / Large | Fantasma 3 | 0 100 100 100 100 50 100 100 175 100 | Blind Attack, Curse Attack, Spirit Destruction, Ghost Attribute Attack | Horseshoe&#42;, Blue Herb&#42;, Rosary&#42; |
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
| marina | orbit | ripples → coldVolley | splash + ripples → coldVolley | — | plankton |
| kukre | flank | zigHop → nip | interceptHop + rebound → splash | — | marina |
| farmiliar | orbit | dive → nip | dive + gust → windFan | — | skeleton |
| eggyra | zigzag | mirage → blink | ambush + mirage → windFan | — | drainliar |
| vadon | pursue | shieldBash → ripples | shieldRush + ripples → shieldBash | — | kukre |
| cornutus | stalk | ripples → hammerArc | shieldRush + hammerArc → coldVolley | — | vadon |
| merman | pursue | ripples → shieldRush | coldVolley + shieldRush → splash | coldVolley + splash → shieldRush + ripples | marse |
| skeleton | stalk | shieldBash → hammerArc | shieldRush + hammerArc → shieldBash | — | farmiliar |
| skel_soldier | pursue | armorCut → shieldRush | armorCut + shieldRush → hammerArc | — | skel_archer |
| nine_tail | zigzag | predator → tusk | ambush + fanSlash → mirage | mirage + predator → ambush + fanSlash | munak |
| kobold_leader | stalk | ranks + shieldRush → hammerArc | ranks + shieldRush + hammerArc → hammerArc | — | kobold_1 |
| high_orc | pursue | shieldBash + shieldRush → riposte | shieldBash + shieldRush + riposte → shieldRush | — | — |
| ork_hero | stalk | armorCut + earthCross + heroLeap → shieldRush | armorCut + earthCross + shieldRush → heroLeap | — | — |
| orc_lord | pursue | faults + shieldBreak → hammerArc | battalion + coldVolley → shieldBreak | earthCross + shieldRush + sideVolley → shieldBreak + sideVolley | ork_warrior |
| mastering | hop | court + feast + feastJump → bounce | court + feast + feastJump → bounce + rebound → ripples | — | poring |
| toad | hop | toxicBanks + frogLeap → tongue | toxicBanks + frogLeap + ripples → splash | — | roda_frog |
| eclipse | zigzag | zigHop + zigHop + interceptHop → nip | zigHop + zigHop + interceptHop → blink + nip | — | lunatic |
| dragon_fly | orbit | swarmLines + dive → gust | swarmLines + dive → windFan → gale → buzz | — | hornet |
| angeling | orbit | halo + holyCross → grace → judgment | halo + holyCross → judgment → grace | — | poring |
| deviling | flank | darkBanks + spiral → hex | darkBanks + spiral → eclipseRing → shadowBolt | — | poporing |
| king | hop | bounce + royalWave → bounce + court → bounce + jellyFan | bounce + pincer + feast + feastJump → bounce + jellyFan | bounce + rebound + royalSlam → bounce + royalWave → bounce + sticky | poring |
| vagabond_wolf | stalk | howl + alphaRush → tusk | howl + alphaRush + tusk → returnRush | — | wolf |
| choco | flank | pitcher + fireball + sideHop → stone | pitcher + fireball + sideHop → barrage | — | yoyo |
| cat_o_nine_tail | zigzag | ambush + guided + mammonite → fanSlash | ambush + blink + guided + mammonite → mirage | — | — |
| desert_wolf | stalk | predator + sandCone + rebound → nip | predator + sandCone + predator → tusk | — | — |
| maya | stalk | colony + mandibles → queenWave | colony + queenWave + mandibles → queenRush | — | andre |
| ancient_mummy | pursue | tomb + graveSlam → curseRing | tomb + graveSlam + tremor → hammer | — | mummy |
| scorpion_king | flank | toxicBanks + stingers → stingRush | stingers + toxicBanks + stingRush → stingers | — | scorpion |
| phreeoni | stalk | longTongue + crater → longTongue | duneBanks + burrow + longTongue → crater | gravityWell → crater + aftershock + desertHeal → burrow + longTongue | sand_man |
| eddga | stalk | claw + bearLeap → backhand | fireBanks + hunt → bearLeap | bearLeap + claw + fireBanks → fireBanks + hunt → magnumWave | bigfoot |


## Hechizos enemigos

| ID | Nombre | Cast base | Factor | Propiedad |
| --- | --- | --- | --- | --- |
| ranks | Adrenaline Rush | 1.12 | 0 | Neutral |
| shieldRush | Carga de escudo | 1.09 | 1.52 | Neutral |
| hammerArc | Martillazo | 1.16 | 1.56 | Neutral |
| shieldBash | Golpe de escudo | 1.04 | 1.24 | Neutral |
| riposte | Contraataque | 1.08 | 1.62 | Neutral |
| armorCut | Break Armor | 1.2 | 1.64 | Neutral |
| earthCross | Cruz sísmica | 1.31 | 1.52 | Tierra |
| heroLeap | Salto del héroe | 1.2 | 1.5 | Neutral |
| faults | Fallas de tierra | 1.36 | 1.49 | Tierra |
| shieldBreak | Break Shield | 1.23 | 1.61 | Neutral |
| battalion | Formar filas | 1.15 | 0 | Neutral |
| coldVolley | Cold Bolt | 1.23 | 1.39 | Agua |
| sideVolley | Descarga lateral | 1.24 | 1.45 | Neutral |
| bowShot | Flecha | 0.6 | 0.93 | Neutral |
| bowRain | Lluvia de flechas | 1.1 | 1.27 | Neutral |
| predator | Salto depredador | 1.13 | 1.44 | Neutral |
| sandCone | Ráfaga de arena | 1.08 | 1.29 | Tierra |
| colony | Llamado de la colonia | 1.1 | 0 | Neutral |
| mandibles | Mandíbulas | 1.18 | 1.56 | Neutral |
| queenWave | Pulso de la reina | 1.2 | 1.43 | Tierra |
| queenRush | Carga real | 1.22 | 1.55 | Neutral |
| tomb | Despertar de la tumba | 1.17 | 0 | Neutral |
| graveSlam | Sello de la tumba | 1.26 | 1.63 | Sombra |
| curseRing | Maldición antigua | 1.24 | 1.23 | Neutral |
| stingers | Abanico de aguijones | 1.13 | 1.32 | Veneno |
| stingRush | Aguijón real | 1.14 | 1.54 | Neutral |
| longTongue | Lengua voraz | 1.02 | 1.42 | Neutral |
| crater | Cráter | 1.28 | 1.65 | Neutral |
| duneBanks | Arenas movedizas | 1.25 | 0.74 | Tierra |
| burrow | Emerger | 1.2 | 1.45 | Tierra |
| desertHeal | Regeneración · ¡Ataca! | 2.8 | 0 | Neutral |
| gravityWell | Pozo de gravedad | 2.05 | 0.52 | Tierra |
| howl | Aullido de manada | 1.05 | 0 | Neutral |
| alphaRush | Ataque alfa | 1.18 | 1.53 | Neutral |
| pitcher | Potion Pitcher | 1.05 | 0 | Neutral |
| sideHop | Salto lateral | 0.8 | 1.4 | Neutral |
| guided | Guided Attack | 1.12 | 1.48 | Neutral |
| mammonite | Mammonite | 1.23 | 1.76 | Neutral |
| bearLeap | Salto del tigre | 1.26 | 1.56 | Neutral |
| fireBanks | Demonstration | 1.24 | 0.95 | Fuego |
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
| stone | Pedrada | 0.58 | 1.1 | Neutral |
| snare | Trampa de lianas | 1.1 | 0.7 | Neutral |
| barrage | Pedrisco | 0.88 | 1.2 | Neutral |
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

| Básico | Tipo | Alcance base (px) | Intervalo × |
| --- | --- | --- | --- |
| dagger | Daga | 47 | 0.87 |
| sword | Espada | 60 | 1 |
| twoHandSword | Espadón | 76 | 1.16 |
| battleaxe | Hacha | 76 | 1.16 |
| axe | Hacha | 55 | 1.07 |
| mace | Maza | 55 | 1 |
| spear | Lanza | 82 | 1.13 |
| katar | Katar | 70 | 0.95 |
| knuckle | Puño | 55 | 1 |

Cada profesión indicada incluye a sus descendientes. Fuentes por monstruo según gearSources.

| Modelo | Nombre | Lugar | CL | Profesión | Propiedades del modelo | Fuente | Icono |
| --- | --- | --- | --- | --- | --- | --- | --- |
| catcap | Gato dormilón | head | 2 | Todos los oficios | mdef 5, stats {"luck":2}, budget 40 · Slayer · +8 % daño durante recuperación | encargo | [catcap](../assets/catcap.png) |
| lunacap | Gorro de Lunatic | head | 1 | Todos los oficios | hp 8, stats {"agi":1}, budget 40 · Duelist · +6 % frecuencia | encargo | [lunacap](../assets/lunacap.png) |
| bearcap | Gorro de oso | head | 3 | Todos los oficios | hp 14, stats {"vit":1}, budget 40 · Sentinel · +6 % HP máximo | encargo | [bearcap](../assets/bearcap.png) |
| witchcap | Sombrero de bruja | head | 6 | Todos los oficios | rare true, sp 10, stats {"int":3}, budget 40 · Channeler · +5 % recarga mágica reducida | gacha | [witchcap](../assets/witchcap.png) |
| thiefscarf | Pañuelo de bandido | headBottom | 2 | Todos los oficios | stats {"agi":1,"str":1}, budget 15 · Controller · +8 % daño a envenenados | encargo | [thiefscarf](../assets/thiefscarf.png) |
| wolfcap | Gorro de lobo del desierto | head | 5 | Todos los oficios | rare true, crit 2, stats {"str":2}, budget 40 · Slayer · +10 % daño a élites y jefes | encargo | [wolfcap](../assets/wolfcap.png) |
| angelingcap | Gorro de Angeling | head | 6 | Todos los oficios | rare true, hp 16, mdef 4, stats {"vit":2}, budget 40 · Sustain · +8 % curación | gacha | [angelingcap](../assets/angelingcap.png) |
| devilingcap | Gorro de Deviling | head | 8 | Todos los oficios | rare true, stats {"str":2,"int":2,"agi":1}, budget 40 · Slayer · +9 % daño bajo 25 % de HP del blanco | gacha | [devilingcap](../assets/devilingcap.png) |
| jester | Gorro de bufón | head | 4 | Todos los oficios | sp 6, stats {"luck":3}, budget 40 · Channeler · +5 % recarga mágica reducida | encargo | [jester](../assets/jester.png) |
| beret | Boina de plumas | head | 3 | Todos los oficios | def 2, stats {"dex":2}, budget 40 · Sentinel · +8 % mitigación de proyectiles | encargo | [beret](../assets/beret.png) |
| poringpack | Mochila de Poring | cloak | 1 | Todos los oficios | def 1, pickup 12, stats {"luck":1}, budget 35 · TreasureHunter · +8 % botín relativo | mimic, poring, toad, mastering, receta, gacha | [poringpack](../assets/poringpack.png) |
| bluewings | Alas de Angeling azul | headMid | 6 | Todos los oficios | rare true, def 2, sp 8, stats {"dex":3}, wings true, budget 20 · Duelist · +4 % movimiento | gacha | [bluewings](../assets/bluewings.png) |
| fallenwings | Alas de ángel caído | headMid + headBottom | 10 | Todos los oficios | rare true, crit 3, stats {"str":3,"agi":1}, wings true, budget 35 · Duelist · +5 % daño físico | gacha | [fallenwings](../assets/fallenwings.png) |
| urielwings | Alas de Uriel | headMid + headBottom | 9 | Todos los oficios | rare true, hp 20, def 3, mdef 4, stats {"vit":2}, wings true, budget 35 · Sentinel · +9 % mitigación mágica | gacha | [urielwings](../assets/urielwings.png) |
| fairywings | Alas de hada | headMid | 7 | Todos los oficios | rare true, sp 12, stats {"agi":2,"int":2}, wings true, budget 20 · Summoner · +10 % daño de invocaciones | gacha | [fairywings](../assets/fairywings.png) |
| saber | Sable de guardia | weapon | 4 | Swordsman · Thief · Merchant | type sword, weapon 2, attack 8, stats {"dex":2}, budget 100 · Slayer · +12 % daño a enemigos controlados | kobold_2, ghoul, high_orc, orc_lord, fabre, wolf, gacha | [saber](../assets/saber.png) |
| claymore | Claymore | weapon + shield | 12 | Swordsman | type twoHandSword, weapon 3, attack 17, rare true, stats {"str":3}, budget 130 · Reaper · +50 % ATQ adicional cada 5 básicos | desert_wolf, ork_warrior, ork_hero, gacha | [claymore](../assets/claymore.png) |
| composite | Arco compuesto | weapon + shield | 4 | Archer · Thief | type bow, weapon 1, attack 7, stats {"agi":2}, budget 130 · Duelist · +8 % alcance de proyectil | pecopeco, rocker, dragon_fly, eclipse, gacha | [composite](../assets/composite.png) |
| elvenbow | Arco élfico | weapon + shield | 14 | Hunter | type bow, weapon 3, attack 15, rare true, crit 3, stats {"agi":3}, budget 130 · Slayer · +10 % daño durante preparación | kobold_archer, orc_archer, vagabond_wolf, eddga, gacha | [elvenbow](../assets/elvenbow.png) |
| arcwand | Vara arcana | weapon | 6 | Mage · Acolyte · Super Novice | type rod, weapon 2, attack 8, sp 12, budget 100 · Elementalist · +10 % daño elemental | muka, wilow, elder_wilow, gacha | [arcwand](../assets/arcwand.png) |
| skullstaff | Báculo de calavera | weapon | 12 | Mage · Acolyte · Super Novice | type rod, weapon 3, attack 12, rare true, stats {"dex":4,"int":2}, budget 100 · Sustain · +5 % SP al derrotar élites | sand_man, orc_skeleton, ghoul, orc_zombie, zombie, gacha | [skullstaff](../assets/skullstaff.png) |
| assassindagger | Daga del asesino | weapon | 9 | Assassin | type dagger, weapon 3, attack 13, rare true, crit 3, stats {"agi":2}, budget 100 · Slayer · +12 % daño bajo 25 % de HP del blanco | scorpion, desert_wolf, kobold_leader, gacha | [assassindagger](../assets/assassindagger.png) |
| angeldagger | Daga angelical | weapon | 6 | Novice | type dagger, weapon 2, attack 10, mdef 3, stats {"int":2}, budget 100 · Sustain · +10 % curación | hode, deviling, angeling, gacha | [angeldagger](../assets/angeldagger.png) |
| fullplate | Armadura de placas | body | 10 | Swordsman | rare true, hp 25, def 9, stats {"vit":2}, budget 60 · Sentinel · +12 % mitigación de golpes ≥15 % HP | ancient_mummy, golem, argiope, high_orc, orc_lord, gacha | [fullplate](../assets/fullplate.png) |
| leather | Chaqueta de cuero | body | 2 | Todos los oficios | def 3, hp 10, stats {"agi":1}, budget 60 · Sentinel · +8 % mitigación de golpes menores | desert_wolf_b, orc_baby, vagabond_wolf, lunatic, wolf, gacha | [leather](../assets/leather.png) |
| silkrobe | Sotana de seda | body | 4 | Todos los oficios | mdef 6, def 2, sp 9, budget 60 · Sentinel · +10 % mitigación mágica | nightmare, orc_lady, spore, poison_spore, gacha | [silkrobe](../assets/silkrobe.png) |
| buckler | Rodela | shield | 4 | Todos los oficios | def 3, stats {"dex":2}, budget 45 · Sentinel · +15 % mitigación de cargas | hode, golem, ork_warrior, gacha | [buckler](../assets/buckler.png) |
| mirror | Escudo espejo | shield | 9 | Todos los oficios | rare true, def 4, mdef 8, budget 45 · Sentinel · +15 % mitigación mágica | maya, golem, orc_skeleton, argiope, kobold_leader, bigfoot, gacha | [mirror](../assets/mirror.png) |
| hood | Capucha de viaje | cloak | 1 | Todos los oficios | def 1, mdef 1, stats {"agi":1}, budget 35 · Sentinel · +4 puntos de esquiva | fabre, gacha | [hood](../assets/hood.png) |
| sandals | Sandalias | feet | 1 | Todos los oficios | def 1, sp 4, budget 35 · Sustain · +1 % SP por objeto recogido · espera 4 s | kukre, drops, picky, roda_frog, poring, gacha | [sandals](../assets/sandals.png) |
| shoes | Zapatos de cuero | feet | 3 | Todos los oficios | hp 10, def 2, budget 35 · Sustain · +8 % recuperación HP | verit, muka, spore, eddga, gacha | [shoes](../assets/shoes.png) |
| tidal | Botas de marea | feet | 8 | Todos los oficios | rare true, mdef 4, def 3, hp 12, budget 35 · Sentinel · +25 % resistencia a lentitud | roda_frog, creamy, bigfoot, gacha | [tidal](../assets/tidal.png) |
| brooch | Broche de agilidad | ring | 3 | Todos los oficios | stats {"agi":2}, budget 30 · Duelist · +6 % frecuencia | kobold_3, kobold_1, smokie, poporing, gacha | [brooch](../assets/brooch.png) |
| earring | Pendiente de sabio | ring | 3 | Todos los oficios | stats {"int":2}, budget 30 · Battlemage · +6 % daño mágico | sand_man, creamy, wilow, gacha | [earring](../assets/earring.png) |
| glove | Guante de puntería | ring | 3 | Todos los oficios | stats {"dex":2}, budget 30 · Duelist · +8 % alcance de proyectil | piere, picky, kobold_archer, argos, orc_archer, rocker, hornet, gacha | [glove](../assets/glove.png) |
| rosary | Rosario | ring | 4 | Todos los oficios | mdef 3, stats {"luck":2}, budget 30 · Sentinel · +8 % mitigación mágica | obeaune, poison_toad, ghoul, nightmare, orc_zombie, zombie, gacha | [rosary](../assets/rosary.png) |
| criticalring | Anillo crítico | ring | 8 | Todos los oficios | rare true, crit 4, budget 30 · Duelist · +2 puntos por básico sin crítico · máximo 20 hasta crítico | scorpion_king, phreeoni, kobold_3, kobold_1, orc_lord, kobold_leader, mimic, king, gacha | [criticalring](../assets/criticalring.png) |
| goldring | Anillo de oro | ring | 4 | Todos los oficios | stats {"str":2}, budget 30 · TreasureHunter · +8 % botín relativo | phreeoni, ork_hero, yoyo, gacha | [goldring](../assets/goldring.png) |
| poringhat | Gorro de Poring | head | 1 | Todos los oficios | def 1, hp 10, stats {"luck":1}, budget 40 · TreasureHunter · +15 % radio de recogida | encargo | [poringhat](../assets/poringhat.png) |
| froghat | Gorro de rana | head | 1 | Todos los oficios | def 2, stats {"agi":2}, budget 40 · Sustain · +10 % recuperación HP · +10 % regeneración SP | encargo | [froghat](../assets/froghat.png) |
| raccoon | Gorro de mapache | head | 1 | Todos los oficios | def 1, stats {"dex":2,"luck":2}, budget 40 · Sentinel · +4 puntos de esquiva | encargo | [raccoon](../assets/raccoon.png) |
| pecoband | Cinta de Peco Peco | head | 1 | Todos los oficios | stats {"agi":3,"dex":1}, budget 40 · Duelist · +5 % movimiento | encargo | [pecoband](../assets/pecoband.png) |
| orchelm | Casco de orco | head | 1 | Todos los oficios | def 4, stats {"str":2,"vit":1}, budget 40 · Sentinel · +12 % mitigación física ante golpes ≥15 % HP | encargo | [orchelm](../assets/orchelm.png) |
| knife | Knife | weapon | 1 | Novice · Swordsman · Thief · Archer · Mage · Merchant | type dagger, weapon 1, attack 3, budget 100 · Duelist · +6 % frecuencia | inicial | [dagger](../assets/dagger.png) |
| stiletto | Stiletto | weapon | 4 | Novice · Swordsman · Thief · Archer · Mage · Merchant | type dagger, weapon 2, attack 10, stats {"agi":2}, budget 100 · Controller · +30 % ATQ de veneno en 3 s cada 5 básicos | farmiliar, scorpion, pecopeco, kobold_3, hunter_fly, kobold_1, rocker, creamy, smokie, gacha | [stiletto](../assets/stiletto.png) |
| katar | Katar | weapon + shield | 1 | Assassin | type katar, weapon 2, attack 11, stats {"luck":2}, budget 130 · Duelist · +12 % potencia crítica | drainliar, side_winder, muka, sand_man, kobold_leader, vocal, yoyo, gremio | [katar](../assets/katar.png) |
| firekatar | Katar de fuego | weapon + shield | 10 | Assassin | rare true, type katar, element fire, weapon 3, attack 15, stats {"agi":2}, budget 130 · Elementalist · +40 % ATQ en pulso de fuego cada 5 s | phreeoni, desert_wolf, hunter_fly, ork_hero, orc_lord, zombie, vagabond_wolf | [firekatar](../assets/firekatar.png) |
| bunny | Bunny Band | head | 1 | Todos los oficios | def 1, stats {"luck":2,"agi":1}, budget 40 · Duelist · +4 puntos de crítico | encargo | [bunny](../assets/bunny.png) |
| sporehat | Spore Hat | head | 1 | Todos los oficios | def 2, stats {"vit":2}, budget 40 · Sentinel · +15 % resistencia al veneno | encargo | [sporehat](../assets/sporehat.png) |
| gladius | Gladius | weapon | 8 | Novice · Swordsman · Thief · Archer · Mage · Merchant | type dagger, weapon 3, attack 14, stats {"str":2}, budget 100 · Duelist · +6 % daño físico | muka, phreeoni, desert_wolf, hunter_fly, orc_lord, vagabond_wolf, mimic, fabre, toad, mastering | [gladius](../assets/gladius.png) |
| excalibur | Excalibur | weapon | 18 | Knight | rare true, type sword, weapon 4, attack 19, stats {"str":2,"luck":3}, budget 100 · Duelist · +8 % daño de habilidades físicas | phreeoni, ork_hero, orc_lord, king, eddga | [excalibur](../assets/excalibur.png) |
| training | Arco de aprendiz | weapon + shield | 1 | Novice | type bow, weapon 1, attack 2, budget 130 · Slayer · +10 % daño a normales | inicial | [bow](../assets/bow.png) |
| dagger | Daga de aprendiz | weapon | 1 | Novice | type dagger, weapon 1, attack 3, stats {"str":1}, budget 100 · Duelist · +6 % frecuencia | lunatic | [dagger](../assets/dagger.png) |
| shirt | Camisa de algodón | body | 1 | Todos los oficios | hp 8, def 1, budget 60 · Duelist · +3 % movimiento | inicial | [shirt](../assets/shirt.png) |
| blade | Sable | weapon | 1 | Novice · Swordsman · Thief · Merchant | type sword, weapon 1, attack 4, budget 100 · Reaper · +40 % ATQ en barrido cada 5 básicos · 1 s | skeleton, bon_gun, fabre, cat_o_nine_tail, king, bigfoot, inicial | [blade](../assets/blade.png) |
| katana | Katana | weapon + shield | 6 | Swordsman · Super Novice | type twoHandSword, weapon 1, attack 10, stats {"str":1}, budget 130 · Reaper · +10 % área física | desert_wolf, ork_warrior, vocal, fabre, wolf, king | [katana](../assets/katana.png) |
| lance | Lanza de caballería | weapon + shield | 13 | Swordsman | type spear, weapon 3, attack 18, stats {"str":2}, budget 130 · Slayer · +12 % daño a élites y jefes | merman, skeleton_general, pecopeco, high_orc, orc_lord, kobold_leader, zombie, vagabond_wolf, bigfoot, eddga | [lance](../assets/lance.png) |
| mail | Cota de malla | body | 5 | Swordsman · Thief · Merchant | hp 18, def 7, stats {"vit":1}, budget 60 · Sentinel · +10 % mitigación física | cornutus, skel_soldier, deniro, golem, high_orc, zombie, poporing, toad, savage, mastering, elder_wilow, gacha | [mail](../assets/mail.png) |
| helm | Yelmo | head | 8 | Swordsman | def 4, stats {"str":1}, budget 40 · Sentinel · +10 % mitigación física | encargo | [helm](../assets/helm.png) |
| bow | Arco largo | weapon + shield | 1 | Archer · Thief · Novice | type bow, weapon 1, attack 4, budget 130 · Duelist · +10 % alcance | hornet, dragon_fly, choco, eclipse, poison_spore, inicial | [longbow](../assets/longbow.png) |
| violin | Violín de trovador | weapon | 1 | Bard | type instrument, weapon 2, attack 8, sp 5, stats {"dex":1}, budget 100 · Channeler · +5 % reducción de recarga | rocker, gremio | [violin](../assets/violin.png) |
| harp | Arpa de las mareas | weapon | 14 | Bard | type instrument, weapon 3, attack 15, rare true, sp 9, stats {"dex":2,"int":2}, budget 100 · Channeler · +5 % reducción de recarga | vocal, mimic | [harp](../assets/harp.png) |
| whip | Látigo de Comodo | weapon | 1 | Dancer | type whip, weapon 2, attack 8, stats {"agi":2}, budget 100 · Controller · +10 % área de control | hydra, metaller, scorpion, yoyo, gremio | [whip](../assets/whip.png) |
| rosewhip | Látigo de la reina | weapon | 14 | Dancer | type whip, weapon 3, attack 15, rare true, crit 4, stats {"agi":2,"dex":1}, budget 100 · Controller · +10 % área de control | phreeoni, orc_lady | [rosewhip](../assets/rosewhip.png) |
| crossbow | Ballesta | weapon + shield | 6 | Archer · Thief | type bow, weapon 2, attack 9, stats {"dex":1}, budget 130 · Reaper · +100 % ATQ a otro blanco en línea cada 5 básicos | scorpion, pecopeco, vocal, hornet, dragon_fly, eclipse | [crossbow](../assets/crossbow.png) |
| gakkung | Arco Gakkung | weapon + shield | 11 | Archer · Thief | type bow, weapon 3, attack 14, budget 130 · Slayer · +10 % daño durante preparación | skel_archer, phreeoni, desert_wolf, kobold_archer, orc_lady, high_orc, kobold_leader, vagabond_wolf, wolf, king, poison_spore | [gakkung](../assets/gakkung.png) |
| orcbow | Arco orco | weapon + shield | 16 | Hunter | rare true, type bow, weapon 3, attack 18, stats {"dex":2}, budget 130 · Reaper · +100 % ATQ a otro blanco en línea cada 5 básicos | golem, orc_archer, high_orc, ork_hero, orc_lord, poison_spore, eddga | [orcbow](../assets/orcbow.png) |
| coat | Manto de cazador | cloak | 5 | Archer | hp 16, def 3, stats {"agi":1}, budget 35 · Sentinel · +9 % mitigación de proyectiles | picky, poring, wolf | [coat](../assets/coat.png) |
| applearcher | Manzana del arquero | head | 9 | Todos salvo Novice | stats {"dex":3}, budget 40 · Duelist · +10 % alcance de proyectil | encargo | [applearcher](../assets/applearcher.png) |
| rod | Vara de fuego | weapon | 1 | Mage · Acolyte · Super Novice | type rod, weapon 1, attack 4, budget 100 · Channeler · +10 % ahorro de SP | wilow, deviling, angeling, eddga, inicial | [rod](../assets/rod.png) |
| wand | Varita mágica | weapon | 5 | Mage · Acolyte · Super Novice | type rod, weapon 2, attack 7, stats {"int":1}, budget 100 · Battlemage · +8 % daño mágico | muka, lunatic, wilow | [wand](../assets/wand.png) |
| staff | Báculo | weapon | 9 | Mage · Acolyte · Super Novice | type rod, weapon 2, attack 10, stats {"int":2}, budget 100 · Channeler · +5 % recarga mágica reducida | plankton, gajomart, scorpion, sand_man, desert_wolf, kobold_leader, vocal, wilow, deviling, angeling, elder_wilow | [staff](../assets/staff.png) |
| grimoire | Grimorio de Juno | weapon | 1 | Priest · Sage | type book, weapon 2, attack 9, sp 8, stats {"agi":2,"int":1}, budget 100 · Battlemage · +60 % MATK cada 5 lanzamientos · hasta 4 blancos cercanos | elder_wilow, gremio | [grimoire](../assets/grimoire.png) |
| survivalrod | Vara del superviviente | weapon | 15 | Mage · Acolyte · Super Novice | rare true, type rod, weapon 3, attack 14, hp 18, stats {"int":3}, budget 100 · Sustain · +10 % curación | golem, phreeoni, nightmare, ork_hero, orc_lord, vagabond_wolf, elder_wilow, eddga | [survivalrod](../assets/survivalrod.png) |
| robe | Túnica de seda | body | 5 | Swordsman · Mage · Acolyte · Merchant | hp 16, def 3, mdef 8, budget 60 · Battlemage · +15 % daño mágico tras 2 s quieto · gracia 1,5 s | marina, lunatic, spore | [robe](../assets/robe.png) |
| circlet | Diadema | head | 8 | Mage · Acolyte | def 2, mdef 3, stats {"int":1}, budget 40 · Battlemage · +8 % daño mágico | encargo | [circlet](../assets/circlet.png) |
| angelguard | Protección angelical | body | 7 | Novice | hp 24, def 4, mdef 6, stats {"vit":1}, budget 60 · Sustain · +5 % HP al superar el tramo | ork_hero, poring, toad, deviling, mastering, angeling | [angelguard](../assets/angelguard.png) |
| guard | Escudo de mano | shield | 3 | Todos los oficios | def 4, budget 45 · Vanguard · +30 % bloqueo de un golpe cada 8 s | vadon, munak, andre, mummy, golem, kobold_2, orc_skeleton, argiope, orc_zombie, roda_frog, mimic, poring, poporing | [guard](../assets/guard.png) |
| boots | Botas | feet | 4 | Todos los oficios | def 3, stats {"agi":1}, budget 35 · Duelist · +5 % movimiento | eggyra, am_mut, ant_egg, desert_wolf_b, kobold_2, steel_chonchon, argos, orc_baby, kobold_1, orc_lord, vocal, yoyo, mimic, fabre, spore, bigfoot, gacha | [boots](../assets/boots.png) |
| muffler | Bufanda | cloak | 6 | Todos los oficios | def 2, mdef 3, budget 35 · Vanguard · +2 % mitigación por rival a 90 px · máximo 16 % | marse, nine_tail, frilldora, hode, sand_man, steel_chonchon, poison_toad, orc_lady, orc_lord, creamy, yoyo, lunatic, poporing, gacha | [muffler](../assets/muffler.png) |
| clip | Broche | ring | 5 | Todos los oficios | stats {"int":1}, budget 30 · Channeler · +10 % SP máximo | vitata, steel_chonchon, argos, poison_toad, kobold_1, orc_lady, creamy, mimic, poring, spore | [clip](../assets/clip.png) |
| axe | Axe | weapon | 1 | Novice · Swordsman · Thief · Merchant | attack 6, type axe, weapon 1, rare false, budget 100 · Slayer · +10 % daño a pesados | poring, inicial | [axe](../assets/axe.png) |
| battleaxe | Battle Axe | weapon + shield | 6 | Swordsman · Merchant | attack 13, type battleaxe, weapon 3, rare true, budget 130 · Reaper · +12 % área física | golem, high_orc | [battleaxe](../assets/battleaxe.png) |
| mace | Mace | weapon | 1 | Novice · Swordsman · Acolyte · Merchant | attack 6, type mace, weapon 1, rare false, budget 100 · Slayer · +10 % daño a pesados | fabre, inicial | [mace](../assets/mace.png) |
| morningstar | Morning Star | weapon | 5 | Novice · Swordsman · Acolyte · Merchant | attack 10, type mace, weapon 2, rare false, budget 100 · Controller · +20 % lentitud por 2 s cada 5 s | zombie, bigfoot | [morningstar](../assets/morningstar.png) |
| bible | Bible | weapon | 1 | Priest · Sage | attack 8, type book, weapon 1, rare false, budget 100 · Sustain · +10 % curación | ghoul, elder_wilow, gremio | [bible](../assets/bible.png) |
| knuckle | Knuckle Duster | weapon | 1 | Monk · Priest | attack 9, type knuckle, weapon 1, rare false, budget 100 · Duelist · +6 % frecuencia | golem, wolf, gremio | [knuckle](../assets/knuckle.png) |
| huuma | Huuma Shuriken | weapon + shield | 1 | Ninja | attack 10, type huuma, weapon 1, rare false, budget 130 · Duelist · +10 % alcance lineal | side_winder, hunter_fly, gremio | [huuma](../assets/huuma.png) |
| revolver | Six Shooter | weapon + shield | 1 | Gunslinger | attack 8, type revolver, weapon 1, rare false, budget 130 · Duelist · +6 % frecuencia | pecopeco, gremio | [revolver](../assets/revolver.png) |
| rifle | Lever Action | weapon + shield | 3 | Gunslinger | attack 13, type rifle, weapon 2, rare false, budget 130 · Slayer · +10 % DEF ignorada | orc_archer, vagabond_wolf | [rifle](../assets/rifle.png) |
| shotgun | Gate Keeper | weapon + shield | 4 | Gunslinger | attack 14, type shotgun, weapon 2, rare false, budget 130 · Reaper · +10 % área física | golem, orc_lady | [shotgun](../assets/shotgun.png) |
| gatling | Drifter | weapon + shield | 6 | Gunslinger | attack 9, type gatling, weapon 3, rare true, budget 130 · Duelist · +8 % frecuencia | maya, ork_hero | [gatling](../assets/gatling.png) |
| grenadeLauncher | Destroyer | weapon + shield | 7 | Gunslinger | attack 16, type grenadeLauncher, weapon 3, rare true, budget 130 · Slayer · +12 % daño a élites y jefes | phreeoni, orc_lord | [grenadeLauncher](../assets/grenadeLauncher.png) |
| scubamask | Máscara de buceo | headMid | 3 | Todos los oficios | type undefined, weapon undefined, rare true, def 1, stats {"dex":1}, budget 20 · Duelist · +13 % daño contra peces | vadon, hydra, kukre, gacha | [scubamask](../assets/scubamask.png) |
| aquarobe | Aqua Robe | body | 7 | Mage | type undefined, weapon undefined, def 3, mdef 7, stats {"int":2}, rare true, budget 60 · Elementalist · +8 % daño elemental | marina, cornutus, obeaune | [aquarobe](../assets/aquarobe.png) |
| aquashoes | Aqua Shoes | feet | 5 | Todos los oficios | type undefined, weapon undefined, def 2, stats {"agi":1}, budget 35 · Slayer · +9 % daño a enemigos controlados | marse, merman | [aquashoes](../assets/aquashoes.png) |
| foxmask | Máscara de zorro | headMid | 8 | Todos los oficios | type undefined, weapon undefined, stats {"luck":3}, rare true, budget 20 · Slayer · +14 % daño durante recuperación | nine_tail, am_mut, gacha | [foxmask](../assets/foxmask.png) |
| mortsash | Diadema del difunto | head | 3 | Todos los oficios | type undefined, weapon undefined, rare true, def 2, stats {"vit":1}, budget 40 · Duelist · +12 % daño contra muertos vivientes | skeleton, skel_soldier, bon_gun, gacha | [mortsash](../assets/mortsash.png) |
| earint | Pendiente de sabio | ring | 5 | Todos los oficios | type undefined, weapon undefined, stats {"int":2}, budget 30 · Sustain · +6 % curación | drainliar, eggyra, munak | [earint](../assets/earint.png) |
| matyrchain | Collar de Matyr | ring | 9 | Todos los oficios | type undefined, weapon undefined, stats {"agi":2}, hp 12, rare true, budget 30 · Slayer · +8 % daño a élites y jefes | skeleton_general, am_mut, gajomart | [matyrchain](../assets/matyrchain.png) |
| crossshield | Cross Shield | shield | 6 | Crusader | type undefined, weapon undefined, def 4, rare true, budget 45 · Duelist · +7 % daño de habilidades físicas · +8 % mitigación de golpes ≥15 % HP | high_orc, ork_hero | [crossshield](../assets/crossshield.png) |
| shield | Escudo de torre | shield | 5 | Todos los oficios | type undefined, weapon undefined, def 4, budget 45 · Sentinel · +15 % mitigación de proyectiles | ork_warrior, orc_archer | [buckler](../assets/buckler.png) |
| stoneguard | Rodela de piedra | shield | 8 | Todos los oficios | type undefined, weapon undefined, def 5, rare true, budget 45 · Sentinel · +15 % mitigación de área | ancient_mummy, golem, phreeoni | [guard](../assets/guard.png) |
| formal | Traje formal | body | 6 | Todos los oficios | type undefined, weapon undefined, def 3, rare true, budget 60 · TreasureHunter · +10 % potencia de afijos numéricos | kobold_leader, choco | [leather](../assets/leather.png) |
| thiefcoat | Ropa de ladrón | body | 4 | Thief | type undefined, weapon undefined, def 3, budget 60 · Sentinel · +4 puntos de esquiva | side_winder, smokie | [leather](../assets/leather.png) |
| berserker | Botas del berserker | feet | 7 | Todos los oficios | type undefined, weapon undefined, hp 10, rare true, budget 35 · Duelist · +1 % frecuencia por segundo en movimiento · máximo 12 %, pierde 2 por segundo quieto | high_orc, eddga | [boots](../assets/boots.png) |
| ring | Anillo de fuerza | ring | 3 | Todos los oficios | type undefined, weapon undefined, stats {"str":2}, budget 30 · Duelist · +6 % daño físico | poring, toad, mastering | [goldring](../assets/goldring.png) |
| necklace | Collar | ring | 3 | Todos los oficios | type undefined, weapon undefined, stats {"vit":2}, budget 30 · Sentinel · +6 % HP máximo | fabre, toad, mastering | [rosary](../assets/rosary.png) |
| expert | Anillo de experto | ring | 8 | Todos los oficios | type undefined, weapon undefined, rare true, budget 30 · Channeler · +5 % reducción de recarga | kobold_archer, orc_lord | [criticalring](../assets/criticalring.png) |
| spiritual | Anillo espiritual | ring | 6 | Todos los oficios | type undefined, weapon undefined, sp 6, budget 30 · Channeler · +15 % regeneración SP | nightmare, elder_wilow | [rosary](../assets/rosary.png) |
| safety | Anillo de seguridad | ring | 5 | Todos los oficios | type undefined, weapon undefined, def 1, budget 30 · Sentinel · +8 % mitigación de golpes ≥15 % HP | golem, bigfoot | [brooch](../assets/brooch.png) |
| seal | Sello guardián | ring | 8 | Todos los oficios | type undefined, weapon undefined, rare true, budget 30 · Vanguard · +25 % mitigación de golpe fuerte cada 12 s | maya, ork_hero | [goldring](../assets/goldring.png) |
| huntersmark | Marca del cazador | ring | 6 | Todos los oficios | type undefined, weapon undefined, stats {"dex":1}, budget 30 · Slayer · +2 % daño por impacto al mismo blanco (5 cargas, 3 s) | hunter_fly, wolf | [glove](../assets/glove.png) |
| execution | Anillo del verdugo | ring | 9 | Todos los oficios | type undefined, weapon undefined, rare true, budget 30 · Slayer · +12 % daño bajo 25 % de HP del blanco | scorpion_king, orc_lord | [criticalring](../assets/criticalring.png) |
| arcaneloop | Aro arcano | ring | 7 | Todos los oficios | type undefined, weapon undefined, sp 5, rare true, budget 30 · Battlemage · +60 % MATK cada 5 lanzamientos · hasta 4 blancos cercanos | deviling, cat_o_nine_tail, angeling | [earring](../assets/earring.png) |
| charm | Talismán venenoso | ring | 4 | Todos los oficios | type undefined, weapon undefined, mdef 1, budget 30 · Controller · +50 % veneno restante a 3 enemigos cada 3 s | argiope, poison_spore | [clip](../assets/clip.png) |
| medal | Medalla de aventurero | ring | 4 | Todos los oficios | type undefined, weapon undefined, stats {"luck":1}, budget 30 · TreasureHunter · +10 % botín adicional de eventos | mimic, king | [goldring](../assets/goldring.png) |
| fireblend | Fireblend | weapon | 8 | Swordsman · Thief · Merchant | type sword, weapon 2, rare true, attack 11, budget 100 · Elementalist · +40 % ATQ en pulso de fuego cada 5 s | high_orc, eddga | [saber](../assets/saber.png) |
| icefalchion | Ice Falchion | weapon | 7 | Swordsman · Thief · Merchant | type sword, weapon 2, attack 10, budget 100 · Controller · +20 % lentitud por 2 s cada 5 s | sand_man, vagabond_wolf | [saber](../assets/saber.png) |
| muramasa | Muramasa | weapon + shield | 11 | Swordsman | type twoHandSword, weapon 3, rare true, attack 15, budget 130 · Duelist · +5 puntos de crítico | ork_hero, orc_lord | [claymore](../assets/claymore.png) |
| spear | Lanza de guerra | weapon + shield | 6 | Swordsman | type spear, weapon 3, attack 11, rare false, budget 130 · Slayer · +10 % DEF ignorada | andre, maya | [lance](../assets/lance.png) |
| pike | Pica | weapon + shield | 4 | Swordsman | type spear, weapon 3, attack 9, rare false, budget 130 · Duelist · +10 % alcance lineal | pecopeco, hornet | [lance](../assets/lance.png) |
| damascus | Damascus | weapon | 7 | Novice · Swordsman · Thief · Archer · Mage · Merchant | type dagger, weapon 2, attack 10, budget 100 · Controller · +10 % daño a envenenados | side_winder, scorpion | [stiletto](../assets/stiletto.png) |
| jur | Jur | weapon + shield | 3 | Assassin | type katar, weapon 2, attack 8, budget 130 · Duelist · +5 puntos de crítico | deniro, wolf | [katar](../assets/katar.png) |
| infiltrator | Infiltrator | weapon + shield | 10 | Assassin | type katar, weapon 2, rare true, attack 14, budget 130 · Slayer · +12 % daño bajo 25 % de HP del blanco | phreeoni, nightmare | [katar](../assets/katar.png) |
| pupcap | Gorro de cachorro | head | 1 | Todos los oficios | rare false, budget 40 · Slayer · +5 % daño a normales | receta | [pupcap](../assets/pupcap.png) |
| leafhelm | Casco de hojas | head | 3 | Todos los oficios | rare false, budget 40 · Sentinel · +8 % mitigación de área | receta | [leafhelm](../assets/leafhelm.png) |
| plumecap | Sombrero de plumas | head | 4 | Todos los oficios | rare false, budget 40 · Duelist · +5 % frecuencia | receta | [plumecap](../assets/plumecap.png) |
| wizardhat | Sombrero de mago | head | 5 | Todos los oficios | rare false, budget 40 · Channeler · +7 % ahorro de SP | receta | [wizardhat](../assets/wizardhat.png) |
| snakehat | Turbante de serpiente | head | 7 | Todos los oficios | rare false, budget 40 · Controller · +24 % ATQ de veneno en 3 s cada 5 básicos | receta | [snakehat](../assets/snakehat.png) |
| royalcap | Gorra de la guardia | head | 9 | Todos los oficios | rare false, budget 40 · Slayer · +10 % daño durante preparación | receta | [royalcap](../assets/royalcap.png) |
| flowerband | Diadema de flores | head | 1 | Todos los oficios | rare false, budget 40 · Sustain · +6 % curación | receta | [flowerband](../assets/flowerband.png) |
| blackears | Orejas de gato negro | head | 2 | Todos los oficios | rare false, budget 40 · Sentinel · +3 puntos de esquiva | receta | [blackears](../assets/blackears.png) |
| trailgoggles | Gafas de explorador | headMid | 3 | Todos los oficios | rare false, budget 20 · TreasureHunter · +12 % radio de recogida | receta | [trailgoggles](../assets/trailgoggles.png) |
| ravenhat | Sombrero de cuervo | head | 5 | Todos los oficios | rare false, budget 40 · Battlemage · +5 % daño mágico | receta | [ravenhat](../assets/ravenhat.png) |
| cowboyhat | Sombrero del desierto | head | 7 | Todos los oficios | rare false, budget 40 · Duelist · +8 % alcance de proyectil | receta | [cowboyhat](../assets/cowboyhat.png) |
| griffinhat | Yelmo de grifo | head | 9 | Todos los oficios | rare false, budget 40 · Slayer · +9 % daño a élites y jefes | receta | [griffinhat](../assets/griffinhat.png) |
| sunglasses | Gafas de sol | headMid | 2 | Todos los oficios | rare false, budget 20 · Duelist · +3 puntos de crítico | receta | [sunglasses](../assets/sunglasses.png) |
| masquerade | Masquerade | headMid | 5 | Todos los oficios | rare false, budget 20 · Slayer · +8 % daño durante preparación | receta | [masquerade](../assets/masquerade.png) |
| binoculars | Binoculares | headMid | 4 | Todos los oficios | rare false, budget 20 · Duelist · +6 % alcance | receta | [binoculars](../assets/binoculars.png) |
| flower | Flor romántica | headBottom | 1 | Todos los oficios | rare false, budget 15 · Sustain · +8 % recuperación HP | receta | [flower](../assets/flower.png) |
| pipe | Pipa | headBottom | 3 | Todos los oficios | rare false, budget 15 · Channeler · +10 % regeneración SP tras 5 s sin daño | receta | [pipe](../assets/pipe.png) |
| flumask | Mascarilla | headBottom | 2 | Todos los oficios | rare false, budget 15 · Sentinel · +10 % resistencia al veneno | receta | [flumask](../assets/flumask.png) |
| gasmask | Máscara de gas | headMid + headBottom | 6 | Todos los oficios | rare true, budget 35 · Sentinel · +20 % resistencia al veneno | receta | [gasmask](../assets/gasmask.png) |
| opera | Máscara de ópera | headMid + headBottom | 6 | Todos los oficios | rare true, budget 35 · Sentinel · +5 puntos de esquiva | receta | [opera](../assets/opera.png) |
| herohelm | Yelmo de Orc Hero | head + headMid | 8 | Todos los oficios | rare true, budget 60 · Sentinel · +15 % mitigación física ante golpes ≥15 % HP | receta | [herohelm](../assets/herohelm.png) |
| majestic | Yelmo majestuoso | head + headMid + headBottom | 10 | Todos los oficios | rare true, budget 75 · Sentinel · +12 % mitigación | receta | [majestic](../assets/majestic.png) |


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
| [protection](../assets/protection.png) | Protección de forja | 100 | — |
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

### Hombre · [assets/salon.js](../assets/salon.js) · 10641 cajas

| ID | Clips y fotogramas |
| --- | --- |
| novice | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9), dagger ×8 (9) |
| super | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9), dagger ×8 (9) |
| sword | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9), twoHandSword ×8 (9), spear ×8 (8) |
| knight | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9), twoHandSword ×8 (9), spear ×8 (8) |
| lord | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9), twoHandSword ×8 (9), spear ×8 (8) |
| archer | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9) |
| hunter | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (8) |
| sniper | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (8) |
| mage | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9) |
| wizard | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9) |
| high | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9) |
| thief | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9) |
| assassin | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9), katar ×8 (8) |
| cross | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9), katar ×8 (8) |
| sage | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (8), book ×8 (8) |
| professor | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (8), book ×8 (8) |
| bard | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9), bow ×8 (8) |
| dancer | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9), bow ×8 (8) |
| clown | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9), bow ×8 (8) |
| gypsy | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9), bow ×8 (8) |
| crusader | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9) |
| paladin | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9) |
| rogue | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9) |
| stalker | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9) |
| merchant | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9) |
| blacksmith | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (8) |
| whitesmith | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (8) |
| alchemist | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (8) |
| creator | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (8) |
| acolyte | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9) |
| priest | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9), book ×8 (8) |
| highpriest | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9), book ×8 (8) |
| monk | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9) |
| champion | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9) |
| ninja | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (8), dagger ×8 (9) |
| gunslinger | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9), shotgun ×8 (8), gatling ×8 (8), rifle ×8 (8) |
| hyper | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9), dagger ×8 (9) |
| stylist | idle ×1 (1) |

### Mujer · [assets/salon.js](../assets/salon.js) · 10641 cajas

| ID | Clips y fotogramas |
| --- | --- |
| novice | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9), dagger ×8 (8) |
| super | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9), dagger ×8 (8) |
| sword | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9), twoHandSword ×8 (9), spear ×8 (8) |
| knight | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9), twoHandSword ×8 (9), spear ×8 (8) |
| lord | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9), twoHandSword ×8 (9), spear ×8 (8) |
| archer | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9) |
| hunter | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (8) |
| sniper | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (8) |
| mage | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9) |
| wizard | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (8) |
| high | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (8) |
| thief | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9) |
| assassin | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9), katar ×8 (8) |
| cross | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9), katar ×8 (8) |
| sage | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (8), book ×8 (8) |
| professor | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (8), book ×8 (8) |
| bard | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9), bow ×8 (8) |
| dancer | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9), bow ×8 (8) |
| clown | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9), bow ×8 (8) |
| gypsy | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9), bow ×8 (8) |
| crusader | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9) |
| paladin | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9) |
| rogue | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (5), attack ×8 (9) |
| stalker | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (5), attack ×8 (9) |
| merchant | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9) |
| blacksmith | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (8) |
| whitesmith | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (8) |
| alchemist | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (8) |
| creator | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (8) |
| acolyte | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9) |
| priest | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9), book ×8 (8) |
| highpriest | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9), book ×8 (8) |
| monk | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9) |
| champion | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9) |
| ninja | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (8), dagger ×8 (9) |
| gunslinger | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9), shotgun ×8 (8), gatling ×8 (8), rifle ×8 (8) |
| hyper | idle ×8 (1), walk ×8 (8), hurt ×8 (1), cast ×8 (6), attack ×8 (9), dagger ×8 (8) |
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

### [assets/desierto.js](../assets/desierto.js) · 926 cajas

| ID | Clips y fotogramas |
| --- | --- |
| drops | idle ×8 (2), walk ×8 (8), attack ×8 (8), hit ×8 (3) |
| andre | idle ×8 (2), walk ×8 (5), attack ×8 (6), hit ×8 (3) |
| piere | idle ×8 (2), walk ×8 (5), attack ×8 (6), hit ×8 (3) |
| deniro | idle ×8 (2), walk ×8 (5), attack ×8 (6), hit ×8 (3) |
| vitata | idle ×8 (2), walk ×8 (4), attack ×8 (8), hit ×8 (3) |
| ant_egg | idle ×8 (2), walk ×8 (8), attack ×8 (8), hit ×8 (3) |
| frilldora | idle ×8 (2), walk ×8 (8), attack ×8 (8), hit ×8 (3) |
| metaller | idle ×8 (2), walk ×8 (8), attack ×8 (8), hit ×8 (3) |
| side_winder | idle ×8 (2), walk ×8 (5–6), attack ×8 (6), hit ×8 (3) |
| mummy | idle ×8 (2), walk ×8 (8), attack ×8 (8), hit ×8 (3) |
| verit | idle ×8 (2), walk ×8 (8), attack ×8 (8), hit ×8 (3) |
| ancient_mummy | idle ×8 (2), walk ×8 (8), attack ×8 (8), hit ×8 (3) |
| maya | idle ×8 (2), walk ×8 (6), attack ×8 (8), hit ×8 (3) |
| scorpion_king | idle ×8 (2), walk ×8 (8), attack ×8 (8), hit ×8 (3) |

### [assets/geffen.js](../assets/geffen.js) · 840 cajas

| ID | Clips y fotogramas |
| --- | --- |
| kobold_2 | idle ×8 (2), walk ×8 (6), attack ×8 (8), hit ×8 (3) |
| kobold_3 | idle ×8 (2), walk ×8 (6), attack ×8 (8), hit ×8 (3) |
| kobold_archer | idle ×8 (2), walk ×8 (8), attack ×8 (8), hit ×8 (3) |
| orc_skeleton | idle ×8 (2), walk ×8 (6), attack ×8 (8), hit ×8 (3) |
| steel_chonchon | idle ×8 (2), walk ×8 (8), attack ×8 (6), hit ×8 (3) |
| argos | idle ×8 (2), walk ×8 (5), attack ×8 (8), hit ×8 (3) |
| argiope | idle ×8 (2), walk ×8 (8), attack ×8 (8), hit ×8 (3) |
| poison_toad | idle ×8 (2), walk ×8 (8), attack ×8 (8), hit ×8 (3) |
| hunter_fly | idle ×8 (2), walk ×8 (8), attack ×8 (6), hit ×8 (3) |
| ghoul | idle ×8 (2), walk ×8 (8), attack ×8 (8), hit ×8 (3) |
| nightmare | idle ×8 (2), walk ×8 (8), attack ×8 (8), hit ×8 (3) |

Sombreros con anclas · bunny, sporehat, applearcher, circlet, helm.
Taller (sufijo _f para mujer) · poringhat, froghat, raccoon, pecoband, orchelm, catcap, lunacap, bearcap, witchcap, thiefscarf, wolfcap, angelingcap, devilingcap, jester, beret, sunglasses, masquerade, binoculars, flower, pipe, flumask, gasmask, opera, herohelm, majestic, flowerband, blackears, trailgoggles, ravenhat, cowboyhat, griffinhat, scubamask, foxmask, mortsash, pupcap, leafhelm, plumecap, wizardhat, snakehat, royalcap, poringhat_f, froghat_f, raccoon_f, pecoband_f, orchelm_f, catcap_f, lunacap_f, bearcap_f, witchcap_f, thiefscarf_f, wolfcap_f, angelingcap_f, devilingcap_f, jester_f, beret_f, sunglasses_f, masquerade_f, binoculars_f, flower_f, pipe_f, flumask_f, gasmask_f, opera_f, herohelm_f, majestic_f, flowerband_f, blackears_f, trailgoggles_f, ravenhat_f, cowboyhat_f, griffinhat_f, scubamask_f, foxmask_f, mortsash_f, pupcap_f, leafhelm_f, plumecap_f, wizardhat_f, snakehat_f, royalcap_f, bunny_f, helm_f, sporehat_f, applearcher_f, circlet_f.

Espalda · poringpack, fallenwings, bluewings, urielwings, fairywings. Expanded Super Novice comparte las poses de Super Novice.

## DOM

ID literales en index.html. Las coincidencias de cadenas en JS son pistas, pueden incluir homónimos. Seguir data-* para los paneles dinámicos.

| ID | Etiqueta | Coincidencias JS |
| --- | --- | --- |
| [game](../index.html#L83) | main | [town.js:50](../town.js#L50), [bars.js:66](../bars.js#L66), [bars.js:67](../bars.js#L67), [bars.js:70](../bars.js#L70), [music.js:154](../music.js#L154), [game.js:119](../game.js#L119) |
| [scene](../index.html#L84) | canvas | [game.js:4](../game.js#L4) |
| [status](../index.html#L86) | section | [cards.js:194](../cards.js#L194), [menus.js:113](../menus.js#L113), [inventory.js:370](../inventory.js#L370), [inventory.js:391](../inventory.js#L391), [inventory.js:693](../inventory.js#L693), [town.js:237](../town.js#L237), [bars.js:58](../bars.js#L58), [bars.js:65](../bars.js#L65), [bars.js:116](../bars.js#L116), [music.js:238](../music.js#L238), [accounts.js:32](../accounts.js#L32), [accounts.js:545](../accounts.js#L545), [accounts.js:559](../accounts.js#L559), [accounts.js:564](../accounts.js#L564) |
| [portrait](../index.html#L87) | div | — |
| [face](../index.html#L87) | canvas | [game.js:896](../game.js#L896) |
| [job](../index.html#L89) | b | [progression.js:184](../progression.js#L184), [progression.js:195](../progression.js#L195), [progression.js:223](../progression.js#L223), [drops.js:58](../drops.js#L58), [drops.js:91](../drops.js#L91), [drops.js:100](../drops.js#L100), [game.js:893](../game.js#L893), [game.js:895](../game.js#L895) |
| [level](../index.html#L89) | span | [mob-data.js:5](../mob-data.js#L5), [mob-data.js:6](../mob-data.js#L6), [mob-data.js:7](../mob-data.js#L7), [mob-data.js:8](../mob-data.js#L8), [mob-data.js:9](../mob-data.js#L9), [mob-data.js:10](../mob-data.js#L10), [mob-data.js:11](../mob-data.js#L11), [mob-data.js:12](../mob-data.js#L12), [mob-data.js:13](../mob-data.js#L13), [mob-data.js:14](../mob-data.js#L14), [mob-data.js:15](../mob-data.js#L15), [mob-data.js:16](../mob-data.js#L16), [mob-data.js:17](../mob-data.js#L17), [mob-data.js:18](../mob-data.js#L18), [mob-data.js:19](../mob-data.js#L19), [mob-data.js:20](../mob-data.js#L20), [mob-data.js:21](../mob-data.js#L21), [mob-data.js:22](../mob-data.js#L22), [mob-data.js:23](../mob-data.js#L23), [mob-data.js:24](../mob-data.js#L24), [mob-data.js:25](../mob-data.js#L25), [mob-data.js:26](../mob-data.js#L26), [mob-data.js:27](../mob-data.js#L27), [mob-data.js:28](../mob-data.js#L28), [mob-data.js:29](../mob-data.js#L29), [mob-data.js:30](../mob-data.js#L30), [mob-data.js:31](../mob-data.js#L31), [mob-data.js:32](../mob-data.js#L32), [mob-data.js:33](../mob-data.js#L33), [mob-data.js:34](../mob-data.js#L34), [mob-data.js:35](../mob-data.js#L35), [mob-data.js:36](../mob-data.js#L36), [mob-data.js:38](../mob-data.js#L38), [mob-data.js:39](../mob-data.js#L39), [mob-data.js:40](../mob-data.js#L40), [mob-data.js:41](../mob-data.js#L41), [mob-data.js:42](../mob-data.js#L42), [mob-data.js:43](../mob-data.js#L43), [mob-data.js:44](../mob-data.js#L44), [mob-data.js:45](../mob-data.js#L45), [mob-data.js:46](../mob-data.js#L46), [mob-data.js:47](../mob-data.js#L47), [mob-data.js:48](../mob-data.js#L48), [mob-data.js:49](../mob-data.js#L49), [mob-data.js:50](../mob-data.js#L50), [mob-data.js:51](../mob-data.js#L51), [mob-data.js:52](../mob-data.js#L52), [mob-data.js:53](../mob-data.js#L53), [mob-data.js:54](../mob-data.js#L54), [mob-data.js:55](../mob-data.js#L55), [mob-data.js:56](../mob-data.js#L56), [mob-data.js:57](../mob-data.js#L57), [mob-data.js:58](../mob-data.js#L58), [mob-data.js:59](../mob-data.js#L59), [mob-data.js:60](../mob-data.js#L60), [mob-data.js:61](../mob-data.js#L61), [mob-data.js:62](../mob-data.js#L62), [mob-data.js:63](../mob-data.js#L63), [mob-data.js:64](../mob-data.js#L64), [mob-data.js:65](../mob-data.js#L65), [mob-data.js:66](../mob-data.js#L66), [mob-data.js:67](../mob-data.js#L67), [mob-data.js:68](../mob-data.js#L68), [mob-data.js:69](../mob-data.js#L69), [mob-data.js:70](../mob-data.js#L70), [mob-data.js:71](../mob-data.js#L71), [mob-data.js:72](../mob-data.js#L72), [mob-data.js:73](../mob-data.js#L73), [mob-data.js:74](../mob-data.js#L74), [mob-data.js:75](../mob-data.js#L75), [mob-data.js:76](../mob-data.js#L76), [mob-data.js:77](../mob-data.js#L77), [mob-data.js:78](../mob-data.js#L78), [mob-data.js:79](../mob-data.js#L79), [mob-data.js:80](../mob-data.js#L80), [mob-data.js:81](../mob-data.js#L81), [mob-data.js:82](../mob-data.js#L82), [mob-data.js:83](../mob-data.js#L83), [mob-data.js:84](../mob-data.js#L84), [mob-data.js:85](../mob-data.js#L85), [mob-data.js:86](../mob-data.js#L86), [mob-data.js:87](../mob-data.js#L87), [mob-data.js:88](../mob-data.js#L88), [mob-data.js:89](../mob-data.js#L89), [mob-data.js:90](../mob-data.js#L90), [mob-data.js:91](../mob-data.js#L91), [mob-data.js:92](../mob-data.js#L92), [mob-data.js:93](../mob-data.js#L93), [mob-data.js:94](../mob-data.js#L94), [mob-data.js:95](../mob-data.js#L95), [mob-data.js:96](../mob-data.js#L96), [mob-data.js:97](../mob-data.js#L97), [mob-data.js:98](../mob-data.js#L98), [mob-data.js:99](../mob-data.js#L99), [mob-data.js:100](../mob-data.js#L100), [mob-data.js:101](../mob-data.js#L101), [skills.js:1325](../skills.js#L1325), [skills.js:1400](../skills.js#L1400), [skills.js:1428](../skills.js#L1428), [menus.js:456](../menus.js#L456), [inventory.js:56](../inventory.js#L56), [inventory.js:121](../inventory.js#L121), [progression.js:296](../progression.js#L296), [game.js:210](../game.js#L210), [game.js:269](../game.js#L269), [game.js:356](../game.js#L356), [game.js:359](../game.js#L359), [game.js:894](../game.js#L894), [game.js:1205](../game.js#L1205) |
| [hp](../index.html#L90) | i | [mob-data.js:5](../mob-data.js#L5), [mob-data.js:6](../mob-data.js#L6), [mob-data.js:7](../mob-data.js#L7), [mob-data.js:8](../mob-data.js#L8), [mob-data.js:9](../mob-data.js#L9), [mob-data.js:10](../mob-data.js#L10), [mob-data.js:11](../mob-data.js#L11), [mob-data.js:12](../mob-data.js#L12), [mob-data.js:13](../mob-data.js#L13), [mob-data.js:14](../mob-data.js#L14), [mob-data.js:15](../mob-data.js#L15), [mob-data.js:16](../mob-data.js#L16), [mob-data.js:17](../mob-data.js#L17), [mob-data.js:18](../mob-data.js#L18), [mob-data.js:19](../mob-data.js#L19), [mob-data.js:20](../mob-data.js#L20), [mob-data.js:21](../mob-data.js#L21), [mob-data.js:22](../mob-data.js#L22), [mob-data.js:23](../mob-data.js#L23), [mob-data.js:24](../mob-data.js#L24), [mob-data.js:25](../mob-data.js#L25), [mob-data.js:26](../mob-data.js#L26), [mob-data.js:27](../mob-data.js#L27), [mob-data.js:28](../mob-data.js#L28), [mob-data.js:29](../mob-data.js#L29), [mob-data.js:30](../mob-data.js#L30), [mob-data.js:31](../mob-data.js#L31), [mob-data.js:32](../mob-data.js#L32), [mob-data.js:33](../mob-data.js#L33), [mob-data.js:34](../mob-data.js#L34), [mob-data.js:35](../mob-data.js#L35), [mob-data.js:36](../mob-data.js#L36), [mob-data.js:38](../mob-data.js#L38), [mob-data.js:39](../mob-data.js#L39), [mob-data.js:40](../mob-data.js#L40), [mob-data.js:41](../mob-data.js#L41), [mob-data.js:42](../mob-data.js#L42), [mob-data.js:43](../mob-data.js#L43), [mob-data.js:44](../mob-data.js#L44), [mob-data.js:45](../mob-data.js#L45), [mob-data.js:46](../mob-data.js#L46), [mob-data.js:47](../mob-data.js#L47), [mob-data.js:48](../mob-data.js#L48), [mob-data.js:49](../mob-data.js#L49), [mob-data.js:50](../mob-data.js#L50), [mob-data.js:51](../mob-data.js#L51), [mob-data.js:52](../mob-data.js#L52), [mob-data.js:53](../mob-data.js#L53), [mob-data.js:54](../mob-data.js#L54), [mob-data.js:55](../mob-data.js#L55), [mob-data.js:56](../mob-data.js#L56), [mob-data.js:57](../mob-data.js#L57), [mob-data.js:58](../mob-data.js#L58), [mob-data.js:59](../mob-data.js#L59), [mob-data.js:60](../mob-data.js#L60), [mob-data.js:61](../mob-data.js#L61), [mob-data.js:62](../mob-data.js#L62), [mob-data.js:63](../mob-data.js#L63), [mob-data.js:64](../mob-data.js#L64), [mob-data.js:65](../mob-data.js#L65), [mob-data.js:66](../mob-data.js#L66), [mob-data.js:67](../mob-data.js#L67), [mob-data.js:68](../mob-data.js#L68), [mob-data.js:69](../mob-data.js#L69), [mob-data.js:70](../mob-data.js#L70), [mob-data.js:71](../mob-data.js#L71), [mob-data.js:72](../mob-data.js#L72), [mob-data.js:73](../mob-data.js#L73), [mob-data.js:74](../mob-data.js#L74), [mob-data.js:75](../mob-data.js#L75), [mob-data.js:76](../mob-data.js#L76), [mob-data.js:77](../mob-data.js#L77), [mob-data.js:78](../mob-data.js#L78), [mob-data.js:79](../mob-data.js#L79), [mob-data.js:80](../mob-data.js#L80), [mob-data.js:81](../mob-data.js#L81), [mob-data.js:82](../mob-data.js#L82), [mob-data.js:83](../mob-data.js#L83), [mob-data.js:84](../mob-data.js#L84), [mob-data.js:85](../mob-data.js#L85), [mob-data.js:86](../mob-data.js#L86), [mob-data.js:87](../mob-data.js#L87), [mob-data.js:88](../mob-data.js#L88), [mob-data.js:89](../mob-data.js#L89), [mob-data.js:90](../mob-data.js#L90), [mob-data.js:91](../mob-data.js#L91), [mob-data.js:92](../mob-data.js#L92), [mob-data.js:93](../mob-data.js#L93), [mob-data.js:94](../mob-data.js#L94), [mob-data.js:95](../mob-data.js#L95), [mob-data.js:96](../mob-data.js#L96), [mob-data.js:97](../mob-data.js#L97), [mob-data.js:98](../mob-data.js#L98), [mob-data.js:99](../mob-data.js#L99), [mob-data.js:100](../mob-data.js#L100), [mob-data.js:101](../mob-data.js#L101), [adventure.js:86](../adventure.js#L86), [equipment.js:356](../equipment.js#L356), [equipment.js:359](../equipment.js#L359), [cards.js:123](../cards.js#L123), [game.js:933](../game.js#L933) |
| [hpText](../index.html#L90) | strong | [game.js:933](../game.js#L933) |
| [sp](../index.html#L91) | i | [adventure.js:87](../adventure.js#L87), [equipment.js:356](../equipment.js#L356), [equipment.js:359](../equipment.js#L359), [cards.js:123](../cards.js#L123), [game.js:934](../game.js#L934) |
| [spText](../index.html#L91) | strong | [game.js:934](../game.js#L934) |
| [baseLabel](../index.html#L92) | label | [game.js:931](../game.js#L931) |
| [xp](../index.html#L92) | i | [game.js:935](../game.js#L935) |
| [xpText](../index.html#L92) | strong | [game.js:935](../game.js#L935) |
| [jobLabel](../index.html#L93) | label | [game.js:932](../game.js#L932) |
| [jobXp](../index.html#L93) | i | [game.js:936](../game.js#L936) |
| [jobText](../index.html#L93) | strong | [game.js:936](../game.js#L936) |
| [location](../index.html#L96) | div | — |
| [cityName](../index.html#L97) | span | [game.js:126](../game.js#L126) |
| [district](../index.html#L98) | div | [game.js:771](../game.js#L771), [game.js:941](../game.js#L941) |
| [clock](../index.html#L100) | div | [bars.js:58](../bars.js#L58) |
| [time](../index.html#L101) | time | [game.js:942](../game.js#L942) |
| [mobIcon](../index.html#L101) | canvas | [game.js:1350](../game.js#L1350) |
| [kills](../index.html#L101) | b | [disciplines.js:725](../disciplines.js#L725), [game.js:954](../game.js#L954) |
| [goal](../index.html#L102) | div | [game.js:953](../game.js#L953), [game.js:959](../game.js#L959) |
| [bossBar](../index.html#L103) | div | [game.js:158](../game.js#L158), [game.js:965](../game.js#L965), [game.js:967](../game.js#L967) |
| [bossReserve](../index.html#L103) | i | [game.js:971](../game.js#L971) |
| [ailments](../index.html#L104) | div | [bosses.js:271](../bosses.js#L271), [bosses.js:272](../bosses.js#L272) |
| [boostTimers](../index.html#L105) | div | [skills.js:1498](../skills.js#L1498) |
| [deck](../index.html#L107) | section | [music.js:52](../music.js#L52) |
| [areaName](../index.html#L108) | div | — |
| [regionName](../index.html#L108) | span | [game.js:961](../game.js#L961) |
| [sectorName](../index.html#L108) | b | [game.js:962](../game.js#L962) |
| [sectorStep](../index.html#L108) | span | [game.js:963](../game.js#L963) |
| [chestCount](../index.html#L108) | span | [game.js:964](../game.js#L964) |
| [options](../index.html#L109) | button | [music.js:49](../music.js#L49), [music.js:181](../music.js#L181) |
| [position](../index.html#L111) | span | [roles.js:132](../roles.js#L132), [roles.js:330](../roles.js#L330), [enemies.js:725](../enemies.js#L725), [music.js:68](../music.js#L68) |
| [song](../index.html#L111) | span | [music.js:36](../music.js#L36), [music.js:43](../music.js#L43), [music.js:46](../music.js#L46), [music.js:179](../music.js#L179) |
| [prevSong](../index.html#L113) | button | [music.js:183](../music.js#L183) |
| [playSong](../index.html#L114) | button | [music.js:50](../music.js#L50), [music.js:51](../music.js#L51), [music.js:185](../music.js#L185) |
| [nextSong](../index.html#L115) | button | [music.js:184](../music.js#L184) |
| [music](../index.html#L119) | button | [menus.js:427](../menus.js#L427), [menus.js:455](../menus.js#L455), [music.js:53](../music.js#L53), [music.js:70](../music.js#L70), [music.js:182](../music.js#L182), [music.js:200](../music.js#L200), [accounts.js:329](../accounts.js#L329), [game.js:336](../game.js#L336), [game.js:337](../game.js#L337) |
| [sound](../index.html#L120) | button | [game.js:239](../game.js#L239), [game.js:240](../game.js#L240), [game.js:241](../game.js#L241), [game.js:299](../game.js#L299) |
| [pause](../index.html#L121) | button | [menus.js:322](../menus.js#L322), [menus.js:338](../menus.js#L338), [menus.js:473](../menus.js#L473), [world.js:473](../world.js#L473), [world.js:474](../world.js#L474), [music.js:198](../music.js#L198), [music.js:199](../music.js#L199), [accounts.js:329](../accounts.js#L329), [game.js:300](../game.js#L300), [game.js:338](../game.js#L338), [game.js:346](../game.js#L346) |
| [map](../index.html#L123) | canvas | [menus.js:92](../menus.js#L92), [bars.js:58](../bars.js#L58), [music.js:159](../music.js#L159), [game.js:6](../game.js#L6) |
| [expandMap](../index.html#L123) | button | [game.js:301](../game.js#L301) |
| [nextCycle](../index.html#L125) | button | [game.js:292](../game.js#L292), [game.js:946](../game.js#L946), [game.js:947](../game.js#L947) |
| [warp](../index.html#L126) | button | [expedition.js:209](../expedition.js#L209), [expedition.js:254](../expedition.js#L254), [expedition.js:255](../expedition.js#L255), [expedition.js:287](../expedition.js#L287), [expedition.js:292](../expedition.js#L292), [expedition.js:337](../expedition.js#L337), [expedition.js:366](../expedition.js#L366), [expedition.js:383](../expedition.js#L383), [progression.js:222](../progression.js#L222), [provisions.js:87](../provisions.js#L87), [drops.js:101](../drops.js#L101), [game.js:291](../game.js#L291), [game.js:945](../game.js#L945), [game.js:950](../game.js#L950), [game.js:951](../game.js#L951) |
| [menuFold](../index.html#L127) | button | [bars.js:58](../bars.js#L58), [bars.js:102](../bars.js#L102) |
| [shortcuts](../index.html#L128) | nav | [bars.js:58](../bars.js#L58), [bars.js:73](../bars.js#L73), [bars.js:104](../bars.js#L104), [bars.js:110](../bars.js#L110), [bars.js:111](../bars.js#L111) |
| [statsButton](../index.html#L129) | button | [game.js:302](../game.js#L302) |
| [skillsButton](../index.html#L130) | button | [game.js:303](../game.js#L303) |
| [bagButton](../index.html#L131) | button | [game.js:304](../game.js#L304) |
| [bestiaryButton](../index.html#L132) | button | [game.js:298](../game.js#L298) |
| [rosterButton](../index.html#L133) | button | [game.js:296](../game.js#L296) |
| [accountButton](../index.html#L134) | button | [accounts.js:184](../accounts.js#L184), [accounts.js:185](../accounts.js#L185), [game.js:289](../game.js#L289) |
| [onlineStatus](../index.html#L134) | b | [accounts.js:181](../accounts.js#L181) |
| [departure](../index.html#L136) | div | — |
| [saveWarning](../index.html#L137) | span | [game.js:57](../game.js#L57), [game.js:75](../game.js#L75), [game.js:1347](../game.js#L1347) |
| [talk](../index.html#L138) | button | [town.js:51](../town.js#L51), [town.js:55](../town.js#L55), [game.js:290](../game.js#L290) |
| [townHint](../index.html#L139) | span | [town.js:54](../town.js#L54), [town.js:58](../town.js#L58) |
| [travelKeys](../index.html#L143) | div | [provisions.js:155](../provisions.js#L155), [bars.js:58](../bars.js#L58), [game.js:306](../game.js#L306) |
| [skillDock](../index.html#L144) | div | [bars.js:58](../bars.js#L58), [bars.js:68](../bars.js#L68), [bars.js:69](../bars.js#L69), [bars.js:113](../bars.js#L113), [bars.js:116](../bars.js#L116) |
| [skills](../index.html#L146) | section | [mob-data.js:5](../mob-data.js#L5), [mob-data.js:6](../mob-data.js#L6), [mob-data.js:7](../mob-data.js#L7), [mob-data.js:8](../mob-data.js#L8), [mob-data.js:9](../mob-data.js#L9), [mob-data.js:10](../mob-data.js#L10), [mob-data.js:11](../mob-data.js#L11), [mob-data.js:12](../mob-data.js#L12), [mob-data.js:13](../mob-data.js#L13), [mob-data.js:14](../mob-data.js#L14), [mob-data.js:15](../mob-data.js#L15), [mob-data.js:16](../mob-data.js#L16), [mob-data.js:17](../mob-data.js#L17), [mob-data.js:18](../mob-data.js#L18), [mob-data.js:19](../mob-data.js#L19), [mob-data.js:20](../mob-data.js#L20), [mob-data.js:21](../mob-data.js#L21), [mob-data.js:22](../mob-data.js#L22), [mob-data.js:23](../mob-data.js#L23), [mob-data.js:24](../mob-data.js#L24), [mob-data.js:25](../mob-data.js#L25), [mob-data.js:26](../mob-data.js#L26), [mob-data.js:27](../mob-data.js#L27), [mob-data.js:28](../mob-data.js#L28), [mob-data.js:29](../mob-data.js#L29), [mob-data.js:30](../mob-data.js#L30), [mob-data.js:31](../mob-data.js#L31), [mob-data.js:32](../mob-data.js#L32), [mob-data.js:33](../mob-data.js#L33), [mob-data.js:34](../mob-data.js#L34), [mob-data.js:35](../mob-data.js#L35), [mob-data.js:36](../mob-data.js#L36), [mob-data.js:38](../mob-data.js#L38), [mob-data.js:39](../mob-data.js#L39), [mob-data.js:40](../mob-data.js#L40), [mob-data.js:41](../mob-data.js#L41), [mob-data.js:42](../mob-data.js#L42), [mob-data.js:43](../mob-data.js#L43), [mob-data.js:44](../mob-data.js#L44), [mob-data.js:45](../mob-data.js#L45), [mob-data.js:46](../mob-data.js#L46), [mob-data.js:47](../mob-data.js#L47), [mob-data.js:48](../mob-data.js#L48), [mob-data.js:49](../mob-data.js#L49), [mob-data.js:50](../mob-data.js#L50), [mob-data.js:51](../mob-data.js#L51), [mob-data.js:52](../mob-data.js#L52), [mob-data.js:53](../mob-data.js#L53), [mob-data.js:54](../mob-data.js#L54), [mob-data.js:55](../mob-data.js#L55), [mob-data.js:56](../mob-data.js#L56), [mob-data.js:57](../mob-data.js#L57), [mob-data.js:58](../mob-data.js#L58), [mob-data.js:59](../mob-data.js#L59), [mob-data.js:60](../mob-data.js#L60), [mob-data.js:61](../mob-data.js#L61), [mob-data.js:62](../mob-data.js#L62), [mob-data.js:63](../mob-data.js#L63), [mob-data.js:64](../mob-data.js#L64), [mob-data.js:65](../mob-data.js#L65), [mob-data.js:66](../mob-data.js#L66), [mob-data.js:67](../mob-data.js#L67), [mob-data.js:68](../mob-data.js#L68), [mob-data.js:69](../mob-data.js#L69), [mob-data.js:70](../mob-data.js#L70), [mob-data.js:71](../mob-data.js#L71), [mob-data.js:72](../mob-data.js#L72), [mob-data.js:73](../mob-data.js#L73), [mob-data.js:74](../mob-data.js#L74), [mob-data.js:75](../mob-data.js#L75), [mob-data.js:76](../mob-data.js#L76), [mob-data.js:77](../mob-data.js#L77), [mob-data.js:78](../mob-data.js#L78), [mob-data.js:79](../mob-data.js#L79), [mob-data.js:80](../mob-data.js#L80), [mob-data.js:81](../mob-data.js#L81), [mob-data.js:82](../mob-data.js#L82), [mob-data.js:83](../mob-data.js#L83), [mob-data.js:84](../mob-data.js#L84), [mob-data.js:85](../mob-data.js#L85), [mob-data.js:86](../mob-data.js#L86), [mob-data.js:87](../mob-data.js#L87), [mob-data.js:88](../mob-data.js#L88), [mob-data.js:89](../mob-data.js#L89), [mob-data.js:90](../mob-data.js#L90), [mob-data.js:91](../mob-data.js#L91), [mob-data.js:92](../mob-data.js#L92), [mob-data.js:93](../mob-data.js#L93), [mob-data.js:94](../mob-data.js#L94), [mob-data.js:95](../mob-data.js#L95), [mob-data.js:96](../mob-data.js#L96), [mob-data.js:97](../mob-data.js#L97), [mob-data.js:98](../mob-data.js#L98), [mob-data.js:99](../mob-data.js#L99), [mob-data.js:100](../mob-data.js#L100), [mob-data.js:101](../mob-data.js#L101), [skills.js:804](../skills.js#L804), [skills.js:805](../skills.js#L805), [skills.js:813](../skills.js#L813), [skills.js:1053](../skills.js#L1053), [skills.js:1333](../skills.js#L1333), [skills.js:1376](../skills.js#L1376), [skills.js:1450](../skills.js#L1450), [skills.js:1455](../skills.js#L1455), [skills.js:1463](../skills.js#L1463), [skills.js:1472](../skills.js#L1472), [skills.js:1517](../skills.js#L1517), [menus.js:457](../menus.js#L457), [menus.js:537](../menus.js#L537), [cities.js:37](../cities.js#L37), [bars.js:5](../bars.js#L5), [bars.js:37](../bars.js#L37), [bars.js:39](../bars.js#L39), [bars.js:113](../bars.js#L113), [bars.js:127](../bars.js#L127), [game.js:357](../game.js#L357), [game.js:902](../game.js#L902) |
| [statCorner](../index.html#L148) | button | [bars.js:58](../bars.js#L58), [game.js:302](../game.js#L302), [game.js:903](../game.js#L903) |
| [statPoints](../index.html#L148) | b | [game.js:904](../game.js#L904) |
| [loot](../index.html#L149) | div | [relics.js:69](../relics.js#L69), [bars.js:58](../bars.js#L58) |
| [lootScope](../index.html#L150) | span | [game.js:938](../game.js#L938) |
| [zenyCount](../index.html#L151) | b | [game.js:770](../game.js#L770), [game.js:940](../game.js#L940) |
| [soulCount](../index.html#L152) | b | [game.js:769](../game.js#L769), [game.js:939](../game.js#L939) |
| [menuTip](../index.html#L154) | div | [menus.js:5](../menus.js#L5), [game.js:265](../game.js#L265) |
| [toast](../index.html#L155) | span | [menus.js:362](../menus.js#L362), [game.js:157](../game.js#L157), [game.js:252](../game.js#L252), [game.js:253](../game.js#L253), [game.js:766](../game.js#L766) |
| [overlay](../index.html#L156) | div | [accounts.js:24](../accounts.js#L24), [accounts.js:25](../accounts.js#L25), [accounts.js:102](../accounts.js#L102), [game.js:275](../game.js#L275), [game.js:283](../game.js#L283) |
| [dialog](../index.html#L157) | section | [cards.js:201](../cards.js#L201), [skills.js:1360](../skills.js#L1360), [skills.js:1456](../skills.js#L1456), [skills.js:1461](../skills.js#L1461), [skills.js:1464](../skills.js#L1464), [skills.js:1467](../skills.js#L1467), [skills.js:1473](../skills.js#L1473), [skills.js:1476](../skills.js#L1476), [skills.js:1477](../skills.js#L1477), [menus.js:124](../menus.js#L124), [menus.js:162](../menus.js#L162), [menus.js:181](../menus.js#L181), [menus.js:184](../menus.js#L184), [menus.js:207](../menus.js#L207), [menus.js:211](../menus.js#L211), [menus.js:224](../menus.js#L224), [menus.js:296](../menus.js#L296), [menus.js:334](../menus.js#L334), [menus.js:377](../menus.js#L377), [menus.js:450](../menus.js#L450), [menus.js:455](../menus.js#L455), [menus.js:466](../menus.js#L466), [menus.js:476](../menus.js#L476), [menus.js:519](../menus.js#L519), [menus.js:548](../menus.js#L548), [inventory.js:315](../inventory.js#L315), [inventory.js:382](../inventory.js#L382), [inventory.js:408](../inventory.js#L408), [inventory.js:669](../inventory.js#L669), [inventory.js:737](../inventory.js#L737), [progression.js:70](../progression.js#L70), [progression.js:79](../progression.js#L79), [progression.js:80](../progression.js#L80), [progression.js:236](../progression.js#L236), [progression.js:237](../progression.js#L237), [progression.js:276](../progression.js#L276), [progression.js:324](../progression.js#L324), [stylist.js:81](../stylist.js#L81), [town.js:187](../town.js#L187), [town.js:226](../town.js#L226), [town.js:242](../town.js#L242), [town.js:245](../town.js#L245), [town.js:246](../town.js#L246), [world.js:497](../world.js#L497), [music.js:242](../music.js#L242), [accounts.js:431](../accounts.js#L431), [accounts.js:510](../accounts.js#L510), [game.js:268](../game.js#L268), [game.js:270](../game.js#L270), [game.js:276](../game.js#L276), [game.js:277](../game.js#L277), [game.js:284](../game.js#L284), [game.js:305](../game.js#L305), [game.js:360](../game.js#L360) |
| [loading](../index.html#L159) | div | [game.js:1354](../game.js#L1354), [game.js:1360](../game.js#L1360) |
| [foundCard](../index.html#L161) | div | [cards.js:154](../cards.js#L154) |


## Funciones

En orden de carga y declaración. Funciones con nombre, constantes y variables de primer nivel, incluidas las constantes de las clausuras de skills y music. Buscar los manejadores anónimos por evento o ID de DOM.

### [mob-data.js](../mob-data.js)

[roMonsters 4](../mob-data.js#L4)

### [catalog.js](../catalog.js)

[enemyDifficulty 5](../catalog.js#L5) · [challenges 12](../catalog.js#L12) · [challenge 20](../catalog.js#L20) · [recordKey 23](../catalog.js#L23) · [regions 30](../catalog.js#L30) · [routeFloors 108](../catalog.js#L108) · [baseMilestones 109](../catalog.js#L109) · [pressure 110](../catalog.js#L110) · [modes 124](../catalog.js#L124) · [jobs 129](../catalog.js#L129) · [newCareers 153](../catalog.js#L153) · [defenseProfiles 174](../catalog.js#L174) · [attributes 175](../catalog.js#L175) · [baseJobs 184](../catalog.js#L184) · [limits 186](../catalog.js#L186) · [jobLimit 195](../catalog.js#L195) · [gates 196](../catalog.js#L196) · [signatures 198](../catalog.js#L198) · [heirs 206](../catalog.js#L206) · [descendants 209](../catalog.js#L209) · [lineage 212](../catalog.js#L212) · [draws 218](../catalog.js#L218) · [dropRates 222](../catalog.js#L222) · [drawPools 224](../catalog.js#L224) · [baseQuests 230](../catalog.js#L230) · [guildQuests 244](../catalog.js#L244) · [monsters 277](../catalog.js#L277) · [enemyStats 383](../catalog.js#L383) · [enemyBook 386](../catalog.js#L386) · [rewards 489](../catalog.js#L489) · [gearSlots 591](../catalog.js#L591) · [starterWeapons 595](../catalog.js#L595) · [equipment 596](../catalog.js#L596) · [extraDrops 679](../catalog.js#L679) · [drawGear 742](../catalog.js#L742) · [cardTable 751](../catalog.js#L751)

### [elements.js](../elements.js)

[elements 5](../elements.js#L5) · [elementChart 9](../elements.js#L9) · [elementIndex 21](../elements.js#L21) · [elementRate 22](../elements.js#L22) · [mobElements 25](../elements.js#L25) · [skillElements 61](../elements.js#L61) · [enemyElements 70](../elements.js#L70) · [weaponCards 78](../elements.js#L78) · [armorCards 79](../elements.js#L79) · [pieceElement 80](../elements.js#L80) · [mobGrade 88](../elements.js#L88) · [propertyName 92](../elements.js#L92) · [mobRates 95](../elements.js#L95) · [mobAffinity 100](../elements.js#L100) · [elementSummary 104](../elements.js#L104)

### [rivers.js](../rivers.js)

[riverBanks 4](../rivers.js#L4) · [bridgeSpans 13](../rivers.js#L13) · [riverPath 19](../rivers.js#L19) · [drawRiverLimits 25](../rivers.js#L25) · [drawCrossing 45](../rivers.js#L45) · [fieldPattern 53](../rivers.js#L53) · [paintTrails 59](../rivers.js#L59) · [paintRivers 81](../rivers.js#L81) · [plant 127](../rivers.js#L127)

### [landscape.js](../landscape.js)

[landscapeRandom 4](../landscape.js#L4) · [buildLandscape 14](../landscape.js#L14)

### [terrain.js](../terrain.js)

[reliefWidth 5](../terrain.js#L5) · [reliefSpans 6](../terrain.js#L6) · [reliefTest 7](../terrain.js#L7) · [sectorObstacles 19](../terrain.js#L19) · [paintSector 25](../terrain.js#L25) · [random 65](../terrain.js#L65) · [shade 71](../terrain.js#L71) · [plant 81](../terrain.js#L81) · [tree 85](../terrain.js#L85) · [canopy 107](../terrain.js#L107) · [plantTree 119](../terrain.js#L119)

### [navigation.js](../navigation.js)

[gatMesh 5](../navigation.js#L5) · [blocked 17](../navigation.js#L17) · [node 26](../navigation.js#L26) · [createNavigation 33](../navigation.js#L33) · [deckAt 54](../navigation.js#L54) · [ground 60](../navigation.js#L60) · [walkable 68](../navigation.js#L68) · [move 84](../navigation.js#L84) · [nearest 143](../navigation.js#L143) · [accessible 158](../navigation.js#L158) · [dry 162](../navigation.js#L162) · [safePoint 165](../navigation.js#L165) · [routeTo 181](../navigation.js#L181) · [approach 204](../navigation.js#L204) · [distanceTo 224](../navigation.js#L224) · [frontier 228](../navigation.js#L228) · [plots 253](../navigation.js#L253) · [straight 267](../navigation.js#L267) · [aim 274](../navigation.js#L274) · [trail 289](../navigation.js#L289) · [reachable 302](../navigation.js#L302)

### [adventure.js](../adventure.js)

[statCost 4](../adventure.js#L4) · [creationPoints 6](../adventure.js#L6) · [levelPoints 7](../adventure.js#L7) · [basePoints 8](../adventure.js#L8) · [earnedPoints 11](../adventure.js#L11) · [nextGrant 12](../adventure.js#L12) · [remainingPoints 16](../adventure.js#L16) · [startingStats 24](../adventure.js#L24) · [emptyProfile 29](../adventure.js#L29) · [defenseFor 33](../adventure.js#L33) · [gunTypes 40](../adventure.js#L40) · [dexWeapon 41](../adventure.js#L41) · [luckCurve 43](../adventure.js#L43) · [statsFor 47](../adventure.js#L47) · [baseXP 120](../adventure.js#L120) · [jobXP 121](../adventure.js#L121) · [legacyCharacterXP 122](../adventure.js#L122) · [characterXP 123](../adventure.js#L123) · [baseCost 124](../adventure.js#L124) · [jobCost 125](../adventure.js#L125) · [career 129](../adventure.js#L129) · [characterLevel 132](../adventure.js#L132) · [careerText 138](../adventure.js#L138) · [gainCharacterXP 142](../adventure.js#L142) · [pickups 158](../adventure.js#L158) · [supplies 166](../adventure.js#L166) · [markObtained 198](../adventure.js#L198) · [receive 204](../adventure.js#L204) · [loadProfile 210](../adventure.js#L210) · [manageSupply 232](../adventure.js#L232) · [sectorLoot 250](../adventure.js#L250) · [equipmentLoot 251](../adventure.js#L251) · [lootFactor 254](../adventure.js#L254) · [cardChance 257](../adventure.js#L257) · [rollLoot 263](../adventure.js#L263)

### [equipment.js](../equipment.js)

[refineRules 14](../equipment.js#L14) · [mineralPrices 21](../equipment.js#L21) · [gearSources 22](../equipment.js#L22) · [fitsJob 25](../equipment.js#L25) · [gearJobs 35](../equipment.js#L35) · [gearTier 44](../equipment.js#L44) · [reserveFits 47](../equipment.js#L47) · [protectedWeapon 50](../equipment.js#L50) · [twoHanded 53](../equipment.js#L53) · [gearIcon 56](../equipment.js#L56) · [gearInfo 59](../equipment.js#L59) · [itemLabel 63](../equipment.js#L63) · [newGear 67](../equipment.js#L67) · [starterWeapon 70](../equipment.js#L70) · [spareWeapon 75](../equipment.js#L75) · [prepareWeapon 84](../equipment.js#L84) · [shareWeapon 91](../equipment.js#L91) · [matchesPlace 102](../equipment.js#L102) · [occupies 105](../equipment.js#L105) · [occupying 108](../equipment.js#L108) · [removeConflicts 114](../equipment.js#L114) · [ensureEquipment 124](../equipment.js#L124) · [rollEquipment 212](../equipment.js#L212) · [storeEquipment 228](../equipment.js#L228) · [refreshOwners 236](../equipment.js#L236) · [outfit 243](../equipment.js#L243) · [gearLevel 251](../equipment.js#L251) · [activeGear 254](../equipment.js#L254) · [equipGear 274](../equipment.js#L274) · [changeFieldGear 288](../equipment.js#L288) · [pieceStats 319](../equipment.js#L319) · [gearModifiers 336](../equipment.js#L336) · [gearPrice 366](../equipment.js#L366) · [sellGear 373](../equipment.js#L373) · [smithCost 380](../equipment.js#L380) · [refineChance 392](../equipment.js#L392) · [materialBalance 398](../equipment.js#L398) · [canPay 402](../equipment.js#L402) · [spendMaterials 405](../equipment.js#L405) · [buyMineral 414](../equipment.js#L414) · [weaponBreakRate 420](../equipment.js#L420) · [breakWeapon 421](../equipment.js#L421) · [forge 433](../equipment.js#L433) · [hatRecipes 452](../equipment.js#L452) · [hatHunts 473](../equipment.js#L473) · [huntGoals 480](../equipment.js#L480) · [huntProgress 482](../equipment.js#L482) · [hasModel 486](../equipment.js#L486) · [craftHat 487](../equipment.js#L487)

### [cards.js](../cards.js)

[cardPlaces 4](../cards.js#L4) · [cardFits 34](../cards.js#L34) · [cardPosition 37](../cards.js#L37) · [maxCardRank 41](../cards.js#L41) · [cardRank 42](../cards.js#L42) · [collectCard 45](../cards.js#L45) · [cardValue 51](../cards.js#L51) · [cardPowers 54](../cards.js#L54) · [cardOwner 66](../cards.js#L66) · [initCards 71](../cards.js#L71) · [activeCard 99](../cards.js#L99) · [selectCard 103](../cards.js#L103) · [cardEffect 118](../cards.js#L118) · [cardGrowth 134](../cards.js#L134) · [cardPlace 142](../cards.js#L142) · [cardDeskFor 143](../cards.js#L143) · [cardPicture 148](../cards.js#L148) · [foundCard 152](../cards.js#L152) · [cardDesk 158](../cards.js#L158) · [changeCard 206](../cards.js#L206)

### [combat.js](../combat.js)

[impactRules 2](../combat.js#L2) · [cancelCharge 4](../combat.js#L4) · [chargeSkill 14](../combat.js#L14) · [receiveImpact 20](../combat.js#L20) · [drawCharge 32](../combat.js#L32) · [minimumMet 44](../combat.js#L44) · [priorityList 52](../combat.js#L52) · [reorderSkills 55](../combat.js#L55) · [bindPriorities 63](../combat.js#L63) · [startOrbit 78](../combat.js#L78) · [orbitPosition 81](../combat.js#L81) · [tickOrbit 85](../combat.js#L85) · [drawOrbit 95](../combat.js#L95) · [specializeElite 101](../combat.js#L101) · [promoteElite 112](../combat.js#L112) · [poisonRules 118](../combat.js#L118) · [poisonHero 119](../combat.js#L119) · [tickPoisonHero 126](../combat.js#L126) · [poisons 137](../combat.js#L137) · [venomHit 138](../combat.js#L138) · [weaponSizes 145](../combat.js#L145) · [raceRate 146](../combat.js#L146) · [matchup 147](../combat.js#L147) · [courtRules 153](../combat.js#L153) · [gravityPull 161](../combat.js#L161) · [court 171](../combat.js#L171) · [auraRing 175](../combat.js#L175) · [rememberAttack 180](../combat.js#L180) · [isolatedSprite 191](../combat.js#L191) · [digitSheets 199](../combat.js#L199) · [drawNumber 200](../combat.js#L200) · [wildlife 216](../combat.js#L216) · [regionalForm 221](../combat.js#L221) · [releaseCarried 229](../combat.js#L229) · [ecology 234](../combat.js#L234) · [guardPoint 265](../combat.js#L265) · [expeditionForm 282](../combat.js#L282) · [fieldCaptain 285](../combat.js#L285)

### [controls.js](../controls.js)

[settings 2](../controls.js#L2) · [refresh 15](../controls.js#L15) · [open 19](../controls.js#L19) · [capture 25](../controls.js#L25) · [gameClock 39](../controls.js#L39)

### [orchestrator.js](../orchestrator.js)

[adventureId 4](../orchestrator.js#L4) · [fieldScenes 5](../orchestrator.js#L5) · [gateSelected 9](../orchestrator.js#L9) · [sceneKey 10](../orchestrator.js#L10) · [journeys 11](../orchestrator.js#L11) · [guildPrice 17](../orchestrator.js#L17) · [journeySeconds 18](../orchestrator.js#L18) · [objectiveMode 22](../orchestrator.js#L22) · [resolved 23](../orchestrator.js#L23) · [mainRoute 24](../orchestrator.js#L24) · [adventureOpen 25](../orchestrator.js#L25) · [activeName 26](../orchestrator.js#L26) · [recordRoute 27](../orchestrator.js#L27) · [travelSheets 28](../orchestrator.js#L28) · [rollBosses 35](../orchestrator.js#L35) · [journeyTerrain 41](../orchestrator.js#L41) · [seedObjective 69](../orchestrator.js#L69) · [domains 87](../orchestrator.js#L87) · [sendObjectiveMob 91](../orchestrator.js#L91) · [objectiveCamp 105](../orchestrator.js#L105) · [seedDomain 117](../orchestrator.js#L117) · [towerGroups 123](../orchestrator.js#L123) · [sendTowerWave 128](../orchestrator.js#L128) · [towerPortal 139](../orchestrator.js#L139) · [objectiveProgress 144](../orchestrator.js#L144) · [objectiveKill 148](../orchestrator.js#L148) · [objectiveTick 157](../orchestrator.js#L157) · [summonRequired 209](../orchestrator.js#L209) · [tickAdventure 218](../orchestrator.js#L218) · [resolveBoss 223](../orchestrator.js#L223) · [advanceCycle 254](../orchestrator.js#L254) · [objectiveText 265](../orchestrator.js#L265) · [logAdventure 278](../orchestrator.js#L278) · [sectorLength 289](../orchestrator.js#L289) · [segmentProgress 290](../orchestrator.js#L290) · [hasTimeFor 291](../orchestrator.js#L291) · [sectorTime 292](../orchestrator.js#L292) · [routeTime 293](../orchestrator.js#L293) · [useWarp 294](../orchestrator.js#L294) · [mapProgress 302](../orchestrator.js#L302) · [miniPool 304](../orchestrator.js#L304) · [itinerary 308](../orchestrator.js#L308) · [secureVictory 313](../orchestrator.js#L313) · [victoryEligible 329](../orchestrator.js#L329) · [exitWings 335](../orchestrator.js#L335) · [canExtractFree 336](../orchestrator.js#L336) · [crossMap 338](../orchestrator.js#L338) · [adventureResult 354](../orchestrator.js#L354) · [routeLabel 360](../orchestrator.js#L360) · [runScore 363](../orchestrator.js#L363) · [recordText 368](../orchestrator.js#L368) · [openDuel 377](../orchestrator.js#L377) · [insideDuel 411](../orchestrator.js#L411) · [drawDuel 415](../orchestrator.js#L415)

### [director.js](../director.js)

[pressureLevel 2](../director.js#L2) · [pressureAt 6](../director.js#L6) · [baseWaveRate 11](../director.js#L11) · [directorPace 12](../director.js#L12) · [sampleDirector 13](../director.js#L13) · [mobLimit 51](../director.js#L51) · [waveRate 52](../director.js#L52) · [patrolSight 53](../director.js#L53) · [baseWaveFactor 54](../director.js#L54) · [waveDensity 63](../director.js#L63) · [initialJobPace 65](../director.js#L65) · [secondJobPace 66](../director.js#L66) · [directedExperience 67](../director.js#L67) · [rhythms 89](../director.js#L89) · [siegeElite 94](../director.js#L94) · [beat 95](../director.js#L95) · [preparing 99](../director.js#L99) · [updateBreath 100](../director.js#L100) · [rhythm 110](../director.js#L110) · [directedEventPace 120](../director.js#L120) · [siegeOrder 124](../director.js#L124) · [waveAngle 134](../director.js#L134) · [depthFactor 143](../director.js#L143) · [depthAttack 149](../director.js#L149) · [farmYield 154](../director.js#L154) · [objectiveXP 162](../director.js#L162) · [objectiveBudget 166](../director.js#L166) · [attackDirector 178](../director.js#L178) · [threatSteps 183](../director.js#L183) · [threatLevel 184](../director.js#L184) · [combatBand 190](../director.js#L190) · [careerAward 192](../director.js#L192) · [regroupCount 207](../director.js#L207) · [directedOffer 214](../director.js#L214) · [planPatrol 221](../director.js#L221) · [patrolCamp 230](../director.js#L230) · [fieldFront 249](../director.js#L249)

### [expedition.js](../expedition.js)

[visitorMVP 5](../expedition.js#L5) · [beginExpedition 6](../expedition.js#L6) · [receipt 10](../expedition.js#L10) · [exposure 17](../expedition.js#L17) · [cashRisk 20](../expedition.js#L20) · [subtractRisk 21](../expedition.js#L21) · [bankedProfile 50](../expedition.js#L50) · [settleRun 61](../expedition.js#L61) · [riskReport 73](../expedition.js#L73) · [askExit 80](../expedition.js#L80) · [extractRun 87](../expedition.js#L87) · [butterfly 95](../expedition.js#L95) · [farmBonus 101](../expedition.js#L101) · [offers 106](../expedition.js#L106) · [eventColors 120](../expedition.js#L120) · [siteForEvent 121](../expedition.js#L121) · [swarmSize 133](../expedition.js#L133) · [createOffer 139](../expedition.js#L139) · [eventClock 157](../expedition.js#L157) · [rollEvent 161](../expedition.js#L161) · [seedEvents 168](../expedition.js#L168) · [addEncounter 175](../expedition.js#L175) · [eventTarget 195](../expedition.js#L195) · [eventGuards 204](../expedition.js#L204) · [eventRounds 208](../expedition.js#L208) · [visibleEvents 214](../expedition.js#L214) · [berryAvailable 217](../expedition.js#L217) · [eventMenu 218](../expedition.js#L218) · [acceptEvent 234](../expedition.js#L234) · [eventJump 258](../expedition.js#L258) · [eventPrize 263](../expedition.js#L263) · [resolveEvent 268](../expedition.js#L268) · [swarmPoint 295](../expedition.js#L295) · [migrationLanes 309](../expedition.js#L309) · [eventWave 335](../expedition.js#L335) · [tickOffer 375](../expedition.js#L375) · [closeEncounters 405](../expedition.js#L405) · [expeditionTick 411](../expedition.js#L411) · [eventPosition 445](../expedition.js#L445) · [free 448](../expedition.js#L448) · [eventSignal 464](../expedition.js#L464) · [drawEvents 481](../expedition.js#L481) · [enterVault 510](../expedition.js#L510) · [leaveVault 520](../expedition.js#L520) · [limitVault 528](../expedition.js#L528) · [offerList 535](../expedition.js#L535) · [eventGuide 547](../expedition.js#L547) · [visitAcolyte 555](../expedition.js#L555) · [defendWaves 567](../expedition.js#L567) · [encounterTiles 583](../expedition.js#L583) · [encounterTile 584](../expedition.js#L584) · [eventTile 597](../expedition.js#L597) · [sacrificeKill 603](../expedition.js#L603)

### [professions.js](../professions.js)

[professionIcons 2](../professions.js#L2) · [professionCatalog 40](../professions.js#L40)

### [disciplines.js](../disciplines.js)

[stripChance 3](../disciplines.js#L3) · [strippedTarget 4](../disciplines.js#L4) · [applyStrip 6](../disciplines.js#L6) · [sacredCell 19](../disciplines.js#L19) · [sacredInside 23](../disciplines.js#L23) · [createDisciplines 27](../disciplines.js#L27) · [step 59](../disciplines.js#L59) · [earn 66](../disciplines.js#L66) · [comboSkill 74](../disciplines.js#L74) · [openCombo 80](../disciplines.js#L80) · [clergyScale 90](../disciplines.js#L90) · [restore 94](../disciplines.js#L94) · [overflow 98](../disciplines.js#L98) · [burst 103](../disciplines.js#L103) · [interrupt 107](../disciplines.js#L107) · [support 116](../disciplines.js#L116) · [patternTargets 131](../disciplines.js#L131) · [strike 143](../disciplines.js#L143) · [apply 177](../disciplines.js#L177) · [magnus 390](../disciplines.js#L390) · [sanctuary 408](../disciplines.js#L408) · [fireSphere 425](../disciplines.js#L425) · [advance 434](../disciplines.js#L434) · [predict 454](../disciplines.js#L454) · [sanctuaryReady 526](../disciplines.js#L526) · [allowed 541](../disciplines.js#L541) · [affordable 547](../disciplines.js#L547) · [range 563](../disciplines.js#L563) · [target 564](../disciplines.js#L564) · [factor 617](../disciplines.js#L617) · [before 637](../disciplines.js#L637) · [onImpact 662](../disciplines.js#L662) · [basic 697](../disciplines.js#L697) · [kill 724](../disciplines.js#L724) · [evade 729](../disciplines.js#L729) · [guard 732](../disciplines.js#L732) · [bonuses 755](../disciplines.js#L755) · [tick 776](../disciplines.js#L776) · [beat 808](../disciplines.js#L808) · [info 814](../disciplines.js#L814) · [controls 819](../disciplines.js#L819) · [select 833](../disciplines.js#L833)

### [skills.js](../skills.js)

[berserk 5](../skills.js#L5) · [rollSkillRanks 6](../skills.js#L6) · [extra 7](../skills.js#L7) · [draftSize 9](../skills.js#L9) · [chance 10](../skills.js#L10) · [auraRadius 14](../skills.js#L14) · [auraRanksFor 15](../skills.js#L15) · [ranks 16](../skills.js#L16) · [cooldownTypes 27](../skills.js#L27) · [physicalAttacks 28](../skills.js#L28) · [cooldownFor 33](../skills.js#L33) · [kind 34](../skills.js#L34) · [reduction 35](../skills.js#L35) · [book 42](../skills.js#L42) · [aura 43](../skills.js#L43) · [passive 46](../skills.js#L46) · [active 49](../skills.js#L49) · [bounds 53](../skills.js#L53) · [scaledHit 57](../skills.js#L57) · [offensive 58](../skills.js#L58) · [cap 61](../skills.js#L61) · [rank 62](../skills.js#L62) · [activeBuff 63](../skills.js#L63) · [percent 64](../skills.js#L64) · [matk 65](../skills.js#L65) · [withElement 68](../skills.js#L68) · [hit 74](../skills.js#L74) · [inside 75](../skills.js#L75) · [around 76](../skills.js#L76) · [crowd 77](../skills.js#L77) · [cc 78](../skills.js#L78) · [heal 84](../skills.js#L84) · [fire 93](../skills.js#L93) · [buff 94](../skills.js#L94) · [later 100](../skills.js#L100) · [tickStrikes 104](../skills.js#L104) · [barrage 112](../skills.js#L112) · [shoot 139](../skills.js#L139) · [gearRadius 152](../skills.js#L152) · [pulse 156](../skills.js#L156) · [field 172](../skills.js#L172) · [meteors 179](../skills.js#L179) · [trap 191](../skills.js#L191) · [tickFields 195](../skills.js#L195) · [spear 321](../skills.js#L321) · [falconHit 379](../skills.js#L379) · [blitz 385](../skills.js#L385) · [stormPulse 451](../skills.js#L451) · [dispellable 552](../skills.js#L552) · [bolts 558](../skills.js#L558) · [performance 583](../skills.js#L583) · [manualSkill 639](../skills.js#L639) · [paths 657](../skills.js#L657) · [school 681](../skills.js#L681) · [preparation 683](../skills.js#L683) · [recovery 702](../skills.js#L702) · [grandText 728](../skills.js#L728) · [autonomous 734](../skills.js#L734) · [sections 742](../skills.js#L742) · [trees 743](../skills.js#L743) · [grantSignature 763](../skills.js#L763) · [hasLearned 775](../skills.js#L775) · [jobSummary 776](../skills.js#L776) · [tier 784](../skills.js#L784) · [currentTier 787](../skills.js#L787) · [syncSkills 790](../skills.js#L790) · [initSkills 803](../skills.js#L803) · [skillBonuses 826](../skills.js#L826) · [skillGuard 858](../skills.js#L858) · [skillOnBasic 877](../skills.js#L877) · [costFor 914](../skills.js#L914) · [castTime 922](../skills.js#L922) · [weaponNeeded 929](../skills.js#L929) · [targetFor 946](../skills.js#L946) · [release 973](../skills.js#L973) · [refreshAuras 1009](../skills.js#L1009) · [tickAuras 1016](../skills.js#L1016) · [reserveLimit 1039](../skills.js#L1039) · [reservable 1040](../skills.js#L1040) · [toggleReservation 1044](../skills.js#L1044) · [canSpendSP 1060](../skills.js#L1060) · [updateSkills 1083](../skills.js#L1083) · [gravityPulse 1151](../skills.js#L1151) · [drawSkillEffects 1157](../skills.js#L1157) · [unlocked 1256](../skills.js#L1256) · [candidates 1257](../skills.js#L1257) · [canLearn 1258](../skills.js#L1258) · [drawOptions 1260](../skills.js#L1260) · [draw 1264](../skills.js#L1264) · [nextRank 1281](../skills.js#L1281) · [damageHint 1282](../skills.js#L1282) · [details 1290](../skills.js#L1290) · [chooseSkill 1297](../skills.js#L1297) · [showSkills 1336](../skills.js#L1336) · [superTree 1359](../skills.js#L1359) · [resolveChoice 1399](../skills.js#L1399) · [replaceDraft 1426](../skills.js#L1426) · [toggleSkill 1443](../skills.js#L1443) · [handleSkillMenu 1453](../skills.js#L1453) · [skillHUD 1481](../skills.js#L1481) · [updateBuffTimers 1497](../skills.js#L1497) · [updateSkillHUD 1515](../skills.js#L1515)

### [guardianes.js](../guardianes.js)

[royalThreshold 4](../guardianes.js#L4) · [royalTransition 7](../guardianes.js#L7) · [escortGroup 21](../guardianes.js#L21) · [addEscort 24](../guardianes.js#L24) · [formRanks 43](../guardianes.js#L43) · [rallyEscorts 60](../guardianes.js#L60) · [updateEscorts 80](../guardianes.js#L80) · [clearEscorts 109](../guardianes.js#L109) · [feastTarget 113](../guardianes.js#L113) · [beginFeast 117](../guardianes.js#L117) · [finishFeast 122](../guardianes.js#L122) · [summonCourt 135](../guardianes.js#L135) · [healByEscort 143](../guardianes.js#L143) · [guardianLeap 153](../guardianes.js#L153) · [guardianLanes 162](../guardianes.js#L162) · [guardianExit 173](../guardianes.js#L173) · [spiralPoint 183](../guardianes.js#L183)

### [bosses.js](../bosses.js)

[bossStyles 5](../bosses.js#L5) · [comboPause 71](../bosses.js#L71) · [bossArts 79](../bosses.js#L79) · [prepareBoss 182](../bosses.js#L182) · [secondBar 198](../bosses.js#L198) · [bossAilments 216](../bosses.js#L216) · [inflictAilment 222](../bosses.js#L222) · [afflicted 253](../bosses.js#L253) · [updateAilments 256](../bosses.js#L256) · [showAilments 266](../bosses.js#L266) · [steerBoss 276](../bosses.js#L276) · [chooseBossSkill 304](../bosses.js#L304) · [markBossArt 337](../bosses.js#L337) · [releaseBossArt 438](../bosses.js#L438)

### [oleadas.js](../oleadas.js)

[fieldWavesByRoute 5](../oleadas.js#L5) · [habitatWaves 34](../oleadas.js#L34) · [habitatAt 47](../oleadas.js#L47) · [fieldComposition 51](../oleadas.js#L51) · [waveSpecies 70](../oleadas.js#L70) · [fieldUnlock 75](../oleadas.js#L75)

### [roles.js](../roles.js)

[fieldPace 4](../roles.js#L4) · [threatBudget 5](../roles.js#L5) · [contactPattern 6](../roles.js#L6) · [bite 10](../roles.js#L10) · [front 11](../roles.js#L11) · [specialAttack 12](../roles.js#L12) · [profileRole 15](../roles.js#L15) · [fieldRoles 18](../roles.js#L18) · [venomPool 128](../roles.js#L128) · [setupRole 129](../roles.js#L129) · [hopSpeed 143](../roles.js#L143) · [roleLive 153](../roles.js#L153) · [classicCost 157](../roles.js#L157) · [threatLoad 160](../roles.js#L160) · [classicPermit 173](../roles.js#L173) · [jumpWindow 178](../roles.js#L178) · [tellTime 181](../roles.js#L181) · [leapTarget 185](../roles.js#L185) · [jumpExit 195](../roles.js#L195) · [blocksExit 212](../roles.js#L212) · [planLeap 221](../roles.js#L221) · [beginRoleAttack 241](../roles.js#L241) · [endRoleAttack 262](../roles.js#L262) · [tickRoleAttack 283](../roles.js#L283) · [stepRole 327](../roles.js#L327) · [drawRoleMark 355](../roles.js#L355) · [drawRoleOutlines 386](../roles.js#L386)

### [patrones.js](../patrones.js)

[steerField 5](../patrones.js#L5) · [validDestination 45](../patrones.js#L45) · [lateralPoint 48](../patrones.js#L48) · [lineZone 58](../patrones.js#L58) · [canReserve 67](../patrones.js#L67) · [planFieldAttack 78](../patrones.js#L78) · [nearbyAlly 102](../patrones.js#L102) · [supportTick 112](../patrones.js#L112) · [inAura 126](../patrones.js#L126) · [fieldImpact 130](../patrones.js#L130) · [moveLine 141](../patrones.js#L141) · [leavePool 156](../patrones.js#L156) · [poolTick 166](../patrones.js#L166) · [landingCue 176](../patrones.js#L176) · [shooterCue 186](../patrones.js#L186) · [rushCue 194](../patrones.js#L194) · [drawLineMark 205](../patrones.js#L205)

### [enemies.js](../enemies.js)

[initEnemies 3](../enemies.js#L3) · [physique 14](../enemies.js#L14) · [tuneWild 24](../enemies.js#L24) · [spawn 29](../enemies.js#L29) · [enemyFormation 99](../enemies.js#L99) · [enemyHitChance 117](../enemies.js#L117) · [enemyDamage 121](../enemies.js#L121) · [enemyHit 133](../enemies.js#L133) · [meleeProcs 154](../enemies.js#L154) · [meleeImpact 167](../enemies.js#L167) · [enemyCycles 178](../enemies.js#L178) · [enemySpells 187](../enemies.js#L187) · [markGround 227](../enemies.js#L227) · [releaseSpell 329](../enemies.js#L329) · [insideThreat 396](../enemies.js#L396) · [tickGravity 407](../enemies.js#L407) · [updateMarks 420](../enemies.js#L420) · [fieldSpells 469](../enemies.js#L469) · [pickEnemySkill 483](../enemies.js#L483) · [freezeMob 519](../enemies.js#L519) · [breakIce 527](../enemies.js#L527) · [shiftEnemy 532](../enemies.js#L532) · [distantCommon 539](../enemies.js#L539) · [beyondView 546](../enemies.js#L546) · [relocatePatrol 550](../enemies.js#L550) · [campSpot 553](../enemies.js#L553) · [makeCamp 563](../enemies.js#L563) · [atCamp 572](../enemies.js#L572) · [neighborOffsets 594](../enemies.js#L594) · [moveEnemies 595](../enemies.js#L595) · [drawThreats 788](../enemies.js#L788) · [packFrames 880](../enemies.js#L880) · [eclipseSheet 895](../enemies.js#L895) · [prepareEclipse 917](../enemies.js#L917) · [fallSheet 932](../enemies.js#L932) · [prepareFalls 945](../enemies.js#L945) · [reserveTint 977](../enemies.js#L977) · [tintedFrames 995](../enemies.js#L995) · [drawMobFrame 1040](../enemies.js#L1040) · [drawEnemy 1066](../enemies.js#L1066)

### [menus.js](../menus.js)

[mountMenuTips 4](../menus.js#L4) · [hide 7](../menus.js#L7) · [show 12](../menus.js#L12) · [icon 52](../menus.js#L52) · [action 55](../menus.js#L55) · [heading 58](../menus.js#L58) · [bag 61](../menus.js#L61) · [routePreviews 71](../menus.js#L71) · [routePreview 72](../menus.js#L72) · [towerMenu 82](../menus.js#L82) · [destinationCard 88](../menus.js#L88) · [expedition 96](../menus.js#L96) · [kafraMenu 126](../menus.js#L126) · [guide 143](../menus.js#L143) · [showStats 159](../menus.js#L159) · [editStats 209](../menus.js#L209) · [applyStats 226](../menus.js#L226) · [drawPortrait 239](../menus.js#L239) · [habitats 251](../menus.js#L251) · [monsterDetails 277](../menus.js#L277) · [materialSlots 285](../menus.js#L285) · [albumFrom 294](../menus.js#L294) · [album 295](../menus.js#L295) · [pause 336](../menus.js#L336) · [finish 348](../menus.js#L348) · [newFinds 379](../menus.js#L379) · [journalSummary 385](../menus.js#L385) · [showSummary 405](../menus.js#L405) · [confirmReset 426](../menus.js#L426) · [back 435](../menus.js#L435) · [onMenuClick 480](../menus.js#L480)

### [inventory.js](../inventory.js)

[bagTabs 3](../inventory.js#L3) · [storageTabs 6](../inventory.js#L6) · [inStorage 7](../inventory.js#L7) · [storageType 8](../inventory.js#L8) · [bagOutfit 13](../inventory.js#L13) · [bagTab 14](../inventory.js#L14) · [selectedSlot 15](../inventory.js#L15) · [lootLevel 16](../inventory.js#L16) · [maxItemLevel 17](../inventory.js#L17) · [bagOrder 18](../inventory.js#L18) · [filterEquipment 19](../inventory.js#L19) · [usableView 20](../inventory.js#L20) · [blockedBatch 21](../inventory.js#L21) · [bagOrders 22](../inventory.js#L22) · [bagNames 23](../inventory.js#L23) · [bagText 24](../inventory.js#L24) · [materialUses 25](../inventory.js#L25) · [sortItems 36](../inventory.js#L36) · [smithUid 68](../inventory.js#L68) · [smithOrders 69](../inventory.js#L69) · [zenyLabel 70](../inventory.js#L70) · [gearSlotsInBag 72](../inventory.js#L72) · [inventorySlots 83](../inventory.js#L83) · [gearButton 103](../inventory.js#L103) · [supplyButton 106](../inventory.js#L106) · [bagGrid 109](../inventory.js#L109) · [gearBonuses 128](../inventory.js#L128) · [activeEffects 135](../inventory.js#L135) · [pieceType 140](../inventory.js#L140) · [placeFor 146](../inventory.js#L146) · [plannedBranches 151](../inventory.js#L151) · [planJob 155](../inventory.js#L155) · [equipBlock 165](../inventory.js#L165) · [usableNow 177](../inventory.js#L177) · [pieceDetails 181](../inventory.js#L181) · [slotDetails 231](../inventory.js#L231) · [dollRows 276](../inventory.js#L276) · [mannequin 277](../inventory.js#L277) · [bagTitle 308](../inventory.js#L308) · [renderInventory 313](../inventory.js#L313) · [withKafra 333](../inventory.js#L333) · [openBag 334](../inventory.js#L334) · [moveKafraBatch 413](../inventory.js#L413) · [inventoryAction 443](../inventory.js#L443) · [saveGear 489](../inventory.js#L489) · [inspectPiece 497](../inventory.js#L497) · [modifyEquipment 504](../inventory.js#L504) · [bindGearDrag 537](../inventory.js#L537) · [stockLabel 560](../inventory.js#L560) · [forgePrice 564](../inventory.js#L564) · [forgeDetails 574](../inventory.js#L574) · [catalogMenu 596](../inventory.js#L596) · [workshopTab 631](../inventory.js#L631) · [workshopCategories 632](../inventory.js#L632) · [hatMenu 633](../inventory.js#L633) · [smithMenu 674](../inventory.js#L674) · [onGearClick 701](../inventory.js#L701)

### [progression.js](../progression.js)

[talents 3](../progression.js#L3) · [soulStats 8](../progression.js#L8) · [soulRank 13](../progression.js#L13) · [soulBonus 14](../progression.js#L14) · [talentLimit 15](../progression.js#L15) · [talentIds 16](../progression.js#L16) · [normalizeTalents 17](../progression.js#L17) · [clBudget 20](../progression.js#L20) · [freeCL 21](../progression.js#L21) · [buyTalent 24](../progression.js#L24) · [rankPrice 34](../progression.js#L34) · [talentPrice 38](../progression.js#L38) · [migrateRanks 40](../progression.js#L40) · [talentMenu 50](../progression.js#L50) · [resetDay 61](../progression.js#L61) · [resetTalents 62](../progression.js#L62) · [upgradesMenu 68](../progression.js#L68) · [gachaMenu 83](../progression.js#L83) · [initRoster 107](../progression.js#L107) · [possibleJobs 164](../progression.js#L164) · [drawTable 168](../progression.js#L168) · [rollDraw 176](../progression.js#L176) · [grantDraw 189](../progression.js#L189) · [awardDraw 210](../progression.js#L210) · [revealDraw 216](../progression.js#L216) · [promotionOptions 240](../progression.js#L240) · [deferPromotion 256](../progression.js#L256) · [showPromotion 262](../progression.js#L262) · [promote 278](../progression.js#L278) · [roster 301](../progression.js#L301) · [selectCharacter 328](../progression.js#L328)

### [stylist.js](../stylist.js)

[defaultLook 4](../stylist.js#L4) · [avatarAtlases 5](../stylist.js#L5) · [normalizeLook 9](../stylist.js#L9) · [appearanceOf 12](../stylist.js#L12) · [fieldAvatar 17](../stylist.js#L17) · [prepareFieldAvatar 18](../stylist.js#L18) · [drawSalonTile 46](../stylist.js#L46) · [stylistMenu 53](../stylist.js#L53) · [preview 82](../stylist.js#L82) · [refresh 87](../stylist.js#L87)

### [cities.js](../cities.js)

[cities 4](../cities.js#L4) · [townMap 59](../cities.js#L59) · [districtAt 60](../cities.js#L60) · [inStreet 63](../cities.js#L63) · [cityWalkable 71](../cities.js#L71) · [moveInCity 79](../cities.js#L79) · [cityRadar 90](../cities.js#L90)

### [streets.js](../streets.js)

[streetOpen 4](../streets.js#L4) · [streetLine 5](../streets.js#L5) · [cityPath 13](../streets.js#L13) · [visit 17](../streets.js#L17) · [expand 25](../streets.js#L25) · [walking 50](../streets.js#L50) · [walkTo 51](../streets.js#L51) · [stepOnStreet 63](../streets.js#L63)

### [town.js](../town.js)

[serviceDialogs 4](../town.js#L4) · [townServices 5](../town.js#L5) · [resident 7](../town.js#L7) · [serviceLabel 8](../town.js#L8) · [neighbors 13](../town.js#L13) · [canTalk 16](../town.js#L16) · [atService 19](../town.js#L19) · [closestService 22](../town.js#L22) · [speak 25](../town.js#L25) · [updateSquare 32](../town.js#L32) · [drawResidents 61](../town.js#L61) · [guildReady 89](../town.js#L89) · [recordJobPeak 90](../town.js#L90) · [materialSources 96](../town.js#L96) · [missingLabel 99](../town.js#L99) · [baseMissionIds 102](../town.js#L102) · [missionIds 103](../town.js#L103) · [creditBaseQuests 104](../town.js#L104) · [questState 116](../town.js#L116) · [completeQuest 131](../town.js#L131) · [guildTab 146](../town.js#L146) · [orderCard 147](../town.js#L147) · [boardContent 178](../town.js#L178) · [tickBoard 183](../town.js#L183) · [handleBoard 193](../town.js#L193) · [guildMenu 224](../town.js#L224) · [missionContent 248](../town.js#L248)

### [ramas.js](../ramas.js)

[branchVisitors 4](../ramas.js#L4) · [branchPools 5](../ramas.js#L5) · [branchNames 11](../ramas.js#L11) · [branchKind 12](../ramas.js#L12) · [announceBranch 16](../ramas.js#L16) · [seedBranch 22](../ramas.js#L22) · [branchSpawn 31](../ramas.js#L31) · [startBranch 54](../ramas.js#L54) · [branchPrize 76](../ramas.js#L76) · [endBranch 105](../ramas.js#L105) · [branchDeath 120](../ramas.js#L120) · [branchTick 126](../ramas.js#L126) · [branchTitle 170](../ramas.js#L170) · [branchTarget 176](../ramas.js#L176) · [drawBranch 186](../ramas.js#L186) · [moveRunner 194](../ramas.js#L194)

### [world.js](../world.js)

[terrainIndex 2](../world.js#L2) · [branchLeaders 6](../world.js#L6) · [currentSector 7](../world.js#L7) · [groundScale 14](../world.js#L14) · [arena 15](../world.js#L15) · [arrival 16](../world.js#L16) · [sizeArena 18](../world.js#L18) · [arenaPoint 27](../world.js#L27) · [fieldX 28](../world.js#L28) · [fieldY 29](../world.js#L29) · [clearOfTrees 30](../world.js#L30) · [clearSite 31](../world.js#L31) · [fallbackLandSeed 32](../world.js#L32) · [loadSector 33](../world.js#L33) · [fieldImage 74](../world.js#L74) · [releaseFloors 75](../world.js#L75) · [prepareFloor 82](../world.js#L82) · [paintObject 90](../world.js#L90) · [drawFloor 96](../world.js#L96) · [openPortal 118](../world.js#L118) · [drawPortal 135](../world.js#L135) · [reinforceMob 159](../world.js#L159) · [refreshThreat 169](../world.js#L169) · [treasureSites 179](../world.js#L179) · [seedField 181](../world.js#L181) · [seedCamp 218](../world.js#L218) · [scatterPatrols 232](../world.js#L232) · [reinforcementPoint 254](../world.js#L254) · [fieldWaves 278](../world.js#L278) · [enterSector 308](../world.js#L308) · [addChest 340](../world.js#L340) · [randomMaterials 352](../world.js#L352) · [checkTreasure 356](../world.js#L356) · [drawChests 378](../world.js#L378) · [chestInRange 389](../world.js#L389) · [drawRadar 390](../world.js#L390) · [travelers 469](../world.js#L469) · [showFieldMap 472](../world.js#L472) · [mark 475](../world.js#L475) · [goalMarkers 503](../world.js#L503) · [drawGoals 509](../world.js#L509) · [planPassage 521](../world.js#L521) · [link 524](../world.js#L524) · [nearPassage 546](../world.js#L546) · [crossPassage 550](../world.js#L550) · [remoteCache 558](../world.js#L558)

### [journal.js](../journal.js)

[orderDelay 4](../journal.js#L4) · [orderSlots 5](../journal.js#L5) · [orderBook 10](../journal.js#L10) · [orderPrizes 18](../journal.js#L18) · [orderText 26](../journal.js#L26) · [orderReward 32](../journal.js#L32) · [journalZones 33](../journal.js#L33) · [speciesMaterials 34](../journal.js#L34) · [journalMaterials 36](../journal.js#L36) · [initJournal 38](../journal.js#L38) · [orderState 58](../journal.js#L58) · [activeOrders 66](../journal.js#L66) · [acceptOrder 70](../journal.js#L70) · [settleOrder 77](../journal.js#L77) · [creditOrder 88](../journal.js#L88) · [journalSnapshot 107](../journal.js#L107)

### [midgard.js](../midgard.js)

[routes 4](../midgard.js#L4) · [routeOpen 5](../midgard.js#L5) · [initPassport 6](../midgard.js#L6) · [weighted 28](../midgard.js#L28) · [albumNames 33](../midgard.js#L33) · [miniSpecies 35](../midgard.js#L35) · [albumGroups 38](../midgard.js#L38) · [albumPool 44](../midgard.js#L44) · [albumWeight 47](../midgard.js#L47) · [consumeAlbum 51](../midgard.js#L51) · [albumButtons 59](../midgard.js#L59) · [bookMenu 63](../midgard.js#L63) · [albumOdds 81](../midgard.js#L81) · [mysticalChance 82](../midgard.js#L82) · [recordVictory 83](../midgard.js#L83) · [travelReport 98](../midgard.js#L98) · [archiveReady 107](../midgard.js#L107) · [archiveCard 108](../midgard.js#L108) · [archiveReport 116](../midgard.js#L116) · [advanceArchive 123](../midgard.js#L123) · [handleArchive 131](../midgard.js#L131) · [journeyNotice 136](../midgard.js#L136)

### [relics.js](../relics.js)

[qualityOdds 4](../relics.js#L4) · [qualities 10](../relics.js#L10) · [tierOdds 11](../relics.js#L11) · [rollBand 12](../relics.js#L12) · [rollQuality 16](../relics.js#L16) · [effectText 21](../relics.js#L21) · [affixCatalog 36](../relics.js#L36) · [newAffixes 51](../relics.js#L51) · [affixable 74](../relics.js#L74) · [optionsFor 75](../relics.js#L75) · [imprintLoot 78](../relics.js#L78) · [newLootCopy 88](../relics.js#L88) · [gearName 93](../relics.js#L93) · [normalizeLoot 97](../relics.js#L97) · [makePrize 113](../relics.js#L113) · [affixLabel 125](../relics.js#L125) · [pieceLabel 132](../relics.js#L132) · [equipmentComparison 138](../relics.js#L138) · [geffenOptions 164](../relics.js#L164) · [showGeffenChoice 172](../relics.js#L172) · [claimGeffen 182](../relics.js#L182) · [chooseGeffenPrize 189](../relics.js#L189) · [earnMark 199](../relics.js#L199) · [cashMarks 205](../relics.js#L205) · [trackSteps 211](../relics.js#L211) · [resolveStep 220](../relics.js#L220) · [refreshMovementTraits 231](../relics.js#L231) · [resetChangedTraits 236](../relics.js#L236) · [effectiveHit 243](../relics.js#L243) · [effectiveFlee 246](../relics.js#L246) · [activateTrait 249](../relics.js#L249) · [recoverTrait 254](../relics.js#L254) · [basicTraits 257](../relics.js#L257) · [afterBasic 264](../relics.js#L264) · [traitDamage 273](../relics.js#L273)

### [armory.js](../armory.js)

[headPlaces 4](../armory.js#L4) · [slotBudget 5](../armory.js#L5) · [careerWeapons 6](../armory.js#L6) · [weaponProfiles 25](../armory.js#L25) · [families 26](../armory.js#L26) · [reserveOwners 30](../armory.js#L30) · [meleeProfiles 36](../armory.js#L36) · [modelAccess 44](../armory.js#L44) · [capabilities 63](../armory.js#L63) · [newModels 66](../armory.js#L66) · [regionalHats 113](../armory.js#L113) · [rolesByEffect 141](../armory.js#L141) · [traitLabels 151](../armory.js#L151) · [modelTraits 173](../armory.js#L173) · [intrinsic 187](../armory.js#L187) · [eventTypes 201](../armory.js#L201) · [eventKey 203](../armory.js#L203) · [describeEffects 204](../armory.js#L204) · [refineFactor 206](../armory.js#L206) · [intrinsicValues 207](../armory.js#L207) · [modelText 211](../armory.js#L211)

### [gear-effects.js](../gear-effects.js)

[cardTraits 3](../gear-effects.js#L3) · [cardLinks 14](../gear-effects.js#L14) · [traitCaps 19](../gear-effects.js#L19) · [buildTraits 20](../gear-effects.js#L20) · [add 22](../gear-effects.js#L22) · [gearState 45](../gear-effects.js#L45) · [gearReady 52](../gear-effects.js#L52) · [gearHeal 60](../gear-effects.js#L60) · [gearTags 63](../gear-effects.js#L63) · [gearDamage 70](../gear-effects.js#L70) · [secondaryHit 95](../gear-effects.js#L95) · [gearStrike 96](../gear-effects.js#L96) · [gearPulse 101](../gear-effects.js#L101) · [queueGearHit 105](../gear-effects.js#L105) · [gearPoison 108](../gear-effects.js#L108) · [gearHit 118](../gear-effects.js#L118) · [gearKill 151](../gear-effects.js#L151) · [gearReward 167](../gear-effects.js#L167) · [gearCast 173](../gear-effects.js#L173) · [gearDefense 188](../gear-effects.js#L188) · [gearHurt 205](../gear-effects.js#L205) · [tickGear 212](../gear-effects.js#L212) · [tickGearVenom 242](../gear-effects.js#L242)

### [provisions.js](../provisions.js)

[fieldOdds 3](../provisions.js#L3) · [fieldItems 4](../provisions.js#L4) · [fieldItem 9](../provisions.js#L9) · [healDrop 17](../provisions.js#L17) · [rollGrade 27](../provisions.js#L27) · [potionHeal 31](../provisions.js#L31) · [takeFieldItem 34](../provisions.js#L34) · [fieldModifiers 69](../provisions.js#L69) · [canLand 76](../provisions.js#L76) · [flyWing 84](../provisions.js#L84) · [travelWing 95](../provisions.js#L95) · [intimidateLanding 103](../provisions.js#L103) · [wingLanding 109](../provisions.js#L109) · [travelHUD 151](../provisions.js#L151)

### [bars.js](../bars.js)

[hudBars 4](../bars.js#L4) · [persist 16](../bars.js#L16) · [label 19](../bars.js#L19) · [keyIndex 24](../bars.js#L24) · [shortcut 33](../bars.js#L33) · [space 42](../bars.js#L42) · [position 45](../bars.js#L45) · [eventBlocks 54](../bars.js#L54) · [layout 62](../bars.js#L62) · [bind 78](../bars.js#L78) · [mount 100](../bars.js#L100) · [collapse 103](../bars.js#L103) · [options 121](../bars.js#L121)

### [music.js](../music.js)

[radio 4](../music.js#L4) · [scores 7](../music.js#L7) · [scoreIds 15](../music.js#L15) · [all 17](../music.js#L17) · [prontera 23](../music.js#L23) · [level 24](../music.js#L24) · [history 31](../music.js#L31) · [persist 32](../music.js#L32) · [resizeTitle 35](../music.js#L35) · [paint 41](../music.js#L41) · [seekDisplay 65](../music.js#L65) · [sync 75](../music.js#L75) · [queue 87](../music.js#L87) · [changeScene 90](../music.js#L90) · [fade 96](../music.js#L96) · [choose 109](../music.js#L109) · [environment 119](../music.js#L119) · [step 140](../music.js#L140) · [display 153](../music.js#L153) · [toggle 161](../music.js#L161) · [mount 167](../music.js#L167) · [open 197](../music.js#L197)

### [ambience.js](../ambience.js)

[soundscape 4](../ambience.js#L4) · [reset 7](../ambience.js#L7) · [volume 15](../ambience.js#L15) · [sync 19](../ambience.js#L19) · [update 25](../ambience.js#L25) · [score 42](../ambience.js#L42) · [coin 54](../ambience.js#L54)

### [effects.js](../effects.js)

[isArcher 4](../effects.js#L4) · [drawArrow 5](../effects.js#L5) · [spellTile 10](../effects.js#L10) · [prepareCastFrames 16](../effects.js#L16) · [castCircle 25](../effects.js#L25) · [drawBlizzard 30](../effects.js#L30) · [launchProjectile 45](../effects.js#L45) · [flash 51](../effects.js#L51) · [skillVisual 54](../effects.js#L54) · [monsterVisual 69](../effects.js#L69) · [drawIce 76](../effects.js#L76) · [drawHolyLight 91](../effects.js#L91) · [layer 97](../effects.js#L97) · [spherePosition 125](../effects.js#L125) · [drawMonkOrbs 129](../effects.js#L129) · [drawPneuma 136](../effects.js#L136) · [sacredFloors 144](../effects.js#L144) · [drawSacredField 145](../effects.js#L145) · [drawGravity 176](../effects.js#L176) · [drawMagnusHit 193](../effects.js#L193) · [drawSpell 202](../effects.js#L202)

### [drops.js](../drops.js)

[dropFear 4](../drops.js#L4) · [collectLoot 11](../drops.js#L11) · [drop 24](../drops.js#L24) · [chestOdds 52](../drops.js#L52) · [scatterChest 53](../drops.js#L53) · [takeTreasure 88](../drops.js#L88) · [recordMaterial 103](../drops.js#L103) · [takeDrop 109](../drops.js#L109) · [updateDrops 148](../drops.js#L148) · [recoverDrops 165](../drops.js#L165) · [lootIcon 171](../drops.js#L171) · [dropLabelTop 195](../drops.js#L195) · [groundIcon 210](../drops.js#L210) · [drawDrops 238](../drops.js#L238)

### [online-config.js](../online-config.js)

[onlineConfig 3](../online-config.js#L3)

### [profiles.js](../profiles.js)

[validNickname 3](../profiles.js#L3) · [restoreProfile 6](../profiles.js#L6) · [check 10](../profiles.js#L10) · [inspect 13](../profiles.js#L13)

### [accounts.js](../accounts.js)

[accounts 4](../accounts.js#L4) · [guestAlias 13](../accounts.js#L13) · [welcome 19](../accounts.js#L19) · [notes 29](../accounts.js#L29) · [enter 100](../accounts.js#L100) · [readLobby 105](../accounts.js#L105) · [lobby 117](../accounts.js#L117) · [library 151](../accounts.js#L151) · [rpc 161](../accounts.js#L161) · [summary 166](../accounts.js#L166) · [status 170](../accounts.js#L170) · [refresh 178](../accounts.js#L178) · [cache 209](../accounts.js#L209) · [save 213](../accounts.js#L213) · [read 222](../accounts.js#L222) · [flush 228](../accounts.js#L228) · [presence 268](../accounts.js#L268) · [tick 280](../accounts.js#L280) · [checkpoint 288](../accounts.js#L288) · [install 298](../accounts.js#L298) · [disconnect 305](../accounts.js#L305) · [logout 312](../accounts.js#L312) · [askExit 328](../accounts.js#L328) · [quit 337](../accounts.js#L337) · [ownTab 342](../accounts.js#L342) · [login 351](../accounts.js#L351) · [download 418](../accounts.js#L418) · [message 426](../accounts.js#L426) · [previewFile 433](../accounts.js#L433) · [applyFile 441](../accounts.js#L441) · [sync 449](../accounts.js#L449) · [resolve 460](../accounts.js#L460) · [handle 481](../accounts.js#L481) · [task 507](../accounts.js#L507) · [panel 528](../accounts.js#L528) · [open 587](../accounts.js#L587)

### [game.js](../game.js)

[scene 4](../game.js#L4) · [ctx 5](../game.js#L5) · [map 6](../game.js#L6) · [TAU 7](../game.js#L7) · [clamp 8](../game.js#L8) · [dist 9](../game.js#L9) · [direction 10](../game.js#L10) · [formatTime 11](../game.js#L11) · [images 12](../game.js#L12) · [routeSheets 14](../game.js#L14) · [loadRouteSheet 15](../game.js#L15) · [keys 27](../game.js#L27) · [view 28](../game.js#L28) · [mapId 29](../game.js#L29) · [enemies 31](../game.js#L31) · [muted 32](../game.js#L32) · [profile 33](../game.js#L33) · [saveKey 34](../game.js#L34) · [unsavedLoot 43](../game.js#L43) · [autosave 44](../game.js#L44) · [saveInventory 48](../game.js#L48) · [resetProgress 61](../game.js#L61) · [recalculate 81](../game.js#L81) · [start 97](../game.js#L97) · [earnExperience 171](../game.js#L171) · [promotionDue 180](../game.js#L180) · [progress 184](../game.js#L184) · [sounds 218](../game.js#L218) · [playTeleport 219](../game.js#L219) · [play 223](../game.js#L223) · [updateSound 236](../game.js#L236) · [toggleSound 243](../game.js#L243) · [notify 251](../game.js#L251) · [resetInput 257](../game.js#L257) · [showDialog 263](../game.js#L263) · [closeDialog 279](../game.js#L279) · [moveHero 406](../game.js#L406) · [pushFrom 453](../game.js#L453) · [floatText 461](../game.js#L461) · [ring 466](../game.js#L466) · [physicalChance 469](../game.js#L469) · [rollAttack 472](../game.js#L472) · [defenseFactor 475](../game.js#L475) · [hurt 479](../game.js#L479) · [basicFactor 513](../game.js#L513) · [damageRange 516](../game.js#L516) · [damageMob 521](../game.js#L521) · [nearestMonster 625](../game.js#L625) · [meleeArc 649](../game.js#L649) · [drawWindup 655](../game.js#L655) · [basicStrike 667](../game.js#L667) · [resolveBasic 672](../game.js#L672) · [swing 702](../game.js#L702) · [autoAttack 708](../game.js#L708) · [clearFinalBattle 737](../game.js#L737) · [tickVisuals 751](../game.js#L751) · [update 760](../game.js#L760) · [spriteSource 811](../game.js#L811) · [spriteAtlas 814](../game.js#L814) · [drawCloak 823](../game.js#L823) · [drawBackItem 829](../game.js#L829) · [sprite 834](../game.js#L834) · [updateCharacter 891](../game.js#L891) · [setText 908](../game.js#L908) · [gaugeWidth 912](../game.js#L912) · [gauge 917](../game.js#L917) · [setHidden 926](../game.js#L926) · [updateHUD 930](../game.js#L930) · [resize 977](../game.js#L977) · [follow 990](../game.js#L990) · [ellipse 1001](../game.js#L1001) · [shadow 1009](../game.js#L1009) · [label 1022](../game.js#L1022) · [rays 1032](../game.js#L1032) · [spark 1036](../game.js#L1036) · [drawFountain 1046](../game.js#L1046) · [drawTown 1072](../game.js#L1072) · [drawHero 1085](../game.js#L1085) · [drawEffect 1141](../game.js#L1141) · [drawField 1211](../game.js#L1211) · [miniMap 1264](../game.js#L1264) · [draw 1285](../game.js#L1285) · [clockStep 1306](../game.js#L1306) · [animate 1308](../game.js#L1308) · [init 1316](../game.js#L1316) · [loadImages 1321](../game.js#L1321)

### [dps.cjs](../dps.cjs)

[env 3](../dps.cjs#L3) · [measure 4](../dps.cjs#L4) · [sample 16](../dps.cjs#L16) · [report 82](../dps.cjs#L82)

### [acolyte.cjs](../acolyte.cjs)

[env 3](../acolyte.cjs#L3) · [check 4](../acolyte.cjs#L4) · [reset 7](../acolyte.cjs#L7) · [dummy 20](../acolyte.cjs#L20) · [step 24](../acolyte.cjs#L24) · [rightClick 128](../acolyte.cjs#L128)

### [experiencia.cjs](../experiencia.cjs)

[vm 3](../experiencia.cjs#L3) · [study 4](../experiencia.cjs#L4) · [route 6](../experiencia.cjs#L6) · [kill 16](../experiencia.cjs#L16)

### [tests.cjs](../tests.cjs)

[assert 4](../tests.cjs#L4) · [fs 5](../tests.cjs#L5) · [path 6](../tests.cjs#L6) · [vm 7](../tests.cjs#L7) · [read 8](../tests.cjs#L8) · [noop 9](../tests.cjs#L9) · [canvas 10](../tests.cjs#L10) · [node 13](../tests.cjs#L13) · [env 16](../tests.cjs#L16) · [checks 27](../tests.cjs#L27) · [visitNpc 29](../tests.cjs#L29) · [professionChecks 950](../tests.cjs#L950) · [spend 970](../tests.cjs#L970) · [journalChecks 1048](../tests.cjs#L1048) · [walkChecks 1131](../tests.cjs#L1131) · [easyChecks 1153](../tests.cjs#L1153) · [contactChecks 1173](../tests.cjs#L1173) · [cadenceChecks 1204](../tests.cjs#L1204) · [arenaChecks14 1241](../tests.cjs#L1241) · [threatChecks 1277](../tests.cjs#L1277) · [pilotChecks 1359](../tests.cjs#L1359) · [spellChecks 1443](../tests.cjs#L1443)

### [geografia.cjs](../geografia.cjs)

[vm 4](../geografia.cjs#L4) · [env 5](../geografia.cjs#L5) · [checkGeography 7](../geografia.cjs#L7) · [checkRiver 80](../geografia.cjs#L80) · [trace 173](../geografia.cjs#L173)

### [balance.cjs](../balance.cjs)

[fs 3](../balance.cjs#L3) · [env 4](../balance.cjs#L4) · [audit 5](../balance.cjs#L5) · [structuredCopy 318](../balance.cjs#L318) · [arenaChecks 394](../balance.cjs#L394) · [performanceChecks 488](../balance.cjs#L488) · [cardChecks 530](../balance.cjs#L530) · [skillOfferChecks 600](../balance.cjs#L600) · [wizardDelivery 627](../balance.cjs#L627) · [musicalChecks 648](../balance.cjs#L648) · [audioChecks 706](../balance.cjs#L706)

### [navegador.cjs](../navegador.cjs)

[fs 3](../navegador.cjs#L3) · [assert 6](../navegador.cjs#L6) · [browser 8](../navegador.cjs#L8) · [check 11](../navegador.cjs#L11) · [js 64](../navegador.cjs#L64) · [capture 69](../navegador.cjs#L69) · [checkStart 312](../navegador.cjs#L312) · [checkAtlas 398](../navegador.cjs#L398) · [captureBridge 439](../navegador.cjs#L439) · [captureMap 451](../navegador.cjs#L451)

### [sprint22.cjs](../sprint22.cjs)

[vm 2](../sprint22.cjs#L2) · [check 3](../sprint22.cjs#L3) · [clear 9](../sprint22.cjs#L9) · [join 13](../sprint22.cjs#L13)

### [sprint22-ui.cjs](../sprint22-ui.cjs)

Ejecución directa del archivo.

### [sprint27.cjs](../sprint27.cjs)

[vm 2](../sprint27.cjs#L2) · [verify 3](../sprint27.cjs#L3)

### [sprint27-ui.cjs](../sprint27-ui.cjs)

Ejecución directa del archivo.

### [evaluar.cjs](../evaluar.cjs)

[vm 4](../evaluar.cjs#L4) · [env 5](../evaluar.cjs#L5) · [baseXP 6](../evaluar.cjs#L6) · [characterXP 7](../evaluar.cjs#L7) · [jobXP 8](../evaluar.cjs#L8) · [chance 9](../evaluar.cjs#L9) · [levels 10](../evaluar.cjs#L10) · [minutes 11](../evaluar.cjs#L11) · [levelAt 12](../evaluar.cjs#L12) · [trial 13](../evaluar.cjs#L13) · [simulate 88](../evaluar.cjs#L88) · [report 96](../evaluar.cjs#L96)

### [economia.cjs](../economia.cjs)

[vm 3](../economia.cjs#L3) · [study 4](../economia.cjs#L4) · [collect 15](../economia.cjs#L15) · [regionStudy 45](../economia.cjs#L45) · [selectedStudy 95](../economia.cjs#L95)

### [indexar-bgm.cjs](../indexar-bgm.cjs)

[fs 3](../indexar-bgm.cjs#L3) · [dir 4](../indexar-bgm.cjs#L4) · [title 5](../indexar-bgm.cjs#L5) · [tracks 19](../indexar-bgm.cjs#L19)

### [recursos/indexar.cjs](../recursos/indexar.cjs)

[fs 3](../recursos/indexar.cjs#L3) · [root 4](../recursos/indexar.cjs#L4) · [files 5](../recursos/indexar.cjs#L5) · [get 6](../recursos/indexar.cjs#L6) · [decode 7](../recursos/indexar.cjs#L7) · [original 8](../recursos/indexar.cjs#L8) · [scan 11](../recursos/indexar.cjs#L11) · [read 26](../recursos/indexar.cjs#L26) · [chunk 31](../recursos/indexar.cjs#L31) · [tile 37](../recursos/indexar.cjs#L37) · [pixels 38](../recursos/indexar.cjs#L38) · [thumb 39](../recursos/indexar.cjs#L39) · [sheet 40](../recursos/indexar.cjs#L40) · [firstFrame 49](../recursos/indexar.cjs#L49) · [part 51](../recursos/indexar.cjs#L51) · [rows 93](../recursos/indexar.cjs#L93) · [paired 94](../recursos/indexar.cjs#L94) · [summary 127](../recursos/indexar.cjs#L127)

### [recursos/profesiones.cjs](../recursos/profesiones.cjs)

[fs 3](../recursos/profesiones.cjs#L3) · [zlib 4](../recursos/profesiones.cjs#L4) · [output 5](../recursos/profesiones.cjs#L5) · [root 6](../recursos/profesiones.cjs#L6) · [extra 7](../recursos/profesiones.cjs#L7) · [regionsOnly 8](../recursos/profesiones.cjs#L8) · [files 9](../recursos/profesiones.cjs#L9) · [kr 10](../recursos/profesiones.cjs#L10) · [bases 11](../recursos/profesiones.cjs#L11) · [png 15](../recursos/profesiones.cjs#L15) · [itemsDir 16](../recursos/profesiones.cjs#L16) · [bmp 17](../recursos/profesiones.cjs#L17) · [icon 18](../recursos/profesiones.cjs#L18) · [exportBitmap 21](../recursos/profesiones.cjs#L21) · [read 66](../recursos/profesiones.cjs#L66) · [int 87](../recursos/profesiones.cjs#L87) · [pose 107](../recursos/profesiones.cjs#L107) · [geffen 128](../recursos/profesiones.cjs#L128) · [width 129](../recursos/profesiones.cjs#L129) · [u 130](../recursos/profesiones.cjs#L130) · [paint 131](../recursos/profesiones.cjs#L131) · [bodies 152](../recursos/profesiones.cjs#L152) · [sexes 153](../recursos/profesiones.cjs#L153) · [costume 161](../recursos/profesiones.cjs#L161) · [hair 261](../recursos/profesiones.cjs#L261) · [add 274](../recursos/profesiones.cjs#L274) · [regionalMobs 290](../recursos/profesiones.cjs#L290) · [originalMobs 293](../recursos/profesiones.cjs#L293) · [poses 295](../recursos/profesiones.cjs#L295) · [regionFrame 296](../recursos/profesiones.cjs#L296) · [counts 304](../recursos/profesiones.cjs#L304)

### [recursos/terrenos.cjs](../recursos/terrenos.cjs)

[fs 3](../recursos/terrenos.cjs#L3) · [assert 4](../recursos/terrenos.cjs#L4) · [root 5](../recursos/terrenos.cjs#L5) · [read 6](../recursos/terrenos.cjs#L6) · [selections 7](../recursos/terrenos.cjs#L7) · [cols 13](../recursos/terrenos.cjs#L13) · [tiles 14](../recursos/terrenos.cjs#L14) · [bitmap 15](../recursos/terrenos.cjs#L15) · [terrainData 30](../recursos/terrenos.cjs#L30) · [component 40](../recursos/terrenos.cjs#L40) · [korean 74](../recursos/terrenos.cjs#L74) · [ledge 75](../recursos/terrenos.cjs#L75) · [foliage 114](../recursos/terrenos.cjs#L114) · [first 116](../recursos/terrenos.cjs#L116) · [height 117](../recursos/terrenos.cjs#L117) · [paint 119](../recursos/terrenos.cjs#L119) · [mw 139](../recursos/terrenos.cjs#L139) · [sand 141](../recursos/terrenos.cjs#L141) · [tones 155](../recursos/terrenos.cjs#L155) · [chunk 187](../recursos/terrenos.cjs#L187) · [header 193](../recursos/terrenos.cjs#L193) · [output 195](../recursos/terrenos.cjs#L195)

### [recursos/riberas.cjs](../recursos/riberas.cjs)

[fs 5](../recursos/riberas.cjs#L5) · [assert 6](../recursos/riberas.cjs#L6) · [data 7](../recursos/riberas.cjs#L7) · [width 8](../recursos/riberas.cjs#L8) · [bitmap 9](../recursos/riberas.cjs#L9) · [model 23](../recursos/riberas.cjs#L23) · [uint 28](../recursos/riberas.cjs#L28) · [real 29](../recursos/riberas.cjs#L29) · [render 50](../recursos/riberas.cjs#L50) · [triangle 53](../recursos/riberas.cjs#L53) · [bridge 85](../recursos/riberas.cjs#L85) · [scenery 107](../recursos/riberas.cjs#L107) · [tiles 122](../recursos/riberas.cjs#L122) · [flora 144](../recursos/riberas.cjs#L144) · [chunk 151](../recursos/riberas.cjs#L151) · [header 157](../recursos/riberas.cjs#L157) · [output 159](../recursos/riberas.cjs#L159)

### [recursos/habilidades.cjs](../recursos/habilidades.cjs)

[fs 3](../recursos/habilidades.cjs#L3) · [dir 4](../recursos/habilidades.cjs#L4) · [read 5](../recursos/habilidades.cjs#L5) · [proposal 6](../recursos/habilidades.cjs#L6) · [defined 7](../recursos/habilidades.cjs#L7) · [aliases 8](../recursos/habilidades.cjs#L8) · [symbols 9](../recursos/habilidades.cjs#L9) · [skills 31](../recursos/habilidades.cjs#L31)

### [recursos/pisos.cjs](../recursos/pisos.cjs)

[fs 3](../recursos/pisos.cjs#L3) · [bake 5](../recursos/pisos.cjs#L5) · [root 6](../recursos/pisos.cjs#L6) · [args 7](../recursos/pisos.cjs#L7) · [keys 20](../recursos/pisos.cjs#L20) · [list 21](../recursos/pisos.cjs#L21) · [maps 23](../recursos/pisos.cjs#L23) · [index 24](../recursos/pisos.cjs#L24)

### [recursos/escena.cjs](../recursos/escena.cjs)

[fs 3](../recursos/escena.cjs#L3) · [root 4](../recursos/escena.cjs#L4) · [text 5](../recursos/escena.cjs#L5) · [vec 6](../recursos/escena.cjs#L6) · [read 7](../recursos/escena.cjs#L7) · [catalog 15](../recursos/escena.cjs#L15) · [bitmap 31](../recursos/escena.cjs#L31) · [rotation 58](../recursos/escena.cjs#L58) · [model 63](../recursos/escena.cjs#L63) · [uint 66](../recursos/escena.cjs#L66) · [str 67](../recursos/escena.cjs#L67) · [floats 68](../recursos/escena.cjs#L68) · [scene 106](../recursos/escena.cjs#L106) · [tex 109](../recursos/escena.cjs#L109)

### [recursos/trazado.cjs](../recursos/trazado.cjs)

[assert 3](../recursos/trazado.cjs#L3) · [recipes 4](../recursos/trazado.cjs#L4) · [frame 26](../recursos/trazado.cjs#L26) · [layout 27](../recursos/trazado.cjs#L27) · [around 37](../recursos/trazado.cjs#L37) · [pick 57](../recursos/trazado.cjs#L57)

### [recursos/proyeccion.cjs](../recursos/proyeccion.cjs)

[path 5](../recursos/proyeccion.cjs#L5) · [codec 6](../recursos/proyeccion.cjs#L6) · [waterRGB 7](../recursos/proyeccion.cjs#L7) · [bake 12](../recursos/proyeccion.cjs#L12) · [cell 25](../recursos/proyeccion.cjs#L25) · [project 36](../recursos/proyeccion.cjs#L36) · [triangle 41](../recursos/proyeccion.cjs#L41) · [quad 83](../recursos/proyeccion.cjs#L83) · [point 87](../recursos/proyeccion.cjs#L87)

### [recursos/capas.cjs](../recursos/capas.cjs)

[write 3](../recursos/capas.cjs#L3) · [webp 5](../recursos/capas.cjs#L5) · [pack 11](../recursos/capas.cjs#L11)

### [recursos/comprobar-mapas.cjs](../recursos/comprobar-mapas.cjs)

[fs 3](../recursos/comprobar-mapas.cjs#L3) · [env 4](../recursos/comprobar-mapas.cjs#L4) · [check 6](../recursos/comprobar-mapas.cjs#L6)
