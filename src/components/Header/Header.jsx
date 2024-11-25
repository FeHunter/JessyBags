import style from "./Header.module.css";
import { motion } from "framer-motion";
import PagesRoutes from "../../assets/PagesRoutes";
import { Logo } from "../Logo/Logo";
import { LinkToPage } from "../Link/LinkToPage";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CartIcon } from "../Cart/CartIcon/CartIcon";
import { UserLogin } from "../UserLogin/UserLogin";

export function Header () {

    // ADM BUTTON
    const storedToken = localStorage.getItem("token");

    const navigate = useNavigate();

    const [mobileMenu, setMobileMenu] = useState(false);

    // floating menu animation
    const menuVariants = {
        hidden: { x: "100%" },
        visible: { x: 0 },
    };

    return (
        <header className={style.header}>
            {/* Logo */}
            <Logo onClick={()=>{ navigate(PagesRoutes.HomePage) }} />
            {/* button mobile */}
            <div className={style.mobileContent}>
                <CartIcon/>
                <div className={style.buttons} onClick={() => { setMobileMenu(!mobileMenu) }}>
                    {/* Estilo definido aqui para toggle que abre o menur */}
                    <p style={{ fontSize: '2.5em', marginLeft: '30%', textAlign: 'center'}}>=</p>
                </div>
            </div>
            <div className={style.buttonsDesktop}>
                <LinkToPage to={PagesRoutes.HomePage}>Início</LinkToPage>
                <LinkToPage to={PagesRoutes.ProductsList}>Bolsas</LinkToPage>
                <LinkToPage to={PagesRoutes.AboutMe}>Sobre Nós</LinkToPage>
                <LinkToPage to={PagesRoutes.Contacts}>Contatos</LinkToPage>
                {storedToken ? <LinkToPage to={PagesRoutes.AdmPage}>Adm Page</LinkToPage> : <></>}
            </div>
            {/* cart */}
            <div className={style.cart}>
                <CartIcon/>
                <UserLogin/>
            </div>

            {/* floating window */}
            <motion.div
                className={style.floatWindow}
                style={{
                    position: 'fixed',
                    display: mobileMenu ? 'flex' : 'none',
                    flexDirection: 'column',
                    width: '90%',
                    height: '100%',
                    top: 0,
                    right: 0,
                    backgroundColor: '#F3ECE2'
                }}
                initial="hidden"
                animate={mobileMenu ? "visible" : "hidden"}
                variants={menuVariants}
                transition={{
                    type: "spring",
                    damping: 20,
                    stiffness: 150,
                }}
            >
                <div className={style.buttons}>
                    <UserLogin/>
                    <p className={style.buttonsToggleMenu} onClick={() => { setMobileMenu(!mobileMenu) }}>=</p>
                </div>
                <div className={style.buttonsMobileMenu}>
                    
                    <span className={style.buttonsMobileMenuLink}><LinkToPage to={PagesRoutes.LoginPage}>Perfil</LinkToPage></span>
                    <span className={style.buttonsMobileMenuLink}><LinkToPage to={PagesRoutes.HomePage}>Início</LinkToPage></span>
                    <span className={style.buttonsMobileMenuLink}><LinkToPage to={PagesRoutes.ProductsList}>Bolsas</LinkToPage></span>
                    <span className={style.buttonsMobileMenuLink}><LinkToPage to={PagesRoutes.AboutMe}>Sobre Nós</LinkToPage></span>
                    <span className={style.buttonsMobileMenuLink}><LinkToPage to={PagesRoutes.Contacts}>Contatos</LinkToPage></span>
                    <span className={style.buttonsMobileMenuLink}>{storedToken ? <LinkToPage to={PagesRoutes.AdmPage}>Adm Page</LinkToPage> : <></>}</span>
                </div>
            </motion.div>
        </header>
    );
}
