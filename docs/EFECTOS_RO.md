# Atlas de fuentes visuales y sonoras

[Revisión de diseño](REVISION_HABILIDADES.md) · [Inventario por oficio](CATALOGO_HABILIDADES.md)

Fuentes de esta instalación en la carpeta data, un nivel por encima de Survivors. Inspección de 140 secuencias STR y 26 texturas individuales. El inventario enlaza cada técnica con material de trabajo. Este anexo describe los archivos encontrados. Las secuencias se leyeron como datos, sin ejecutar el cliente.

## Criterio de identificación

- **Cuerpo**. [salon.cjs](../recursos/salon.cjs) combina SPR y ACT. El estado de casteo y la animación con arma son independientes del efecto. Los dos sexos y las ocho direcciones están en [stylist.js](../stylist.js) y los datos de salón. El clip de Expanded Super Novice se comparte. El punto de apoyo es el pie del personaje. En sprite/Monstruos y Pjs hay pares SPR y ACT de skel_archer_arrow, amistr y marine_sphere. Esta última es la criatura de Alchemist. Evitar confundirla con las cargas de Monk.
- **Interfaz**. Cada nombre del [catálogo](CATALOGO_HABILIDADES.md) abre el PNG que usa el juego. El cliente usa el directorio de texturas de interfaz, subcarpeta item. El mapa [professionIcons](../professions.js#L2) explica los préstamos. El icono de Blast Mine ya ilustra Trap Detonation, el de Detect ilustra Precise Shot, el de Whistle ilustra Rhythm y el de Wink of Charm ilustra Dance Momentum. Si se añaden las técnicas originales, devolverles antes sus iconos.
- **Efecto**. Las capas de textura/effect se comparan con [effects.js](../effects.js), [conjuros.cjs](../recursos/conjuros.cjs) y las imágenes de referencia aportadas. Los archivos STR guardan capas, posiciones, intervalos y texturas. Encontrarlos no demuestra una asociación individual en el cliente. SkillEffectInfoList solo menciona diez símbolos del inventario de iconos y varios corresponden a oficios posteriores. Para las demás asociaciones se conserva el grado de candidato. La comparación visual completa de cada animación queda pendiente.
- **Audio**. Se verificó la presencia de archivos candidatos en wav/effect. Validar el golpe concreto de cada sonido por escucha antes de conectarlo. Evitar disparar audio por enemigo en un pulso colectivo.
- **Uso**. La procedencia es la carpeta local aportada. No se verificó una licencia de redistribución. Conservar las rutas como referencias de producción. No publicar copias de los originales ni incluir esta carpeta en el cliente por defecto.

## Lectura de las cuatro referencias

| Referencia aportada | Qué conservar | Recursos y límite |
| --- | --- | --- |
| Tienda | Inventario y carrito juntos, precio y total visibles | Reutilizar iconos y ventana de la mochila. Confirmar la venta al final. |
| Esferas | Núcleo blanco y halo violeta alrededor del cuerpo | Comparar round_sphere.bmp con la captura. Dibujar únicamente las cargas reales y dividir detrás y delante del actor por altura. |
| Chain Combo | Líneas de velocidad que convergen, anillo corto y texto legible | 연환.str usa pika02.bmp. Combinar con la pose de puño. Validar cada golpe por separado. |
| Magnus | Baldosas luminosas cruzadas y destello de impacto separado | magnus.str incluye capas ceremoniales. El dibujo del suelo debe seguir las 33 celdas de skill.cpp, no la silueta completa de la secuencia. Reutilizar holyhit.str para el impacto. |

## Secuencias en texture/effect

Se muestran el último cuadro declarado y los cuadros por segundo, la cantidad declarada de capas, el primer centro X e Y encontrado y el mayor lado medido en coordenadas de los cuadriláteros. No aplicar estas coordenadas como píxeles de pantalla. Primero centrar por la referencia de la capa y después ajustar a la huella de la técnica. La lista final indica las texturas invocadas y la falta de alguna en el mismo directorio. Los nombres coreanos se decodificaron como EUC-KR. Entre paréntesis figura el nombre local cuando difiere.

| STR | Cuadro / fps | Capas | Centro · lado máx. | Texturas |
| --- | --- | --- | --- | --- |
| `ac_concentration.str` | 50 / 60 | 10 | 320, 260 · 256 | pokjuk_d.bmp, pokjuk_c.bmp, lens_b.bmp |
| `adrenaline.str` | 95 / 60 | 7 | 337, 281 · 512 | aaa copy.bmp, poison_pistal.bmp, pistor_o_p.bmp, bbbb.bmp |
| `aimed.str` | 90 / 60 | 6 | 350, 260 · 142 | target1.bmp, target2.bmp, target3.bmp, ring_zigzag.bmp, ring_b.bmp |
| `all_full_throttle.str` | 120 / 60 | 18 | 200, 120 · 256 | pika02.bmp, throttle.bmp, ring_b.bmp, freeze.bmp |
| `angel.str` | 104 / 60 | 37 | 337, 176 · 229 | wing003.bmp, wing004.bmp, anglewing.bmp, wing000.bmp, wing002.bmp, wing_paticle00.bmp, wing_paticle01.bmp, wing_paticle02.bmp |
| `angelus.str` | 236 / 60 | 11 | 320, 251 · 340 | jong0001.bmp, jong0002.bmp, jong0003.bmp, jong0004.bmp, jong0005.bmp, jong0010.bmp, jong0011.bmp, jong0013.bmp, jong0014.bmp, wing_paticle01.bmp, wing_paticle02.bmp, wing_paticle00.bmp, tul0003.bmp, ring.bmp |
| `arrowshot.str` | 19 / 60 | 5 | 306, 175 · 91 | allow_b.bmp, allow_a.bmp |
| `aspersio.str` | 140 / 60 | 13 | 364, 295 · 640 | aspersio_cup .bmp, ring.bmp |
| `assasin_poisonreact.str` | 111 / 60 | 3 | 320, 288 · 128 | ring_zigzag.bmp |
| `asum.str` | 150 / 60 | 33 | 320, 129 · 640 | cross_old.bmp, wing4.bmp, wing3.bmp, wing2.bmp, prist.bmp, prist-3.bmp, wing1.bmp, fff.bmp, explosive_1_128.bmp, thunder_pang.bmp, thunder_center.bmp |
| `aura.str` | 79 / 60 | 17 | 320, 240 · 256 | armor.bmp, sword0.bmp, sword1.bmp, sword2.bmp, sword3.bmp, sword4.bmp, sword5.bmp, sword6.bmp, 14copy~1.bmp, 15coip~1.bmp, boom.bmp · **Revisar** 14copy~1.bmp, 15coip~1.bmp |
| `autocounter.str` | 40 / 60 | 12 | 320, 277 · 256 | freeze_ice_part.bmp, counter.bmp, ring_b.bmp, thunder_ball_a.bmp, thunder_ball_d.bmp, thunder_ball_b.bmp |
| `benedictio.str` | 155 / 60 | 33 | 313, 163 · 640 | sanctuaria_angel_wing_down2.bmp, sanctuaria_angel_wing_upa.bmp, sanctuaria_angel_wing_up.bmp, saint.bmp, recovery_angel.bmp, ff.bmp, ring.bmp, round_sphere.bmp |
| `black_hammerfall.str` | 78 / 60 | 12 | 465, 92 · 512 | hammer.bmp, smoke_mud.bmp, explosive_1_128.bmp, lord_blast_f.bmp, storn_a.bmp |
| `black_sword_mini.str` | 103 / 60 | 6 | 320, 160 · 128 | black_sword.bmp, lord_blast_e.bmp |
| `blastmine.str` | 95 / 60 | 18 | 320, 342 · 426 | blast_stick.bmp, fire_blast.bmp, lord_blast_d.bmp, fire_smoke_b.bmp, meteo_comet_a.bmp, meteo_comet_b.bmp, meteo_comet_c.bmp, meteo_comet_e.bmp |
| `bowling.str` | 15 / 60 | 7 | 229, 282 · 302 | shockwave_c.bmp, shockwave_d.bmp, shockwave_e.bmp |
| `brandish.str` | 51 / 60 | 20 | 320, 320 · 384 | dust_part.bmp, pokjuk_c.bmp, ring_b.bmp, invenom_ring.bmp, fire_smoke_d.bmp, fire_smoke_c.bmp |
| `brandish2.str` | 38 / 60 | 15 | 320, 330 · 432 | ring_b.bmp, safeline.bmp, freeze_ice_part.bmp, lens_b.bmp |
| `bs_refinesuccess.str` | 100 / 60 | 17 | 365, 191 · 224 | black_hammer_small.bmp, black_moru.bmp, black_sword.bmp, pika02.bmp, ring_b.bmp, success.bmp |
| `cart.str` | 104 / 60 | 15 | 320, 240 · 716 | text.bmp, poring.bmp, fire_blast.bmp, fire_ivy.bmp, ring_b.bmp, line.bmp, lord_blast_e_small.bmp |
| `cartrevolution.str` | 60 / 60 | 12 | 320, 260 · 288 | invenom_ring.bmp, lens_b.bmp, explosive_1_128.bmp |
| `claymore.str` | 60 / 60 | 25 | 320, 330 · 640 | fire_blast.bmp, fire_smoke_b.bmp, lord_blast_c.bmp, lord_blast_d.bmp, pokjuk_c.bmp |
| `cloudh.str` | 80 / 60 | 5 | 320, 208 · 128 | freezesmall.bmp, light1.bmp, light2.bmp |
| `concentration.str` | 50 / 60 | 10 | 320, 260 · 256 | pokjuk_d.bmp, pokjuk_c.bmp, lens_b.bmp |
| `crash earth.str` | 78 / 60 | 12 | 465, 92 · 512 | hammer.bmp, smoke_mud.bmp, explosive_1_128.bmp, lord_blast_f.bmp, storn_a.bmp |
| `crashearth.str` | 79 / 60 | 13 | 465, 92 · 640 | hammer.bmp, smoke_mud.bmp, explosive_1_128.bmp, lord_blast_f.bmp, storn_a.bmp |
| `cross.str` | 121 / 60 | 11 | 320, 240 · 1354 | cross1.bmp, pokjuk_a.bmp |
| `cure_min.str` | 67 / 60 | 7 | 320, 210 · 241 | thunder_center.bmp, lord_blast_e_small.bmp, freeze_ice_part.bmp |
| `cure.str` | 107 / 60 | 12 | 320, 103 · 276 | round_sphere.bmp, cure.bmp, thunder_center.bmp, lord_blast_e_small.bmp, freeze_ice_part.bmp |
| `cwound.str` | 60 / 60 | 10 | 330, 200 · 128 | lens_r.bmp |
| `defense.str` | 120 / 60 | 7 | 320, 180 · 384 | shield.bmp, thunder_pang.bmp, ring_b.bmp, pokjuk_c.bmp |
| `deffender.str` | 60 / 60 | 4 | 320, 240 · 128 | shield.bmp, ring_b.bmp, pokjuk_d.bmp |
| `detoxication.str` | 95 / 60 | 22 | 320, 119 · 192 | depoison.bmp, cap_red.bmp, cap_blue.bmp, pika02.bmp, ring.bmp |
| `devotion.str` | 90 / 60 | 6 | 320, 160 · 128 | devotion.bmp, thunder_center.bmp, freezing_particle.bmp, ring_b.bmp |
| `dust.str` | 120 / 60 | 46 | 128, 320 · 512 | dust1.bmp, explosive_1_128.bmp, blast.bmp, dust_blast.bmp, ring_b.bmp, dust_b_1.bmp, stone_part.bmp |
| `earthhit.str` | 17 / 60 | 7 | 320, 335 · 256 | dust_part.bmp, stone_part.bmp, freeze_ice_part.bmp, pikapika.bmp |
| `enc_fire.str` | 40 / 60 | 8 | 320, 280 · 323 | invenom_ring.bmp, lens_r.bmp, pokjuk_c.bmp, lord_blast_f.bmp |
| `enc_ice.str` | 50 / 60 | 6 | 320, 310 · 138 | freeze_ice.bmp, freeze_a.bmp, freeze_ice_part.bmp |
| `enc_wind.str` | 43 / 60 | 9 | 320, 280 · 322 | shockwave_c.bmp, shockwave_d.bmp, shockwave_e.bmp, pokjuk_c.bmp |
| `energycoat.str` | 60 / 60 | 4 | 320, 210 · 384 | thunder_ball_a.bmp, thunder_ball_b.bmp, thunder_ball_c.bmp, thunder_ball_d.bmp, thunder_ball_e.bmp, thunder_ball_f.bmp, thunder_pang.bmp, plazma_a.bmp, plazma_b.bmp, plazma_c.bmp |
| `fire dragon.str` | 120 / 60 | 6 | 320, 280 · 360 | lord_blast_b.bmp, blast_stick.bmp, lord_stick_a.bmp, lord_stick_b.bmp, lord_stick_c.bmp, lord_stick_e.bmp, lord_stick_f.bmp, lord_stick_g.bmp, lord_stick_h.bmp, lord_stick_plazma_a.bmp, lord_stick_plazma_b.bmp, lord_stick_plazma_c.bmp |
| `fire.str` | 40 / 60 | 14 | 320, 180 · 358 | fire_a.bmp, fire_b.bmp, pika02.bmp, lord_blast_b.bmp |
| `firehit.str` | 26 / 60 | 13 | 320, 280 · 525 | invenom_ring.bmp, lens_r.bmp, pokjuk_c.bmp, firering.bmp |
| `firepillar.str` | 113 / 60 | 11 | 320, 224 · 384 | meteo_comet_a.bmp, meteo_comet_d.bmp, meteo_comet_e.bmp, meteo_comet_c.bmp, fire_smoke_b.bmp, fire_fall_b.bmp, lord_blast_d.bmp |
| `firepillarbomb.str` | 75 / 60 | 11 | 320, 331 · 592 | fire_blast.bmp, blast_stick.bmp, lord_blast_c.bmp, lord_blast_d.bmp, fire_smoke_b.bmp |
| `firewall.str` | 40 / 60 | 11 | 320, 329 · 272 | fire_a.bmp, fire_b.bmp, pika01.bmp, pika03.bmp |
| `firewall1.str` | 55 / 60 | 8 | 322, 367 · 250 | fire_a.bmp, fire_b.bmp |
| `flower_leaf.str` | 120 / 60 | 13 | 320, 240 · 256 | a0002.bmp, a0004.bmp, a0006.bmp, a0010.bmp, pokjuk_c.bmp, ring_b.bmp |
| `freeze.str` | 60 / 60 | 8 | 321, 252 · 295 | freeze_a.bmp, freeze_ice.bmp, explosive_1_128.bmp |
| `freezing.str` | 51 / 60 | 13 | 319, 332 · 176 | freezing_stick.bmp, freezing_smoke.bmp |
| `gloria.str` | 130 / 60 | 7 | 360, 183 · 258 | gloria_nun.bmp, gloria_bible.bmp |
| `hit.str` | 21 / 60 | 7 | 287, 239 · 307 | explosive_1_128.bmp |
| `holy_cross.str` | 90 / 60 | 7 | 230, 240 · 512 | slash_b_.bmp, lens_b.bmp |
| `holyhit.str` | 30 / 60 | 10 | 320, 280 · 384 | freeze_ice_part.bmp, cross_old.bmp, ring.bmp, ring_b.bmp, pokjuk_a.bmp, lens_r.bmp |
| `hunter_shockwave_blue.str` | 29 / 60 | 4 | 320, 292 · 166 | thunder_ball_a.bmp, thunder_ball_b.bmp, thunder_ball_c.bmp, thunder_ball_d.bmp, thunder_ball_e.bmp, thunder_ball_f.bmp, thunder_plazma_blast_a.bmp, thunder_plazma_blast_b.bmp |
| `i_manus.str` | 155 / 60 | 19 | 320, 141 · 192 | priest_ansu_angel.bmp, f.bmp, priest_angel_wing.bmp, priest_angel_hair.bmp, priest_angel_hand.bmp, round_kirakira.bmp, round_sphere.bmp |
| `impositio.str` | 155 / 60 | 19 | 320, 141 · 192 | priest_ansu_angel.bmp, f.bmp, priest_angel_wing.bmp, priest_angel_hair.bmp, priest_angel_hand.bmp, round_kirakira.bmp, round_sphere.bmp |
| `invenom.str` | 40 / 60 | 5 | 318, 276 · 256 | freeze_ice_part.bmp, invenom_ring.bmp, freeze_a.bmp |
| `invincibleoff2.str` | 90 / 60 | 8 | 320, 250 · 768 | explosive_1_128.bmp, ring_b.bmp, freeze_ice_part.bmp |
| `joblvup.str` | 90 / 60 | 21 | 320, 290 · 345 | explosive_1_128.bmp, ring_b.bmp, rockon.bmp, igle_a.bmp, igle_d.bmp, igle_e.bmp, igle_f.bmp, pokjuk_d.bmp, pokjuk_a.bmp, pokjuk_b.bmp, freeze_ice_part.bmp, job.bmp, lv.bmp, up.bmp |
| `jong.str` | 236 / 60 | 11 | 320, 251 · 340 | jong0001.bmp, jong0002.bmp, jong0003.bmp, jong0004.bmp, jong0005.bmp, jong0010.bmp, jong0011.bmp, jong0013.bmp, jong0014.bmp, wing_paticle01.bmp, wing_paticle02.bmp, wing_paticle00.bmp, tul0003.bmp, ring.bmp |
| `keeping.str` | 40 / 60 | 4 | 295, 310 · 145 | quagmire_v.bmp |
| `kyrie_min.str` | 80 / 60 | 6 | 319, 180 · 256 | thunder_pang.bmp, shield.bmp, cross_old.bmp |
| `kyrie.str` | 119 / 60 | 24 | 305, 196 · 640 | jong_a.bmp, jong_b.bmp, jong_c.bmp, jong_d.bmp, jong_e.bmp, jong_f.bmp, jong_g.bmp, jong_h.bmp, jong_i.bmp, cure.bmp, lord_blast_e_small.bmp, fff.bmp, cross_old.bmp, thunder_pang.bmp, thunder_center.bmp, ring_b.bmp |
| `landmine.str` | 85 / 60 | 12 | 320, 330 · 512 | blast_stick.bmp, fire_blast.bmp, lord_blast_d.bmp, fire_smoke_b.bmp |
| `lexaeterna_min.str` | 55 / 60 | 8 | 322, -15 · 384 | lexaeterna_sword.bmp, lord_blast_b_small.bmp, lord_blast_e_small.bmp |
| `lexaeterna.str` | 140 / 60 | 37 | 332, 168 · 384 | sanctuaria_angel_wing_upa.bmp, sanctuaria_angel_wing_up.bmp, lexaeterna_angel.bmp, lexaeterna_balance.bmp, ff.bmp, ring.bmp, lexaeterna_sword.bmp, explosive_1_128.bmp, lord_blast_b_small.bmp, lord_blast_e_small.bmp |
| `lightning.str` | 129 / 60 | 8 | 320, 80 · 270 | light_a.bmp, light_d.bmp, light_c.bmp, light_e.bmp, light_b.bmp, light_bang_a.bmp, light_bang_b.bmp, cir_a.bmp, cir_b.bmp, cir_c.bmp |
| `lord.str` | 240 / 60 | 35 | 318, 300 · 1792 | lord_blast_a.bmp, blast_stick.bmp, lord_blast_b.bmp, lord_stick_a.bmp, lord_stick_b.bmp, lord_stick_c.bmp, lord_stick_e.bmp, lord_stick_f.bmp, lord_stick_g.bmp, lord_stick_h.bmp, lord_stick_plazma_a.bmp, lord_stick_plazma_b.bmp, lord_stick_plazma_c.bmp, lord_blast_c.bmp, explosive_1_128.bmp, freeze_ice_part.bmp, plazma_a.bmp |
| `loud.str` | 60 / 60 | 8 | 320, 220 · 256 | ring_b.bmp, hunter_talkiebox.bmp, hunter_loud_megaphone00.bmp |
| `maemor.str` | 45 / 60 | 15 | 407, 62 · 320 | mamer_s.bmp, pocket_b.bmp, hand_b.bmp, coin_a.bmp, coin_b.bmp, coin_c.bmp, coin_d.bmp, coin_e.bmp, explosive_1_128.bmp |
| `magical.str` | 90 / 60 | 3 | 315, 230 · 128 | light_c.bmp, light_e.bmp, lightning.bmp |
| `magnificat_min.str` | 90 / 60 | 12 | 320, 110 · 96 | magni.bmp, freeze_ice_part.bmp, freeze_a.bmp |
| `magnificat.str` | 105 / 60 | 37 | 300, 156 · 320 | magnificat_angel_wing.bmp, f.bmp, ff.bmp, magnificat_angel.bmp, magnificat_angel_hand_l.bmp, magnificat_angel_hand_r.bmp, ring.bmp |
| `magnus.str` | 191 / 60 | 50 | 320, 214 · 896 | explosive_1_128.bmp, lord_blast_e_small.bmp, sanctuaria_angel_wing_upa.bmp, sanctuaria_angel_wing_up.bmp, lexaeterna_angel.bmp, lexaeterna_sword.bmp, lexaeterna_balance.bmp, preist_resurrection_angel.bmp, preist_resurrection_spear.bmp, preist_resurrection_elbo.bmp, preist_resurrection_hand.bmp, ff.bmp, pokjuk_a.bmp |
| `maximizepower.str` | 110 / 60 | 16 | 320, 220 · 640 | magic_ring_a_s.bmp, black_sword.bmp, lord_blast_e.bmp |
| `melt.str` | 140 / 60 | 11 | 322, 206 · 512 | shield.bmp, black_sword.bmp, saslee.bmp, melt_down.bmp, invenom_ring.bmp, thunder_pang.bmp |
| `memor_min.str` | 47 / 60 | 4 | 320, 20 · 64 | pocket_b.bmp, coin_a.bmp, coin_b.bmp, coin_c.bmp, coin_d.bmp, coin_e.bmp |
| `meteor1.str` | 96 / 60 | 19 | 524, -36 · 768 | meteo_comet_d.bmp, meteo_comet_b.bmp, meteo_comet_e.bmp, fire_fall_b.bmp, fire_smoke_b.bmp, fire_blast.bmp, lord_blast_c.bmp, blast_stick.bmp, explosive_1_128.bmp |
| `meteor2.str` | 96 / 60 | 19 | 639, 2 · 768 | meteo_comet_d.bmp, meteo_comet_b.bmp, meteo_comet_e.bmp, fire_fall_b.bmp, fire_smoke_b.bmp, fire_blast.bmp, lord_blast_c.bmp, blast_stick.bmp, explosive_1_128.bmp |
| `meteor3.str` | 96 / 60 | 19 | 415, -49 · 768 | meteo_comet_d.bmp, meteo_comet_b.bmp, meteo_comet_e.bmp, fire_fall_b.bmp, fire_smoke_b.bmp, fire_blast.bmp, lord_blast_c.bmp, blast_stick.bmp, explosive_1_128.bmp |
| `meteor4.str` | 96 / 60 | 19 | 415, -49 · 768 | meteo_comet_d.bmp, meteo_comet_b.bmp, meteo_comet_e.bmp, fire_fall_b.bmp, fire_smoke_b.bmp, fire_blast.bmp, lord_blast_c.bmp, blast_stick.bmp, explosive_1_128.bmp |
| `moonlight_1.str` | 120 / 60 | 3 | 320, 255 · 360 | slash_b_.bmp |
| `note_1.str` | 90 / 60 | 16 | 320, 248 · 128 | ws1.bmp, ws2.bmp, ws3.bmp, ws4.bmp, pika02.bmp, sdfsgdl.bmp |
| `p_success.str` | 120 / 60 | 20 | 320, 140 · 256 | pharmacy_s.bmp, pika02.bmp, thunder_pang.bmp, ring_b.bmp, success.bmp |
| `pierce.str` | 25 / 60 | 9 | 320, 297 · 320 | round_kirakira.bmp, pikapika.bmp, twirl_soft.bmp, lord_blast_f.bmp |
| `pneuma1.str` | 619 / 60 | 8 | 320, 315 · 294 | lord_blast_b_small.bmp, freeze_a_small.bmp, safeline.bmp |
| `pneuma2.str` | 615 / 60 | 8 | 320, 315 · 294 | lord_blast_b_small.bmp, freeze_a_small.bmp, safeline.bmp |
| `pneuma3.str` | 615 / 60 | 8 | 320, 315 · 294 | lord_blast_b_small.bmp, freeze_a_small.bmp, safeline.bmp |
| `poison_mist.str` | 63 / 60 | 3 | 320, 240 · 72 | smoke2.bmp, smoke3.bmp |
| `poison.str` | 16 / 60 | 10 | 320, 220 · 160 | twirl.bmp, pokjuk_c.bmp, lens_r.bmp |
| `poisonreact.str` | 111 / 60 | 3 | 320, 288 · 128 | ring_zigzag.bmp |
| `poisonzone.str` | 60 / 60 | 9 | 320, 277 · 153 | quagmire_a.bmp, quagmire_b.bmp, quagmire_c.bmp, ghost01_pix.bmp, ghost02_pix.bmp, ghost03_pix.bmp |
| `proboke.str` | 71 / 60 | 10 | 320, 220 · 256 | piero.bmp, pika01.bmp, explosive_1_128.bmp |
| `providence.str` | 120 / 60 | 6 | 430, 70 · 96 | providence.bmp, freeze_ice_part.bmp |
| `provoke.str` | 74 / 60 | 11 | 320, 220 · 384 | piero.bmp, pika01.bmp, explosive_1_128.bmp |
| `quagmire.str` | 120 / 60 | 5 | 320, 276 · 120 | bubble_b.bmp, bubble_c.bmp, bubble_d.bmp |
| `recovery.str` | 138 / 60 | 21 | 185, 113 · 384 | recovery_angel.bmp, ff.bmp, recovery_particle.bmp, ring.bmp |
| `safetywall.str` | 60 / 60 | 13 | 320, 310 · 275 | safeline.bmp, freeze_ice_part.bmp |
| `sanctuary.str` | 105 / 60 | 25 | 320, 330 · 640 | ring_b.bmp, thunder_center.bmp, lord_blast_b_small.bmp, sanctuaria_angel_wing_up2.bmp, sanctuaria_angel_wing_up.bmp, sanctuaria_angel_wing_body.bmp, ff.bmp |
| `shield_charge.str` | 90 / 60 | 8 | 388, 144 · 160 | shield.bmp, lord_blast_b.bmp, lord_blast_d.bmp, stun.bmp |
| `shockwave.str` | 74 / 60 | 8 | 320, 323 · 96 | shockwave_a.bmp, shockwave_e.bmp, shockwave_b.bmp, shockwave_d.bmp, shockwave_c.bmp, thunder_ball_a.bmp, thunder_ball_b.bmp, thunder_ball_c.bmp, thunder_ball_d.bmp, thunder_ball_e.bmp, thunder_ball_f.bmp |
| `shockwavehit.str` | 29 / 60 | 4 | 320, 292 · 166 | thunder_ball_a.bmp, thunder_ball_b.bmp, thunder_ball_c.bmp, thunder_ball_d.bmp, thunder_ball_e.bmp, thunder_ball_f.bmp, thunder_plazma_blast_a.bmp, thunder_plazma_blast_b.bmp |
| `skidtrap.str` | 103 / 60 | 3 | 320, 182 · 456 | skid.bmp |
| `sleep.str` | 49 / 60 | 5 | 290, 165 · 64 | zz.bmp |
| `sonicblow.str` | 40 / 60 | 13 | 320, 290 · 276 | myul_a.bmp, lens_b.bmp, myul_b.bmp, freeze_ice_part.bmp |
| `spear_step.str` | 21 / 60 | 6 | 320, 288 · 384 | pikapika.bmp, freeze_ice_part.bmp |
| `spearboomerang.str` | 28 / 60 | 8 | 320, 302 · 411 | shockwave_c.bmp, shockwave_d.bmp, shockwave_e.bmp, cir_a.bmp, cir_b.bmp, cir_c.bmp, pokjuk_c.bmp, pokjuk_d.bmp, lens_b.bmp |
| `spearstab.str` | 21 / 60 | 6 | 320, 288 · 384 | pikapika.bmp, freeze_ice_part.bmp |
| `spell.str` | 100 / 60 | 10 | 312, 250 · 320 | light_bang_a.bmp, light_bang_b.bmp, pika02.bmp |
| `sr_flashcombo.str` | 165 / 60 | 25 | 320, 290 · 276 | skid_flash1_b.bmp, skid_flash1_a.bmp, skid_flash2_b.bmp, skid_flash2_a.bmp, skid_flash3_b.bmp, skid_flash3_a.bmp, skid_flash4_b.bmp, skid_flash4_a.bmp, lens_b.bmp, freeze_ice_part.bmp |
| `steal_coin.str` | 90 / 60 | 5 | 320, 210 · 108 | pocket.bmp, coin_a.bmp, coin_b.bmp, coin_c.bmp, coin_e.bmp |
| `stonecurse.str` | 75 / 60 | 17 | 341, 200 · 278 | magician_strorn_b.bmp, magician_strorn_a.bmp, safeline.bmp, round_sphere.bmp |
| `storm gust.str` | 254 / 60 | 41 | 379, 154 · 640 | snow_a.bmp, snow_b.bmp, shockwave_d.bmp, shockwave_c.bmp, shockwave_e.bmp, puyan.bmp, twirl_soft.bmp, plazma_a.bmp, plazma_c.bmp, plazma_b.bmp, storm_god.bmp |
| `stormgust.str` | 254 / 60 | 41 | 379, 154 · 640 | snow_a.bmp, snow_b.bmp, shockwave_d.bmp, shockwave_c.bmp, shockwave_e.bmp, puyan.bmp, twirl_soft.bmp, plazma_a.bmp, plazma_c.bmp, plazma_b.bmp, storm_god.bmp |
| `strip_armor.str` | 90 / 60 | 4 | 320, 180 · 64 | armor.bmp |
| `strip_helm.str` | 90 / 60 | 4 | 320, 180 · 64 | helm.bmp |
| `strip_shield.str` | 90 / 60 | 4 | 320, 180 · 96 | shield.bmp |
| `strip_weapon.str` | 90 / 60 | 4 | 320, 180 · 56 | weapone.bmp |
| `stun.str` | 62 / 60 | 5 | 300, 175 · 50 | stun.bmp |
| `suicide.str` | 175 / 60 | 4 | 320, 220 · 128 | a01.bmp, a02.bmp, a03.bmp, a04.bmp, a05.bmp, a06.bmp, a07.bmp, a08.bmp, a09.bmp, a10.bmp, a11.bmp, a12.bmp, a13.bmp, a14.bmp, a15.bmp, a16.bmp, b00.bmp, b20.bmp, b19.bmp, b18.bmp, b17.bmp, b16.bmp, b15.bmp, b14.bmp, b13.bmp, b12.bmp, b11.bmp, b10.bmp, b09.bmp, b08.bmp, b07.bmp, b06.bmp, b05.bmp, b04.bmp, b03.bmp, b02.bmp, b01.bmp, tul0003.bmp |
| `thief_invenom.str` | 40 / 60 | 5 | 318, 276 · 256 | freeze_ice_part.bmp, invenom_ring.bmp, freeze_a.bmp |
| `thunderstorm.str` | 59 / 60 | 25 | 321, 18 · 768 | thunder_ball_a.bmp, thunder_ball_d.bmp, thunder_ball_c.bmp, thunder_ball_b.bmp, shockwave_a.bmp, shockwave_c.bmp, shockwave_d.bmp, light_a.bmp, light_d.bmp, light_c.bmp, light_e.bmp, explosive_1_128.bmp, lord_blast_b_small.bmp, lord_blast_d.bmp, light_bang_a.bmp, light_bang_b.bmp |
| `twohand.str` | 20 / 60 | 4 | 320, 300 · 384 | meteo_comet_a.bmp, meteo_comet_b.bmp, meteo_comet_c.bmp, meteo_comet_d.bmp, pikapika.bmp, freeze_ice_part.bmp |
| `vash00.str` | 120 / 60 | 2 | 320, 300 · 128 | 04.bmp, 03.bmp, 02.bmp, 01.bmp |
| `venomdust.str` | 60 / 60 | 9 | 320, 277 · 153 | quagmire_a.bmp, quagmire_b.bmp, quagmire_c.bmp, ghost01_pix.bmp, ghost02_pix.bmp, ghost03_pix.bmp |
| `venomsplasher_1st.str` | 60 / 60 | 7 | 320, 295 · 384 | explosive_1_128.bmp, quagmire_a.bmp, quagmire_b.bmp, quagmire_c.bmp, ghost02_pix.bmp, ghost01_pix.bmp |
| `venomsplasher.str` | 103 / 60 | 13 | 318, 309 · 384 | quagmire_a.bmp, quagmire_b.bmp, quagmire_c.bmp, ghost01_pix.bmp, ghost02_pix.bmp, ghost03_pix.bmp, gas_smoke.bmp |
| `venomsplasherafter.str` | 103 / 60 | 14 | 320, 240 · 600 | back.bmp, quagmire_a.bmp, quagmire_b.bmp, quagmire_c.bmp, ghost01_pix.bmp, ghost02_pix.bmp, ghost03_pix.bmp, gas_smoke.bmp |
| `weaponperfection.str` | 103 / 60 | 11 | 319, 176 · 384 | black_sword.bmp, lord_blast_e.bmp, ring.bmp |
| `windhit.str` | 33 / 60 | 10 | 320, 280 · 322 | thunder_ball_a.bmp, thunder_ball_b.bmp, thunder_ball_c.bmp, thunder_ball_d.bmp, shockwave_c.bmp, shockwave_d.bmp, shockwave_e.bmp, pokjuk_c.bmp |
| `windhit1.str` | 33 / 60 | 10 | 320, 280 · 322 | thunder_ball_a.bmp, thunder_ball_b.bmp, thunder_ball_c.bmp, thunder_ball_d.bmp, shockwave_c.bmp, shockwave_d.bmp, shockwave_e.bmp, pokjuk_c.bmp |
| `디스펠.str` (µð½ºÆç.str) | 90 / 60 | 7 | 320, 250 · 192 | explosive_1_128.bmp, ring_b.bmp, freeze_ice_part.bmp, priest_spell.bmp |
| `매직로드.str` (¸ÅÁ÷·Îµå.str) | 120 / 60 | 22 | 320, 260 · 320 | pokjuk_d.bmp, thunder_pang.bmp, round_sphere.bmp, ring_b.bmp, explosive_1_128.bmp, pika02.bmp |
| `버서크.str` (¹ö¼­Å©.str) | 90 / 60 | 16 | 320, 250 · 192 | lens_r.bmp, lord_blast_d.bmp, lens_b.bmp, ring_b.bmp, explosive_1_128.bmp |
| `불스아이.str` (ºÒ½º¾ÆÀÌ.str) | 90 / 60 | 5 | 320, 230 · 200 | target3.bmp |
| `소울번.str` (¼Ò¿ï¹ø.str) | 55 / 60 | 8 | 320, 240 · 180 | thunder_ball_0001.bmp, thunder_ball_0002.bmp, thunder_ball_0003.bmp, thunder_ball_0004.bmp, thunder_ball_0005.bmp, thunder_ball_0006.bmp, fire_0001.bmp, fire_0002.bmp, fire_0003.bmp, fire_0004.bmp, lord_blast_d.bmp, lord_blast_e.bmp, lord_blast_e.inbmp.bmp, gas_out.bmp |
| `연환.str` (¿¬È¯.str) | 45 / 60 | 13 | 320, 240 · 64 | pika02.bmp |
| `트랙킹.str` (Æ®·¢Å·.str) | 90 / 60 | 4 | 210, 200 · 100 | target3.bmp |

## Texturas independientes

| Archivo | Dimensiones | Uso sugerido en el inventario |
| --- | --- | --- |
| `stone-1.bmp` | 94 × 94 | Throw Stone, Rebote, Recolector |
| `fire_fall_b.bmp` | 128 × 256 | Fire Bolt |
| `fireorb.bmp` | 39 × 39 | Fire Ball, Ruwach |
| `ice_fall_bb.bmp` | 128 × 256 | Cold Bolt |
| `icearrow.tga` | 128 × 128 | Cold Bolt, Freezing Spear |
| `explosive_1_128.bmp` | 128 × 128 | Napalm Beat, Napalm Vulcan, Beginner Magic, Grenade Volley |
| `twirl_soft.bmp` | 64 × 64 | Gravitation Field |
| `shield_boomerang.bmp` | 64 × 64 | Shield Boomerang, Shield Chain |
| `stone.bmp` | 128 × 128 | Earth Spike |
| `slash01.tga` | 256 × 256 | Back Stab, Throw Shuriken, Throw Kunai, Throw Huuma, Kunai Burst, Huuma Return |
| `purpleslash.tga` | 128 × 128 | Shadow Strike, Shadow Slash |
| `coin_a.bmp` | 32 × 32 | Mammonite, Throw Zeny, Flip the Coin |
| `round_sphere.bmp` | 64 × 64 | Sphere Mine, Summon Spirit Sphere, Finger Offensive, Zen |
| `explosive.tga` | 128 × 128 | Acid Demonstration, Acid Burst |
| `asura1.tga` | 64 × 64 | Asura Strike |
| `extremityfist.tga` | 32 × 32 | Asura Strike |
| `폭기.tga` (Æø±â.tga) | 32 × 32 | Fury |
| `coin_b.bmp` | 32 × 32 | Coin Fling |
| `magical_bullet.tga` | 32 × 32 | Magical Bullet |
| `spark.bmp` | 68 × 70 | Chain Action, Rapid Shower, Desperado, Piercing Shot, Spread Attack, Suppressive Burst |
| `blast.bmp` | 256 × 256 | Full Buster |
| `spiderweb.tga` | 128 × 128 | Spider Web |
| `pika02.bmp` | 64 × 64 | Comparación auxiliar |
| `star01.bmp` | 256 × 256 | Comparación auxiliar |
| `spark01.bmp` | 11 × 19 | Comparación auxiliar |
| `lens_b.bmp` | 32 × 128 | Comparación auxiliar |

## Audio local seleccionado

- `assasin_sonicblow.wav`
- `ef_angelus.wav`
- `ef_bash.wav`
- `ef_lightbolt.wav`
- `ef_lightbolt1.wav`
- `ef_lightbolt2.wav`
- `ef_lightbolt3.wav`
- `ef_magnumbreak.wav`
- `ef_ruwach.wav`
- `mon_금강불괴.wav` (mon_±Ý°­ºÒ±«.wav)
- `mon_맹룡과강.wav` (mon_¸Í·æ°ú°­.wav)
- `mon_아수라 패황권.wav` (mon_¾Æ¼ö¶ó ÆÐÈ²±Ç.wav)
- `mon_연환.wav` (mon_¿¬È¯.wav)
- `mon_침투경.wav` (mon_Ä§Åõ°æ.wav)
- `mon_탄지신통.wav` (mon_ÅºÁö½ÅÅë.wav)
- `mon_폭기.wav` (mon_Æø±â.wav)
- `priest_aspersio.wav`
- `priest_benedictio.wav`
- `priest_gloria.wav`
- `priest_impositio.wav`
- `priest_kyrie_eleison_a.wav`
- `priest_kyrie_eleison_b.wav`
- `priest_lexaeterna.wav`
- `priest_lexdivina.wav`
- `priest_magnificat.wav`
- `priest_magnus.wav`
- `priest_recovery.wav`
- `priest_resurrection.wav`
- `priest_sanctuary.wav`
- `priest_slowpoison.wav`
- `priest_suffragium.wav`
- `priest_turn_undead.wav`
- `thief_invenom.wav`
- `wizard_earthspike.wav`
- `wizard_fire_ivy.wav`
- `wizard_fire_pillar_a.wav`
- `wizard_fire_pillar_b.wav`
- `wizard_icewall.wav`
- `wizard_meteo.wav`
- `wizard_meteor.wav`
- `wizard_quagmire.wav`
- `wizard_sightrasher.wav`
- `wizard_stormgust.wav`
- `wizard_waterball_chulung.wav`

## Preparación y control

Extraer en una hoja compacta mediante [conjuros.cjs](../recursos/conjuros.cjs). Conservar el índice de las celdas anteriores. Separar transparencias reales de las texturas que suman luz sobre negro. Usar margen de muestreo si hay interpolación. Medir el tamaño decodificado, los picos de carga y el coste en combate. Verificar con `node recursos/conjuros.cjs --verificar` y `node navegador.cjs --oficios26`. Probar al menos pasto, arena, personajes superpuestos y un lanzamiento simultáneo con varias áreas.
