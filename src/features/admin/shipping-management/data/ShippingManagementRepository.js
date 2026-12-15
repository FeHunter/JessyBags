import { supabase } from '../../../../shared/lib/supabaseClient'
import { shippingStatuses } from '../model/shippingStatuses'

export const shippingManagementRepository = {
  async getShipments() {
    const { data, error } = await supabase.from('storetest_shipping')
      .select('*, storeTest_orders(*, storeTest_order_item(*))')
    if (error) throw new Error('Não foi possível carregar as entregas.', { cause: error })
    const shipments = data ?? []
    const userIds = [...new Set(shipments.map(row => row.storeTest_orders?.user_id).filter(Boolean))]
    if (!userIds.length) return shipments
    const { data: users, error: usersError } = await supabase.from('storeTest_user').select('user_uid, profile').in('user_uid', userIds)
    if (usersError) throw new Error('Não foi possível carregar os contatos de entrega.', { cause: usersError })
    const usersById = new Map((users ?? []).map(user => [user.user_uid, user.profile]))
    return shipments.map(row => {
      const profile = usersById.get(row.storeTest_orders?.user_id) ?? {}
      return { ...row, user: { name: profile.name, phone: profile.phone, image_url: profile.image_url } }
    })
  },

  async updateShipment({ row, values }) {
    const rank = { CREATED: 0, READY_FOR_LABEL: 1, LABEL_GENERATED: 2, SHIPPED: 3, DELIVERED: 4, CANCELED: 0 }
    const newIndex = rank[values.newStatus] ?? 0
    const shippingUpdate = {
      status: values.newStatus,
      ready_for_label: newIndex >= rank.READY_FOR_LABEL,
      label_generated: newIndex >= rank.LABEL_GENERATED,
      updated_at: new Date().toISOString(),
      estimated_delivery_date: values.estimatedDeliveryDate || null,
      tracking_code: values.trackingCode.trim() || null,
      label_url: values.labelUrl.trim() || null,
      tracking_url: values.trackUrl.trim(),
    }
    const { error: shipmentError } = await supabase.from('storetest_shipping').update(shippingUpdate).eq('id', row.id)
    if (shipmentError) throw new Error('Não foi possível salvar o status de entrega.', { cause: shipmentError })
    const { error: orderError } = await supabase.from('storeTest_orders').update({ shipping_status: shippingStatuses[values.newStatus] }).eq('id', row.order_id)
    if (orderError) throw new Error('A entrega foi atualizada, mas o status do pedido não foi sincronizado.', { cause: orderError })
  },
}
