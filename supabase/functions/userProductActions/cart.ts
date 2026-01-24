const URL_SUPABASE = Deno.env.get('URL_SUPABASE')
const SERVICE_ROLE_KEY_SUPABASE = Deno.env.get('SERVICE_ROLE_KEY_SUPABASE')

// MAIN ADD OR REMOVE FROM CART
export async function Cart (user: any, body: any, corsHeaders: any) {
  const body_table = { user_uid: user.id, item_id: body.item_id, quantity: body.qtd }
  const action = await VerifyOnCart(user.id, body.item_id)
  if (action === false){
      // Add to cart
      const res = await AddToCart(body_table)
      if (!res) {
          console.log('erro to add on cart: ', res)
          return new Response(
          JSON.stringify('erro to add on cart'),
          { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } },
          )
      }
      return true
  }else {
      // Remove from cart
      const res = await RemoveFromCart(user.id, body.item_id)
      if (!res) {
          console.log('erro on remove from cart: ', res)
          return new Response(
          JSON.stringify('erro to add on cart'),
          { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } },
          )
      }
      return false
  }
}

// MAIN CHANGE QUANTITY IN THE CART
export async function ProductQuantityInCart (user: any, body: any, corsHeaders: any) {
  const onCart = await VerifyOnCart(user.id, body.item_id)
  if (onCart){
    const res = await ChangeQuantityOnCart(user.id, body.item_id, body.qtd)
    if (!res){
      return new Response(
        JSON.stringify('erro to change item quantity on cart'),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } },
      )
    }
    return true
  }else {
    console.log('erro item not in user cart')
    return new Response(
      JSON.stringify('erro item not found in user cart'),
      { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } },
    )
  }
}

async function ChangeQuantityOnCart (uid: string, item_id: number, quantity: number) {
  const resp = await fetch( `${URL_SUPABASE}/rest/v1/storeTest_user_cart?item_id=eq.${item_id}&user_uid=eq.${uid}`,
    {
      method: 'PATCH',
      headers: {
        apikey: SERVICE_ROLE_KEY_SUPABASE,
        Authorization: `Bearer ${SERVICE_ROLE_KEY_SUPABASE}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({quantity: quantity})
    }
  )
  if (!resp.ok) {
    const txt = await resp.text()
    console.log(`Error to change quantity on table: ${txt}`)
    return false
  }
  return true
}

async function VerifyOnCart (uid: any,  item_id: number) {
  const resp = await fetch(
    `${URL_SUPABASE}/rest/v1/storeTest_user_cart?item_id=eq.${item_id}&user_uid=eq.${uid}`,
    {
      method: 'GET',
      headers: {
        apikey: SERVICE_ROLE_KEY_SUPABASE,
        Authorization: `Bearer ${SERVICE_ROLE_KEY_SUPABASE}`,
        "Content-Type": "application/json",
      },
    }
  )
  const data = await resp.json()
  if (data.length > 0) {
    return true
  }else {
    return false
  }
}

async function AddToCart ( body_table: object ) {
  try {
    const resp = await fetch(`${URL_SUPABASE}/rest/v1/storeTest_user_cart`, {
      method: 'POST',
      headers: {
        apikey: SERVICE_ROLE_KEY_SUPABASE,
        Authorization: `Bearer ${SERVICE_ROLE_KEY_SUPABASE}`,
        "Content-Type": "application/json",
        "Prefer": "return=representation"
      },
      body: JSON.stringify(body_table)
    })
    if (!resp.ok) {
      const txt = await resp.text()
      console.log(`Error to add product on cart 1: ${txt}`)
      return false
    }
    return true
  }catch (err: any) {
    console.log('Error to add product on cart 2: ', err.message)
    return false
  }
}

async function RemoveFromCart ( uid: string, item_id: number ) {
  try {
    const resp = await fetch(`${URL_SUPABASE}/rest/v1/storeTest_user_cart?item_id=eq.${item_id}&user_uid=eq.${uid}`, {
      method: 'DELETE',
      headers: {
        apikey: SERVICE_ROLE_KEY_SUPABASE,
        Authorization: `Bearer ${SERVICE_ROLE_KEY_SUPABASE}`,
        "Content-Type": "application/json",
        "Prefer": "return=representation"
      }
    })
    if (!resp.ok) {
      const txt = await resp.text()
      console.log(`Error to remove product form cart 1: ${txt}`)
      return false
    }
    return true
  }catch (err: any) {
    console.log('Error to remove product form cart 2: ', err.message)
    return false
  }
}
