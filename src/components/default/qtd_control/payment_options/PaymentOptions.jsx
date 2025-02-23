import { ConverterParaReal } from '../../../../utils/utils'
import style from './PaymentOptions.module.css'

export function PaymentOptions ({price, customStyle}){
    return (
        <span className={customStyle && customStyle || style.paymentOptions}>
            <span>
                <i class="fa-solid fa-credit-card"></i> </span>
                3x de
                <span className={style.price}> {ConverterParaReal(parseFloat(price) / 3)} </span>
        </span>
    )
}