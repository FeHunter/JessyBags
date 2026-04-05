import "jsr:@supabase/functions-js/edge-runtime.d.ts"
import { buildCorsHeader } from '../_shared/cors.ts'
import { getAuthenticatedUser } from '../_shared/getAuthUser.ts'

const URL_SUPABASE = Deno.env.get('URL_SUPABASE')
const SERVICE_ROLE_KEY_SUPABASE = Deno.env.get('SERVICE_ROLE_KEY_SUPABASE')

type payload = {
  order_nsu: number,
}

async function CancelPaidOrder (order_nsu: number, user_uid: string) {
  try {
    // Change order status to canceled
    const resp_order = await fetch( `${URL_SUPABASE}/rest/v1/storeTest_orders?user_id=eq.${user_uid}&order_nsu=eq.${order_nsu}`,
      {
        method: 'PATCH',
        headers: {
          apikey: SERVICE_ROLE_KEY_SUPABASE,
          Authorization: `Bearer ${SERVICE_ROLE_KEY_SUPABASE}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify( { shipping_status: 'canceled' } )
      }
    )
    if (!resp_order.ok) {
      const txt = await resp_order.text()
      console.log(`Erro to upt order status to cancel: `, txt)
      return false
    }
    // Change shipping status to canceled
    const resp_shipping = await fetch( `${URL_SUPABASE}/rest/v1/storetest_shipping?order_nsu=eq.${order_nsu}`,
      {
        method: 'PATCH',
        headers: {
          apikey: SERVICE_ROLE_KEY_SUPABASE,
          Authorization: `Bearer ${SERVICE_ROLE_KEY_SUPABASE}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify( { status: 'CANCELED' } )
      }
    )
    if (!resp_shipping.ok) {
      const txt = await resp_shipping.text()
      console.log(`Erro to upt shipping status to cancel: `, txt)
      return false
    }

    return true
  }catch (err){
    console.log('Erro on cancel paid order: ', err.message)
    return false
  }
}

Deno.serve(async (req) => {
  try {
    const { allowOrigin, headers: corsHeaders } = await buildCorsHeader(req)
    // Origin não permitida
    if (!allowOrigin) {
      return new Response(
        JSON.stringify({ error: 'Origin não permitida' }),
        { status: 403, headers: { "Content-Type": "application/json", ...corsHeaders } }
      )
    }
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

    // Check autentication
    const user = await getAuthenticatedUser(req)

    // Read body
    const body = await req.json().catch(()=>{}) as payload || null
    if (!body.order_nsu) {
      return new Response (
        JSON.stringify('Order id not found'),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      )
    }

    const canceled = await CancelPaidOrder(body.order_nsu, user.id)
    if (canceled) {
      return new Response(
        JSON.stringify('Ok'),
        { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
      )
    }else {
      return new Response(
        JSON.stringify('Erro no cancelamento do pedido, tente novamente. Se o problema persistir, entre em contato.'),
        { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
      )
    }
    
  }catch (err){
    console.log('Erro no deleteOrder:', err)
    return new Response(
      JSON.stringify({message: 'Erro no deleteOrder'}),
      { status: 400, headers: { "Content-Type": "application/json"} },
    )
  }
})
