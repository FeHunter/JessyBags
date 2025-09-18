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
import { ProdcutCard } from "../../../components/ProdcutCard/ProdcutCard";
import { EvaluationComments } from "./EvaluationComments/EvaluationComments";

export function ProductPage (){

    const { id } = useParams();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true)

    // check if the product was evaluation
    const [isEvaluation, setIsEvaluation] = useState(true)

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

                    <article className={style.about}>
                        <h2 className={style.subTitle}>Descrição</h2>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime sed iure sint neque eveniet maiores impedit, deserunt itaque doloremque qui necessitatibus fugit a officiis illo consequatur perspiciatis repudiandae non ut!</p>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime sed iure sint neque eveniet maiores impedit, deserunt itaque doloremque qui necessitatibus fugit a officiis illo consequatur perspiciatis repudiandae non ut!</p>
                    </article>

                    <article className={style.similarProducts}>
                        <h2 className={style.subTitle}>Você pode gostar</h2>
                        <div className={style.similarProductsList}>
                            <ProdcutCard item={{ name: 'Product name goes here', price: 10, }}  />
                            <ProdcutCard item={{ name: 'Product name goes here', price: 10, }}  />
                            <ProdcutCard item={{ name: 'Product name goes here', price: 10, }}  />
                        </div>
                    </article>

                    {isEvaluation &&
                        <article className={style.evaluationComments}>
                            <h2 className={style.subTitle}>Avaliações e Comentários</h2>
                            <EvaluationComments />
                        </article>
                    }
                </section>
            }
            footer={<Footer/>}
        />
    )
}

