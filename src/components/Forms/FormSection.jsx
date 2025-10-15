import style from './FormSection.module.css'

export function FormSection ({label, children}) {
    return (
        <section className={style.container}>
            {label && <p className={style.label}>{label}</p>}
            {children}
        </section>
    )
}