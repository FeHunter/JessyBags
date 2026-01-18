import { SuapbaseCallEdgeFunction } from "../../supabase/supabaseEdgeFunctionsCall"

export async function VerifyShippingOptions (products, user_cep) {
    // THIS FUNCTION GET SHIPPING OPTIONS FROM FRENET, It is call do edge funciton on supabase
    if (!products || !user_cep) {
        console.log('Products or cep is missing')
        return null
    }
    try {
        const order_products = products.map(item => ({id: item.id, quantity: item.quantity}))
        const data = await SuapbaseCallEdgeFunction('calculateShippingFee', {order_products: order_products, cep: user_cep})
        if (data) {
            const options = data.ShippingSevicesArray
            return options
        }
        return null
    }catch (err){
        console.log(err.message)
        return null
    }
}