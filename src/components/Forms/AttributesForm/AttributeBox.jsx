import style from './AttributeBox.module.css'

export function AttributeBox ({onClick, children}) {
    return <div className={style.container} >
        <div className={style.children}>{children}</div>
        <span className={style.removeBtn} onClick={onClick} > <i class="fa-solid fa-delete-left"></i> </span>
    </div>
}