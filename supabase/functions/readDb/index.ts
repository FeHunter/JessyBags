import "jsr:@supabase/functions-js/edge-runtime.d.ts"
import { createClient } from "https://esm.sh/@supabase/supabase-js@2"
import { buildCorsHeader } from '../_shared/cors.ts'

const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
)

// whitelist: pre-set acitons
const allowedResources: Record<string, any> = {
  home_config: async () => {
    const { data: configData, error: configError } = await supabase.from("storeTest_site_options").select("home_page, version").eq("config_id", 1).single()
    if (configError || !configData) {
      return { data: null, error: configError }
    }
    //Extrair ids do JSON
    const highlightIds = Object.values(configData.home_page?.Highlights)

    if (!Array.isArray(highlightIds) || highlightIds.length === 0) {
      return { data: { ...configData, highlights_products: [] }, error: null }
    }

    // Buscar produtos
    const { data: products, error: productsError } = await supabase.from("storeTest_itens").select("*").in("id", highlightIds)

    if (productsError) {
      return { data: null, error: productsError }
    }

    // Retornar tudo junto
    return { data: {...configData, highlights_products: products }, error: null }
  }
}

Deno.serve(async (req) => {

  const { allowOrigin, headers: corsHeaders } = await buildCorsHeader(req)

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
          "Cache-Control": "public, s-maxage=600, stale-while-revalidate=60", // Cache CDN global
          ...corsHeaders
      }}
    )

  } catch (err) {
    return new Response( JSON.stringify({ error: "Internal Server Error" }),
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
    )
  }
})