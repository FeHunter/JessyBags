import { ProdcutCard } from '../../ProdcutCard/ProdcutCard'
import style from './ReleasesSlider.module.css'

export function ReleasesSlider (){
    return (
        <section className={style.container}>
            <div className={style.header}>
                <h2 className={style.title}>Lançamentos</h2>
                <div className={style.buttonsContent}>
                    <button className={style.btn}> <i class="fa-solid fa-arrow-left"></i> </button>
                    <button className={style.btn}> <i class="fa-solid fa-arrow-right"></i> </button>
                </div>
            </div>
            <div className={style.body}>
                <ProdcutCard item={{ name: 'Product name goes here', price: 10, }} />
                <ProdcutCard item={{ name: 'Product', price: 10, }} />
                <ProdcutCard item={{ name: 'Product name goes here', price: 10, }} />
            </div>
        </section>
    )
}