'use strict';

// Solo geometría. Carga las definiciones en la VM sin iniciar una partida.
const vm=require('node:vm');
const env=require('./tests.cjs');

function checkGeography(){
  images.campo=images.payon=images.terrain={};
  const rivers=[],entry={};
  let paths=0,cliffs=0,cells=0,impacts=0;
  for(const [route,region] of Object.entries(regions))for(const [index,source] of region.sectors.entries()){
    const sector=routeFloors.findIndex(set=>set.includes(index));
    let landSeed=2177;
    while(terrainIndex(sector,landSeed)!==index)landSeed++;
    run={route,sector,landSeed};
    loadSector();
    [entry.x,entry.y]=arrival;
    assert.equal(arena.width,route==='campo'?4990:3696);
    assert.equal(arena.height,route==='campo'?3912:2898);
    const area=currentSector(),nav=run.navigation;
    assert(nav.reachable(...arrival),area.code+' llegada');
    assert.equal(!!area.rivers,!!source.river);
    const places=(area.sites||treasureSites).map(arenaPoint).filter(([x,y])=>clearSite(x,y,100));
    assert(places.length>=5,area.code+' cofres y cacería');
    for(const [x,y] of places)assert(nav.reachable(x,y));
    // Solo coordenadas, sin iniciar una aventura. Forzar el cofre con cinco objetos.
    hero={...entry,fields:[]};enemies=[];
    Object.assign(run,{time:0,marks:[],chests:[],drops:[]});
    Object.assign(view,{w:1100,h:660});
    let s=2177;
    {
      // Comprobar una salida al llegar, con el radio y aviso del salto real.
      const p=fieldRoles.lunatic.special;
      const zone={...entry,r:p.radius+footRadius,inner:0};
      assert(jumpExit(entry,zone,nav,[],tellTime(p)));
      const sealed=[{mob:{hp:1},zones:[{...entry,r:200,inner:0}]}];
      assert(!jumpExit(entry,zone,nav,sealed,tellTime(p)));
    }
    const landing=wingLanding(()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296));
    assert(landing&&nav.reachable(landing.x,landing.y)&&nav.dry(landing.x,landing.y,12));
    for(const [x,y] of places){
      run.drops=[];
      scatterChest({kind:'supply',x,y},()=>0);
      assert.equal(run.drops.length,5);
      for(const d of run.drops)assert(nav.walkable(d.x,d.y)&&nav.reachable(d.x,d.y),area.code+' botín inaccesible');
    }
    if(sector<2)assert(clearSite(...arrival,109),area.code+' portal de reserva');
    if(reliefSpans(area).length)cliffs++;
    for(const [row,a,b] of reliefSpans(area))for(const dir of [-1,1]){
      const edge=(dir===1?a:b)*reliefWidth*arenaScale;
      const x=edge-18*dir,y=(row+.5)*reliefHeight*arenaScale;
      if(fieldX(x)!==x || fieldY(y)!==y || !nav.reachable(x,y))continue;
      const unit={x,y};
      nav.move(unit,dir*480,0);
      assert((unit.x-edge)*dir<=0 && nav.walkable(unit.x,unit.y,-.01),area.code+' carga atravesó el talud');
      impacts++;
    }
    for(const [row,a,b] of reliefSpans(area))for(let col=a;col<b;col++){
      const [x,y]=arenaPoint([(col+.5)*reliefWidth,(row+.5)*reliefHeight]);
      assert(!nav.walkable(x,y) && !nav.dry(x,y),area.code+' talud');
      const p=nav.safePoint(x,y,true);
      assert(nav.reachable(p.x,p.y) && nav.dry(p.x,p.y),area.code+' reubicación');
      cells++;
    }
    if(source.river){
      rivers.push(source.code);
      checkRiver(route,sector,source,area,nav,landSeed);
    }else{
      assert.equal(run.landscape,null);
      for(const [x,y] of places){
        trace(nav,entry,{x,y});
        trace(nav,{x,y},entry);
      }
    }
  }
  assert.deepEqual(rivers,['prt_fild08','pay_fild02','gef_fild12']);
  assert.equal(cliffs,12);
  assert(impacts>300);
  console.log('OK · 16 terrenos, 3 ríos con 64 semillas cada uno, '+cells+' celdas de relieve, '+impacts+' impactos, '+paths+' rutas');
  function checkRiver(route,sector,source,area,nav,landSeed){
    const terrain=run.landscape;
    loadSector();
    assert.equal(run.landscape,terrain);
    assert.deepEqual(currentSector(),area);
    assert.deepEqual(buildLandscape(source,landSeed),terrain);
    assert.equal(area.boss,itinerary(route,landSeed)[sector]);
    const first=currentSector();
    let nextSeed=landSeed+1;
    while(terrainIndex(sector,nextSeed)!==terrainIndex(sector,landSeed))nextSeed++;
    run={route,sector,landSeed:nextSeed};loadSector();
    assert.notDeepEqual(currentSector().rivers,first.rivers);
    run={route,sector,landSeed};loadSector();
    const layouts=new Set(),models=new Set();
    for(let seed=0;seed<64;seed++){
      const variant=buildLandscape(source,seed);
      assert.equal(variant.rivers.length,1);
      assert.equal(variant.rivers[0].bridges.length,1);
      models.add(variant.bridge.type);
      assert.equal(variant.trails.length,2);
      assert.equal(variant.sites.length,12,'Semilla '+seed);
      assert.equal(variant.trees.length,24);
      assert.deepEqual(sectorObstacles(variant),variant.trees);
      layouts.add(JSON.stringify(variant.rivers));
      const grid=createNavigation(variant,sectorObstacles(variant).map(arenaPoint));
      grid.routeTo({x:arrival[0],y:arrival[1]});
      const [span]=bridgeSpans(variant.rivers[0],arenaScale);
      for(let x=span.left;x<=span.right;x+=4)assert(grid.reachable(x,span.at(x)),'Cruce bloqueado en '+seed);
      for(const [x,y] of variant.sites.map(arenaPoint)){
        assert(grid.reachable(x,y),'Destino aislado en '+seed);
      }
    }
    assert.equal(layouts.size,64);
    assert.deepEqual([...models].sort(),source.river.model?[source.river.model]:['stone','wood']);
    const point=pair=>{const [x,y]=arenaPoint(pair);return {x,y}};
    const sites=area.sites.map(point);
    assert.equal(area.rivers.length,1);
    assert.equal(sites.length,12);
    assert(clearSite(entry.x,entry.y,160));
    for(const site of sites){
      assert(clearSite(site.x,site.y,155) && dist(site,entry)>450);
      for(let i=0;i<4;i++){
        const a=i*Math.PI/2+.5;
        assert(nav.walkable(site.x+82*Math.cos(a),site.y+82*Math.sin(a)));
      }
    }
    for(const [x,y] of run.trees){
      const p={x,y};
      assert(!nav.walkable(x,y));
      nav.move(p,0,0);
      assert(nav.walkable(p.x,p.y,-.01));
    }
    for(const river of area.rivers){
      assert.equal(river.bridges.length,1);
      const spans=bridgeSpans(river);
      for(const {left,right,half,at} of spans){
        const x=(left+right)/2;
        const middle=point([x,at(x)]);
        assert(!nav.dry(middle.x,middle.y));
        for(const side of [-1,1]){
          const p={...middle};
          nav.move(p,0,side*(half+30)*arenaScale);
          assert(Math.abs(p.y-middle.y)<=half*arenaScale+1);
          assert(nav.walkable(p.x,p.y));
          const start=side<0?left:right,finish=side<0?right:left;
          const end=point([finish,at(finish)]),crossing=point([start,at(start)]);
          nav.move(crossing,end.x-crossing.x,end.y-crossing.y);
          assert(dist(crossing,end)<.01);
        }
      }
      // Ni un desplazamiento largo debe atravesar el cauce fuera de un puente.
      for(let y=200;y<2250;y+=19){
        if(spans.some(({left,right,at,half})=>y>=Math.min(at(left),at(right))-half-2 &&
          y<=Math.max(at(left),at(right))+half+2))continue;
        const [a,b]=riverBanks(river,y),mid=point([(a+b)/2,y]);
        assert(!nav.walkable(mid.x,mid.y));
        const loot=nav.safePoint(mid.x,mid.y);
        assert(nav.walkable(loot.x,loot.y));
        const p=point([a-12,y]);
        nav.move(p,(b-a+24)*arenaScale,0);
        assert(p.x<mid.x && nav.walkable(p.x,p.y));
      }
    }
    const places=[entry,...sites];
    for(const end of places)for(const start of places)if(start!==end)trace(nav,start,end);
    // Salir desde la baranda hacia un punto en tierra firme.
    const [span]=bridgeSpans(area.rivers[0]),corner=span.right-110;
    trace(nav,point([corner,span.at(corner)+span.half-1]),point(area.sites[8]));
    let seed=652;
    const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    const sample=()=>nav.safePoint(fieldX(random()*arena.width),fieldY(random()*arena.height));
    for(let i=0;i<250;i++)trace(nav,sample(),sample());
  }
  function trace(nav,start,end){
    paths++;
    const p={...start};
    nav.routeTo(end);
    for(let i=0;i<2200 && dist(p,end)>24;i++){
      const t=nav.aim(p,end),k=4/(dist(t,p)||1);
      nav.move(p,(t.x-p.x)*k,(t.y-p.y)*k);
      assert(nav.walkable(p.x,p.y,-.01));
    }
    assert(dist(p,end)<=24,currentSector().code+' ruta bloqueada '+JSON.stringify({start,end,p}));
  }
}

vm.runInContext('('+checkGeography.toString()+')()',env,{filename:'geografia'});
