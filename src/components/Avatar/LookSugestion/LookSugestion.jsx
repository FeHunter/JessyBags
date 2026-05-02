import style from './LookSugestion.module.css'
import { useEffect, useState } from 'react'
import { InsertOnTable, RemoveFromTableWhere, SelectOnTableWhere } from '../../../services/supabase/supabaseActions'
import { ConverterParaReal, GetCharOfString } from '../../../utils/utils'

// mock look test
import look_img from '../../../assets/img/model_look_reference_compressed.png'
import { GetUser } from '../../../services/supabase/supabaseSiteAction'
import { supabase } from '../../../services/supabase/supabaseClient'

export function LookSugestion ({ currentSugestion, onCloseWindow }) {

    const { data: user } = GetUser()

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
        let looks = []
        const res = await supabase.from('storeTest_outfit_bag').select('*, storeTest_itens(id, name, price, stock, cover_img)').eq('main_item_id', currentSugestion.main_item.id).eq('user_uid', user.id)
        const loaded_db = res.data || []
        const context_opt = currentSugestion.looks
        for (const item of context_opt) {
            const dbItem = loaded_db.find(
                item2 => item2.storeTest_itens.id === item.id
            )
            if (dbItem) {
                looks.push({
                    ...item,
                    actived: true,
                    stock: dbItem.storeTest_itens.stock
                })
            } else {
                looks.push({
                    ...item,
                    actived: false,
                    stock: await getItemStock(item.id)
                })
            }
        }
        setFinalLook(looks)
    }
    async function getItemStock (id){
        const loaded_stock = await SelectOnTableWhere('storeTest_itens', 'stock', 'id', id, true)
        return parseInt(loaded_stock.stock) || 0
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
    async function SaveSelection () {
        try {
            for (const item of finalLook){
                if (item.id != currentSugestion.main_item.id){
                    if (item.actived){
                        const obj = {
                            user_uid: user.id,
                            main_item_id: currentSugestion.main_item.id,
                            item_id: item.id
                        }
                        const data = await InsertOnTable('storeTest_outfit_bag', obj, ['user_uid', 'main_item_id', 'item_id'])
                    }else {
                        const data = await RemoveFromTableWhere('storeTest_outfit_bag', 'item_id', item.id)
                    }
                }
            }
            onCloseWindow()
        }catch (error) {
            console.log('Error to save bag selection: ', error.message)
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
                        <p className={style.asideCardName} >{GetCharOfString(currentSugestion.main_item.name, 10)}</p>
                    </div>
                    { finalLook.map((item, i) => {
                        const card = item.actived && (
                            <div className={style.asideCard} key={`alternativeCard_${i}`} >
                                <img className={style.asideCardImage} src={item.cover_img} alt={`img_${item.name}_${i}`} />
                                <p className={style.asideCardName} >{GetCharOfString(item.name, 10)}</p>
                            </div>
                        )
                        return card
                    })}
                </div>
                <div className={style.asideTotal} >
                    <p className={style.asideTotalPrice} > Total <br/> {ConverterParaReal(totalPrice)} </p>
                    <button className={style.asideTotalBtn}
                        onClick={()=>{ SaveSelection() }}
                    >
                        <i class="fa-solid fa-bag-shopping"></i> Adicionar
                    </button>
                </div>
            </div>
            {/* PRODUCTS SELECTION */}
            <div className={style.alternativeCardList} >
                { finalLook.map((item, i) => {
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