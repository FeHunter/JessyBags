import { useEffect, useState } from "react";
import style from "./ProductPage.module.css";
import { Header } from "../../../components/Header/Header";
import { Footer } from "../../../components/Footer/Footer";
import { useParams } from "react-router-dom";
import { DefaultPageLayout } from '../../../components/default_page_layout/DefaultPageLayout'
import { ProductPageImages } from "./Images/ProductPageImages";
import { ProductPageDetails } from "./Details/ProductPageDetails";
import { EvaluationComments } from "./EvaluationComments/EvaluationComments";
import { LoadPageIndicator } from "../../../components/LoadIndicator/LoadPageIndicator";
import { ProductCard } from "../../../components/ProdcutCard/ProductCard";
import { useCachedResource } from "../../../services/reactQuery/useCachedResource";
import { uselookSugestContenxt } from "../../../contexts/LookSugestContext";
import { CalculateDiscountWithSalesTags } from "../../../utils/utils";

export function ProductPage (){

    const { id } = useParams()

    // CACHE - CONTROL
    const { data: item, isLoading } = useCachedResource('get_product_full', {id})
    const [images, setImages] = useState(null)
    const [isEvaluation, setIsEvaluation] = useState(true)

    // Context
    const { setSugestion } = uselookSugestContenxt()

    useEffect(()=>{
        if (item){
            // [...item.images, item.cover_img, item.segund_img]
            let all_images = []
            if (item.images) all_images = [...item.images]
            if (item.cover_img) all_images.push(item.cover_img)
            if (item.segund_img) all_images.push(item.segund_img)
            setImages(all_images)

            // Check product discount
            const { price_discount } = CalculateDiscountWithSalesTags(item?.sales_tags, item?.price)
            const discount = price_discount || item.price

            // Set item to Context
            if (item.similar_to_look && item.similar_to_look.length > 0){
                const looks_upt = [...item.similar_to_look]
                looks_upt.forEach((item) => {
                    item.img = getLookImage(item.look_id)
                    return item
                })
                const looks_sugestions = {main_item: {...item, price: discount}, looks: looks_upt }
                setSugestion(looks_sugestions)
            }else {
                setSugestion(null)
            }
        }
    },[item])

    const getLookImage = (look_id) => {
        if (!item.look_image) return null
        const img_url = item?.look_image.find((item) => item?.id == look_id)
        return img_url?.url || null
    }

    return (
        <DefaultPageLayout
            header={<Header/>}
            container={
                <section className={style.productPage}>
                    {isLoading && <LoadPageIndicator iconType={'product'} text={'Preparando...'} />}
                    {/* Do not render the details (name, price, stock) until
                        the product has loaded: rendering them with a null
                        item produced the "Nome do produto / R$NaN /
                        Sem estoque" placeholder. */}
                    {!isLoading && item &&
                        <article className={style.productDetails}>
                            <div className={style.imageContent}>
                                <ProductPageImages images={ images || [item?.cover_img] } name={item?.name} />
                            </div>
                            <div className={style.detailsContent}>
                                <ProductPageDetails item={item} />
                            </div>
                        </article>
                    }
                    {!isLoading && !item &&
                        <p>Produto indisponível.</p>
                    }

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
                            {/* <h2 className={style.subTitle}>Avaliações e Comentários</h2> */}
                            <EvaluationComments />
                        </article>
                    }
                </section>
            }
            footer={<Footer/>}
        />
    )
}
