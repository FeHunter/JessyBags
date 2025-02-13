import style from "./Header.module.css";
import PagesRoutes from "../../assets/PagesRoutes";
import { Logo } from "../Logo/Logo";
import { LinkToPage } from "../Link/LinkToPage";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CartIcon } from "../Cart/CartIcon/CartIcon";
import { UserLogin } from "../UserLogin/UserLogin";
import { SearchBar } from "../SearchBar/SearchBar";

export function Header () {

    // ADM BUTTON
    const storedToken = localStorage.getItem("token");

    const navigate = useNavigate();

    return (
        <header className={style.header}>
            <Logo />
            <SearchBar />
            <CartIcon />
        </header>
    );
}
