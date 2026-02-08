import { useEffect, useState } from 'react'
import { Footer } from '../../../components/Footer/Footer'
import { Header } from '../../../components/Header/Header'
import { OrderCard } from '../../../components/OrderCard/OrderCard'
import { DefaultPageLayout } from '../../../components/default_page_layout/DefaultPageLayout'
import style from './OrdersPage.module.css'
import { SelectOnTableWhere } from '../../../services/supabase/supabaseActions'
import { GetUser } from '../../../services/supabase/supabaseSiteAction'
import { PopUpWindow } from '../../../components/Windows/PopUp/PopUpWindow'

export function OrdersPage () {

    const user = GetUser()

    const [orders, setOrders] = useState(null)

    useEffect(()=>{
        if (user && orders == null) LoadOrders()
    },[user])

    const LoadOrders = async () => {
        const data = await SelectOnTableWhere('storeTest_orders', `*, storeTest_order_item(*, storeTest_itens(cover_img)), storetest_shipping(carrier_name, shipping_price) `, 'user_id', user.id, false)
        // Get loaded orders, then organize obj with products
        if (data) {
            const _orders = []
            let _itens = []
            for (const order of data){
                for (const item of order.storeTest_order_item){
                    const loaded_item = {
                        name: item.product_name,
                        quantity: item.quantity,
                        price: item.unit_price,
                        img: item.storeTest_itens.cover_img
                    }
                    _itens.push(loaded_item)
                }
                _itens.push({
                    name: order.storetest_shipping.carrier_name,
                    price: Math.round(parseFloat(order.storetest_shipping.shipping_price) * 100),
                    quantity: 1
                }) // create obj item to shipping
                _orders.push({...order, itens: _itens})
                _itens = []
            }
            setOrders(_orders)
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