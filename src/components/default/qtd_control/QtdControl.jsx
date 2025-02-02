import { useEffect, useState } from 'react'
import style from './QtdControl.module.css'

export function QtdControl ({startValue, getAmt}){

    const [amt, setAmt] = useState(parseInt(startValue))

    useEffect(()=>{
        getAmt(parseInt(amt))
    }, [amt])

    return (
        <div className={style.container}>
            <p style={{textAlign: 'center'}}>Quant.</p>
            <div className={style.acitonContainer}>
                <span className={style.amtButton} onClick={()=>{
                    if (amt > 1) setAmt((prev) => prev -= 1)
                }}>
                    <i class="fa-solid fa-circle-minus"></i>
                </span>

                <p className={style.amt}>{amt}</p>

                <span className={style.amtButton} onClick={()=>{setAmt((prev) => prev += 1)}} >
                    <i class="fa-solid fa-circle-plus"></i>
                </span>
            </div>
        </div>
    )
}