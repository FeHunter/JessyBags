import { createClient } from 'jsr:@supabase/supabase-js@2'

const URL_SUPABASE = Deno.env.get('URL_SUPABASE')
const SERVICE_ROLE_KEY_SUPABASE = Deno.env.get('SERVICE_ROLE_KEY_SUPABASE')

// CREATE CLIENT
const supabase = createClient( URL_SUPABASE, SERVICE_ROLE_KEY_SUPABASE )

type Payload = {
    title: string,
    text: string
}

export async function SaveAboutMePost(body: Payload, file: any) {
    if (!body.title?.trim() || !body.text?.trim()) {
        throw new Error('Body incompleto para salvar Post')
    }

    const postId = crypto.randomUUID()
    let image_link: string | null = null
    try {
        // 1 -- Upload imagem
        if (file) {
            image_link = await SavePostImage(file, postId)
        }

        // 2 - Insert no banco usando client oficial
        const { error } = await supabase.from('storeTest_about_me_posts').insert({
            // id: postId,
            title: body.title,
            text: body.text,
            image: image_link
        })

        if (error) {
            // rollback se insert falhar
            if (image_link) {
                await supabase.storage.from('storeTest_Images').remove([`posts/${postId}`])
            }
            throw error
        }
        return true
    } catch (err: any) {
        console.log('Erro on add Post:', err.message)
        throw err
    }
}

async function SavePostImage(image: File, postId: string) {
    const extension = image.name.split('.').pop()
    const fileName = `posts/${postId}.${extension}`
    const { error } = await supabase.storage.from('storeTest_Images').upload(fileName, image, {
        contentType: image.type,
        upsert: false,
        cacheControl: '31536000'
    })

    if (error) {
        throw error
    }

    const { data } = supabase.storage.from('storeTest_Images').getPublicUrl(fileName)
    return data.publicUrl
}
