import { fetchResource } from '../../../../shared/lib/readDbClient'

export const termsRepository = {
  getStoreConfig: () => fetchResource('home_config', {}),
  getTerms: () => fetchResource('get_terms_of_use'),
}
