import { GetCharOfString } from '../../../../../utils/utils'
import style from './LookCard.module.css'

export function LookCard ({ MAXSELECTION, title, itens }){

    const MAX_CHAR_TITLE = 15
    const MAX_CHAR = 10

    const ItemCard = () => {
        const styles = [ style.card1, style.card2, style.card3, style.card4]
        let elements = []
        for (let i=0; i < MAXSELECTION; i++){
            elements.push(
                <div className={styles[i]} key={`clothes_view_card_element_${i}`} >
                    <p className={style.cardText} > {GetCharOfString(`Roupa + ${i}`, MAX_CHAR)} </p>
                </div>
            )
        }
        return elements
    }

    return (
       <section className={style.container} >
         <div className={style.cardContainer} >
            
            <button className={style.editButton} title={`Editar look: ${title}`} > 
                <i class="fa-solid fa-pen-to-square"></i>
            </button>

            { ItemCard() }

        </div>
        <h2 className={style.title} > {GetCharOfString(title, MAX_CHAR_TITLE)} </h2>
       </section>
    )
}