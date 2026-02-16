import { useEffect, useState } from "react"
import style from "./Footer.module.css"
import { SelectOnTableWhere } from "../../services/supabase/supabaseActions"
import { SanitizePhoneNumber } from "../../utils/utils"
import { useNavigate } from "react-router-dom"
import PagesRoutes from "../../assets/PagesRoutes"

export function Footer (){

    const navigate = useNavigate()
    const [social, setsocial] = useState(null)
    const [siteName, setSiteName] = useState(null)
    const [userName, setUserName] = useState(null)

    useEffect(()=>{
        LoadDataFromDB()
        LoadLoggedUser()
    },[])

    const LoadDataFromDB = async () => {
        try {
            const data = await SelectOnTableWhere('storeTest_site_options', 'social_networks, site_name', '', '', true)
            if (data) {
                setSiteName(`*${data.site_name}*`)
                setsocial(data.social_networks)
            }
        }catch (error){
            console.log(`error: ${error.message}`)
        }
    }

    const LoadLoggedUser = () => {
        const isLogin = localStorage.getItem('local_user')
        if (isLogin) {
            const user_name = JSON.parse(isLogin).user_metadata.displayName
            setUserName(user_name)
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
                {cards(
                    'Nossa Empresa',
                    [
                        <a className={style.socialBtn} onClick={()=>{ navigate( PagesRoutes.AboutMe ) }}>
                            Quem somos
                        </a>,
                        // Phone
                        <a className={style.socialBtn}>
                            {social && <> <div dangerouslySetInnerHTML={{ __html: social.phone.icon }} /> <p>{social.phone.name}</p> </>}
                        </a>,
                        // Social network
                        <a className={style.socialBtn} href={social?.social_network.link} target="_blank" >
                            {social && <> <div dangerouslySetInnerHTML={{ __html: social.social_network.icon }} /> <p>{social?.social_network.name}</p> </>}
                        </a>,
                        // Email
                        <a className={style.socialBtn} href={social?.email.link} target="_blank" >
                            {social && <> <div dangerouslySetInnerHTML={{ __html: social.email.icon }} /> <p>{social.email.name}</p> </>}
                        </a>]
                )}
                {cards(
                    'Atendimento',
                    [
                        <> <i class="fa-solid fa-envelope"></i> <a className={style.socialBtn} href={social?.email.link} target="_blank">Envie um e-mail</a> </>,
                        <> <i class="fa-brands fa-whatsapp"></i>
                            <a className={style.socialBtn}
                                href={social && `https://wa.me/${SanitizePhoneNumber(social.phone.link)}?text=${encodeURIComponent(
                                    userName && `Olá, sou ${userName}. Vim pelo site ${siteName || ''}.` || `Olá, vim pelo site ${siteName || ''}.`
                                )}` || ''}
                                target="_blank">
                                    WhatsApp
                            </a>
                        </>,
                    ]
                )}
                {cards(
                    'Pagamento Seguro',
                    [
                        <div className={style.legalCard}>
                            <img className={style.legalIcons} src="https://jrxdgxvgbwkzclwryzmn.supabase.co/storage/v1/object/public/storeTest_Images/thirdparty/infinite_pay.png" alt="infinitePay" />
                            <p className={style.legalText}>Cartão de Crédito e Pix</p>
                        </div>
                    ]
                )}
            </div>
            <div className={style.bottomLine}>
                <p>&copy;F. Hunter</p>
            </div>
        </footer>
    )
}