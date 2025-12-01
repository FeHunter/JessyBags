import { supabase } from "./supabaseClient"

export async function SuapbaseCallEdgeFunction (function_name, body) {
    /* Make a call to supabase Edge Functions and return the values/response */
    if (body == null || body == undefined){
      return false
    }
    try {
      const { data, error } = await supabase.functions.invoke(function_name, {
        method: 'POST',
        body: body
      })
      if (error){
        console.log(error)
        return error
      }else {
        return data
      }
    }catch (error){
      console.log(error.message)
    }
}