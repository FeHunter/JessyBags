import { supabase } from "../supabase/supabaseClient"

export async function CallRPCFunction (function_name){
    const { data, error } = await supabase.rpc(function_name)
    // const { data, error } = await supabase.rpc(function_name, { limit_count: 3 })
    if (data) return data
    else return error
}