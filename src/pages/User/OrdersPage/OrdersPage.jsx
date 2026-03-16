import { Footer } from '../../../components/Footer/Footer'
import { Header } from '../../../components/Header/Header'
import { OrderCard } from '../../../components/OrderCard/OrderCard'
import { DefaultPageLayout } from '../../../components/default_page_layout/DefaultPageLayout'
import style from './OrdersPage.module.css'
import { GetUser } from '../../../services/supabase/supabaseSiteAction'
// import { PopUpWindow } from '../../../components/Windows/PopUp/PopUpWindow'
import { useCachedAdminRPC, useCachedRPC } from '../../../services/reactQuery/useCachedResource'
import { supabase } from '../../../services/supabase/supabaseClient'
import { useEffect } from 'react'

export function OrdersPage () {

    const { data: user } = GetUser()
    
    useEffect(()=>{
        if (user) GetOrders()
    },[user])
    
    async function GetOrders() {
        const { data: orders }  = await CallRPCFunction('get_user_orders', { p_user_uid: user?.id })
        console.log(orders)
    }

    async function CallRPCFunction(function_name, params = {}) {
        const { data, error } = await supabase.rpc(function_name, params)
        if (error) throw error
        return data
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
                            {/* {orders && orders.map((order, i) => {
                                return <OrderCard order={order} key={`order_${i}`} />
                            })} */}
                        </div>
                    </article>
                </main>
            }
            footer={<Footer/>}
        />
    )
}