import style from './PageTitle.module.css';
// import logo from '../../assets/img/Avatar icon.png'
import logo from '../../assets/img/lalune_logo_2.png'

export function PageTitle ({title}){
    return (
        <div className={style.container}>
            <div className={style.logoContainer}>
                <img className={style.logo} src={logo} alt={`icon_${title}_logo`} />
            </div>
            <h1 className={style.titlePage}>
                {title}
            </h1>
        </div>
    )
}