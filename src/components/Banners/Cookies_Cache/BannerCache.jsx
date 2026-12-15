import { useState } from 'react'
import { APP_SETTINGS, getCookieConsent } from '../../../shared/config/AppSettings'
import style from './BannerCache.module.css'
import { PopUpWindow } from '../../Windows/PopUp/PopUpWindow'
import { ButtonWebLink } from '../../Buttons/Buttons'
import { useNavigate } from 'react-router-dom'
import PagesRoutes from '../../../assets/PagesRoutes'

export function BannerCache () {

    const navigate = useNavigate()
    const [termsModal, setTermsModal] = useState(false)
    const [USER_COOKIES_SELECTION, SET_USER_COOKIES_SELECTION] = useState(getCookieConsent)

    const text = {
        title: 'Aceitar Cookies / Uso de cache',
        text: 'Aceitar os usos de cookies/cache para um melhor desempenhos e usabilidade do site.',
        terms: APP_SETTINGS.privacy.cookieConsentTerms
    }

    const AcceptTerms = () => {
        const op = 'accepted'
        localStorage.setItem(APP_SETTINGS.privacy.cookieConsentStorageKey, op)
        SET_USER_COOKIES_SELECTION(op)
    }
    const DeclineTerms = () => {
        const op = 'rejected'
        localStorage.setItem(APP_SETTINGS.privacy.cookieConsentStorageKey, op)
        SET_USER_COOKIES_SELECTION(op)
    }

    return (
        <>{
            !USER_COOKIES_SELECTION &&
            <div className={style.container} >
                <div className={style.textArea} >
                    <p> {text.title} </p>
                    <p> {text.text} </p>
                    <button className={style.readBtn} onClick={()=>{ setTermsModal(true) }} >Termos de cookies e cache</button>
                </div>
                <div className={style.BtnsArea} >
                    <button className={style.acceptBtn} onClick={AcceptTerms} >Aceitar</button>
                    <button className={style.DenyBtn} onClick={DeclineTerms} >Recusar</button>
                </div>
    
                {/* Modal Terms */}
                { termsModal &&
                    <PopUpWindow
                        customStyle={style.termsWindow}
                        title={'Cookies e cache'}
                        toggle={termsModal}
                        onClose={()=>{ setTermsModal(false) }}
                    >
                        <section className={style.termsContent} >
                            
                            <p className={style.termsContentText} style={{ whiteSpace: 'pre-line' }} >
                                <span> <i class="fa-solid fa-cookie-bite"></i> </span> &nbsp;
                                {text.terms}
                            </p>
                            <ButtonWebLink
                                label={'Ler termos de uso...'}
                                onClick={()=>{
                                    navigate(PagesRoutes.TermsOfUse)
                                    setTermsModal(false)
                                }}
                            />
                            <button className={style.acceptBtnWithinTermsContent} onClick={AcceptTerms} >Aceitar</button>
                        </section>
                    </PopUpWindow> 
                }
            </div>
        }</>
    )
}
