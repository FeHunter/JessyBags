import { useQuery } from '@tanstack/react-query'
import { useCurrentUser } from '../../../auth'
import { paymentConfirmationRepository } from '../data/PaymentConfirmationRepository'

export function usePaymentConfirmationViewModel(orderNsu) {
  const userQuery = useCurrentUser()
  const orderQuery = useQuery({
    queryKey: ['checkout', 'confirmation', userQuery.data?.id, orderNsu],
    queryFn: () => paymentConfirmationRepository.getOrderStatus(userQuery.data.id, orderNsu),
    enabled: Boolean(userQuery.data?.id && orderNsu),
    refetchInterval: query => query.state.data?.paymente_status === 'paid' ? false : 10_000,
  })
  const order = orderQuery.data
  return {
    isLoading: userQuery.isLoading || orderQuery.isLoading,
    error: userQuery.error || orderQuery.error,
    order,
    isPaid: order?.paymente_status === 'paid',
    retry: () => orderQuery.refetch(),
  }
}
