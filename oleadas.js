'use strict';

// Pesos del manual adaptados a los monstruos comunes que ya tienen ficha y botín.
// Una especie puede combatir como guardián o escolta sin heredar su perfil de oleada.
const fieldWavesByRoute={
  campo:[
    {poring:55,fabre:25,lunatic:20},
    {poring:45,roda_frog:25,rocker:10,hornet:20},
    {fabre:35,creamy:20,poporing:30,lunatic:15},
    {poring:30,fabre:15,hornet:15,poporing:20,creamy:10,rocker:10}
  ],
  payon:[
    {wilow:60,zombie:25,spore:15},
    {zombie:40,smokie:30,yoyo:15,spore:15},
    {wolf:25,savage:20,elder_wilow:20,poison_spore:20,bigfoot:15},
    {bigfoot:25,wolf:25,smokie:15,elder_wilow:20,yoyo:15}
  ],
  morroc:[
    {picky:22.5,drops:22.5,desert_wolf_b:25,muka:15,pecopeco:15},
    {andre:30,piere:20,deniro:20,vitata:10,ant_egg:10,scorpion:10},
    {golem:20,hode:20,sand_man:20,frilldora:15,side_winder:15,metaller:10},
    {mummy:25,verit:20,golem:15,desert_wolf:15,sand_man:15,scorpion:10}
  ],
  geffen:[
    {orc_baby:35,ork_warrior:35,orc_zombie:20,steel_chonchon:10},
    {kobold_1:15,kobold_2:15,kobold_3:15,kobold_archer:15,orc_lady:20,orc_skeleton:20},
    {argos:15,argiope:15,poison_toad:10,hunter_fly:15,ghoul:15,nightmare:15,orc_archer:15},
    {high_orc:20,ork_warrior:25,orc_archer:20,kobold_1:20/3,kobold_2:20/3,kobold_3:20/3,orc_lady:15}
  ]
};

// Izlude usa especies disponibles de costa, bosque y desierto. La economía se atribuye al anfitrión.
// Sin arrastre entre pisos. El director sigue rotando el foco dentro de cada hábitat.
const habitatWaves={
  izlude:[
    {plankton:36,marina:30,kukre:13,vadon:13,hydra:8},
    {vadon:33,kukre:27,cornutus:13,marina:10,plankton:7,hydra:10},
    {cornutus:36,obeaune:25,marse:27,hydra:12}
  ],
  cave:[
    {skeleton:40,zombie:24,farmiliar:19,poporing:17},
    {skel_soldier:48,skel_archer:27,eggyra:16,drainliar:9},
    {munak:35,bon_gun:27,skel_archer:16,skel_soldier:12,poporing:10}
  ],
  guild:[{am_mut:50,skeleton_general:25,gajomart:25}]
};
function habitatAt(format,sector){
  const floors=habitatWaves[format];
  return floors?.[format==='guild'?0:sector];
}
function fieldComposition(route,sector,cycle,fields=fieldWavesByRoute[route]){
  const local=Object.entries(fields[sector]);
  const weights=new Map();
  const add=(kind,weight)=>weights.set(kind,(weights.get(kind)||0)+weight);
  // Dos ventanas consecutivas se compensan. La primera mantiene la mezcla inicial.
  const focus=cycle?Math.floor((cycle-1)/2)%local.length:-1;
  const sign=cycle%2?1:-1;
  for(const [i,[kind,w]] of local.entries()){
    const change=focus<0?0:.25*sign*((i===focus?1:0)-local[focus][1]/100);
    add(kind,w*(1+change)*(sector?.8:1));
  }
  for(let i=0;i<sector;i++){
    for(const [kind,w] of Object.entries(fields[i]))add(kind,w*.2/sector);
  }
  const pool=Array.from(weights.keys()),limits=[];
  let total=0;
  for(const w of weights.values())limits.push(total+=w);
  return {sector,cycle,active:pool,local:local.map(([kind])=>kind),pool,limits,total};
}
function waveSpecies(mix,roll){
  const target=roll*mix.total;
  for(let i=0;i<mix.limits.length;i++)if(target<mix.limits[i])return mix.pool[i];
  return mix.pool.at(-1);
}
function fieldUnlock(route,kind,fields=fieldWavesByRoute[route]){
  const first=fields.findIndex(field=>kind in field);
  return [1,3,4,5][first]||1;
}
