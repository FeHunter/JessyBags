import style from './ExploreProductsHeader.module.css'
import { useEffect, useState } from "react"

export function ExploreProductsHeader ({ open = false }){

    const [styleStatus, setStyleStatus] = useState(style.close)

    useEffect(()=>{
        setStyleStatus(open ? style.open : style.close)
    },[open])

    const ItemList = ({item}) => { return <button className={style.itemListBtn} >{item}</button> }

    return (
        <section className={`${style.container} ${ styleStatus }`}  >
            <ItemList item='todos' />
            <ItemList item='óculos' />
            <ItemList item='camisas' />
            <ItemList item='saias' />
            <ItemList item='bolsas' />
            <ItemList item='camisas' />
            <ItemList item='saias' />
            <ItemList item='bolsas' />
        </section>
    )
}

