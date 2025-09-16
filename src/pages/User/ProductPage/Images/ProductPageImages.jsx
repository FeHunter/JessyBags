import style from './ProductPageImages.module.css'

export function ProductPageImages ({ images }) {
    return (
        <div className={style.images}>
            <img src={images[0]} alt="" className={style.mainImage} />
            <div className={style.imagesSliderBtn}>
                <img src={images[1]} alt="" className={style.sliderImage} />
                <img src={images[2]} alt="" className={style.sliderImage} />
            </div>
        </div>
    )
}