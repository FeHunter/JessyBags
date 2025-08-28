import style from './Buttons.module.css'

export function Button ({label, width}){
    return <button className={style.defaultButton} style={{width: width}} >{label}</button>
}