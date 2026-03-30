import { useEffect, useState } from 'react'
import style from './SalesForm.module.css'
import { SalesCardForm } from './SalesCardForm'
import { SelectOnTableWhere } from '../../../services/supabase/supabaseActions'

export function SalesForm () {

    const [loading, setLoading] = useState(false)
    const [sales, setSales] = useState(null)

    useEffect(()=>{
        LoadSalesTags()
    },[])

    async function LoadSalesTags (params) {
        try {
            const data = await SelectOnTableWhere('storetest_sales_tags', '*, storeTest_user(profile)', '', '', false)
            console.log(data)
            setSales(data)
        }catch(error){
            console.log(`Erro to load sales tags: `, error)
        }
    }

    return (<>
        {!loading &&
            <section className={style.container} >
                <div className={style.salesTagList} >
                    { sales && sales.map((sale, i) => {
                        return <SalesCardForm sale={sale} key={`Sale_Tag_${i}_${sale.tag_name}`} />
                    }) }
                </div>
            </section>
        }
    </>)
}