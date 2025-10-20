import { ListWithPage } from '../../../../components/ListView/ListWithPage'
import style from './EvaluationComments.module.css'
import { ProductCommentCard } from './ProductCommentCard'

export function EvaluationComments (){

    // comments
    const comments = [
        <ProductCommentCard />,
        <ProductCommentCard />,
        <ProductCommentCard />,
        <ProductCommentCard />,
        <ProductCommentCard />,
    ]

    const EvaluationStatus = (star, qtd) => {
        return (
            <div style={{
                display: 'flex',
                fontSize: '.9em'
            }}>
                <p>{star} Estrelas | {qtd}</p>
            </div>
        )
    }

    return (
        <div className={style.container}>
            <div className={style.evaluation}>
                <div className={style.starsContainer}>
                    <div className={style.evaluationContent} >
                        {EvaluationStatus(5, 23)}
                        {EvaluationStatus(4, 2)}
                        {EvaluationStatus(3, 0)}
                        {EvaluationStatus(2, 0)}
                        {EvaluationStatus(1, 0)}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', width: '50%', }} >
                        <div className={style.starsContent}>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                        </div>
                        <p className={style.evaluationText}>5 mil Avaliações</p>
                    </div>
                </div>
            </div>
            <div className={style.comments}>
                <ListWithPage items={comments} itemsPerPage={2} renderItem={ProductCommentCard} />
            </div>
        </div>
    )
}