import { useState } from "react"
import style from "./Footer.module.css"
import { SanitizePhoneNumber } from "../../utils/utils"
import { useNavigate } from "react-router-dom"
import PagesRoutes from "../../assets/PagesRoutes"
import { FooterCard } from "./FooterCard"
import { useCachedResource } from "../../services/reactQuery/useCachedResource"

export function Footer (){

    // CACHE CONTROL
    const { data, isLoading, error } = useCachedResource('home_config')

    const navigate = useNavigate()
    const yearCopy = new Date().getFullYear()
    const [userName, setUserName] = useState(null)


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
                            {data && <> <div dangerouslySetInnerHTML={{ __html: data?.social_networks.phone.icon }} /> {data?.social_networks.phone.name} </>}
                        </a>,
                        // Social network
                        <a className={style.socialBtn} href={data?.social_networks.social_network.link} target="_blank" >
                            {data && <> <div dangerouslySetInnerHTML={{ __html: data?.social_networks.social_network.icon }} /> {data?.social_networks.social_network.name} </>}
                        </a>,
                        // Email
                        <a className={style.socialBtn} href={data?.social_networks?.email.link} target="_blank" >
                            {data && <> <div dangerouslySetInnerHTML={{ __html: data?.social_networks.email.icon }} /> {data?.social_networks.email.name} </>}
                        </a>
                    ]}
                />
                <FooterCard
                    title={'Atendimento'}
                    contents={[
                        <a className={style.socialBtn} href={data?.social_networks.email.link} target="_blank">
                            <i class="fa-solid fa-envelope"></i>
                            Envie um e-mail
                        </a>,
                        <a className={style.socialBtn} href={`https://wa.me/${SanitizePhoneNumber(data?.social_networks.phone.link)}?text=${encodeURIComponent( userName && `Olá, sou ${userName}. Vim pelo site ${data?.site_name || ''}.` || `Olá, vim pelo site ${data?.site_name || ''}.` )}` || ''} target="_blank">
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