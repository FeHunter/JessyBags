import style from './ClothesCard.module.css'

export function ClothesCard ({ clothe }) {

    console.log(clothe)
    
    return (
        <div className={style.container} style={{ backgroundImage: `URL(${clothe.img || null})` }} >
            <p>{ clothe.title }</p>
        </div>
    )
}