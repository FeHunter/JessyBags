import { useState } from 'react'
import style from './UserLogin.module.css'

export function UserLogin (){

    const [logged, setLogged] = useState(false)
    const [useName, setUseName] = useState('login')
    const [profileImg, setProfileImg] = useState(null)

    return (
        <div className={style.profileContent}>
            {profileImg
                ? <img className={style.profileImg} src={profileImg} alt='user profile image'/>
                : <span className={style.icon}> <i class="fa-solid fa-circle-user"></i> </span>
            }
            <p>{useName}</p>
        </div>
    )
}