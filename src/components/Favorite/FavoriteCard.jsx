import style from './FavoriteCard.module.css'

export function FavoriteCard ({item}){

    const mockImg = 'https://images.pexels.com/photos/28216688/pexels-photo-28216688.png'

    return (
        <div className={style.cardContainer}>
            <img className={style.imageContent} src={mockImg} alt="" />
            <div className={style.textContent}>
                <div className={style.textContentHeader}>
                    <p>Nome do produto</p>
                    <p>R$10,39</p>
                </div>
            </div>
            <button className={style.addCartBtn}>Adicionar ao Carrinho</button>
        </div>
    )
}