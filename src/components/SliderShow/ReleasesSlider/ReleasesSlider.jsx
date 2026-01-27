import { useEffect, useState } from 'react'
import style from './ReleasesSlider.module.css'
import { supabase } from '../../../services/supabase/supabaseClient'
import { useNavigate } from 'react-router-dom'
import { ProductCard } from '../../ProdcutCard/ProductCard'

export function ReleasesSlider (){

    const navigate = useNavigate()

    const [products, setProducts] = useState([])
    useEffect(()=>{ loadProducts() },[])
    const loadProducts = async () => {
        // Thist RPC function doesn't return product with no stock or unavailable status 
        const { data } = await supabase.rpc('get_latest_products', { limit_count: 3 })
        if (data) setProducts(data)
    }

    return (
        <section className={style.container}>
            <div className={style.header}>
                <h2 className={style.title}>Lançamentos</h2>
                <div className={style.buttonsContent}>
                    <button className={style.button} onClick={()=>{ navigate('/Lista De Produtos/none') }} >Ver todos...</button>
                </div>
            </div>
            <div className={style.body}>
                {products.length != 0 && products.map((p, i) => {
                    return <ProductCard key={`product_item_${i}`} item={p}  />
                })}
            </div>
        </section>
    )
}