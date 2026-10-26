import { fetchResource } from '../../../../shared/lib/readDbClient'

export const favoritesRepository = {
  getForUser: (userId) => fetchResource('get_favorites_products', { id: userId }),
}
