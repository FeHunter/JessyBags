import { useEffect, useState } from "react";
import style from "./ProductPage.module.css";
import { Header } from "../../../components/Header/Header";
import { Footer } from "../../../components/Footer/Footer";
import { useParams } from "react-router-dom";
import { DefaultPageLayout } from '../../../components/default_page_layout/DefaultPageLayout'
import { ProductPageImages } from "./Images/ProductPageImages";
import { ProductPageDetails } from "./Details/ProductPageDetails";
import { ProdcutCard } from "../../../components/ProdcutCard/ProdcutCard";
import { EvaluationComments } from "./EvaluationComments/EvaluationComments";
import { SelectOnTableWhere } from "../../../services/supabase/supabaseActions";
import { supabase } from "../../../services/supabase/supabaseClient";
import { GetProductImages } from "../../../services/supabase/supabaseSiteAction";
import { LoadPageIndicator } from "../../../components/LoadIndicator/LoadPageIndicator";

export function ProductPage (){

    const { id } = useParams();

    const [loading, setLoading] = useState(true)

    // load product
    const [item, setItem] = useState(null)
    useEffect(()=>{
        LoadProduct()
        LoadSimilarProducts()
    },[])
    const LoadProduct = async () => {
        const data = await SelectOnTableWhere('storeTest_itens', '*, storeTest_attributes(*)', 'id', id, true)
        if (data) {
            const att = await GetAttributes(data) // get attributes

            // put all imagens together
            const loaded_images = await GetProductImages('storeTest_Images', `produtos/${data.id}/`)
            data.images = { cover: loaded_images.cover_img, images: [...loaded_images.images, loaded_images.cover_img] }

            setItem({...data, attributes: att})
            setLoading(false)
        }
    }
    const GetAttributes = async (data) => {
        const att = data.storeTest_attributes
        att.colors = JSON.parse(att.colors)
        att.size = JSON.parse(att.size)
        return att
    }

    // check if the product was evaluation
    const [isEvaluation, setIsEvaluation] = useState(false)

    // get similar products
    const [similarProducts, setSimilarProducts] = useState(null)
    const LoadSimilarProducts = async () => {
        const { data } = await supabase.rpc('get_similar_products', { produto_id: id })
        if (data) setSimilarProducts(data)
    }

    return (
        <DefaultPageLayout
            header={<Header/>}
            container={
                <section className={style.productPage}>
                    {loading && <LoadPageIndicator/>}
                    <article className={style.productDetails}>
                        <div className={style.imageContent}>
                            <ProductPageImages images={item && item.images || null } name={item?.name} />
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

