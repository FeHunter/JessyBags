import style from './BannerButton.module.css'

export function BannerButton ({title, label, handleNavigate}) {
    return (
        <button
            className={style.button}
            title={title}
            onClick={handleNavigate}
        >
            <div className={style.background} ></div>
            <p className={style.buttonText} >{label}</p>
        </button>
    )
}