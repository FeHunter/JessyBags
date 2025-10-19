import style from './Buttons.module.css'

export function Button ({type, onClick, label, width}){
    return <button className={style.defaultButton} onClick={onClick} type={type} style={{width: width}} >{label}</button>
}