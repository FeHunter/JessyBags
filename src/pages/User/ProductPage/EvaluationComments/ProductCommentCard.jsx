import style from './ProductCommentCard.module.css'

export function ProductCommentCard (){

    const img = "https://images.pexels.com/photos/28216688/pexels-photo-28216688.png"

    return (
        <div className={style.container}>
            <div className={style.informations}>
                <div className={style.userContainer}>
                    <span className={style.auxUserImg}> <i class="fa-solid fa-user"></i> </span>
                    <p className={style.userName}>Nome do usuário</p>
                </div>
                <div className={style.starsContent}>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                </div>
                <p className={style.date}>dd/mm/yyyy</p>
            </div>
            <div className={style.comments}>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo similique officia temporibus dolorem dolore, ipsum beatae quibusdam nam fugit eveniet laudantium optio veritatis illo porro tempore! Consequuntur aut a explicabo.</p>
            </div>
            <div className={style.images}>
                <img src={img} style={{ width: '10%' }} />
                <img src={img} style={{ width: '10%' }} />
            </div>
        </div>
    )
}
