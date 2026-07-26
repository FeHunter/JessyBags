import { useState } from 'react'
import { ListWithPage } from '../../../../components/ListView/ListWithPage'
import style from './EvaluationComments.module.css'
import { ProductCommentCard } from './ProductCommentCard'

export function EvaluationComments (){

    const STAR_ICON = <i class="fa-solid fa-star"></i>
    const TOTAL_EV = 25

    const [rating, setRating] = useState([
        {
            stars: 5,
            user: { name: 'John', pic: null },
            comment: '',
            image: null,
            date: '20/04/2001',
        }
    ])
    const ratings = {
        5: 23,
        4: 2,
        3: 1,
        2: 0,
        1: 0
    }

    // calculate stars rating average
    const total = Object.values(ratings).reduce((acc, qtd) => acc + qtd, 0)
    const average = total > 0
    ? (
        Object.entries(ratings)
            .reduce((acc, [star, qtd]) => {
                return acc + Number(star) * qtd
            }, 0) / total
      )
    : 0

    // comments
    const comments = [
        <ProductCommentCard rate={rating[0]} />,
    ]

    const EvaluationStatus = (star, qtd, total) => {

        const percent = total > 0 ? (qtd / total) * 100 : 0

        return (
            <div
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    marginBottom: '8px',
                    width: '100%'
                }}
            >
                {/* Quantidade de estrelas */}
                <div
                    style={{
                        width: '45px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px'
                    }}
                >
                    <p>{star}</p>
                    <p>{STAR_ICON}</p>
                </div>

                {/* Barra */}
                <div
                    style={{
                        flex: 1,
                        height: '10px',
                        background: '#E5E5E5',
                        borderRadius: '999px',
                        overflow: 'hidden'
                    }}
                >
                    <div className={style.starsPercentBar}
                        style={{ width: `${percent}%` }}
                    />
                </div>

                {/* Quantidade */}
                <div
                    style={{
                        // width: '45px',
                        textAlign: 'right',
                        fontWeight: 500
                    }}
                >
                    {qtd}
                </div>
            </div>
        )
    }

    return (
        <div className={style.container}>
            <div className={style.evaluation}>
                <div className={style.starsCount} >
                    {EvaluationStatus(5, ratings[5], TOTAL_EV)}
                    {EvaluationStatus(4, ratings[4], TOTAL_EV)}
                    {EvaluationStatus(3, ratings[3], TOTAL_EV)}
                    {EvaluationStatus(2, ratings[2], TOTAL_EV)}
                    {EvaluationStatus(1, ratings[1], TOTAL_EV)}
                </div>
                <div className={style.starsView} >
                    <p> {average.toFixed(2)} </p>
                    <div className={style.starsContent}>
                        { STAR_ICON }
                        { STAR_ICON }
                        { STAR_ICON }
                        { STAR_ICON }
                        { STAR_ICON }
                    </div>
                    <p className={style.evaluationText}> {TOTAL_EV} Avaliações</p>
                </div>
            </div>
            <div className={style.comments}>
                <ListWithPage items={comments} itemsPerPage={2} renderItem={ProductCommentCard} />
            </div>
        </div>
    )
}