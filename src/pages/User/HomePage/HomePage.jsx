import { Header } from "../../../components/Header/Header";
import style from "./HomePage.module.css";
import { Footer } from "../../../components/Footer/Footer";
import PagesRoutes from "../../../assets/PagesRoutes";
import { useNavigate } from "react-router-dom";
import { Loading } from "../../../assets/Loading";
import { DefaultPageLayout } from "../../../components/default_page_layout/DefaultPageLayout";
import { Banner10Off } from "../../../components/Banners/Sales/Banner10Off/Banner10Off";
import { ReleasesSlider } from "../../../components/SliderShow/ReleasesSlider/ReleasesSlider";
import { supabase } from "../../../services/supabase/supabaseClient";
import { useEffect, useState } from "react";
import { SelectOnTableWhere } from "../../../services/supabase/supabaseActions";

export function HomePage() {
    
    const navigate = useNavigate();

    const [options, setOptions] = useState({
        main_banner: {
            title: '',
            image: null
        },
        services: {
            service1: 'info... 1',
            service2: 'info... 2',
            service3: 'info... 3',
        },
        Highlights: {
            product1: null,
            product2: null,
        },
        small_banner: {
            image: null
        }
    })

    useEffect(()=>{
        LoadDataFromDB()
    }, [])
    const LoadDataFromDB = async () => {
        const data = await SelectOnTableWhere('storeTest_site_options', 'home_page', 'config_id', 1, true)
        if (data) setOptions(JSON.parse(data.home_page)); console.log(SON.parse(data.home_page))
    }

    const bannerImg = "https://images.pexels.com/photos/28216688/pexels-photo-28216688.png"

    return (
        <DefaultPageLayout
            header={<Header />}
            container={
                <section className={style.homePage}>
                    {/* Main - Banner */}
                    <div className={style.BannerContent} style={{ backgroundImage: `URL("${options.main_banner.image || bannerImg}")` }}>
                        <div className={style.bannerBlackBK}></div>
                        <div className={style.bannerInformations}>
                            <p className={style.bannerTitle}>{options.main_banner.title}</p>
                        </div>
                    </div>
                    {/* Services */}
                    <div className={style.servicesContent}>
                        <p>{options.services.service1}</p>
                        <p>{options.services.service2}</p>
                        <p>{options.services.service3}</p>
                    </div>
                    {/* Highlights */}
                    <div className={style.highlightsContent}>
                        <h2>Em Destaque</h2>
                        <div className={style.highlightsList}>
                            <div
                                style={{
                                    width: '40%',
                                    height: '100%',
                                    backgroundColor: 'lightgray'
                                }}
                            ></div>
                            <div
                                style={{
                                    width: '40%',
                                    height: '100%',
                                    backgroundColor: 'lightgray'
                                }}
                            ></div>
                        </div>
                    </div>
                    {/* Off - sales */}
                    <div className={style.salesContent}>
                        <p>Banner aqui</p>
                        {/* <Banner10Off /> */}
                    </div>
                    {/* Releases */}
                    <div className={style.releasesContent}>
                        <ReleasesSlider />
                    </div>
                </section>
            }
            footer={
                <Footer/>
            }
        />
    );
}
