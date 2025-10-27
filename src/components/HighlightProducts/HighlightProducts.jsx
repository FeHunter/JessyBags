import style from './HighlightProducts.module.css'

export function HighlightProducts ({item, onClick}) {

    const bannerImg = "https://images.pexels.com/photos/28216688/pexels-photo-28216688.png"

    return (
        <div
            onClick={onClick}
            className={style.container}
            style={{ backgroundImage: `URL("${item && item.cover_img || bannerImg}")` }}
        >
            {item && <p className={style.name}>{item.name}</p>}
        </div>
    )
}