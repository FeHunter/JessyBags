import { Logo } from '../../Logo/Logo'
import style from './BannerDesktop.module.css'

export function BannerDesktop ({img, promoText}){

    return (
        <section className={style.bannerContainer} style={{ backgroundImage: `url(${img})` }}>
            <div className={style.promoText}>
                <p>{promoText}</p>
            </div>
        </section>
    )
}