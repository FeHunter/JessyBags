import style from './ProductPageImages.module.css'
import { useEffect, useState } from 'react'
import { SupabaseGetImage } from '../../../../services/supabase/supabaseGetImage'

export function ProductPageImages ({ images, name }) {

    const [allImages, setAllImages] = useState(null)
    const [viewImg, setViewImg] = useState(null)

    useEffect(()=>{
        ConvertImages()
    }, [images])

    const selectImg = (img) => {
        setViewImg(img)
    }

    function ConvertImages () {
        let imgs = []
        for (const img of images){
            imgs.push( SupabaseGetImage(img) )
        }
        setAllImages(imgs)
        setViewImg([imgs[0]])
    }

    const img = "https://images.pexels.com/photos/28216688/pexels-photo-28216688.png"

    return (
        <div className={style.images} >
            <div className={style.mainImageContent} >
                <img
                    className={style.mainImage}
                    src={viewImg || img}
                    alt={`product_${name}_img`}
                />
            </div>
            <div className={style.imagesSliderBtn}>
                {allImages && allImages.map((img, i) => {
                    return <img key={`img_product_${i}`}
                        className={style.sliderImage}
                        alt={`img_${name}_${img}`}
                        src={img}
                        onMouseEnter={()=>{ selectImg(img) }}
                    />
                })
                }
            </div>
        </div>
    )
}