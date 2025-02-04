// import { useEffect } from "react"
import { useEffect, useState } from "react"
import { loadFromStorage, storageLoadRoutes } from "../../assets/FBStorage/FirebaseStorageLoad"
import style from "./Logo.module.css"

const localLogo = "https://firebasestorage.googleapis.com/v0/b/lalunejessybags.appspot.com/o/Default%2FJessy'sBag_Logo.png?alt=media&token=5c8baa1a-8816-477a-802f-508edbf814cb"
const emiliaGlasses = "https://firebasestorage.googleapis.com/v0/b/lalunejessybags.appspot.com/o/Default%2FIMG-20250129-WA0015.jpg?alt=media&token=c7180aa6-c0e4-41f5-9cfd-1b503bd83b40"

export function Logo ({onClick}){
    return (
        <>
            <img src={emiliaGlasses} alt="Jessy' Bags Logo" onClick={onClick} className={style.logo}/>
            <p style={{ fontSize: '1.1em' }}>Emilia Glasses</p>
        </>
    )
}

export function LogoFooter ({onClick}){
    return <img src={emiliaGlasses} alt="Jessy' Bags Logo" onClick={onClick} className={style.logoFooter}/>
}