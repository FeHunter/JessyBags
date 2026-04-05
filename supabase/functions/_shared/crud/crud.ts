import { createClient } from 'jsr:@supabase/supabase-js@2'

const CDN_CACHE_TIME = '31536000'
const URL_SUPABASE = Deno.env.get('URL_SUPABASE')
const SERVICE_ROLE_KEY_SUPABASE = Deno.env.get('SERVICE_ROLE_KEY_SUPABASE')

const supabase = createClient( URL_SUPABASE, SERVICE_ROLE_KEY_SUPABASE )

export async function CRUD_DB (action: string, table_name: string, content: object, bucket_name: string, files_path: string, files: any[]) {
    /*
        Return Type:    True if saved, throw error on false
        Intern ID:      Table must have a intern_id column to internal control of content
        Files Column:   Table must be a column 'files' to save the urls of the files saved on storage
    */

    const intern_id = crypto.randomUUID()

    if (action === 'create') {
        // 1 - Saves files, and get url
        const files_urls = await SaveFiles(bucket_name, files_path, files, intern_id)
        // 2 - Save content with url files
        const updated_content = {...content, files: files_urls, intern_id}
        const res = await InsertOnTable(table_name, updated_content)
        return res
    }
    if (action === 'update'){
        console.log('UPDATE POST: ', content)
        const saved_id = content?.intern_id
        if (!saved_id){
            throw new Error('Intern ID not found')
        }
        // 1 - Saves files, and get url
        let files_urls:any
        if (bucket_name) {
            files_urls = await SaveFiles(bucket_name, files_path, files, saved_id)
        }
        // 2 - Save content with url files
        const updated_content = {...content, files: files_urls, intern_id: saved_id}
        const res = await UpsertOnTable(table_name, updated_content)
        return res
    }
    if (action === 'delete'){
        const saved_id = content?.intern_id
        if (!saved_id){
            throw new Error('Intern ID not found')
        }
        // 1 - Delete Files
        if (bucket_name){
            await DeleteFiles(bucket_name, files_path, content.intern_id)
        }
        // 2 - Delete table
        await DeleteOnTable(table_name, content)
        return true
    }
    if (action === 'read'){
        const { data, error } = await supabase.from(table_name).select('*')
        if (error){
            console.log(`Error on CRUD (INSERT) to save ${table_name}: `, error.message)
            throw error
        }
        return data
    }
}

// Save content on table
async function InsertOnTable (table_name: string, content: object) {
    const { error } = await supabase.from(table_name).insert(content)
    if (error){
        console.log(`Error on CRUD (INSERT) to save ${table_name}: `, error.message)
        throw error
    }
    return true
}
async function UpsertOnTable (table_name: string, content: object) {
    const { error } = await supabase.from(table_name).upsert(content, { onConflict: 'intern_id' })
    if (error){
        console.log(`Error on CRUD (UPSERT) to save ${table_name}: `, error.message)
        throw error
    }
    return true
}
async function DeleteOnTable (table_name: string, content: object) {
    const { error } = await supabase.from(table_name).delete().eq('intern_id', content.intern_id)
    if (error){
        console.log(`Error on CRUD (DELETE) to save ${table_name}: `, error.message)
        throw error
    }
    return true
}

// Save files on storage
async function SaveFiles (bucket_name: string, files_path: string, files: any[], id: string) {
    /*
        Image name:     index + id
    */
    let saved_urls:string[] = []
    for (let i = 0; i < files.length; i++){
        const path = `${files_path}/${i}${id}`
        const file = files[i]
        const { error } = await supabase.storage.from(bucket_name).upload(path, file, {
            contentType: file.type || '',
            upsert: true,
            cacheControl: CDN_CACHE_TIME
        })
    
        if (error) {
            console.log(`Erro to save file[${i}] of ${bucket_name}: `, error.message)
            throw error
        }

        const { data } = supabase.storage.from(bucket_name).getPublicUrl(path)
        saved_urls.push(data.publicUrl)
    }
    return saved_urls
}

async function DeleteFiles(bucket_name: string, files_path: string, id: string) {

    const { data: files, error: listError } = await supabase.storage.from(bucket_name).list(files_path)
    if (listError) {
        throw listError
    }

    const filesToDelete = files?.filter(file => file.name.includes(id)).map(file => `${files_path}/${file.name}`)
    if (!filesToDelete || filesToDelete.length === 0) {
        return
    }

    const { error: deleteError } = await supabase.storage.from(bucket_name).remove(filesToDelete)

    if (deleteError) {
        throw deleteError
    }
}
