import { useState } from "react"
import PagesRoutes from "../../assets/PagesRoutes"
import { ButtonToFooter } from "../Buttons/Buttons"
import { LinkToPage } from "../Link/LinkToPage"
import { LogoFooter } from "../Logo/Logo"
import style from "./Footer.module.css"
import { Dropdonw } from "../default/dropdown/Dropdonw"

export function Footer (){

    const [socialLinks, setSocialLinks] = useState(null)
    const [contacts, setContacts] = useState(null)

    const cards = (title = '', elements = []) => {
        return (
            <div className={style.card}>
                <h3>{title}</h3>
                <ul className={style.cardList}>
                    {elements.map((item, i) => {
                        return <li className={style.cardListItem} key={`${title}_item_${i}`}>{item}</li>
                    })}
                </ul>
            </div>
        )
    }

    return (
        <footer className={style.footerContent}>
            <div className={style.cardsContainer}>
                {cards(
                    'Legal e Cookies',
                    ['Política de Privacidade', 'Termos gerais de uso', 'Trocas e devoluções', 'Regras de promoções']
                )}
                {cards(
                    'Nossa Empresa',
                    ['Quem somos',
                        <span className={style.socialBtn} onClick={()=>{}}> <i class="fa-brands fa-instagram"></i> <p>Instagram</p> </span>,
                        <span className={style.socialBtn} onClick={()=>{}}> <i class="fa-brands fa-whatsapp"></i> <p>WhatsApp</p> </span>,
                        <span className={style.socialBtn} onClick={()=>{}}> <i class="fa-solid fa-envelope"></i> <p>Email</p> </span>]
                )}
                {cards(
                    'Atendimento',
                    ['(11) 9 0000-0000 8h às 18:00', 'Envie um e-mail', 'WhatsApp']
                )}
            </div>
            <div className={style.bottomLine}>
                <p>&copy;F. Hunter</p>
            </div>
        </footer>
    )
}