import style from './LoadPageIndicator.module.css'

export function LoadPageIndicator (){
    return (
        <section className={style.container}>
            <span className={style.loadIcon}> <i class="fa-solid fa-spinner fa-spin-pulse"></i> </span>
        </section>
    )
}