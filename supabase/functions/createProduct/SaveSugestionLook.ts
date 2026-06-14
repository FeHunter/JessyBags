import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const URL_SUPABASE = Deno.env.get("URL_SUPABASE");
const SERVICE_ROLE_KEY_SUPABASE = Deno.env.get("SERVICE_ROLE_KEY_SUPABASE");

interface lookI {
    main_item_id: number,
    recommendation_item_id: number,
    look_img: string,
}

export async function SaveSugestionLook ( similar_look: lookI ) {
    try {
        const res = await fetch(`${URL_SUPABASE}/rest/v1/storeTest_sugestion_look?main_item_id=eq.${similar_look.main_item_id}`, {
            method: 'PATCH',
            headers: {
                apikey: SERVICE_ROLE_KEY_SUPABASE,
                Authorization: `Bearer ${SERVICE_ROLE_KEY_SUPABASE}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(similar_look)
        })
        if (!res.ok){
            const text = await res.text()
            console.log('Error to save look sugestion: ', text)
            throw new Error(text)
        }

        return true

    }catch (err: Error | any) {
        throw new Error(err)
    }
}
