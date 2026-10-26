import { useEffect, useMemo, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useLocation, useNavigate } from 'react-router-dom'
import { useCurrentUser } from '../../auth'
import { cartRepository } from '../../cart'
import { checkoutRepository } from '../../checkout'
import { homeRepository } from '../../home'
import { paths } from '../../../../app/router/paths'
import { SanitizePhoneNumber } from '../../../../utils/utils'
import { productRepository } from '../data/ProductRepository'

export function useProductActionsViewModel(product) {
  const userQuery = useCurrentUser()
  const user = userQuery.data
  const location = useLocation()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [quantity, setQuantity] = useState(1)
  const [selectedShippingOption, setSelectedShippingOption] = useState(null)
  const stateQuery = useQuery({
    queryKey: ['product', 'user-state', user?.id],
    queryFn: productRepository.getUserProductState,
    enabled: Boolean(user?.id),
  })
  const siteQuery = useQuery({ queryKey: ['content', 'home-config'], queryFn: homeRepository.getConfig, staleTime: 60_000 })
  const checkoutItems = useMemo(() => product?.id ? [{ item_id: product.id, quantity }] : [], [product?.id, quantity])
  const address = user?.profile?.address
  const shippingQuery = useQuery({
    queryKey: ['product', 'shipping', user?.id, product?.id, quantity, address?.cep],
    queryFn: () => checkoutRepository.getShippingOptions({ items: checkoutItems, cep: address.cep }),
    enabled: Boolean(product?.id && user?.id && address?.cep),
    staleTime: 60_000,
  })
  const rawShippingOptions = shippingQuery.data?.shipping?.ShippingSevicesArray ?? []
  const favoriteMutation = useMutation({
    mutationFn: () => productRepository.setFavorite({ userId: user.id, itemId: product.id, isFavorite }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['product', 'user-state', user?.id] }),
  })
  const cartMutation = useMutation({
    mutationFn: nextQuantity => cartRepository.setQuantity({ userId: user.id, itemId: product.id, quantity: nextQuantity }),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['product', 'user-state', user?.id] }),
        queryClient.invalidateQueries({ queryKey: ['cart', user?.id] }),
      ])
    },
  })
  const checkoutMutation = useMutation({ mutationFn: checkoutRepository.createCheckout })
  const shippingOptions = rawShippingOptions.map(option => ({
    carrier: `${option.Carrier} - ${option.ServiceDescription}`,
    deliveryTime: `${option.OriginalDeliveryTime} ${Number(option.OriginalDeliveryTime) === 1 ? 'Dia' : 'Dias'} Útil`,
    value: Number(option.ShippingPrice),
  }))
  const favoriteIds = new Set(stateQuery.data?.favorites ?? [])
  const cartLine = stateQuery.data?.cart?.find(line => line.item_id === product?.id)
  const isFavorite = favoriteIds.has(product?.id)
  const cartQuantity = Number(cartLine?.quantity ?? 0)
  const site = siteQuery.data
  const phone = site?.social_networks?.phone?.link ? SanitizePhoneNumber(site.social_networks.phone.link) : ''
  const extraButtons = site?.additional_buttons

  useEffect(() => {
    setSelectedShippingOption(null)
  }, [quantity, product?.id])
  useEffect(() => {
    if (!selectedShippingOption && shippingOptions.length) setSelectedShippingOption(shippingOptions[0])
  }, [shippingOptions, selectedShippingOption])

  const requireLogin = () => navigate(paths.login, { state: { from: location } })
  const startCheckout = async () => {
    if (!user) return requireLogin()
    if (!selectedShippingOption) throw new Error('Selecione uma opção de frete antes de continuar.')
    const url = await checkoutMutation.mutateAsync({ items: checkoutItems, shipping: selectedShippingOption, cep: address.cep })
    window.location.assign(url)
  }
  const contactOnWhatsApp = () => {
    if (!phone) return
    const message = `Olá, gostaria de saber mais sobre ${product?.name}.`
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }
  const openInstagram = () => {
    const handle = extraButtons?.instagram_button?.handle
    if (handle) window.open(`https://ig.me/m/${handle}`, '_blank', 'noopener,noreferrer')
  }

  return {
    user, quantity, setQuantity,
    isFavorite, cartQuantity,
    toggleFavorite: () => user ? favoriteMutation.mutate() : requireLogin(),
    toggleCart: () => user ? cartMutation.mutate(cartQuantity ? 0 : 1) : requireLogin(),
    selectedShippingOption, setSelectedShippingOption,
    shippingOptions, isShippingLoading: shippingQuery.isFetching,
    address, addressComplete: Boolean(address?.cep && user?.profile?.profile?.phone),
    siteLoading: siteQuery.isLoading,
    isSubmitting: favoriteMutation.isPending || cartMutation.isPending,
    isCheckingOut: checkoutMutation.isPending,
    error: favoriteMutation.error || cartMutation.error || checkoutMutation.error || shippingQuery.error || siteQuery.error,
    startCheckout, contactOnWhatsApp, openInstagram,
    whatsappEnabled: Boolean(user && extraButtons?.whatsapp_button?.enable && phone),
    whatsappLabel: extraButtons?.whatsapp_button?.text || 'WhatsApp',
    instagramEnabled: Boolean(extraButtons?.instagram_button?.enable && extraButtons?.instagram_button?.handle),
    instagramLabel: extraButtons?.instagram_button?.text || 'Instagram',
    goToAccount: () => navigate(paths.account),
  }
}
