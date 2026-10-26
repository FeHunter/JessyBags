import { useEffect, useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { uselookSugestContenxt } from '../../../../contexts/LookSugestContext'
import { productRepository } from '../data/ProductRepository'
import { getDisplayedPrice, getLookImage, getProductImages } from '../model/productViewData'
import { SupabaseGetImage } from '../../../../services/supabase/supabaseGetImage'

export function useProductViewModel(id) {
  const { setSugestion } = uselookSugestContenxt()
  const query = useQuery({
    queryKey: ['product', 'detail', id],
    queryFn: () => productRepository.getById(id),
    enabled: Boolean(id),
    staleTime: 60_000,
  })
  const product = query.data
  const images = useMemo(() => getProductImages(product), [product])
  const imageUrls = useMemo(() => images.map(SupabaseGetImage), [images])

  useEffect(() => {
    if (!product) return
    const looks = product.similar_to_look || []
    if (!looks.length) {
      setSugestion(null)
      return
    }
    const preparedLooks = looks.map(look => ({ ...look, img: getLookImage(product, look.look_id) }))
    setSugestion({ main_item: { ...product, price: getDisplayedPrice(product) }, looks: preparedLooks })
  }, [product, setSugestion])

  return {
    product,
    images,
    imageUrls,
    isLoading: query.isLoading,
    error: query.error,
    notFound: !query.isLoading && !query.error && !product,
  }
}
