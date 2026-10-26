import { CalculateDiscountWithSalesTags } from '../../../../utils/utils'

export function calculateCartTotals(items = [], shippingOption = null) {
  const subtotal = items.reduce((sum, item) => {
    const { price_discount } = CalculateDiscountWithSalesTags(item.product?.sales_tags, item.product?.price)
    const unitPrice = Number(price_discount || item.product?.price || 0)
    return sum + unitPrice * Number(item.quantity || 0)
  }, 0)
  const shipping = Number(shippingOption?.value || 0)
  return { subtotal, shipping, total: subtotal + shipping }
}

export function hasAvailableCartStock(items = []) {
  return items.length > 0 && items.every(item => item.product?.status === 'disponivel' && Number(item.product?.stock) >= Number(item.quantity))
}
