import { supabase } from '../../../../shared/lib/supabaseClient'

export const adminProductRepository = {
  async getProducts() {
    const { data, error } = await supabase.from('storeTest_itens').select('*')
    if (error) throw new Error('Não foi possível carregar os produtos.', { cause: error })
    return data ?? []
  },

  async deleteProduct({ id, email }) {
    const body = new FormData()
    body.append('action', 'delete_product_id')
    body.append('email', email)
    body.append('body', JSON.stringify({ id }))
    const { data, error } = await supabase.functions.invoke('adminActions', { method: 'POST', body })
    if (error) throw new Error('Não foi possível remover o produto.', { cause: error })
    if ((data?.data ?? data) !== 'ok') throw new Error('A operação de remoção não foi confirmada pelo servidor.')
  },
}
