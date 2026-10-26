import { fetchResource } from '../../../../shared/lib/readDbClient'

export const homeRepository = {
  getConfig: () => fetchResource('home_config', {}),
}
