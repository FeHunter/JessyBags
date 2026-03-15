import style from './LoadPageIndicator.module.css'

export function LoadPageIndicator ({iconType, text}){

    const icon_type = {
        default: <i class="fa-solid fa-spinner fa-spin-pulse"></i>,
        product: <i class="fa-solid fa-parachute-box"></i>,
        checkout: <i class="fa-solid fa-dolly"></i>,
        user: <i class="fa-solid fa-user"></i>,
    }
    const animation = `${iconType}Animation`

    return (
        <section className={style.container}>
            <div className={style.centerContainer}>
                <span className={`${style.loadIcon} ${style[animation]}`} >
                    { iconType && icon_type[iconType] || icon_type.default }
                </span>
                { text && <p className={style.text}>{text}</p> }
            </div>
        </section>
    )
}