import { useState } from 'react'
import style from './QtdControl.module.css'

export function QtdControl (){

    const [amt, setAmt] = useState(1)

    return (
        <div className={style.container}>
            <p style={{textAlign: 'center'}}>Quant.</p>
            <div className={style.acitonContainer}>
                <span className={style.amtButton}> + </span>
                <p className={style.amt}>{amt}</p>
                <span className={style.amtButton}> - </span>
            </div>
        </div>
    )
}