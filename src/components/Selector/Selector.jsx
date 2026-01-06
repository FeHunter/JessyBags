import { useEffect, useState } from 'react'
import style from './Selector.module.css'

export function Selector ({options, getSelection}) {

    const [selected, setSelected] = useState(options[0])
    const [expandOptions, setExpandOptions] = useState(false)

    useEffect(()=>{
        getSelection(selected)
    }, [selected])

    return (
        <section className={style.container}>
            <div className={style.currentSelection} onClick={()=>{ setExpandOptions(!expandOptions) }}>
                <p> {selected} </p>
                {expandOptions
                    && <span> <i class="fa-solid fa-angle-up"></i> </span>
                    || <span> <i class="fa-solid fa-angle-down"></i> </span>
                }
            </div>
            {expandOptions && 
                 <div className={style.optionSelectorContainer}>
                    {options && options.map((op, i) => {
                        return (
                            <button key={`option_${i}`}
                                className={style.optionSelect} 
                                onClick={()=>{
                                    setSelected(op)
                                    setExpandOptions(false)
                                }}
                            >
                                {op}
                            </button>
                        )
                    })}
                </div>
            }
        </section>
    )
}