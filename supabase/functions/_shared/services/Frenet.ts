const FRENET_TOKEN = 'AD4ACB39RB3D0R4507R9FB5R239F7181DEB4'
const URL_SUPABASE = Deno.env.get('URL_SUPABASE')
const SERVICE_ROLE_KEY_SUPABASE = Deno.env.get('SERVICE_ROLE_KEY_SUPABASE')

export async function CalculateShippingWithFrenet (products: any, total_price: number, client_CEP: string) {
    /*
        Calculate shipping with Frenet API
        Return the shipping options or null in case of error
    */

    // Validation
    if (!products || !total_price || !client_CEP) {
        throw new Error('Parametros inválidos')
    }

    const products_for_shipping = await ShippingLoadProductsDetails(products)

    // validate products
    if (!products_for_shipping){
        console.log("Products not found")
        return null
    }

    const body_request = {
        SellerCEP: "06824030",
        RecipientCEP: client_CEP,
        ShipmentInvoiceValue: (total_price),
        ShippingServiceCode: null,
        ShippingItemArray: products_for_shipping,
        RecipientCountry: "BR"
    }
    console.log('Product sending to frenet: ', products_for_shipping)
    console.log('Total value price sending to frenet: ', total_price)
    try {
        const res = await fetch(`https://api.frenet.com.br/shipping/quote`, {
            method: 'POST',
            headers: {
                "Accept": "application/json",
                "Content-Type": "application/json",
                "token": FRENET_TOKEN
            },body: JSON.stringify(body_request)
            }
        )
        if (!res.ok){
            const text = res.text()
            console.log(`Erro: ${text}`)
            return null
        }
        const data = await res.json()
        return data
    }catch (err: Error | any){
        console.log(`Erro no fetch: ${err.message}`)
        return null
    }
}

export async function ShippingLoadProductsDetails(products: any) {
    const ids = products.map(item => item.id)
    const query = ids.join(',')

    const params = new URLSearchParams({
        select: 'id,name,price,shipping_height,shipping_length,shipping_weight,shipping_width,storetest_sales_and_tags(sales_tag_id,storetest_sales_tags(active,sales_off))',
        id: `in.(${query})`
    })

    const resp = await fetch(`${URL_SUPABASE}/rest/v1/storeTest_itens?${params}`, {
        headers: {
            apikey: SERVICE_ROLE_KEY_SUPABASE
        }
    })

    if (!resp.ok) {
        const txt = await resp.text()
        throw new Error(txt)
    }

    const produtos = await resp.json()

    const formated_products = produtos.map((p: any) => {
        // recupera quantity do input original pelo id
        const original = products.find((item: any) => item.id === p.id)
        const quantity = Math.max(1, Number(original?.quantity) || 1)

        const basePrice = parseFloat(String(p.price).replace(',', '.'))

        // filtra sales_tags ativas com sales_off válido
        const activeTags = (p.storetest_sales_and_tags ?? [])
            .map((sat: any) => sat.storetest_sales_tags)
            .filter((tag: any) =>
                tag?.active === true &&
                tag?.sales_off != null &&
                !isNaN(parseFloat(tag.sales_off))
            )

        // calcula desconto
        const total_off = activeTags.reduce((acc: number, tag: any) => {
            return acc + parseFloat(tag.sales_off)
        }, 0)

        const discount = (basePrice / 100) * total_off
        const finalPrice = parseFloat((basePrice - discount).toFixed(2))

        return {
            id:       String(p.id),
            name:     p.name,
            price:    finalPrice,  // sem conversão para centavos
            quantity,
            height:   p.shipping_height,
            length:   p.shipping_length,
            weight:   p.shipping_weight,
            width:    p.shipping_width,
        }
    })

    return formated_products
}
