import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from 'jsr:@supabase/supabase-js@2'

const URL_SUPABASE = Deno.env.get('URL_SUPABASE')
const SERVICE_ROLE_KEY_SUPABASE = Deno.env.get('SERVICE_ROLE_KEY_SUPABASE')

// CREATE CLIENT
const supabase = createClient( URL_SUPABASE, SERVICE_ROLE_KEY_SUPABASE )

export async function SaveCoverImage (img: File, product_id: number){
  // const ext = img.name?.split('.').pop() ?? 'jpg'
  const image_folder = `produtos/${product_id}/cover_image`

  const { error } = await supabase.storage .from('storeTest_Images').upload(image_folder, img, {
    contentType: img.type,
    upsert: true
  })

  if (error) {
    console.log(`Erro upload storage: ${error.message}`)
    return false
  }
  const { data } = supabase.storage.from('storeTest_Images').getPublicUrl(image_folder)

  // Update cover link on table
  const resp = await fetch(`${URL_SUPABASE}/rest/v1/storeTest_itens?id=eq.${product_id}`, 
    {
      method: 'PATCH',
      headers: {
        apikey: SERVICE_ROLE_KEY_SUPABASE,
        Authorization: `Bearer ${SERVICE_ROLE_KEY_SUPABASE}`,
        'Content-Type': 'application/json',
        Prefer: 'return=representation'
      },
      body: JSON.stringify({ cover_img: data.publicUrl })
    }
  )

  if (!resp.ok) {
    const txt = await resp.text()
    console.log(`Error to update cover_img link on table : ${txt}`)
    return false
  }

  return true

}

export async function SaveImages (images: File[], product_id: number){
  for (let i=0; i < images.length; i++){
    const img = images[i]
    // const ext = img.name.split('.').pop()
    const image_folder = `produtos/${product_id}/image_${i}`

    const { error } = await supabase.storage.from('storeTest_Images').upload(image_folder, img, {
      contentType: img.type,
      upsert: true
    })

    if (error) {
      console.log(`Erro upload storage: ${error.message}`)
      return false
    }
    // const { data } = supabase.storage.from('storeTest_Images').getPublicUrl(image_folder)
    // return data.publicUrl
  }
  return true
}

export async function SaveHomePageImages (main_banner: File, small_banner: File) {
  let main_banner_link:string = ''
  let small_banner_link:string = ''

  if (main_banner){
    const { data, error } = await supabase.storage.from('storeTest_Images').upload('site/homepage/main_banner', main_banner, {
      contentType: main_banner.type,
      upsert: true
    })
    if (error) {
      console.log(`Erro upload HomePage: ${error.message}`)
      return false
    }
    console.log(data)
    main_banner_link = `${data}`
  }
  if (small_banner){
    const { data, error } = await supabase.storage.from('storeTest_Images').upload('site/homepage/small_banner', small_banner, {
      contentType: small_banner.type,
      upsert: true
    })
    if (error) {
      console.log(`Erro upload HomePage: ${error.message}`)
      return false
    }
    console.log(data)
    small_banner_link = `${data}`
  }
  return { main_banner_link, small_banner_link }
}