import style from './AboutContent.module.css'
import styleReverse from './AboutContentReversed.module.css'

export function AboutContent ({content, reverse = false}) {

    const current_style = !reverse ? style : styleReverse

    return (
        <section className={current_style.content}>
            <img className={current_style.image} src={content?.files[0]} />
            <h2 className={current_style.title}> {content?.title} </h2>
            <p className={current_style.text} style={{ whiteSpace: 'pre-line' }} >
                {content?.text}
            </p>
        </section>
    )
} 