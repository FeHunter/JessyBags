import style from './EvaluationComments.module.css'
import { ProductCommentCard } from './ProductCommentCard'

export function EvaluationComments (){

    return (
        <div className={style.container}>
            <div className={style.evaluation}>
                <div className={style.starsContent}>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                </div>
                <p className={style.evaluationText}>5 mil Avaliações</p>
            </div>
            <div className={style.comments}>
                <ProductCommentCard />
                <ProductCommentCard />
            </div>
        </div>
    )
}