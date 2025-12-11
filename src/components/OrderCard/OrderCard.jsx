import { ButtonToConfirm } from '../Buttons/Buttons'
import style from './OrderCard.module.css'

export function OrderCard ({order}) {
    return (
        <div className={style.container}>
            <div className={style.content}>
                {/* <h2>Nome do produto</h2> */}
                <p className={style.text}>{order.order_number}</p>
                <p className={style.text}>Status do pedido: <span className={style.shipingStatusTxt}>{order.status}</span></p>
            </div>
            <div className={style.buttons}>
                {order.status != "entregue" && <button className={style.sendMsgBtn}>Envie uma mensagem</button>}
                {order.status == "entregue" && <button className={style.sendMsgBtn}>Avaliação</button>}
            </div>
        </div>
    )
}