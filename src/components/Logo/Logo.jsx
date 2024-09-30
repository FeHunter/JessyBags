// import { useEffect } from "react"
import style from "./Logo.module.css"

export function Logo ({onClick}){
    // useEffect(()=>{})
    return <img src="assets/Jessy'sBag_Logo-eHyQ9BGQ.png" alt="Jessy' Bags Logo" onClick={onClick} className={style.logo}/>
}

export function LogoFooter ({onClick}){
    return <img src="assets/Jessy'sBag_Logo-eHyQ9BGQ.png" alt="Jessy' Bags Logo" onClick={onClick} className={style.logoFooter}/>
}