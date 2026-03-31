import { useEffect, useState } from 'react'
import style from './EditProductPage.module.css'
import { AddItemForm } from '../../components/Forms/AddItemForm/AddItemForm'
import { Loading } from '../../assets/Loading'
import { toast } from 'react-toastify'
import { SelectOnTableWhere } from '../../services/supabase/supabaseActions'
import { SearchInput } from '../../components/Buttons/SearchInput'

export function EditProductPage (){

    const [itens, setItens] = useState([])
    const [toEdit, setToEdit] = useState(null)
    const [searchFor, setSearchFor] = useState('')
    const [filteredProducts, setFilteredProducts] = useState(itens)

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

    // Table card
    const TableProductCard = ({item}) => {
        return (
            <div className={style.tableProductCard}  >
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
                    <AddItemForm toEdit={toEdit} />
                    :
                    <p>Selecione um produto para edição</p>
                }
            </div>
        </section>
    )
}

