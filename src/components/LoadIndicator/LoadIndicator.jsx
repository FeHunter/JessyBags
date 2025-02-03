import style from './LoadIndicator.module.css'

export function LoadIndicator () {

    return (
        <section className={style.loadBackground}>
            <div className={style.backgroundLeft}>.</div>
            <span className={style.loadingIcon}> <i class="fa-solid fa-spinner fa-spin-pulse"></i> </span>
            <div className={style.backgroundRight}>.</div>
        </section>
    )
}