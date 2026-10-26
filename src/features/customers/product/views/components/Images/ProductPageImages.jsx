import style from './ProductPageImages.module.css'
import { useState } from 'react'

export function ProductPageImages ({ images = [], name }) {
    const [selectedImage, setSelectedImage] = useState(null)
    const [isZoomed, setIsZoomed] = useState(false)
    const [zoomPosition, setZoomPosition] = useState({ x: 50, y: 50 })
    const viewImg = selectedImage && images.includes(selectedImage) ? selectedImage : images[0]

    const handleImageMouseMove = event => {
        const image = event.currentTarget.querySelector('img')
        if (event.target !== image) return

        setZoomPosition({
            x: Math.max(0, Math.min(100, (event.nativeEvent.offsetX / image.offsetWidth) * 100)),
            y: Math.max(0, Math.min(100, (event.nativeEvent.offsetY / image.offsetHeight) * 100)),
        })
    }

    return (
        <div className={style.images} >
            <div
                className={`${style.mainImageContent} ${isZoomed ? style.zoomed : ''}`}
                onMouseEnter={() => setIsZoomed(true)}
                onMouseMove={handleImageMouseMove}
                onMouseLeave={() => setIsZoomed(false)}
                title="Mova o cursor sobre a imagem para ampliar"
            >
                <img
                    className={`${style.mainImage} ${isZoomed ? style.mainImageZoomed : ''}`}
                    src={viewImg}
                    alt={`product_${name}_img`}
                    style={{ transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%` }}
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
