import style from './DefaultPageLayout.module.css'

export function DefaultPageLayout ({header, container, footer}) {
    return (
        <section className={style.page}>
            <span className={style.pageHeader}>{header}</span>
            <span className={style.pageContainer}>{container}</span>
            <span className={style.pageFooter}>{footer}</span>
        </section>
    )
}