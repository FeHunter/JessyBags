import style from './ShippingProgressBar.module.css'

export function ShippingProgressBar({ current }) {

    const SHIPPING_STEPS = [
        { key: "CREATED",          label: "Recebido",             icon: <i class="fa-solid fa-boxes-packing"></i> },
        { key: "LABEL_GENERATED",  label: "Em Trânsito",        icon: <i class="fa-solid fa-truck-fast"></i> },
        { key: "DELIVERED",        label: "Entregue",           icon: <i class="fa-solid fa-clipboard-check"></i> },
    ]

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
                        <div className={done && style.cardIconDone || style.cardIcon } >
                            {done && !active ? <i class="fa-solid fa-check"></i> : step.icon}
                        </div>
                        <p className={style.cardLabel} style={{ color: !done && "#94a3b8" }} >
                            {step.label}
                        </p>
                    </div>
                )
            }) }
        </div>
    )
}