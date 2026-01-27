import { useEffect, useState } from 'react'
import style from './DefaultPageLayout.module.css'
import { LoadIndicator } from '../LoadIndicator/LoadIndicator';

export function DefaultPageLayout ({header, container, footer}) {

    const [loading, setLoading] = useState(true)

    useEffect(()=>{
        fixScroll()
        setTimeout(() => {
            setLoading(false)
        }, 2000);
    },[])

    const fixScroll = () => {
        window.scroll({
            top: 0,
            behavior: "smooth"
        })
    }

    return (
        <>
        {/* {loading && <LoadIndicator/>} */}
            <section className={style.page}>
                <div className={style.pageHeader}>{header}</div>
                <div className={style.pageContainer}>{container}</div>
                <div className={style.pageFooter}>{footer}</div>
            </section>
        </>
    )
}