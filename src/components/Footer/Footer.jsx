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
            <div className={style.infoContent}>
                {/* Contatos */}
                <Dropdonw label={"Contato"} >
                    <div className={style.contactContent}>
                        <p> <i class="fa-solid fa-envelope"></i>
                            contato@email.com.br
                        </p>
                        <p> <i class="fa-solid fa-location-dot"></i>
                            Rua X, Bairro YYY, N° Tal - CEP: 12345-456
                        </p>
                        <p> <i class="fa-solid fa-clipboard"></i>
                            CNPJ: xxxxxxxxxxxxxxxxxxxx
                        </p>
                    </div>
                </Dropdonw>
                {/* Politicas */}
                <Dropdonw label={"Políticas"} >
                    <div className={style.contactContent}>
                        <p>Política de Reembolso</p>
                        <p>Política de Privacidade</p>
                        <p>Política de Compra</p>
                        <p>Política de Frete</p>
                        <p>Fale Conosco</p>
                    </div>
                </Dropdonw>
            </div>
            {/* Informações */}
            <div className={style.informationsContent}>
                <p>By &copy;F. Hunter</p>
                <p>xxxxxxxxxxxxxxxxxxxx</p> {/* CPNJ */}
                <img src="https://images.tcdn.com.br/img/editor/up/365915/bandeiras_cartoes.png" width={"70%"} style={{margin: '0 auto'}} />
            </div>
        </footer>
    )
}