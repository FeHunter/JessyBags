import { Shipping_Steps } from '../SHIPPING_STEPS_AND_MAPS'
import style from './ShippingProgressBar.module.css'

export function ShippingProgressBar({ current }) {

    const SHIPPING_STEPS = Shipping_Steps

    const stepIndex = (key) => SHIPPING_STEPS.findIndex((s) => s.key === key)
    const currentIdx = stepIndex(current)

    return (
        <div className={style.container}>
            <div className={style.progressBar}></div>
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
            }) }
        </div>
    )
}