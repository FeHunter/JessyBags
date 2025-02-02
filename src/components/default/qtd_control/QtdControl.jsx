import { useState } from 'react'
import style from './QtdControl.module.css'

export function QtdControl (){

    const [amt, setAmt] = useState(1)

    return (
        <div className={style.container}>
            <p style={{textAlign: 'center'}}>Quant.</p>
            {/* <div className={style.amountController}>
                <i class="fa-solid fa-circle-minus" onClick={removeAmount}></i>
                <p className={style.amountText}>{amount}</p>
                <i class="fa-solid fa-circle-plus" onClick={addAmount}></i>
            </div> */}
            <div className={style.acitonContainer}>
                <span className={style.amtButton}> <i class="fa-solid fa-circle-minus"></i> </span>
                <p className={style.amt}>{amt}</p>
                <span className={style.amtButton}> <i class="fa-solid fa-circle-plus"></i> </span>
            </div>
        </div>
    )
}