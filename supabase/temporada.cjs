'use strict';
const sandbox=require('./pruebas.cjs'),fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const env=require('../tests.cjs'),{randomUUID}=require('node:crypto');
const migration=fs.readFileSync(__dirname+'/migrations/20270104000100_temporada_uno.sql','utf8');
(async()=>{
  const db=await sandbox();
  try{
    const id=randomUUID(),empty=randomUUID(),later=randomUUID();
    const original=vm.runInContext(`(()=>{
      const p=initRoster(emptyProfile());
      p.characters.sword.xp=characterXP(24);p.characters.sword.talents.force=8;
      p.clRanks.sword.force=7;p.soul=100;p.ore=5;p.elunium=2;p.cards.poring=7;p.passport.wins=4;
      p.passport.oca=3;p.records.campo=12;p.zeny=1313;return p;
    })()`,env);
    await db.exec("alter table auth.users add column is_anonymous boolean default false, add column deleted_at timestamptz");
    await db.query('insert into auth.users(id) values ($1),($2)',[id,empty]);
    await db.query('insert into ecos_private.profiles(player,revision,data) values ($1,5,$2)',[id,original]);
    await db.exec('begin;'+migration+'commit;');
    const rows=(await db.query('select player,revision,data from ecos_private.profiles')).rows;
    assert.equal(rows.length,2);
    for(const row of rows){
      env.sample=row.data;
      vm.runInContext(`{
        const p=restoreProfile(sample),again=restoreProfile(JSON.parse(JSON.stringify(p)));
        for(const family of baseJobs){assert.equal(characterLevel(again,family),1);assert.equal(freeCL(again,family),2)}
        assert.equal(again.passport.wins,0);assert.equal(Object.keys(again.records).length,0);
        assert.equal(again.seasonReset,1);
        assert.equal(again.soul,sample.soul);
      }`,env);
    }
    const data=rows.find(r=>r.player===id).data;
    assert.equal(data.soul,2100);assert.equal(data.ore,35);assert.equal(data.elunium,32);
    assert.equal(data.cards.poring,7);assert.equal(data.passport.oca,3);
    assert.deepEqual(data.gear,JSON.parse(JSON.stringify(original.gear)));
    assert.equal((await db.query('select snapshot from ecos_private.season_one_backup where player=$1',[id])).rows[0].snapshot.soul,100);
    await db.query('insert into auth.users(id) values ($1)',[later]);
    const login=async sub=>db.query("select set_config('test.claims',$1,false)",[JSON.stringify({sub})]);
    const write=async (rev,p)=>(await db.query('select public.ecos_write($1,$2) n',[rev,p])).rows[0].n;
    await db.exec('set role authenticated');await login(id);
    assert.equal(Number(await write(5,original)),0);
    assert.equal(Number(await write(6,data)),0);
    assert.equal(Number(await write(6,{...original,syncRelease:1})),0);
    assert.equal(Number(await write(6,{...data,syncRelease:1})),7);
    await login(later);assert.equal(Number(await write(0,{...original,syncRelease:1})),1);
    assert.equal((await db.query('select public.ecos_read() p')).rows[0].p.profile.soul,100);
    await assert.rejects(db.query('select * from ecos_private.season_one_backup'));
    console.log('OK · migración, respaldo restringido, recarga, clientes anteriores y registros nuevos');
  }finally{await db.close()}
})().catch(e=>{console.error(e.message,e.detail,e.position,e.stack?.slice(0,340));process.exitCode=1});
