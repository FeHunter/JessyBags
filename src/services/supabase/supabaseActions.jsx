import { supabase } from "./supabaseClient";

const error_message = 'Algo deu errado, informe ao seu administrador o seguinte problema: '

const ConvertNameToDB = (string) => {
    return string.normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().replace(/\s+/g, '_').toLowerCase()  
}

// Add Data on tables
export async function InsertOnTable (tableName = '', dataToSend = {}, onConflictKeys = []) {
    try {
        const { data, error } = await supabase.from(tableName).upsert([dataToSend], { onConflict: onConflictKeys, ignoreDuplicates: false}).select().single()
        if (error) console.log(`Erro: ${error.message}`)
        else return data
    }catch (error){
        console.log(`${error_message} ${error.message}`)
    }
}


// Select data from tables
export async function SelectOnTableWhere (tableName = '', select = '', eqColumn = '', eqValue = '', single = true) {
    try {
        const { data, error } = single && await supabase.from(tableName).select(select).eq(eqColumn, eqValue).single()
        || await supabase.from(tableName).select(select).eq(eqColumn, eqValue)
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

//Remove if condition
export async function  RemoveFromTableWhere (tableName = '', eqColumn = '', eqValue = '') {
    try {
        const {error} = await supabase.from(tableName).delete().eq(eqColumn, eqValue)
    }catch (error){
        console.log(`Erro: ${error.message}`)
        return null
    }
}