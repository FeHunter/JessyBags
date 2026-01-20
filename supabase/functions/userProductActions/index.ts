import "jsr:@supabase/functions-js/edge-runtime.d.ts"
import { buildCorsHeader } from '../_shared/cors.ts'

Deno.serve(async (req) => {

  const {allowOrigin, headers: corsHeaders } = await buildCorsHeader(req)

  try {
    if (!allowOrigin) {
      return new Response(JSON.stringify({error: 'Origin não permitida'}),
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
  }catch (err: Error | Any) {
    console.log(err.message)
    return new Response (JSON.stringify(`error: ${err.message}`),
    { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } })
  }

  return new Response(
    JSON.stringify('ok'),
    { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } },
  )
})