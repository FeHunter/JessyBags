import { ConverterParaReal } from '../../../../../../utils/utils'
import style from './OpitonCard.module.css'

export function OptionCard ({option, getOption}) {

    return (
        <div className={style.optionCard} onClick={()=>{ getOption(option) }} >
            <div className={style.opCardIcon}> <i class="fa-solid fa-truck-fast"></i> </div>
            <div className={style.opCardIconTime}> <i class="fa-solid fa-hourglass-half"></i> </div>
            <p className={style.opCardCarrie}> {option.carrier} </p>
            <p className={style.opCardDeliveryTime}> {option.deliveryTime} </p>
            <p className={style.opCardPrice}> {ConverterParaReal(option.value)} </p>
        </div>
    )
}