const SUPERFRETE_TOKEN_SANDBOX = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3NzA0ODgwMjYsInN1YiI6IjdKTGZ5RVFwNjZkM3M2dUJpRnp1cHlWOU9naDIifQ.9cZYasCJLq-hImFevHs30oQzoz4NDJPzb6LJrodgR6o'
const SUPERFRETE_TOKEN = Deno.env.get('SUPERFRETE_TOKEN')
const URL_SUPABASE = Deno.env.get('URL_SUPABASE')
const SERVICE_ROLE_KEY_SUPABASE = Deno.env.get('SERVICE_ROLE_KEY_SUPABASE')

export async function SuperFreteCalculator(products: any[], client_CEP: string) {

    const products_formated = products.map((item) => ({
        quantity: Number(item.quantity) || 1,
        height: Number(item.height),
        length: Number(item.length),
        width: Number(item.width),
        weight: Number(item.weight)
    }))
    console.log('superfrete products to check: ', products_formated)

    const request_body = {
        from: {
            postal_code: "06824030"
        },
        to: {
            postal_code: client_CEP
        },
        services: "1, 2, 3, 17, 31",
        options: {
            own_hand: false,
            receipt: false,
            insurance_value: 0,
            use_insurance_value: false
        },
        products: products_formated
    }

    try {
        // https://api.superfrete.com/
        // https://sandbox.superfrete.com/api/v0/calculator
        // const res = await fetch('https://api.superfrete.com/api/v0/calculator', {
        //     method: 'POST',
        //     headers: {
        //         "Accept": "application/json",
        //         "Content-Type": "application/json",
        //         "User-Agent": "LaLuneBrecho (laluncebrecho.oficial@gmail.com)",
        //         "Authorization": `Bearer ${SUPERFRETE_TOKEN}`,
        //     },
        //     body: JSON.stringify(request_body)
        // })
        const res = await fetch('https://superfrete-proxy.vercel.app/api/superfrete', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(request_body)
        })

        const contentType = res.headers.get('content-type')
        if (!contentType?.includes('application/json')) {
            const text = await res.text()
            console.log('Resposta não JSON da SuperFrete:', text)
            return null
        }
        const data = await res.json()
        return data
    } catch (err) {
        console.log('Erro SuperFrete - Get Shipping options', err)
        return null
    }
}