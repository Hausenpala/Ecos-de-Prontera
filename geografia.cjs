'use strict';

// Solo geometría. Carga las definiciones en la VM sin iniciar una partida.
const vm=require('node:vm');
const env=require('./tests.cjs');

function checkGeography(){
  images.campo=images.payon=images.terrain={};
  run={route:'campo',sector:0,landSeed:2177};
  loadSector();
  const area=currentSector(),nav=run.navigation;
  const source=regions.campo.sectors[0];
  loadSector();
  assert.equal(currentSector(),area);
  assert.deepEqual(buildLandscape(source,2177),area);
  run={route:'campo',sector:0};loadSector();
  const first=currentSector();
  run={route:'campo',sector:0};loadSector();
  assert.notDeepEqual(currentSector().rivers,first.rivers);
  run={route:'campo',sector:0,landSeed:2177};loadSector();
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
  assert.deepEqual([...models].sort(),['stone','wood']);
  const point=pair=>{const [x,y]=arenaPoint(pair);return {x,y}};
  const entry={x:arrival[0],y:arrival[1]},sites=area.sites.map(point);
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
  function trace(start,end){
    const p={...start};
    nav.routeTo(end);
    for(let i=0;i<2200 && dist(p,end)>24;i++){
      const t=nav.aim(p,end),k=4/(dist(t,p)||1);
      nav.move(p,(t.x-p.x)*k,(t.y-p.y)*k);
      assert(nav.walkable(p.x,p.y,-.01));
    }
    assert(dist(p,end)<=24,'Ruta bloqueada '+JSON.stringify({start,end,p}));
  }
  const places=[entry,...sites];
  for(const end of places)for(const start of places)if(start!==end)trace(start,end);
  // Salir desde la baranda hacia un punto en tierra firme.
  const [span]=bridgeSpans(area.rivers[0]),corner=span.right-110;
  trace(point([corner,span.at(corner)+span.half-1]),point(area.sites[8]));
  let seed=652;
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const sample=()=>nav.safePoint(fieldX(random()*arena.width),fieldY(random()*arena.height));
  for(let i=0;i<250;i++)trace(sample(),sample());
  for(const [route,region] of Object.entries(regions)){
    for(const [sector,other] of region.sectors.entries()){
      if(other===source)continue;
      run.route=route;run.sector=sector;
      loadSector();
      assert.equal(run.navigation,null);
    }
  }
  console.log('OK · 64 semillas distintas, un río y un puente, '+sectorObstacles(area).length+' obstáculos, 12 sitios, 407 rutas y 15 tramos sin navegación fluvial');
}

vm.runInContext('('+checkGeography.toString()+')()',env,{filename:'geografia'});
