// Alta pública: solo crea cuentas internas. Ningún dato del cliente controla los privilegios.
import { createClient } from 'npm:@supabase/supabase-js@2.121.0';

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Cache-Control': 'no-store'
};
const reply = (status: number, code: string) => Response.json({code}, {status, headers:cors});
const keys = JSON.parse(Deno.env.get('SUPABASE_PUBLISHABLE_KEYS') || '{}');
const secrets = JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS') || '{}');
const admin = createClient(Deno.env.get('SUPABASE_URL')!, secrets.default || Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, {
  auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}
});

Deno.serve(async (req: Request) => {
  if(req.method==='OPTIONS')return new Response(null,{status:204,headers:cors});
  if(req.method!=='POST')return reply(405,'method');
  const apiKey=req.headers.get('apikey');
  if(!apiKey||!Object.values(keys).includes(apiKey))return reply(401,'key');
  if(!req.headers.get('content-type')?.startsWith('application/json'))return reply(415,'format');
  if(Number(req.headers.get('content-length'))>2048)return reply(413,'size');
  const input=await req.json().catch(()=>null);
  const {id,password}=input||{};
  if(typeof id!=='string'||!/^[0-9a-f]{64}$/.test(id)||typeof password!=='string'||
    password.length<8||new TextEncoder().encode(password).length>72)return reply(400,'invalid');
  try{
    const {data:allowed,error:limitError}=await admin.rpc('ecos_allow_registration');
    if(limitError)return reply(503,'busy');
    if(!allowed)return reply(429,'limit');
    const {data,error}=await admin.auth.admin.createUser({
      email:id+'@players.ecos.invalid',password,email_confirm:true
    });
    if(error){
      if(['email_exists','user_already_exists'].includes(error.code||''))return reply(409,'taken');
      if(error.code==='weak_password')return reply(400,'password');
      return reply(503,'unavailable');
    }
    return data.user?reply(201,'created'):reply(503,'unavailable');
  }catch{
    return reply(503,'unavailable');
  }
});
