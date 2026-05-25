import style from './BannerCache.module.css'

export function BannerCache () {

    const text = {
        title: 'Aceitar Cookies / Uso de cache',
        text: 'Aceitar os usos de cookies/cache para um melhor desempenhos e usabilidade do site.',
    }

    return (
        <div className={style.container} >
            <div className={style.textArea} >
                <p> {text.title} </p>
                <p> {text.text} </p>
                <button className={style.readBtn} >Temos de cookies e cache</button>
            </div>
            <div className={style.BtnsArea} >
                <button className={style.acceptBtn} >Aceitar</button>
                <button className={style.DenyBtn} >Recusar</button>
            </div>
        </div>
    )
}