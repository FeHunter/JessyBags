import { useEffect, useState } from 'react'
import style from './UserLogin.module.css'
import { useNavigate } from 'react-router-dom'
import PagesRoutes from '../../assets/PagesRoutes'
import { getAuth, onAuthStateChanged } from 'firebase/auth'

export function UserLogin (){

    const navigate = useNavigate()

    const [profileImg, setProfileImg] = useState(null)

    // Google Login
    const [user, setUser] = useState(null)
    const auth = getAuth()
    useEffect(()=>{
        onAuthStateChanged(auth, (getUser) => {
            if (getUser && !user){
                setUser(getUser)
                setProfileImg(getUser.providerData[0].photoURL)
            }
        })
    }, [])

    const loginOrProfile = () => {
        if (user){
            navigate() // go to profile page
        }else {
            navigate(PagesRoutes.LoginPage)
        }
    }

    return (
        <div
            className={style.profileContent}
            onClick={()=>{loginOrProfile()}}
        >
            {profileImg
                ? <img className={style.profileImg} src={profileImg} alt='user profile image'/>
                : <span className={style.icon}> <i class="fa-solid fa-circle-user"></i> </span>
            }
            <p>{user && user.displayName}</p>
        </div>
    )
}