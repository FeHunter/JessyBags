import "jsr:@supabase/functions-js/edge-runtime.d.ts"
import { buildCorsHeader } from '../_shared/cors.ts'

const FRENET_TOKEN = 'AD4ACB39RB3D0R4507R9FB5R239F7181DEB4'

async function CalculateShippingWithFrenet () {
  const body_request = {
    SellerCEP: "06824030",
    RecipientCEP: "04538081",
    ShipmentInvoiceValue: 320.685,
    ShippingServiceCode: null,
    ShippingItemArray: [
      {
        Height: 2,
        Length: 33,
        Quantity: 1,
        Weight: 1.18,
        Width: 47,
        // SKU: "IDW_54626",
        // Category: "Running"
      }
    ],
    RecipientCountry: "BR"
  }
  try {
    const res = await fetch(`https://api.frenet.com.br/shipping/quote`, {
      method: 'POST',
      headers: {
        "Accept": "application/json",
        "Content-Type": "application/json",
        "token": FRENET_TOKEN
      },body: JSON.stringify(body_request)
    })
    if (!res.ok){
      const text = res.text()
      console.log(`Erro: ${text}`)
    }
    const data = await res.json()
    console.log(`response: `, data)
    return data
  }catch (err: Error | any){
    console.log(`Erro no fetch: ${err.message}`)
  }
}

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

    return new Response (JSON.stringify(shipping),
    { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } })

  } catch (err: Error | any) {
    return new Response(JSON.stringify({ error: `Erro: ${err.message}` }),
      { headers: { "Content-Type": "application/json", ...corsHeaders } },
    )
  }
})

