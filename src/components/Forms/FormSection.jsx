import { useState } from 'react'
import style from './FormSection.module.css'

export function FormSection ({label = '', icon, children, startHidden = false}) {
    
    const [expand, setExpand] = useState( startHidden ? false : true)
    
    return (
        <section className={style.container}>
            <div className={style.label} onClick={()=>{ setExpand(!expand) }} >
                <span className={style.expandIcon} >
                    { expand ?
                        <p> <i class="fa-solid fa-caret-up"></i> Recolher </p>
                        :
                        <p> <i class="fa-solid fa-caret-down"></i> Expandir </p>
                    }
                </span>
                <p className={style.labelText} >
                    <span className={style.icon}>{icon || ''}</span>
                    {`${label || 'Defina um nome para o label'}`.toUpperCase()}
                </p>
            </div>
            <span style={{ display: expand ? 'block' : 'none', width: '100%', height: '100%', padding: '1%' }} > {children} </span>
        </section>
    )
}