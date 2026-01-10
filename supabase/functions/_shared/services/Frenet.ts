const FRENET_TOKEN = 'AD4ACB39RB3D0R4507R9FB5R239F7181DEB4'

export async function CalculateShippingWithFrenet () {
    /*
        Calculate shipping with Frenet API
        Return the shipping options or null in case of error
    */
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