import { useState, useEffect } from "react"
import style from "./Footer.module.css"
import { SanitizePhoneNumber } from "../../utils/utils"
import { useNavigate } from "react-router-dom"
import PagesRoutes from "../../assets/PagesRoutes"
import { FooterCard } from "./FooterCard"
import { useCachedResource } from "../../services/reactQuery/useCachedResource"
import { GetUser } from '../../services/supabase/supabaseSiteAction'
import { getPublicStorageUrl } from '../../shared/lib/storageClient'

export function Footer (){

    // CACHE CONTROL
    const { data, isLoading, error } = useCachedResource('home_config')
    const { data: user } = GetUser()

    const navigate = useNavigate()
    const yearCopy = new Date().getFullYear()
    const [userName, setUserName] = useState(user?.defaultUserName || null)
    const whatsapp_msg_link = `https://wa.me/${SanitizePhoneNumber(data?.social_networks.phone.link)}?text=${encodeURIComponent( userName && `Olá, sou ${user?.defaultUserName}. Vim pelo site ${data?.site_name || ''}.` || `Olá, vim pelo site ${data?.site_name || ''}.` )}` || ''

    return (
        <footer className={style.footerContent}>
            <div className={style.cardsContainer}>
                <FooterCard
                    title={'Atendimento'}
                    contents={[
                        // Whatsapp
                        <button className={style.socialBtn} title="Entrar em contato via WhatsApp"
                            onClick={()=>{ window.open( whatsapp_msg_link, '_blank' ) }}
                        >
                                <i class="fa-brands fa-whatsapp"></i>
                                WhatsApp
                        </button>,
                        // Phone
                        <button className={style.socialBtn} title="Número de telefone para contato" >
                            {data && <> <div dangerouslySetInnerHTML={{ __html: data?.social_networks.phone.icon }} /> {data?.social_networks.phone.name} </>}
                        </button>,
                        // Social network
                        <button className={style.socialBtn} title="Ir para o Instagram da loja"
                            onClick={()=>{ window.open( data?.social_networks.social_network.link, '_blank' ) }}
                        >
                            {data && <> <div dangerouslySetInnerHTML={{ __html: data?.social_networks.social_network.icon }} /> {data?.social_networks.social_network.name} </>}
                        </button>,
                        // Email
                        <button className={style.socialBtn} title="E-mail para contato"
                            onClick={()=>{ window.open( data?.social_networks?.email.link, '_blank' ) }}
                        >
                            {data && <> <div dangerouslySetInnerHTML={{ __html: data?.social_networks.email.icon }} /> {data?.social_networks.email.name} </>}
                        </button>
                    ]}
                />
                <FooterCard
                    title={'Nossa Empresa'}
                    contents={[
                        // About
                        <button className={style.socialBtn} title="Ir para: Quem somos?" onClick={()=>{ navigate( PagesRoutes.AboutMe ) }}>
                            Quem somos?
                        </button>,
                        
                        // Terms
                        <button className={style.socialBtn} title="Ir para: Termos de uso da plataforma?" onClick={()=>{ navigate( PagesRoutes.TermsOfUse ) }}>
                            Termos de uso
                        </button>,
                        
                    ]}
                />
                <FooterCard
                    title={'Pagamento Seguro'}
                    contents={[
                        <div className={style.legalCard}>
                            <img className={style.legalIcons} src={getPublicStorageUrl('thirdparty/infinite_pay.png')} alt="InfinitePay" />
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
