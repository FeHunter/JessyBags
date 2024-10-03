// import { useEffect } from "react"
import { useEffect, useState } from "react"
import { loadFromStorage, storageLoadRoutes } from "../../assets/FBStorage/FirebaseStorageLoad"
import style from "./Logo.module.css"

const localLogo = "assets/Jessy'sBag_Logo-eHyQ9BGQ.png"

export function Logo ({onClick}){
    return <img src={localLogo} alt="Jessy' Bags Logo" onClick={onClick} className={style.logo}/>
}

export function LogoFooter ({onClick}){
    return <img src={localLogo} alt="Jessy' Bags Logo" onClick={onClick} className={style.logoFooter}/>
}