import { useEffect, useState } from 'react'
import style from './EditProductPage.module.css'
import { AddItemForm } from '../../components/Forms/AddItemForm/AddItemForm'
import { Loading } from '../../assets/Loading'
import { toast } from 'react-toastify'
import { SelectOnTableWhere } from '../../services/supabase/supabaseActions'

export function EditProductPage (){

    const [itens, setItens] = useState([])
    const [toEdit, setToEdit] = useState(null)

    // loading 
    const [loading, setLoading] = useState(false)
    useEffect(()=>{
        if (loading){
            setTimeout(() => {
                setLoading(false)
            }, 500);
        }
    }, [loading])

    // Load Products
    useEffect(() => {
        LoadProducts()
    }, [])
    const LoadProducts = async () => {
        const data = await SelectOnTableWhere('storeTest_itens', '*', '', '', false)
        if (data) setItens(data)
    }

    // set item do edit
    const setProductToEdit = (id) => {
        setLoading(true)
        const item = itens.find((item) => item.id == id)
        if (item) setToEdit({...item})
    }

    // Table card
    const TableProductCard = ({item}) => {
        return (
            <div className={style.tableProductCard} >
                <p className={style.tableProductCardName} >{item.name}</p>
                <p className={style.tableProductCardPrice} >{item.price}</p>
                <div className={style.tableProductCardButtons} >
                    <button onClick={()=>{ setProductToEdit(item.id) }}><i class="fa-solid fa-pen-to-square"></i></button>
                    <button onClick={()=>{ }}><i class="fa-solid fa-trash"></i></button>
                </div>
            </div>
        )
    }

    return (
        <section className={style.editProductPage}>
            {/* CHOOSE ALBUM TO EDIT */}
            <div className={style.productListContainer} >
                { itens && itens.map((item, i) => {
                        return <TableProductCard item={item} />
                    })
                }
            </div>
            <div className={style.editContent}>
                { loading ? <Loading/> : toEdit && !loading ?
                    <AddItemForm toEdit={toEdit} />
                    :
                    <p>Selecione um produto para edição</p>
                }
            </div>
        </section>
    )
}

