import { useEffect, useState } from 'react'
import style from './Selector.module.css'

export function Selector ({options, getSelection, expand, customStyle}) {
    /*
        options must by a array with a objet within
        txt -> text to show
        value -> value to return

        options[0].value -> return the value of the array obj index 0
    */

    const [textSelected, setTextSelected] = useState('')
    const [valueSelected, setvalueSelected] = useState(0)
    const [optionSelected, setOptionSelected] = useState(null)
    const [expandOptions, setExpandOptions] = useState(expand && expand || false)

    // update first values
    useEffect(()=>{
        if (options.length > 0){
            if (textSelected === '') setTextSelected(options[0].text)
            if (valueSelected === 0) setvalueSelected(parseFloat(options[0].value))
        }
    }, [options])

    // Return selected value
    useEffect(()=>{
        if (optionSelected !== null) getSelection(optionSelected)
    }, [optionSelected])

    return (
        <section className={`${style.container} ${customStyle}`}>
            <div className={style.currentSelection} onClick={()=>{ setExpandOptions(!expandOptions) }}>
                <p className={style.selectedTxt}> <i class="fa-solid fa-truck-fast"></i> {textSelected} </p>
                {expandOptions
                    && <span> <i class="fa-solid fa-angle-up"></i> </span>
                    || <span> <i class="fa-solid fa-angle-down"></i> </span>
                }
            </div>
            {expandOptions && 
                 <div className={style.optionSelectorContainer}>
                    {options && options.map((op, i) => {
                        return op.value > 0 && (
                            <button key={`option_${i}`}
                                className={style.optionSelect} 
                                onClick={()=>{
                                    setTextSelected(op.text)
                                    setvalueSelected(op.value)
                                    setOptionSelected(op)
                                    setExpandOptions(false)
                                }}
                            >
                                <i class="fa-solid fa-truck-ramp-box"></i> <p className={style.optionSelectText}>{op.text}</p>
                            </button>
                        )
                    })}
                </div>
            }
        </section>
    )
}