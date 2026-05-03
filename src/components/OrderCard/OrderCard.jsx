import style from './OrderCard.module.css'
import { ConvertCentsToReal, ConverterParaReal, GetCharOfString } from '../../utils/utils'
import { toast } from 'react-toastify'
import { PopUpWindow } from '../Windows/PopUp/PopUpWindow'
import { useState } from 'react'
import { ButtonToConfirm } from '../Buttons/Buttons'
import { SuapbaseCallEdgeFunction } from '../../services/supabase/supabaseEdgeFunctionsCall'
import { ShippingProgressBar } from '../Shipping/ShippingProgressBar/ShippingProgressBar'
import CancelOrderCountdown from './CancelOrderCountdown'

export function OrderCard ({order, onSendMessage}) {

    // Shipping as a product list
    const shippingProduct ={
        product_name: order.shipping.carrier_name,
        unit_price: order.shipping.shipping_price * 100,
    }
    const [popUp, setPopUp] = useState({
        cancelOrder: false,
        cancelPaidOrder: false
    })
    const [buttonPanel, setButtonPanel] = useState('default') // default, message

    const CancelPaidOrder = async () => {
        try {
            const obj = {
                order_nsu: order.order_nsu,
            }
            const resp = await SuapbaseCallEdgeFunction ('cancelPaidOrder', JSON.stringify(obj))
            console.log('cancel paid order: ', resp)
        }catch (err) {
            toast('Erro ao cancelar pedido. Tente novamente mais tarde.')
        }finally {
            window.location.reload()
        }
    }
    const deleteOrder = async () => {
        try {
            const obj = {
                order_nsu: order.order_nsu,
                products: order.itens.map((item) => { return { item_id: item.product_id, quantity: item.quantity } } )
            }
            const resp = await SuapbaseCallEdgeFunction ('deleteOrde', JSON.stringify(obj))
        }catch (err) {
            toast('Erro ao cancelar pedido. Tente novamente mais tarde.')
        }finally {
            window.location.reload()
        }
    }
    const goToCheckOut = () => {
        if (order.payment_url) {
            window.open(order.payment_url, '_self')
        }else {
            toast('URL de pagamento não encontrada. Delete pedido e tente novamente.')
        }
    }
    const viewReceipt = () => {
        if (order.receipt_url) window.open(order.receipt_url, '_blank')
    }
    const isWithinSevenDays = () => {
        if (order.shipping?.estimated_delivery_date){
            const createdAt = new Date(order.shipping?.estimated_delivery_date)
            const now = new Date()
            const diffInMs = now - createdAt
            const diffInDay = diffInMs / (1000 * 60 * 60 * 24)
            return diffInDay <= 7
        }else {
            // If the delivery date is not found, return true
            return true
        }
    }
    const productCard = (item, i) => {
        const isShipping = item.cover_img ? false : true
        return (
            <div
                key={`order_product_${item.product_name}_${i}`}
                title={ isShipping && `Transporte: ${item?.product_name}` || `Pedido: ${item?.product_name}, quantidade: ${item?.quantity}` }
                className={style.productCard}
            >
                { !isShipping
                    && <img className={style.productCardImage} src={item.cover_img} />
                    || <span className={style.ProductShippingIcon}> <i class="fa-solid fa-truck"></i> </span>
                }
                <div className={style.productCardText}>
                    <p>{GetCharOfString(item.product_name, 15)}</p>
                    <p>{ConverterParaReal(ConvertCentsToReal(item.unit_price))}</p>
                    <p>{item.quantity}</p>
                </div>
            </div>
        )
    }
    function isExpired() {
        const now = Date.now()
        const target = new Date(order.expires_at).getTime()
        return now >= target
    }

    return (
        <section className={style.container}>
            {/* Header */}
            <div className={style.header}>
                { isExpired() ?
                    <div className={style.headerText}>
                        <p className={style.date}>{new Date(order.created_at).toLocaleString('pt-BR', { dateStyle: 'medium', timeStyle: 'short' }) } </p>
                        <p className={style.orderNSU}>{order.order_nsu}</p>
                    </div>
                    :
                    <p className={style.cacenlOrderTimer} >
                        Pedido expira em: &nbsp; <CancelOrderCountdown expires_at={order.expires_at} />
                    </p>
                }
                {/* Cancel button */}
                {order.paymente_status !== 'paid'
                    ? <button type="button" className={style.headerButton} onClick={()=>{ setPopUp((prev) => ({...prev, cancelOrder: true})) }} >Cancelar</button>
                    : <button type="button" className={style.headerButton} onClick={viewReceipt} title='Abrir recibo de pagamento' ><i class="fa-solid fa-file-invoice-dollar"></i></button>
                }
            </div>
            {/* Body */}
            <div className={style.body}>
                <div className={style.orderInfo}>
                    <p className={style.orderInfoText}>
                        <i class="fa-solid fa-coins"></i> Pagamento: <></>
                        {order.paymente_status === 'paid'
                            && <span style={{color: 'green'}}> {`${order.capture_method}`.toUpperCase()} </span>
                            || <span style={{color: 'tomato'}}> Pendente </span>
                        }
                    </p>
                    { order.paymente_status === 'paid'
                        && <ShippingProgressBar current={order.shipping.status} estimated_delivery_date={order.shipping?.estimated_delivery_date} />
                    }
                </div>
                <div className={style.productList}>
                    {order.itens && [...order.itens, shippingProduct].map((item, i) => {
                        return productCard(item, i)
                    })}
                </div>
            </div>
            {/* Footer */}
            <div className={style.footer}>
                {order.paymente_status !== 'paid'
                    ?
                    // Button to finish checkout
                        <button type="button" title='Finalizar Compra' className={style.button} onClick={()=>{ goToCheckOut() }}>
                            Finalizar Compra <i class="fa-solid fa-basket-shopping"></i>
                        </button>
                    : (
                        buttonPanel === 'default' &&
                        <>{
                            order.shipping.status !== 'DELIVERED'
                            && <>
                                {/* Plus + More options */}
                                { (order.shipping.status !== "SHIPPED"  && order.shipping.status !== "CANCELED" && isWithinSevenDays() )  &&  // Hide the option to cancel while in transit
                                    <button type="button" className={style.button} title='Outras opções' onClick={()=>{ setButtonPanel('message') }} >
                                        <i class="fa-solid fa-plus"></i>
                                    </button>
                                }
                                {/* Shipping track */}
                                { (order.shipping.status !== 'CREATED' && order.shipping?.tracking_url) && // Hide button to track on first created orde
                                    <button type="button" className={style.button} title='Rastrear Entrega'
                                        onClick={()=>{
                                            if (order.shipping?.tracking_url) window.open(order.shipping?.tracking_url, '_blank')
                                        }}
                                    >
                                        <i class="fa-solid fa-truck-fast"></i> Transportadora
                                    </button>
                                }
                                {/* Message */}
                                <button type="button" className={style.button} title='Mensagem via WhatsApp' onClick={onSendMessage}>
                                    <i class="fa-brands fa-whatsapp"></i> Mensagem
                                </button>
                            </>
                            ||<>
                                {/* Button to more options, show cancel option */}
                                { isWithinSevenDays() && // Allow to client to cancel order within 7 days
                                    <button type="button" className={style.button} title='Outras opções' onClick={()=>{ setButtonPanel('message') }} >
                                        <i class="fa-solid fa-plus"></i>
                                    </button>
                                }
                                {/* Rate */}
                                <button type="button" className={style.button} title='Avaliar produtos do pedido'>
                                    <i class="fa-solid fa-star-half-stroke"></i> Avaliar
                                </button>
                            </>
                        }</>
                    || buttonPanel === 'message' && 
                        <>
                            {/* Return options */}
                            <button type="button" className={style.button} title='Voltar a opções anteriores' onClick={()=>{ setButtonPanel('default') }}>
                                <i class="fa-solid fa-caret-left"></i>
                            </button>
                            {/* Show button to cancel */}
                            { (isWithinSevenDays() && order.shipping.status !== 'CANCELED' ) &&
                                /* Pedido so pode ser cancelado contato da data da entrega 7 dias */
                                <button type="button" className={style.button}
                                    title='Solicitar cancelamento da compra no prazo de sete dias.'
                                    onClick={()=>{
                                        setPopUp((prev) => ({...prev, cancelPaidOrder: true}))
                                    }}
                                >
                                    Cancelar Compra
                                </button>
                            }
                        </>
                    )
                }
            </div>

            {/* CANCEL ORDER - BEFORE PAYMENT */}
            <PopUpWindow
                customStyle={style.cancelOrderPopUpWindow}
                title={'Cancelar Pedido'}
                toggle={popUp.cancelOrder}
                onClose={()=>{ setPopUp((prev) => ({...prev, cancelOrder: false})) }}
            >
                <div className={style.cancelOrderPanel}>
                    <p>Tem certeza que deseja cancelar o pedido {order.order_nsu}?</p>
                    <p><strong>Atenção:</strong> Esta ação não poderá ser desfeita.</p>
                    <ButtonToConfirm type={'button'} title={`Sim, cancelar pedido`} icon={"Sim, cancelar pedido"} onClick={deleteOrder} />
                    <ButtonToConfirm type={'button'} title={`Não, voltar`} icon={"Não, voltar"} onClick={()=>{ setPopUp((prev) => ({...prev, cancelOrder: false})) }} />
                </div>
            </PopUpWindow>
            {/* CANCEL ORDER - AFTER PAYMENT */}
            <PopUpWindow
                customStyle={style.cancelOrderPopUpWindow}
                title={'Cancelar Compra'}
                toggle={popUp.cancelPaidOrder}
                onClose={()=>{ setPopUp((prev) => ({...prev, cancelPaidOrder: false})) }}
            >
                <div className={style.cancelOrderPanel}>
                    <p>Tem certeza que deseja cancelar o compra {order.order_nsu}?</p>
                    <p><strong>Atenção:</strong> Esta ação não poderá ser desfeita.</p>
                    <p> Você tem o direito de cancelar a compra dentro do prazo de 7 dias após ter recebido seu(s) produto(s). </p>
                    <p>
                        Mas, para isso, você deve realizar a postagem de volta do produto conforme acordado no momento da compra. <br/>
                        Assim que você posta o objeto para devolução, o reembolso será efetuado.
                    </p>
                    <ButtonToConfirm type={'button'} title={`Sim, cancelar a compra`} icon={"Sim, cancelar a compra"} onClick={CancelPaidOrder} />
                    <ButtonToConfirm type={'button'} title={`Não cancelar`} icon={"Não cancelar"} onClick={()=>{ setPopUp((prev) => ({...prev, cancelPaidOrder: false})) }} />
                </div>
            </PopUpWindow>
        </section>
    )
}