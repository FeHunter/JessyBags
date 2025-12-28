import { useLocation, useNavigate } from 'react-router-dom'
import style from './PaymentConfirmed.module.css'
import { useEffect, useState } from 'react'
import { DefaultPageLayout } from '../../../components/default_page_layout/DefaultPageLayout'
import { Header } from '../../../components/Header/Header'
import { Footer } from '../../../components/Footer/Footer'
import { Button } from '../../../components/default/buttons/Buttons'
import PagesRoutes from '../../../assets/PagesRoutes'
import { GetUser } from '../../../services/supabase/supabaseSiteAction'
import { ButtonToConfirm } from '../../../components/Buttons/Buttons'

export function PaymentConfirmed () {

    const user = GetUser()

    // Get URL params if needed
    const location = useLocation()
    const params = new URLSearchParams(location.search)
    const paymentStatus = {
        orderNsu: params.get('order_nsu'),
        transactionNsu: params.get('transaction_nsu'),
        receiptUrl: params.get('receipt_url')
    }

    const navigate = useNavigate()

    return (
        <DefaultPageLayout
            header={<Header/>}
            container={
                <main className={style.container}>
                    <h2 className={style.title}>Parabéns, {user.user_metadata.displayName}, seu pagamento foi confirmado! <i class="fa-regular fa-face-laugh-wink"></i></h2>
                    <span className={style.receipt}>
                        <i class="fa-solid fa-receipt"></i>
                        <a href={paymentStatus.receiptUrl} target="_blank" rel="noopener noreferrer">Ver Recibo</a>
                    </span>
                    <p className={style.infoText}>
                        <i class="fa-solid fa-cart-flatbed-suitcase"></i>
                        Todos os detalhes sobre sua compra estarão disponíveis em sua página de pedidos, acesse para acompanhar suas compras.
                    </p>
                    <p className={style.infoText}>
                        <i class="fa-regular fa-envelope"></i>
                        Iremos enviar os detalhes de sua compra para o seu e-mail e em breve sua compra estará com você, obrigado por confiar na gente.
                    </p>
                    <Button label={'Minhas Compras'} onClick={()=>{ navigate(PagesRoutes.Orders) }} />
                </main>
            }
            footer={<Footer/>}
        />
    )
}