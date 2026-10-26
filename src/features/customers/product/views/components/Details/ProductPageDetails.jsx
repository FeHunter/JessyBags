import { CalculateDiscountWithSalesTags, ConverterParaReal } from '../../../../../../utils/utils'
import { useProductActionsViewModel } from '../../../viewmodels/useProductActionsViewModel'
import styles from './ProductPageDetails.module.css'

export function ProductPageDetails({ item }) {
  const vm = useProductActionsViewModel(item)
  const { total_off, price_discount } = CalculateDiscountWithSalesTags(item?.sales_tags, item?.price)
  const attributes = item?.attributes?.[0] ?? {}
  const available = item?.status === 'disponivel' && Number(item?.stock) > 0

  return <section className={styles.details}>
    <h1 className={styles.title}>{item?.name}</h1>
    <div className={styles.priceDetails}>
      <p className={styles.price}>{Number(price_discount) > 0 && <del>{ConverterParaReal(item?.price)}</del>} {ConverterParaReal(price_discount || item?.price)}</p>
      {(item?.sales_tags ?? []).map((sale, index) => <p className={styles.promo_tag} key={`${sale.tag_name}-${index}`}>{sale.tag_name}, {sale.sales_off}% OFF</p>)}
      <p className={styles.installments}>Parcelamento disponível no checkout</p>
    </div>
    {attributes.colors?.length > 0 && <div className={styles.optionContainer}><p className={styles.optionContainerText}>Cores</p><div className={styles.colorsContainer}>{attributes.colors.map(color => <span key={color.color_name} title={color.color_name} className={styles.colorBox} style={{ backgroundColor: color.color }} />)}</div></div>}
    {attributes.size?.length > 0 && <div className={styles.optionContainer}><p className={styles.optionContainerText}>Tamanhos</p><div className={styles.colorsContainer}>{attributes.size.map(size => <span key={size} className={styles.sizeBox}>{size}</span>)}</div></div>}
    {!available ? <p className={styles.outStock}>Produto indisponível ou sem estoque.</p> : <>
      <div className={styles.buttonsContainer}>
        <label htmlFor="product-quantity">Quantidade</label>
        <input id="product-quantity" type="number" min="1" max={item.stock} value={vm.quantity} onChange={event => vm.setQuantity(Math.max(1, Math.min(Number(item.stock), Number(event.target.value) || 1)))} />
        <button type="button" className={styles.favoriteBtn} disabled={vm.isSubmitting} onClick={vm.toggleFavorite}>{vm.isFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}</button>
        <button type="button" className={styles.favoriteBtn} disabled={vm.isSubmitting} onClick={vm.toggleCart}>{vm.cartQuantity ? 'Remover do carrinho' : 'Adicionar ao carrinho'}</button>
        <button type="button" className={styles.buyBtn} disabled={vm.isCheckingOut || vm.isShippingLoading || !vm.selectedShippingOption} onClick={() => vm.startCheckout().catch(() => {})}>{vm.isCheckingOut ? 'Preparando checkout…' : 'Comprar'}</button>
      </div>
      {vm.addressComplete ? <div className={styles.shipping}>
        <label htmlFor="product-shipping-option">Opção de frete</label>
        {vm.isShippingLoading && <p role="status">Calculando opções de frete…</p>}
        {!vm.isShippingLoading && vm.shippingOptions.length > 0 && <select id="product-shipping-option" value={vm.selectedShippingOption?.carrier ?? ''} onChange={event => vm.setSelectedShippingOption(vm.shippingOptions.find(option => option.carrier === event.target.value))}>
          {vm.shippingOptions.map(option => <option key={option.carrier} value={option.carrier}>{option.carrier} · {option.deliveryTime} · {ConverterParaReal(option.value)}</option>)}
        </select>}
        {!vm.isShippingLoading && vm.shippingOptions.length === 0 && !vm.error && <p>Não encontramos opções de frete.</p>}
      </div> : <button type="button" className={styles.shippingAddressBtn} onClick={vm.goToAccount}>Complete telefone e endereço para calcular o frete</button>}
      {vm.whatsappEnabled && <button type="button" className={styles.additionalBtn} onClick={vm.contactOnWhatsApp}>{vm.whatsappLabel}</button>}
      {vm.instagramEnabled && <button type="button" className={styles.additionalBtn} onClick={vm.openInstagram}>{vm.instagramLabel}</button>}
    </>}
    {vm.error && <p role="alert">{vm.error.message}</p>}
  </section>
}
