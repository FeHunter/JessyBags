import { useEffect, useState } from 'react'
import style from './SalesForm.module.css'
import { SalesCardForm } from './SalesCardForm'
import { InsertOnTable, SelectOnTableWhere, RemoveFromTableWhere } from '../../../services/supabase/supabaseActions'

export function SalesForm () {

    const [loading, setLoading] = useState(false)
    const [sales, setSales] = useState(null)
    const [saleObj, setSaleObj] = useState({
        tag_name: '',
        active: false,
        sales_off: 0,
    })

    useEffect(()=>{
        LoadSalesTags()
    },[loading])

    async function LoadSalesTags (params) {
        try {
            const data = await SelectOnTableWhere('storetest_sales_tags', '*, storeTest_user(profile)', '', '', false)
            setSales(data)
        }catch(error){
            console.log(`Erro to load sales tags: `, error)
        }
    }

    function AddSale () {

    }

    async function UpdateSale (sale) {
        try {
            setLoading(true)
            const { storeTest_user, ...sale_upt } = sale
            const now = new Date()
            sale_upt.updated_at = now.toISOString()
            const res = await InsertOnTable('storetest_sales_tags', sale_upt, ['id'])
        }catch( err ){
            console.log(`Erro: ${err.message}`)
        }finally {
            setLoading(false)
        }
    }

    async function RemoveSale (sale_id) {
        try {
            setLoading(true)
            const data = await RemoveFromTableWhere('storetest_sales_tags', 'id', sale_id)
            console.log(data)
        }catch (err){
            console.log(`Erro: ${err.message}`)
        }finally {
            setLoading(false)
        }
    }

    return (<>
        {!loading &&
            <section className={style.container} >
                <div style={{ padding: '2%', border: '1px solid gray' }} >
                    <input type="text" id="add_sale" placeholder='Promoção...' />
                    <input type="number" id="add_off" placeholder='%' />
                    <label htmlFor="add_active">Ativa</label>
                    <input type="checkbox" id="add_active" placeholder='Promoção...' />
                    <button>Adicionar</button>
                </div>
                <div className={style.salesTagList} >
                    { sales && sales.map((sale, i) => {
                        return (
                            <SalesCardForm
                                key={`Sale_Tag_${i}_${sale.tag_name}`} 
                                sale={sale}
                                handleUpdate={(sale)=>{ UpdateSale(sale) }}
                                handleRemove={(sale_id)=>{ RemoveSale(sale_id) }}
                            />
                        )
                    }) }
                </div>
            </section>
        }
    </>)
}