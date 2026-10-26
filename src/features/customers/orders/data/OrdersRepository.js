import { supabase } from '../../../../shared/lib/supabaseClient'

export const ordersRepository = {
  async getOrders(userId) {
    const { data, error } = await supabase.from('storeTest_orders')
      .select('*, itens:storeTest_order_item(*), shipping:storetest_shipping(*)')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
    if (error) throw new Error('Não foi possível carregar seus pedidos.', { cause: error })
    return [...(data ?? [])].sort((left, right) => new Date(right.created_at) - new Date(left.created_at))
  },

  async getOrderByNsu(userId, orderNsu) {
    const { data, error } = await supabase.from('storeTest_orders')
      .select('*, itens:storeTest_order_item(*), shipping:storetest_shipping(*)')
      .eq('user_id', userId)
      .eq('order_nsu', orderNsu)
      .maybeSingle()
    if (error) throw new Error('Não foi possível validar este pedido.', { cause: error })
    return data ?? null
  },

  async cancelPendingOrder(order) {
    const { data, error } = await supabase.functions.invoke('deleteOrde', {
      method: 'POST',
      body: {
        order_nsu: order.order_nsu,
        products: (order.itens ?? []).map(item => ({ item_id: item.product_id, quantity: item.quantity })),
      },
    })
    if (error) throw new Error('Não foi possível cancelar o pedido.', { cause: error })
    if (data?.error) throw new Error(data.error)
  },

  async cancelPaidOrder(order) {
    const { data, error } = await supabase.functions.invoke('cancelPaidOrder', {
      method: 'POST',
      body: { order_nsu: order.order_nsu },
    })
    if (error) throw new Error('Não foi possível solicitar o cancelamento da compra.', { cause: error })
    if (data?.error) throw new Error(data.error)
  },
}
