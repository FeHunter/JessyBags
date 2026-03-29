import { useEffect, useState } from 'react'
import { Footer } from '../../../components/Footer/Footer'
import { Header } from '../../../components/Header/Header'
import { DefaultPageLayout } from '../../../components/default_page_layout/DefaultPageLayout'
import style from './FavoritesList.module.css'
import { ListView } from '../../../components/ListView/ListView'
import { GetUser } from '../../../services/supabase/supabaseSiteAction'
import { useCachedResource } from '../../../services/reactQuery/useCachedResource'
import { LoadIndicator } from '../../../components/LoadIndicator/LoadIndicator'

export function FavoritesList (){

    // CACHE CONTROL
    const {data: user} = GetUser()
    const { data: itens, isLoading } = useCachedResource('get_favorites_products', { id: user?.id }, { enabled: !!user?.id })
    
    const [searchFor, setSearchFor] = useState('')
    const [filteredProducts, setFilteredProducts] = useState(itens)
    
    
    useEffect(() => {
        if (!isLoading && itens) applyFilter(searchFor)
    }, [isLoading, searchFor, itens])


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

    return (
        <DefaultPageLayout
            header={<Header/>}
            container={
                isLoading && <LoadIndicator /> ||
                <section className={style.container}>
                    <h2 className={style.pageTitle}>Lista de favoritos</h2>
                    <div className={style.productsList}>
                        <ListView list={filteredProducts ? filteredProducts : itens} filteredList={filteredProducts} getSearchValue={(e)=>{ setSearchFor(e) }} />
                    </div>
                </section>
            }
            footer={<Footer/>}
        />
    )
}