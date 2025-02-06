import style from "./Header.module.css";
import PagesRoutes from "../../assets/PagesRoutes";
import { Logo } from "../Logo/Logo";
import { LinkToPage } from "../Link/LinkToPage";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CartIcon } from "../Cart/CartIcon/CartIcon";
import { UserLogin } from "../UserLogin/UserLogin";

export function Header () {

    // ADM BUTTON
    const storedToken = localStorage.getItem("token");

    const navigate = useNavigate();

    const [mobileMenu, setMobileMenu] = useState(false);
    const [menuMobileStyle, setMenuMobileStyle] = useState({ display: 'none' })
    const menuOnAnimaiton = style.mobileMenuOn
    const menuOffAnimaiton = style.mobileMenuOff

    useEffect(()=>{
        if (mobileMenu){
            setMenuMobileStyle(menuOnAnimaiton)
        }else {
            setMenuMobileStyle(menuOffAnimaiton)
        }
    }, [mobileMenu])

    const pagesNavigations = (
    <>
        <LinkToPage to={PagesRoutes.HomePage}>Início</LinkToPage>
        <LinkToPage to={PagesRoutes.ProductsList}>Produtos</LinkToPage>
        <LinkToPage to={PagesRoutes.AboutMe}>Sobre Nós</LinkToPage>
        <LinkToPage to={PagesRoutes.Contacts}>Contatos</LinkToPage>
        {storedToken ? <LinkToPage to={PagesRoutes.AdmPage}>Adm Page</LinkToPage> : <></>}
    </>
    )

    return (
        <header className={style.header}>
            <Logo onClick={()=>{ navigate(PagesRoutes.HomePage) }} />
            {/* MOBILE */}
            <div className={style.mobileContent}>
                <CartIcon/>
                <UserLogin />
            </div>
            {/* DESKTOP */}
            <div className={style.buttonsDesktop}>
                {pagesNavigations}
            </div>
            {/* cart */}
            <div className={style.cartDesktop}>
                <span className={style.favoriteBtn} onClick={()=>{navigate(PagesRoutes.Favorites)}}>
                    <i class="fa-solid fa-heart"></i>
                </span>
                <CartIcon/>
                <UserLogin/>
            </div>
        </header>
    );
}
