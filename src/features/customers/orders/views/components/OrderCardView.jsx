import { useState } from 'react'
import { getOrderPaymentLabel, isOrderCancellableWithinSevenDays } from '../../model/orderPresentation'
import styles from './OrderCardView.module.css'

const money = value => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(Number(value || 0) / 100)

export function OrderCardView({ order, canceling, onCancel }) {
  const [confirmOpen, setConfirmOpen] = useState(false)
  const paid = order.paymente_status === 'paid'
  const canCancel = paid && isOrderCancellableWithinSevenDays(order)
  return <article className={styles.card}>
    <header className={styles.header}>
      <div><time dateTime={order.created_at}>{new Date(order.created_at).toLocaleString('pt-BR')}</time><p>Pedido {order.order_nsu}</p></div>
      <strong className={paid ? styles.paid : styles.pending}>{getOrderPaymentLabel(order)}</strong>
    </header>
    <ul className={styles.products}>{(order.itens ?? []).map((item, index) => <li key={`${item.product_id ?? item.product_name}-${index}`}>
      {item.cover_img && <img src={item.cover_img} alt="" />}
      <span>{item.product_name} × {item.quantity}</span><span>{money(item.unit_price * item.quantity)}</span>
    </li>)}</ul>
    {paid && order.shipping?.tracking_url && <a href={order.shipping.tracking_url} target="_blank" rel="noreferrer">Rastrear entrega</a>}
    {paid && order.receipt_url && <a href={order.receipt_url} target="_blank" rel="noreferrer">Abrir recibo de pagamento</a>}
    <footer className={styles.actions}>
      {!paid && order.payment_url && <a className={styles.action} href={order.payment_url}>Continuar pagamento</a>}
      {!paid && <button type="button" onClick={() => setConfirmOpen(true)}>Cancelar pedido</button>}
      {canCancel && <button type="button" onClick={() => setConfirmOpen(true)}>Solicitar cancelamento da compra</button>}
    </footer>
    {confirmOpen && <div className={styles.backdrop}><section className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby={`cancel-${order.order_nsu}`}>
      <h2 id={`cancel-${order.order_nsu}`}>{paid ? 'Cancelar compra?' : 'Cancelar pedido?'}</h2>
      <p>Confirma o cancelamento do pedido {order.order_nsu}?</p>
      {paid && <p>O pedido será encaminhado para cancelamento conforme a política de devolução.</p>}
      <button type="button" disabled={canceling} onClick={() => { onCancel(order, paid); setConfirmOpen(false) }}>{canceling ? 'Enviando…' : 'Confirmar'}</button>
      <button type="button" disabled={canceling} onClick={() => setConfirmOpen(false)}>Voltar</button>
    </section></div>}
  </article>
}
