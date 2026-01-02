import "jsr:@supabase/functions-js/edge-runtime.d.ts"
import { z } from "npm:zod@3.21.4"
// Shared
import { buildCorsHeader } from "../_shared/cors.ts"
import { getAuthenticatedUser } from "../_shared/getAuthUser.ts"

const URL_SUPABASE = Deno.env.get('URL_SUPABASE');
const ANON_KEY = Deno.env.get('ANON_KEY_SUPABASE');
const SERVICE_ROLE_KEY_SUPABASE = Deno.env.get('SERVICE_ROLE_KEY_SUPABASE');

type payload = {
  cep: string,
  street: string,
  number: string,
  complement: string,
  neighborhood: string,
  city: string,
  state: string
}

// Validate address form
const schema = z.object({
  cep: z.string().regex(/^\d{5}-?\d{3}$/, 'CEP inválido'),
  street: z.string().min(2).max(255),
  number: z.string().regex(/^(S\/N|\d+[A-Za-z]?)$/, 'Número inválido'),
  complement: z.string().max(255).optional().transform(v => v || undefined),
  neighborhood: z.string().min(1).max(100),
  city: z.string().min(1).max(100),
  state: z.string().min(2),
})

async function SaveOnDB (address: payload, user_uid: string, authHeader) {
  try {
    const resp = await fetch(`${URL_SUPABASE}/rest/v1/storeTest_user?on_conflict=user_uid`, {
      method: 'POST',
      headers: {
        apikey: ANON_KEY,
        Authorization: `Bearer ${authHeader}`,
        "Content-Type": "application/json",
        "Prefer": "resolution=merge-duplicates"
      },
      body: JSON.stringify({
        user_uid: user_uid,
        address: address,
        // profile: {}
      })
    })

    const txt = await resp.text();
    if (!resp.ok) {
      console.log('DB ERROR:', txt);
      throw new Error(txt);
    }

  }catch (err){
    console.log('Erro ao salvar no banco:', err)
  }
}

Deno.serve(async (req) => {
 
  // Handle CORS preflight
  const { allowOrigin, headers: corsHeaders } = await buildCorsHeader(req)
  // verify origin
  if (!allowOrigin) {
    return new Response(JSON.stringify({ error: 'Origin não permitida' }), {
      status: 403, headers: { "Content-Type": "application/json", ...corsHeaders }
    })
  }
  // preflight
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: corsHeaders })
  }
  if (req.method !== "POST") {
    return new Response(null, { status: 405, headers: { "Content-Type": "application/json", ...corsHeaders } })
  }

  // Body
  const body = await req.json().catch(() => null) as payload | null
  if (!body) {
    return new Response(JSON.stringify({ error: 'Invalid JSON body' }), { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } })
  }
  console.log('Received body:', body)
  // Validate body
  const parsed = schema.safeParse(body)
  if (!parsed.success) {
    return new Response(JSON.stringify({ error: 'Invalid payload', details: parsed.error.format() }), { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } })
  }

  // Save to DB
  const user = await getAuthenticatedUser(req)
  if (user){
    const authHeader = req.headers.get('authorization').replace('Bearer ', '');
    await SaveOnDB(parsed.data, user.id, authHeader)
  }else {
    return new Response(JSON.stringify({ error: 'Usuário não autenticado' }), { status: 401, headers: { "Content-Type": "application/json", ...corsHeaders } })
  }

  return new Response(
    JSON.stringify('data'),
    { headers: { "Content-Type": "application/json", ...corsHeaders } },
  )
})

