import { useEffect, useState } from 'react'
import style from './ReleasesSlider.module.css'
import { useNavigate } from 'react-router-dom'
import { ProductCard } from '../../ProdcutCard/ProductCard'
import { useCachedResource } from '../../../services/reactQuery/useCachedResource'

export function ReleasesSlider (){

    // CACHE-CONTROL
    const { data, isLoading, error } = useCachedResource('get_latest_products')

    const navigate = useNavigate()
    const [products, setProducts] = useState(data)

    useEffect(()=>{
        if (!isLoading) setProducts(data)
    }, [data, isLoading])

    return (
        <section className={style.container}>
            <div className={style.header}>
            <span className={style.highlightIcon}> <i class="fa-solid fa-star"></i> </span>
                <button
                    className={style.AllProductsBTN}
                    onClick={()=>{ navigate('/Lista-De-Produtos/none') }}
                    title='Ver todos os produtos.'
                >
                    <h2 className={style.title}>Últimas peças... ver mais.</h2>
                </button>
            </div>
            <div className={style.body}>
                {products && products.map((p, i) => {
                    return <ProductCard key={`product_item_${i}`} item={p}  />
                })}
            </div>
        </section>
    )
}