import { useEffect, useState } from 'react'
import style from './ReleasesSlider.module.css'
import { useNavigate } from 'react-router-dom'
import { ProductCard } from '../../ProdcutCard/ProductCard'
import { useCachedResource } from '../../../services/reactQuery/useCachedResource'
import { ButtonTitle } from '../../Buttons/Buttons'

export function ReleasesSlider (){

    // CACHE-CONTROL
    const { data, isLoading, error } = useCachedResource('get_latest_products')

    const navigate = useNavigate()
    const [products, setProducts] = useState(data)

    useEffect(()=>{
        if (!isLoading) setProducts(data)
    }, [data, isLoading])

    // Do not render an empty section (e.g. the "coleção de inverno"
    // section on the home page) when there are no products to show.
    // NOTE: the seasonal titles/copy shown around this section are
    // DB-driven via home_config in Supabase and still need a DB update
    // by Felipe ("Promoção de Outono" / "coleção de inverno" -> current
    // season); this change only stops the empty section from rendering.
    if (isLoading || !products || products.length === 0) return null

    return (
        <section className={style.container}>
            <div className={style.header}>
                <ButtonTitle
                    icon={ <i className="fa-solid fa-forward"></i> }
                    title={'Explorar todos os produtos'}
                    label={'Explorar opções'}
                    onClick={()=>{ navigate('/Lista-De-Produtos/none') }}
                />
            </div>
            <div className={style.body}>
                {products && products.map((p, i) => {
                    return <ProductCard key={`product_item_${i}`} item={p}  />
                })}
            </div>
        </section>
    )
}
