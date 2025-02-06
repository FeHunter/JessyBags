import { useEffect, useState } from 'react'
import style from './UserLogin.module.css'
import { getNameAndSurname } from '../../utils/utils'

// react-route-dom
import { useNavigate } from 'react-router-dom'
import PagesRoutes from '../../assets/PagesRoutes'

// firebase
import { getAuth, onAuthStateChanged, signOut } from 'firebase/auth'

export function UserLogin (){

    const navigate = useNavigate()

    const [profileImg, setProfileImg] = useState(null)
    const [subMenu, setSubMenu] = useState(false)
    const [userName, setUserName] = useState('')

    // Animation
    const [menuAnimation, setMenuAnimation] = useState('')
    const closeAnimaiton = () => {
        setMenuAnimation(style.showOff)
        setTimeout(() => {
            setSubMenu(false)
            setMenuAnimation('')
        }, 250);
    }

    // Google Login
    const [user, setUser] = useState(null)
    const auth = getAuth()
    useEffect(()=>{
        onAuthStateChanged(auth, (getUser) => {
            if (getUser && !user){
                setUser(getUser)
                const name = getNameAndSurname(getUser.displayName).split(' ')
                const f_name = name[0]
                const s_name = name[1][0]
                setUserName(`${f_name} ${s_name.toUpperCase()}.`)
            }
        })
    }, [])

    // get profile photo
    useEffect(()=>{
        if (user) setProfileImg(user.providerData[0].photoURL)
    },[user])

    const loginOrProfile = () => {
        if (user){
            setSubMenu(!subMenu)
        }else {
            navigate(PagesRoutes.LoginPage)
        }
    }

    const signOutGoogleAccount = () => {
        signOut(auth).then(()=>{
            navigate(PagesRoutes.HomePage)
            location.reload()
        }).catch((error) => {
            console.log("Erro" + error)
        })
    }

    const userPhoto = profileImg && <img className={style.profileImg} src={`${profileImg}`} alt={`profile_photo_${user.displayName}`} referrerpolicy="no-referrer" /> || <span className={style.icon}> <i class="fa-solid fa-circle-user"></i> </span>

    const button = (label, icon, onClick) => {
        return (
            <span className={style.subMenuButton} onClick={onClick}>
                {icon} <p>{label}</p>
            </span>
        )
    }

    return (
        <>
            <div className={style.profileContent} onClick={()=>{loginOrProfile()}} >
                <p className={style.userName}>{user && userName}</p>
                {userPhoto}
            </div>
            {subMenu  &&
                <div className={style.floatContainer}>
                    <div className={style.floatContainerBackground} onClick={()=>{
                        closeAnimaiton()
                    }}></div>
                    <div className={`${style.subMenuContainer} ${menuAnimation}`}>
                        <div className={style.subMenuHeader} onClick={()=>{loginOrProfile()}} >
                            <p className={style.userName}>{userName}</p>
                            {userPhoto}
                        </div>
                        <div className={style.subMenuBody}>
                            <div className={style.subMenuBodyButtons}>
                                { button("Favoritos", <i class="fa-solid fa-heart"></i>, ()=>{navigate(PagesRoutes.Favorites)}) }
                                { button("Meus Pedidos", <i class="fa-solid fa-bag-shopping"></i>, ()=>{}) }
                                { button("Avaliações", <i class="fa-solid fa-thumbs-up"></i>, ()=>{}) }
                                { button("Meus Dados", <i class="fa-solid fa-circle-user"></i>, ()=>{}) }
                            </div>
                            <div className={style.subMenuBodyButtons}>
                                { button("Produtos", <i class="fa-solid fa-store"></i>, ()=>{navigate(PagesRoutes.ProductsList)}) }
                                { button("Sobre Nós", <i class="fa-solid fa-building-user"></i>, ()=>{navigate(PagesRoutes.AboutMe)}) }
                                { button("Contato", <i class="fa-solid fa-comment-dots"></i>, ()=>{navigate(PagesRoutes.Contacts)}) }
                                { button("Sair", <i class="fa-solid fa-right-from-bracket"></i>, ()=>{signOutGoogleAccount()}) }
                            </div>
                        </div>
                    </div>
                </div>
            }
        </>
    )
}