import { ButtonToConfirm } from '../Buttons/Buttons'
import style from './OrderCard.module.css'

export function OrderCard () {

    
    const shipingStatus = ['Recebemos seu pedido', 'Código Rastreio: Ak3450FG434', 'Recebido']
    const currentStatus = shipingStatus[2]

    const default_img = "https://images.pexels.com/photos/28216688/pexels-photo-28216688.png"

    return (
        <div className={style.container}>
            <img className={style.img} src={default_img} alt="" />
            <div className={style.content}>
                <h2>Nome do produto</h2>
                <p className={style.text}>N° do pedido: #123456</p>
                <p className={style.text}>Status: <span className={style.shipingStatusTxt}>{currentStatus}</span></p>
            </div>
            <div className={style.buttons}>
                {currentStatus != "Recebido" && <button className={style.sendMsgBtn}>Envie uma mensagem</button>}
                {currentStatus == "Recebido" && <button className={style.sendMsgBtn}>Avaliação</button>}
            </div>
        </div>
    )
}