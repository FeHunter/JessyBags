import style from './Avatar.module.css'
import avatar from '../../../assets/img/Avatar.png'
import { uselookSugestContenxt } from '../../../contexts/LookSugestContext'
import { AvatarWindow } from './AvatarWindow'
import { ConverterParaReal } from '../../../utils/utils'
import { useEffect, useState } from 'react'
import { PopUpWindow } from '../../Windows/PopUp/PopUpWindow'
import { useLocation } from 'react-router-dom'

export function Avatar () {

    const location = useLocation()
    const PATHNAME = `${location.pathname}`

    // Context
    const { sugestion } = uselookSugestContenxt()
    
    const [loading, setLoading] = useState(false)
    const [currentSugestion, setCurrentSugestion] = useState(null)
    const [windows, setWindows] = useState({
        sugestion: true
    })
    const [currentTalk, setCurrentTalk] = useState('')
    const [talks, setTalks] = useState({
        sugestion: 'Oi! Tenho algumas sugestões para o seu look.'
    })


    useEffect(()=>{
        // LOADING
        if(loading){
            setTimeout(() => {
                setLoading(false)
            }, 1000);
        }
    },[loading])
    useEffect(()=>{
        // GET SUGUESTION
        if (sugestion){
            setCurrentSugestion(sugestion)
        }
    }, [sugestion])
    useEffect(()=>{
        // RESET TALK
        if (!PATHNAME.includes('ProductPage') || !sugestion){
            setCurrentTalk('')
        }
        // ALWAYS SET LOADING
        setLoading(true)
        // ALWAYS RESET SUGESTION
        setCurrentSugestion(null)
    },[PATHNAME])
    useEffect(()=>{
        // SET TALK
        setTimeout(() => {
            if (!loading && PATHNAME.includes('ProductPage') && currentSugestion){
                setCurrentTalk(talks.sugestion)
            }else {
                setCurrentTalk('')
            }
        }, 500);
    },[loading, currentSugestion, PATHNAME])

    function OpenWindowBy () {
        if (talks.sugestion){
            setWindows((prev)=> ({...prev, sugestion: true}) )
        }
    }

    return (
        <>
            <div className={style.container} onClick={OpenWindowBy} title='Clique para interação' >
                { !loading &&
                    <>
                        {/* Bubble Text */}
                        { currentTalk !== '' && <p className={style.bubbleText} >{currentTalk}</p>}
                    </>
                }

                <img className={style.avatarImg} src={avatar} alt='avatar_icon_image' />
            </div>
            {/* Looks Sugestion */}
            { ( windows.sugestion && currentSugestion) &&
                <PopUpWindow
                    title={'Sugestões para o Look'}
                    toggle={windows.sugestion}
                    onClose={()=>{
                        setWindows((prev)=> ({...prev, sugestion: false}) )
                    }}
                >
                    <div className={style.sugestionList} >
                        { currentSugestion.map((item, i) => {
                            return (
                                <div className={style.sugestCard} key={`sugestCard_${i}`} >
                                    <img className={style.sugestCardImage} src={item.cover_img} alt={`img_${item.name}_${i}`} />
                                    <p className={style.sugestCardName} >{item.name}</p>
                                    <p>{ConverterParaReal(item.price)}</p>
                                </div>
                            )
                        }) }
                    </div>
                </PopUpWindow>
            }
        </>
    )
}