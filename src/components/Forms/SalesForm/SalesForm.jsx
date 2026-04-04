import { useEffect, useState } from 'react'
import style from './SalesForm.module.css'
import { SalesCardForm } from './SalesCardForm'
import { InsertOnTable, SelectOnTableWhere, RemoveFromTableWhere } from '../../../services/supabase/supabaseActions'
import { toast, ToastContainer } from 'react-toastify'
import { AddSaleForm } from './AddSaleForm'
import { LoadIndicator } from '../../LoadIndicator/LoadIndicator'

export function SalesForm () {

    const [loading, setLoading] = useState(false)
    const [sales, setSales] = useState(null)

    useEffect(()=>{
        LoadSalesTags()
    },[loading])

    async function LoadSalesTags () {
        try {
            const data = await SelectOnTableWhere('storetest_sales_tags', '*, storeTest_user(profile)', '', '', false)
            setSales(data)
        }catch(error){
            console.log(`Erro to load sales tags: `, error)
        }
    }

    async function UpdateSale (sale) {
        try {
            setLoading(true)
            const { storeTest_user, ...sale_upt } = sale
            const now = new Date()
            sale_upt.updated_at = now.toISOString()
            const res = await InsertOnTable('storetest_sales_tags', sale_upt, ['id'])
            if (!res) {
                toast('Promoção salva com sucesso!')
            }else {
                toast('Algo deu errado, tente novamente.')
            }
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
            data && toast('Promoção removida com sucesso!') || toast('Algo deu errado, tente novamente.')
        }catch (err){
            console.log(`Erro: ${err.message}`)
        }finally {
            setLoading(false)
        }
    }

    return (<>
        {!loading &&
            <section className={style.container} >
                <ToastContainer />
                <div className={style.formContainer} >
                    <AddSaleForm handleRefresh={()=>{ LoadSalesTags() }} />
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
            ||
            <LoadIndicator />
        }
    </>)
}