import { useEffect, useState } from "react"
import { Footer } from "../../../components/Footer/Footer"
import { Header } from "../../../components/Header/Header"
import style from "./ProductsList.module.css"
import { DefaultPageLayout } from "../../../components/default_page_layout/DefaultPageLayout"
import { SelectOnTableWhere } from "../../../services/supabase/supabaseActions"
import { ListView } from '../../../components/ListView/ListView'
import { useParams } from "react-router-dom"

export function ProductsList() {

    /* VARIABLES */
    const { search } = useParams()
    
    // Products
    const [loadedList, setLoadedList] = useState([])
    const [salesTags, setSalesTags] = useState(null)
    const [filteredProducts, setFilteredProducts] = useState([])
    const [products, setProducts] = useState([])
    const [filter, setFilter] = useState("default")

    /* USE EFFECT */
    useEffect(() => {
        getProducts()
        LoadSalesTags()
    }, [])

    useEffect(() => {
        if (loadedList && loadedList.length > 0) {
            applyFilter(filter)
        }
    }, [loadedList, filter])


    
    /* FUNCTIONS */
    // Load Products
    const getProducts = async () => {
       try {
        const data = await SelectOnTableWhere('storeTest_itens', '*, storetest_sales_and_tags(storetest_sales_tags(tag_name))', '', '', false)
        if (data) setLoadedList(data)
       }catch (error){
        console.log(`error msg: ${error.message}`)
       }
    }
    // Load Sides filters - Promos
    const LoadSalesTags = async () => {
        const data = await SelectOnTableWhere('storetest_sales_tags', '*', '', '', false)
        if (data) setSalesTags(data)
    }

    const applyFilter = (term) => {
        let toFilter = loadedList.filter((item) => {
            return item.status === 'disponivel' && parseInt(item.stock) >= 1
        })
    
        const lowerTerm = term.toLowerCase().trim()
    
        if (lowerTerm === "default") {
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
                            <option value="lowprice">Menor Preço</option>
                            <option value="highprice">Maior Preço</option>
                        </select>
                    </div>
                    <div className={style.sideFilters}>
                        { salesTags && salesTags.map((tag, i) => {
                            return <button className={style.salesTagBtn} key={`sales_tags_btn:${i}`} onClick={()=>{ setFilter(tag.tag_name) }} > {tag.tag_name} </button>
                        }) }
                    </div>
                    {/* Product List */}
                    <div className={style.listContent}>
                        <ListView list={filteredProducts ? filteredProducts : itens} filteredList={filteredProducts} getSearchValue={(e)=>{ setFilter(e) }} searchParams={search} />
                    </div>
                </section>
            }
            footer={<Footer />}
        />
    )
}
