import { GetCharOfString } from '../../../../../utils/utils'
import style from './ClothesCard.module.css'

export function ClothesCard ({ clothe, onRemove }) {

    return (
        <div className={style.container} style={{ backgroundImage: `URL(${clothe.cover_img || null})` }}
            onClick={onRemove}
        >
            <p className={style.cardText} >{ GetCharOfString(clothe?.name, 10) }</p>
        </div>
    )
}