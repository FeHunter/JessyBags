import "jsr:@supabase/functions-js/edge-runtime.d.ts"
import { buildCorsHeader } from '../_shared/cors.ts'
import { getAuthenticatedUser } from '../_shared/getAuthUser.ts'

const URL_SUPABASE = Deno.env.get('URL_SUPABASE')
const SERVICE_ROLE_KEY_SUPABASE = Deno.env.get('SERVICE_ROLE_KEY_SUPABASE')


async function DeleteOrderOnDB (user_id: string, order_nsu: number) {
  const resp = await fetch(
    `${URL_SUPABASE}/rest/v1/storeTest_orders?user_id=eq.${user_id}&order_nsu=eq.${order_nsu}`,
    {
      method: 'DELETE',
      headers: {
        apikey: SERVICE_ROLE_KEY_SUPABASE,
        Authorization: `Bearer ${SERVICE_ROLE_KEY_SUPABASE}`,
        "Content-Type": "application/json"
      }
    }
  )

  if (!resp.ok) {
    const txt = await resp.text()
    throw new Error(`Erro ao deletar pedido: ${txt}`)
  }
}

async function RemoveProductsAsSold (products: any[]) {
  const ids = products.map(item => item.item_id)
  const query = ids.join(',')
  try {
    const resp = await fetch(`${URL_SUPABASE}/rest/v1/storeTest_itens_sold?item_id=in.(${query})`, {
      method: 'DELETE',
      headers: {
        apikey: SERVICE_ROLE_KEY_SUPABASE,
        Authorization: `Bearer ${SERVICE_ROLE_KEY_SUPABASE}`,
        Prefer: 'return=minimal'
      }
    })
    if (!resp.ok) {
      const txt = await resp.text()
      throw new Error(`Erro ao salvar produtos vendidos: ${txt}`)
    }
  }catch(err: Error | any){
    throw new Error(`Erro ao marcar produtos como vendidos: ${err.message}`)
  }
}

async function ReturnProductStock(products: any[]) {
  console.log('Prodcuts: ', products)
  for (const item of products) {
    try {
      const res =  await fetch(`${URL_SUPABASE}/rest/v1/rpc/return_product_stock`, {
        method: 'POST',
        headers: {
          apikey: SERVICE_ROLE_KEY_SUPABASE,
          Authorization: `Bearer ${SERVICE_ROLE_KEY_SUPABASE}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          p_product_id: item.item_id,
          p_quantity: item.quantity
        })
      })
      if (!res.ok) {
        const txt = await res.text()
        throw new Error(`Erro ao salvar produtos vendidos: ${txt}`)
      }
    } catch (err: any) {
      throw new Error(
        `Erro ao retornar estoque do produto ${item.product_name}: ${err.message}`
      )
    }
  }
}

type payload = {
  order_nsu: number,
  products: any[],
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

    // Recevi body
    const body = await req.json().catch(()=>{}) as payload || null;
    if (!body || !body.order_nsu || !body.products || !Array.isArray(body.products) || body.products.length === 0){
      return new Response( JSON.stringify({ error: 'Parâmetros inválidos' }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      )
    }

    await DeleteOrderOnDB(user.id, body.order_nsu);
    await ReturnProductStock(body.products)
    await RemoveProductsAsSold(body.products);

    return new Response(
      JSON.stringify({message: 'Pedido deletado com sucesso'}),
      { status: 200, headers: { "Content-Type": "application/json" } },
    )

  }catch (err){
    console.log('Erro no deleteOrder:', err)
    return new Response(
      JSON.stringify({message: 'Erro no deleteOrder'}),
      { status: 400, headers: { "Content-Type": "application/json" } },
    )
  }
})