import { Footer } from '../../../components/Footer/Footer'
import { Header } from '../../../components/Header/Header'
import { DefaultPageLayout } from '../../../components/default_page_layout/DefaultPageLayout'
import style from './FavoritesList.module.css'

export function FavoritesList (){
    return (
        <DefaultPageLayout
            header={<Header/>}
            container={
                <section className={style.container}>
                    <h2>Lista de favoritos</h2>
                </section>
            }
            footer={<Footer/>}
        />
    )
}