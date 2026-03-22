import { Shipping_Steps } from '../SHIPPING_STEPS_AND_MAPS'
import style from './ShippingProgressBar.module.css'

export function ShippingProgressBar({ current, estimated_delivery_date }) {

    const SHIPPING_STEPS = Shipping_Steps
    const stepIndex = (key) => SHIPPING_STEPS.findIndex((s) => s.key === key)
    const currentIdx = stepIndex(current)

    return (
        <div className={style.container}>
            <div className={style.progressBar}></div>
            <div className={style.statusContainer}>
                { SHIPPING_STEPS.map((step, i) => {
                    const done   = i <= currentIdx
                    const active = i === currentIdx
                    return (
                        <div key={step.key} className={style.card}>
                            <div className={`${done && style.cardIconDone || style.cardIcon} ${active && style.cardActived} `} >
                                {done && !active ? <i class="fa-solid fa-check"></i> : step.icon}
                            </div>
                            <p className={done && style.cardLabelDone || style.cardLabel} >
                                {step.label}
                            </p>
                        </div>
                    )
                })}
            </div>
            {
                estimated_delivery_date &&
                <p className={style.estimatedDelivery}>
                    { current !== "DELIVERED" && 'Previsão de Entrega: ' || 'Entregue: '}
                    <span className={style.estimatedDeliveryDate}>{ new Date(estimated_delivery_date).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric'}) }</span>
                </p>
            }
        </div>
    )
}