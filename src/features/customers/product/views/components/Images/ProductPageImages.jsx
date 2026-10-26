import style from './ProductPageImages.module.css'
import { useState } from 'react'

export function ProductPageImages ({ images = [], name }) {
    const [selectedImage, setSelectedImage] = useState(null)
    const viewImg = selectedImage && images.includes(selectedImage) ? selectedImage : images[0]

    return (
        <div className={style.images} >
            <div className={style.mainImageContent} >
                <img
                    className={style.mainImage}
                    src={viewImg}
                    alt={`product_${name}_img`}
                />
            </div>
            <div className={style.imagesSliderBtn}>
                {images.map((img, i) => {
                    return <img key={`img_product_${i}`}
                        className={style.sliderImage}
                        alt={`img_${name}_${img}`}
                        src={img}
                        onMouseEnter={()=> setSelectedImage(img)}
                        onFocus={()=> setSelectedImage(img)}
                        tabIndex={0}
                    />
                })
                }
            </div>
        </div>
    )
}
