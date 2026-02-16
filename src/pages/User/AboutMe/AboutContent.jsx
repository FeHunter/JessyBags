import style from './AboutContent.module.css'

export function AboutContent ({content}) {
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