import { useEffect, useState } from "react";
import { Header } from "../../../components/Header/Header";
import style from "./HomePage.module.css";
import { Footer } from "../../../components/Footer/Footer";
import PagesRoutes from "../../../assets/PagesRoutes";
import { useNavigate } from "react-router-dom";
import { Loading } from "../../../assets/Loading";
import { DefaultPageLayout } from "../../../components/default_page_layout/DefaultPageLayout";
import { Banner10Off } from "../../../components/Banners/Sales/Banner10Off/Banner10Off";
import { ReleasesSlider } from "../../../components/SliderShow/ReleasesSlider/ReleasesSlider";

export function HomePage() {
    
    const navigate = useNavigate();

    const bannerImg = "https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=1471&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"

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
                // <Footer/>
                <>Footer</>
            }
        />
    );
}
