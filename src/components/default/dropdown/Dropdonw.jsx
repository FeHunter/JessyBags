import { useState, useEffect } from 'react'
import style from './Dropdonw.module.css'

export function Dropdonw ({icon, label, startOpen, children}){

    const [open, setOpen] = useState(startOpen && true || false)

    const iconOpen = open && <i class="fa-solid fa-minus"></i> || <i class="fa-solid fa-plus"></i>

    // Manter a posição da tela no eixo Y, sem rolar ao abrir o dropdown
    useEffect(()=>{
        fixedScroll()
    },[open])
    const fixedScroll = () => {
        const scrollTo = document.getElementById(`Dropdown_${label}`)
        const currentY = window.scrollY
        scrollTo.scrollIntoView({ behavior: 'smooth', inline: 'center' })
        window.scrollTo({ top: currentY, left: window.scrollX })
    }

    return (
        <div className={style.container} id={`Dropdown_${label}`}>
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