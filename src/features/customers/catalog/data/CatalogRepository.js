import { fetchResource } from '../../../../shared/lib/readDbClient'

export const catalogRepository = {
  getProducts: () => fetchResource('get_all_products_list', {}),
  getActiveSalesTags: () => fetchResource('get_all_actived_sales_tags', {}),
}
