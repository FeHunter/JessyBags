import { useQuery } from '@tanstack/react-query'
import { authSessionRepository } from '../data/AuthSessionRepository'

export function useCurrentUser() {
  return useQuery({
    queryKey: ['user'],
    queryFn: authSessionRepository.getCurrentUser,
    staleTime: Infinity,
    gcTime: 60 * 60 * 1000,
    refetchOnWindowFocus: false,
  })
}
