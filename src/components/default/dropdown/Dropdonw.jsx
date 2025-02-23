import { useState } from 'react'
import style from './Dropdonw.module.css'

export function Dropdonw ({icon, label, children}){

    const [open, setOpen] = useState(false)

    const iconOpen = open && <i class="fa-solid fa-plus"></i> || <i class="fa-solid fa-minus"></i>

    return (
        <div className={style.container}>
            <div className={style.header} onClick={()=>{setOpen(!open)}}>
                <div className={style.title}>
                    <span>{icon}</span>
                    <p className={style.label}>{label}</p>
                </div>
                <span className={style.iconOpenStatus}> {iconOpen} </span>
            </div>
            {
                <div className={`${style.childrenContainer} ${open && style.animationOn || style.animationOff}`}>
                    {open && children}
                </div>
            }
        </div>
    )
}