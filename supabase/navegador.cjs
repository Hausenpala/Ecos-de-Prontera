'use strict';
// El SDK es el distribuido con el juego. El navegador temporal no envía credenciales a internet.
const assert=require('node:assert/strict');
module.exports=async({js,call,capture})=>{
  async function simulate(){
    const verify=(ok,text)=>{if(!ok)throw Error(text+' · '+$('dialog').innerText.slice(0,480))};
    const wait=async()=>{
      for(let i=0;i<200&&accounts.busy;i++)await new Promise(ok=>setTimeout(ok,25));
      verify(!accounts.busy,'Tiempo de espera');
    };
    const click=async id=>{
      document.querySelector('[data-account="'+id+'"]').click();
      await wait();
    };
    const login=async(register=false)=>{
      $('accountEmail').value=register?'Lunático':'lunático';
      $('accountPassword').value='demo-de-prueba';
      $('accountForm').requestSubmit($('accountForm').querySelector(register?'[value="new"]':'.primary'));
      await wait();
      verify(accounts.active,'No se pudo abrir el perfil');
    };
    const transfer=async data=>{
      const files=new DataTransfer();
      files.items.add(new File([JSON.stringify(data)],'test.json',{type:'application/json'}));
      $('profileFile').files=files.files;
      $('profileFile').dispatchEvent(new Event('change'));
      await wait();
    };
    const local=JSON.parse(JSON.stringify(profile));
    const packet={game:'ecos-prontera',format:1,profile:local};
    local.zeny=472;
    $('options').click();
    document.querySelector('[data-action="account"]').click();
    await transfer({...packet,profile:{...local,gear:{bad:{id:'<img>'}}}});
    verify(!document.querySelector('[data-account="applyFile"]'),'Archivo inválido');
    await transfer(packet);
    verify(profile.zeny===0,'Importación sin confirmar');
    await click('applyFile');
    verify(profile.zeny===472,'Importar archivo');
    await click('restore');
    await click('applyFile');
    verify(profile.zeny===0,'Recuperar perfil');
    profile.zeny=112;
    saveInventory();
    let cloud=null,names=[],activity,offline=false;
    const endpoint='https://ecos-test.supabase.co';
    const reply=(data,status=200)=>Response.json(data,{status});
    const orig=window.fetch;
    window.fetch=async (url,init)=>{
      if(!String(url).startsWith(endpoint+'/'))return orig(url,init);
      const route=new URL(url).pathname;
      if(route==='/functions/v1/crear-cuenta')return reply({code:'created'},201);
      if(route==='/auth/v1/token')return reply({access_token:'example',refresh_token:'test',token_type:'bearer',
        expires_in:3600,user:{id:'11111111-1111-4111-8111-111111111111'}});
      if(route==='/auth/v1/logout')return new Response(null,{status:204});
      const payload=JSON.parse(init.body||'{}');
      if(route.endsWith('/ecos_read'))return reply(cloud);
      if(route.endsWith('/ecos_online')){
        names=payload.alias_name?[payload.alias_name]:[];
        activity=payload.activity;
        return reply({online:1,playing:Number(activity==='field'),names});
      }
      if(route.endsWith('/ecos_write')){
        if(offline)return reply({message:'offline'},400);
        if((cloud?.revision||0)!==payload.expected)return reply(0);
        cloud={revision:payload.expected+1,profile:payload.snapshot};
        return reply(cloud.revision);
      }
      throw Error('Solicitud inesperada '+route);
    };
    Object.assign(onlineConfig,{url:endpoint,publishableKey:'sb_publishable_demo'});
    window.confirm=()=>true;
    accounts.welcome();
    back();
    verify(accounts.entering&&dialog==='account','Se exige una opción');
    await login(true);
    verify(!accounts.entering,'Acceso desde la portada');
    verify($('accountMessage').dataset.tone==='success','Anuncio de alta');
    verify(cloud.profile.zeny===112&&!names.length,'Primer guardado privado');
    $('publicAlias').checked=true;
    $('nickname').value='Lunático';
    await click('alias');
    verify(names[0]==='Lunático','Apodo');
    $('publicAlias').checked=false;
    await click('alias');
    verify(names.length===0,'Ocultar el apodo');
    start('field');
    await new Promise(ok=>setTimeout(ok,80));
    verify(activity==='field','Estado de aventura');
    start('town');
    accounts.open();
    cloud={revision:2,profile:{...cloud.profile,zeny:715}};
    profile.zeny=489;
    saveInventory();
    await click('sync');
    verify(!$('resolve').hidden&&cloud.profile.zeny===715&&profile.zeny===489,'Bloquear conflicto');
    await click('cloud');
    verify(profile.zeny===715,'Adoptar la nube');
    offline=true;
    profile.zeny=810;
    saveInventory();
    await click('sync');
    await click('logout');
    verify(!accounts.active&&profile.zeny===112,'Invitado aislado');
    offline=false;
    await login();
    verify(cloud.profile.zeny===810&&profile.zeny===810,'Reconexión');
    await click('logout');
    cloud={revision:4,profile:{...cloud.profile,zeny:924}};
    await login();
    verify(profile.zeny===924,'Abrir cuenta con avance de otro dispositivo');
    verify(!JSON.stringify(localStorage).includes('demo-de-prueba'),'Contraseña guardada');
    return cloud.revision;
  }
  assert.equal(await js('('+simulate.toString()+')()'),4);
  for(const [width,height] of [[1366,768],[390,844],[800,360]]){
    await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:false});
    assert(await js("$('dialog').scrollWidth<=$('dialog').clientWidth+2"),'Desborde a '+width);
    await capture({x:0,y:0,width,height,scale:1});
  }
  console.log('OK · SDK con transporte simulado, archivo, apodo, conflicto, desconexión, tres tamaños');
};
