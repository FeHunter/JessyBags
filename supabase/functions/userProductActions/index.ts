import "jsr:@supabase/functions-js/edge-runtime.d.ts"
import { buildCorsHeader } from '../_shared/cors.ts'
import { getAuthenticatedUser } from '../_shared/getAuthUser.ts'
import { Cart, ProductQuantityInCart } from "./cart.ts";
import { Favorite } from "./favorite.ts";

 /*
  Get a obj with the 'favorite' to true or false { favorite: true }
  And the item_id
  Final obj espected: { favorite: true, item_id: 1 }
*/

type Payload = {
  item_id: number,
  qtd: number,
  instruction: string,
}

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

    const user = await getAuthenticatedUser(req)
    
    const body = await req.json().catch(()=>{}) as Payload || null
    console.log(body)
    if (!body || typeof body.item_id !== "number" || typeof body.instruction !== 'string') {
      return new Response(
        JSON.stringify('Body not found or incomplete. Instruction must by ("favorite", {item_id}) , ("cart", {item_id, qtd}), ("cart_quantity", {item_id, qtd}) )'),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      )
    }

    let action_response: boolean

    /* FAVORITE */
    if (body.instruction === 'favorite'){
      const data = await Favorite(user, body, corsHeaders)
      action_response = data
    }

    /* CART */
    if (body.instruction === 'cart'){
      const data = await Cart(user, body, corsHeaders)
      action_response = data
    }

    /* QUANTITY IN CART */
    if (body.instruction === 'cart_quantity'){
      await ProductQuantityInCart(user, body, corsHeaders)
    }

    // DEFAULT RETURN RESPONSE - DO NOT RETURN OK ON ACTIONS
    return new Response(
      JSON.stringify({response: action_response, instruction: body.instruction}),
      { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } },
    )

  }catch (err: any) {
    console.log(err.message)
    return new Response (JSON.stringify(`error: ${err.message}`),
    { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } })
  }
})