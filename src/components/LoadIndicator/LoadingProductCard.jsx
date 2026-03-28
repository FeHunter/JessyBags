import style from './LoadingProductCard.module.css'

export function LoadingProductCard ({ isList = false }) {
    return (
        <div className={style.card} style={{ width: isList ? '40%' : '90%' }} >
            <div className={style.image} />
            <div className={style.content}>
                <div className={style.title} />
                <div className={style.text} />
                <div className={style.textShort} />

                <div className={style.footer}>
                <div className={style.button} />
                <div className={style.button} />
                </div>
            </div>
        </div>
    )
}