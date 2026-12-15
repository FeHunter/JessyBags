import { Link, useSearchParams } from 'react-router-dom'
import { StorePageLayout } from '../../../../../shared/layout/StorePageLayout'
import { paths } from '../../../../../app/router/paths'
import { usePaymentConfirmationViewModel } from '../viewmodels/usePaymentConfirmationViewModel'
import styles from './PaymentConfirmationView.module.css'

export function PaymentConfirmationView() {
  const [params] = useSearchParams()
  const vm = usePaymentConfirmationViewModel(params.get('order_nsu'))
  return <StorePageLayout><main className={styles.page}>
    {vm.isLoading && <p role="status">Verificando o pagamento com segurança…</p>}
    {vm.error && <div role="alert"><p>Não foi possível verificar o pagamento.</p><button type="button" onClick={vm.retry}>Tentar novamente</button></div>}
    {!vm.isLoading && !vm.error && !vm.order && <section><h1>Pedido não localizado</h1><p>Confira seus pedidos ou entre em contato com a loja.</p></section>}
    {vm.order && vm.isPaid && <section><h1>Pagamento confirmado</h1><p>O pagamento do pedido {vm.order.order_nsu} foi confirmado pelo servidor.</p>
      {vm.order.receipt_url && <a href={vm.order.receipt_url} target="_blank" rel="noreferrer">Ver recibo</a>}
      <p>Os detalhes estão disponíveis na sua lista de pedidos.</p><Link to={paths.orders}>Minhas compras</Link>
    </section>}
    {vm.order && !vm.isPaid && <section><h1>Pagamento em processamento</h1><p>O pedido {vm.order.order_nsu} ainda não aparece como pago. Esta página será atualizada enquanto aguardamos a confirmação.</p>
      <Link to={paths.orders}>Ver meus pedidos</Link>
    </section>}
  </main></StorePageLayout>
}
