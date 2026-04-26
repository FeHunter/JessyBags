import { useState } from 'react'
import style from './AvatarWindow.module.css'

export function AvatarWindow ({ children }) {

    const [open, setOpen] = useState(true)

    return (
        <section className={`${style.container} ${open ? style.open : style.close}`} >
            <button className={style.closeBtn} onClick={()=>{ setOpen(!open) }} > <i class="fa-solid fa-sort-down"></i> </button>
            <div className={style.content} >
                {children}
            </div>
        </section>
    )
}