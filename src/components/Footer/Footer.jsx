import { useEffect, useState } from "react"
import PagesRoutes from "../../assets/PagesRoutes"
import { ButtonToFooter } from "../Buttons/Buttons"
import { LinkToPage } from "../Link/LinkToPage"
import { LogoFooter } from "../Logo/Logo"
import style from "./Footer.module.css"
import { Dropdonw } from "../default/dropdown/Dropdonw"
import { SelectOnTableWhere } from "../../services/supabase/supabaseActions"

export function Footer (){

    const [social, setsocial] = useState(null)

    useEffect(()=>{ LoadDataFromDB() },[])
    const LoadDataFromDB = async () => {
        try {
            const data = await SelectOnTableWhere('storeTest_site_options', 'social_networks', '', '', true)
            if (data) setsocial(JSON.parse(data.social_networks))
        }catch (error){
            console.log(`error: ${error.message}`)
        }
    }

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
                {/* {cards(
                    'Legal e Cookies',
                    ['Política de Privacidade', 'Termos gerais de uso', 'Trocas e devoluções', 'Regras de promoções']
                )} */}
                {cards(
                    'Nossa Empresa',
                    ['Quem somos',
                        <a className={style.socialBtn} onClick={()=>{}}>
                            {social && <> <div dangerouslySetInnerHTML={{ __html: social.phone.icon }} /> <p>{social.phone.name}</p> </>}
                        </a>,
                        <a className={style.socialBtn} href={social && social.social_network.link} target="_blank" >
                            {social && <> <div dangerouslySetInnerHTML={{ __html: social.social_network.icon }} /> <p>{social.social_network.name}</p> </>}
                        </a>,
                        <a className={style.socialBtn} onClick={()=>{}}>
                            {social && <> <div dangerouslySetInnerHTML={{ __html: social.email.icon }} /> <p>{social.email.name}</p> </>}
                        </a>]
                )}
                {cards(
                    'Atendimento',
                    [
                        <a className={style.socialBtn} href={`mailto:${social && social.email.link}`} target="_blank">Envie um e-mail</a>,
                        <a className={style.socialBtn} href={`whatsapp: ${social && social.email.link}`} target="_blank">WhatsApp {social && social.phone.link}</a>
                    ]
                )}
            </div>
            <div className={style.bottomLine}>
                <p>&copy;F. Hunter</p>
            </div>
        </footer>
    )
}