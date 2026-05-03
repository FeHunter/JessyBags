import { Footer } from '../../../components/Footer/Footer'
import { Header } from '../../../components/Header/Header'
import { OrderCard } from '../../../components/OrderCard/OrderCard'
import { DefaultPageLayout } from '../../../components/default_page_layout/DefaultPageLayout'
import style from './OrdersPage.module.css'
import { GetUser } from '../../../services/supabase/supabaseSiteAction'
// import { PopUpWindow } from '../../../components/Windows/PopUp/PopUpWindow'
import { supabase } from '../../../services/supabase/supabaseClient'
import { useEffect, useState } from 'react'
import { SanitizePhoneNumber } from '../../../utils/utils'
import { useCachedResource } from '../../../services/reactQuery/useCachedResource'
import { toast, ToastContainer } from 'react-toastify'

export function OrdersPage () {

    // CACHE CONTROL
    const { data: site } = useCachedResource('home_config')
    const { data: user } = GetUser()

    const [orders, setOrders] = useState(null)
    
    useEffect(()=>{
        if (user) GetOrders()
    },[user])
    
    async function GetOrders() {
        const { data, error } = await supabase.rpc('get_user_orders', { p_user_uid: user?.id })
        if (error) throw error
        if (data){
            const sortedOrders = [...data].sort(
            (a, b) => new Date(b.created_at) - new Date(a.created_at)
            )
            setOrders(sortedOrders)
        }
    }
    function SendMessage (order) {
        if (site && site?.social_networks?.phone.link){
            const phoneNumber = SanitizePhoneNumber(site?.social_networks?.phone.link)
            const msg = `Olá, sou ${user?.defaultUserName}. Estou enviando esta mensagem para falar sobre o pedido *${order.order_nsu}*.`
            const whatsapp_link = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(msg)}`
            window.open(whatsapp_link, '_blank')
        }else {
            toast("Algo deu errado ao enviar a mensagem, tente novamente mais tarde ou envie-nos um e-mail.")
        }
    }

    return (
        <DefaultPageLayout
            header={<Header/>}
            container={
                <main className={style.container}>
                    <ToastContainer />
                    <div className={style.header}>
                        <h2>Meus Pedidos</h2>
                    </div>
                    <article className={style.section}>
                        <div className={style.orderList}>
                            {orders && orders.map((order, i) => {
                                return (
                                    <OrderCard
                                        key={`order_${i}`}
                                        order={order}
                                        onSendMessage={()=>{ SendMessage(order) }}
                                    />
                                )
                            })}
                        </div>
                    </article>
                </main>
            }
            footer={<Footer/>}
        />
    )
}