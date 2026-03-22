import style from './HeaderSearchInput.module.css'

export function HeaderSearchInput (props){
    return (
        <div className={style.container}>
            <input className={style.input} {...props} />
        </div>
    )
}