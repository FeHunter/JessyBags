import style from "./Header.module.css"
import PagesRoutes from "../../assets/PagesRoutes"
import { useEffect, useState } from "react"
import { PageTitle } from "../PageTitle/PageTitle"
import { useNavigate } from "react-router-dom"
import { SelectOnTableWhere } from "../../services/supabase/supabaseActions"
import { GetUser } from "../../services/supabase/supabaseSiteAction"

export function Header() {

    const navigate = useNavigate()
    const user = GetUser()
    const [profileData, setProfileData] = useState(null)
    const [isFixed, setIsFixed] = useState(false)
    const [mobile, setMobile] = useState(false)
    const [searchBoxSMobile, setSearchBoxSMobile] = useState(false)
    const [inputSearch, setInputSearch] = useState('')
    const USER_NAME = (profileData && profileData.name) || (user && user.user_metadata.displayName) || 'Fazer Login'

    // USE EFFECTS
    useEffect(()=>{
        if (user) LoadData()
    },[user])
    // menu fixed
    useEffect(() => {
        const handleScroll = () => {
            setIsFixed(window.scrollY > 100)
        }
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])
    useEffect(()=>{
        const m = verifyIfIsMobile()
        setMobile(m)
    }, [])


    //FUNCTIONS
    // redirect to product page with search
    const SearchFor = () => {
        if (inputSearch.length > 0 && inputSearch != ''){
            navigate(`/Lista De Produtos/${inputSearch}`)
        }
    }
    const LoadData = async () => {
        const data = await SelectOnTableWhere('storeTest_user', '*', 'user_uid', user.id)
        if (data) setProfileData(data.profile)
    }
    const navigateTo = (route, alternativeRoute, checkLogin) => {
        if (checkLogin) {
            if (user) navigate(route); else navigate(alternativeRoute)
        }
        else {
            navigate(route)
        }
    }
    const verifyIfIsMobile = () => {
        return window.matchMedia('(max-width: 900px)').matches
    }

    return (
        <header className={style.header} style={isFixed ? { position: "fixed" } : {}} >
            <div className={style.searchContainer}>
                <form onSubmit={(e) => {
                    e.preventDefault()
                    SearchFor()
                }}>
                    {(mobile && searchBoxSMobile) &&
                        <input // Mobile
                        className={style.inputFieldMobile}
                        type="text" name="searchBar" id="searchBar"
                        value={inputSearch}
                        onChange={(e)=>{ setInputSearch(e.target.value) }}
                        onSubmit={() => SearchFor()}
                        onBlur={() => SearchFor()}
                        placeholder="O que você está buscando hoje?"
                    />}
                    <input
                        className={style.inputField}
                        type="text" name="searchBar" id="searchBar"
                        value={inputSearch}
                        onChange={(e)=>{ setInputSearch(e.target.value) }}
                        placeholder="O que você está buscando hoje?"
                        onSubmit={() => SearchFor()}
                    />
                </form>
                <span
                    className={style.searchIcon}
                    onClick={()=>{
                        if (mobile) {
                            if (inputSearch.length < 1) setSearchBoxSMobile(!searchBoxSMobile)
                            else SearchFor()
                        }
                        else SearchFor()
                    }
                }>
                    <i className="fa-solid fa-magnifying-glass"></i>
                </span>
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
                }}>
                    { profileData && <img src={profileData.image_url} className={style.profileImgIcon} /> || <i class="fa-solid fa-user"></i> }
                    &nbsp;{USER_NAME || 'Fazer login'}
                </span>
                <span className={style.btn} onClick={()=>{ navigateTo(PagesRoutes.Favorites, PagesRoutes.LoginPage, true) }} > <i class="fa-regular fa-heart"></i> </span>
                <span className={style.btn} onClick={()=>{ navigateTo(PagesRoutes.Cart, PagesRoutes.LoginPage, true) }} > <i class="fa-solid fa-bag-shopping"></i> </span>
            </div>
            <div className={style.buttonsContainerMobile}>
                <span className={style.btn} onClick={()=>{ navigateTo(PagesRoutes.Favorites, PagesRoutes.LoginPage, true) }} > <i class="fa-regular fa-heart"></i> </span>
                <span className={style.btn} onClick={()=>{ navigateTo(PagesRoutes.Cart, PagesRoutes.LoginPage, true) }} > <i class="fa-solid fa-bag-shopping"></i> </span>
                <span className={style.btn} onClick={()=>{ 
                    if (!user) navigate(PagesRoutes.LoginPage)
                    else navigate(PagesRoutes.UserPage)
                 }}>
                    { profileData && <img src={profileData.image_url} className={style.profileImgIcon} /> || <i class="fa-solid fa-user"></i> }
                </span>
            </div>
        </header>
    )
}