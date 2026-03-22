import { GetCharOfString } from '../../utils/utils'
import style from './HighlightsGrade.module.css'

export function HighlightsGrade ({itens}) {

    const item_1 = itens[0] || null
    const item_2 = itens[1] || null
    const item_3 = itens[2] || null

    const bannerImg = "https://images.pexels.com/photos/28216688/pexels-photo-28216688.png"

    return (
        <section className={style.container}>
            { item_1 &&
                <div className={style.item1} >
                    <img className={style.image} src={item_1.cover_img || bannerImg} alt="" />
                    <div className={style.buttons}>
                        <button className={style.name} >{ GetCharOfString(item_1.name, 15) }</button>
                        <button className={style.button1} >
                            <i class="fa-solid fa-heart-circle-check"></i>
                        </button>
                        <button className={style.button2} >
                            <> <i class="fa-solid fa-bag-shopping"></i></>
                        </button>
                    </div>
                </div>
            }
            { item_2 &&
                <div className={style.item2} >
                    <img className={style.image} src={item_2.cover_img || bannerImg} alt="" />
                    <div className={style.buttons}>
                        <button className={style.name} >{  GetCharOfString(item_2.name, 15) }</button>
                        <button className={style.button1} >
                            <i class="fa-solid fa-heart-circle-check"></i>
                        </button>
                        <button className={style.button2} >
                            <> <i class="fa-solid fa-bag-shopping"></i></>
                        </button>
                    </div>
                </div>
            }
            { item_3 &&
                <div className={style.item3} >
                    <img className={style.image} src={item_3.cover_img || bannerImg} alt="" />
                    <div className={style.buttons}>
                        <button className={style.name} >{  GetCharOfString(item_3.name, 15) }</button>
                        <button className={style.button1} >
                            <i class="fa-solid fa-heart-circle-check"></i>
                        </button>
                        <button className={style.button2} >
                            <> <i class="fa-solid fa-bag-shopping"></i></>
                        </button>
                    </div>
                </div>
            }
        </section>
    )
}