import { useEffect, useState } from 'react'
import { Footer } from '../../../components/Footer/Footer'
import { Header } from '../../../components/Header/Header'
import { DefaultPageLayout } from '../../../components/default_page_layout/DefaultPageLayout'
import style from './FavoritesList.module.css'
import { ListView } from '../../../components/ListView/ListView'
import { SelectOnTableWhere } from '../../../services/supabase/supabaseActions'
import { GetUser } from '../../../services/supabase/supabaseSiteAction'
import { ProdcutCard } from '../../../components/ProdcutCard/ProdcutCard'
import { ProdcutCardList } from '../../../components/ProdcutCard/ProdcutCardList'

export function FavoritesList (){

    const user = GetUser()

    const [itens, setItens] = useState([])
    useEffect(()=>{
        if (itens.length <= 0) GetFavoritedProducts()
    },[user])
    const GetFavoritedProducts = async () => {
        if (user){
            const data = await SelectOnTableWhere('storeTest_favorites', '*, storeTest_itens(*)', 'user_uid', user.id, false)
            if (data) {
                let itens = []
                for (const item of data){
                    itens.push(item.storeTest_itens)
                }
                setItens(itens)
                setFilteredProducts(itens)
            }
        }
    }

    const [searchFor, setSearchFor] = useState('')
    const [filteredProducts, setFilteredProducts] = useState(null)
    useEffect(() => {
        applyFilter(searchFor)
    }, [searchFor])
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
                <section className={style.container}>
                    <h2>Lista de favoritos</h2>
                    <div className={style.productsList}>
                        <ListView list={filteredProducts ? filteredProducts : itens} gradeComponent={ProdcutCard} listComponent={ProdcutCardList} getSearchValue={(e)=>{ setSearchFor(e) }} />
                    </div>
                </section>
            }
            footer={<Footer/>}
        />
    )
}