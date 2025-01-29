import { useEffect, useState } from "react";
import style from "./ImagesContent.module.css";

export function ImagesContent({customStyle, src, alt, size, onClick }) {
    
    const style = customStyle || style.imageContent
    
    const [img, setImg] = useState(src ?? "./src/Images/no-image.png")
    useEffect(()=>{
        setImg(src)
    }, [src])
    
    return (
        <img
            className={style}
            style={{ width: size}} 
            src={img}
            alt={alt}
            onClick={onClick}
        />
    );
}
