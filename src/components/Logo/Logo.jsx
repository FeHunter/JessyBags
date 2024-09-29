import style from "./Logo.module.css"

export function Logo ({onClick}){
    return <img src="/src/assets/img/logo/Jessy'sBag_Logo.png" alt="Jessy' Bags Logo" onClick={onClick} className={style.logo}/>
}

export function LogoFooter ({onClick}){
    return <img src="/src/assets/img/logo/Jessy'sBag_Logo.png" alt="Jessy' Bags Logo" onClick={onClick} className={style.logoFooter}/>
}