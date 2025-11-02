import { useEffect, useState } from 'react'
import { QtdControl } from '../../default/qtd_control/QtdControl'
import style from './CardItem.module.css'
import { ConverterParaReal } from '../../../utils/utils'

export function CardItem ({item, onClick, itemRemove}){

    const removeItem = () =>{
        itemRemove(item)
    }

    return (
        <div className={style.card}>
            <div className={style.cardImageArea} onClick={onClick}>
                <img src={item.cover_img} alt={`${item.name}_cover_image`} />
            </div>
            <div className={style.cardInfoArea} onClick={onClick} >
                <p className={style.productName}>{item.name}</p>
                <p className={style.productPrice}>{ConverterParaReal(item.price)}</p>
            </div>
            <div className={style.cardRemoveArea}>
                <span className={style.removeButton} onClick={removeItem}>
                    <i class="fa-solid fa-trash"></i>
                </span>
            </div>
        </div>
    )
}