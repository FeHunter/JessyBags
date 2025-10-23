import style from './LoadIndicator.module.css'

export function LoadIndicator ({msg}) {

    return (
        <section className={style.loadBackground}>
            <span className={style.loadingIcon}> <i class="fa-solid fa-spinner fa-spin-pulse"></i> </span>
            {msg && <p className={style.msg}>{msg}</p>}
        </section>
    )
}