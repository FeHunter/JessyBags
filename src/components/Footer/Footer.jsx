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

    return (
        <footer className={style.footerContent}>
            <div className={style.socialBtns}>
                <span className={style.socialBtn} onClick={()=>{}}> <i class="fa-brands fa-instagram"></i> <p>Instagram</p> </span>
                <span className={style.socialBtn} onClick={()=>{}}> <i class="fa-brands fa-whatsapp"></i> <p>WhatsApp</p> </span>
                <span className={style.socialBtn} onClick={()=>{}}> <i class="fa-solid fa-envelope"></i> <p>Email</p> </span>
            </div>
            <div className={style.bottomLine}>
                <p>&copy;F. Hunter</p>
            </div>
        </footer>
    )
}