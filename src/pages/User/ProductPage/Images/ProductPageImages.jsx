import { useEffect, useState } from 'react'
import style from './ProductPageImages.module.css'

export function ProductPageImages ({ images, name }) {

    const [viewImg, setViewImg] = useState(images[0])
    useEffect(()=>{
        setViewImg(images[0])
    }, [images])

    const selectImg = (img) => {
        setViewImg(img)
    }

    return (
        <div className={style.images}>
            <img src={viewImg} alt={`product_${name}_img`} className={style.mainImage} />
            <div className={style.imagesSliderBtn}>
                {images && images.map((img, i) => {
                    return <img key={`img_product_${i}`}
                        className={style.sliderImage}
                        alt={`img_${img}`}
                        src={img}
                        onClick={()=>{ selectImg(img) }}
                    />
                })}
            </div>
        </div>
    )
}