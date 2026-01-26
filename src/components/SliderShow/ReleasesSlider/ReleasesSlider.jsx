import { useEffect, useState } from 'react'
import { ProdcutCard } from '../../ProdcutCard/ProdcutCard'
import style from './ReleasesSlider.module.css'
import { SelectOnTableWhere } from '../../../services/supabase/supabaseActions'
import { supabase } from '../../../services/supabase/supabaseClient'
import { Button } from '../../default/buttons/Buttons'
import { useNavigate } from 'react-router-dom'
import PagesRoutes from '../../../assets/PagesRoutes'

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
                    return <ProdcutCard key={`product_item_${i}`} item={p} />
                })}
            </div>
        </section>
    )
}