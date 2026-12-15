import { useQuery } from '@tanstack/react-query'
import { termsRepository } from '../data/TermsRepository'

export function useTermsViewModel() {
  const config = useQuery({ queryKey: ['content', 'home-config'], queryFn: termsRepository.getStoreConfig, staleTime: 60_000 })
  const terms = useQuery({ queryKey: ['content', 'terms'], queryFn: termsRepository.getTerms, staleTime: 300_000 })
  return {
    siteName: config.data?.site_name,
    terms: terms.data || [],
    isLoading: config.isLoading || terms.isLoading,
    error: config.error || terms.error,
  }
}
