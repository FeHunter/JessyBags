import { useEffect, useState } from 'react'
import style from './SearchInput.module.css'

export function SearchInput ({ initialValue = '', read, onClick, placeholder }) {

    const initialParams = (initialValue !== 'none' || !initialValue) && initialValue

    const [text, setText] = useState(initialParams || '')

    useEffect(()=>{
        read(text)
    },[text])

    return (
        <div className={style.container}>
            <button className={style.iconBtn} onClick={onClick} >
                <i className="fa-solid fa-magnifying-glass"></i>
            </button>
            <input
                className={style.inputText}
                type='text' title='Barra de pesquisa' placeholder={placeholder || 'Pesquisar...'}
                value={text}
                onChange={(e)=>{ setText(e.target.value) }}
            />
        </div>
    )
}