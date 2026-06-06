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

    return (
        <section className={style.container}>
            <div className={style.header}>
                <ButtonTitle
                    icon={ <i class="fa-solid fa-forward"></i> }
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