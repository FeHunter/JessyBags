import { Footer } from '../../../components/Footer/Footer'
import { FormInputField } from '../../../components/Forms/FormInputField'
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
                            <OrderCard />
                            <OrderCard />
                            <OrderCard />
                        </div>
                    </article>
                </main>
            }
            footer={<Footer/>}
        />
    )
}