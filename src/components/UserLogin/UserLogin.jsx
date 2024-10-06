import style from './UserLogin.module.css'

export function UserLogin (){
    return (
        <div className={style.profileContent}>
            <span className={style.icon}> <i class="fa-solid fa-circle-user"></i> </span>
            <p>login</p>
        </div>
    )
}