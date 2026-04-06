import "jsr:@supabase/functions-js/edge-runtime.d.ts"
// import { createClient } from "https://esm.sh/@supabase/supabase-js@2"
import { getAuthenticatedUser } from '../_shared/getAuthUser.ts'

// Do deploy without JWT: --no-verify-jwt

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!
// const SUPABASE_ANON_KEY = Deno.env.get("ANON_KEY_SUPABASE")!
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SERVICE_ROLE_KEY_SUPABASE")!

const CACHE_TTL_SECONDS = 60 * 60 // 1 hora
const STALE_WHILE_REVALIDATE = 60
const CACHE_CONTROL = `public, s-maxage=${CACHE_TTL_SECONDS}, stale-while-revalidate=${STALE_WHILE_REVALIDATE}`
const CDN_CACHE_CONTROL = `public, s-maxage=${CACHE_TTL_SECONDS}`

const headers = {
  apikey: SUPABASE_SERVICE_ROLE_KEY,
  Authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`,
  "Content-Type": "application/json"
}

async function buildPublicCorsHeader() {
  return {
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": [
        "authorization",
        "content-type",
        "apikey",
        "x-client-info",
        "x-supabase-authorization"
      ].join(", "),
    }
  };
}

// whitelist
const allowedResources: Record<string, any> = {
  home_config: async (req: any, params: any) => {
    console.log("Loading: home_config")
    // Get site opptions on DB
    const configRes = await fetch( `${SUPABASE_URL}/rest/v1/storeTest_site_options?select=*&config_id=eq.1`,
      { headers }
    )
    if (!configRes.ok) {
      return { data: null, error: await configRes.json() }
    }
    const configArray = await configRes.json()
    const configData = configArray[0]
    if (!configData) {
      return { data: null, error: { message: "Config not found" } }
    }

    // Extract IDS of highlights products to use to get products on data base
    const highlightIds = Object.values(configData.home_page?.Highlights ?? {}).map(value => Number(value)).filter(value => !isNaN(value))
    if (!Array.isArray(highlightIds) || highlightIds.length === 0) {
      return {
        data: { ...configData, highlights_products: [] },
        error: null
      }
    }

    // Search for hightlights products on DB
    const idsFilter = highlightIds.join(",")
    const productsRes = await fetch(
        `${SUPABASE_URL}/rest/v1/storeTest_itens?select=*,storetest_sales_and_tags(sales_tag_id,storetest_sales_tags(id,tag_name,active,sales_off))&id=in.(${idsFilter})`,
        { headers }
    )
    if (!productsRes.ok) {
        return { data: null, error: await productsRes.json() }
    }
    const rawProducts = await productsRes.json()

    // Mapeia sales_tags ativas
    const products = rawProducts.map((item: any) => ({ ...item,
      sales_tags: item.storetest_sales_and_tags?.map((sat: any) => sat.storetest_sales_tags).filter((tag: any) => tag?.active === true) ?? []
    }))

    return {
        data: { ...configData, highlights_products: products },
        error: null
    }
  },
  get_latest_products: async (req: any, params: any) => {
    console.log("Loading: get_latest_products")
    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/rpc/get_latest_products`,
      {
        method: 'POST',
        headers
      }
    )
    const data = await response.json()
    if (!response.ok) {
      return { data: null, error: data }
    }
    return { data, error: null }
  },
  get_product_full: async (req: any, params: any) => {
    console.log(`Loading: get_product_full - id: ${params.id}`)
    const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/get_product_full`, {
      method: 'POST',
      body: JSON.stringify({ p_product_id: params.id }),
      headers
    })
    const data = await response.json()
    if (!response.ok) {
      return { data: null, error: data }
    }
    return { data, error: null }
  },
  get_favorites_products: async (req: any, params: any) => {
    console.log("Loading: products_favorites")
    const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/get_favorited_itens`, {
      method: 'POST',
      body: JSON.stringify({ p_user_uid: params.id }),
      headers
    })
    const data = await response.json()
    if (!response.ok) {
      return { data: null, error: data }
    }
    return { data, error: null }
  },
  get_all_products_list: async (req: any, params: any) => {
    console.log("Loading: all products list")
    const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/get_all_products`, {
      method: 'GET',
      headers
    })
    const data = await response.json()
    if (!response.ok) {
      return { data: null, error: data }
    }
    return { data, error: null }
  },
  get_all_actived_sales_tags: async (req: any, params: any) => {
    console.log("Loading: get all actived sales tags")
    const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/get_all_actived_sales_tags`, {
      method: 'GET',
      headers
    })
    const data = await response.json()
    if (!response.ok) {
      return { data: null, error: data }
    }
    return { data, error: null }
  },
  get_cart_products: async (req: any, params: any) => {
    console.log("Loading: products_on_cart")
    const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/get_user_cart_products`, {
      method: 'POST',
      body: JSON.stringify({ p_user_uid: params.id }),
      headers
    })
    const data = await response.json()
    if (!response.ok) {
      return { data: null, error: data }
    }
    return { data, error: null }
  },
  get_user_orders: async (req: any, params: any) => {
    console.log("Loading: get_user_orders: ", params.id)
    const response = await fetch(`${SUPABASE_URL}/rest/v1/get_user_orders`, {
      method: 'POST',
      body: JSON.stringify({ p_user_uid: params.id }),
      headers
    })
    const data = await response.json()
    if (!response.ok) {
      return { data: null, error: data }
    }
    return { data, error: null }
  },
  get_about_me_posts: async (req: any, params: any) => {
    console.log("Loading: About me Posts: ")
    const response = await fetch(`${SUPABASE_URL}/rest/v1/storeTest_about_me_posts?select=*`, {
      method: 'GET',
      headers
    })
    const data = await response.json()
    if (!response.ok) {
      console.log('Erro to read table Posts: ', data)
      return { data: null, error: data }
    }
    return { data, error: null }
  },
  get_terms_of_use: async (req: any, params: any) => {
    console.log("Loading: Terms of Use: ")
    const response = await fetch(`${SUPABASE_URL}/rest/v1/storeTest_terms?select=*`, {
      method: 'GET',
      headers
    })
    const data = await response.json()
    if (!response.ok) {
      console.log('Erro to read table Posts: ', data)
      return { data: null, error: data }
    }
    return { data, error: null }
  }
}

Deno.serve(async (req) => {

  const { headers: corsHeaders } = await buildPublicCorsHeader()

  try {

    // Preflight
    if (req.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: corsHeaders
      })
    }
    if (req.method !== "GET"){
      return new Response(null, {
        status: 405,
        headers: { "Content-Type": "application/json", ...corsHeaders }
      })
    }

    const url = new URL(req.url)
    const resource = url.searchParams.get("resource")
    let params = null
    const rawParams = url.searchParams.get('params')
    if (rawParams) {
      try {
        params = JSON.parse(rawParams)
      } catch (err) {
        return new Response(
          JSON.stringify({ error: 'Invalid params JSON' }),
          { status: 400 }
        )
      }
    }
    console.log('Params: ', params)

    if (!resource || !allowedResources[resource]) {
      return new Response( JSON.stringify({ error: "Invalid resource" }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      )
    }

    // Executa consulta correspondente
    const { data, error } = await allowedResources[resource](req, params)

    if (error) {
      return new Response( JSON.stringify({ error: error.message }),
        { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders }}
      )
    }

    return new Response(
      JSON.stringify(data),
      {headers: {
        "Content-Type": "application/json",
        "Cache-Control": CACHE_CONTROL,
        "CDN-Cache-Control": CDN_CACHE_CONTROL,
        // "Cache-Control": "public, max-age=0, s-maxage=600, stale-while-revalidate=60",
        ...corsHeaders
      }}
    )

  } catch (err) {
    return new Response( JSON.stringify({ error: "Internal Server Error" }),
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
    )
  }
})