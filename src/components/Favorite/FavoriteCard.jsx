import style from './FavoriteCard.module.css'

export function FavoriteCard ({item}){

    const mockImg = 'https://images.pexels.com/photos/28216688/pexels-photo-28216688.png'

    return (
        <div className={style.cardContainer}>
            <img className={style.imageContent} src={mockImg} alt="" />
            <div className={style.textContent}>
                <div className={style.textContentHeader}>
                    <p>Nome do produto</p>
                    <p>R$ 10,39</p>
                </div>
            </div>
            <div className={style.buttons}>
                <button className={style.addCartBtn}> <i class="fa-solid fa-bag-shopping"></i> Adicionar </button>
                <button className={style.removeBtn}> <i class="fa-solid fa-trash-can"></i> </button>
            </div>
        </div>
    )
}