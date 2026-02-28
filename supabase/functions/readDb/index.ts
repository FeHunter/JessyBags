import "jsr:@supabase/functions-js/edge-runtime.d.ts"
// import { createClient } from "https://esm.sh/@supabase/supabase-js@2"
import { buildPublicCorsHeader } from '../_shared/cors.ts'

// Do deploy without JWT: --no-verify-jwt

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!
const SUPABASE_ANON_KEY = Deno.env.get("ANON_KEY_SUPABASE")!

const headers = {
  apikey: SUPABASE_ANON_KEY,
  Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
  "Content-Type": "application/json"
}

// whitelist
const allowedResources: Record<string, any> = {
  home_config: async () => {

    // Get site opptions on DB
    const configRes = await fetch(
      `${SUPABASE_URL}/rest/v1/storeTest_site_options?select=*&config_id=eq.1`,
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
    const highlightIds = Object.values(configData.home_page?.Highlights ?? {})
    if (!Array.isArray(highlightIds) || highlightIds.length === 0) {
      return {
        data: { ...configData, highlights_products: [] },
        error: null
      }
    }

    // Search for hightlights products on DB
    const idsFilter = highlightIds.join(",")
    const productsRes = await fetch(
      `${SUPABASE_URL}/rest/v1/storeTest_itens?select=*&id=in.(${idsFilter})`,
      { headers }
    )
    if (!productsRes.ok) {
      return { data: null, error: await productsRes.json() }
    }
    const products = await productsRes.json()

    return {
      data: { ...configData, highlights_products: products },
      error: null
    }
  }
}

Deno.serve(async (req) => {

  const { headers: corsHeaders } = await buildPublicCorsHeader(req)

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

    if (!resource || !allowedResources[resource]) {
      return new Response( JSON.stringify({ error: "Invalid resource" }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      )
    }

    // Executa consulta correspondente
    const { data, error } = await allowedResources[resource]()

    if (error) {
      return new Response( JSON.stringify({ error: error.message }),
        { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders }}
      )
    }

    return new Response(
      JSON.stringify(data),
      {headers: {
        "Content-Type": "application/json",
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=60",
        // "Cache-Control": "public, max-age=0, s-maxage=600, stale-while-revalidate=60",
        "CDN-Cache-Control": "public, s-maxage=600",
        ...corsHeaders
      }}
    )

  } catch (err) {
    return new Response( JSON.stringify({ error: "Internal Server Error" }),
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
    )
  }
})