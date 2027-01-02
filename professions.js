'use strict';
const professionIcons=Object.fromEntries(`
  nv_strike:mo_balkyoung nv_magic:hw_magiccrasher nv_adapt:hp_manarecharge nv_lucky:rl_richs_coin nv_determination:lk_fury nv_plus:su_basic_skill
  nv_limit:all_full_throttle nv_harmony:ab_duplelight nv_diversity:wl_tetravortex nv_wisdom:sa_dragonology nv_jack:sa_abracadabra
  nj_burst:ko_happokunai nj_return:ko_huumaranka nj_conceal:kg_kagemusya
  gs_rhythm:gs_tripleaction gs_focus:rl_c_marker gs_posture:gs_increasing gs_scatter:rl_s_storm gs_sustain:rl_heat_barrel gs_suppress:rl_fire_rain gs_cool:rl_qd_shot gs_volley:rl_d_tail gs_blast:rl_am_blast gs_shell:rl_p_alter
  asc_catalyst:asc_cdp asc_momentum:gc_crossimpact st_shadow:sc_fatalmenace st_opportunist:sc_weakness
  sm_moving:cr_shrink pa_retribution:lg_shieldpress pa_providence:ab_praefatio pa_barrier:lg_prestige
  ac_precise:ht_detecting ht_expert:ht_power sn_focus:ra_fearbreeze sn_detonate:ht_blastmine ba_rhythm:ba_whistle cg_resonance:wm_reverberation cg_focus:wm_lesson dc_momentum:dc_winkcharm gy_finale:wm_great_echo gy_step:wm_dance_with_wug
  hw_mastery:wl_recognizedspell hw_after:wl_release sa_study:sa_advancedbook pf_fusion:sa_createcon pf_exchange:pf_soulchange pf_echo:wl_soulexpansion
  bs_weapon:bs_hiltbinding ws_shock:sr_earthshaker ws_guard:am_cp_armor cr_mastery:am_biotechnology cr_reaction:gn_fire_expansion cr_burst:gn_spore_explosion
  hp_overflow:ab_highnessheal hp_purity:ab_clearance hp_exorcist:al_crucis hp_renew:ab_renovatio ch_momentum:sr_dragoncombo ch_rising:sr_raisingdragon
  ricochet:tf_throwstone_on doubleBash:kn_onehand buster:wz_meteor
  sanctuary:pr_sanctuary kn_charge:kn_chargeatk lk_parry:lk_parrying mg_earth:wz_earthspike wz_drive:wz_heavendrive cr_holycross cr_grandcross cr_charge:cr_shieldcharge cr_boomerang:cr_shieldboomerang cr_guard:cr_autoguard
  cr_reflect:cr_reflectshield cr_faith:cr_trust cr_defender cr_providence pa_chain:pa_shieldchain pa_martyr:pa_sacrifice
  pa_gospel pa_judge:pa_pressure mg_stone:mg_stonecurse as_react:as_poisonreact rg_backstab:rg_backstap rg_raid
  rg_intimidate rg_weapon:rg_stripweapon rg_armor:rg_striparmor rg_snatch:rg_snatcher rg_tunnel:rg_tunneldrive rg_copy:rg_plagiarism
  st_preserve st_strip:st_fullstrip st_chase:st_chasewalk st_reversal:st_rejectsword mc_cart:mc_changecart mc_mammonite
  mc_revolution:mc_cartrevolution mc_mastery:mc_pushcart mc_loud mc_over:mc_overcharge mc_discount mc_appraisal:mc_identify
  mc_ram:mc_cartrevolution_on mc_scavenge:bs_greed bs_hammerfall bs_adrenaline bs_perfection:bs_weaponperfect bs_thrust:bs_overthrust
  bs_maximize bs_research:bs_weaponresearch bs_temper:bs_skintemper ws_momentum:ws_weaponrefine ws_termination:ws_carttermination ws_boost:ws_cartboost
  ws_thrust:ws_overthrustmax ws_melt:ws_meltdown am_call:am_callhomun am_acid:am_acidterror am_demo:am_demonstration am_potion:am_potionpitcher
  am_plant:am_cannibalize am_mine:am_spheremine am_learning:am_learningpotion am_training:am_drillmaster am_mix:am_pharmacy cr_acid:cr_aciddemonstration
  cr_slim:cr_slimpitcher cr_protection:cr_fullprotection cr_cultivation al_protection:al_dp al_bane:al_demonbane al_pneuma
  al_ruwach al_angelus al_aqua:al_holywater pr_magnus pr_turn:pr_turnundead pr_kyrie
  pr_magnificat pr_gloria pr_lex:pr_lexaeterna pr_manus:pr_impositio pr_aspersio hp_assumptio
  hp_meditation:hp_meditatio hp_basilica mo_spheres:mo_callspirits mo_iron:mo_ironhand mo_triple:mo_tripleattack mo_chain:mo_chaincombo
  mo_finish:mo_combofinish mo_finger:mo_fingeroffensive mo_investigate mo_mental:mo_steelbody mo_asura:mo_extremityfist ch_palm:ch_palmstrike
  ch_tiger:ch_tigerfist ch_crush:ch_chaincrush ch_zen:ch_soulcollect ch_fury:mo_explosionspirits ch_recovery:mo_spiritsrecovery nj_mastery:nj_nen
  nj_shuriken:nj_syuriken nj_kunai nj_huuma nj_zeny:nj_zenynage nj_shurikenup:nj_tobidougu nj_petals:nj_kouenka
  nj_fire:nj_kaensin nj_dragon:nj_bakuenryu nj_ice:nj_hyousensou nj_snow:nj_hyousyouraku nj_blade:nj_huujin nj_jolt:nj_raigekisai
  nj_wind:nj_kamaitachi nj_element:nj_ninpou nj_cicada:nj_utsusemi nj_mirror:nj_bunsinjyutsu nj_slash:nj_kasumikiri nj_jump:nj_shadowjump
  nj_final:nj_issen nj_shadow:nj_kirikage gs_action:gs_singleaction gs_eyes:gs_snakeeye gs_coin:gs_glittering gs_bull:gs_bullseye
  gs_disarm gs_fling gs_magic:gs_magicalbullet gs_adjust:gs_adjustment gs_madness:gs_madnesscancel gs_chain:gs_chainaction
  gs_rapid:gs_rapidshower gs_desperado gs_track:gs_tracking gs_pierce:gs_piercingshot gs_dust gs_buster:gs_fullbuster
  gs_spread:gs_spreadattack gs_fever:gs_gatlingfever gs_drift:gs_grounddrift`.trim().split(/\s+/).map(pair=>{
  const [id,icon=id]=pair.split(':');return [id,icon];
}));
// Profesión, técnica y patrón. Los coeficientes expresan daño total a rango máximo.
function professionCatalog({job,attack:A,passive:P,boost:B,support:S,aura,share}){
  job('sword');P('sm_moving','Moving Guard',3,'Reduce el retroceso de carga un 18 % por nivel en movimiento y un 9 % en reposo');
  job('knight');A('kn_charge','Charge Attack','line',3.2,{max:3,force:190});
  job('lord');P('lk_parry','Sword Parry',3,'Parada reactiva con espada a dos manos',{weapon:'twoHandSword'});
  job('crusader');
  A('cr_holycross','Holy Cross','strike',2.75,{element:'holy',hits:2});
  A('cr_grandcross','Grand Cross','radial',3.9,{element:'holy',hits:3,radius:132,magic:true,hybrid:true});
  A('cr_charge','Shield Charge','line',2.7,{force:350,max:3,stun:1,shield:true});
  A('cr_boomerang','Shield Boomerang','chain',2.45,{shield:true});
  P('cr_guard','Auto Guard',3,'Bloquea un impacto periódicamente');
  P('cr_reflect','Reflect Shield',3,'Devuelve 30–50 % del daño bloqueado',{need:{cr_guard:1}});
  P('cr_faith','Faith',3,'Vida máxima +4 % por rango');
  P('cr_defender','Defender',3,'Reduce daño de proyectiles');
  P('cr_providence','Providence',3,'Resistencia elemental');
  job('paladin');
  P('pa_retribution','Divine Retribution',1,'Cada 3 bloqueos, onda de 180 % ATQ · 6 s');
  A('pa_chain','Shield Chain','execution',4.8,{shield:true,hits:5});
  A('pa_martyr',"Martyr’s Reckoning",'strike',3.8,{hp:.02});
  aura('pa_gospel','Gospel','Mejora potencia y protección');
  P('pa_providence','Providence Mastery',3,'Refuerza la resistencia elemental');
  S('pa_barrier','Shield Sacrifice','Escudo de hasta 15 % de HP',12,13);
  A('pa_judge','Holy Judgment','cross',5,{element:'holy',target:'priority'});
  job('mage');
  S('mg_stone','Stone Curse','Petrifica sin causar daño. No afecta a MVP ni a enemigos con Endure.',10,5);
  A('mg_earth','Earth Spike','strike',2.55,{element:'earth',magic:true,range:212});
  job('wizard');A('wz_drive','Heaven’s Drive','circle',4.65,{element:'earth',magic:true});
  job('high');P('hw_mastery','Elemental Mastery',3,'Daño mágico elemental +4 % por rango');
  P('hw_after','Arcane Aftershock',3,'Onda tras un impacto mágico · 5 s');
  job('sage');P('sa_study','Elemental Study',3,'Refuerza las reacciones elementales');
  job('professor');P('pf_fusion','Elemental Fusion',5,'Combina marcas distintas de 3 s · 4 s por blanco');
  S('pf_exchange','Soul Exchange','Recupera SP por debajo del 35 %',0,10);
  P('pf_echo','Elemental Echo',3,'Prolonga campos elementales');
  job('archer');A('ac_precise','Precise Shot','projectile',2.65,{max:3,target:'priority',weapon:'archery'});
  job('hunter');P('ht_expert','Trap Expertise',3,'Trampas más amplias y armamento rápido');
  job('sniper');P('sn_focus','Focused Aim',3,'Hasta 12 % de daño al mismo blanco');
  S('sn_detonate','Trap Detonation','Activa trampas con enemigos cercanos',5,6);
  job('bard');P('ba_rhythm','Rhythm',3,'Cada tercer pulso fortalece tu ataque');
  job('clown');A('cg_resonance','Resonance','radial',3.65,{radius:154});
  P('cg_focus','Harmonic Focus',3,'Más daño mientras interpretas');
  job('dancer');P('dc_momentum','Dance Momentum',3,'Moverse refuerza el siguiente pulso');
  job('gypsy');share('bd_encore');A('gy_finale','Grand Finale','radial',4.6,{radius:160,rhythm:true});
  P('gy_step','Elegant Step',3,'Velocidad y esquiva durante las danzas');
  job('assassin');P('as_react','Poison React',3,'Contraataque de veneno · 5 s');
  job('cross');P('asc_catalyst','Venom Catalyst',3,'Propaga veneno al derrotar a un envenenado');
  P('asc_momentum','Critical Momentum',3,'Pulso cada cinco críticos');
  job('rogue');
  A('rg_backstab','Back Stab','execution',4.2,{target:'recovering'});
  A('rg_raid','Raid','radial',3.4);
  A('rg_intimidate','Intimidate','circle',1.85,{max:3,manual:true,range:135,radius:108,target:'nearest',delay:12,cost:7});
  A('rg_weapon','Strip Weapon','strike',1.9,{max:3,debuff:'attack'});
  A('rg_armor','Strip Armor','strike',1.9,{max:3,debuff:'armor'});
  P('rg_snatch','Snatcher',3,'Más botín por baja');
  P('rg_tunnel','Tunnel Drive',3,'Velocidad adicional al ocultarte');
  P('rg_copy','Plagiarism',1,'Escoge una técnica en K · potencia 80 %');
  job('stalker');P('st_preserve','Preserve',1,'Conserva tu copia y reduce su consumo de SP');
  A('st_strip','Full Strip','strike',2.8,{debuff:'both'});
  B('st_chase','Chase Walk','Acelera el paso');
  A('st_shadow','Shadow Strike','execution',5.2,{target:'recovering'});
  P('st_opportunist','Opportunist',3,'+10–15 % contra objetivos en recuperación');
  P('st_reversal','Shadow Reversal',3,'Contraataca al esquivar');
  job('merchant');P('mc_cart','Change Cart',1,'Hasta 6 cargas · 4 bajas o 5 básicos');
  A('mc_mammonite','Mammonite','strike',3,{cart:1});
  A('mc_revolution','Cart Revolution','radial',3,{cart:1,force:135});
  P('mc_mastery','Cart Mastery',3,'Daño de carrito +5 % por rango');
  B('mc_loud','Loud Exclamation','STR temporal');
  P('mc_over','Overcharge',3,'Más Zeny de aventura');
  P('mc_discount','Discount',3,'Ahorra SP en golpes de carrito');
  P('mc_appraisal','Item Appraisal',3,'Mejora el botín de expedición');
  A('mc_ram','Cart Ram','cone',3.6,{cart:1,force:180});
  P('mc_scavenge','Item Scavenger',3,'Aumenta el radio de recogida');
  job('blacksmith');
  A('bs_hammerfall','Hammer Fall','circle',2.35,{stun:1.35,delay:5,cost:11});
  B('bs_adrenaline','Adrenaline Rush','Aumenta frecuencia de básicos',5);
  P('bs_perfection','Weapon Perfection',3,'Potencia frente a enemigos pesados');
  B('bs_thrust','Power Thrust','Potencia física');
  P('bs_maximize','Maximize Power',3,'Eleva el daño físico mínimo');
  P('bs_research','Weapon Research',5,'Precisión y penetración');
  P('bs_temper','Skin Tempering',3,'Resistencia física y al fuego');
  B('bs_weapon','Weapon Temper','Potencia el siguiente impacto');
  job('whitesmith');P('ws_momentum','Forge Momentum',1,'5 impactos potencian el siguiente golpe de carrito · 5 s');
  A('ws_termination','Cart Termination','execution',4.5,{cart:3});
  B('ws_boost','Cart Boost','Velocidad de movimiento');
  B('ws_thrust','Over Thrust Max','+10–25 % de potencia física',5);
  A('ws_melt','Meltdown','strike',2.6,{max:3,debuff:'armor'});
  A('ws_shock','Hammer Shock','line',4.3);
  P('ws_guard','Tempered Guard',3,'Mitiga impactos fuertes');
  job('alchemist');P('am_call','Call Homunculus',1,'Un compañero activo · selección en K');
  A('am_acid','Acid Terror','projectile',2.95,{debuff:'acid'});
  A('am_demo','Demonstration','zone',4.8,{element:'fire',magic:true});
  S('am_potion','Potion Pitcher','Cura al aliado más herido',9,7,5);
  A('am_plant','Bio Cannibalize','plant',3.25,{magic:true,max:3});
  A('am_mine','Sphere Mine','trap',3.5,{max:3});
  P('am_learning','Learning Potion',3,'Mejora la curación');
  P('am_training','Homunculus Training',5,'Tu compañero gana 5 % de potencia por rango');
  P('am_mix','Catalyst Mixing',3,'Mejora ácido y fuego');
  job('creator');
  A('cr_acid','Acid Demonstration','execution',4.5,{hybrid:true,hits:5,range:240});
  S('cr_slim','Slim Potion Pitcher','Cura en área',13,9);
  P('cr_protection','Full Chemical Protection',3,'Reduce la duración de estados negativos');
  P('cr_mastery','Homunculus Mastery',5,'Especializa al compañero elegido');
  P('cr_reaction','Chemical Reaction',3,'Ácido y fuego o veneno provocan una explosión');
  P('cr_cultivation','Advanced Cultivation',3,'Más potencia de plantas');
  A('cr_burst','Acid Burst','circle',5.1,{hybrid:true,debuff:'acid'});
  job('acolyte');share('al_heal','al_holylight','al_blessing','al_incagi');
  P('al_protection','Divine Protection',3,'Protección frente a demonios y no muertos');
  P('al_bane','Demon Bane',3,'Daño contra demonios y no muertos');
  B('al_pneuma','Pneuma','Refugio contra proyectiles',3,3);
  A('al_ruwach','Ruwach','radial',1.9,{max:1,element:'holy',magic:true});
  B('al_angelus','Angelus','Protección física');
  B('al_aqua','Aqua Benedicta','Potencia el daño sagrado');
  job('priest');
  A('pr_magnus','Magnus Exorcismus','zone',5,{magic:true,element:'holy',radius:135});
  share('sanctuary');
  A('pr_turn','Turn Undead','execution',3.8,{max:3,element:'holy',magic:true});
  S('pr_kyrie','Kyrie Eleison','Barrera por cargas',12,14);
  B('pr_magnificat','Magnificat','Recupera SP más rápido');
  B('pr_gloria','Gloria','LUK temporal');
  A('pr_lex','Lex Aeterna','mark',1.6,{magic:true,element:'holy',max:3});
  B('pr_manus','Impositio Manus','Potencia física y mágica');
  B('pr_aspersio','Aspersio','Arma sagrada temporal');
  job('highpriest');
  P('hp_overflow','Divine Overflow',1,'Convierte exceso de curación en escudo o pulso · 6 s');
  B('hp_assumptio','Assumptio','Mitigación de daño',5);
  P('hp_meditation','Meditation',5,'Más SP y curación');
  B('hp_basilica','Basilica','Refugio defensivo',3,4);
  A('hp_purity','Spiritual Purification','radial',3.8,{magic:true,hits:3,element:'holy'});
  P('hp_exorcist','Exorcist Mastery',3,'Refuerza ataques sagrados');
  P('hp_renew','Holy Renewal',3,'Recuperación periódica de vida');
  job('monk');
  P('mo_spheres','Summon Spirit Sphere',1,'Una esfera cada 3 básicos acertados y cada 10 s de combate · máximo 5');
  P('mo_iron','Iron Hand',5,'Potencia puños y nudilleras');
  P('mo_triple','Triple Attack',5,'6 % por rango de golpear dos veces más y abrir Chain Combo');
  A('mo_chain','Chain Combo','strike',2.3,{max:3,combo:1,delay:1.5});
  A('mo_finish','Combo Finish','execution',4.1,{combo:2,need:{mo_chain:1}});
  A('mo_finger','Finger Offensive','projectile',3.4,{resource:1});
  A('mo_investigate','Investigate','strike',2.85,{pierce:.35});
  B('mo_mental','Mental Strength','Protección temporal');
  A('mo_asura','Asura Strike','execution',9,{resource:5,max:1,delay:25,range:180,finish:true});
  job('champion');P('ch_momentum','Spiritual Momentum',1,'Un finalizador recupera una esfera · 5 s');
  A('ch_palm','Palm Push Strike','cone',3.2,{force:330});
  A('ch_tiger','Tiger Knuckle Fist','strike',2.8,{combo:3,need:{mo_chain:1}});
  A('ch_crush','Chain Crush Combo','execution',5.4,{combo:4,need:{ch_tiger:1}});
  S('ch_zen','Zen','Recarga esferas',10,10);
  B('ch_fury','Fury','Crítico temporal');
  S('ch_recovery','Spirit Recovery','Recupera SP al agotarse',0,10);
  A('ch_rising','Rising Spirit','line',4.5);
  job('super');share('nv_trickdead');
  A('nv_strike','Beginner Strike','strike',2.2);
  A('nv_magic','Beginner Magic','projectile',2.3,{magic:true});
  P('nv_adapt','Adaptability',3,'Recuperación de SP');
  P('nv_lucky','Lucky Beginner',3,'LUK +3 por rango');
  P('nv_determination','Determination',1,'Barrera al bajar de 25 % HP · 30 s');
  job('super');P('nv_plus','Adaptability Plus',1,'Más SP y potencia híbrida');
  share('sm_bash','sm_magnum','mg_lightningbolt','tf_double','tf_invenom','ac_double','ac_owl','mc_revolution','mc_loud','mg_napalmbeat','mg_safetywall');
  job('hyper');P('nv_limit','Limit Break',1,'Tres roles diferentes potencian el siguiente lanzamiento · 8 s');
  P('nv_harmony','Physical Harmony',3,'Alternar físico y mágico da potencia');
  P('nv_diversity','Elemental Diversity',3,'Tres elementos distintos liberan un pulso');
  P('nv_wisdom','Adventurer’s Wisdom',3,'Más SP por rol aprendido');
  P('nv_jack','Jack of All Trades',3,'Ahorra SP al alternar roles');
  job('ninja');
  P('nj_mastery','Ninja Mastery',3,'Hasta 6 cargas · 3 básicos o una técnica ofensiva');
  A('nj_shuriken','Throw Shuriken','projectile',2.4,{delay:2});
  A('nj_kunai','Throw Kunai','projectile',2.8,{element:'wind'});
  A('nj_huuma','Throw Huuma','line',4,{weapon:'huuma',resource:1});
  A('nj_zeny','Throw Zeny','projectile',3.5,{max:3,resource:1});
  P('nj_shurikenup','Shuriken Mastery',3,'Potencia lanzamientos');
  A('nj_burst','Kunai Burst','cone',3.8,{resource:1});
  P('nj_return','Huuma Return',3,'Segundo pase de Huuma',{need:{nj_huuma:1}});
  const ninpou=[
    ['petals','Flaming Petals','projectile','fire',2.8,0,4],['fire','Crimson Fire Formation','zone','fire',4.6,1],
    ['dragon','Dragon Fire Formation','circle','fire',6.5,2],['ice','Freezing Spear','projectile','water',2.7,0],
    ['snow','Snow Flake Draft','radial','water',3.5,1],['blade','Wind Blade','line','wind',3,0],
    ['jolt','Lightning Jolt','chain','wind',3.1,1],['wind','First Wind','line','wind',4.5,2,3]
  ];
  for(const [id,name,kind,element,power,resource,hits] of ninpou)
    A('nj_'+id,name,kind,power,{element,magic:true,resource,hits,slow:element==='water'?2:0});
  P('nj_element','Elemental Concentration',3,'Mejora Ninpou según cargas');
  P('nj_cicada','Cicada Skin Shed',3,'Evita un impacto cada 10 s al máximo');
  S('nj_mirror','Mirror Image','Crea un señuelo durante 3 s',10,12);
  A('nj_slash','Shadow Slash','execution',4.85,{target:'recovering'});
  S('nj_jump','Shadow Jump','Reubica el señuelo',5,4);
  A('nj_final','Final Strike','execution',9.5,{max:1,resource:3,hybrid:true,hp:.10,delay:25,cost:24,finish:true});
  P('nj_shadow','Shadow Mastery',3,'Potencia técnicas de sombra');
  P('nj_conceal','Concealment',3,'Evasión mientras el señuelo siga activo');
  job('gunslinger');
  P('gs_action','Single Action',5,'Frecuencia y HIT · una moneda cada 4 disparos');
  P('gs_eyes','Snake Eyes',3,'Alcance +12 por rango');
  S('gs_coin','Flip the Coin','Crea monedas de combate',4,6);
  A('gs_bull','Bull’s Eye','projectile',2.9,{max:3,target:'priority'});
  A('gs_disarm','Disarm','projectile',2,{max:3,debuff:'attack'});
  A('gs_fling','Coin Fling','projectile',2.6,{max:3,resource:1,debuff:'lex'});
  A('gs_magic','Magical Bullet','projectile',2.7,{max:3,hybrid:true});
  B('gs_adjust','Adjustment','Evasión adicional');
  B('gs_madness','Madness Canceller','+25 % frecuencia · −20 % movimiento',1,6,30);
  for(const [weapon,skills] of Object.entries({
    revolver:[['chain','Chain Action','Posible disparo doble',5],['rapid','Rapid Shower','projectile',3.45,5],['desperado','Desperado','radial',4],['rhythm','Revolver Rhythm','Potencia la ráfaga tras 5 básicos']],
    rifle:[['track','Tracking','execution',5.5],['pierce','Piercing Shot','line',4.2],['focus','Precision Focus','Hasta +10 % al mismo objetivo'],['posture','Sniper Posture','Potencia al permanecer quieto']],
    shotgun:[['dust','Dust','cone',3.3],['buster','Full Buster','execution',5],['spread','Spread Attack','cone',3.8],['scatter','Scatter Mastery','Potencia ataques en cono']],
    gatling:[['fever','Gatling Fever','Frecuencia adicional'],['sustain','Sustained Fire','Daño creciente al disparar',5],['suppress','Suppressive Burst','line',4.2,5],['cool','Cooling Cycle','Acelera la recarga']],
    grenadeLauncher:[['drift','Ground Drift','trap',3.6],['volley','Grenade Volley','circle',6.5],['blast','Blast Mastery','Amplía explosiones'],['shell','Elemental Shell','Alterna fuego, agua y viento']]
  }))for(const [id,name,pattern,n,hits] of skills){
    if(!['projectile','cone','line','execution','radial','circle','trap'].includes(pattern))P('gs_'+id,name,n||3,pattern,{weapon});
    else A('gs_'+id,name,pattern,n,{weapon,hits,resource:1,force:id==='dust'?310:65,pierce:id==='pierce'?.3:0,radius:id==='spread'?195:135,range:weapon==='shotgun'?175:275});
  }
}
