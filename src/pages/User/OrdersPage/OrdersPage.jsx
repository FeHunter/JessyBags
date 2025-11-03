import { Footer } from '../../../components/Footer/Footer'
import { Header } from '../../../components/Header/Header'
import { OrderCard } from '../../../components/OrderCard/OrderCard'
import { DefaultPageLayout } from '../../../components/default_page_layout/DefaultPageLayout'
import style from './OrdersPage.module.css'

export function OrdersPage () {
    return (
        <DefaultPageLayout
            header={<Header/>}
            container={
                <main className={style.container}>
                    <article className={style.section}>
                        <h2>Meus Pedidos</h2>
                        <div className={style.orderList}>
                            <OrderCard />
                        </div>
                    </article>
                </main>
            }
            footer={<Footer/>}
        />
    )
}