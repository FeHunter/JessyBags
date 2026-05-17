import { useEffect, useState } from 'react'
import style from './CardItem.module.css'
import { CalculateDiscountWithSalesTags, ConverterParaReal } from '../../../utils/utils'

export function CardItem ({item, onClick, readQtd, itemRemove}){

    const { total_off, discount, price_discount } = CalculateDiscountWithSalesTags(item?.sales_tags, item.price)
    const [qtd, setQtd] = useState(item && item.quantity || 1)

    useEffect(()=>{
        readQtd(qtd)
    }, [qtd])

    const removeItem = () =>{
        itemRemove(item)
    }

    return (
        <div className={style.card}>
            {( (parseInt(item.stock) < 1) || item.status !== "disponivel" ) &&
                <div className={style.statusWarning} onClick={removeItem} >
                    <p>Produto indisponível</p>
                    <p>Clique para remover</p>
                </div>
            }
            <div className={style.cardImageArea} onClick={onClick}>
                <img src={item.cover_img} alt={`${item.name}_cover_image`} />
            </div>
            <div className={style.cardInfoArea} onClick={onClick} >
                <p className={style.productName}>
                    {item.name}
                    &nbsp; { discount !== 0 && <span className={style.offSaleTag} > {total_off}% OFF </span> }
                </p>
                <p className={style.productPrice}>
                    {/* Show old price before discount */}
                    { price_discount !== 0 && <span style={{ textDecoration: 'line-through'  }} > {ConverterParaReal(item.price)} </span> }
                    &nbsp;
                    {ConverterParaReal( price_discount || item.price )}
                </p>
            </div>
            <div className={style.buttonsArea}>
                <span className={style.removeButton} onClick={removeItem}>
                    <i class="fa-solid fa-trash"></i>
                </span>
                <div className={style.quantityContainer} >
                    <button className={style.qtdControlBtn} onClick={()=>{
                        if (qtd > 1) setQtd((prev) => (prev -= 1))
                    }}>
                        <i class="fa-solid fa-circle-minus"></i>
                    </button>
                    <p className={style.qtdText}> {qtd} </p>
                    <button className={style.qtdControlBtn} onClick={()=>{
                        if (qtd < parseInt(item.stock)) setQtd((prev) => (prev += 1))
                    }} >
                        <i class="fa-solid fa-circle-plus"></i>
                    </button>
                </div>
            </div>
        </div>
    )
}