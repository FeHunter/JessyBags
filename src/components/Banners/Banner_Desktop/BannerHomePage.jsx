import { useNavigate } from 'react-router-dom'
import style from './BannerHomePage.module.css'
import { BannerButton } from '../../Buttons/BannerButton'

export function BannerHomePage ({options, onClick}){

    const navigate = useNavigate()

    const bannerImg = "https://images.pexels.com/photos/28216688/pexels-photo-28216688.png"

    const handleNavigate = () => {
        if (onClick) onClick(options.main_banner?.promo_action)
        else navigate(`/Lista-De-Produtos/promo:${options.main_banner?.promo_action}`)
    }
    
    return (
        <div className={style.BannerContent}
            style={{ backgroundImage: `URL("${options.main_banner.image || bannerImg}")` }}
            alt={`Imagem destaque do site, com o seguinte texto por cima: ${options.main_banner.title}`}
        >
            <div className={style.bannerBlackBK}></div>
            <div className={style.bannerInformations}>
                <p className={style.bannerTitle} style={{ whiteSpace: 'pre-line' }} >{options.main_banner.title}</p>
                <BannerButton
                    handleNavigate={handleNavigate}
                    label={'Ver mais...'}
                    title={`Ver opções em promoções: ${options.main_banner.title}`}
                />
            </div>
        </div>
    )
}
