import { SaveHomePageImages } from './SaveImages.ts'

const URL_SUPABASE = Deno.env.get('URL_SUPABASE')
const SERVICE_ROLE_KEY_SUPABASE = Deno.env.get('SERVICE_ROLE_KEY_SUPABASE')

type Payload = {
    config_id: number,
    main_banner: {
        title: string,
        image: string
    },
    services: {
        service1: string,
        service2: string,
        service3: string,
    },
    Highlights: {
        product1: string,
        product2: string,
    },
    small_banner: {
        title: string,
        image: string
    }
}

export async function HomePageSettings (body: Payload, files: any[]) {
    try {

        // First save images and get links
        let main_banner:File | undefined
        let small_banner:File | undefined
        for (const img of files){
            if (img.name.includes('main_banner')) {
                main_banner = img
            }
            if (img.name.includes('small_banner')) {
                small_banner = img
            }
        }
        const {main_banner_link, small_banner_link} = await SaveHomePageImages(main_banner, small_banner)

        // update body with images saved links
        if (main_banner_link) body.main_banner.image = `${main_banner_link}`
        if (small_banner_link) body.small_banner.image = `${small_banner_link}`

        const res = await fetch(`${URL_SUPABASE}/rest/v1/storeTest_site_options?config_id=eq.${body.config_id}`, {
            method: 'PATCH',
            headers: {
                apikey: SERVICE_ROLE_KEY_SUPABASE,
                Authorization: `Bearer ${SERVICE_ROLE_KEY_SUPABASE}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ home_page: body })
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