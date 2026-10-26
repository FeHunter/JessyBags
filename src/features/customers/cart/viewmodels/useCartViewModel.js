import { useEffect, useMemo, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useCurrentUser } from '../../auth'
import { cartRepository } from '../data/CartRepository'
import { calculateCartTotals, hasAvailableCartStock } from '../model/cartTotals'
import { checkoutRepository } from '../../checkout'

export function useCartViewModel() {
  const userQuery = useCurrentUser()
  const user = userQuery.data
  const queryClient = useQueryClient()
  const [selectedShippingOption, setSelectedShippingOption] = useState(null)
  const cartQuery = useQuery({
    queryKey: ['cart', user?.id],
    queryFn: () => cartRepository.getCart(user.id),
    enabled: Boolean(user?.id),
  })
  const items = cartQuery.data ?? []
  const itemSignature = items.map(item => `${item.item_id}:${item.quantity}`).join(',')
  const address = user?.profile?.address
  const shippingQuery = useQuery({
    queryKey: ['cart', 'shipping', user?.id, address?.cep, itemSignature],
    queryFn: () => checkoutRepository.getShippingOptions({ items, cep: address.cep }),
    enabled: Boolean(user?.id && address?.cep && items.length),
    staleTime: 60_000,
  })
  const shippingOptions = shippingQuery.data?.shipping?.ShippingSevicesArray ?? []
  const quantityMutation = useMutation({
    mutationFn: ({ itemId, quantity }) => cartRepository.setQuantity({ userId: user.id, itemId, quantity }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['cart', user?.id] }),
  })
  const checkoutMutation = useMutation({ mutationFn: checkoutRepository.createCheckout })

  useEffect(() => {
    setSelectedShippingOption(null)
  }, [itemSignature])

  useEffect(() => {
    if (!selectedShippingOption && shippingOptions.length) {
      const first = shippingOptions[0]
      setSelectedShippingOption({
        carrier: `${first.Carrier} - ${first.ServiceDescription}`,
        deliveryTime: `${first.OriginalDeliveryTime} ${Number(first.OriginalDeliveryTime) === 1 ? 'Dia' : 'Dias'} Útil`,
        value: Number(first.ShippingPrice),
      })
    }
  }, [shippingOptions, selectedShippingOption])

  const totals = useMemo(() => calculateCartTotals(items, selectedShippingOption), [items, selectedShippingOption])
  const startCheckout = async () => {
    if (!hasAvailableCartStock(items)) throw new Error('Há produtos indisponíveis ou sem estoque no carrinho.')
    if (!address?.cep || !selectedShippingOption) throw new Error('Complete seu endereço e selecione uma opção de frete.')
    const url = await checkoutMutation.mutateAsync({ items, shipping: selectedShippingOption, cep: address.cep })
    window.location.assign(url)
  }

  return {
    user, items, totals, selectedShippingOption, setSelectedShippingOption,
    shippingOptions, isLoading: userQuery.isLoading || cartQuery.isLoading,
    isShippingLoading: shippingQuery.isFetching, isUpdating: quantityMutation.isPending,
    isCheckingOut: checkoutMutation.isPending,
    error: userQuery.error || cartQuery.error || shippingQuery.error || quantityMutation.error || checkoutMutation.error,
    addressComplete: Boolean(address?.cep && user?.profile?.profile?.phone),
    updateQuantity: (itemId, quantity) => quantityMutation.mutate({ itemId, quantity }),
    removeItem: itemId => quantityMutation.mutate({ itemId, quantity: 0 }),
    retry: () => cartQuery.refetch(), startCheckout,
  }
}
