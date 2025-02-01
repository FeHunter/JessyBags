import { useEffect, useState } from 'react'
import style from './UserLogin.module.css'
import { useNavigate } from 'react-router-dom'
import PagesRoutes from '../../assets/PagesRoutes'
import { getAuth, onAuthStateChanged, signOut } from 'firebase/auth'

export function UserLogin (){

    const navigate = useNavigate()

    const [profileImg, setProfileImg] = useState(null)
    const [subMenu, setSubMenu] = useState(false)

    // Google Login
    const [user, setUser] = useState(null)
    const auth = getAuth()
    useEffect(()=>{
        onAuthStateChanged(auth, (getUser) => {
            if (getUser && !user){
                setUser(getUser)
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

    return (
        <>
            <div className={style.profileContent} onClick={()=>{loginOrProfile()}} >
                {
                    profileImg && <img className={style.profileImg} src={`${profileImg}`} alt={`profile_photo_${user.displayName}`} referrerpolicy="no-referrer" />
                    ||
                    <span className={style.icon}> <i class="fa-solid fa-circle-user"></i> </span>
                }
                <p className={style.userName}>{user && user.displayName}</p>
            </div>
            {subMenu && <div className={subMenu ? style.floatMenu : floatMenuOff}>
                <span className={style.floatMenuButton}><i class="fa-solid fa-heart"></i> Favoritos</span>
                <span className={style.floatMenuButton}><i class="fa-solid fa-cart-shopping"></i> Minhas Compras</span>
                <span className={style.floatMenuButton} onClick={()=>{signOutGoogleAccount()}} ><i class="fa-solid fa-right-from-bracket"></i> Sair</span>
            </div> }
        </>
    )
}