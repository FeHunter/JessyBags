export function isOrderCancellableWithinSevenDays(order, now = Date.now()) {
  const anchor = order.shipping?.estimated_delivery_date || order.created_at
  if (!anchor) return false
  const elapsedDays = (now - new Date(anchor).getTime()) / 86_400_000
  return elapsedDays >= 0 && elapsedDays <= 7
}

export function getOrderPaymentLabel(order) {
  return order.paymente_status === 'paid' ? 'Pagamento aprovado' : 'Pagamento pendente'
}
