import { useEffect, useState } from "react"
import style from "./Footer.module.css"
import { SelectOnTableWhere } from "../../services/supabase/supabaseActions"
import { SanitizePhoneNumber } from "../../utils/utils"
import { useNavigate } from "react-router-dom"
import PagesRoutes from "../../assets/PagesRoutes"
import { FooterCard } from "./FooterCard"

export function Footer (){

    const navigate = useNavigate()
    const yearCopy = new Date().getFullYear()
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

    return (
        <footer className={style.footerContent}>
            <div className={style.cardsContainer}>
                <FooterCard
                    title={'Nossa Empresa'}
                    contents={[
                        <a className={style.socialBtn} onClick={()=>{ navigate( PagesRoutes.AboutMe ) }}>
                            Quem somos
                        </a>,
                        // Phone
                        <a className={style.socialBtn}>
                            {social && <> <div dangerouslySetInnerHTML={{ __html: social.phone.icon }} /> {social.phone.name} </>}
                        </a>,
                        // Social network
                        <a className={style.socialBtn} href={social?.social_network.link} target="_blank" >
                            {social && <> <div dangerouslySetInnerHTML={{ __html: social.social_network.icon }} /> {social?.social_network.name} </>}
                        </a>,
                        // Email
                        <a className={style.socialBtn} href={social?.email.link} target="_blank" >
                            {social && <> <div dangerouslySetInnerHTML={{ __html: social.email.icon }} /> {social.email.name} </>}
                        </a>
                    ]}
                />
                <FooterCard
                    title={'Atendimento'}
                    contents={[
                        <a className={style.socialBtn} href={social?.email.link} target="_blank">
                            <i class="fa-solid fa-envelope"></i>
                            Envie um e-mail
                        </a>,
                        <a className={style.socialBtn} href={social && `https://wa.me/${SanitizePhoneNumber(social.phone.link)}?text=${encodeURIComponent( userName && `Olá, sou ${userName}. Vim pelo site ${siteName || ''}.` || `Olá, vim pelo site ${siteName || ''}.` )}` || ''} target="_blank">
                                <i class="fa-brands fa-whatsapp"></i>
                                WhatsApp
                        </a>,
                    ]}
                />
                <FooterCard
                    title={'Pagamento Seguro'}
                    contents={[
                        <div className={style.legalCard}>
                            <img className={style.legalIcons} src="https://jrxdgxvgbwkzclwryzmn.supabase.co/storage/v1/object/public/storeTest_Images/thirdparty/infinite_pay.png" alt="infinitePay" />
                            <p className={style.legalText}>Cartão de Crédito e Pix</p>
                        </div>
                    ]}
                />
            </div>
            <div className={style.bottomLine}>
                <p className={style.bottomCopyText}>&copy;F. Hunter - {yearCopy}</p>
            </div>
        </footer>
    )
}