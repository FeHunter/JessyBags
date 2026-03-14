import { CRUD_DB } from '../_shared/crud/crud.ts'

import { createClient } from 'jsr:@supabase/supabase-js@2'

const URL_SUPABASE = Deno.env.get('URL_SUPABASE')
const SERVICE_ROLE_KEY_SUPABASE = Deno.env.get('SERVICE_ROLE_KEY_SUPABASE')

// CREATE CLIENT
const supabase = createClient( URL_SUPABASE, SERVICE_ROLE_KEY_SUPABASE )

type Payload = {
    title: string,
    text: string,
    action: string
}

export async function SaveAboutMePost(body: Payload, file: any) {
    if (!body.title?.trim() || !body.text?.trim()) {
        throw new Error('Body incompleto para salvar Post')
    }

    const {action, ...body_table} = body
    const res = await CRUD_DB(action, 'storeTest_about_me_posts', body_table, 'storeTest_Images', 'posts', [file])
    console.log('CRUD save post: ', res)

    // const postId = crypto.randomUUID()
    // let image_link: string | null = null
    // try {
    //     // 1 -- Upload imagem
    //     if (file) {
    //         image_link = await SavePostImage(file, postId)
    //     }

    //     // 2 - Insert no banco usando client oficial
    //     const { error } = await supabase.from('storeTest_about_me_posts').insert({
    //         // id: postId,
    //         title: body.title,
    //         text: body.text,
    //         image: image_link
    //     })

    //     if (error) {
    //         // rollback se insert falhar
    //         if (image_link) {
    //             await supabase.storage.from('storeTest_Images').remove([`posts/${postId}`])
    //         }
    //         throw error
    //     }
    //     return true
    // } catch (err: any) {
    //     console.log('Erro on add Post:', err.message)
    //     throw err
    // }
}

// async function SavePostImage(image: File, postId: string) {
//     const path = `posts/post_${postId}.png`
//     const { error } = await supabase.storage.from('storeTest_Images').upload(path, image, {
//         contentType: 'image/png',
//         upsert: true,
//         cacheControl: '31536000'
//     })

//     if (error) {
//         console.log('Erro to save post image: ', error.message)
//         throw error
//     }

//     const { data } = supabase.storage.from('storeTest_Images').getPublicUrl(path)
//     return data.publicUrl
// }
