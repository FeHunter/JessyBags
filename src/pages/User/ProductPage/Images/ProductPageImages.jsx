import { useEffect, useState } from 'react'
import style from './ProductPageImages.module.css'

export function ProductPageImages ({ images, name }) {
    const [viewImg, setViewImg] = useState(images?.cover)
    useEffect(()=>{
        setViewImg(images?.cover)
    }, [images])

    const selectImg = (img) => {
        setViewImg(img)
    }

    const img = "https://images.pexels.com/photos/28216688/pexels-photo-28216688.png"

    return (
        <div className={style.images}>
            <img src={viewImg || img} alt={`product_${name}_img`} className={style.mainImage} />
            <div className={style.imagesSliderBtn}>
                {images && images.images.map((img, i) => {
                    return <img key={`img_product_${i}`}
                        className={style.sliderImage}
                        alt={`img_${name}_${img}`}
                        src={img}
                        onClick={()=>{ selectImg(img) }}
                    />
                })
                }
            </div>
        </div>
    )
}