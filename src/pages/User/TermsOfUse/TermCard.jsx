import { useState } from 'react'
import style from './TermCard.module.css'

export function TermCard ({ term, count }) {

    return (
        <div className={style.termCard} >
            <button className={style.termCardTitle} >
                {count}° _ {`${term.title}`.toUpperCase()}
            </button>
            <p className={style.termCardText} style={{ whiteSpace: 'pre-line' }} > {term.text} </p>
        </div>
    )
}