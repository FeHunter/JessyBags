import { useEffect, useState } from "react";
import style from "./ProductPage.module.css";
import { Header } from "../../../components/Header/Header";
import { Footer } from "../../../components/Footer/Footer";
import { useNavigate, useParams } from "react-router-dom";
import PagesRoutes from "../../../assets/PagesRoutes";
import { toast, ToastContainer } from "react-toastify";
import { DefaultPageLayout } from '../../../components/default_page_layout/DefaultPageLayout'

export function ProductPage (){

    const { id } = useParams();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true)

    const img = "https://images.pexels.com/photos/28216688/pexels-photo-28216688.png"

    return (
        <DefaultPageLayout
            header={<Header/>}
            container={
                <section className={style.productPage}>
                    <article className={style.productDetails}>
                        <div className={style.images}>
                            <img src={img} alt="" className={style.mainImage} />
                            <div className={style.imagesSliderBtn}>
                                <img src={img} alt="" className={style.sliderImage} />
                                <img src={img} alt="" className={style.sliderImage} />
                            </div>
                        </div>
                        <div className={style.details}>
                            <h2>Nome do produto</h2>
                            <div>
                                <p>R$ Valor</p>
                                <p>5x de R$ Valor</p>
                            </div>
                        </div>
                    </article>
                </section>
            }
            footer={<Footer/>}
        />
    )
}

