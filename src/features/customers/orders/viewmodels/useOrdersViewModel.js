import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useCurrentUser } from '../../auth'
import { ordersRepository } from '../data/OrdersRepository'

export function useOrdersViewModel() {
  const userQuery = useCurrentUser()
  const queryClient = useQueryClient()
  const ordersQuery = useQuery({
    queryKey: ['orders', userQuery.data?.id],
    queryFn: () => ordersRepository.getOrders(userQuery.data.id),
    enabled: Boolean(userQuery.data?.id),
  })
  const cancelMutation = useMutation({
    mutationFn: ({ order, paid }) => paid ? ordersRepository.cancelPaidOrder(order) : ordersRepository.cancelPendingOrder(order),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['orders', userQuery.data?.id] }),
  })

  return {
    orders: ordersQuery.data ?? [],
    isLoading: userQuery.isLoading || ordersQuery.isLoading,
    error: userQuery.error || ordersQuery.error || cancelMutation.error,
    cancelingOrder: cancelMutation.isPending ? cancelMutation.variables?.order?.order_nsu : null,
    retry: () => ordersQuery.refetch(),
    cancelOrder: (order, paid = false) => cancelMutation.mutate({ order, paid }),
  }
}
