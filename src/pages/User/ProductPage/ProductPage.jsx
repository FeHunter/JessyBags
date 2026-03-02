import { useEffect, useState } from "react";
import style from "./ProductPage.module.css";
import { Header } from "../../../components/Header/Header";
import { Footer } from "../../../components/Footer/Footer";
import { useParams } from "react-router-dom";
import { DefaultPageLayout } from '../../../components/default_page_layout/DefaultPageLayout'
import { ProductPageImages } from "./Images/ProductPageImages";
import { ProductPageDetails } from "./Details/ProductPageDetails";
import { EvaluationComments } from "./EvaluationComments/EvaluationComments";
import { SelectOnTableWhere } from "../../../services/supabase/supabaseActions";
import { supabase } from "../../../sefrvices/supabase/supabaseClient";
import { GetProductImages } from "../../../services/supabase/supabaseSiteAction";
import { LoadPageIndicator } from "../../../components/LoadIndicator/LoadPageIndicator";
import { ProductCard } from "../../../components/ProdcutCard/ProductCard";
import { useCachedResource, useCachedResourceFrontTableSelect } from "../../../services/reactQuery/useCachedResource";

export function ProductPage (){

    const { id } = useParams()

    // CACHE - CONTROL
    const { data: item, isLoading } = useCachedResource('get_product_full', {id})
    // const { data: item, isLoading } = useCachedResourceFrontTableSelect(`storeTest_itens_${id}`, 60, 'storeTest_itens', '*, storeTest_attributes(*)', 'id', id)
    // console.log(item)

    // const [item, setItem] = useState(null)
    const [isEvaluation, setIsEvaluation] = useState(false)
    
    // USE EFFECTS
    useEffect(()=>{
        // LoadProduct()
        // LoadSimilarProducts()
    },[])

    // FUNCTIONS
    const LoadProduct = async () => {
        if (item) {
            // put all imagens together
            const loaded_images = await GetProductImages('storeTest_Images', `produtos/${data.id}/`)
            data.images = { cover: loaded_images.cover_img, images: [...loaded_images.images, loaded_images.cover_img] }
            setItem({...data, attributes: att})
            // setLoading(false)
        }
    }

    return (
        <DefaultPageLayout
            header={<Header/>}
            container={
                <section className={style.productPage}>
                    {isLoading && <LoadPageIndicator iconType={'product'} text={'Preparando...'} />}
                    <article className={style.productDetails}>
                        <div className={style.imageContent}>
                            <ProductPageImages images={item && [item.cover_img] || [] } name={item?.name} />
                        </div>
                        <div className={style.detailsContent}>
                            <ProductPageDetails item={item} />
                        </div>
                    </article>

                    <article className={style.about}>
                        <h2 className={style.subTitle}>Descrição</h2>
                        <p className={style.aboutText} style={{ whiteSpace: 'pre-line' }}>
                            {item && item.about}
                        </p>
                    </article>

                    <article className={style.similarProducts}>
                        <h2 className={style.subTitle}>Você pode gostar</h2>
                        <div className={style.similarProductsList}>
                            {item && item.similar.map((item, i) => {
                                return <ProductCard key={`similar_product_${i}`} item={item}  />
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

