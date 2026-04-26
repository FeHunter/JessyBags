import style from "./Header.module.css"
import bag_img from '../../assets/img/icons/bag_icon_small.png'
import fav_img from '../../assets/img/icons/favorite_icon.png'
import PagesRoutes from "../../assets/PagesRoutes"
import { useEffect, useState } from "react"
import { PageTitle } from "../PageTitle/PageTitle"
import { HeaderButtons } from './HeaderButtons.jsx'
import { useNavigate } from "react-router-dom"
import { GetUser } from "../../services/supabase/supabaseSiteAction"
import { useCachedResource } from "../../services/reactQuery/useCachedResource"
import { HeaderSearchInput } from "./HeaderSearchInput.jsx"
import { ExploreProductsHeader } from './explore_modal/ExploreProductsHeader' 
import { LookSugestProvider } from "../../contexts/LookSugestContext.jsx"
import { Avatar } from "./Avatar/Avatar.jsx"

export function Header() {

    // CACHE CONTROL
    const { data, isLoading, error } = useCachedResource('home_config')
    const { data: user } = GetUser()

    const navigate = useNavigate()
    const [isFixed, setIsFixed] = useState(false)
    const [mobile, setMobile] = useState(false)
    const [searchBoxSMobile, setSearchBoxSMobile] = useState(false)
    const [inputSearch, setInputSearch] = useState('')
    const [exploreModal, setExploreModal] = useState(false)

    const [USER_NAME, SET_USER_NAME] = useState(null)
    const [USER_PROFILE_IMG, SET_USER_PROFILE_IMG] = useState(null)
    const BAG_ICON = <img className={style.iconImg} src={bag_img} />
    const FAV_ICON = <img className={style.iconImg} src={fav_img} />
        
    // USE EFFECTS
    useEffect(()=>{
        if (user){
            SET_USER_NAME(user.defaultUserName)
            SET_USER_PROFILE_IMG(user.defaultUserImage)
        }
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
    const SearchFor = () => {
        // redirect to product page with search
        if (inputSearch.length > 0 && inputSearch != ''){
            navigate(`/Lista-De-Produtos/${inputSearch}`)
        }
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

            {/* Floating Button - Avatar "IA" */}
            {/* <Avatar /> */}

            <div className={style.searchContainer}>
                {/* <span>
                    <button className={style.btnModalList} onClick={()=>{ setExploreModal(!exploreModal); setSearchBoxSMobile(false)  }} > Explorar </button>
                    <ExploreProductsHeader open={exploreModal} />
                </span> */}
                <form onSubmit={(e) => {
                    e.preventDefault()
                    SearchFor()
                }}>
                    {(mobile && searchBoxSMobile) &&
                        <span className={style.inputFieldMobile}>
                            <HeaderSearchInput
                                type="text" name="Barra_De_Pesquisa" id="Barra_De_Pesquisa" title="Barra de Pesquisa"
                                value={inputSearch}
                                onChange={(e)=>{ setInputSearch(e.target.value) }}
                                onSubmit={() => SearchFor()}
                                onBlur={() => SearchFor()}
                                placeholder="O que você está buscando hoje?"
                            />
                        </span>
                    }
                    <span className={style.inputField} >
                        <HeaderSearchInput
                            type="text" name="Barra_De_Pesquisa" id="Barra_De_Pesquisa" title="Barra de Pesquisa"
                            value={inputSearch}
                            onChange={(e)=>{ setInputSearch(e.target.value) }}
                            placeholder="O que você está buscando hoje?"
                            onSubmit={() => SearchFor()}
                        />
                    </span>
                </form>
                <HeaderButtons
                    label='Botão de lupa para pesquisa'
                    title=''
                    icon={ <i className="fa-solid fa-magnifying-glass"></i> }
                    onClick={()=>{
                        if (mobile) {
                            if (inputSearch.length < 1) {
                                setSearchBoxSMobile(!searchBoxSMobile)
                                setExploreModal(false)
                            }
                            else SearchFor()
                        }
                        else SearchFor()
                    }}
                />
            </div>

            <div className={style.titleContainer}>
                <button className={style.titleBtn} title={'Retornar à página principal'} onClick={()=>{ navigate(PagesRoutes.HomePage) }}>
                    <PageTitle title={data?.site_name} />
                </button>
            </div>

            <div className={style.buttonsContainerDesktop}>
                <HeaderButtons
                    label='Conta do usuário'
                    title={ user && USER_NAME || 'Fazer login' }
                    icon={ user && <img src={USER_PROFILE_IMG} className={style.profileImgIcon} /> || <i class="fa-solid fa-user"></i> }
                    onClick={()=>{ navigateTo(PagesRoutes.UserPage, PagesRoutes.LoginPage, true) }}
                />
                <HeaderButtons
                    label='Favoritos'
                    title=''
                    icon={ FAV_ICON }
                    // icon={ <i class="fa-regular fa-heart"></i> }
                    onClick={()=>{ navigateTo(PagesRoutes.Favorites, PagesRoutes.LoginPage, true) }}
                />
                <HeaderButtons
                    label='Carrinho'
                    title=''
                    icon={ BAG_ICON }
                    onClick={()=>{ navigateTo(PagesRoutes.Cart, PagesRoutes.LoginPage, true) }}
                />
            </div>
            <div className={style.buttonsContainerMobile}>
                <HeaderButtons
                    label='Favoritos'
                    title=''
                    icon={ FAV_ICON }
                    // icon={ <i class="fa-regular fa-heart"></i> }
                    onClick={()=>{ navigateTo(PagesRoutes.Favorites, PagesRoutes.LoginPage, true) }}
                />
                <HeaderButtons
                    label='Carrinho'
                    title=''
                    icon={ BAG_ICON }
                    onClick={()=>{ navigateTo(PagesRoutes.Cart, PagesRoutes.LoginPage, true) }}
                />
                <HeaderButtons
                    label='Conta do usuário'
                    title=''
                    icon={ user && <img src={USER_PROFILE_IMG} className={style.profileImgIcon} /> || <i class="fa-solid fa-user"></i> }
                    onClick={()=>{ navigateTo(PagesRoutes.UserPage, PagesRoutes.LoginPage, true) }}
                />
            </div>
        </header>
    )
}