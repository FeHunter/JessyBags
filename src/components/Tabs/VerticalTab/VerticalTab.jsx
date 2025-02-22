import { useEffect, useState } from 'react'
import style from './VerticalTab.module.css'

export function VerticalTab ({body, controllerTab, onClick}){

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
                    <div className={style.containerMenu}> <p>Menu</p> </div>
                    <div>
                        <p>{body}</p>
                    </div>
                </div>
            </div>
        </section>
    )
}