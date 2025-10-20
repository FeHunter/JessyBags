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
import { SelectOnTableWhere } from "../../../services/supabase/supabaseActions";
import { supabase } from "../../../services/supabase/supabaseClient";

export function ProductPage (){

    const { id } = useParams();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true)

    // load product
    const [item, setItem] = useState(null)
    useEffect(()=>{
        LoadProduct()
        LoadSimilarProducts()
    },[])
    const LoadProduct = async () => {
        const data = await SelectOnTableWhere('storeTest_itens', '*', 'id', id, true)
        if (data) setItem(data)
        // put all imagens together
        data.images = [...JSON.parse(data.images)]
        data.images.push (data.cover_img)
    }

    // check if the product was evaluation
    const [isEvaluation, setIsEvaluation] = useState(true)

    // get similar products
    const [similarProducts, setSimilarProducts] = useState(null)
    const LoadSimilarProducts = async () => {
        const { data } = await supabase.rpc('get_similar_products', { produto_id: id })
        if (data) setSimilarProducts(data)
    }

    const img = "https://images.pexels.com/photos/28216688/pexels-photo-28216688.png"

    return (
        <DefaultPageLayout
            header={<Header/>}
            container={
                <section className={style.productPage}>
                    <article className={style.productDetails}>
                        <div className={style.imageContent}>
                            <ProductPageImages images={item && item.images || [img, img, img]} name={item?.name} />
                        </div>
                        <div className={style.detailsContent}>
                            <ProductPageDetails item={item} />
                        </div>
                    </article>

                    <article className={style.about}>
                        <h2 className={style.subTitle}>Descrição</h2>
                        <p style={{ whiteSpace: 'pre-line' }}>
                            {item && item.about}
                        </p>
                    </article>

                    <article className={style.similarProducts}>
                        <h2 className={style.subTitle}>Você pode gostar</h2>
                        <div className={style.similarProductsList}>
                            {similarProducts && similarProducts.map((item, i) => {
                                return <ProdcutCard key={`similar_product_${i}`} item={item}  />
                            })}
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

