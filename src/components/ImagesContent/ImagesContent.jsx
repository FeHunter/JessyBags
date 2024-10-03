import style from "./ImagesContent.module.css";

export function ImagesContent({ src, alt, size, onClick }) {
    const defaultImage = "./src/Images/no-image.png"
    return (
        <img
            className={style.imageContent}
            style={{ width: size}} 
            src={src ? src : defaultImage}
            alt={alt}
            onClick={onClick}
        />
    );
}
