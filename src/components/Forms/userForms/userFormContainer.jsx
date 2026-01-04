import style from './userFormContainer.module.css'

export function UserFormContainer ({title, children}){
    return (
        <main className={style.container}>
            {title && <h2 className={style.header}>{title}</h2>}
            <div className={style.body}>{children}</div>
        </main>
    )
}