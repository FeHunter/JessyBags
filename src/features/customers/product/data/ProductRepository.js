import { fetchResource } from '../../../../shared/lib/readDbClient'
import { supabase } from '../../../../shared/lib/supabaseClient'

export const productRepository = {
  getById: (id) => fetchResource('get_product_full', { id }),
  async getUserProductState() {
    const { data, error } = await supabase.rpc('get_user_product_state')
    if (error) throw new Error('Não foi possível carregar seu estado neste produto.', { cause: error })
    return data
  },
  async setFavorite({ userId, itemId, isFavorite }) {
    const request = isFavorite
      ? supabase.from('storeTest_favorites').delete().eq('user_uid', userId).eq('item_id', itemId)
      : supabase.from('storeTest_favorites').upsert({ user_uid: userId, item_id: itemId }, { onConflict: 'user_uid,item_id' })
    const { error } = await request
    if (error) throw new Error('Não foi possível atualizar seus favoritos.', { cause: error })
  },
}
