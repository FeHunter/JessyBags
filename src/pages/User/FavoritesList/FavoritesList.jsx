import { useEffect, useState } from 'react'
import { FavoriteCard } from '../../../components/Favorite/FavoriteCard'
import { Footer } from '../../../components/Footer/Footer'
import { Header } from '../../../components/Header/Header'
import { SearchBar } from '../../../components/SearchBar/SearchBar'
import { DefaultPageLayout } from '../../../components/default_page_layout/DefaultPageLayout'
import style from './FavoritesList.module.css'

export function FavoritesList (){

    const [searchBarValue , setSearchBarValue] = useState("")

    return (
        <DefaultPageLayout
            header={<Header/>}
            container={
                <section className={style.container}>
                    <h2>Lista de favoritos</h2>
                    <div>
                        <SearchBar getValue={(v) => setSearchBarValue(v)} />
                    </div>
                    <div className={style.productsList}>
                        <FavoriteCard />
                        <FavoriteCard />
                        <FavoriteCard />
                        <FavoriteCard />
                        <FavoriteCard />
                        <FavoriteCard />
                    </div>
                </section>
            }
            footer={<Footer/>}
        />
    )
}