import { QtdControl } from '../../default/qtd_control/QtdControl'
import style from './CardItem.module.css'

export function CardItem ({item}){

    const mockIMG = "https://paguemenos.vtexassets.com/arquivos/ids/824801/eco-bag-pague-menos-1-unidade-principal.jpg?v=638463928565530000"

    return (
        <div className={style.card}>
            <div className={style.cardImageArea}>
                <img className={style.cardImage} src={mockIMG} alt="" />
            </div>
            <div className={style.cardInfoArea}>
                <p className={style.productName}>Nome do item</p>
                <p className={style.productPrice}>R$124,39</p>
            </div>
            <div className={style.cardRemoveArea}>
                <span className={style.removeButton} onClick={()=>{}}>
                    <i class="fa-solid fa-trash"></i>
                </span>
            </div>
            <div className={style.cardAmountArea}>
                <QtdControl />
            </div>
            <div className={style.cardTotalArea}>
                <p>Total</p>
                <p className={style.totalPrice}>$124,39</p>
            </div>
        </div>
    )
}