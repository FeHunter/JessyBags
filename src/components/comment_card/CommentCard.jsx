import style from './CommentCard.module.css'

export function CommentCard ({comment}){
    return (
        <section className={style.container}>
            <div className={style.imageContent}>
                <img src={comment.img} />
            </div>
            <div>
                <p>{comment.text}</p>
                <p className={style.userName}>{comment.nome}</p>
            </div>
        </section>
    )
}