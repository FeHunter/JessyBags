import style from './AboutContentReversed.module.css'

export function AboutContentReversed ({content}) {
    return (
        <section className={style.content}>
            <img className={style.image} src={content?.image} />
            <h2 className={style.title}> {content?.title} </h2>
            <p className={style.text}>
                {content?.text}
            </p>
        </section>
    )
}