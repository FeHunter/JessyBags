import "jsr:@supabase/functions-js/edge-runtime.d.ts"
import { buildCorsHeader } from '../_shared/cors.ts'
import { CalculateShippingWithFrenet } from "../_shared/services/Frenet.ts";
import { ShippingLoadProductsDetails } from "../_shared/services/Frenet.ts";
import { SuperFreteCalculator } from "../_shared/services/SuperFrete.ts"

const GetTotalPriceProducts = (products: any[]) => {
  let value: number = 0
  for (let i:number = 0; i < products.length; i++){
    console.log(`product ${products[i].name} price: `, products[i].price)
    value += ( parseFloat(products[i].price) * parseInt(products[i].quantity) )
  }
  return value
}

type payload_body = {
  order_products: any[],
  cep: string,
  option: string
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

    // body
    const body = await req.json().catch(()=>{}) as payload_body
    if (!body) {
      return new Response (JSON.stringify({ message: 'Body vazio, nenhum dado recebido.' }),
      {status: 500, headers: { "Content-Type": "application/json", ...corsHeaders }})
    }
    console.log('Body: ', body)
    console.log('body option: ', body.option)
    // if (body.option != 'frenet' || body.option != 'superfrete') {
    //   return new Response (JSON.stringify({ message: 'Opções invalidas, valores esperados: frenet ou superfrete' }),
    //   {status: 500, headers: { "Content-Type": "application/json", ...corsHeaders }})
    // }

    const products = await ShippingLoadProductsDetails(body.order_products)

    let shipping: any = null

    // FRENET
    if (body.option === 'frenet'){
      const total_price = GetTotalPriceProducts(products)
      shipping = await CalculateShippingWithFrenet(products, total_price, body.cep)
      console.log("Frenet response: ", shipping)
    }
    
    // SUPERFRETE
    if (body.option === 'superfrete'){
      shipping = await SuperFreteCalculator(products, body.cep)
      console.log('Superfrete response: ', shipping)
    }


    if (!shipping){
      return new Response(JSON.stringify({ error: 'Erro ao calcular o frete' }),
        { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } })
    }
    
    // Return shipping options
    return new Response (JSON.stringify({shipping: shipping, option: body.option}), { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } })

  } catch (err: Error | any) {
    return new Response(JSON.stringify({ error: `Erro: ${err.message}` }),
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } },
    )
  }
})

