import { useEffect, useState } from 'react'
import { QtdControl } from '../../default/qtd_control/QtdControl'
import style from './CardItem.module.css'
import { ConverterParaReal } from '../../../utils/utils'

export function CardItem ({item, getItem, itemRemove}){

    const [total, setTotal] = useState(0)

    const getAmt = (amt) => {
        setTotal(amt * parseFloat(item?.price))
        // getItem({...item, amount: amt})
    }

    const removeItem = () =>{
        itemRemove(item)
    }

    return (
        <div className={style.card}>
            <div className={style.cardImageArea}>
                <img className={style.cardImage} src={item.img} alt="" />
            </div>
            <div className={style.cardInfoArea}>
                <p className={style.productName}>{item?.name}</p>
                <p className={style.productPrice}>{ConverterParaReal(item?.price)}</p>
            </div>
            <div className={style.cardRemoveArea}>
                <span className={style.removeButton} onClick={removeItem}>
                    <i class="fa-solid fa-trash"></i>
                </span>
            </div>
            <div className={style.cardAmountArea}>
                <QtdControl startValue={item?.amount} getAmt={getAmt} />
            </div>
            <div className={style.cardTotalArea}>
                <p>Total</p>
                <p className={style.totalPrice}>{ConverterParaReal(total)}</p>
            </div>
        </div>
    )
}