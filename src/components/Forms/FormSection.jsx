import style from './FormSection.module.css'

export function FormSection ({label, icon, children}) {
    return (
        <section className={style.container}>
            {label && <p className={style.label}> <span className={style.icon}>{icon || ''}</span> {`${label}`.toUpperCase()} </p>}
            {children}
        </section>
    )
}