import { useEffect, useState } from 'react'
import { Footer } from '../../../components/Footer/Footer'
import { Header } from '../../../components/Header/Header'
import { OrderCard } from '../../../components/OrderCard/OrderCard'
import { DefaultPageLayout } from '../../../components/default_page_layout/DefaultPageLayout'
import style from './OrdersPage.module.css'
import { SelectOnTableWhere } from '../../../services/supabase/supabaseActions'
import { GetUser } from '../../../services/supabase/supabaseSiteAction'

export function OrdersPage () {

    const user = GetUser()

    const [orders, setOrders] = useState(null)

    useEffect(()=>{
        if (user && orders == null) LoadOrders()
    },[user])

    const LoadOrders = async () => {
        const data = await SelectOnTableWhere('storeTest_orders', '*, storeTest_order_item(*)', 'user_id', user.id, false)
        if (data) setOrders(data)
    }

    return (
        <DefaultPageLayout
            header={<Header/>}
            container={
                <main className={style.container}>
                    <div className={style.header}>
                        <span style={{display: 'flex', alignItems: 'center'}}>
                            <i className="fa-solid fa-magnifying-glass"></i>
                            <input className={style.input} type="text" placeholder='pesquisar' />
                        </span>
                        <select name="" id="">
                            <option value="default">Padrão</option>
                            <option value="default">Mais Recentes</option>
                            <option value="default">Mais Antigos</option>
                        </select>
                    </div>
                    <article className={style.section}>
                        <h2>Meus Pedidos</h2>
                        <div className={style.orderList}>
                            {orders && orders.map((order, i) => {
                                return <span key={`order_$`}><OrderCard order={order} /></span>
                            })}
                        </div>
                    </article>
                </main>
            }
            footer={<Footer/>}
        />
    )
}