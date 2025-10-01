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

export function FavoritesList (){

    const [searchBarValue , setSearchBarValue] = useState("")

    const items = [
        {name: 'Nome do produto', about: 'about the item', price: 45.50},
        {name: 'Nome do produto', about: 'about the item', price: 45.50},
        {name: 'Nome do produto', about: 'about the item', price: 45.50},
        {name: 'Nome do produto', about: 'about the item', price: 45.50},
        {name: 'Nome do produto', about: 'about the item', price: 45.50},
    ]

    return (
        <DefaultPageLayout
            header={<Header/>}
            container={
                <section className={style.container}>
                    <h2>Lista de favoritos</h2>
                    <div className={style.productsList}>
                        <ListView list={items} gradeComponent={FavoriteCard} listComponent={FavoriteCardList} />
                    </div>
                </section>
            }
            footer={<Footer/>}
        />
    )
}