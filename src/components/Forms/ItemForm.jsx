import style from './ItemForm.module.css'

export function ItemForm ({children}) {
    return <div className={style.container}> {children} </div>
}