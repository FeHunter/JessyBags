import "jsr:@supabase/functions-js/edge-runtime.d.ts"
import { buildCorsHeader } from '../_shared/cors.ts'
import { CalculateShippingWithFrenet } from "../_shared/services/Frenet.ts";

Deno.serve(async (req) => {
  
  const {allowOrigin, headers: corsHeaders } = await buildCorsHeader(req)
  
  try {

    if (!allowOrigin) {
      return new Response(JSON.stringify({error: 'Orign não permitida'}),
      {status: 403, headers: { "Content-Type": "application/json", ...corsHeaders }}
    )}
    // Preflight
    if (req.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: corsHeaders
      })
    }
    if (req.method !== "POST"){
      return new Response(null, {
        status: 405,
        headers: { "Content-Type": "application/json", ...corsHeaders }
      })
    }

    // body
    const body = await req.json().catch(()=>{})
    console.log('body', body)

    const shipping = await CalculateShippingWithFrenet()

    if (!shipping){
      return new Response(JSON.stringify({ error: 'Erro ao calcular o frete' }),
        { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } })
    }
    
    // Return shipping options
    return new Response (JSON.stringify(shipping), { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } })

  } catch (err: Error | any) {
    return new Response(JSON.stringify({ error: `Erro: ${err.message}` }),
      { headers: { "Content-Type": "application/json", ...corsHeaders } },
    )
  }
})

