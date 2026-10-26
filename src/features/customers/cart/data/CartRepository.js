import { supabase } from '../../../../shared/lib/supabaseClient'

export const cartRepository = {
  async getCart(userId) {
    const { data, error } = await supabase.rpc('get_user_cart_products', { p_user_uid: userId })
    if (error) throw new Error('Não foi possível carregar seu carrinho.', { cause: error })
    return data ?? []
  },

  async setQuantity({ userId, itemId, quantity }) {
    const request = quantity <= 0
      ? supabase.from('storeTest_user_cart').delete().eq('user_uid', userId).eq('item_id', itemId)
      : supabase.from('storeTest_user_cart').upsert({ user_uid: userId, item_id: itemId, quantity }, { onConflict: 'user_uid,item_id' })
    const { error } = await request
    if (error) throw new Error('Não foi possível atualizar o carrinho.', { cause: error })
  },

}
