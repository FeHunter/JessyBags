import { useEffect, useState } from "react"
import style from "./HomePage.module.css"
import { useCachedResource } from "../../../services/reactQuery/useCachedResource"
import { Header } from "../../../components/Header/Header"
import { Footer } from "../../../components/Footer/Footer"
import { DefaultPageLayout } from "../../../components/default_page_layout/DefaultPageLayout"
import { ReleasesSlider } from "../../../components/SliderShow/ReleasesSlider/ReleasesSlider"
import { LoadPageIndicator } from "../../../components/LoadIndicator/LoadPageIndicator"
import { SmallBannerHomePage } from "../../../components/Banners/Small_Banner_Home_Page/SmallBannerHomePage"
import { HighlightsGrade } from "../../../components/HighlightProducts/HighlightsGrade"
import { SupabaseGetImage } from '../../../services/supabase/supabaseGetImage'
import { useNavigate } from "react-router-dom"

export function HomePage() {
    
    // CACHE CONTROL
    const { data, isLoading, error } = useCachedResource('home_config', {})

    const navigate = useNavigate()

    // VARIABLES
    const [highlightsProducts, setHighlightsProducts] = useState(null)
    const [options, setOptions] = useState({
        main_banner: {
            title: '',
            image: null
        },
        services: {
            service1: '',
            service2: '',
            service3: '',
        },
        Highlights: {
            title: '',
            product1: null,
            product2: null,
            product3: null,
        },
        small_banner: {
            title: '',
            image: null
        }
    })
    // IMAGES
    // const formated_banner_img = SupabaseGetImage(options.main_banner.image, 'low')
    // const formated_small_banner_img = SupabaseGetImage(options.small_banner.image, 'low')

    useEffect(()=>{
        if (data && data.home_page) {
            setOptions(data?.home_page)
            setHighlightsProducts(data?.highlights_products)
        }
    }, [data])

    const NavigateTo = (param) => {
        navigate(`/Lista-De-Produtos/promo:${param}`)
    }
    const NavigateToProductList = () => {
        navigate('/Lista-De-Produtos/promo:')
    }

    const bannerImg = "https://images.pexels.com/photos/28216688/pexels-photo-28216688.png"

    return (
        <DefaultPageLayout
            header={
                <Header />
            }
            container={
                <section className={style.homePage}>
                    {isLoading && <LoadPageIndicator/>}
                    {/* Main - Banner */}
                    <div
                        className={style.BannerContent}
                        style={{ backgroundImage: `URL("${options.main_banner.image || bannerImg}")` }}
                        // title={`Imagem destaque do site, com o seguinte texto por cima: ${options.main_banner.title}`}
                        alt={`Imagem destaque do site, com o seguinte texto por cima: ${options.main_banner.title}`}
                    >
                        <div className={style.bannerBlackBK}></div>
                        <div className={style.bannerInformations}>
                            <p className={style.bannerTitle} style={{ whiteSpace: 'pre-line' }} >{options.main_banner.title}</p>
                            <button className={style.bannerButton} onClick={()=>{ NavigateTo(options.main_banner?.promo_action) }} >Ver mais...</button>
                        </div>
                    </div>
                    {/* Services */}
                    <div className={style.servicesContent}>
                        <p className={style.serviceText1} >{options.services.service1}</p>
                        <p className={style.serviceText2} >{options.services.service2}</p>
                        <p className={style.serviceText3} >{options.services.service3}</p>
                    </div>
                    {/* Highlights */}
                    <div className={style.highlightsContent}>
                        { options.Highlights.title && 
                            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }} >
                                <span className={style.highlightIcon}> <i class="fa-solid fa-star"></i> </span>
                                <button className={style.highlightsContentTitleBtn} onClick={()=>{NavigateToProductList()}} >{options.Highlights.title}</button>
                            </div>
                        }
                        <div className={style.highlightsList}>
                            {highlightsProducts &&  <HighlightsGrade itens={highlightsProducts} /> }
                        </div>
                    </div>
                    {/* Off - sales */}
                    {   (options.small_banner.title || options.small_banner.image) && 
                        <span className={style.smallBannerContent}>
                            <SmallBannerHomePage
                                onClick={ ()=>{  options?.small_banner.promo_action && NavigateTo(options.small_banner?.promo_action) } }
                                backgroundImage={options.small_banner.image && options.small_banner.image}
                                text={options.small_banner.title}
                            />
                        </span>
                    }
                    {/* Releases */}
                    <div
                        className={style.releasesContent}
                        style={{ alignItems: `${(options.small_banner.title || options.small_banner.image) ? 'center' : 'flex-start'}` }}
                    >
                        <ReleasesSlider />
                    </div>
                </section>
            }
            footer={
                <Footer/>
            }
        />
    )
}
