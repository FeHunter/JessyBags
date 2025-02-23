import { useEffect, useState } from "react"
import PagesRoutes from "../../assets/PagesRoutes"
import { ButtonToFooter } from "../Buttons/Buttons"
import { LinkToPage } from "../Link/LinkToPage"
import { LogoFooter } from "../Logo/Logo"
import style from "./Footer.module.css"
import { firebaseRoutes, loadFromtFirebase } from "../../assets/Firebase"

export function Footer (){

    const [socialLinks, setSocialLinks] = useState(null)
    const [contacts, setContacts] = useState(null)

    useEffect(()=>{
        loadLinks()
        loadContacts()
    }, [])

    async function loadLinks (){
        const data = await loadFromtFirebase(firebaseRoutes.socialNetworks, false)
        setSocialLinks(data)
    }

    async function loadContacts (){
        const data = await loadFromtFirebase(firebaseRoutes.contacts, false)
        setContacts(data)
    }

    return (
        <footer className={style.footerContent}>
            <p>By &copy;F. Hunter</p>
        </footer>
    )
}