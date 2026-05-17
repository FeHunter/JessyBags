import style from './Avatar.module.css'
import avatar from '../../assets/img/Avatar.png'
import { uselookSugestContenxt } from '../../contexts/LookSugestContext'
import { AvatarWindow } from './AvatarWindow'
import { useEffect, useState } from 'react'
import { PopUpWindow } from '../Windows/PopUp/PopUpWindow'
import { useLocation } from 'react-router-dom'
import { LookSugestion } from './LookSugestion/LookSugestion'

export function Avatar () {

    const location = useLocation()
    const PATHNAME = `${location.pathname}`

    // Context
    const { sugestion } = uselookSugestContenxt()
    
    const [loading, setLoading] = useState(false)
    const [currentSugestion, setCurrentSugestion] = useState(null)
    const [windows, setWindows] = useState({
        sugestion: false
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
            if (!loading && PATHNAME.includes('ProductPage') && currentSugestion && currentSugestion.looks.length > 0){
                if (currentTalk === '') setCurrentTalk(talks.sugestion)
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
                    customStyle={style.popWindow}
                >
                    <LookSugestion currentSugestion={currentSugestion} onCloseWindow={()=>{ setWindows((prev)=> ({...prev, sugestion: false}) ) }} />
                </PopUpWindow>
            }
        </>
    )
}

/*
This component received the Context defined by the opened page, and give the pre settled options to the users .
*/ 