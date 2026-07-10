import { GetCharOfString } from '../../../../../utils/utils'
import default_img from '../../../../../assets/img/default_img.jpg'
import style from './LookCard.module.css'

export function LookCard ({ look, handleToEdit }){

    const MAX_CARDS_TO_SHOW = 4
    const MAX_CHAR_TITLE = 15
    const MAX_CHAR = 15
    const local_img_url =
        look.img instanceof File
            ? URL.createObjectURL(look.img)
            : typeof look.img === 'string'
                ? look.img
                : default_img

    const ItemCard = () => {
        const styles = [ style.card1, style.card2, style.card3, style.card4]
        let elements = []
        for (let i=0; i < look.clothes.length; i++){
            if (i >= MAX_CARDS_TO_SHOW) {
                return
            }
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

    function callHandleToEdit () {
        handleToEdit()
    }

    return (
       <section className={style.container} style={{ backgroundImage: `URL(${local_img_url})` }} >
         <div className={style.cardContainer} >
            
            <button className={style.editButton} onClick={callHandleToEdit} type='button' title={`Editar look: ${look.title}`} > 
                <i class="fa-solid fa-pen-to-square"></i>
            </button>

            { ItemCard() }

        </div>
        <h2 className={style.title} > {GetCharOfString(look.title, MAX_CHAR_TITLE)} </h2>
       </section>
    )
}