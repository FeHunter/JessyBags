import { useState } from 'react'
import { ConverterParaReal, GetCharOfString } from '../../utils/utils'
import { ButtonToConfirm } from '../Buttons/Buttons'
import style from './OrderCard.module.css'

export function OrderCard ({order}) {

    const GetTotalPrice = () => {
        let count = 0
        for (const item of order.itens){
            count += item.price
        }
        return count
    }
    function centsToBRL(cents) {
        return (cents / 100).toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        })
    }


    return (
        <div className={style.container}>
            <div className={style.content}>
                <p className={style.text}>Pedido: <span className={style.shipingStatusTxt}>{order.order_nsu}</span></p>
                <p className={style.text}>Status do envio: <span className={style.shipingStatusTxt}>{order.shipping_status}</span></p>
                <div className={style.itensList}>
                    {order.itens && order.itens.map((item, i) => {
                        return <p>{GetCharOfString(item.name, 20)} {ConverterParaReal(item.price)}</p>
                    })}
                    <p>Total do pedido: {centsToBRL(order.total_price)}</p>
                    </div>
            </div>
            <div className={style.buttons}>
                {order.status != "entregue" && <button className={style.sendMsgBtn}>Envie uma mensagem</button>}
                {order.status == "entregue" && <button className={style.sendMsgBtn}>Avaliação</button>}
            </div>
        </div>
    )
}