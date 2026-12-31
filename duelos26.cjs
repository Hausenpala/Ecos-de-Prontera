'use strict';
// Siempre cargar el motor del directorio de trabajo. Así se contrasta una copia anterior.
const vm=require('node:vm'),env=require(require('node:path').resolve('tests.cjs'));
function measure(){
  ready=muted=true;images.terrain={};
  for(const k of ['campo','payon','prontera','morroc','geffen'])images[k]={width:3168,height:2484};
  start('town');
  const styles={novice:{nv_basic:5,nv_firstaid:1},sword:{sm_bash:4,sm_magnum:2},thief:{tf_double:3,tf_invenom:3},
    archer:{ac_double:4,ac_owl:2},mage:{mg_firebolt:3,mg_coldbolt:3},merchant:{mc_mammonite:3,mc_revolution:3},
    acolyte:{al_holylight:4,al_blessing:2}};
  const kinds=['angeling','deviling','eddga','maya','phreeoni','high_orc','ork_hero','orc_lord','nightmare'];
  for(const job of baseJobs){
    const totals=kinds.map(()=>0);
    for(const plus of [0,4]){
      profile=initRoster(loadProfile({selected:job,unlocked:[job]}));
      profile.gear[starterWeapon(job)].plus=plus;
      start('field');
      for(const initial of [2177,14,651])for(const [i,kind] of kinds.entries()){
        let seed=initial;
        Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
        run.time=10;run.marks=[];run.boss=null;effects=[];numbers=[];
        Object.assign(hero,{x:500,y:500,vx:0,vy:0,traits:{},level:45,jobLevel:10,job,attack:null,skillPose:null,cooldown:0,discipline:null,
          powers:{str:24,dex:24,int:24,vit:15,agi:18,luck:10}});
        initSkills();hero.skills={...styles[job]};
        recalculate();hero.hp=hero.maxHp;hero.sp=hero.maxSp;
        const target={...enemyBook[kind],kind,king:kind!=='nightmare',x:548,y:500,radius:24,hp:1e7,maxHp:1e7,
          def:12,mdef:12,flee:1,vx:0,vy:0,guardUntil:0};
        enemies=[target];
        for(let tick=0;tick<240;tick++){run.time+=.05;autoAttack(.05)}
        const damage=1e7-target.hp;
        assert(damage>0&&Number.isFinite(damage),job+' '+kind);
        totals[i]+=damage;
      }
      start('town');
    }
    console.log(job,totals.map(n=>Math.round(n/6)).join(' '));
  }
}
vm.runInContext('('+measure.toString()+')()',env,{filename:'duelos26'});
