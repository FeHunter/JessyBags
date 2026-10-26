import { useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { paths } from '../../../../app/router/paths'
import { homeRepository } from '../data/HomeRepository'

const emptyHome = {
  main_banner: { title: '', image: null },
  services: { service1: '', service2: '', service3: '' },
  Highlights: { title: '', product1: null, product2: null, product3: null },
  small_banner: { title: '', image: null },
}

export function useHomeViewModel() {
  const navigate = useNavigate()
  const query = useQuery({ queryKey: ['content', 'home-config'], queryFn: homeRepository.getConfig, staleTime: 60_000 })
  const data = query.data
  const options = useMemo(() => {
    const home = data?.home_page || {}
    return {
      ...emptyHome,
      ...home,
      main_banner: { ...emptyHome.main_banner, ...home.main_banner },
      services: { ...emptyHome.services, ...home.services },
      Highlights: { ...emptyHome.Highlights, ...home.Highlights },
      small_banner: { ...emptyHome.small_banner, ...home.small_banner },
    }
  }, [data])

  return {
    options,
    highlights: data?.highlights_products || null,
    isLoading: query.isLoading,
    error: query.error,
    openPromotion: (tag) => navigate(paths.products.replace(':search', `promo:${encodeURIComponent(tag)}`)),
  }
}
