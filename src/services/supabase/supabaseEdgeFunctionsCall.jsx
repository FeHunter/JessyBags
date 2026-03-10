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

export async function AdminCallEdgeFunctionActions (_action, _user_email, _body, _files) {
  if (!_action || !_body || !_user_email) {
    console.log('missing params')
    return false
  }

  // verify files names, must contain 'file_' int the start string | 'with the file is not found on backend, do not save the image'
  if (_files && _files.length > 0 && !_files.every(file => file.name.startsWith('file_'))) {
    console.log('File name must start with "file_"')
    return null
  }

  const formData = new FormData()

  formData.append('action', _action)
  formData.append('email', _user_email)
  formData.append('body', JSON.stringify({..._body, config_id: 1}))

  if (_files && _files?.length) {
    _files.forEach((file, index) => {
      formData.append(`file_${index}`, file)
    })
  }

  try {
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) {
      console.log('Usuário não autenticado')
      return
    }

    const SUPABASE_URL = 'https://jrxdgxvgbwkzclwryzmn.supabase.co'

    const res = await fetch(`${SUPABASE_URL}/functions/v1/adminActions`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${session.access_token}`,
      },
      body: formData
    })

    if (!res.ok) {
      const text = await res.text()
      console.log('Error to call admin action:', text)
      return null
    }

    return await res.json()

  } catch (error) {
    console.log(error.message)
  }
}
