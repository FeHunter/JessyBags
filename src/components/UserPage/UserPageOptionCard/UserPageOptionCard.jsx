import style from './UserPageOptionCard.module.css'

export function UserPageOptionCard ({icon, title, subTitle, onClick}) {
    return (
        <button className={style.optionCard} onClick={onClick}>
            <span className={style.icon}>{icon}</span>
            <div className={style.info}>
                <p className={style.title}>{title}</p>
                <p className={style.subInfo}>{subTitle}</p>
            </div>
        </button>
    )
}