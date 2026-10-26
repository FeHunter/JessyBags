import { useEffect, useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useParams } from 'react-router-dom'
import { catalogRepository } from '../data/CatalogRepository'
import { filterProducts, parseCatalogRouteTerm } from '../model/filterProducts'

export function useCatalogViewModel() {
  const { search = '' } = useParams()
  const routeTerm = useMemo(() => parseCatalogRouteTerm(search), [search])
  const [searchTerm, setSearchTerm] = useState(routeTerm.term)
  const [sortBy, setSortBy] = useState('default')
  const productsQuery = useQuery({ queryKey: ['catalog', 'products'], queryFn: catalogRepository.getProducts, staleTime: 60_000 })
  const tagsQuery = useQuery({ queryKey: ['catalog', 'sales-tags'], queryFn: catalogRepository.getActiveSalesTags, staleTime: 60_000 })
  const products = useMemo(() => filterProducts(productsQuery.data, searchTerm, sortBy), [productsQuery.data, searchTerm, sortBy])

  useEffect(() => {
    setSearchTerm(routeTerm.term)
  }, [routeTerm.term])

  return {
    products,
    salesTags: tagsQuery.data || [],
    searchTerm,
    sortBy,
    isLoading: productsQuery.isLoading,
    error: productsQuery.error || tagsQuery.error,
    setSearchTerm,
    setSortBy,
  }
}
