const URL_SUPABASE = Deno.env.get('URL_SUPABASE')
const SERVICE_ROLE_KEY_SUPABASE = Deno.env.get('SERVICE_ROLE_KEY_SUPABASE')

type Payload = {
    config_id: number,
    main_banner: object,
    services: object,
    Highlights: object,
    small_banner: object
}

export async function HomePageSettings (body: Payload) {
    try {
        const res = await fetch(`${URL_SUPABASE}/rest/v1/storeTest_site_options?config_id=eq.${body.config_id}`, {
            method: 'PATCH',
            headers: {
                apikey: SERVICE_ROLE_KEY_SUPABASE,
                Authorization: `Bearer ${SERVICE_ROLE_KEY_SUPABASE}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body)
        })

        if (!res.ok){
            const text = await res.text()
            console.log('Erro to save site settings: ', text)
            throw new Error(text)
        }

        return true

    }catch (err: Error | any){
        console.log('Erro on save homepage settings: ', err.message)
        throw new Error(err.message)
    }
}