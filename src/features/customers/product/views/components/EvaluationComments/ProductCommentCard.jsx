import style from './ProductCommentCard.module.css'

export function ProductCommentCard ({ rate }){

    console.log(rate)

    const img = "https://images.pexels.com/photos/28216688/pexels-photo-28216688.png"

    const stars = () => {
        return (
        <div className={style.starsContent}>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
        </div>
    )}

    return (
        <div className={style.container}>
            <div className={style.informations}>
                <div className={style.userContainer}>
                    <span className={style.auxUserImg}> <i class="fa-solid fa-user"></i> </span>
                    <p className={style.userName}> {rate?.user.name} </p>
                    {stars()}
                </div>
                <p className={style.date}> {rate?.date} </p>
            </div>
            <div className={style.comments}>
                <p> {rate?.comment} </p>
            </div>
            <div className={style.images}>
                <img src={img} className={style.image} />
            </div>
        </div>
    )
}
