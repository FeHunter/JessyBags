import style from './FloatingButton.module.css'
import avatar from '../../assets/img/Avatar.png'

export function FloatingButton () {
    return (
        <div className={style.container} >
            <img className={style.avatarImg} src={avatar} alt='avatar_icon_image' />
        </div>
    )
}