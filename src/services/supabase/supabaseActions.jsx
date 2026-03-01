import { supabase } from "./supabaseClient";

const error_message = 'Algo deu errado, informe ao seu administrador o seguinte problema: '

const ConvertNameToDB = (string) => {
    return string.normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().replace(/\s+/g, '_').toLowerCase()  
}

// Add Data on tables
export async function InsertOnTable (tableName = '', dataToSend = {}, onConflictKeys = []) {
    try {
        const { data, error } = await supabase.from(tableName).upsert([dataToSend], { onConflict: onConflictKeys, ignoreDuplicates: false}).select().single()
        if (error) {
            console.log(`Erro: ${error.message}`)
            return null
        }
        else return data
    }catch (error){
        console.log(`${error_message} ${error.message}`)
    }
}


// Select data from tables
export async function SelectOnTableWhere (tableName = '', select = '', eqColumn = '', eqValue = '', single = true) {
    try {
        const { data, error } = single
        && await supabase.from(tableName).select(select).eq(eqColumn, eqValue).single()
        || await supabase.from(tableName).select(select).eq(eqColumn, eqValue)
        console.log(error)
        if (data) return data
        return null
    }catch (error){
        console.log(`${error_message} ${error.message}`)
    }
}

// Add Image to Storage, RETURN a string with the imagem url
export async function InsertImageOnStorage (bucketName = '', folder = '', fileName = '', img = null) {
    try {
        const { error } = await supabase.storage.from(bucketName).upload(`${ConvertNameToDB(folder)}/${fileName}`, img, { cacheControl: '3600', upsert: true })
        // Return url
        if (error) {
            return null
        }else {
            const { data: publicUrlData } = supabase.storage.from(bucketName).getPublicUrl(`${ConvertNameToDB(folder)}/${fileName}`)
            return publicUrlData.publicUrl
        }
    }catch (error){
        console.log(`Erro: ${error.message}`)
        return null
    }
}

// Get images from bucket
export async function GetImagesOnStorage (bucketName = '', pathName = '', filterArg = '') {
    try {
        const { data } = await supabase.storage.from(bucketName).list(ConvertNameToDB(pathName), { limit: 100, offset: 0 }) // você pode ajustar o limit
        if (data) {
            const images = data.filter(file => file.name.startsWith(filterArg))
            // gera as URLs públicas ou assinadas
            const imageUrls = images.map(file => {
                const filePath = pathName
                    ? `${ConvertNameToDB(pathName)}/${file.name}`
                    : file.name
                return supabase.storage.from(bucketName).getPublicUrl(filePath).data.publicUrl
            })
            return imageUrls
        }
    }catch (error){
        console.log(`Erro: ${error.message}`)
        return null
    }
}

// Delete Image from Bucket
export async function DeleteImageOnStorage(bucketName = '', pathName = '') {
    try {
        const filePath = ConvertNameToDB(pathName)
        await supabase.storage.from(bucketName).remove([filePath])
    } catch (error) {
        console.log(`Erro: ${error.message}`)
    }
}


//Remove if condition
export async function  RemoveFromTableWhere (tableName = '', eqColumn = '', eqValue = '') {
    try {
        const {error} = await supabase.from(tableName).delete().eq(eqColumn, eqValue)
        if (error) return false; else return true
    }catch (error){
        console.log(`Erro: ${error.message}`)
        return null
    }
}


/* FAST ACTIONS */
export async function GetUserAddress (user_uid) {
    try {
        if (user_uid){
            const data = await supabase.from('storeTest_user').select('address').eq('user_uid', user_uid).single()
            if (data) return data.data.address
            else return
        }else {
            // console.log('User uid not found')
        }
    }catch(err){
        console.log('Erro on check user address: ', err)
    }
}