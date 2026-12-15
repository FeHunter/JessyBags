import { CalculateDiscountWithSalesTags } from '../../../../utils/utils'

export function getProductImages(product) {
  if (!product) return []
  const additionalImages = Array.isArray(product.images) ? product.images : []
  return [...new Set([...additionalImages, product.cover_img, product.segund_img].filter(Boolean))]
}

export function getLookImage(product, lookId) {
  return product?.look_image?.find(image => String(image?.id) === String(lookId))?.url || null
}

export function getDisplayedPrice(product) {
  if (!product) return null
  const { price_discount } = CalculateDiscountWithSalesTags(product.sales_tags, product.price)
  return price_discount || product.price
}
