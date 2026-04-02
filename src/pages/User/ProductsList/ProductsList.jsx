import { useEffect, useState } from "react"
import { Footer } from "../../../components/Footer/Footer"
import { Header } from "../../../components/Header/Header"
import style from "./ProductsList.module.css"
import { DefaultPageLayout } from "../../../components/default_page_layout/DefaultPageLayout"
import { SelectOnTableWhere } from "../../../services/supabase/supabaseActions"
import { ListView } from '../../../components/ListView/ListView'
import { useParams } from "react-router-dom"
import { LoadProductList } from "../../../services/supabase/supabaseSiteAction"

export function ProductsList() {

    /* VARIABLES */
    const { search } = useParams()
    
    // Products
    const [loadedList, setLoadedList] = useState([])
    const [salesTags, setSalesTags] = useState(null)
    const [filteredProducts, setFilteredProducts] = useState([])
    const [searchParam, setSearchParam] = useState(null)
    const [searchTerm, setSearchTerm] = useState('')
    const [sortBy, setSortBy] = useState('default')

    /* USE EFFECT */
    useEffect(() => {
        getProducts()
        LoadSalesTags()
    }, [])
    useEffect(()=>{
        // Verify search param
        if (search.includes('promo:')){
            const sales_tag = search.split(':')[1]
            setSearchTerm(sales_tag)
        }else{
            setSearchParam(search)
        }
    },[search])

    useEffect(() => {
        if (loadedList && loadedList.length > 0) {
            applyFilter()
        }
    }, [loadedList, searchTerm, sortBy])


    
    /* FUNCTIONS */
    const getProducts = async () => {
        // Load Products
       const loaded_list = await LoadProductList()
       if (loadedList){
        setLoadedList(loaded_list)
        // console.log(loaded_list)
       }
    }
    // Load Sides filters - Promos  
    const LoadSalesTags = async () => {
        const data = await SelectOnTableWhere('storetest_sales_tags', '*', 'active', true, false)
        if (data) setSalesTags(data)
    }

    const applyFilter = () => {
        let result = loadedList.filter((item) => {
            return item.status === 'disponivel' && parseInt(item.stock) >= 1
        })

        const lowerTerm = searchTerm.toLowerCase().trim()

        // Filter - search term
        if (lowerTerm && lowerTerm !== "default") {
            result = result.filter(item => {
                const salesTagsText = Array.isArray(item.sales_tags)
                    ? item.sales_tags.map(tag => tag.tag_name ?? tag).join(" ")
                    : ""

                const searchableText = [
                    item.name,
                    item.description,
                    item.category,
                    salesTagsText
                ]
                .filter(Boolean)
                .join(" ")
                .toLowerCase()

                return searchableText.includes(lowerTerm)
            })
        }

        // Orde by
        if (sortBy === "default") {
            result = result.sort((a, b) => new Date(b.postDate) - new Date(a.postDate))
        } else if (sortBy === "highprice") {
            result = result.sort((a, b) => b.price - a.price)
        } else if (sortBy === "lowprice") {
            result = result.sort((a, b) => a.price - b.price)
        }

        setFilteredProducts(result)
    }

    return (
        <DefaultPageLayout
            header={<Header />}
            container={
                <section className={style.container}>
                    {/* Header - Filter params */}
                    <div className={style.headerContent}>
                        <h2 className={style.pageTitle}>Explorar Produtos</h2>
                        <select className={style.selectionButton} value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                            <option value="default">Padrão</option>
                            <option value="lowprice">Menor Preço</option>
                            <option value="highprice">Maior Preço</option>
                        </select>
                    </div>
                    <div className={style.sideFilters}>
                        {/* Clear sales filter */}
                        { salesTags && !salesTags.map(tag => tag.name ?? tag).join(" ").includes(searchTerm) &&
                            <button className={style.clearSalesFilterBtn} onClick={()=>{setSearchTerm('') }} title="Limpar filtros de promoções" >
                                <i class="fa-solid fa-xmark"></i>
                            </button>
                        }
                        {/* Sales tags buttons */}
                        { salesTags &&
                            salesTags.map((tag, i) => {
                                return <button className={style.salesTagBtn} key={`sales_tags_btn:${i}`} onClick={()=>{ setSearchTerm(tag.tag_name) }} > {tag.tag_name} </button>
                            })
                        }
                    </div>
                    {/* Product List */}
                    <div className={style.listContent}>
                        <ListView list={filteredProducts ? filteredProducts : loadedList} filteredList={filteredProducts} getSearchValue={(e)=>{ setSearchTerm(e) }} searchParams={searchParam} />
                    </div>
                </section>
            }
            footer={<Footer />}
        />
    )
}
