import style from "./Header.module.css";
import PagesRoutes from "../../assets/PagesRoutes";
import { Logo } from "../Logo/Logo";
import { LinkToPage } from "../Link/LinkToPage";
import { useEffect, useState } from "react";
import { CartIcon } from "../Cart/CartIcon/CartIcon";
import { SearchBar } from "../SearchBar/SearchBar";
import { VerticalTab } from "../Tabs/VerticalTab/VerticalTab";

export function Header () {

    // ADM BUTTON
    const storedToken = localStorage.getItem("token");

    const [menuTab, setMenuTab] = useState(false)

    const navegationsButton = () => {
        return (
            <div>
                <LinkToPage to={PagesRoutes.HomePage}>Início</LinkToPage>
                <LinkToPage to={PagesRoutes.Favorites}>Favoritos</LinkToPage>
                <LinkToPage to={PagesRoutes.ProductsList}>Explorar Óculos</LinkToPage>
                <LinkToPage to={PagesRoutes.ProductsList}>Acompanhar Pedido</LinkToPage>
            </div>
        )
    }

    // fix header on scroll
    const [isFixed, setIsFixed] = useState(false)
    useEffect(() => {
        const handleScroll = () => {
        if (window.scrollY > 50) {
            setIsFixed(true)
        } else {
            setIsFixed(false)
        }
        }

        window.addEventListener('scroll', handleScroll)
        
        return () => {
        window.removeEventListener('scroll', handleScroll)
        }
    }, [])
 
    return (
        <header className={style.header} style={isFixed ? { position: 'fixed' } : {}}>
            <div className={style.mobile}>
                <span className={style.mobileMenuBtn} onClick={()=>{setMenuTab(!menuTab)}}> <i class="fa-solid fa-bars"></i> </span>
                <span className={style.mobileLogo}> <Logo /> </span>
                <span className={style.mobileButtons}>
                        <SearchBar />
                        <CartIcon />
                </span>
                <VerticalTab
                    title={"Menu"}
                    controllerTab={menuTab}
                    onClick={()=>{setMenuTab(!menuTab)}}
                    body={ navegationsButton() }
                />
            </div>
        </header>
    );
}
