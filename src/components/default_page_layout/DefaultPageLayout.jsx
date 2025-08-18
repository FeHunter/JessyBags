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
                <span className={style.pageHeader}>{header}</span>
                <span className={style.pageContainer}>{container}</span>
                <span className={style.pageFooter}>{footer}</span>
            </section>
        </>
    )
}