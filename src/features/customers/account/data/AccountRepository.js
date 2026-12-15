import { supabase } from '../../../../shared/lib/supabaseClient'

async function invokeAccountFunction(name, body) {
  const { data, error } = await supabase.functions.invoke(name, { method: 'POST', body })
  if (error) throw new Error('Não foi possível salvar as informações. Confira os dados e tente novamente.', { cause: error })
  if (data?.error) throw new Error(data.error)
  return data
}

export const accountRepository = {
  async saveProfile({ name, phone, photo }) {
    const body = new FormData()
    body.append('name', name)
    body.append('phone', phone)
    if (photo) body.append('file', photo)
    return invokeAccountFunction('userProfileForm', body)
  },

  saveAddress: (address) => invokeAccountFunction('userAddressForm', address),

  async signOut() {
    const { error } = await supabase.auth.signOut()
    if (error) throw new Error('Não foi possível encerrar a sessão. Tente novamente.', { cause: error })
  },
}
