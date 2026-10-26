import { Link } from 'react-router-dom'
import { StorePageLayout } from '../../../../shared/layout/StorePageLayout'
import { paths } from '../../../../app/router/paths'
import { CalculateDiscountWithSalesTags } from '../../../../utils/utils'
import { useCartViewModel } from '../viewmodels/useCartViewModel'
import styles from './CartView.module.css'

const money = value => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(Number(value || 0))

export function CartView() {
  const cart = useCartViewModel()
  return <StorePageLayout><main className={styles.page}>
    <h1>Meu carrinho</h1>
    {cart.isLoading && <p role="status">Carregando carrinho…</p>}
    {cart.error && <div role="alert"><p>{cart.error.message}</p><button type="button" onClick={cart.retry}>Tentar novamente</button></div>}
    {!cart.isLoading && !cart.error && !cart.items.length && <p>Seu carrinho está vazio.</p>}
    {!!cart.items.length && <div className={styles.layout}>
      <section className={styles.items} aria-label="Produtos no carrinho">
        {cart.items.map(line => {
          const product = line.product
          const price = CalculateDiscountWithSalesTags(product?.sales_tags, product?.price).price_discount || product?.price
          const unavailable = product?.status !== 'disponivel' || Number(product?.stock) < Number(line.quantity)
          return <article className={styles.item} key={line.item_id}>
            {product?.cover_img && <img src={product.cover_img} alt={`Imagem de ${product.name}`} />}
            <div className={styles.itemInfo}><Link to={`/ProductPage/${line.item_id}`}>{product?.name}</Link><p>{money(price)} por unidade</p>
              {unavailable && <p role="alert">Estoque indisponível para a quantidade selecionada.</p>}
              <div className={styles.quantity} aria-label={`Quantidade de ${product?.name}`}>
                <button type="button" aria-label="Diminuir quantidade" disabled={cart.isUpdating || Number(line.quantity) <= 1} onClick={() => cart.updateQuantity(line.item_id, Number(line.quantity) - 1)}>−</button>
                <span aria-live="polite">{line.quantity}</span>
                <button type="button" aria-label="Aumentar quantidade" disabled={cart.isUpdating || Number(line.quantity) >= Number(product?.stock)} onClick={() => cart.updateQuantity(line.item_id, Number(line.quantity) + 1)}>+</button>
              </div>
            </div>
            <button type="button" onClick={() => cart.removeItem(line.item_id)} disabled={cart.isUpdating}>Remover</button>
          </article>
        })}
      </section>
      <aside className={styles.summary}>
        <h2>Resumo do pedido</h2><p>Produtos <span>{money(cart.totals.subtotal)}</span></p>
        <div className={styles.shipping}><label htmlFor="shipping-option">Frete</label>
          {!cart.addressComplete && <p>Complete telefone e endereço na sua conta para calcular o frete.</p>}
          {cart.isShippingLoading && <p role="status">Calculando frete…</p>}
          {cart.shippingOptions.length > 0 && <select id="shipping-option" value={cart.selectedShippingOption?.carrier ?? ''} onChange={event => {
            const option = cart.shippingOptions.find(item => `${item.Carrier} - ${item.ServiceDescription}` === event.target.value)
            if (option) cart.setSelectedShippingOption({ carrier: `${option.Carrier} - ${option.ServiceDescription}`, deliveryTime: `${option.OriginalDeliveryTime} dias úteis`, value: Number(option.ShippingPrice) })
          }}>
            {cart.shippingOptions.map(option => <option key={`${option.Carrier}-${option.ServiceDescription}`} value={`${option.Carrier} - ${option.ServiceDescription}`}>{option.Carrier} · {option.ServiceDescription} · {money(option.ShippingPrice)}</option>)}
          </select>}
          {!cart.isShippingLoading && cart.addressComplete && cart.items.length > 0 && !cart.shippingOptions.length && !cart.error && <p>Não há opções de frete disponíveis.</p>}
        </div>
        <p className={styles.total}>Total <strong>{money(cart.totals.total)}</strong></p>
        {!cart.addressComplete && <Link to={paths.account}>Completar dados da conta</Link>}
        <button type="button" onClick={() => cart.startCheckout().catch(() => {})} disabled={cart.isCheckingOut || !cart.addressComplete || !cart.selectedShippingOption}>{cart.isCheckingOut ? 'Preparando checkout…' : 'Ir para checkout'}</button>
      </aside>
    </div>}
  </main></StorePageLayout>
}
