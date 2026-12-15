import { supabase } from '../../../../shared/lib/supabaseClient'

export const checkoutRepository = {
  async getShippingOptions({ items, cep }) {
    const order_products = items.map(item => ({ id: item.item_id, quantity: item.quantity }))
    const { data, error } = await supabase.functions.invoke('calculateShippingFee', {
      method: 'POST',
      body: { order_products, cep, option: 'frenet' },
    })
    if (error) throw new Error('Não foi possível calcular o frete.', { cause: error })
    if (data?.error) throw new Error(data.error)
    return data
  },

  async createCheckout({ items, shipping, cep }) {
    const order_products = items.map(item => ({ id: item.item_id, quantity: item.quantity }))
    const { data, error } = await supabase.functions.invoke('infinitePayCheckOut', {
      method: 'POST',
      body: { order_products, shipping, cep },
    })
    if (error) throw new Error('Não foi possível iniciar o checkout.', { cause: error })
    const checkoutUrl = data?.checkOutURL?.url
    if (!checkoutUrl) throw new Error('O servidor não retornou o endereço do checkout.')
    return checkoutUrl
  },
}
