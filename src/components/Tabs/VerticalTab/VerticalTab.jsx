import { useEffect, useState } from 'react'
import style from './VerticalTab.module.css'

export function VerticalTab ({title, body, controllerTab, onClick}){

    const [animation, setAnimation] = useState("")
    const [animationTab, setAnimationTab] = useState("")

    useEffect(()=>{
        controllerTab == true ? setAnimation(style.contentOn) : setAnimation(style.contentOff)
        controllerTab == true ? setAnimationTab(style.tabContainerOn) : setAnimationTab(style.tabContainerOff)
    },[controllerTab])

    return (
        <section className={`${style.tabContainer} ${animationTab}`}>
            <div className={style.backgroundToColse} onClick={onClick}>.</div>
            <div className={`${style.content} ${animation}`}>
                <div className={style.closeButton} onClick={onClick}> <i class="fa-solid fa-xmark"></i> </div>
                <div className={style.container}>
                    <div className={style.containerMenu}> <p>{title}</p> </div>
                    <div className={style.bodyContainer}>
                        {body}
                    </div>
                </div>
            </div>
        </section>
    )
}