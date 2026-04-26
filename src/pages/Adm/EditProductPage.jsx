import { useEffect, useState } from 'react'
import style from './EditProductPage.module.css'
import { AddItemForm } from '../../components/Forms/AddItemForm/AddItemForm'
import { Loading } from '../../assets/Loading'
import { SelectOnTableWhere } from '../../services/supabase/supabaseActions'
import { SearchInput } from '../../components/Buttons/SearchInput'
import { PopUpWindow } from '../../components/Windows/PopUp/PopUpWindow'
import { ButtonToConfirm } from '../../components/Buttons/Buttons'
import { AdminCallEdgeFunctionActions } from '../../services/supabase/supabaseEdgeFunctionsCall'
import { toast } from 'react-toastify'

export function EditProductPage ({ user }){

    const [reload, setReload] = useState(false)
    const [itens, setItens] = useState([])
    const [toEdit, setToEdit] = useState(null)
    const [searchFor, setSearchFor] = useState('')
    const [filteredProducts, setFilteredProducts] = useState(itens)
    const [itemToDelete, setItemToDelete] = useState(null)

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
    useEffect(() => {
        if (reload){
            setLoading(true)
            setItens([])
            setTimeout(() => {
                LoadProducts()
                setReload(false)
                setToEdit(null)
            }, 100);
        }
    }, [reload])
    useEffect(() => {
        if (itens) applyFilter(searchFor)
    }, [itens, searchFor])


    const LoadProducts = async () => {
        const data = await SelectOnTableWhere('storeTest_itens', '*', '', '', false)
        if (data) setItens(data)
    }

    const applyFilter = (term) => {
        let toFilter = [...itens] // Clone the list of products
        const lowerTerm = term.toLowerCase().trim()
        toFilter = toFilter.filter(item => {
            const searchableText = [
                item.name,
                item.description,
                item.category
            ]
            .filter(Boolean) // remove undefined ou null
            .join(" ")
            .toLowerCase()

            // Verifica se o termo está contido em qualquer parte do texto
            return searchableText.includes(lowerTerm)
        })
        setFilteredProducts(toFilter)
    }

    // set item do edit
    const setProductToEdit = (id) => {
        setLoading(true)
        const item = itens.find((item) => item.id == id)
        if (item) setToEdit({...item})
    }

    const DeleteProduct = async (item) => {
        if (user){
            console.log('Deleting product: ', item.id)
            const res = await AdminCallEdgeFunctionActions('delete_product_id', user.email, { id: item.id })
            if (res === 'ok'){
                setItemToDelete(null)
            }
        }else {
            toast("Usuário não identificado, tente novamente.")
        }
    }

    // Table card
    const TableProductCard = ({item}) => {
        let expandDelete = false
        return (
            <div className={style.tableProductCard}  >
                <p className={style.tableProductCardName} >{item.name}</p>
                <p className={style.tableProductCardPrice} >{item.price}</p>
                <div className={style.tableProductCardButtons} >
                    <button onClick={()=>{ setProductToEdit(item.id) }}><i class="fa-solid fa-pen-to-square"></i></button>
                    <button onClick={()=>{ setItemToDelete(item) }}><i class="fa-solid fa-trash"></i></button>
                </div>
            </div>
        )
    }

    return (
        <section className={style.editProductPage}>
            {/* CHOOSE ALBUM TO EDIT */}
            <div className={style.searchField} >
                <p>Buscar produto:</p>
                <SearchInput read={(e)=>{ setSearchFor(e) }} />
            </div>
            <div className={style.productListContainer} >
                { filteredProducts && filteredProducts.map((item, i) => {
                        return <TableProductCard item={item} key={`table_product_${item.name}_${i}`} />
                    })
                    ||
                    <p>Carregando...</p>
                }
            </div>
            <div className={style.editContent}>
                { loading ? <Loading/> : toEdit && !loading ?
                    <AddItemForm toEdit={toEdit} allProducts={itens} setReload={(r)=>{ setReload(r) }} />
                    :
                    <p>Selecione um produto para edição</p>
                }
            </div>

            { itemToDelete &&
                <PopUpWindow
                    title={`Deletar: ${itemToDelete.name}`}
                    toggle={ itemToDelete ? true : false }
                    onClose={()=>{ setItemToDelete(null) }}
                >
                    <div className={style.deleteItemWindow} >
                        <p>Deseja deletar o produto <b>{itemToDelete.name}</b>, esta ação não poderá ser desfeita. </p>
                        <ButtonToConfirm icon={'Deletar Item'} onClick={()=>{ DeleteProduct(itemToDelete)  }} />
                        <ButtonToConfirm icon={'Cancelar'} onClick={()=>{ setItemToDelete(null) }} />
                    </div>
                </PopUpWindow>
            }

        </section>
    )
}

