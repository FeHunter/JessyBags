import { useQuery } from '@tanstack/react-query'
import { aboutRepository } from '../data/AboutRepository'

export function useAboutViewModel() {
  const query = useQuery({ queryKey: ['content', 'about-posts'], queryFn: aboutRepository.getPosts, staleTime: 300_000 })
  return { posts: query.data || [], isLoading: query.isLoading, error: query.error }
}
