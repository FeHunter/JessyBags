import { fetchResource } from '../../../../shared/lib/readDbClient'

export const aboutRepository = {
  getPosts: () => fetchResource('get_about_me_posts'),
}
