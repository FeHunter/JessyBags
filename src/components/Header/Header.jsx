import style from "./Header.module.css";
import PagesRoutes from "../../assets/PagesRoutes";
import { Logo } from "../Logo/Logo";
import { LinkToPage } from "../Link/LinkToPage";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CartIcon } from "../Cart/CartIcon/CartIcon";
import { UserLogin } from "../UserLogin/UserLogin";
import { SearchBar } from "../SearchBar/SearchBar";
import { VerticalTab } from "../Tabs/VerticalTab/VerticalTab";

export function Header () {

    // ADM BUTTON
    const storedToken = localStorage.getItem("token");

    const [menuTab, setMenuTab] = useState(false)

    const navigate = useNavigate();

    return (
        <header className={style.header}>
            <div className={style.mobile}>
                <span className={style.mobileMenuBtn} onClick={()=>{setMenuTab(!menuTab)}}> <i class="fa-solid fa-bars"></i> </span>
                <span className={style.mobileLogo}> <Logo /> </span>
                <span className={style.mobileButtons}>
                        <SearchBar />
                        <CartIcon />
                </span>
                <VerticalTab
                    controllerTab={menuTab}
                    onClick={()=>{setMenuTab(!menuTab)}}
                />
            </div>
        </header>
    );
}
