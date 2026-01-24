const URL_SUPABASE = Deno.env.get('URL_SUPABASE')
const SERVICE_ROLE_KEY_SUPABASE = Deno.env.get('SERVICE_ROLE_KEY_SUPABASE')

export async function Favorite (user: any, body: any, corsHeaders: any) {
  const body_table = { user_uid: user.id, item_id: body.item_id }
  const action = await VerifyFavoritedItem(user.id, body.item_id)
  
  if (action === false) {
    // Add as favorite
    const res = await SetAsFavorite(body_table)
    if (!res) {
        console.log('erro on set favorite: ', res)
        return new Response(
        JSON.stringify('Erro to favorite item'),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } },
        )
    }
    return true
  }else {
    // Remove form favorite
    const res = await RemoveFromFavorite(user.id, body.item_id)
    if (!res) {
        console.log('erro on remove as favorite: ', res)
        return new Response(
        JSON.stringify('Erro to remove favorited item'),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } },
        )
    }
    return false
  }
}

async function VerifyFavoritedItem (user_uid: any,  item_id: number) {
  const resp = await fetch(
    `${URL_SUPABASE}/rest/v1/storeTest_favorites?item_id=eq.${item_id}&user_uid=eq.${user_uid}`,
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
  console.log(data)
  if (data.length > 0) {
    return true
  }else {
    return false
  }
}

async function SetAsFavorite ( body_table: object ) {
  try {
    const resp = await fetch(`${URL_SUPABASE}/rest/v1/storeTest_favorites`, {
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
      console.log(`Error on set product as favorite: ${txt}`)
      return false
    }
    return true
  }catch (err: any) {
    console.log('Erro on set as favorite: ', err.message)
    return false
  }
}

async function RemoveFromFavorite ( uid: string, item_id: number ) {
  try {
    const resp = await fetch(`${URL_SUPABASE}/rest/v1/storeTest_favorites?item_id=eq.${item_id}&user_uid=eq.${uid}`, {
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
      console.log(`Error on set product as favorite: ${txt}`)
      return false
    }
    return true
  }catch (err: any) {
    console.log('Erro on set as favorite: ', err.message)
    return false
  }
}