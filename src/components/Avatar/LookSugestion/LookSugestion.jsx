import style from './LookSugestion.module.css'
import { useEffect, useState } from 'react'
import { InsertOnTable, RemoveFromTableWhere, SelectOnTableWhere } from '../../../services/supabase/supabaseActions'
import { ConverterParaReal, GetCharOfString } from '../../../utils/utils'
import { CreateCheckout, GetUser } from '../../../services/supabase/supabaseSiteAction'
import { supabase } from '../../../services/supabase/supabaseClient'
import { toast, ToastContainer } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import PagesRoutes from '../../../assets/PagesRoutes'
import { LoadPageIndicator } from '../../LoadIndicator/LoadPageIndicator'

// mock look test
import look_img from '../../../assets/img/model_look_reference_compressed.png'

export function LookSugestion ({ currentSugestion, onCloseWindow }) {
    /* Expected on currentSugestion: { main_item: {…}, looks: Array(…), shippingOp: {…} }  */

    const navigate = useNavigate()
    const { data: user } = GetUser()

    const SHIPPING_OP = currentSugestion.shippingOp
    const [loadingCheckout, setLoadingCheckout] = useState(false)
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
        let loaded_db = []
        if (user){
            const res = await supabase.from('storeTest_outfit_bag').select('*, storeTest_itens(id, name, price, stock, cover_img)').eq('main_item_id', currentSugestion.main_item.id).eq('user_uid', user.id)
            loaded_db = res.data || []
        }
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
        let total = 0
        total += parseFloat(currentSugestion.main_item.price)
        total += SHIPPING_OP?.value || 0
        for (const item of finalLook){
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
    async function Checkout () {
        if (user){
            const FIXED_QUANTITY_OUTFIT = 1 // fixed to one for the look
            // shipping
            if (!SHIPPING_OP) {
                toast('Escolha uma opção de frete')
                return
            }
            // order
            const formated_orders = []
            formated_orders.push({ id: currentSugestion.main_item.id, quantity: FIXED_QUANTITY_OUTFIT })
            for (const item of finalLook){
                if (item.actived && item.stock >= 1){
                    formated_orders.push({ id: item.id, quantity: FIXED_QUANTITY_OUTFIT }) 
                }
            }
            // at least one piece of the outfit selected
            if (formated_orders.length <= 1){
                toast('Selecione ao menos uma peça do look.')
                return
            }
            // checkout
            setLoadingCheckout(true)
            const res = await CreateCheckout(user, SHIPPING_OP, formated_orders)
            if (!res) {
                toast(res.msg)
            }
            setLoadingCheckout(false)
        }else {
            navigate(PagesRoutes.LoginPage)
        }
    }

    return (
        <section className={style.container} >
            <ToastContainer />
            {/* LOADING CHECKOUT */}
            { loadingCheckout && <LoadPageIndicator iconType={'checkout'} text={'Preparando sua sacolinha...'} /> }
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
                    { SHIPPING_OP &&
                        <p className={style.asideText} title='Com base na peça principal, este valor pode mudar com as demais.' >
                            Frete * <br/> {ConverterParaReal(SHIPPING_OP.value)}
                        </p>
                    }
                    <p className={style.asideText} > Total <br/> {ConverterParaReal(totalPrice)} </p>
                    <button className={style.asideTotalBtn} onClick={()=>{ Checkout() }} >
                        <i class="fa-solid fa-bag-shopping"></i> Comprar
                    </button>
                </div>
            </div>
            {/* PRODUCTS SELECTION */}
            <div className={style.alternativeCardList} >
                { finalLook.map((item, i) => {
                    const avaliable = (item.stock == 0)
                    return (
                        <div key={`alternativeCard_${i}`} className={style.alternativeCard} style={{ opacity: avaliable && '.3' }}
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