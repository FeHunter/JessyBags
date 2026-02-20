import { useQuery } from '@tanstack/react-query'
import { fetchResource } from './fetchResource'

export const useCachedResource = (resource) => {
  return useQuery({
    queryKey: [resource],
    queryFn: () => fetchResource(resource),
    staleTime: 1000 * 60 * (20), // change the number on () is the minutes
    refetchOnWindowFocus: false
  })
}

// export const useCachedResource = (resource, queryParams = {}) => {
//   return useQuery({
//     queryKey: [resource, queryParams],
//     queryFn: () => fetchResource(resource, queryParams),
//     staleTime: 1000 * 60 * 5,
//     refetchOnWindowFocus: false
//   })
// }