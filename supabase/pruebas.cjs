'use strict';
// Pruebas de las mismas RPC en PostgreSQL efímero, sin conectarse a Supabase.
const {PGlite}=require(process.env.ECOS_PGLITE||'@electric-sql/pglite');
const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
const {randomUUID}=require('node:crypto');

async function sandbox(){
  const db=new PGlite();
  await db.exec(`
    create role anon;
    create role authenticated;
    create role service_role bypassrls;
    create schema auth;
    create table auth.users(id uuid primary key);
    create function auth.jwt() returns jsonb language sql as
      $$ select current_setting('test.claims')::jsonb $$;
    create function auth.uid() returns uuid language sql as
      $$ select (auth.jwt()->>'sub')::uuid $$;
  `);
  await db.exec(fs.readFileSync(path.join(__dirname,'migrations/202612190001_cuentas.sql'),'utf8'));
  await db.exec(fs.readFileSync(path.join(__dirname,'migrations/20261222230211_limite_altas_ecos.sql'),'utf8'));
  return db;
}
async function check(){
  const db=await sandbox();
  const a=randomUUID(),b=randomUUID(),pc=randomUUID(),mobile=randomUUID(),other=randomUUID();
  const call=async(fn,args=[])=>{
    const sql='select public.ecos_'+fn+'('+args.map((_,i)=>'$'+(i+1)).join(',')+') as value';
    return (await db.query(sql,args)).rows[0].value;
  };
  async function login(sub,session_id){
    await db.query("select set_config('test.claims',$1,false)",[JSON.stringify({sub,session_id})]);
  }
  try{
    await db.query('insert into auth.users values ($1),($2)',[a,b]);
    await db.exec('begin; set role service_role');
    for(let i=0;i<31;i++)assert.equal(await call('allow_registration'),i<30);
    await db.exec('reset role; update ecos_private.registration_limit set attempts=300 where seconds=3600; update ecos_private.registration_limit set bucket=0 where seconds=60; set role service_role');
    assert.equal(await call('allow_registration'),false);
    await db.exec('rollback; set role anon');
    await assert.rejects(call('allow_registration'),e=>e.code==='42501');
    for(const [fn,args] of [['read',[]],['write',[0,'{}']],['online',['town',null]]])
      await assert.rejects(call(fn,args),e=>e.code==='42501');
    await db.exec('set role authenticated');
    await assert.rejects(call('allow_registration'),e=>e.code==='42501');
    await login(a,pc);
    await assert.rejects(db.query('select * from ecos_private.profiles'),e=>e.code==='42501');
    const write=(n,zeny)=>call('write',[n,JSON.stringify({version:2,zeny})]);
    const online=(state='town',name=null)=>call('online',[state,name]);
    assert.equal(await call('read'),null);
    assert.equal(await write(0,12),1);
    assert.equal(await write(0,13),0);
    assert.deepEqual(await online('town','Espora'),{online:1,playing:0,names:['Espora']});
    await login(a,mobile);
    assert.equal((await call('read')).profile.zeny,12);
    assert.equal(await write(1,25),2);
    await online('field');
    await login(a,pc);
    assert.equal(await write(1,3),0);
    assert.equal((await call('read')).profile.zeny,25);
    assert.deepEqual(await online(),{online:1,playing:1,names:[]});
    await assert.rejects(call('write',[2,'{"version":1}']),e=>e.code==='23514');
    await assert.rejects(online('town','<bad>'),e=>e.code==='22023');
    await login(b,other);
    assert.equal(await call('read'),null);
    assert.equal(await write(2,100),0);
    assert.deepEqual(await online('town','Ratón'),{online:2,playing:1,names:['Ratón']});
    assert.deepEqual(await online('leave'),{online:1,playing:1,names:[]});
    await db.exec("reset role; update ecos_private.presence set seen_at=now()-interval '91 seconds'; set role authenticated");
    assert.deepEqual(await online(),{online:1,playing:0,names:[]});
    console.log('OK · RPC, permisos, revisión, dos cuentas, tres sesiones, apodos y caducidad');
  }finally{await db.close()}
}
module.exports=sandbox;
if(require.main===module)check().catch(e=>{console.error(e.message,e.detail,e.position);process.exitCode=1});
