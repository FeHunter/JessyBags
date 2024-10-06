import { useState } from 'react'
import style from './UserLogin.module.css'
import { useNavigate } from 'react-router-dom'
import PagesRoutes from '../../assets/PagesRoutes'

export function UserLogin (){

    const navigate = useNavigate()

    const [logged, setLogged] = useState(false)
    const [useName, setUseName] = useState('login')
    const [profileImg, setProfileImg] = useState(null)

    const loginOrProfile = () => {
        if (logged){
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
            <p>{useName}</p>
        </div>
    )
}