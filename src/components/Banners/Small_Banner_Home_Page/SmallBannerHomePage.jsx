import { useEffect, useRef } from 'react'
import style from './SmallBannerHomePage.module.css'

export function SmallBannerHomePage ({backgroundImage, text, onClick}) {
    
    const alt_text = `Imagem do banner promocional: ${text}.`
    const bannerImg = "https://images.pexels.com/photos/28216688/pexels-photo-28216688.png"

    const bgRef = useRef(null)

    useEffect(() => {
        const handleScroll = () => {
            if (!bgRef.current) return

            const rect = bgRef.current.parentElement.getBoundingClientRect()
            const offset = rect.top

            bgRef.current.style.transform = `translateY(-${offset * 0.5}px)`
        }

        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])


    return (
        <button className={style.smallBannerWrapper} title={alt_text} onClick={onClick} >
            <div
                ref={bgRef}
                className={style.smallBannerBg}
                style={{ backgroundImage: `url(${backgroundImage || bannerImg})` }}
                
                alt={alt_text}
            />

            <div className={style.smallBannerContent}>
                {text && (
                <p className={style.smallBannerTitle}>
                    {text}
                </p>
                )}
            </div>
        </button>
    )
}