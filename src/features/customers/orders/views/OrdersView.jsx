import { StorePageLayout } from '../../../../shared/layout/StorePageLayout'
import { OrderCardView } from './components/OrderCardView'
import { useOrdersViewModel } from '../viewmodels/useOrdersViewModel'
import styles from './OrdersView.module.css'

export function OrdersView() {
  const vm = useOrdersViewModel()
  return <StorePageLayout><main className={styles.page}>
    <h1>Meus pedidos</h1>
    {vm.isLoading && <p role="status">Carregando seus pedidos…</p>}
    {vm.error && <div role="alert"><p>{vm.error.message}</p><button type="button" onClick={vm.retry}>Tentar novamente</button></div>}
    {!vm.isLoading && !vm.error && vm.orders.length === 0 && <p>Você ainda não possui pedidos.</p>}
    <div className={styles.list}>{vm.orders.map(order => <OrderCardView key={order.order_nsu} order={order} canceling={vm.cancelingOrder === order.order_nsu} onCancel={vm.cancelOrder} />)}</div>
  </main></StorePageLayout>
}
