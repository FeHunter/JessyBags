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
        if (item) setToEdit({...item, images: JSON.parse(item.images)})
    }

    return (
        <section className={style.editProductPage}>
            <div>
                <p>My Albuns</p>
                {/* CHOOSE ALBUM TO EDIT */}
                <table className={style.myAlbunsContent}>
                    <thead>
                        <tr>
                            <th>Nome</th>
                            <th>Preço</th>
                            <th>Editar</th>
                            <th>Deletar</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            itens && itens.map((item, i) => {
                            return <tr key={`${i}_album_to_edit`}>
                                <td>{item.name}</td>
                                <td>{item.price}</td>
                                <td><button onClick={()=>{ setProductToEdit(item.id) }}><i class="fa-solid fa-pen-to-square"></i></button></td>
                                <td><button onClick={()=>{ }}><i class="fa-solid fa-trash"></i></button></td>
                            </tr>
                            })
                        }
                    </tbody>
                </table>
                <div className={style.editContent}>
                    { loading ? <Loading/> : toEdit && !loading ?
                        <>
                            <div style={{display: 'flex', width: '80%', marginBottom: '3%', borderBottom: '2px dashed #62412E', color: '#62412E'}}>
                                <p >Album: <b>{toEdit.name}</b></p>
                            </div>
                            <AddItemForm toEdit={toEdit} />
                        </>
                        :
                        <p>Selecione um produto para edição</p>
                    }
                </div>
            </div>
        </section>
    )
}

