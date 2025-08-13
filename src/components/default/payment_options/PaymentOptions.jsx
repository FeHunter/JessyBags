import { useState } from 'react'
import { ConverterParaReal } from '../../../utils/utils'
import style from './PaymentOptions.module.css'

export function PaymentOptions ({price, customStyle}){

    const [expand, setExpand] = useState(false)

    return (
        <span className={customStyle && customStyle || style.paymentOptions}>
            <span onMouseEnter={()=>{ setExpand(true) }} onMouseLeave={()=>{ setExpand(false) }}>
                <span> <i class="fa-solid fa-credit-card"></i> </span>
                3x de
                <span className={style.price}> {ConverterParaReal(parseFloat(price) / 3)} </span>
            </span>
            {expand && 
                <div className={style.expandInstallments}>
                    <p>1x de {ConverterParaReal(parseFloat(price))}</p>
                    <p>2x de {ConverterParaReal(parseFloat(price) / 2)}</p>
                    <p>3x de {ConverterParaReal(parseFloat(price) / 3)}</p>
                    <p>4x de {ConverterParaReal(parseFloat(price) / 4)}</p>
                </div>
            } 
        </span>
    )
}