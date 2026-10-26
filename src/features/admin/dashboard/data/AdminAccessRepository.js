import { supabase } from '../../../../shared/lib/supabaseClient'

export const adminAccessRepository = {
  async verifyPermission(email) {
    const body = new FormData()
    body.append('action', 'verifypermission')
    body.append('email', email)
    body.append('body', JSON.stringify({ email, config_id: 1 }))
    const { data, error } = await supabase.functions.invoke('adminActions', { method: 'POST', body })
    if (error) throw new Error('Não foi possível validar sua permissão administrativa.', { cause: error })
    return Boolean(data?.data ?? data)
  },
}
