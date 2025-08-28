// import { useEffect } from "react"
import { useEffect, useState } from "react"
import { loadFromStorage, storageLoadRoutes } from "../../assets/FBStorage/FirebaseStorageLoad"
import style from "./Logo.module.css"

// alterar para carregar o logo usando funções
const localLogo = "https://firebasestorage.googleapis.com/v0/b/lalunejessybags.appspot.com/o/Default%2FJessy'sBag_Logo.png?alt=media&token=5c8baa1a-8816-477a-802f-508edbf814cb"

export function Logo ({onClick}){
    return (
        <>
            <i class="fa-solid fa-store"></i>
            <p>Store</p>
            {/* <img src={localLogo} alt="Jessy' Bags Logo" onClick={onClick} className={style.logo}/> */}
        </>
    )
}

export function LogoFooter ({onClick}){
    return (
        <>
            <i class="fa-solid fa-glasses"></i>
            {/* <img src={localLogo} alt="Jessy' Bags Logo" onClick={onClick} className={style.logoFooter}/> */}
        </>
    )
}