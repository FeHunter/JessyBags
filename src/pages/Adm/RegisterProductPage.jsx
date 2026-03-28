import { Footer } from "../../components/Footer/Footer"
import { AddItemForm } from "../../components/Forms/AddItemForm/AddItemForm"
import { Header } from "../../components/Header/Header"
import style from "./RegisterProductPage.module.css"

export function RegisterProductPage (){

    return (
        <>
            <Header/>
            <section className={style.registerPage}>
                    <p className={style.contentTitle}>Register a new product</p>
                    <AddItemForm addNewProduct={addNewProduct} />
            </section>
            <Footer/>
        </>
    )
}