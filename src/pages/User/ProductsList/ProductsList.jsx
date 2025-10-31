import { useEffect, useState } from "react"
import { Footer } from "../../../components/Footer/Footer"
import { Header } from "../../../components/Header/Header"
import style from "./ProductsList.module.css"
import { ProdcutCard } from "../../../components/ProdcutCard/ProdcutCard"
import { ButtonListChange } from "../../../components/Buttons/Buttons"
import { loadProducts } from "../../../assets/Firebase"
import { Loading } from "../../../assets/Loading"
import { DefaultPageLayout } from "../../../components/default_page_layout/DefaultPageLayout"
import { ProductList } from "../../../components/ProductList/ProductList"
import { SelectOnTableWhere } from "../../../services/supabase/supabaseActions"
import { useParams } from "react-router-dom"

export function ProductsList() {

    const { search } = useParams()

    // Local list navigation
    const MAXTOSHOW = 8
    const [page, setPage] = useState(0)
    const [pageBtn, setPageBtn] = useState([])
    const [listPosition, setListPosition] = useState(0)

    // Products
    const [loadedList, setLoadedList] = useState([])
    const [filteredProducts, setFilteredProducts] = useState([])
    const [products, setProducts] = useState([])

    const [filter, setFilter] = useState("default")

    useEffect(() => {
        getProducts()
    }, [])

    // Load Products
    const getProducts = async () => {
       try {
        const data = await SelectOnTableWhere('storeTest_itens', '*', '', '', false)
        if (data) setLoadedList(data)
       }catch (error){

       }
    }

    useEffect(() => {
        if (loadedList && loadedList.length > 0) {
            applyFilter(filter)
        }
    }, [loadedList, filter])

    const applyFilter = (term) => {
        let toFilter = [...loadedList] // Clone the list of products
    
        const lowerTerm = term.toLowerCase().trim()
    
        if (lowerTerm === "lastpost") {
            toFilter = toFilter.sort((a, b) => new Date(b.postDate) - new Date(a.postDate))
        } else if (lowerTerm === "highprice") {
            toFilter = toFilter.sort((a, b) => b.price - a.price)
        } else if (lowerTerm === "lowprice") {
            toFilter = toFilter.sort((a, b) => a.price - b.price)
        } else {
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
        }
    
        setFilteredProducts(toFilter)
        updatePagination(toFilter)
    }

    const updatePagination = (productsList) => {
        const totalPages = Math.ceil(productsList.length / MAXTOSHOW)
        setPage(totalPages)
        const btn = Array.from({ length: totalPages }, (_, i) => i + 1)
        setPageBtn(btn)
        setListPosition(0) // Reset to first page
        showProducts(productsList, 0)
    }

    const showProducts = (productsList, position) => {
        const toShow = productsList.slice(position, position + MAXTOSHOW)
        setProducts(toShow)
    }

    const changePageList = (pageNumber) => {
        const newPosition = (pageNumber - 1) * MAXTOSHOW
        setListPosition(newPosition)
        showProducts(filteredProducts, newPosition)
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        })
    }

    return (
        <DefaultPageLayout
            header={<Header />}
            container={
                <section className={style.container}>
                    {/* Header - Filter params */}
                    <div className={style.headerContent}>
                        <h2 className={style.pageTitle}>Explorar Produtos</h2>
                        <select className={style.selectionButton} value={filter} onChange={(e) => setFilter(e.target.value)}>
                            <option value="default">Padrão</option>
                            {/* <option value="popularity">Popularidade</option> */}
                            {/* <option value="lastpost">Ultimas</option> */}
                            <option value="lowprice">Menor Preço</option>
                            <option value="highprice">Maior Preço</option>
                        </select>
                    </div>
                    <div className={style.sideFilters}>
                        {/* <div className={style.sideFilterCheckField}>
                            <label htmlFor="sales">Promoções</label>
                            <input type="checkbox" name="sales" id="sales" />
                        </div>
                        <div className={style.sideFilterCheckField}>
                            <label htmlFor="freeshipping">Frete Grátis</label>
                            <input type="checkbox" name="freeshipping" id="freeshipping" />
                        </div> */}
                    </div>
                    {/* Product List */}
                    <div className={style.listContent}>
                        <ProductList list={products} searchFor={search} setFilterBySearch={(e)=>{ setFilter(e) }} />
                    </div>
                    {/* List Control */}
                    <div className={style.listNavegation}>
                        <p>Page {(listPosition / MAXTOSHOW) + 1} of {page}</p>
                        <div className={style.listNavegationButtons}>
                            {
                                pageBtn.length > 0 ?
                                    pageBtn.map((btn, index) => (
                                        <ButtonListChange
                                            key={`ButtonPageN_${index}`}
                                            label={btn}
                                            onClick={() => { changePageList(btn) }}
                                        />
                                    ))
                                    :
                                    <></>
                            }
                        </div>
                    </div>
                </section>
            }
            footer={<Footer />}
        />
    )
}
