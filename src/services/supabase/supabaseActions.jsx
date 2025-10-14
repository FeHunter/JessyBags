import { supabase } from "./supabaseClient";

export async function InsertOnTable (tableName = '', dataToSend = {}, onConflictKeys = []) {
    try {
        const { data, error } = await supabase.from(tableName).upsert([dataToSend], { onConflict: onConflictKeys, ignoreDuplicates: false})
        if (error) console.log(`Erro ao salvar itens favoritos: ${error.message}`)
    }catch (error){
        console.log(error.message)
    }
}

export async function SelectOnTableWhere (tableName = '', select = '', eqColumn = '', eqValue = '') {
    try {
        const { data, error } = await supabase.from(tableName).select(select).eq(eqColumn, eqValue).single()
        // if (error) console.log(error)
        if (data) return data
        return null
    }catch (error){
        console.log(error.message)
    }
}