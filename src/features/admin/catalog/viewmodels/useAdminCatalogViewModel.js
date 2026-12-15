import { useMemo, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useCurrentUser } from '../../../customers/auth'
import { adminProductRepository } from '../data/AdminProductRepository'

export function useAdminCatalogViewModel() {
  const [search, setSearch] = useState('')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [productToDelete, setProductToDelete] = useState(null)
  const queryClient = useQueryClient()
  const { data: user } = useCurrentUser()
  const productsQuery = useQuery({ queryKey: ['admin', 'products'], queryFn: adminProductRepository.getProducts })
  const deleteMutation = useMutation({
    mutationFn: id => adminProductRepository.deleteProduct({ id, email: user.email }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['admin', 'products'] })
      setProductToDelete(null)
    },
  })
  const products = useMemo(() => {
    const term = search.trim().toLocaleLowerCase('pt-BR')
    if (!term) return productsQuery.data ?? []
    return (productsQuery.data ?? []).filter(product => [product.name, product.description, product.category]
      .filter(Boolean).join(' ').toLocaleLowerCase('pt-BR').includes(term))
  }, [productsQuery.data, search])

  return {
    products, search, setSearch, selectedProduct, setSelectedProduct,
    productToDelete, setProductToDelete, loading: productsQuery.isLoading,
    error: productsQuery.error || deleteMutation.error,
    retry: productsQuery.refetch,
    deleteSelected: () => productToDelete && deleteMutation.mutate(productToDelete.id),
    deleting: deleteMutation.isPending,
    refresh: () => queryClient.invalidateQueries({ queryKey: ['admin', 'products'] }),
  }
}
