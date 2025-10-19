import { useEffect, useState } from 'react'
import { FavoriteCard } from '../../../components/Favorite/FavoriteCard'
import { Footer } from '../../../components/Footer/Footer'
import { Header } from '../../../components/Header/Header'
import { SearchBar } from '../../../components/SearchBar/SearchBar'
import { DefaultPageLayout } from '../../../components/default_page_layout/DefaultPageLayout'
import style from './FavoritesList.module.css'
import { ProductList } from '../../../components/ProductList/ProductList'
import { ListView } from '../../../components/ListView/ListView'
import { FavoriteCardList } from '../../../components/Favorite/FavoriteCardList'
import { SelectOnTableWhere } from '../../../services/supabase/supabaseActions'
import { GetUser } from '../../../services/supabase/supabaseSiteAction'

export function FavoritesList (){

    const [searchBarValue , setSearchBarValue] = useState("")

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
            }
        }
    }

    return (
        <DefaultPageLayout
            header={<Header/>}
            container={
                <section className={style.container}>
                    <h2>Lista de favoritos</h2>
                    <div className={style.productsList}>
                        <ListView list={itens && itens || []} gradeComponent={FavoriteCard} listComponent={FavoriteCardList} />
                    </div>
                </section>
            }
            footer={<Footer/>}
        />
    )
}