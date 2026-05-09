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
    upsert: true,
    cacheControl: '31536000' // 1 ano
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
      upsert: true,
      cacheControl: '31536000' // 1 ano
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
    const path = 'site/homepage/main_banner'
    console.log('Saving main banner img')
    const { error } = await supabase.storage.from('storeTest_Images').upload(path, main_banner, {
      contentType: main_banner.type,
      upsert: true,
      cacheControl: '31536000' // 1 ano
    })
    if (error) {
      console.log(`Erro upload HomePage: ${error.message}`)
      return false
    }
    // return saved image url
    const { data: readData } = supabase.storage.from('storeTest_Images').getPublicUrl(path)
    main_banner_link = `${readData.publicUrl}`
  }

  if (small_banner){
    const path = 'site/homepage/small_banner'
    console.log('Saving small banner img')
    const { error } = await supabase.storage.from('storeTest_Images').upload(path, small_banner, {
      contentType: small_banner.type,
      upsert: true,
      cacheControl: '31536000' // 1 ano
    })
    if (error) {
      console.log(`Erro upload HomePage: ${error.message}`)
      return false
    }
    // return saved image url
    const { data: readData } = supabase.storage.from('storeTest_Images').getPublicUrl(path)
    small_banner_link = `${readData.publicUrl}`
  }
  return { main_banner_link, small_banner_link }
}


export async function DeleteImages (bucket_name: string, files_path: string, image_name: string) {

    const { data: files, error: listError } = await supabase.storage.from(bucket_name).list(files_path)
    if (listError) {
        throw listError
    }

    const filesToDelete = files?.filter(file => file.name.includes(image_name)).map(file => `${files_path}/${file.name}`)
    if (!filesToDelete || filesToDelete.length === 0) {
      console.log('Files not found on delete image')
      return
    }

    const { error: deleteError } = await supabase.storage.from(bucket_name).remove(filesToDelete)
    if (deleteError) {
        throw deleteError
    }

    return 'ok'
}