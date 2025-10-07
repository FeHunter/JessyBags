import style from "./Header.module.css"
import PagesRoutes from "../../assets/PagesRoutes"
import { Logo } from "../Logo/Logo"
import { LinkToPage } from "../Link/LinkToPage"
import { useEffect, useState } from "react"
import { CartIcon } from "../Cart/CartIcon/CartIcon"
import { SearchBar } from "../SearchBar/SearchBar"
import { VerticalTab } from "../Tabs/VerticalTab/VerticalTab"
import { PageTitle } from "../PageTitle/PageTitle"
import { useNavigate } from "react-router-dom"

export function Header() {

    const navigate = useNavigate()

    const storedToken = localStorage.getItem("token")

    const [menuTab, setMenuTab] = useState(false)
    const [searchBoxS, setSearchBoxS] = useState(false)
    const [searchBoxSMobile, setSearchBoxSMobile] = useState(false)

    const navegationsButton = () => {
        return (
            <div>
                <LinkToPage to={PagesRoutes.Favorites}>Favoritos</LinkToPage>
                <LinkToPage to={PagesRoutes.ProductsList}>Explorar Óculos</LinkToPage>
                <LinkToPage to={PagesRoutes.ProductsList}>Acompanhar Pedido</LinkToPage>
            </div>
        )
    }

    const [isFixed, setIsFixed] = useState(false)
    useEffect(() => {
        const handleScroll = () => {
            setIsFixed(window.scrollY > 100)
        }

        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    return (
        <header
            className={style.header} style={isFixed ? { position: "fixed" } : {}}
            onMouseLeave={() => setSearchBoxS(false)} // turn of floating suggestion container
        >
            <div className={style.searchContainer}>
                {searchBoxSMobile && <input // Mobile
                    className={style.inputFieldMobile}
                    type="text" name="searchBar" id="searchBar"
                    placeholder="O que você está buscando hoje?"
                />}
                <input // Desktop
                    className={style.inputField}
                    type="text" name="searchBar" id="searchBar"
                    placeholder="O que você está buscando hoje?"
                    onMouseEnter={() => setSearchBoxS(true)}
                />
                <span onClick={()=>{ setSearchBoxSMobile(!searchBoxSMobile) }}> <i className="fa-solid fa-magnifying-glass"></i> </span>

                {/* {searchBoxS && (
                    <div className={style.searchFloatBox} onMouseLeave={() => setSearchBoxS(false)} >
                        <p>Sugestões</p>
                        <nav className={style.suggestionList}>
                            <li> <a href="">Braceletes</a> </li>
                            <li> <a href="">Anéis</a> </li>
                            <li> <a href="">Colares</a> </li>
                        </nav>
                    </div>
                )} */}
            </div>

            <div className={style.titleContainer}>
                <span className={style.title} onClick={()=>{ navigate(PagesRoutes.HomePage) }}>
                    <PageTitle />
                </span>
            </div>

            <div className={style.buttonsContainerDesktop}>
                <span className={style.btn} onClick={()=>{ navigate(PagesRoutes.LoginPage) }} > <i class="fa-solid fa-user"></i> Minha conta</span>
                <span className={style.btn} onClick={()=>{ navigate(PagesRoutes.Favorites) }} > <i class="fa-regular fa-heart"></i> </span>
                {/* <CartIcon /> */}
                <span className={style.btn} onClick={()=>{ navigate(PagesRoutes.Cart) }} > <i class="fa-solid fa-bag-shopping"></i> </span>
            </div>
            <div className={style.buttonsContainerMobile}>
                <span className={style.btn} onClick={()=>{ navigate(PagesRoutes.LoginPage) }} > <i class="fa-solid fa-user"></i></span>
                <span className={style.btn} onClick={()=>{ navigate(PagesRoutes.Favorites) }} > <i class="fa-regular fa-heart"></i> </span>
                <span className={style.btn} onClick={()=>{ navigate(PagesRoutes.Cart) }} > <i class="fa-solid fa-bag-shopping"></i> </span>
            </div>
        </header>
    )
}