import { useState } from 'react'
import { ConverterParaReal, GetCharOfString } from '../../utils/utils'
import { ButtonToConfirm } from '../Buttons/Buttons'
import style from './OrderCard.module.css'

export function OrderCard ({order}) {

    const default_img = 'https://images.pexels.com/photos/28216688/pexels-photo-28216688.png'

    const p = [
        {name: 'Produto X', price: 22.93, quantity: 1},
        {name: 'Produto A', price: 22.93, quantity: 1},
        {name: 'Produto F', price: 22.93, quantity: 1},
    ]

    const productCard = (item) => {
        return (
            <div className={style.productCard}>
                <img className={style.productCardImage} src={default_img} />
                <div className={style.productCardText}>
                    <p>{item.name}</p>
                    <p>{ConverterParaReal(item.price)}</p>
                    <p>{item.quantity}</p>
                </div>
            </div>
        )
    }

    return (
        <section className={style.container}>
            {/* Header */}
            <div className={style.header}>
                <div className={style.headerText}>
                    <p>{new Date(order.created_at).toLocaleString('pt-BR', { dateStyle: 'medium', timeStyle: 'short' }) } </p>
                    <p className={style.orderNSU}>{order.order_nsu}</p>
                </div>
                {/* Cancel button */}
                {order.paymente_status !== 'processing'
                    ? <button type="button" className={style.headerButton}>Cancelar</button>
                    : <button type="button" className={style.headerButton}><i class="fa-solid fa-file-invoice-dollar"></i></button>
                }
            </div>
            {/* Body */}
            <div className={style.body}>
                <div className={style.orderInfo}>
                    <p>Pagamento: {order.paymente_status}</p>
                    <p>Entrega: {order.shipping_status}</p>
                </div>
                <div className={style.productList}>
                    {p && p.map((item, i) => {
                        return productCard(item)
                    })}
                </div>
            </div>
            {/* Footer */}
            <div className={style.footer}>
                <button type="button" className={style.button}><i class="fa-regular fa-comment-dots"></i></button>
                <button type="button" className={style.button}><i class="fa-solid fa-truck-fast"></i></button>
                <button type="button" className={style.button}><i class="fa-solid fa-star-half-stroke"></i></button>
            </div>
        </section>
    )
}