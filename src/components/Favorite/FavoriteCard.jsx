import style from './FavoriteCard.module.css'

export function FavoriteCard ({item}){

    const mockImg = 'https://firebasestorage.googleapis.com/v0/b/lalunejessybags.appspot.com/o/ProductsImages%2F%C3%B3culos%20de%20sol%20ver%C3%A3o0_57_%C3%B3culos%20de%20sol%20ver%C3%A3o.png?alt=media&token=cd9dc123-4424-401b-af9a-552de3a8626f'

    return (
        <div className={style.cardContainer}>
            <div className={style.imageContent}>
                <img src={mockImg} alt="" />
            </div>
            <div className={style.textContent}>
                <div className={style.textContentHeader}>
                    <p>Nome do produto</p>
                    <p>R$10,39</p>
                </div>
                <p>
                    Descrição: Lorem, ipsum dolor sit amet consectetur adipisicing elit. Aperiam nihil repellat error labore quia ipsum vitae harum natus, voluptas cum nobis eveniet eaque officia? Inventore cumque blanditiis amet commodi temporibus.
                </p>
                <button className={style.seeMoreBtn}>Ver mais...</button>
            </div>
            <div className={style.buttonsContent}>
                <span className={style.removeBtn}>
                    <i class="fa-solid fa-heart"></i>
                </span>
            </div>
        </div>
    )
}