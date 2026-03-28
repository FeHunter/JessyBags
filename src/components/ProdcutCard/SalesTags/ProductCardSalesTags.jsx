import style from './ProductCardSalesTags.module.css'

export function ProductCardSalesTags ({ salesTags = [], customStyle }) {
    return (
        <div className={`${style.container} ${customStyle}`} >
            { salesTags.length > 0 && salesTags.map((tag, i) => {
                return (
                    <div className={style.tagContainer} >
                        <span className={style.icon}> <i class="fa-solid fa-tag"></i> </span>
                        <p className={style.tagText} key={`sales_tag_${tag}_${i}`}> {`${tag}`.toUpperCase()} </p>
                    </div>
                )
            })
            }
        </div>
    )
}