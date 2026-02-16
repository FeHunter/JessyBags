import style from './FooterCard.module.css'

export function FooterCard ({title, contents}) {
    return (
        <div className={style.container}>
            <h3 className={style.title}>{title}</h3>
            <div className={style.cardsList}>
                {contents && contents.map((item, i) => {
                    return <div className={style.cardListItem} key={`${title}_item_${i}`}>{item}</div>
                })}
            </div>
        </div>
    )
}