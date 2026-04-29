import style from './LookSugestion.module.css'
import { useEffect, useState } from 'react'
import { SelectOnTableWhere } from '../../../services/supabase/supabaseActions'
import { ConverterParaReal } from '../../../utils/utils'

// mock look test
import look_img from '../../../assets/img/model_look_reference_compressed.png'

export function LookSugestion ({ currentSugestion }) {

    const [finalLook, setFinalLook] = useState(currentSugestion.looks || [])
    const [totalPrice, setTotalPrice] = useState(0)

    /* USE EFFECTS */
    useEffect(()=>{
        CalculateTotalPriceUI()       
        SetLooks()
    },[])
    useEffect(()=>{
        CalculateTotalPriceUI()
    },[finalLook])


    /* FUNCTIONS */
    async function SetLooks () {
        const looks = []
        for (const item of currentSugestion.looks) {
            // Get current stock on DB
            const loaded_stock = await SelectOnTableWhere('storeTest_itens', 'stock', 'id', item.id, true)
            item.stock = parseInt(loaded_stock.stock)
            // Active by default
            if (item.stock >= 1) {
                item.actived = true
            }
            looks.push(item)
        }
        setFinalLook(looks)
    }
    function CalculateTotalPriceUI () {
        let total = parseFloat(currentSugestion.main_item.price)
        for (const item of currentSugestion.looks){
            if (item.actived){
                total += parseFloat(item.price)
            }
        }
        setTotalPrice(total)
    }
    function AddOrRemove (item) {
        if (item.stock >= 1) {
            let upt = [...finalLook]
            const index = upt.findIndex((item_) => item_.name == item.name)
            upt[index].actived = !upt[index].actived
            setFinalLook(upt)
        }
    }

    return (
        <section className={style.container} >
            {/* LOOK VIEW */}
            <div className={style.lookView} >
                <img className={style.lookImage} src={look_img} alt={`look sugestion ${currentSugestion.main_item.name}`} />
            </div>
            {/* ASIDE CONTENT - CHECKOUT */}
            <div className={style.sideContent} >
                <div className={style.sideContentList} >
                    <div className={style.asideCard} >
                        <img className={style.asideCardImage} src={currentSugestion.main_item.cover_img} alt={`img_${currentSugestion.main_item.name}`} />
                        <p className={style.asideCardName} >{currentSugestion.main_item.name}</p>
                    </div>
                    { finalLook.map((item, i) => {
                        const card = item.actived && (
                            <div className={style.asideCard} key={`alternativeCard_${i}`} >
                                <img className={style.asideCardImage} src={item.cover_img} alt={`img_${item.name}_${i}`} />
                                <p className={style.asideCardName} >{item.name}</p>
                            </div>
                        )
                        return card
                    })}
                </div>
                <div className={style.asideTotal} >
                    <p className={style.asideTotalPrice} > Total <br/> {ConverterParaReal(totalPrice)} </p>
                    <button className={style.asideTotalBtn} > <i class="fa-solid fa-bag-shopping"></i> Fechar Sacolinha! </button>
                </div>
            </div>
            {/* PRODUCTS SELECTION */}
            <div className={style.alternativeCardList} >
                { currentSugestion.looks.map((item, i) => {
                    return (
                        <div key={`alternativeCard_${i}`} className={style.alternativeCard} style={{ opacity: item.stock == 0 && '.3' }}
                            onClick={()=>{ AddOrRemove(item) }}
                        >
                            <img className={style.alternativeCardImage} src={item.cover_img} alt={`img_${item.name}_${i}`} />
                            <p className={style.alternativeCardPrice} >
                                { item.stock >= 1 && ConverterParaReal(item.price) || 'Vendido' }
                            </p>
                            { item.actived && <span className={style.alternativeCardChecked} > <i class="fa-solid fa-circle-check"></i> </span> }
                        </div>
                    )
                }) }
            </div>
        </section>
    )
}