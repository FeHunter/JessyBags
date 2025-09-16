import { useEffect, useState } from "react";
import style from "./ProductPage.module.css";
import { Header } from "../../../components/Header/Header";
import { Footer } from "../../../components/Footer/Footer";
import { useNavigate, useParams } from "react-router-dom";
import PagesRoutes from "../../../assets/PagesRoutes";
import { toast, ToastContainer } from "react-toastify";
import { DefaultPageLayout } from '../../../components/default_page_layout/DefaultPageLayout'
import { SliderShow } from "../../../components/SliderShow/SliderShow";
import { ProductPageImages } from "./Images/ProductPageImages";
import { ProductPageDetails } from "./Details/ProductPageDetails";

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
                        <div className={style.imageContent}>
                            <ProductPageImages images={[img, img, img]} />
                        </div>
                        <div className={style.detailsContent}>
                            <ProductPageDetails />
                        </div>
                    </article>
                </section>
            }
            footer={<Footer/>}
        />
    )
}

