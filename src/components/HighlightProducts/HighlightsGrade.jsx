import style from './HighlightsGrade.module.css'
import { HighlightProductsCard } from './HighlightProductsCard'

export function HighlightsGrade ({itens}) {
    return (
        <section className={style.container}>
            {itens && itens.length > 0 && itens.map((item, i) => {
                return <HighlightProductsCard item={item} index={i} key={`HighlightProductsCard_${i}`} />
            })}
        </section>
    )
}