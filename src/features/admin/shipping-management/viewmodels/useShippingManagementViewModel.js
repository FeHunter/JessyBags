import { useMemo, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { shippingManagementRepository } from '../data/ShippingManagementRepository'

export function useShippingManagementViewModel() {
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [selectedShipment, setSelectedShipment] = useState(null)
  const queryClient = useQueryClient()
  const shipmentsQuery = useQuery({ queryKey: ['admin', 'shipping'], queryFn: shippingManagementRepository.getShipments })
  const updateMutation = useMutation({
    mutationFn: values => shippingManagementRepository.updateShipment({ row: selectedShipment, values }),
    onSuccess: () => {
      setSelectedShipment(null)
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: ['admin', 'shipping'] }),
  })
  const shipments = shipmentsQuery.data ?? []
  const counts = useMemo(() => ({
    all: shipments.length,
    paid: shipments.filter(row => row.storeTest_orders?.paymente_status === 'paid').length,
    pending_ship: shipments.filter(row => row.storeTest_orders?.paymente_status === 'paid' && row.status !== 'DELIVERED').length,
    delivered: shipments.filter(row => row.status === 'DELIVERED').length,
    canceled: shipments.filter(row => row.status === 'CANCELED').length,
  }), [shipments])
  const filtered = useMemo(() => shipments.filter(row => {
    const order = row.storeTest_orders ?? {}
    const term = search.trim().toLocaleLowerCase('pt-BR')
    if (term && !String(row.order_nsu ?? '').toLocaleLowerCase('pt-BR').includes(term) && !String(row.user?.name ?? '').toLocaleLowerCase('pt-BR').includes(term)) return false
    if (filter === 'paid') return order.paymente_status === 'paid'
    if (filter === 'pending_ship') return order.paymente_status === 'paid' && row.status !== 'DELIVERED'
    if (filter === 'delivered') return row.status === 'DELIVERED'
    if (filter === 'canceled') return row.status === 'CANCELED'
    return true
  }), [shipments, filter, search])
  return {
    shipments: filtered, counts, filter, setFilter, search, setSearch,
    selectedShipment, setSelectedShipment,
    loading: shipmentsQuery.isLoading, error: shipmentsQuery.error || updateMutation.error,
    updatingId: updateMutation.isPending ? selectedShipment?.id : null,
    retry: () => shipmentsQuery.refetch(),
    confirmUpdate: values => updateMutation.mutate(values),
  }
}
