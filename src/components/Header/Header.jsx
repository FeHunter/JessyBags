import style from "./Header.module.css"
import PagesRoutes from "../../assets/PagesRoutes"
import { useEffect, useState } from "react"
import { PageTitle } from "../PageTitle/PageTitle"
import { useNavigate } from "react-router-dom"
import { supabase } from "../../services/supabase/supabaseClient"

export function Header() {

    const navigate = useNavigate()

    const [menuTab, setMenuTab] = useState(false)
    const [searchBoxS, setSearchBoxS] = useState(false)
    const [searchBoxSMobile, setSearchBoxSMobile] = useState(false)
    const [inputSearch, setInputSearch] = useState('')

    // redirect to product page with search
    const SearchFor = () => {
        if (inputSearch.length > 0 && inputSearch != ''){
            navigate(`/Lista De Produtos/${inputSearch}`)
        }
    }

    // user
    const [user, setUser] = useState(null)
    useEffect( ()=>{
        supabase.auth.onAuthStateChange(async (event, session)=>{
            if (session){
                const { user } = session
                if (user) {
                    setUser(user)
                    localStorage.setItem('local_user', JSON.stringify(user))
                }else {
                    localStorage.removeItem('local_user')
                }
            }
        })
    },[])

    // menu fixed
    const [isFixed, setIsFixed] = useState(false)
    useEffect(() => {
        const handleScroll = () => {
            setIsFixed(window.scrollY > 100)
        }
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    const navigateTo = (route, alternativeRoute, checkLogin) => {
        if (checkLogin) {
            if (user) navigate(route); else navigate(alternativeRoute)
        }
        else {
            navigate(route)
        }
    }

    return (
        <header
            className={style.header} style={isFixed ? { position: "fixed" } : {}}
            onMouseLeave={() => setSearchBoxS(false)} // turn of floating suggestion container
        >
            <div className={style.searchContainer}>
                {searchBoxSMobile && <input // Mobile
                    className={style.inputFieldMobile}
                    type="text" name="searchBar" id="searchBar"
                    value={inputSearch}
                    onChange={(e)=>{ setInputSearch(e.target.value) }}
                    placeholder="O que você está buscando hoje?"
                />}
                <input // Desktop
                    className={style.inputField}
                    type="text" name="searchBar" id="searchBar"
                    value={inputSearch}
                    onChange={(e)=>{ setInputSearch(e.target.value) }}
                    placeholder="O que você está buscando hoje?"
                    onMouseEnter={() => SearchFor()}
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
                <span className={style.btn} onClick={()=>{
                    if (!user) navigate(PagesRoutes.LoginPage)
                    else navigate(PagesRoutes.UserPage)
                }} > <i class="fa-solid fa-user"></i>
                    &nbsp;{user && user.user_metadata.displayName || 'Fazer login'}
                </span>
                <span className={style.btn} onClick={()=>{ navigateTo(PagesRoutes.Favorites, PagesRoutes.LoginPage, true) }} > <i class="fa-regular fa-heart"></i> </span>
                {/* <CartIcon /> */}
                <span className={style.btn} onClick={()=>{ navigateTo(PagesRoutes.Cart, PagesRoutes.LoginPage, true) }} > <i class="fa-solid fa-bag-shopping"></i> </span>
            </div>
            <div className={style.buttonsContainerMobile}>
                <span className={style.btn} onClick={()=>{ 
                    if (!user) navigate(PagesRoutes.LoginPage)
                    else navigate(PagesRoutes.UserPage)
                 }} > <i class="fa-solid fa-user"></i></span>
                <span className={style.btn} onClick={()=>{ navigateTo(PagesRoutes.Favorites, PagesRoutes.LoginPage, true) }} > <i class="fa-regular fa-heart"></i> </span>
                <span className={style.btn} onClick={()=>{ navigateTo(PagesRoutes.Cart, PagesRoutes.LoginPage, true) }} > <i class="fa-solid fa-bag-shopping"></i> </span>
            </div>
        </header>
    )
}