import { Footer } from '../../../components/Footer/Footer'
import { Header } from '../../../components/Header/Header'
import { OrderCard } from '../../../components/OrderCard/OrderCard'
import { DefaultPageLayout } from '../../../components/default_page_layout/DefaultPageLayout'
import style from './OrdersPage.module.css'
import { GetUser } from '../../../services/supabase/supabaseSiteAction'
// import { PopUpWindow } from '../../../components/Windows/PopUp/PopUpWindow'
import { supabase } from '../../../services/supabase/supabaseClient'
import { useEffect, useState } from 'react'

export function OrdersPage () {

    const { data: user } = GetUser()
    const [orders, setOrders] = useState(null)
    
    useEffect(()=>{
        if (user) GetOrders()
    },[user])
    
    async function GetOrders() {
        const { data, error } = await supabase.rpc('get_user_orders', { p_user_uid: user?.id })
        if (error) throw error
        if (data){
            setOrders(data)
        }
    }

    return (
        <DefaultPageLayout
            header={<Header/>}
            container={
                <main className={style.container}>
                    <div className={style.header}>
                        <h2>Meus Pedidos</h2>
                    </div>
                    <article className={style.section}>
                        <div className={style.orderList}>
                            {orders && orders.map((order, i) => {
                                return <OrderCard order={order} key={`order_${i}`} />
                            })}
                        </div>
                    </article>
                </main>
            }
            footer={<Footer/>}
        />
    )
}