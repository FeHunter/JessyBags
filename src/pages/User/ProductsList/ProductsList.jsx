import { useEffect, useState } from "react"
import { Footer } from "../../../components/Footer/Footer"
import { Header } from "../../../components/Header/Header"
import style from "./ProductsList.module.css"
import { DefaultPageLayout } from "../../../components/default_page_layout/DefaultPageLayout"
import { ListView } from '../../../components/ListView/ListView'
import { useParams } from "react-router-dom"
import { useCachedResource, useCachedResourceFrontTableSelect } from "../../../services/reactQuery/useCachedResource"
import { MatchesSearchTerm } from "../../../utils/utils"

export function ProductsList() {

    // CACHE CONTROL
    const { data: loadedList, isLoading } = useCachedResource('get_all_products_list', {})
    const { data: sales_tags } = useCachedResource('get_all_actived_sales_tags', {})
    // const { data: sales_tags } = useCachedResourceFrontTableSelect('storetest_sales_tags', 30, 'storetest_sales_tags', '*', 'active', true, false)
    /* VARIABLES */
    const { search } = useParams()
    
    // Products
    const [filteredProducts, setFilteredProducts] = useState([])
    const [searchParam, setSearchParam] = useState(null)
    const [searchTerm, setSearchTerm] = useState('')
    const [sortBy, setSortBy] = useState('default')

    /* USE EFFECT */
    useEffect(()=>{
        // Verify search param
        const thereIsAPromo = search.includes('promo:')
        if (thereIsAPromo){
            const sales_tag = `${search.split(':')[1]}`
            setSearchTerm(sales_tag)
        }else {
            if (typeof(search) === 'string' && search !== 'none'){
                setSearchParam(search)
                setSearchTerm(search)
            }else {
                setSearchParam('')
                setSearchTerm('')
            }
        }
    },[search])
    useEffect(() => {
        if (loadedList && loadedList.length > 0) {
            applyFilter()
        }
    }, [loadedList, searchTerm, sortBy])


    
    /* FUNCTIONS */
    const applyFilter = () => {
        let result = loadedList.filter((item) => {
            return item.status === 'disponivel' && parseInt(item.stock) >= 1
        })

        // Filter - search term (accent-insensitive, stemmed: "bolsa"
        // matches "Bolsinha", "calca" matches "Calça" — see
        // MatchesSearchTerm in utils/utils.js)
        if (searchTerm && searchTerm.trim() !== "" && searchTerm.trim().toLowerCase() !== "default") {
            result = result.filter(item => {
                const sales_tagsText = Array.isArray(item.sales_tags)
                    ? item.sales_tags.map(tag => tag.tag_name ?? tag).join(" ")
                    : ""

                const searchableText = [
                    item.name,
                    item.description,
                    item.category,
                    sales_tagsText
                ]
                .filter(Boolean)
                .join(" ")

                return MatchesSearchTerm(searchableText, searchTerm)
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
                        { sales_tags && !sales_tags.map(tag => tag.name ?? tag).join(" ").includes(searchTerm) &&
                            <button className={style.clearSalesFilterBtn} onClick={()=>{setSearchTerm('') }} title="Limpar filtros de promoções" >
                                <i className="fa-solid fa-xmark"></i>
                            </button>
                        }
                        {/* Sales tags buttons */}
                        { sales_tags &&
                            sales_tags.map((tag, i) => {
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
