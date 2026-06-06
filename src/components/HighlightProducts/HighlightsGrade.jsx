import style from './HighlightsGrade.module.css'
import { HighlightProductsCard } from './HighlightProductsCard'
import { ButtonToConfirm } from '../Buttons/Buttons'
import { HighlightTextContent } from './HighlightTextContent'

export function HighlightsGrade ({itens, text}) {
    return (
        <section className={style.container}>
            {
                itens && itens.length > 0 && itens.map((item, i) => {
                    return <HighlightProductsCard item={item} index={i} key={`HighlightProductsCard_${i}`} />
                })
            }

            {/* Center Text container */}
            <div className={style.itemTxt}>
                <HighlightTextContent text={text} />
            </div>
        </section>
    )
}