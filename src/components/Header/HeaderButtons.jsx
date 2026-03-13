import style from './HeaderButtons.module.css'

export function HeaderButtons ({ title, label, icon, onClick }) {
    return <button className={style.button} type='button' title={label} onClick={onClick}> {icon} {title}  </button>
}