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

export function HomePage() {
    
    const navigate = useNavigate();

    const bannerImg = "https://images.pexels.com/photos/28216688/pexels-photo-28216688.png"

    return (
        <DefaultPageLayout
            header={<Header />}
            container={
                <section className={style.homePage}>
                    {/* Main - Banner */}
                    <div className={style.BannerContent} style={{ backgroundImage: `URL("${bannerImg}")` }}>
                        <div className={style.bannerBlackBK}></div>
                        <div className={style.bannerInformations}>
                            <p className={style.bannerTitle}>Banner Title goes here</p>
                            <button className={style.bannerButton}>Button</button>
                        </div>
                    </div>
                    {/* Services */}
                    <div className={style.servicesContent}>
                        <p>Frete gratis acima de R$200</p>
                        <p>Parcele em até 6x</p>
                        <p>Troca fácil</p>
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
                        {/* Se o usuário não for cadastrado exibir desconto 1° compra, se não mostrar promoções  */}
                        <Banner10Off />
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
