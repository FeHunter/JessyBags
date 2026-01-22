import { useEffect, useState } from 'react'
import style from './QuantitySelect.module.css'

export function QuantitySelect ({item, readQtd, itemRemove}) {

    const [qtd, setQtd] = useState(1)

    useEffect(()=>{
        readQtd(qtd)
    }, [qtd])

    const removeItem = () =>{
        itemRemove(item)
    }

    return (
        <div className={style.container} >
            <button className={style.qtdControlBtn} onClick={()=>{
                if (qtd > 1) setQtd((prev) => (prev -= 1))
            }}>
                <i class="fa-solid fa-circle-minus"></i>
            </button>
            <div className={style.qtdText}> {qtd} </div>
            <button className={style.qtdControlBtn} onClick={()=>{
                if (qtd < parseInt(item.stock)) setQtd((prev) => (prev += 1))
            }} >
                <i class="fa-solid fa-circle-plus"></i>
            </button>
        </div>
    )
}

