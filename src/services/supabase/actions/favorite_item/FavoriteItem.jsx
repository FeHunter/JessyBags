import { supabase } from "../../supabaseClient";

export async function AddProductToFavorite (tableName = '', dataToSend = {}, onConflictKeys = []) {
    console.log(dataToSend)
    console.log('dentro do favoritar')
    try {
        const { data, error } = await supabase.from(tableName).upsert([dataToSend], { onConflict: onConflictKeys, ignoreDuplicates: false})
        if (error) console.log(`Erro ao salvar itens favoritos: ${error.message}`)
    }catch (error){
        console.log(error.message)
    }
}