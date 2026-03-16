import { supabase } from "../supabase/supabaseClient"

export async function CallRPCFunction(function_name, params = {}) {
    const { data, error } = await supabase.rpc(function_name, params)
    if (error) return error
    return data
}