import { GetCharOfString } from '../../../../../utils/utils'
import style from './LookCard.module.css'

export function LookCard ({ MAXSELECTION, look }){

    const MAX_CHAR_TITLE = 15
    const MAX_CHAR = 15
    const local_img_url = look.img && URL.createObjectURL(look.img) || null

    const ItemCard = () => {
        const styles = [ style.card1, style.card2, style.card3, style.card4]
        let elements = []
        for (let i=0; i < MAXSELECTION; i++){
            let content = null
            if (look.clothes[i].name) {
                content = 
                    <div className={styles[i]} key={`clothes_view_card_element_${i}`} >
                        <p className={style.cardText} > {GetCharOfString(`${look.clothes[i].name} + ${i}`, MAX_CHAR)} </p>
                    </div>
            }else {
                content = 
                <div className={styles[i]} key={`clothes_view_card_element_${i}`} style={{opacity: '.2'}} >
                </div>
            }
            elements.push(content)
        }
        return elements
    }

    return (
       <section className={style.container} style={{ backgroundImage: `URL(${local_img_url})` }} >
         <div className={style.cardContainer} >
            
            <button className={style.editButton} type='button' title={`Editar look: ${look.title}`} > 
                <i class="fa-solid fa-pen-to-square"></i>
            </button>

            { ItemCard() }

        </div>
        <h2 className={style.title} > {GetCharOfString(look.title, MAX_CHAR_TITLE)} </h2>
       </section>
    )
}